import { lib, get, _status, game, ui } from "noname";
const characters = {
  re_xushu: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["zhuhai", "qianxin"]
  },
  re_lidian: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["xunxun", "xinwangxi"],
    dieAudios: ["lidian"]
  },
  re_zhongyao: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["rehuomo", "zuoding"],
    clans: ["\u988D\u5DDD\u949F\u6C0F"]
  },
  xin_zhangliang: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["rejijun", "refangtong"]
  },
  re_simalang: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["requji", "rejunbing"],
    names: "\u53F8\u9A6C|\u6717"
  },
  re_zhugedan: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["regongao", "rejuyi"],
    names: "\u8BF8\u845B|\u8BDE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  re_caorui: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["huituo", "remingjian", "xingshuai"],
    isZhugong: true
  },
  re_caochong: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["rechengxiang", "renxin"]
  },
  ol_zhangzhang: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["olzhijian", "olguzheng"],
    names: "\u5F20|\u662D-\u5F20|\u7EAE"
  },
  re_jsp_huangyueying: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["rejiqiao", "relinglong"]
  },
  re_zhangsong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["qiangzhi", "rexiantu"]
  },
  re_zhuzhi: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["reanguo"]
  },
  dc_caozhi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["reluoying", "dcjiushi"]
  },
  ol_huangzhong: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["xinliegong", "remoshi"]
  },
  re_wenpin: {
    sex: "male",
    group: "wei",
    hp: 5,
    skills: ["rezhenwei"]
  },
  re_guanzhang: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["fuhun", "retongxin"],
    names: "\u5173|\u5174-\u5F20|\u82DE"
  },
  re_mazhong: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["refuman"]
  },
  dc_chenqun: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["repindi", "dcfaen"],
    clans: ["\u988D\u5DDD\u9648\u6C0F"]
  },
  re_sundeng: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["rekuangbi"]
  },
  re_caiyong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["rebizhuan", "retongbo"]
  },
  re_chengong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["remingce", "zhichi"]
  },
  re_xunyou: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["reqice", "rezhiyu"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  dc_liru: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["xinjuece", "dcmieji", "dcfencheng"]
  },
  re_zhuhuan: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["refenli", "repingkou"]
  },
  ol_dianwei: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["olqiangxi", "olninge"]
  },
  re_sp_taishici: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["rejixu"],
    names: "\u592A\u53F2|\u6148"
  },
  re_liufeng: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["rexiansi"]
  },
  ol_xunyu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["quhu", "oljieming"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  re_liuchen: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["rezhanjue", "reqinwang"],
    isZhugong: true
  },
  dc_gongsunzan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcyicong", "dcqiaomeng"],
    names: "\u516C\u5B59|\u74D2"
  },
  re_duji: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["reandong", "reyingshi"]
  },
  re_jushou: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcjianying", "dcshibei"]
  },
  re_zhanghe: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["reqiaobian"]
  },
  dc_xushu: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["rezhuhai", "xsqianxin"]
  },
  xin_gaoshun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["decadexianzhen", "decadejinjiu"]
  },
  re_guohuanghou: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["rejiaozhao", "redanxin"],
    names: "\u90ED|null"
  },
  re_xiahoushi: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["reqiaoshi", "reyanyu"],
    names: "\u590F\u4FAF|null"
  },
  ol_lusu: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["olhaoshi", "oldimeng"]
  },
  re_jiaxu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["rewansha", "reluanwu", "reweimu"]
  },
  re_guyong: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["reshenxing", "rebingyi"]
  },
  xin_zhonghui: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["xinquanji", "xinzili"],
    clans: ["\u988D\u5DDD\u949F\u6C0F"]
  },
  re_caifuren: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["reqieting", "rexianzhou"],
    names: "\u8521|null"
  },
  re_guanping: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["relongyin", "jiezhong"]
  },
  re_guotufengji: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["rejigong", "shifei"],
    names: "\u90ED|\u56FE-\u9022|\u8BB0"
  },
  re_zhoucang: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["rezhongyong"]
  },
  ol_zhurong: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: ["juxiang", "lieren", "changbiao"],
    doubleGroup: ["shu", "qun"],
    names: "null|null"
  },
  re_zhangchunhua: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["rejueqing", "shangshi"]
  },
  re_gongsunyuan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["rehuaiyi"],
    names: "\u516C\u5B59|\u6E0A"
  },
  re_caozhen: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["residi"]
  },
  re_fuhuanghou: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["rezhuikong", "reqiuyuan"]
  },
  re_fazheng: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["reenyuan", "rexuanhuo"]
  },
  xin_lingtong: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["decadexuanfeng", "yongjin"]
  },
  xin_liubiao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["decadezishou", "decadezongshi"]
  },
  re_caoxiu: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["qianju", "reqingxi"]
  },
  re_sunxiu: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["reyanzhu", "rexingxue", "zhaofu"],
    isZhugong: true
  },
  ol_dengai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["oltuntian", "olzaoxian"]
  },
  re_gongsunzan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["reqiaomeng", "reyicong"],
    names: "\u516C\u5B59|\u74D2"
  },
  re_manchong: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["rejunxing", "yuce"]
  },
  xin_yufan: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["xinzhiyan", "xinzongxuan"]
  },
  dc_bulianshi: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["dcanxu", "dczhuiyi"]
  },
  re_hanhaoshihuan: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["reshenduan", "reyonglve"],
    names: "\u97E9|\u6D69-\u53F2|\u6DA3"
  },
  re_panzhangmazhong: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["reduodao", "reanjian"],
    names: "\u6F58|\u748B-\u9A6C|\u5FE0"
  },
  re_wangyi: {
    sex: "female",
    group: "wei",
    hp: 4,
    skills: ["zhenlie", "miji"]
  },
  re_madai: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["mashu", "reqianxi"]
  },
  xin_xusheng: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["decadepojun"]
  },
  re_taishici: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["tianyi", "hanzhan"],
    names: "\u592A\u53F2|\u6148"
  },
  re_masu: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["resanyao", "rezhiman"]
  },
  re_sunluban: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["rechanhui", "rejiaojin"]
  },
  xin_handang: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["xingongji", "xinjiefan"]
  },
  yujin_yujin: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["decadezhenjun"],
    dieAudios: ["xin_yujin.mp3"]
  },
  re_caozhang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["xinjiangchi"]
  },
  re_chengpu: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["ollihuo", "rechunlao"]
  },
  re_quancong: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["xinyaoming"]
  },
  re_liaohua: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["xindangxian", "xinfuli"]
  },
  re_guohuai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["decadejingce"]
  },
  re_wuyi: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["xinbenxi"],
    clans: ["\u9648\u7559\u5434\u6C0F"]
  },
  re_zhuran: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["xindanshou"]
  },
  ol_pangtong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["ollianhuan", "olniepan"]
  },
  re_zhangyi: {
    sex: "male",
    group: "shu",
    hp: 5,
    skills: ["rewurong", "reshizhi"]
  },
  xin_wuguotai: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["xinganlu", "xinbuyi"],
    names: "\u4E01|null"
  },
  re_caocao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["new_rejianxiong", "rehujia"],
    isZhugong: true
  },
  re_simayi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["refankui", "reguicai"],
    names: "\u53F8\u9A6C|\u61FF"
  },
  re_guojia: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["tiandu", "new_reyiji"]
  },
  re_zhangliao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["new_retuxi"]
  },
  re_xuzhu: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["new_reluoyi"]
  },
  re_xiahoudun: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["reganglie", "new_qingjian"],
    names: "\u590F\u4FAF|\u60C7"
  },
  re_zhangfei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["olpaoxiao", "oltishen"]
  },
  re_zhaoyun: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["ollongdan", "olyajiao"]
  },
  re_guanyu: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["new_rewusheng", "new_yijue"]
  },
  re_machao: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["mashu", "retieji"]
  },
  re_zhouyu: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["reyingzi", "refanjian"]
  },
  re_lvmeng: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["keji", "qinxue", "rebotu"]
  },
  re_ganning: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["qixi", "fenwei"]
  },
  re_luxun: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["reqianxun", "relianying"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  re_daqiao: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["reguose", "liuli"],
    names: "\u6865|null"
  },
  re_huanggai: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["rekurou", "zhaxiang"]
  },
  re_lvbu: {
    sex: "male",
    group: "qun",
    hp: 5,
    skills: ["wushuang", "new_liyu"]
  },
  re_huatuo: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jijiu", "new_reqingnang"]
  },
  re_liubei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["rerende", "rejijiang"],
    isZhugong: true
  },
  re_diaochan: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["lijian", "rebiyue"],
    names: "null|null"
  },
  re_huangyueying: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["rejizhi", "reqicai"]
  },
  re_sunquan: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["rezhiheng", "rejiuyuan"],
    isZhugong: true
  },
  re_sunshangxiang: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["xiaoji", "rejieyin"]
  },
  re_zhenji: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["reluoshen", "qingguo"]
  },
  re_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["reguanxing", "kongcheng"],
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  re_huaxiong: {
    sex: "male",
    group: "qun",
    hp: 6,
    skills: ["reyaowu", "shizhan"]
  },
  re_zhangjiao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["xinleiji", "xinguidao", "xinhuangtian"],
    isZhugong: true
  },
  xin_yuji: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["reguhuo"]
  },
  re_zuoci: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["rehuashen", "rexinsheng"]
  },
  ol_xiahouyuan: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["xinshensu", "shebian"],
    names: "\u590F\u4FAF|\u6E0A"
  },
  caoren: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["xinjushou", "xinjiewei"]
  },
  ol_weiyan: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["xinkuanggu", "reqimou"]
  },
  ol_xiaoqiao: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["oltianxiang", "olhongyan", "piaoling"],
    names: "\u6865|null"
  },
  zhoutai: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["buqu", "fenji"]
  },
  ol_pangde: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mashu", "rejianchu"]
  },
  ol_xuhuang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["olduanliang", "oljiezi"]
  },
  ol_sp_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["bazhen", "olhuoji", "olkanpo", "cangzhuo"],
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  ol_yanwen: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olshuangxiong"],
    names: "\u989C|\u826F-\u6587|\u4E11"
  },
  ol_yuanshao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olluanji", "olxueyi"],
    isZhugong: true
  },
  re_menghuo: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["huoshou", "rezaiqi", "twqiushou"],
    isZhugong: true,
    doubleGroup: ["shu", "qun"]
  },
  ol_dongzhuo: {
    sex: "male",
    group: "qun",
    hp: 8,
    skills: ["oljiuchi", "roulin", "benghuai", "olbaonue"],
    isZhugong: true
  },
  ol_sunjian: {
    sex: "male",
    group: "wu",
    hp: 4,
    maxHp: 5,
    skills: ["gzyinghun", "wulie", "twpolu"],
    isZhugong: true
  },
  re_caopi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["rexingshang", "refangzhu", "songwei"],
    isZhugong: true
  },
  ol_jiangwei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["oltiaoxin", "olzhiji"]
  },
  ol_caiwenji: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["olbeige", "duanchang"]
  },
  ol_liushan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["xiangle", "olfangquan", "olruoyu"],
    isZhugong: true
  },
  re_sunce: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["oljiang", "olhunzi", "olzhiba"],
    isZhugong: true
  },
  re_jianyong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["reqiaoshui", "jyzongshi"]
  }
};
const cards = {};
const pinyins = {};
const skills = {
  ollianhuan: {
    audio: "xinlianhuan",
    audioname: ["ol_pangtong"],
    hiddenCard: (player, name) => {
      return name == "tiesuo" && player.hasCard((card) => get.suit(card) == "club", "she");
    },
    filter(event, player) {
      if (!player.hasCard((card) => get.suit(card) == "club", "she")) {
        return false;
      }
      return event.type == "phase" || event.filterCard({ name: "tiesuo" }, player, event);
    },
    position: "hes",
    inherit: "lianhuan",
    group: "ollianhuan_add",
    subSkill: {
      add: {
        audio: "xinlianhuan",
        audioname: ["ol_pangtong"],
        trigger: { player: "useCard2" },
        filter(event, player) {
          if (event.card.name != "tiesuo") {
            return false;
          }
          var info = get.info(event.card);
          if (info.allowMultiple == false) {
            return false;
          }
          if (event.targets && !info.multitarget) {
            if (game.hasPlayer((current) => {
              return !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current);
            })) {
              return true;
            }
          }
          return false;
        },
        charlotte: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const result = await player.chooseTarget({
            prompt: get.prompt("ollianhuan"),
            filterTarget(card, player2, target) {
              const event2 = get.event();
              return !event2.sourcex.includes(target) && lib.filter.targetEnabled2(event2.card, player2, target);
            }
          }).set("prompt2", `\u4E3A${get.translation(trigger.card)}\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807`).set("sourcex", trigger.targets).set("ai", function(target) {
            var player2 = _status.event.player;
            return get.effect(target, _status.event.card, player2, player2);
          }).set("card", trigger.card).forResult();
          if ((result == null ? void 0 : result.bool) && result.targets) {
            if (!event.isMine() && !event.isOnline()) {
              await game.delayex();
            }
            const targets = result.targets;
            player.logSkill("ollianhuan_add", targets);
            trigger.targets.addArray(targets);
            game.log(targets, "\u4E5F\u6210\u4E3A\u4E86", trigger.card, "\u7684\u76EE\u6807");
          }
        }
      }
    }
  },
  rehuomo: {
    audio: "huomo",
    audioname: ["huzhao", "re_zhongyao"],
    enable: "chooseToUse",
    hiddenCard(player, name) {
      if (get.type(name) != "basic") {
        return false;
      }
      const list = player.getStorage("rehuomo");
      if (list.includes(name)) {
        return false;
      }
      return player.hasCard(function(card) {
        return get.color(card) == "black" && get.type(card) != "basic";
      }, "eh");
    },
    filter(event, player) {
      if (event.type == "wuxie" || !player.hasCard(function(card) {
        return get.color(card) == "black" && get.type(card) != "basic";
      }, "eh")) {
        return false;
      }
      const list = player.getStorage("rehuomo");
      for (let name of lib.inpile) {
        if (get.type(name) != "basic" || list.includes(name)) {
          continue;
        }
        let card = { name, isCard: true };
        if (event.filterCard(card, player, event)) {
          return true;
        }
        if (name == "sha") {
          for (let nature of lib.inpile_nature) {
            card.nature = nature;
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
        const vcards = [];
        const list = player.getStorage("rehuomo");
        for (let name of lib.inpile) {
          if (get.type(name) != "basic" || list.includes(name)) {
            continue;
          }
          let card = { name, isCard: true };
          if (event.filterCard(card, player, event)) {
            vcards.push(["\u57FA\u672C", "", name]);
          }
          if (name == "sha") {
            for (let nature of lib.inpile_nature) {
              card.nature = nature;
              if (event.filterCard(card, player, event)) {
                vcards.push(["\u57FA\u672C", "", name, nature]);
              }
            }
          }
        }
        return ui.create.dialog("\u6D3B\u58A8", [vcards, "vcard"], "hidden");
      },
      check(button) {
        const player = _status.event.player;
        const card = { name: button.link[2], nature: button.link[3] };
        if (game.hasPlayer((current) => player.canUse(card, current) && get.effect(current, card, player, player) > 0)) {
          switch (button.link[2]) {
            case "tao":
              return 5;
            case "jiu":
              return 3.01;
            case "sha":
              if (button.link[3] == "fire") {
                return 2.95;
              } else if (button.link[3] == "thunder") {
                return 2.92;
              } else {
                return 2.9;
              }
            case "shan":
              return 1;
          }
        }
        return 0;
      },
      backup(links, player) {
        return {
          check(card) {
            return 1 / Math.max(0.1, get.value(card));
          },
          filterCard(card) {
            return get.type(card) != "basic" && get.color(card) == "black";
          },
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            suit: "none",
            number: void 0,
            isCard: true
          },
          position: "he",
          popname: true,
          ignoreMod: true,
          async precontent(event, trigger, player2) {
            var _a, _b;
            if (!((_a = event.result) == null ? void 0 : _a.bool) || !event.result.card || !((_b = event.result.cards) == null ? void 0 : _b.length)) {
              return;
            }
            player2.logSkill("rehuomo");
            const card = event.result.cards[0];
            game.log(player2, "\u5C06", card, "\u7F6E\u4E8E\u724C\u5806\u9876");
            await player2.loseToDiscardpile({
              cards: [card],
              position: ui.cardPile,
              insert_card: true
            }).set("log", false);
            const viewAs = {
              name: event.result.card.name,
              nature: event.result.card.nature,
              isCard: true
            };
            event.result.card = viewAs;
            event.result.cards = [];
            if (!player2.storage.rehuomo) {
              player2.when({ global: "phaseAfter" }).step(async (event2, trigger2, player3) => {
                player3.unmarkSkill("rehuomo");
              });
            }
            player2.markAuto("rehuomo", viewAs.name);
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u9ED1\u8272\u975E\u57FA\u672C\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20" + get.translation(links[0][3] || "") + get.translation(links[0][2]);
      }
    },
    marktext: "\u58A8",
    intro: {
      content: "\u672C\u56DE\u5408\u5DF2\u56E0\u3016\u6D3B\u58A8\u3017\u4F7F\u7528\u8FC7$",
      onunmark: true
    },
    ai: {
      order() {
        var player = _status.event.player;
        var event = _status.event;
        var list = player.getStorage("rehuomo");
        if (!list.includes("jiu") && event.filterCard({ name: "jiu" }, player, event) && get.effect(player, { name: "jiu" }) > 0) {
          return 3.1;
        }
        return 2.9;
      },
      respondSha: true,
      fireAttack: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (tag == "fireAttack") {
          return true;
        }
        if (player.hasCard(function(card) {
          return get.color(card) == "black" && get.type(card) != "basic";
        }, "he")) {
          if (arg === "respond") {
            return false;
          }
          var list = player.getStorage("rehuomo");
          if (tag == "respondSha") {
            if (list.includes("sha")) {
              return false;
            }
          } else if (tag == "respondShan") {
            if (list.includes("shan")) {
              return false;
            }
          }
        } else {
          return false;
        }
      },
      result: {
        player: 1
      }
    }
  },
  //界张梁
  rejijun: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      return event.targets && event.targets.includes(player);
    },
    frequent: true,
    async content(event, trigger, player) {
      const judgeEvent = player.judge({
        judge(card) {
          return 1;
        }
      });
      judgeEvent.callback = lib.skill.rejijun.callback;
      await judgeEvent;
    },
    async callback(event, trigger, player) {
      const { card } = event;
      if (typeof (card == null ? void 0 : card.number) == "number") {
        const next = player.addToExpansion(card, "gain2");
        next.gaintag.add("rejijun");
        await next;
      }
    },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile({
          cards: cards2
        });
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    marktext: "\u65B9",
    ai: { combo: "refangtong" }
  },
  refangtong: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard({
        prompt: get.prompt2("refangtong"),
        filterCard(card) {
          return typeof card.number === "number";
        }
      }).set("ai", (card) => {
        var player2 = _status.event.player;
        if (!game.hasPlayer((target) => target != player2 && get.damageEffect(target, player2, player2, "thunder") > 0)) {
          return 0;
        }
        if (player2.getExpansions("rejijun").reduce(function(num, card2) {
          const number = get.number(card2, false);
          return num + (typeof number === "number" ? number : 0);
        }, 0) > 36) {
          return 1 / (get.value(card) || 0.5);
        } else {
          if (lib.skill.refangtong.thunderEffect(card, player2)) {
            return 10 - get.value(card);
          }
          return 5 - get.value(card);
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const cards2 = event.cards;
      await player.addToExpansion({
        cards: cards2,
        source: player,
        animate: "give",
        gaintag: ["rejijun"]
      });
      const result = await player.chooseButton({
        selectButton: [1, player.getExpansions("rejijun").length],
        createDialog: ["###\u662F\u5426\u79FB\u53BB\u4EFB\u610F\u5F20\u201C\u65B9\u201D\uFF0C\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3\uFF1F###\u82E5\u4F60\u79FB\u53BB\u7684\u201C\u65B9\u201D\u7684\u70B9\u6570\u548C\u5927\u4E8E36\uFF0C\u5219\u6539\u4E3A\u9020\u62103\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3", player.getExpansions("rejijun")],
        allowChooseAll: true,
        ai(button) {
          var player2 = _status.event.player;
          var cards3 = player2.getExpansions("rejijun");
          if (cards3.reduce((num2, card) => {
            const number = get.number(card, false);
            return num2 + (typeof number === "number" ? number : 0);
          }, 0) <= 36) {
            if (!ui.selected.buttons.length) {
              const number = get.number(button.link, false);
              if (typeof number !== "number") {
                return 0;
              }
              return 1 / number;
            }
            return 0;
          } else {
            var num = 0, list = [];
            cards3.sort((a, b) => {
              const numberA = get.number(a, false);
              const numberB = get.number(b, false);
              if (typeof numberA !== "number") {
                return 1;
              }
              if (typeof numberB !== "number") {
                return -1;
              }
              return numberB - numberA;
            });
            for (const card of cards3) {
              list.push(card);
              const number = get.number(card, false);
              if (typeof number !== "number") {
                continue;
              }
              num += number;
              if (num > 36) {
                break;
              }
            }
            return list.includes(button.link) ? 1 : 0;
          }
        }
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        const bool = result.links.reduce((num, card) => {
          const number = get.number(card, false);
          return num + (typeof number === "number" ? number : 0);
        }, 0) > 36;
        await player.loseToDiscardpile({ cards: result.links });
        const result2 = await player.chooseTarget({
          prompt: "\u8BF7\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272",
          prompt2: `\u5BF9\u5176\u9020\u6210${bool ? 3 : 1}\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3`,
          filterTarget: lib.filter.notMe,
          ai(target) {
            return get.damageEffect(target, _status.event.player, _status.event.player, "thunder");
          }
        }).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_b = result2.targets) == null ? void 0 : _b.length)) {
          const target = result2.targets[0];
          player.line(target, "thunder");
          await target.damage({
            num: bool ? 3 : 1,
            nature: "thunder"
          });
        }
      }
    },
    thunderEffect(card, player) {
      let cards2 = player.getExpansions("rejijun"), num = 0;
      cards2.push(card);
      if (cards2.reduce(function(num2, card2) {
        return num2 + get.number(card2, false);
      }, 0) <= 36) {
        return false;
      }
      cards2.sort((a, b) => get.number(b, false) - get.number(a, false));
      let bool = false;
      for (let i = 0; i < cards2.length; i++) {
        if (cards2[i] == card) {
          bool = true;
        }
        num += get.number(cards2[i], false);
        if (num > 36) {
          break;
        }
      }
      return bool;
    }
  },
  //界司马朗
  requji: {
    inherit: "quji",
    async content(event, trigger, player) {
      const { target, targets, cards: cards2 } = event;
      await target.recover();
      if (target.isDamaged()) {
        await target.draw();
      }
      if (target == targets[targets.length - 1] && cards2.some((card) => get.color(card, player) == "black")) {
        await player.loseHp();
      }
    }
  },
  rejunbing: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return event.player.countCards("h") < event.player.getHp();
    },
    async cost(event, trigger, player) {
      event.result = await trigger.player.chooseBool({
        prompt: player === trigger.player ? get.prompt(event.skill) : `\u662F\u5426\u54CD\u5E94${get.translation(player)}\u7684\u3010\u90E1\u5175\u3011\uFF1F`,
        prompt2: "\u6478\u4E00\u5F20\u724C" + (player === trigger.player ? "" : "\uFF0C\u5C06\u6240\u6709\u624B\u724C\u4EA4\u7ED9" + get.translation(player) + "\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u7B49\u91CF\u5F20\u724C"),
        ai() {
          return get.event().choice;
        }
      }).set("choice", get.attitude(trigger.player, player) > 0).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const target = trigger.player;
      if (target != player) {
        game.log(target, "\u54CD\u5E94\u4E86", player, "\u7684", "#g\u3010\u90E1\u5175\u3011");
      }
      await target.draw();
      let cards2 = target.getCards("h");
      if (target == player || !cards2.length) {
        return;
      }
      await target.give(cards2, player);
      const num = cards2.length;
      if (player.countCards("he") >= num) {
        const result = await player.chooseCard({
          prompt: "\u90E1\u5175\uFF1A\u662F\u5426\u8FD8\u7ED9" + get.translation(target) + get.translation(num) + "\u5F20\u724C\uFF1F",
          selectCard: num,
          position: "he",
          ai(card) {
            const player2 = _status.event.player;
            const target2 = get.event().target;
            if (get.attitude(player2, target2) <= 0) {
              if (card.name === "du") {
                return 1145141919810;
              }
              return -get.value(card);
            }
            return 8 - Math.sqrt(target2.hp) - get.value(card);
          }
        }).set("target", target).forResult();
        if (result.bool && ((_a = result.cards) == null ? void 0 : _a.length)) {
          await player.give(result.cards, target);
        }
      }
    }
  },
  //界诸葛诞
  regongao: {
    audio: 2,
    trigger: { global: "dying" },
    filter(event, player) {
      if (player == event.player) {
        return false;
      }
      return !player.getAllHistory("useSkill", (evt) => evt.skill == "regongao" && evt.targets[0] == event.player).length;
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      await player.gainMaxHp();
      await player.recover();
    }
  },
  rejuyi: {
    audio: 2,
    derivation: ["benghuai", "reweizhong"],
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.maxHp > game.countPlayer() && player.isDamaged();
    },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "thunder",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.drawTo(player.maxHp);
      await player.addSkills(["benghuai", "reweizhong"]);
    }
  },
  reweizhong: {
    audio: 1,
    inherit: "weizhong",
    async content(event, trigger, player) {
      await player.draw({
        num: 2
      });
    }
  },
  benghuai_re_zhugedan: { audio: 1 },
  //堪比界曹冲的界曹叡
  remingjian: {
    inherit: "mingjian",
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      await player.give(cards2, target);
      target.addTempSkill("remingjian_buff", { player: "phaseAfter" });
      if (!target.storage.remingjian_buff) {
        target.storage.remingjian_buff = [];
      }
      target.storage.remingjian_buff.push(player);
      target.markSkill("remingjian_buff");
    },
    derivation: "huituo",
    subSkill: {
      buff: {
        charlotte: true,
        mark: true,
        marktext: "\u9274",
        intro: {
          content: (storage, player) => {
            const num = storage.length;
            return `<li>\u88AB${get.translation(storage.toUniqued())}\u9274\u8BC6<li>\u624B\u724C\u4E0A\u9650+${num}\uFF0C\u51FA\u6740\u6B21\u6570+${num}`;
          }
        },
        onremove: true,
        trigger: { source: "damageSource" },
        filter(event, player) {
          if (_status.currentPhase !== player) {
            return false;
          }
          return player.getHistory("sourceDamage").indexOf(event) == 0 && player.getStorage("remingjian_buff").some((current) => current.isIn());
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const masters = player.getStorage(event.name).filter((current) => current.isIn()).toUniqued().sortBySeat(_status.currentPhase);
          while (masters.length) {
            const master = masters.shift();
            if (!master.isIn()) {
              continue;
            }
            const next = game.createEvent("huituo");
            next.setContent(lib.skill.huituo.content);
            next.player = master;
            next.forced = true;
            next._trigger = trigger;
            await next;
          }
        },
        mod: {
          maxHandcard(player, num) {
            return num + player.getStorage("remingjian_buff").length;
          },
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.getStorage("remingjian_buff").length;
            }
          }
        }
      }
    }
  },
  rexingshuai: {
    audio: 2,
    skillAnimation: true,
    animationColor: "thunder",
    trigger: { player: "dying" },
    zhuSkill: true,
    filter(event, player) {
      if (player.hp > 0) {
        return false;
      }
      if (!player.hasZhuSkill("rexingshuai")) {
        return false;
      }
      return game.hasPlayer(function(current) {
        return current != player && current.group == "wei";
      });
    },
    limited: true,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const targets = game.filterPlayer();
      targets.sortBySeat(_status.currentPhase);
      targets.remove(player);
      const damages = [];
      player.addSkill("rexingshuai_restore");
      while (targets.length) {
        const current = targets.shift();
        if (current.group == "wei") {
          const result = await current.chooseBool("\u662F\u5426\u4EE4" + get.translation(player) + "\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F").set("ai", function() {
            return get.attitude(_status.event.player, _status.event.target) > 2;
          }).set("target", player).forResult();
          if (result == null ? void 0 : result.bool) {
            damages.push(event.current);
            current.line(player, "green");
            game.log(current, "\u4EE4", player, "\u56DE\u590D1\u70B9\u4F53\u529B");
            await player.recover(current);
          }
        }
      }
      if (damages.length) {
        const next = game.createEvent("rexingshuai_next");
        event.next.remove(next);
        trigger.after.push(next);
        next.targets = damages;
        next.setContent(function() {
          targets.shift().damage();
          if (targets.length) {
            event.redo();
          }
        });
      }
    },
    subSkill: {
      restore: {
        audio: "rexingshuai",
        trigger: {
          global: "dieAfter"
        },
        charlotte: true,
        forced: true,
        filter(event, player) {
          return event.source && event.source.isIn() && event.source.hasSkill("remingjian_buff");
        },
        async content(event, trigger, player) {
          player.restoreSkill("rexingshuai");
          game.log(player, "\u91CD\u7F6E\u4E86", "#g\u3010\u5174\u8870\u3011");
        }
      }
    }
  },
  //不想突破可以不突破的界曹冲
  rechengxiang: {
    audio: 2,
    audioname2: { sxrm_caocao: "rechengxiang_sxrm_caocao", tw_sxrm_caocao: "rechengxiang_sxrm_caocao" },
    inherit: "chengxiang",
    async callback(event, trigger, player) {
      var _a;
      if (((_a = event.cards2) == null ? void 0 : _a.length) && event.cards2.map((card) => {
        return get.number(card);
      }).reduce((sum, num) => {
        return sum += num;
      }, 0) == 13) {
        await player.link(false);
        await player.turnOver(false);
      }
    }
  },
  //OL界二张
  olzhijian: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("he", { type: "equip" }) > 0;
    },
    filterCard(card) {
      return get.type(card) == "equip";
    },
    position: "he",
    check(card) {
      var player = _status.currentPhase;
      if (player.countCards("he", { subtype: get.subtype(card) }) > 1) {
        return 11 - get.equipValue(card);
      }
      return 6 - get.value(card);
    },
    filterTarget(card, player, target) {
      if (target.isMin()) {
        return false;
      }
      return player != target && target.canEquip(card, true);
    },
    async content(event, trigger, player) {
      await event.target.equip(event.cards[0]);
      await player.draw();
    },
    discard: false,
    lose: false,
    prepare(cards2, player, targets) {
      player.$give(cards2, targets[0], false);
    },
    ai: {
      basic: {
        order: 10
      },
      result: {
        target(player, target) {
          var card = ui.selected.cards[0];
          if (card) {
            return get.effect(target, card, target, target);
          }
          return 0;
        }
      },
      threaten: 1.35
    }
  },
  olguzheng: {
    audio: 2,
    trigger: {
      global: ["loseAfter", "loseAsyncAfter"]
    },
    filter(event, player) {
      if (event.type != "discard") {
        return false;
      }
      if (player.hasSkill("olguzheng_used")) {
        return false;
      }
      var phaseName;
      for (var name of lib.phaseName) {
        var evt = event.getParent(name);
        if (!evt || evt.name != name) {
          continue;
        }
        phaseName = name;
        break;
      }
      if (!phaseName) {
        return false;
      }
      return game.hasPlayer((current) => {
        if (current == player) {
          return false;
        }
        var evt2 = event.getl(current);
        if (!evt2 || !evt2.cards2 || evt2.cards2.filterInD("d").length < 2) {
          return false;
        }
        return true;
      });
    },
    checkx(event, player, cards2) {
      if (cards2.length > 2 || get.attitude(player, event.player) > 0) {
        return true;
      }
      for (var i = 0; i < cards2.length; i++) {
        if (get.value(cards2[i], event.player, "raw") < 0) {
          return true;
        }
      }
      return false;
    },
    direct: true,
    preHidden: true,
    async content(event, trigger, player) {
      const targets = [], cardsList = [], players = game.filterPlayer().sortBySeat(_status.currentPhase);
      for (const current of players) {
        if (current == player) {
          continue;
        }
        const cards2 = [];
        const evt = trigger.getl(current);
        if (!evt || !evt.cards2) {
          continue;
        }
        const cardsx = evt.cards2.filterInD("d");
        cards2.addArray(cardsx);
        if (cards2.length) {
          targets.push(current);
          cardsList.push(cards2);
        }
      }
      while (targets.length) {
        const target = targets.shift();
        let cards2 = cardsList.shift();
        const result = await player.chooseButton(2, [get.prompt("olguzheng", target), '<span class="text center">\u88AB\u9009\u62E9\u7684\u724C\u5C06\u6210\u4E3A\u5BF9\u65B9\u6536\u56DE\u7684\u724C</span>', cards2, [["\u83B7\u5F97\u5269\u4F59\u7684\u724C", "\u653E\u5F03\u5269\u4F59\u7684\u724C"], "tdnodes"]]).set("filterButton", function(button) {
          const type = typeof button.link;
          if (ui.selected.buttons.length && type == typeof ui.selected.buttons[0].link) {
            return false;
          }
          return true;
        }).set("check", lib.skill.olguzheng.checkx(trigger, player, cards2)).set("ai", function(button) {
          if (typeof button.link == "string") {
            return button.link == "\u83B7\u5F97\u5269\u4F59\u7684\u724C" ? 1 : 0;
          }
          if (_status.event.check) {
            return 20 - get.value(button.link, _status.event.getTrigger().player);
          }
          return 0;
        }).setHiddenSkill("olguzheng").forResult();
        if (result == null ? void 0 : result.links) {
          player.logSkill("olguzheng", target);
          const links = result.links;
          player.addTempSkill("olguzheng_used", ["phaseZhunbeiAfter", "phaseDrawAfter", "phaseJudgeAfter", "phaseUseAfter", "phaseDiscardAfter", "phaseJieshuAfter"]);
          if (typeof links[0] != "string") {
            links.reverse();
          }
          const card = links[1];
          await target.gain(card, "gain2");
          cards2.remove(card);
          cards2 = cards2.filterInD("d");
          if (cards2.length > 0 && links[0] == "\u83B7\u5F97\u5269\u4F59\u7684\u724C") {
            await player.gain(cards2, "gain2");
          }
          break;
        }
      }
    },
    ai: {
      threaten: 1.3,
      expose: 0.2
    },
    subSkill: {
      used: {
        charlotte: true
      }
    }
  },
  //SP黄月英
  rejiqiao: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(get.prompt2("rejiqiao"), [1, player.countCards("he")], "he", "chooseonly", "allowChooseAll").set("ai", function(card) {
        if (card.name == "bagua") {
          return 10;
        }
        return 7 - get.value(card);
      }).forResult();
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      await player.modedDiscard(cards2);
      const num = cards2.length + cards2.filter((card) => get.type(card) == "equip").length;
      const showCards = get.cards(num);
      await game.cardsGotoOrdering(showCards);
      await player.showCards(showCards);
      await player.gain(
        showCards.filter((card) => get.type(card) != "equip"),
        "gain2"
      );
    },
    ai: {
      threaten: 1.6
    }
  },
  relinglong: {
    audio: 2,
    trigger: {
      player: ["loseAfter", "disableEquipAfter", "enableEquipAfter"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter", "phaseBefore"]
    },
    init(player, skill) {
      player.addExtraEquip(skill, "bagua", true, (player2) => player2.hasEmptySlot(2) && lib.card.bagua);
    },
    onremove(player, skill) {
      delete player.storage[skill];
      player.removeExtraEquip(skill);
    },
    forced: true,
    derivation: "reqicai",
    filter(event, player) {
      if (event.name == "disableEquip" || event.name == "enableEquip") {
        if (!event.slots.includes("equip5")) {
          return false;
        }
      } else if (event.name != "phase" && (event.name != "equip" || event.player != player)) {
        var evt = event.getl(player);
        if (!evt || !evt.es || !evt.es.some((i) => get.subtypes(i).includes("equip5"))) {
          return false;
        }
      }
      var skills2 = player.additionalSkills["relinglong"];
      return (skills2 && skills2.length > 0) != player.hasEmptySlot(5);
    },
    direct: true,
    async content(event, trigger, player) {
      player.removeAdditionalSkill("relinglong");
      if (player.hasEmptySlot(5)) {
        player.addAdditionalSkill("relinglong", ["reqicai"]);
      }
    },
    group: ["linglong_bagua", "relinglong_directhit"],
    mod: {
      maxHandcard(player, num) {
        if (!player.hasEmptySlot(3) || !player.hasEmptySlot(4)) {
          return;
        }
        return num + 2;
      }
    },
    subSkill: {
      directhit: {
        audio: "relinglong",
        trigger: { player: "useCard" },
        forced: true,
        filter(event, player) {
          if (event.card.name != "sha" && get.type(event.card, null, false) != "trick") {
            return false;
          }
          for (var i = 2; i < 6; i++) {
            if (!player.hasEmptySlot(i)) {
              return false;
            }
          }
          return true;
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
          game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            if (!arg || !arg.card || !arg.target || arg.card.name != "sha" && get.type(arg.card, null, false) != "trick") {
              return false;
            }
            for (var i = 2; i < 6; i++) {
              if (!player.hasEmptySlot(i)) {
                return false;
              }
            }
            return true;
          }
        }
      }
    }
  },
  //张松
  rexiantu: {
    audio: 2,
    trigger: { global: "phaseUseBegin" },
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
    async content(event, trigger, player) {
      var _a;
      if (get.mode() !== "identity" || player.identity !== "nei") {
        player.addExpose(0.2);
      }
      await player.draw(2);
      if (!player.countCards("he")) {
        return;
      }
      const result = await player.chooseCard(2, "he", true, "\u4EA4\u7ED9" + get.translation(trigger.player) + "\u4E24\u5F20\u724C").set("ai", function(card) {
        if (ui.selected.cards.length && card.name == ui.selected.cards[0].name) {
          return -1;
        }
        if (get.tag(card, "damage")) {
          return 1;
        }
        if (get.type(card) == "equip") {
          return 1;
        }
        return 0;
      }).forResult();
      if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
        const target = trigger.player;
        await player.give(result.cards, target);
        target.addTempSkill("rexiantu_check", "phaseUseAfter");
        target.markAuto("rexiantu_check", [player]);
      }
    },
    ai: {
      threaten(player, target) {
        return 1 + game.countPlayer((current) => {
          if (current != target && get.attitude(target, current) > 0) {
            return 0.5;
          }
          return 0;
        });
      },
      expose: 0.3
    },
    subSkill: {
      check: {
        charlotte: true,
        trigger: { player: "phaseUseEnd" },
        forced: true,
        popup: false,
        onremove: true,
        filter(event, player) {
          return !player.getHistory("sourceDamage", (evt) => {
            return evt.getParent("phaseUse") == event;
          }).length;
        },
        async content(event, trigger, player) {
          var targets = player.getStorage("rexiantu_check");
          targets.sortBySeat();
          for (var i of targets) {
            if (i.isIn()) {
              await i.loseHp();
            }
          }
          player.removeSkill("rexiantu_check");
        }
      }
    }
  },
  //新服公孙瓒
  dcyicong: {
    trigger: {
      player: ["changeHp"]
    },
    audio: 2,
    forced: true,
    filter(event, player) {
      return get.sgn(player.getDamagedHp() - 1.5) != get.sgn(player.getDamagedHp() - 1.5 + event.num);
    },
    async content(_) {
    },
    mod: {
      globalFrom(from, to, current) {
        return current - 1;
      },
      globalTo(from, to, current) {
        if (to.getDamagedHp() >= 2) {
          return current + 1;
        }
      }
    },
    ai: {
      threaten: 0.8
    }
  },
  //朱治
  reanguo: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { target } = event;
      let draw, recover, equip;
      if (target.isMinHandcard()) {
        await target.draw();
        draw = true;
      }
      if (target.isMinHp() && target.isDamaged()) {
        await target.recover();
        recover = true;
      }
      if (target.isMinEquip()) {
        const cardx = get.cardPile(
          function(card) {
            return get.type(card) == "equip" && target.hasUseTarget(card);
          },
          false,
          "random"
        );
        if (cardx) {
          await target.chooseUseTarget(cardx, "nothrow", "nopopup", true);
          equip = true;
        }
      }
      game.updateRoundNumber();
      if (!draw && player.isMinHandcard()) {
        await player.draw();
        draw = true;
      }
      if (!recover && player.isMinHp() && player.isDamaged()) {
        await player.recover();
        recover = true;
      }
      if (!equip && player.isMinEquip()) {
        const cardx = get.cardPile(function(card) {
          return get.type(card) == "equip" && player.hasUseTarget(card);
        });
        if (cardx) {
          await player.chooseUseTarget(cardx, "nothrow", "nopopup", true);
          equip = true;
        }
      }
      if (draw && recover && equip) {
        const result = await player.chooseCard("\u5B89\u56FD\uFF1A\u662F\u5426\u91CD\u94F8\u4EFB\u610F\u5F20\u724C\uFF1F", [1, Infinity], lib.filter.cardRecastable, "he", "allowChooseAll").set("ai", (card) => {
          return 6 - get.value(card);
        }).forResult();
        if (result == null ? void 0 : result.bool) {
          await player.recast(result.cards);
        }
      }
    },
    ai: {
      threaten: 1.65,
      order: 9,
      result: {
        player(player, target) {
          if (get.attitude(player, target) <= 0) {
            if (target.isMinHandcard() || target.isMinEquip() || target.isMinHp()) {
              return -1;
            }
          }
          let num = 0;
          if (player.isMinHandcard() || target.isMinHandcard()) {
            num++;
          }
          if (player.isMinEquip() || target.isMinEquip()) {
            num++;
          }
          if (player.isMinHp() && player.isDamaged() || target.isMinHp() && target.isDamaged()) {
            num += 2.1;
          }
          return num;
        }
      }
    }
  },
  //颜良文丑
  olshuangxiong: {
    audio: 2,
    trigger: { player: "phaseDrawEnd" },
    filter: (event, player) => player.countCards("he") > 0,
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard("he", get.prompt("olshuangxiong"), "\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u672C\u56DE\u5408\u5185\u53EF\u4EE5\u5C06\u4E00\u5F20\u4E0E\u6B64\u724C\u989C\u8272\u4E0D\u540C\u7684\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528", "chooseonly").set("ai", function(card) {
        let player2 = _status.event.player;
        if (!_status.event.goon || player2.skipList.includes("phaseUse")) {
          return -get.value(card);
        }
        let color = get.color(card), effect = 0, cards2 = player2.getCards("hes"), sha = false;
        for (const cardx of cards2) {
          if (cardx == card || get.color(cardx) == color) {
            continue;
          }
          const cardy = get.autoViewAs({ name: "juedou" }, [cardx]), eff1 = player2.getUseValue(cardy);
          if (get.position(cardx) == "e") {
            let eff22 = get.value(cardx);
            if (eff1 > eff22) {
              effect += eff1 - eff22;
            }
            continue;
          } else if (get.name(cardx) == "sha") {
            if (sha) {
              effect += eff1;
              continue;
            } else {
              sha = true;
            }
          }
          let eff2 = player2.getUseValue(cardx, null, true);
          if (eff1 > eff2) {
            effect += eff1 - eff2;
          }
        }
        return effect - get.value(card);
      }).set("goon", player.hasValueTarget({ name: "juedou" }) && !player.hasSkill("olshuangxiong_effect")).forResult();
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event, color = get.color(cards2[0], player);
      await player.modedDiscard(cards2);
      player.markAuto("olshuangxiong_effect", [color]);
      player.addTempSkill("olshuangxiong_effect");
    },
    group: "olshuangxiong_jianxiong",
    subSkill: {
      effect: {
        audio: "olshuangxiong",
        enable: "chooseToUse",
        viewAs: { name: "juedou" },
        position: "hes",
        viewAsFilter(player) {
          return player.hasCard((card) => lib.skill.olshuangxiong_effect.filterCard(card, player), "hes");
        },
        filterCard(card, player) {
          const color = get.color(card), colors = player.getStorage("olshuangxiong_effect");
          for (const i of colors) {
            if (color != i) {
              return true;
            }
          }
          return false;
        },
        prompt() {
          const colors = _status.event.player.getStorage("olshuangxiong_effect");
          let str = "\u5C06\u4E00\u5F20\u989C\u8272";
          for (let i = 0; i < colors.length; i++) {
            if (i > 0) {
              str += "\u6216";
            }
            str += "\u4E0D\u4E3A";
            str += get.translation(colors[i]);
          }
          str += "\u7684\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528";
          return str;
        },
        check(card) {
          const player = _status.event.player;
          if (get.position(card) == "e") {
            const raw2 = get.value(card);
            const eff2 = player.getUseValue(get.autoViewAs({ name: "juedou" }, [card]));
            return eff2 - raw2;
          }
          const raw = player.getUseValue(card, null, true);
          const eff = player.getUseValue(get.autoViewAs({ name: "juedou" }, [card]));
          return eff - raw;
        },
        onremove: true,
        charlotte: true,
        ai: { order: 7 }
      },
      jianxiong: {
        audio: "olshuangxiong",
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        locked: false,
        filter(event, player) {
          return player.hasHistory("damage", function(evt) {
            return evt.card && evt.cards && evt.cards.some((card) => get.position(card, true));
          });
        },
        async content(event, trigger, player) {
          const cards2 = [];
          player.getHistory("damage", function(evt) {
            if (evt.card && evt.cards) {
              cards2.addArray(evt.cards.filterInD("d"));
            }
          });
          if (cards2.length) {
            await player.gain(cards2, "gain2");
          }
        }
      }
    }
  },
  //新李典
  xinwangxi: {
    audio: "wangxi",
    inherit: "wangxi",
    async content(event, trigger, player) {
      const target = get.info(event.name).logTarget(trigger, player);
      await player.draw(2);
      if (player.countCards("he") && target.isIn()) {
        await player.chooseToGive(target, "he", true);
      }
    }
  },
  //OL界火诸葛
  olhuoji: {
    audio: "rehuoji",
    audioname: ["ol_sp_zhugeliang", "ol_pangtong"],
    trigger: { player: "huogongBegin" },
    forced: true,
    locked: false,
    popup: false,
    group: "olhuoji_viewAs",
    async content(event, trigger, player) {
      trigger.set("chooseToShow", async (event2, player2, target) => {
        const { showPosition = "h" } = event2;
        const cards2 = target.getCards(showPosition).randomGets(1);
        return { bool: true, cards: cards2 };
      });
      trigger.set("filterDiscard", (card) => {
        const { cards2 } = get.event().getParent("huogong", true);
        return get.color(card) == get.color(cards2[0]);
      });
    },
    async huogongContent(event, trigger, player) {
      const { target } = event;
      if (target.countCards("h") == 0) {
        return;
      }
      const cards2 = target.getCards("h").randomGets(1), card = cards2[0];
      await target.showCards(cards2).setContent(function() {
      });
      event.dialog = ui.create.dialog(get.translation(target) + "\u5C55\u793A\u7684\u624B\u724C", cards2);
      event.videoId = lib.status.videoId++;
      game.broadcast("createDialog", event.videoId, get.translation(target) + "\u5C55\u793A\u7684\u624B\u724C", cards2);
      game.addVideo("cardDialog", null, [get.translation(target) + "\u5C55\u793A\u7684\u624B\u724C", get.cardsInfo(cards2), event.videoId]);
      game.log(target, "\u5C55\u793A\u4E86", card);
      const result = await player.chooseToDiscard({ color: get.color(card) }, "h", function(card2) {
        var evt = _status.event.getParent();
        if (get.damageEffect(evt.target, evt.player, evt.player, "fire") > 0) {
          return 7 - get.value(card2, evt.player);
        }
        return -1;
      }).set("prompt", false).forResult();
      if (result == null ? void 0 : result.bool) {
        await target.damage("fire");
      } else {
        target.addTempSkill("huogong2");
      }
      event.dialog.close();
      game.addVideo("cardDialog", null, event.videoId);
      game.broadcast("closeDialog", event.videoId);
    },
    subSkill: { viewAs: { inherit: "rehuoji", audio: "rehuoji" } }
  },
  olkanpo: {
    audio: "rekanpo",
    audioname: ["ol_sp_zhugeliang", "ol_pangtong"],
    trigger: { player: "useCard" },
    forced: true,
    locked: false,
    popup: false,
    group: "olkanpo_viewAs",
    filter(event, player) {
      return event.card.name == "wuxie";
    },
    async content(event, trigger, player) {
      trigger.directHit.addArray(game.players);
    },
    subSkill: { viewAs: { inherit: "rekanpo", audio: "rekanpo" } }
  },
  //新杀界曹植
  dcjiushi: {
    audio: 2,
    trigger: {
      player: "useCardAfter"
    },
    filter(event, player) {
      return event.card.name == "jiu";
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      player.addTempSkill("dcjiushi_sha", { player: "phaseEnd" });
      player.addMark("dcjiushi_sha", 1, false);
    },
    group: ["dcjiushi_use", "dcjiushi_damage"],
    subSkill: {
      use: {
        audio: "dcjiushi",
        enable: "chooseToUse",
        hiddenCard(player, name) {
          if (name == "jiu") {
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
        audio: "dcjiushi",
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
          await player.turnOver();
        }
      },
      sha: {
        charlotte: true,
        onremove: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("dcjiushi_sha");
            }
          }
        }
      }
    }
  },
  //OL界黄忠
  remoshi: {
    trigger: { source: "damageSource" },
    forced: true,
    filter(event, player) {
      return event.player.isIn() && event.card && event.card.name == "sha" && event.cards.filterInD("od").length && event.notLink() && [2, 3, 4].some((i) => event.player.getEquips(i).length > 0);
    },
    group: "remoshi_retrieve",
    async content(event, trigger, player) {
      trigger.player.addSkill("remoshi_stuck");
      const next = trigger.player.addToExpansion(trigger.cards.filterInD("od"), "gain2");
      next.gaintag.add("remoshi_stuck");
      await next;
    },
    subSkill: {
      retrieve: {
        audio: "remoshi",
        trigger: {
          global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player, name, target) {
          return target.isIn() && target.countExpansions("remoshi_stuck");
        },
        getIndex(event, player) {
          const keys = ["equip2", "equip3", "equip4"];
          return game.filterPlayer((current) => {
            if (event.name == "gain" && current == player) {
              return false;
            }
            const cards2 = current.getExpansions("remoshi_stuck");
            if (!cards2.length) {
              return false;
            }
            const evt = event.getl(current);
            if (evt && evt.cards2 && evt.cards2.some((i) => get.subtypes(i).some((slot) => keys.includes(slot)))) {
              return true;
            }
          }).sortBySeat();
        },
        forced: true,
        logTarget: (event, player, name, target) => target,
        async content(event, trigger, player) {
          const target = event.indexedData;
          const cards2 = target.getExpansions("remoshi_stuck");
          await player.gain(cards2, target, "give", "bySelf");
        }
      },
      stuck: {
        marktext: "\u77E2",
        charlotte: true,
        intro: {
          name: "\u6CA1\u77E2",
          name2: "\u77E2",
          content: "expansion",
          markcount: "expansion"
        },
        onremove(player, skill) {
          var cards2 = player.getExpansions(skill);
          if (cards2.length) {
            player.loseToDiscardpile(cards2);
          }
        }
      }
    }
  },
  //界文聘
  rezhenwei: {
    audio: "zhenwei",
    inherit: "zhenwei",
    filter(event, player) {
      if (player == event.target || player == event.player) {
        return false;
      }
      if (!player.countCards("he")) {
        return false;
      }
      if (event.targets.length > 1) {
        return false;
      }
      if (!event.target) {
        return false;
      }
      if (event.target.hp > player.hp) {
        return false;
      }
      var card = event.card;
      if (card.name == "sha") {
        return true;
      }
      if (get.color(card) == "black" && get.type(card, "trick") == "trick") {
        return true;
      }
      return false;
    }
  },
  //界关张……
  retongxin: {
    mod: {
      attackRange: (player, num) => num + 2
    }
  },
  //马忠
  refuman: {
    audio: 2,
    enable: "phaseUse",
    filterTarget(card, player, target) {
      return !player.getStorage("refuman_used").includes(target);
    },
    filter(event, player) {
      return player.countCards("he") > 0 && game.hasPlayer((current) => lib.skill.refuman.filterTarget(null, player, current));
    },
    filterCard: lib.filter.cardDiscardable,
    position: "he",
    async content(event, trigger, player) {
      const card = get.discardPile((card2) => card2.name == "sha"), { target } = event;
      if (card) {
        target.addTempSkill("refuman2", { player: "phaseAfter" });
        player.addSkill("refuman_draw");
        const next = target.gain(card, "gain2");
        next.gaintag.add("refuman");
        await next;
      }
      player.addTempSkill(event.name + "_used", "phaseChange");
      player.markAuto(event.name + "_used", target);
    },
    check(card) {
      return get.discardPile((card2) => card2.name == "sha") ? 6 - get.value(card) : 0;
    },
    ai: {
      order: 2,
      result: {
        target(player, target) {
          if (!target.hasSha()) {
            return 1.2;
          }
          return 1;
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u5DF2\u53D1\u52A8\u8FC7\u89D2\u8272\uFF1A$"
        }
      },
      draw: {
        charlotte: true,
        audio: "refuman",
        trigger: { global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"] },
        getIndex(event, player) {
          return game.filterPlayer2((target) => {
            const evt = event.getParent();
            if (!["useCard", "respond"].includes(evt == null ? void 0 : evt.name) && !target.isIn()) {
              return false;
            }
            if (event.name == "lose") {
              if (target !== event.player || event.refuman_active) {
                return false;
              }
              return Object.values(event.gaintag_map).flat().includes("refuman");
            }
            return target.hasHistory("lose", (evt2) => {
              if (event !== evt2.getParent() || evt2.refuman_active) {
                return false;
              }
              return Object.values(evt2.gaintag_map).flat().includes("refuman");
            });
          }).sortBySeat();
        },
        forced: true,
        filter: (event, player, name, target) => target,
        logTarget: (event, player, name, target) => target,
        async content(event, trigger, player) {
          const [target] = event.targets, evt = trigger.getParent();
          if (["useCard", "respond"].includes(evt == null ? void 0 : evt.name)) {
            await game.asyncDraw([target, player]);
          } else {
            await target.draw();
          }
          trigger.refuman_active = true;
        }
      }
    }
  },
  refuman2: {
    charlotte: true,
    onremove(player) {
      player.removeGaintag("refuman");
    },
    mod: {
      aiOrder(player, card, num) {
        if (get.itemtype(card) == "card" && card.hasGaintag("refuman")) {
          return num + 1;
        }
      }
    }
  },
  //十周年陈群
  repindi: {
    audio: 2,
    enable: "phaseUse",
    filterTarget(card, player, target) {
      return !player.getStorage("repindi_target").includes(target);
    },
    filterCard(card, player) {
      return !player.getStorage("repindi_type").includes(get.type2(card));
    },
    check(card) {
      var num = _status.event.player.getStat("skill").repindi || 0;
      return 6 + num - get.value(card);
    },
    position: "he",
    async content(event, trigger, player) {
      const { target, cards: cards2 } = event, num = player.getStat("skill").repindi;
      player.addTempSkill("repindi_clear", ["phaseUseAfter", "phaseAfter"]);
      player.markAuto("repindi_target", [target]);
      player.markAuto("repindi_type", [get.type2(cards2[0], cards2[0].original == "h" ? player : false)]);
      player.syncStorage();
      let result;
      if (target.countCards("he") == 0) {
        result = { index: 0 };
      } else {
        result = await player.chooseControlList(true, ["\u4EE4" + get.translation(target) + "\u6478" + get.cnNumber(num) + "\u5F20\u724C", "\u4EE4" + get.translation(target) + "\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u724C"], function() {
          return _status.event.choice;
        }).set("choice", get.attitude(player, target) > 0 ? 0 : 1).forResult();
      }
      if ((result == null ? void 0 : result.index) == 0) {
        await target.draw(num);
      } else {
        await target.chooseToDiscard(num, "he", true);
      }
      if (target.isDamaged()) {
        await player.link();
      }
    },
    subSkill: {
      clear: {
        trigger: { player: "phaseAfter" },
        charlotte: true,
        silent: true,
        onremove(player) {
          delete player.storage.repindi_target;
          delete player.storage.repindi_type;
        }
      }
    },
    ai: {
      order: 8,
      threaten: 1.9,
      result: {
        target(player, target) {
          var att = get.attitude(player, target);
          var num = (player.getStat("skill").repindi || 0) + 1;
          if (att <= 0 && target.countCards("he") < num) {
            return 0;
          }
          return get.sgn(att);
        }
      }
    }
  },
  //十周年孙登
  rekuangbi: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2("rekuangbi"), (card, player2, target) => {
        return target.countCards("he") > 0 && target != player2;
      }).set("ai", (target) => {
        var player2 = _status.event.player, att = get.attitude(player2, target);
        if (_status.event.goon) {
          if (att > 0) {
            return att * Math.sqrt(target.countCards("he"));
          }
          return (1 - att) / (target.countCards("he") + 1);
        }
        return -10 * att / (target.countCards("he") + 1);
      }).set("goon", player.countCards("hs", (card) => player.hasValueTarget(card)) >= 2).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      const result = await target.chooseCard("\u5321\u5F3C\uFF1A\u5C06\u81F3\u591A\u4E09\u5F20\u724C\u7F6E\u4E8E" + get.translation(player) + "\u7684\u6B66\u5C06\u724C\u4E0A", "he", [1, 3], true).set("ai", (card) => {
        if (get.attitude(_status.event.player, _status.event.getParent().player) > 0) {
          return 7 - get.value(card);
        }
        return -get.value(card);
      }).forResult();
      if (result == null ? void 0 : result.bool) {
        await player.addToExpansion(result.cards, target, "give").set("gaintag", ["rekuangbi_effect"]);
        player.addTempSkill("rekuangbi_effect", "phaseUseEnd");
        player.markAuto("rekuangbi_effect", [target]);
      }
    },
    subSkill: {
      effect: {
        audio: "rekuangbi",
        mod: {
          aiOrder(player, card, num) {
            if (num <= 0 || !player.getExpansions("rekuangbi_effect").length) {
              return;
            }
            let suit = get.suit(card);
            if (player.getExpansions("rekuangbi_effect").some((i) => get.suit(i) == suit)) {
              return num + 10;
            }
            return num / 4;
          }
        },
        trigger: { player: "useCard" },
        charlotte: true,
        forced: true,
        filter(event, player) {
          return player.getExpansions("rekuangbi_effect").length > 0;
        },
        async content(event, trigger, player) {
          var _a;
          const cards2 = player.getExpansions("rekuangbi_effect");
          const suit = get.suit(trigger.card), cardsx = cards2.filter((card) => get.suit(card) == suit);
          const len = cardsx.length;
          let result;
          if (len > 1) {
            result = await player.chooseButton(["\u5321\u5F3C\uFF1A\u79FB\u53BB\u4E00\u5F20\u540C\u82B1\u8272\u7684\u201C\u5321\u5F3C\u201D\u724C", cards2], true).set("filterButton", (button) => {
              return get.suit(button.link) == _status.event.suit;
            }).set("suit", suit).forResult();
          } else if (len == 1) {
            result = { bool: true, links: cardsx };
          } else {
            result = { bool: false, links: [cards2.randomGet()] };
          }
          if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
            await player.loseToDiscardpile(result.links);
            await game.delayx();
          }
          if (result == null ? void 0 : result.bool) {
            await player.draw("nodelay");
            const target = player.getStorage("rekuangbi_effect")[0];
            if (target == null ? void 0 : target.isIn()) {
              await target.draw();
            }
          } else {
            await player.draw();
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
          delete player.storage[skill];
        }
      }
    }
  },
  //十周年蔡邕
  rebizhuan: {
    audio: 2,
    trigger: {
      player: "useCard",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      if (event.name != "useCard" && event.player == event.target) {
        return false;
      }
      var num = 4 + Math.min(player.countMark("retongbo"), game.countPlayer());
      if (player.getExpansions("rebizhuan").length >= num) {
        return false;
      }
      return get.suit(event.card) == "spade";
    },
    marktext: "\u4E66",
    intro: {
      name: "\u8F9F\u64B0(\u4E66)",
      name2: "\u4E66",
      content: "expansion",
      markcount: "expansion"
    },
    frequent: true,
    locked: false,
    async content(event, trigger, player) {
      const next = player.addToExpansion(get.cards(), "gain2");
      next.gaintag.add("rebizhuan");
      await next;
    },
    mod: {
      maxHandcard(player, num) {
        return num + player.getExpansions("rebizhuan").length;
      }
    },
    ai: {
      notemp: true
    }
  },
  retongbo: {
    audio: 2,
    trigger: { player: "phaseDrawAfter" },
    direct: true,
    filter(event, player) {
      return player.getExpansions("rebizhuan").length > 0 && player.countCards("he") > 0;
    },
    async content(event, trigger, player) {
      var _a;
      const next = player.chooseToMove("\u901A\u535A\uFF1A\u662F\u5426\u4EA4\u6362\u201C\u4E66\u201D\u548C\u624B\u724C\uFF1F");
      next.set("list", [
        [get.translation(player) + "\uFF08\u4F60\uFF09\u7684\u201C\u4E66\u201D", player.getExpansions("rebizhuan")],
        ["\u4F60\u7684\u724C", player.getCards("he")]
      ]);
      next.set("filterMove", function(from, to) {
        return typeof to != "number";
      });
      next.set("processAI", function(list) {
        const player2 = _status.event.player;
        let cards2 = list[0][1].concat(list[1][1]), cards22 = [];
        cards2.sort((a, b) => {
          return get.useful(a) - get.useful(b);
        });
        cards22 = cards2.splice(0, player2.getExpansions("rebizhuan").length);
        return [cards22, cards2];
      });
      const result = await next.forResult();
      if (result == null ? void 0 : result.bool) {
        const pushs = result.moved[0], gains = result.moved[1];
        pushs.removeArray(player.getExpansions("rebizhuan"));
        gains.removeArray(player.getCards("he"));
        if (!pushs.length || pushs.length != gains.length) {
          return;
        }
        player.logSkill("retongbo");
        await player.addToExpansion(pushs, "give", player).set("gaintag", ["rebizhuan"]);
        await player.gain(gains, "gain2");
        const cards2 = player.getExpansions("rebizhuan").slice(0);
        if (cards2.length < 4) {
          return;
        }
        event.given = [];
        const list = cards2.map((card) => get.suit(card)).unique();
        if (list.length >= 4 && player.hp <= 2) {
          event.four = true;
        }
        while (event.given.length < 4) {
          const resultx = await player.chooseCardButton("\u662F\u5426\u5C06" + get.cnNumber(4 - event.given.length) + "\u5F20\u201C\u4E66\u201D\u4EA4\u7ED9\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\uFF1F", cards2, [1, 4 - event.given.length], event.given.length > 0).set("ai", function(button) {
            if (!_status.event.goon) {
              return 0;
            }
            var four = _status.event.getParent().four, given = _status.event.getParent().given;
            if (four) {
              return get.value(button.link) + (given.map((i2) => get.suit(i2)).includes(get.suit(button.link)) ? 0 : 10);
            }
            if (ui.selected.buttons.length == 0) {
              return get.value(button.link);
            }
            return 0;
          }).set(
            "goon",
            game.hasPlayer((current) => current != player && get.attitude(player, current) > 0)
          ).forResult();
          if (resultx == null ? void 0 : resultx.bool) {
            for (var i = 0; i < resultx.links.length; i++) {
              cards2.remove(resultx.links[i]);
            }
            const togive = resultx.links.slice(0);
            event.given.addArray(togive);
            const resulty = await player.chooseTarget("\u5C06" + get.translation(resultx.links) + "\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272", true, function(card, player2, target) {
              return target != player2;
            }).set("ai", function(target) {
              var att = get.attitude(_status.event.player, target);
              if (_status.event.enemy) {
                return -att;
              } else if (att > 0) {
                return att / (1 + target.countCards("h"));
              } else {
                return att / 100;
              }
            }).set("enemy", get.value(togive[0], player, "raw") < 0).forResult();
            if ((_a = resulty == null ? void 0 : resulty.targets) == null ? void 0 : _a.length) {
              const target = resulty.targets[0];
              player.line(target, "green");
              game.log(target, "\u83B7\u5F97\u4E86" + get.cnNumber(togive.length) + "\u5F20", "#g\u201C\u4E66\u201D");
              await target.gain(togive, "draw").set("giver", player);
            }
          } else {
            return;
          }
        }
        if (event.given.length == 4) {
          const suits = lib.suit.slice(0);
          event.given.forEach((i2) => suits.remove(get.suit(i2, player)));
          if (suits.length == 0) {
            await player.recover();
            player.addMark("retongbo", 1, false);
          }
        }
      }
    },
    marktext: "\u535A",
    intro: {
      content(storage, player) {
        var num = 4 + Math.min(storage, game.countPlayer());
        return "\u201C\u4E66\u201D\u7684\u4E0A\u9650+" + num;
      }
    },
    ai: {
      combo: "rebizhuan"
    }
  },
  //十周年陈宫
  remingce: {
    enable: "phaseUse",
    usable: 1,
    audio: 2,
    position: "he",
    filterCard(card) {
      return get.name(card) == "sha" || get.type(card) == "equip";
    },
    filter(event, player) {
      return player.countCards("h", "sha") > 0 || player.countCards("he", { type: "equip" }) > 0;
    },
    check(card) {
      return 8 - get.value(card);
    },
    selectTarget: 2,
    multitarget: true,
    discard: false,
    lose: false,
    targetprompt: ["\u5F97\u5230\u724C", "\u51FA\u6740\u76EE\u6807"],
    filterTarget(card, player, target) {
      if (ui.selected.targets.length == 0) {
        return player != target;
      }
      return true;
    },
    delay: false,
    async content(event, trigger, player) {
      const { cards: cards2, targets } = event;
      await player.give(cards2, targets[0], "visible");
      let result;
      if (!targets[0].canUse({ name: "sha", isCard: true }, targets[1], false, false)) {
        result = { control: "\u9009\u9879\u4E8C" };
      } else {
        result = await targets[0].chooseControl().set("ai", function() {
          var player2 = _status.event.player, target = _status.event.target;
          return get.effect(target, { name: "sha", isCard: true }, player2, player2) > 0 ? 0 : 1;
        }).set("choiceList", ["\u89C6\u4E3A\u5BF9" + get.translation(targets[1]) + "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u82E5\u6B64\u6740\u9020\u6210\u4F24\u5BB3\u5219\u6267\u884C\u9009\u9879\u4E8C", "\u4F60\u4E0E" + get.translation(player) + "\u5404\u6478\u4E00\u5F20\u724C"]).set("target", targets[1]).set("prompt", "\u5BF9" + get.translation(targets[1]) + "\u4F7F\u7528\u4E00\u5F20\u6740\uFF0C\u6216\u6478\u4E00\u5F20\u724C").forResult();
      }
      if ((result == null ? void 0 : result.control) == "\u9009\u9879\u4E8C") {
        await game.asyncDraw([player, targets[0]]);
        return;
      } else {
        await targets[0].useCard({ name: "sha", isCard: true }, targets[1]);
        if (targets[0].hasHistory("useCard", (evt) => {
          return evt.getParent() == event && targets[0].hasHistory("sourceDamage", (evtx) => evt.card == evtx.card);
        })) {
          await game.asyncDraw([player, targets[0]]);
        }
      }
    },
    ai: {
      result: {
        player(player) {
          var players = game.filterPlayer();
          for (var i = 0; i < players.length; i++) {
            if (players[i] != player && get.attitude(player, players[i]) > 1 && get.attitude(players[i], player) > 1) {
              return 1;
            }
          }
          return 0;
        },
        target(player, target) {
          if (ui.selected.targets.length) {
            return -0.1;
          }
          return 1;
        }
      },
      order: 8.5,
      expose: 0.2
    }
  },
  // 界荀攸
  reqice: {
    audio: 2,
    enable: "phaseUse",
    usable(skill, player) {
      return player.countMark("reqice_mark") + 1;
    },
    filter(event, player) {
      const hs = player.getCards("h");
      if (!hs.length) {
        return false;
      }
      if (hs.some((card) => {
        const mod2 = game.checkMod(card, player, "unchanged", "cardEnabled2", player);
        return mod2 === false;
      })) {
        return false;
      }
      return lib.inpile.some((name) => {
        if (get.type(name) != "trick") {
          return false;
        }
        const card = get.autoViewAs({ name }, hs);
        return event.filterCard(card, player, event);
      });
    },
    chooseButton: {
      dialog(event, player) {
        var list = [];
        for (var i = 0; i < lib.inpile.length; i++) {
          if (get.type(lib.inpile[i]) == "trick") {
            list.push(["\u9526\u56CA", "", lib.inpile[i]]);
          }
        }
        return ui.create.dialog(get.translation("reqice"), [list, "vcard"]);
      },
      filter(button, player) {
        const event = _status.event.getParent(), card = get.autoViewAs(
          {
            name: button.link[2]
          },
          player.getCards("h")
        );
        return event.filterCard(card, player, event);
      },
      check(button) {
        var player = _status.event.player;
        var effect = player.getUseValue(button.link[2]);
        if (player.countCards("hs", button.link[2]) > 0) {
          return 0;
        }
        if ((player.getStat("skill").reqice || 0) < player.countMark("reqice_mark") + 1) {
          if (["draw", "gain"].some((i) => get.tag(button.link[2], i) >= 1)) {
            return effect * 5;
          }
        }
        if (effect > 0) {
          return effect;
        }
        return 0;
      },
      backup(links, player) {
        return {
          filterCard: true,
          selectCard: -1,
          position: "h",
          audio: "reqice",
          popname: true,
          viewAs: { name: links[0][2] }
        };
      },
      prompt(links, player) {
        return "\u5C06\u6240\u6709\u624B\u724C\u5F53\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528";
      }
    },
    ai: {
      order: 1,
      result: {
        player(player) {
          var num = 0;
          var cards2 = player.getCards("h");
          if (cards2.length >= 3 && player.hp >= 3 && player.countMark("reqice_mark") < 2) {
            return 0;
          }
          for (var i = 0; i < cards2.length; i++) {
            num += Math.max(0, get.value(cards2[i], player, "raw"));
          }
          num /= cards2.length;
          num /= (player.countMark("reqice_mark") + 1) * 1.3;
          num *= Math.min(cards2.length, player.hp);
          return 13 - num;
        }
      },
      nokeep: true,
      skillTagFilter(player, tag, arg) {
        if (tag === "nokeep") {
          return (!arg || arg.card && get.name(arg.card) === "tao") && player.isPhaseUsing() && !player.getStat("skill").reqice && player.hasCard((card) => get.name(card) != "tao", "h");
        }
      },
      threaten: 1.7
    },
    subSkill: {
      backup: {},
      mark: {
        charlotte: true,
        onremove: true,
        intro: {
          name2: "\u5947\u7B56",
          content: "mark"
        }
      }
    }
  },
  rezhiyu: {
    audio: 2,
    trigger: { player: "damageEnd" },
    frequent: true,
    async content(event, trigger, player) {
      var _a;
      await player.draw();
      if (!player.countCards("h")) {
        return;
      } else {
        await player.showHandcards();
      }
      let result;
      if (!((_a = trigger.source) == null ? void 0 : _a.isIn())) {
        result = { bool: false, cards: [] };
      } else {
        result = await trigger.source.chooseToDiscard("\u667A\u611A\uFF1A\u8BF7\u5F03\u7F6E\u4E00\u5F20\u624B\u724C", true).forResult();
      }
      let cards2 = player.getCards("h");
      const bool = cards2.map((card) => get.color(card, player)).unique().length == 1;
      if (bool) {
        cards2 = result.cards.filterInD("d");
        if (cards2.length) {
          await player.gain(cards2, "gain2");
        }
        player.addMark("reqice_mark", 1);
        player.addTempSkill("reqice_mark", { player: "phaseAfter" });
      }
    },
    ai: {
      maixie_defend: true,
      threaten: 0.85
    }
  },
  oljiang: {
    audio: "jiang",
    inherit: "jiang",
    group: "oljiang_gain",
    subSkill: {
      gain: {
        audio: "jiang",
        audioname: ["sp_lvmeng", "re_sunben", "re_sunce"],
        trigger: { global: ["loseAfter", "loseAsyncAfter"] },
        usable: 1,
        filter(event, player) {
          if (player.hp < 1 || event.type != "discard" || event.position != ui.discardPile) {
            return false;
          }
          var filter = (card) => card.name == "juedou" || card.name == "sha" && get.color(card, false) == "red";
          var cards2 = event.getd().filter(filter);
          if (!cards2.filter((card) => get.position(card, true) == "d").length) {
            return false;
          }
          var searched = false;
          if (game.getGlobalHistory("cardMove", function(evt) {
            if (searched || evt.type != "discard" || evt.position != ui.discardPile) {
              return false;
            }
            var evtx = evt;
            if (evtx.getlx === false) {
              evtx = evt.getParent();
            }
            var cards3 = evtx.getd().filter(filter);
            if (!cards3.length) {
              return false;
            }
            searched = true;
            return evtx != event;
          }).length > 0) {
            return false;
          }
          return true;
        },
        prompt2(event, player) {
          var cards2 = event.getd().filter(function(card) {
            return (card.name == "juedou" || card.name == "sha" && get.color(card, false) == "red") && get.position(card, true) == "d";
          });
          return "\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u83B7\u5F97" + get.translation(cards2);
        },
        check(event, player) {
          return player.hp > 1 && !player.storage.olhunzi;
        },
        async content(event, trigger, player) {
          await player.loseHp();
          const cards2 = trigger.getd().filter((card) => {
            return (card.name == "juedou" || card.name == "sha" && get.color(card, false) == "red") && get.position(card, true) == "d";
          });
          if (cards2.length > 0) {
            await player.gain(cards2, "gain2");
          }
        }
      }
    }
  },
  //李儒
  dcmieji: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasCard(lib.skill.dcmieji.filterCard, "eh");
    },
    position: "he",
    filterCard(card) {
      if (get.subtype(card) == "equip1") {
        return true;
      }
      return get.color(card) == "black" && get.type(card, "trick") == "trick";
    },
    filterTarget(card, player, target) {
      return target != player && target.countCards("h") > 0;
    },
    discard: false,
    delay: false,
    check(card) {
      return 8 - get.value(card);
    },
    loseTo: "cardPile",
    insert: true,
    visible: true,
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      await player.showCards(cards2);
      const result = await target.chooseToDiscard("he", true).set("prompt", "\u8BF7\u5F03\u7F6E\u4E00\u5F20\u9526\u56CA\u724C\uFF0C\u6216\u4F9D\u6B21\u5F03\u7F6E\u4E24\u5F20\u975E\u9526\u56CA\u724C\u3002").forResult();
      if ((!result.cards || get.type(result.cards[0], "trick", result.cards[0].original == "h" ? target : false) != "trick") && target.countCards("he", function(card) {
        return get.type(card, "trick") != "trick";
      })) {
        await target.chooseToDiscard("he", true, function(card) {
          return get.type(card, "trick") != "trick";
        }).set("prompt", "\u8BF7\u5F03\u7F6E\u7B2C\u4E8C\u5F20\u975E\u9526\u56CA\u724C");
      }
    },
    ai: {
      order: 9,
      result: {
        target: -1
      }
    }
  },
  dcfencheng: {
    audio: 2,
    audioname: ["ol_liru"],
    audioname2: {
      ol_sb_dongzhuo: "dcfencheng_ol_sb_dongzhuo"
    },
    enable: "phaseUse",
    filterTarget: lib.filter.notMe,
    limited: true,
    line: "fire",
    skillAnimation: "epic",
    animationColor: "fire",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      let targets = game.filterPlayer((current) => current != player);
      targets.sortBySeat(event.target);
      let num = 1;
      if (targets.length) {
        for (const target of targets) {
          if (target.isIn()) {
            player.line(target, "fire");
            const result = await target.chooseToDiscard("he", "\u711A\u57CE\uFF1A\u5F03\u7F6E\u81F3\u5C11" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u6216\u53D7\u52302\u70B9\u706B\u7130\u4F24\u5BB3", [num, Infinity], "allowChooseAll").set("ai", (card) => {
              if (ui.selected.cards.length >= get.event().num) {
                return -1;
              }
              if (get.player().hasSkillTag("nofire")) {
                return -1;
              }
              if (get.event().res >= 0) {
                return 6 - get.value(card);
              }
              if (get.type(card) != "basic") {
                return 10 - get.value(card);
              }
              return 8 - get.value(card);
            }).set("num", num).set("res", get.damageEffect(target, player, target, "fire")).forResult();
            if (!(result == null ? void 0 : result.bool)) {
              await target.damage(2, "fire");
              num = 1;
            } else {
              num = result.cards.length + 1;
            }
          }
        }
      }
    },
    subSkill: { ol_sb_dongzhuo: { audio: 1 } },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          if (player.hasUnknown(2)) {
            return 0;
          }
          let num = 0, eff = 0, players = game.filterPlayer((current) => {
            return current != player;
          }).sortBySeat(target);
          for (const target2 of players) {
            if (get.damageEffect(target2, player, target2, "fire") >= 0) {
              num = 0;
              continue;
            }
            let shao = false;
            num++;
            if (target2.countCards("he", (card) => {
              if (get.type(card) != "basic") {
                return get.value(card) < 10;
              }
              return get.value(card) < 8;
            }) < num) {
              shao = true;
            }
            if (shao) {
              eff -= 4 * (get.realAttitude || get.attitude)(player, target2);
              num = 0;
            } else {
              eff -= num * (get.realAttitude || get.attitude)(player, target2) / 4;
            }
          }
          if (eff < 4) {
            return 0;
          }
          return eff;
        }
      }
    }
  },
  //朱桓
  refenli: {
    audio: 2,
    group: ["refenli_draw", "refenli_use", "refenli_discard"],
    subfrequent: ["discard"],
    subSkill: {
      draw: {
        audio: "refenli",
        trigger: { player: "phaseJudgeBefore" },
        prompt: "\u662F\u5426\u53D1\u52A8\u3010\u594B\u52B1\u3011\u8DF3\u8FC7\u5224\u5B9A\u548C\u6478\u724C\u9636\u6BB5\uFF1F",
        filter(event, player) {
          return player.isMaxHandcard();
        },
        check(event, player) {
          if (player.hasJudge("lebu") || player.hasJudge("bingliang")) {
            return true;
          }
          if (!player.hasSkill("repingkou") || player.getHistory("skipped").length > 0) {
            return false;
          }
          return game.hasPlayer(function(current) {
            return get.attitude(player, current) < 0 && current.hp == 1 && get.damageEffect(current, player, player) > 0;
          });
        },
        async content(event, trigger, player) {
          trigger.cancel();
          player.skip("phaseDraw");
        }
      },
      use: {
        audio: "refenli",
        trigger: { player: "phaseUseBefore" },
        prompt: "\u662F\u5426\u53D1\u52A8\u3010\u594B\u52B1\u3011\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\uFF1F",
        filter(event, player) {
          return player.isMaxHp();
        },
        check(event, player) {
          if (!player.hasSkill("repingkou")) {
            return false;
          }
          if (!player.needsToDiscard() || player.countCards("e") && player.isMaxEquip()) {
            return true;
          }
          if (player.getHistory("skipped").length > 0) {
            return false;
          }
          return game.hasPlayer(function(current) {
            return get.attitude(player, current) < 0 && current.hp == 1 && get.damageEffect(current, player, player) > 0;
          });
        },
        async content(event, trigger, player) {
          trigger.cancel();
        }
      },
      discard: {
        audio: "refenli",
        trigger: { player: "phaseDiscardBefore" },
        prompt: "\u662F\u5426\u53D1\u52A8\u3010\u594B\u52B1\u3011\u8DF3\u8FC7\u5F03\u724C\u9636\u6BB5\uFF1F",
        frequent: true,
        filter(event, player) {
          return player.isMaxEquip() && player.countCards("e");
        },
        async content(event, trigger, player) {
          trigger.cancel();
        }
      }
    },
    ai: {
      combo: "repingkou"
    }
  },
  repingkou: {
    audio: 2,
    trigger: { player: "phaseEnd" },
    filter(event, player) {
      return player.getHistory("skipped").length > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget([1, player.getHistory("skipped").length], get.prompt2("repingkou"), "\u5BF9\u81F3\u591A" + get.cnNumber(player.getHistory("skipped").length) + "\u540D\u5176\u4ED6\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\u3002\u82E5\u4F60\u9009\u62E9\u7684\u89D2\u8272\u6570\u5C0F\u4E8E\u6700\u5927\u89D2\u8272\u6570\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u5176\u4E2D\u4E00\u540D\u76EE\u6807\u89D2\u8272\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C", function(card, player2, target) {
        return target != player2;
      }).set("ai", function(target) {
        var player2 = _status.event.player;
        return get.damageEffect(target, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const targets = event.targets.slice(0).sortBySeat();
      for (const target of targets) {
        if (target.isIn()) {
          await target.damage();
        }
      }
      if (targets.length >= player.getHistory("skipped").length) {
        return;
      }
      const targets2 = targets.filter(function(target) {
        return target.countDiscardableCards(player, "e") > 0;
      });
      if (targets2.length > 0) {
        const result = await player.chooseTarget("\u662F\u5426\u5F03\u7F6E\u4E00\u540D\u76EE\u6807\u89D2\u8272\u7684\u4E00\u5F20\u88C5\u5907\u724C\uFF1F", function(card, player2, target) {
          return _status.event.targets.includes(target);
        }).set("targets", targets2).set("ai", function(target) {
          var att = get.attitude(player, target), eff = 0;
          target.getCards("e", function(card) {
            var val = get.value(card, target);
            eff = Math.max(eff, -val * att);
          });
          return eff;
        }).forResult();
        if (result.bool) {
          const target = result.targets[0];
          player.line(target, "green");
          const card = target.getDiscardableCards(player, "e").randomGet();
          if (card) {
            await target.discard(card);
          }
        }
      }
    },
    ai: {
      effect: {
        target(card) {
          if (card.name == "lebu" || card.name == "bingliang") {
            return 0.5;
          }
        }
      },
      combo: "refenli"
    }
  },
  //典韦
  olqiangxi: {
    audio: "qiangxi",
    audioname: ["ol_dianwei", "boss_lvbu3"],
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      if (player.hp < 1 && !player.hasCard((card) => lib.skill.olqiangxi.filterCard(card), "he")) {
        return false;
      }
      return game.hasPlayer((current) => lib.skill.olqiangxi.filterTarget(null, player, current));
    },
    filterCard(card) {
      return get.subtype(card) == "equip1";
    },
    position: "he",
    filterTarget(card, player, target) {
      if (target == player) {
        return false;
      }
      var stat = player.getStat()._olqiangxi;
      return !stat || !stat.includes(target);
    },
    selectCard() {
      if (_status.event.player.hp < 1) {
        return 1;
      }
      return [0, 1];
    },
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      var stat = player.getStat();
      if (!stat._olqiangxi) {
        stat._olqiangxi = [];
      }
      stat._olqiangxi.push(target);
      if (!cards2.length) {
        await player.damage("nosource", "nocard");
      }
      await target.damage("nocard");
    },
    ai: {
      damage: true,
      order: 8,
      result: {
        player(player, target) {
          if (ui.selected.cards.length) {
            return 0;
          }
          if (player.hp >= target.hp) {
            return -0.9;
          }
          if (player.hp <= 2) {
            return -10;
          }
          return get.damageEffect(player, player, player);
        },
        target(player, target) {
          if (!ui.selected.cards.length) {
            if (player.hp < 2) {
              return 0;
            }
            if (player.hp == 2 && target.hp >= 2) {
              return 0;
            }
            if (target.hp > player.hp) {
              return 0;
            }
          }
          return get.damageEffect(target, player, target);
        }
      },
      threaten: 1.5
    }
  },
  olninge: {
    audio: 2,
    trigger: { global: "damageEnd" },
    filter(event, player) {
      if (player != event.player && player != event.source) {
        return false;
      }
      return event.player.getHistory("damage").indexOf(event) == 1;
    },
    logTarget: "player",
    forced: true,
    async content(event, trigger, player) {
      await player.draw();
      await player.discardPlayerCard(trigger.player, true, "ej");
    }
  },
  //群太史慈
  rejixu: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hp > 0 && player.countCards("h") > 0;
    },
    filterTarget: lib.filter.notMe,
    selectTarget() {
      return [1, _status.event.player.hp];
    },
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const { targets } = event;
      if (!event.caicuolist) {
        event.caicuolist = [];
      }
      for (const target of targets) {
        const result = await target.chooseBool("\u662F\u5426\u62BC\u6740\uFF1F").set("ai", function() {
          const evt = _status.event.getParent(), player2 = get.player();
          if (get.attitude(player2, evt.player) > 0) {
            return evt.player.countCards("h", "sha") ? false : true;
          }
          if (evt.player.hasKnownCards(target, (c) => {
            return c.name == "sha";
          })) {
            return true;
          }
          return Math.random() < evt.player.countCards("h") / 4;
        }).forResult();
        if (!result) {
          continue;
        }
        if (result.bool) {
          target.chat("\u6709\u6740");
          game.log(target, "\u8BA4\u4E3A", player, "#g\u6709\u6740");
          if (!player.countCards("h", "sha")) {
            event.caicuolist.add(target);
          }
        } else {
          target.chat("\u6CA1\u6740");
          game.log(target, "\u8BA4\u4E3A", player, "#y\u6CA1\u6709\u6740");
          if (player.countCards("h", "sha")) {
            event.caicuolist.add(target);
          }
        }
      }
      player.popup(player.countCards("h", "sha") ? "\u6709\u6740" : "\u6CA1\u6740");
      game.log(player, player.countCards("h", "sha") ? "\u6709\u6740" : "\u6CA1\u6740");
      if (event.caicuolist.length > 0) {
        if (player.countCards("h", "sha")) {
          player.markAuto("rejixu_sha", event.caicuolist);
          player.addTempSkill("rejixu_sha", "phaseUseAfter");
        } else {
          for (const target of event.caicuolist) {
            if (target.countDiscardableCards(player, "he") > 0) {
              player.line(target);
              await player.discardPlayerCard(true, "he", target);
            }
          }
        }
        await player.draw(event.caicuolist.length);
      }
    },
    ai: {
      order() {
        return get.order({ name: "sha" }) + 0.6;
      },
      result: {
        target(player, target) {
          if (player.countCards("h", "sha")) {
            return get.effect(target, { name: "sha" }, player, target);
          } else {
            return get.effect(target, { name: "guohe_copy2" }, player, target);
          }
        }
      },
      expose: 0.4
    },
    subSkill: {
      sha: {
        audio: "rejixu",
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.getStorage("rejixu_sha").length;
            }
          }
        },
        charlotte: true,
        onremove: true,
        trigger: { player: "useCard2" },
        filter(event, player) {
          if (event.card.name != "sha") {
            return false;
          }
          for (var target of player.getStorage("rejixu_sha")) {
            if (event.targets.includes(target) || !target.isIn()) {
              return false;
            }
            if (lib.filter.targetEnabled2(event.card, player, target)) {
              return true;
            }
          }
          return false;
        },
        prompt: "\u662F\u5426\u53D1\u52A8\u3010\u51FB\u865A\u3011\uFF1F",
        prompt2(event, player) {
          var list = player.getStorage("rejixu_sha").filter(function(target) {
            if (event.targets.includes(target) || !target.isIn()) {
              return false;
            }
            return lib.filter.targetEnabled2(event.card, player, target);
          });
          return "\u4EE4" + get.translation(list) + "\u4E5F\u6210\u4E3A" + get.translation(event.card) + "\u7684\u76EE\u6807";
        },
        logTarget(event, player) {
          return player.getStorage("rejixu_sha").filter(function(target) {
            if (event.targets.includes(target) || !target.isIn()) {
              return false;
            }
            return lib.filter.targetEnabled2(event.card, player, target);
          });
        },
        check(event, player) {
          var eff = 0;
          var list = player.getStorage("rejixu_sha").filter(function(target) {
            if (event.targets.includes(target) || !target.isIn()) {
              return false;
            }
            return lib.filter.targetEnabled2(event.card, player, target);
          });
          for (var i of list) {
            eff += get.effect(i, event.card, player, player);
          }
          return eff > 0;
        },
        async content(event, trigger, player) {
          const list = player.getStorage("rejixu_sha").filter((target) => {
            if (trigger.targets.includes(target) || !target.isIn()) {
              return false;
            }
            return lib.filter.targetEnabled2(trigger.card, player, target);
          });
          if (list.length > 0) {
            trigger.targets.addArray(list);
            game.log(list, "\u4E5F\u6210\u4E3A\u4E86", trigger.card, "\u7684\u76EE\u6807");
          }
        }
      }
    }
  },
  //界刘封
  rexiansi: {
    inherit: "xiansi",
    audio: "xiansi",
    audioname: ["re_liufeng"],
    group: ["rexiansi2", "xiansix"]
  },
  rexiansi2: {
    enable: "chooseToUse",
    sourceSkill: "rexiansi",
    filter(event, player) {
      return player.getExpansions("xiansi").length > Math.max(0, player.hp) && event.filterCard({ name: "sha", isCard: true }, player, event);
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u9677\u55E3", player.getExpansions("xiansi"), "hidden");
      },
      backup(links, player) {
        return {
          viewAs: { name: "sha", isCard: true },
          filterCard: () => false,
          selectCard: -1,
          card: links[0],
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("rexiansi");
            await player2.loseToDiscardpile(lib.skill.rexiansi2_backup.card);
          }
        };
      },
      prompt: () => "\u8BF7\u9009\u62E9\u3010\u6740\u3011\u7684\u76EE\u6807"
    },
    ai: {
      order() {
        return get.order({ name: "sha" }) + 0.6;
      },
      result: { player: 1 }
    }
  },
  //界荀彧
  oljieming: {
    audio: 2,
    audioname2: { sxrm_caocao: "oljieming_sxrm_caocao", tw_sxrm_caocao: "oljieming_sxrm_caocao" },
    trigger: { player: ["damageEnd", "die"] },
    forceDie: true,
    filter(event, player) {
      if (event.name == "die") {
        return true;
      }
      return player.isIn() && event.num > 0;
    },
    getIndex(event) {
      return event.num || 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return target.maxHp > 0;
      }).set("ai", (target) => {
        const player2 = get.player();
        let att = get.attitude(player2, target);
        let draw = Math.min(5, target.maxHp) - target.countCards("h");
        if (draw >= 0) {
          if (target.hasSkillTag("nogain")) {
            att /= 6;
          }
          if (att > 2) {
            return Math.sqrt(draw + 1) * att;
          }
          return att / 3;
        }
        if (draw < -1) {
          if (target.hasSkillTag("nogain")) {
            att *= 6;
          }
          if (att < -2) {
            return -Math.sqrt(1 - draw) * att;
          }
        }
        return 0;
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      await target.draw(Math.min(5, target.maxHp));
      let num = target.countCards("h") - Math.min(5, target.maxHp);
      if (num > 0) {
        await target.chooseToDiscard("h", true, num, "allowChooseAll");
      }
    },
    ai: {
      expose: 0.2,
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "damage") && target.hp > 1) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            var max = 0;
            var players = game.filterPlayer();
            for (var i = 0; i < players.length; i++) {
              if (get.attitude(target, players[i]) > 0) {
                max = Math.max(Math.min(5, players[i].hp) - players[i].countCards("h"), max);
              }
            }
            switch (max) {
              case 0:
                return 2;
              case 1:
                return 1.5;
              case 2:
                return [1, 2];
              default:
                return [0, max];
            }
          }
          if ((card.name == "tao" || card.name == "caoyao") && target.hp > 1 && target.countCards("h") <= target.hp) {
            return [0, 0];
          }
        }
      }
    }
  },
  //OL华雄
  shizhan: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filterTarget(card, player, target) {
      return target != player && target.canUse("juedou", player);
    },
    async content(event, trigger, player) {
      await event.target.useCard({ name: "juedou", isCard: true }, player, "noai");
    },
    ai: {
      order: 2,
      result: {
        player(player, target) {
          return get.effect(player, { name: "juedou", isCard: true }, target, player);
        }
      }
    }
  },
  //刘谌
  rezhanjue: {
    audio: 2,
    enable: "phaseUse",
    filterCard(card) {
      return !card.hasGaintag("reqinwang");
    },
    selectCard: -1,
    position: "h",
    filter(event, player) {
      var stat = player.getStat().skill;
      if (stat.rezhanjue_draw && stat.rezhanjue_draw >= 3) {
        return false;
      }
      var hs = player.getCards("h", function(card) {
        return !card.hasGaintag("reqinwang");
      });
      if (!hs.length) {
        return false;
      }
      for (var i = 0; i < hs.length; i++) {
        var mod2 = game.checkMod(hs[i], player, "unchanged", "cardEnabled2", player);
        if (mod2 === false) {
          return false;
        }
      }
      return event.filterCard(get.autoViewAs({ name: "juedou" }, hs));
    },
    viewAs: { name: "juedou" },
    onuse(links, player) {
      player.addTempSkill("rezhanjue_effect", "phaseUseEnd");
    },
    ai: {
      order(item, player) {
        if (player.countCards("h") > 1) {
          return 0.8;
        }
        return 8;
      },
      tag: {
        respond: 2,
        respondSha: 2,
        damage: 1
      },
      result: {
        player(player, target) {
          let td = get.damageEffect(target, player, target);
          if (!td) {
            return 0;
          }
          let hs = player.getCards("h"), val = hs.reduce((acc, i) => acc - get.value(i, player), 0) / 6 + 1;
          if (td > 0) {
            return val;
          }
          if (player.hasSkillTag("directHit_ai", true, {
            target,
            card: get.autoViewAs({ name: "juedou" }, hs)
          })) {
            return val;
          }
          let pd = get.damageEffect(player, target, player), att = get.attitude(player, target);
          if (att > 0 && get.damageEffect(target, player, player) > pd) {
            return val;
          }
          let ts = target.mayHaveSha(player, "respond", null, "count");
          if (ts < 1 && ts * 8 < Math.pow(player.hp, 2)) {
            return val;
          }
          let damage = pd / get.attitude(player, player), ps = player.mayHaveSha(player, "respond", hs, "count");
          if (att > 0) {
            if (ts < 1) {
              return val;
            }
            return val + damage + 1;
          }
          if (pd >= 0) {
            return val + damage + 1;
          }
          if (ts - ps + Math.exp(0.8 - player.hp) < 1) {
            return val - ts;
          }
          return val + damage + 1 - ts;
        },
        target(player, target) {
          let td = get.damageEffect(target, player, target) / get.attitude(target, target);
          if (!td) {
            return 0;
          }
          let hs = player.getCards("h");
          if (td > 0 || player.hasSkillTag("directHit_ai", true, {
            target,
            card: get.autoViewAs({ name: "juedou" }, hs)
          })) {
            return td + 1;
          }
          let pd = get.damageEffect(player, target, player), att = get.attitude(player, target);
          if (att > 0) {
            return td + 1;
          }
          let ts = target.mayHaveSha(player, "respond", null, "count"), ps = player.mayHaveSha(player, "respond", hs, "count");
          if (ts < 1) {
            return td + 1;
          }
          if (pd >= 0) {
            return 0;
          }
          if (ts - ps < 1) {
            return td + 1 - ts;
          }
          return -ts;
        }
      },
      nokeep: true,
      skillTagFilter(player, tag, arg) {
        if (tag === "nokeep") {
          return (!arg || arg.card && get.name(arg.card) === "tao") && player.isPhaseUsing() && get.skillCount("rezhanjue_draw", player) < 3 && player.hasCard((card) => {
            return get.name(card) !== "tao" && !card.hasGaintag("reqinwang");
          }, "h");
        }
      }
    }
  },
  rezhanjue_effect: {
    audio: false,
    trigger: { player: "useCardAfter" },
    forced: true,
    popup: false,
    charlotte: true,
    sourceSkill: "rezhanjue",
    onremove(player) {
      delete player.getStat().skill.rezhanjue_draw;
    },
    filter(event, player) {
      return event.skill == "rezhanjue";
    },
    async content(event, trigger, player) {
      let stat = player.getStat().skill;
      if (!stat.rezhanjue_draw) {
        stat.rezhanjue_draw = 0;
      }
      stat.rezhanjue_draw++;
      await player.draw("nodelay");
      const list = game.filterPlayer(function(current) {
        if (current.getHistory("damage", function(evt) {
          return evt.card == trigger.card;
        }).length > 0) {
          if (current == player) {
            stat.rezhanjue_draw++;
          }
          return true;
        }
        return false;
      });
      if (list.length) {
        list.sortBySeat();
        await game.asyncDraw(list);
      }
      game.delay();
    }
  },
  reqinwang: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    zhuSkill: true,
    filter(event, player) {
      if (!player.hasZhuSkill("reqinwang")) {
        return false;
      }
      return game.hasPlayer(function(current) {
        return current != player && current.group == "shu" && player.hasZhuSkill("reqinwang", current);
      });
    },
    selectTarget: -1,
    filterTarget(card, player, current) {
      return current != player && current.group == "shu" && player.hasZhuSkill("reqinwang", current);
    },
    async content(event, trigger, player) {
      const { target } = event;
      if (target.hasCard(function(card) {
        return _status.connectMode || get.name(card, target) == "sha";
      }, "h")) {
        const result = await target.chooseCard(
          "\u662F\u5426\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u3010\u6740\u3011\uFF1F",
          function(card, player2) {
            return get.name(card, player2) == "sha";
          },
          "h"
        ).set("goon", get.attitude(target, player) > 0).set("ai", function(card) {
          return _status.event.goon ? 1 : 0;
        }).forResult();
        if (result == null ? void 0 : result.bool) {
          const card = result.cards[0];
          await target.give(card, player).set("gaintag", ["reqinwang"]);
          player.addTempSkill("reqinwang_clear");
          const result2 = await player.chooseBool("\u662F\u5426\u4EE4" + get.translation(target) + "\u6478\u4E00\u5F20\u724C\uFF1F").forResult();
          if (result2 == null ? void 0 : result2.bool) {
            await target.draw();
          }
        }
      }
    },
    ai: {
      order: 5,
      result: { player: 1 }
    },
    subSkill: {
      clear: {
        charlotte: true,
        onremove(player) {
          player.removeGaintag("reqinwang");
        }
      }
    }
  },
  //公孙瓒
  dcqiaomeng: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      if (!event.isFirstTarget || get.color(event.card) != "black") {
        return false;
      }
      for (var i of event.targets) {
        if (i != player && i.hasCard(function(card) {
          return lib.filter.canBeDiscarded(card, player, i);
        }, "he")) {
          return true;
        }
      }
      return false;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt("dcqiaomeng"), "\u9009\u62E9\u4E00\u540D\u4E0D\u4E3A\u81EA\u5DF1\u7684\u76EE\u6807\u89D2\u8272\uFF0C\u7136\u540E\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\u3002\u82E5\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u4E3A\uFF1A\u88C5\u5907\u724C\uFF0C\u4F60\u83B7\u5F97\u6B64\u724C\uFF1B\u9526\u56CA\u724C\uFF0C\u4F60\u4EE4" + get.translation(trigger.card) + "\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002", function(card, player2, target) {
        return target != player2 && _status.event.getTrigger().targets.includes(target) && target.hasCard(function(card2) {
          return lib.filter.canBeDiscarded(card2, player2, target);
        }, "he");
      }).set("ai", function(target) {
        const player2 = _status.event.player;
        return get.effect(target, { name: "guohe_copy2" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const {
        targets: [target]
      } = event;
      const result = await player.discardPlayerCard(target, true, "he").forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
        const card = result.cards[0], type = get.type2(card, false);
        if (type == "trick") {
          trigger.directHit.addArray(game.filterPlayer((current) => current != player));
        }
        if (type == "equip" && get.position(card, true) == "d") {
          await player.gain(card, "gain2");
        }
      }
    }
  },
  //杜畿
  reandong: {
    audio: 2,
    trigger: { player: "damageBegin2" },
    filter(event, player) {
      return event.source && event.source.isIn() && event.source != player;
    },
    logTarget: "source",
    async content(event, trigger, player) {
      const target = trigger.source, bool = player.storage.reandong;
      let str = get.translation(player), result;
      if (bool) {
        str = "\u81EA\u5DF1";
      }
      let choiceList = ["\u9632\u6B62" + str + "\u5373\u5C06\u53D7\u5230\u7684\u4F24\u5BB3\uFF0C\u4E14\u672C\u56DE\u5408\u5185\u7EA2\u6843\u724C\u4E0D\u8BA1\u5165" + (bool ? get.translation(target) : "\u81EA\u5DF1") + "\u7684\u624B\u724C\u4E0A\u9650\u3002"];
      if (!target.countCards("h")) {
        choiceList.push("\u4EE4" + str + "\u4E0B\u6B21\u53D1\u52A8\u3016\u5B89\u4E1C\u3017\u65F6\u6539\u4E3A\u81EA\u884C\u9009\u62E9");
      } else {
        choiceList.push("\u4EE4" + str + "\u89C2\u770B\u4F60\u7684\u624B\u724C\u5E76\u83B7\u5F97\u6240\u6709\u7EA2\u6843\u724C");
      }
      if (bool) {
        delete player.storage.reandong;
        result = await player.chooseControl().set("choiceList", choiceList).set("prompt", "\u5B89\u4E1C\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").forResult();
      } else {
        result = await target.chooseControl().set("choiceList", choiceList).set("prompt", "\u5B89\u4E1C\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", function(event2, target2) {
          const player2 = event2.player;
          const trigger2 = event2.getTrigger();
          if (get.attitude(target2, player2) > 0) {
            return 0;
          }
          const hs = target2.getGainableCards(player2, "h", (card) => get.suit(card) == "heart");
          if (hs.length) {
            const recover = hs.filter((card) => get.tag(card, "save") || get.tag(card, "recover")).length;
            if (trigger2.num <= recover) {
              return 0;
            }
          }
          return 1;
        }).forResult();
      }
      if ((result == null ? void 0 : result.index) == 0) {
        target.addTempSkill("reandong_ignore");
        trigger.cancel();
        await game.delayx();
      } else {
        if (!target.countCards("h")) {
          player.storage.reandong = true;
          await game.delayx();
        } else {
          await player.viewHandcards(target);
          const cards2 = target.getCards("h", function(card) {
            return get.suit(card, target) == "heart";
          });
          if (cards2.length > 0) {
            await player.gain(cards2, target, "give", "bySelf");
          }
        }
      }
    },
    ai: {
      maixie: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return [1, -1];
          }
          if (get.tag(card, "damage") && player != target && get.attitude(player, target) < 0) {
            let cards2 = player.getCards("h", function(cardx) {
              return card != cardx && (!card.cards || !card.cards.includes(cardx)) && get.suit(cardx) == "heart";
            });
            if (!cards2.length) {
              return;
            }
            const recover = cards2.filter((card2) => get.tag(card2, "save") || get.tag(card2, "recover")).length;
            if (recover >= target.getDamagedHp()) {
              let eff = player.needsToDiscard(0, (card2, player2) => get.suit(card2) != "heart" || !player2.canIgnoreHandcard(card2));
              return [0, 0, 0, eff / 10];
            }
            const val = get.value(cards2, target);
            if (val >= 6 + target.getDamagedHp()) {
              return [1, val / 10, 1, -val / 10];
            }
            return [1, 0.6];
          }
        }
      }
    },
    subSkill: {
      ignore: {
        mod: {
          ignoredHandcard(card, player) {
            if (get.suit(card) == "heart") {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name == "phaseDiscard" && get.suit(card) == "heart") {
              return false;
            }
          }
        },
        charlotte: true,
        marktext: "\u2665",
        intro: "\u7EA2\u6843\u724C\u4E8E\u672C\u56DE\u5408\u5185\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650"
      }
    }
  },
  reyingshi: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    direct: true,
    filter(event, player) {
      return player.countCards("h") > 0 && game.countPlayer() > 1;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const result = await player.chooseCardTarget({
        prompt: get.prompt("reyingshi"),
        prompt2: "\u64CD\u4F5C\u63D0\u793A\uFF1A\u9009\u62E9\u4E00\u5F20\u4F5C\u4E3A\u8D4F\u91D1\u7684\u624B\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4F5C\u4E3A\u8D4F\u91D1\u730E\u4EBA\u7684\u89D2\u8272A\u548C\u4F5C\u4E3A\u51FA\u6740\u76EE\u6807\u7684\u5176\u4ED6\u89D2\u8272B",
        filterCard: true,
        selectTarget: 2,
        position: "h",
        filterTarget(card, player2, target) {
          if (!ui.selected.targets.length) {
            return true;
          }
          return target != player2;
        },
        complexTarget: true,
        targetprompt: ["\u51FA\u6740", "\u88AB\u6740"],
        complexSelect: true,
        ai1(card) {
          return 1 / Math.max(1, get.value(card));
        },
        ai2(target) {
          var player2 = _status.event.player;
          if (!ui.selected.targets.length) {
            var att = get.attitude(player2, target);
            if (att < 0) {
              return 0;
            }
            if (target.hasSha()) {
              return Math.pow(target.countCards("h") + 1, 1.1) * (player2 == target ? 3 : 1);
            }
            return Math.sqrt(1 + target.countCards("h"));
          }
          return get.effect(target, { name: "sha" }, ui.selected.targets[0], player2);
        }
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length) && ((_b = result.targets) == null ? void 0 : _b.length)) {
        const targets = result.targets;
        player.logSkill("reyingshi", targets[1]);
        const card = result.cards[0];
        player.showCards(card, get.translation(player) + "\u5BF9" + get.translation(targets[1]) + "\u53D1\u52A8\u4E86\u3010\u5E94\u52BF\u3011");
        player.line(targets[0], "fire");
        const suit = get.suit(card), number = get.number(card);
        const cardx = Array.from(ui.cardPile.childNodes).filter((card2) => {
          if (card2.suit == suit && card2.number == number) {
            return true;
          }
        });
        if (cardx.length) {
          await player.showCards(cardx, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u5E94\u52BF\u3011`);
        }
        await game.delayx(2);
        const next = targets[0].chooseToUse(
          function(card2, player2, event2) {
            if (get.name(card2) != "sha") {
              return false;
            }
            return lib.filter.cardEnabled.apply(this, arguments) && lib.filter.targetEnabled(card2, player2, (event2 || _status.event).sourcex);
          },
          "###\u662F\u5426\u5BF9" + get.translation(targets[1]) + "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1F###\u82E5\u9009\u62E9\u4F7F\u7528\uFF0C\u5219\u83B7\u5F97\u8D4F\u91D1\uFF08" + get.translation(card) + "\uFF09\u3002\u82E5\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u518D\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E0E\u6B64\u724C\u82B1\u8272\u70B9\u6570\u76F8\u540C\u7684\u724C\u4F5C\u4E3A\u989D\u5916\u8D4F\u91D1\u3002"
        );
        next.set("addCount", false);
        next.set("complexSelect", true);
        next.set("filterTarget", function(card2, player2, target2) {
          if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
            return false;
          }
          return lib.filter.targetEnabled.apply(this, arguments);
        });
        next.set("sourcex", targets[1]);
        const result2 = await next.forResult();
        const target = targets[0];
        if ((result2 == null ? void 0 : result2.bool) && target.isIn()) {
          let cards2 = [], slice = 0;
          if (player != target && player.getCards("h").includes(card)) {
            cards2.push(card);
            slice++;
          }
          if (target.hasHistory("useCard", function(evt) {
            if (evt.getParent(2) != event) {
              return false;
            }
            return target.hasHistory("sourceDamage", function(evtx) {
              return evtx.card == evt.card;
            });
          })) {
            cards2.addArray(
              Array.from(ui.cardPile.childNodes).filter((cardx2) => {
                if (cardx2.suit == suit && cardx2.number == number) {
                  return true;
                }
              })
            );
            if (cards2.length > 0) {
              if (!slice) {
                await target.gain(cards2, "gain2");
              } else {
                setTimeout(
                  function() {
                    target.$gain2(cards2.slice(slice), true);
                  },
                  get.delayx(200, 200)
                );
                await target.gain(cards2, player, "give");
              }
            }
          } else {
            if (cards2.length > 0) {
              await target.gain(cards2, player, "give");
            }
          }
        }
      }
    }
  },
  //十周年沮授
  dcshibei: {
    audio: 2,
    audioname2: { tw_jushou: "shibei_xin_jushou" },
    trigger: { player: "damageEnd" },
    check(event, player) {
      return player.getHistory("damage").indexOf(event) == 0;
    },
    filter(event, player) {
      var index = player.getHistory("damage").indexOf(event);
      return index == 0 || index == 1;
    },
    forced: true,
    async content(event, trigger, player) {
      if (player.getHistory("damage").indexOf(trigger) > 0) {
        await player.loseHp();
      } else {
        await player.recover();
      }
    },
    subSkill: {
      damaged: {},
      ai: {}
    },
    ai: {
      maixie_defend: true,
      threaten: 0.9,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return;
          }
          if (target.hujia) {
            return;
          }
          if (player._shibei_tmp) {
            return;
          }
          if (target.hasSkill("shibei_ai")) {
            return;
          }
          if (_status.event.getParent("useCard", true) || _status.event.getParent("_wuxie", true)) {
            return;
          }
          if (get.tag(card, "damage")) {
            if (target.getHistory("damage").length > 0) {
              return [1, -2];
            } else {
              if (get.attitude(player, target) > 0 && target.hp > 1) {
                return 0;
              }
              if (get.attitude(player, target) < 0 && !player.hasSkillTag("damageBonus", "e", {
                target,
                card
              })) {
                if (card.name == "sha") {
                  return;
                }
                var sha = false;
                player._shibei_tmp = true;
                var num = player.countCards("h", function(card2) {
                  if (card2.name == "sha") {
                    if (sha) {
                      return false;
                    } else {
                      sha = true;
                    }
                  }
                  return get.tag(card2, "damage") && player.canUse(card2, target) && get.effect(target, card2, player, player) > 0;
                });
                delete player._shibei_tmp;
                if (player.hasSkillTag("damage")) {
                  num++;
                }
                if (num < 2) {
                  var enemies = player.getEnemies();
                  if (enemies.length == 1 && enemies[0] == target && player.needsToDiscard()) {
                    return;
                  }
                  return 0;
                }
              }
            }
          }
        }
      }
    }
  },
  dcjianying: {
    audio: 2,
    locked: false,
    mod: {
      aiOrder(player, card, num) {
        if (typeof card == "object" && player.isPhaseUsing()) {
          var evt = lib.skill.dcjianying.getLastUsed(player);
          if (evt && evt.card && (get.suit(evt.card) && get.suit(evt.card) == get.suit(card) || evt.card.number && evt.card.number == get.number(card))) {
            return num + 10;
          }
        }
      }
    },
    trigger: { player: "useCard" },
    frequent: true,
    getLastUsed(player, event) {
      var history = player.getAllHistory("useCard");
      var index;
      if (event) {
        index = history.indexOf(event) - 1;
      } else {
        index = history.length - 1;
      }
      if (index >= 0) {
        return history[index];
      }
      return false;
    },
    filter(event, player) {
      var evt = lib.skill.dcjianying.getLastUsed(player, event);
      if (!evt || !evt.card) {
        return false;
      }
      return lib.suit.includes(get.suit(evt.card)) && get.suit(evt.card) == get.suit(event.card) || typeof get.number(evt.card, false) == "number" && get.number(evt.card, false) == get.number(event.card);
    },
    async content(event, trigger, player) {
      await player.draw("nodelay");
    },
    group: "dcjianying_mark",
    init(player) {
      var history = player.getAllHistory("useCard");
      if (history.length) {
        var trigger = history[history.length - 1];
        if (get.suit(trigger.card, player) == "none" || typeof get.number(trigger.card, player) != "number") {
          return;
        }
        player.storage.dcjianying_mark = trigger.card;
        player.markSkill("dcjianying_mark");
        game.broadcastAll(
          function(player2, suit) {
            if (player2.marks.dcjianying_mark) {
              player2.marks.dcjianying_mark.firstChild.innerHTML = get.translation(suit);
            }
          },
          player,
          get.suit(trigger.card, player)
        );
      }
    },
    onremove(player) {
      player.unmarkSkill("dcjianying_mark");
      delete player.storage.dcjianying_mark;
    },
    subSkill: {
      mark: {
        charlotte: true,
        trigger: { player: "useCard1" },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          if (get.suit(trigger.card, player) == "none" || typeof get.number(trigger.card, player) != "number") {
            player.unmarkSkill("dcjianying_mark");
          } else {
            player.storage.dcjianying_mark = trigger.card;
            player.markSkill("dcjianying_mark");
            game.broadcastAll(
              function(player2, suit) {
                if (player2.marks.dcjianying_mark) {
                  player2.marks.dcjianying_mark.firstChild.innerHTML = get.translation(suit);
                }
              },
              player,
              get.suit(trigger.card, player)
            );
          }
        },
        intro: {
          markcount(card, player) {
            return get.strNumber(get.number(card, player));
          },
          content(card, player) {
            var suit = get.suit(card, player);
            var num = get.number(card, player);
            var str = "<li>\u4E0A\u4E00\u5F20\u724C\u7684\u82B1\u8272\uFF1A" + get.translation(suit);
            str += "<br><li>\u4E0A\u4E00\u5F20\u724C\u7684\u70B9\u6570\uFF1A" + get.strNumber(num);
            return str;
          }
        }
      }
    }
  },
  //十周年步练师
  dcanxu: {
    enable: "phaseUse",
    usable: 1,
    multitarget: true,
    audio: 2,
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      var num = target.countCards("h");
      if (ui.selected.targets.length) {
        return num < ui.selected.targets[0].countCards("h");
      }
      var players = game.filterPlayer();
      for (var i = 0; i < players.length; i++) {
        if (num > players[i].countCards("h")) {
          return true;
        }
      }
      return false;
    },
    selectTarget: 2,
    async content(event, trigger, player) {
      var _a;
      let gainner, giver;
      const { targets } = event;
      if (targets[0].countCards("h") < targets[1].countCards("h")) {
        gainner = targets[0];
        giver = targets[1];
      } else {
        gainner = targets[1];
        giver = targets[0];
      }
      const result = await gainner.gainPlayerCard(giver, true, "h", "visibleMove").forResult();
      if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
        const card = result.cards[0];
        if (gainner.getCards("h").includes(card) && get.suit(card, gainner) != "spade") {
          await player.draw();
        }
      }
      if (gainner.countCards("h") == giver.countCards("h")) {
        await player.recover();
      }
    },
    ai: {
      order: 10.5,
      threaten: 2.3,
      result: {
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
              if (num2 < num) {
                if (att2 > 0) {
                  return -3;
                }
                return -1;
              }
            }
            return 0;
          } else {
            return 1;
          }
        },
        player: 1
      }
    }
  },
  dczhuiyi: {
    audio: 2,
    trigger: { player: "die" },
    skillAnimation: true,
    animationColor: "wood",
    forceDie: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2("dczhuiyi"), function(card, player2, target) {
        return player2 != target && _status.event.sourcex != target;
      }).set("forceDie", true).set("ai", function(target) {
        var num = get.attitude(_status.event.player, target);
        if (num > 0) {
          if (target.hp == 1) {
            num += 2;
          }
          if (target.hp < target.maxHp) {
            num += 2;
          }
        }
        return num;
      }).set("sourcex", trigger.source).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await target.recover();
      await target.draw(game.countPlayer());
    },
    ai: {
      expose: 0.5
    }
  },
  //OL界蔡文姬
  olbeige: {
    audio: "beige",
    audioname: ["ol_caiwenji"],
    trigger: { global: "damageEnd" },
    logTarget: "player",
    filter(event, player) {
      return event.card && event.card.name == "sha" && event.player.isIn() && player.countCards("he") > 0;
    },
    check(event, player) {
      let att = get.attitude(player, event.player);
      if (event.player.hasSkill("xinleiji")) {
        return att > 0;
      }
      if (att > 0 || event.player.isHealthy()) {
        return true;
      }
      if (!event.source) {
        return true;
      }
      att = get.attitude(player, event.source);
      return att <= 0 || event.source.isTurnedOver();
    },
    prompt2: "\u4EE4\u5176\u8FDB\u884C\u5224\u5B9A\uFF0C\u7136\u540E\u4F60\u53EF\u6839\u636E\u5224\u5B9A\u7ED3\u679C\uFF0C\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u4EE4\u5176\u6267\u884C\u5BF9\u5E94\u6548\u679C\u3002",
    async content(event, trigger, player) {
      const target = trigger.player;
      const source = trigger.source;
      let result;
      result = await trigger.player.judge().forResult();
      const judgeResult = get.copy(result);
      let str = "\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u724C", strt = get.translation(target), strs = get.translation(source), goon = 0;
      switch (result.suit) {
        case "heart":
          if (target.isIn() && target.isDamaged()) {
            str += "\uFF0C\u4EE4" + strt + "\u56DE\u590D1\u70B9\u4F53\u529B";
            goon = get.recoverEffect(target, player, player);
          }
          break;
        case "diamond":
          if (target.isIn()) {
            str += "\uFF0C\u4EE4" + strt + "\u6478\u4E24\u5F20\u724C";
            goon = 2 * get.effect(target, { name: "draw" }, player, player);
          }
          break;
        case "spade":
          if (source && source.isIn()) {
            str += "\uFF0C\u4EE4" + strs + "\u7FFB" + (source.isTurnedOver() ? "\u56DE\u6B63" : "") + "\u9762";
            goon = get.attitude(player, source) * (source.isTurnedOver() ? 2 : -2);
          }
          break;
        case "club":
          if (source && source.isIn()) {
            str += "\uFF0C\u4EE4" + strs + "\u5F03\u7F6E\u4E24\u5F20\u724C";
            var cards2 = source.getCards("he").sort(function(a, b) {
              return get.value(a, source) - get.value(b, source);
            }).slice(0, 2);
            for (var i of cards2) {
              goon += get.value(i, source);
            }
            goon *= -get.sgn(get.attitude(player, source));
          }
          break;
      }
      str += "\uFF1F";
      var str2 = "\u82E5\u5F03\u7F6E\u70B9\u6570\u4E3A" + get.strNumber(result.number) + "\u7684\u724C\u5219\u6536\u56DE\u81EA\u5DF1\u5F03\u7F6E\u7684\u724C";
      if (get.position(result.card, true) == "d") {
        str2 += "\uFF1B\u82E5\u5F03\u7F6E\u82B1\u8272\u4E3A" + get.translation(result.suit) + "\u7684\u724C\u5219\u83B7\u5F97" + get.translation(result.card);
      }
      result = await player.chooseToDiscard({
        position: "he",
        prompt: str,
        prompt2: str2
      }).set("goon", goon).set("ai", function(card) {
        const { result: result2, goon: goon2, player: player2 } = get.event();
        let eff = Math.min(7, goon2);
        if (eff <= 0) {
          return 0;
        }
        if (get.suit(card, player2) == result2.suit) {
          eff += get.value(result2.card, player2);
        }
        if (get.number(card, player2) == result2.number) {
          return eff;
        }
        return eff - get.value(card);
      }).set("result", judgeResult).forResult();
      if (result.bool) {
        const card = result.cards[0];
        switch (judgeResult.suit) {
          case "heart":
            if (target.isIn() && target.isDamaged()) {
              await target.recover().forResult();
            }
            break;
          case "diamond":
            if (target.isIn()) {
              await target.draw(2).forResult();
            }
            break;
          case "spade":
            if (source && source.isIn()) {
              await source.turnOver().forResult();
            }
            player.addExpose(0.1);
            break;
          case "club":
            if (source && source.isIn() && source.countCards("he") > 0) {
              await source.chooseToDiscard(2, "he", true).forResult();
            }
            player.addExpose(0.1);
            break;
        }
        var gains = [];
        if (get.position(judgeResult.card, true) == "d" && get.suit(card, player) == judgeResult.suit) {
          gains.push(judgeResult.card);
        }
        if (get.position(card, true) == "d" && get.number(card, player) == judgeResult.number) {
          gains.push(card);
        }
        if (gains.length) {
          player.gain(gains, "gain2");
        }
      }
    }
  },
  //OL界张郃
  reqiaobian: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    locked: false,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      player.addMark("reqiaobian", 2);
      await game.delayx();
    },
    marktext: "\u53D8",
    intro: {
      name2: "\u53D8",
      content(storage, player) {
        var str = "\u5171\u6709" + (storage || 0) + "\u4E2A\u6807\u8BB0";
        if (player.storage.reqiaobian_jieshu) {
          str = "<li>" + str + "<br><li>\u5DF2\u8BB0\u5F55\u624B\u724C\u6570\uFF1A" + get.translation(player.storage.reqiaobian_jieshu);
        }
        return str;
      }
    },
    group: ["reqiaobian_judge", "reqiaobian_draw", "reqiaobian_use", "reqiaobian_discard", "reqiaobian_jieshu"],
    subSkill: {
      judge: {
        audio: "reqiaobian",
        trigger: { player: "phaseJudgeBefore" },
        direct: true,
        filter(event, player) {
          return player.hasMark("reqiaobian") || player.hasCard((card) => lib.filter.cardDiscardable(card, player, "reqiaobian_judge"), "he");
        },
        check(event, player) {
          return player.hasCard(function(card) {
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
        },
        async content(event, trigger, player) {
          let result;
          var choices = [];
          if (player.hasMark("reqiaobian")) {
            choices.push("\u5F03\u7F6E\u6807\u8BB0");
          }
          if (player.hasCard((card) => lib.filter.cardDiscardable(card, player, "reqiaobian_judge"), "he")) {
            choices.push("\u5F03\u7F6E\u724C");
          }
          choices.push("cancel2");
          result = await player.chooseControl(choices).set("prompt", "\u5DE7\u53D8\uFF1A\u662F\u5426\u8DF3\u8FC7\u5224\u5B9A\u9636\u6BB5\uFF1F").set("ai", function() {
            var evt = _status.event;
            if (lib.skill[evt.getParent().name].check(evt.getTrigger(), evt.player)) {
              return 0;
            }
            return "cancel2";
          }).forResult();
          if (result.control != "cancel2") {
            if (result.control == "\u5F03\u7F6E\u724C") {
              const discardResult = await player.chooseToDiscard("he", true).forResult();
              discardResult.logSkill = event.name;
            } else {
              player.logSkill(event.name);
              player.removeMark("reqiaobian", 1);
            }
            trigger.cancel();
          }
        }
      },
      draw: {
        audio: "reqiaobian",
        trigger: { player: "phaseDrawBefore" },
        direct: true,
        filter(event, player) {
          return player.hasMark("reqiaobian") || player.hasCard((card) => lib.filter.cardDiscardable(card, player, "reqiaobian_judge"), "he");
        },
        check(event, player) {
          return game.countPlayer(function(current) {
            if (current == player || current.countGainableCards(player, "h") == 0) {
              return false;
            }
            var att = get.attitude(player, current);
            if (current.hasSkill("tuntian")) {
              return att > 0;
            }
            return att < 1;
          }) > 1;
        },
        async content(event, trigger, player) {
          let result;
          var choices = [];
          if (player.hasMark("reqiaobian")) {
            choices.push("\u5F03\u7F6E\u6807\u8BB0");
          }
          if (player.hasCard((card) => lib.filter.cardDiscardable(card, player, "reqiaobian_draw"), "he")) {
            choices.push("\u5F03\u7F6E\u724C");
          }
          choices.push("cancel2");
          result = await player.chooseControl(choices).set("prompt", "\u5DE7\u53D8\uFF1A\u662F\u5426\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\uFF1F").set("ai", function() {
            var evt = _status.event;
            if (lib.skill[evt.getParent().name].check(evt.getTrigger(), evt.player)) {
              return 0;
            }
            return "cancel2";
          }).forResult();
          if (result.control != "cancel2") {
            if (result.control == "\u5F03\u7F6E\u724C") {
              const discardResult = await player.chooseToDiscard("he", true).forResult();
              discardResult.logSkill = event.name;
            } else {
              player.logSkill(event.name);
              player.removeMark("reqiaobian", 1);
            }
            trigger.cancel();
            if (game.hasPlayer((current) => current.countGainableCards(player, "h") > 0)) {
              result = await player.chooseTarget("\u662F\u5426\u83B7\u5F97\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\uFF1F", [1, 2], function(card, player2, target) {
                return target != player2 && target.countGainableCards(player2, "h") > 0;
              }).set("ai", function(target) {
                var att = get.attitude(_status.event.player, target);
                if (target.hasSkill("tuntian")) {
                  return att / 10;
                }
                return 1 - att;
              }).forResult();
              if (result.bool) {
                var targets = result.targets.sortBySeat();
                player.line(targets, "green");
                await player.gainMultiple(targets).forResult();
              }
            }
          }
        }
      },
      use: {
        audio: "reqiaobian",
        trigger: { player: "phaseUseBefore" },
        direct: true,
        filter(event, player) {
          return player.hasMark("reqiaobian") || player.hasCard((card) => lib.filter.cardDiscardable(card, player, "reqiaobian_judge"), "he");
        },
        check(event, player) {
          if (player.countCards("h", function(card) {
            return player.hasValueTarget(card, null, true);
          }) > 1) {
            return false;
          }
          return game.hasPlayer(function(current) {
            var att = get.sgn(get.attitude(player, current));
            if (att != 0) {
              var es = current.getCards("e");
              for (var i = 0; i < es.length; i++) {
                if (game.hasPlayer(function(current2) {
                  if (get.sgn(get.value(es[i], current)) != -att || get.value(es[i], current) < 5) {
                    return false;
                  }
                  var att2 = get.sgn(get.attitude(player, current2));
                  if (att == att2 || att2 != get.sgn(get.effect(current2, es[i], player, current2))) {
                    return false;
                  }
                  return current != current2 && !current2.isMin() && current2.canEquip(es[i]);
                })) {
                  return true;
                }
              }
            }
            if (att > 0) {
              var js = current.getCards("j", function(card) {
                return get.effect(
                  current,
                  {
                    name: card.viewAs || card.name,
                    cards: [card]
                  },
                  current,
                  current
                ) < -2;
              });
              for (var i = 0; i < js.length; i++) {
                if (game.hasPlayer(function(current2) {
                  var att2 = get.attitude(player, current2);
                  if (att2 >= 0) {
                    return false;
                  }
                  return current != current2 && current2.canAddJudge(js[i]);
                })) {
                  return true;
                }
              }
            }
          });
        },
        async content(event, trigger, player) {
          let result;
          var choices = [];
          if (player.hasMark("reqiaobian")) {
            choices.push("\u5F03\u7F6E\u6807\u8BB0");
          }
          if (player.hasCard((card) => lib.filter.cardDiscardable(card, player, "reqiaobian_use"), "he")) {
            choices.push("\u5F03\u7F6E\u724C");
          }
          choices.push("cancel2");
          result = await player.chooseControl(choices).set("prompt", "\u5DE7\u53D8\uFF1A\u662F\u5426\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\uFF1F").set("ai", function() {
            var evt = _status.event;
            if (lib.skill[evt.getParent().name].check(evt.getTrigger(), evt.player)) {
              return 0;
            }
            return "cancel2";
          }).forResult();
          if (result.control != "cancel2") {
            if (result.control == "\u5F03\u7F6E\u724C") {
              const discardResult = await player.chooseToDiscard("he", true).forResult();
              discardResult.logSkill = event.name;
            } else {
              player.logSkill(event.name);
              player.removeMark("reqiaobian", 1);
            }
            trigger.cancel();
            await player.moveCard().forResult();
          }
        }
      },
      discard: {
        audio: "reqiaobian",
        trigger: { player: "phaseDiscardBefore" },
        direct: true,
        filter(event, player) {
          return player.hasMark("reqiaobian") || player.hasCard((card) => lib.filter.cardDiscardable(card, player, "reqiaobian_judge"), "he");
        },
        check(event, player) {
          return player.needsToDiscard();
        },
        async content(event, trigger, player) {
          let result;
          var choices = [];
          if (player.hasMark("reqiaobian")) {
            choices.push("\u5F03\u7F6E\u6807\u8BB0");
          }
          if (player.hasCard((card) => lib.filter.cardDiscardable(card, player, "reqiaobian_discard"), "he")) {
            choices.push("\u5F03\u7F6E\u724C");
          }
          choices.push("cancel2");
          result = await player.chooseControl(choices).set("prompt", "\u5DE7\u53D8\uFF1A\u662F\u5426\u8DF3\u8FC7\u5F03\u724C\u9636\u6BB5\uFF1F").set("ai", function() {
            var evt = _status.event;
            if (lib.skill[evt.getParent().name].check(evt.getTrigger(), evt.player)) {
              return 0;
            }
            return "cancel2";
          }).forResult();
          if (result.control != "cancel2") {
            if (result.control == "\u5F03\u7F6E\u724C") {
              const discardResult = await player.chooseToDiscard("he", true).forResult();
              discardResult.logSkill = event.name;
            } else {
              player.logSkill(event.name);
              player.removeMark("reqiaobian", 1);
            }
            trigger.cancel();
          }
        }
      },
      jieshu: {
        audio: "reqiaobian",
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        filter(event, player) {
          return !player.getStorage("reqiaobian_jieshu").includes(player.countCards("h"));
        },
        async content(event, trigger, player) {
          player.addMark("reqiaobian", 1);
          player.markAuto("reqiaobian_jieshu", [player.countCards("h")]);
          player.storage.reqiaobian_jieshu.sort();
        }
      }
    }
  },
  //十周年徐庶
  rezhuhai: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    direct: true,
    filter(event, player) {
      return player != event.player && event.player.getHistory("sourceDamage").length > 0 && event.player.isIn() && (player.countCards("h") > 0 || player.canUse("guohe", event.player));
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      let result;
      var choiceList = ["\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A\u3010\u6740\u3011\u5BF9\u5176\u4F7F\u7528", "\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u8FC7\u6CB3\u62C6\u6865\u3011"];
      var bool = false, hs = player.getCards("h");
      for (var i of hs) {
        if (game.checkMod(i, player, "unchanged", "cardEnabled2", player) !== false && player.canUse(get.autoViewAs({ name: "sha" }, [i]), target, false)) {
          bool = true;
          break;
        }
      }
      var choices = [];
      if (bool) {
        choices.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "</span>";
      }
      if (player.canUse("guohe", target)) {
        choices.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
      }
      choices.push("cancel2");
      result = await player.chooseControl(choices).set("choiceList", choiceList).set("prompt", get.prompt("rezhuhai", target)).set("ai", function() {
        var choices2 = _status.event.controls;
        var eff1 = 0, eff2 = 0;
        var player2 = _status.event.player, target2 = _status.event.getTrigger().player;
        if (choices2.includes("\u9009\u9879\u4E00")) {
          eff1 = get.effect(target2, { name: "sha" }, player2, player2);
        }
        if (choices2.includes("\u9009\u9879\u4E8C")) {
          eff2 = get.effect(target2, { name: "guohe" }, player2, player2);
        }
        if (eff1 > 0 && (player2.hasSkill("xsqianxin") && player2.isDamaged() || eff1 > eff2)) {
          return "\u9009\u9879\u4E00";
        }
        if (eff2 > 0) {
          return "\u9009\u9879\u4E8C";
        }
        return "cancel2";
      }).forResult();
      if (result.control != "cancel2") {
        if (result.control == "\u9009\u9879\u4E00") {
          result = await player.chooseCard(
            "h",
            true,
            function(card, player2) {
              if (!game.checkMod(card, player2, "unchanged", "cardEnabled2", player2)) {
                return false;
              }
              return player2.canUse(get.autoViewAs({ name: "sha" }, [card]), _status.event.getTrigger().player, false);
            },
            "\u9009\u62E9\u4E00\u5F20\u624B\u724C\u5F53\u505A\u3010\u6740\u3011\u5BF9" + get.translation(trigger.player) + "\u4F7F\u7528"
          ).set("ai", function(card) {
            var player2 = _status.event.player;
            return get.effect(_status.event.getTrigger().player, get.autoViewAs({ name: "sha" }, [card]), player2, player2) / Math.max(1, get.value(card));
          }).forResult();
          if (result.bool) {
            await player.useCard({ name: "sha" }, result.cards, "rezhuhai", trigger.player, false).forResult();
          }
        } else {
          await player.useCard({ name: "guohe", isCard: true }, trigger.player, "rezhuhai").forResult();
        }
      }
    }
  },
  xsqianxin: {
    audio: 2,
    trigger: { source: "damageSource" },
    juexingji: true,
    forced: true,
    skillAnimation: true,
    animationColor: "orange",
    filter(event, player) {
      return player.isDamaged();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      await player.addSkills("rejianyan");
    },
    derivation: "rejianyan"
  },
  rejianyan: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      return game.hasPlayer((current) => current.group == "key" || current.hasSex("male"));
    },
    chooseButton: {
      dialog() {
        return ui.create.dialog("###\u8350\u8A00###" + get.translation("rejianyan_info"));
      },
      chooseControl(event, player) {
        const list = [], storage = player.getStorage("rejianyan_used");
        if (!storage.includes("color")) {
          list.addArray(["red", "black"]);
        }
        if (!storage.includes("type")) {
          list.addArray(["basic", "trick", "equip"]);
        }
        list.push("cancel2");
        return list;
      },
      check() {
        if (!_status.event.player.getStorage("rejianyan_used").includes("color")) {
          return "red";
        }
        return "trick";
      },
      backup(result, player) {
        return {
          audio: "rejianyan",
          filterCard: () => false,
          selectCard: -1,
          info: result.control,
          async content(event, trigger, player2) {
            let result2;
            let card = false;
            let info = lib.skill.rejianyan_backup.info;
            let info2 = info in lib.color ? "color" : "type";
            player2.addTempSkill("rejianyan_used", "phaseUseEnd");
            let func = (card2) => get[info2 == "type" ? "type2" : "color"](card2) == info;
            player2.markAuto("rejianyan_used", info2);
            card = get.cardPile2(func, "top");
            event.card = card;
            if (!card) {
              if (get.discardPile(func, "top")) {
                await game.washCard();
                card = get.cardPile2(func, "top");
              }
              if (!card) {
                return;
              }
            }
            player2.showCards(card, get.translation(player2) + "\u53D1\u52A8\u4E86\u3010\u8350\u8A00\u3011");
            result2 = await player2.chooseTarget(true, "\u9009\u62E9\u4E00\u540D\u89D2\u8272\u83B7\u5F97" + get.translation(card), function(card2, player3, target2) {
              return target2.group == "key" || target2.hasSex("male");
            }).set("ai", function(target2) {
              var player3 = _status.event.player, att = get.attitude(player3, target2);
              if (target2.hasSkill("nogain")) {
                att /= 10;
              }
              return att / Math.sqrt(get.distance(player3, target2, "absolute"));
            }).forResult();
            if (result2.bool) {
              var target = result2.targets[0];
              player2.line(target, "green");
              target.gain(card, "gain2");
            }
          },
          ai: { result: { player: 1 } }
        };
      }
    },
    ai: {
      order: 8,
      result: {
        player(player, target) {
          if (game.hasPlayer((current) => (current.group == "key" || current.hasSex("male")) && get.attitude(player, current) > 0)) {
            return 1;
          }
          return 0;
        }
      }
    },
    subSkill: { used: { charlotte: true, onremove: true }, backup: {} }
  },
  //野兽高顺
  decadexianzhen: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    filter(event, player) {
      return player.countCards("h") > 0 && !player.hasSkill("decadexianzhen2") && !player.hasSkill("decadexianzhen3");
    },
    async content(event, trigger, player) {
      const target = event.target;
      let result;
      result = await player.chooseToCompare(target).forResult();
      if (result.bool) {
        player.storage.decadexianzhen2 = target;
        player.addTempSkill("decadexianzhen2");
      } else {
        player.addTempSkill("decadexianzhen3");
      }
    },
    ai: {
      order(name, player) {
        var cards2 = player.getCards("h");
        if (player.countCards("h", "sha") == 0) {
          return 1;
        }
        for (var i = 0; i < cards2.length; i++) {
          if (cards2[i].name != "sha" && get.number(cards2[i]) > 11 && get.value(cards2[i]) < 7) {
            return 9;
          }
        }
        return get.order({ name: "sha" }) - 1;
      },
      result: {
        player(player) {
          if (player.countCards("h", "sha") > 0) {
            return 0;
          }
          var num = player.countCards("h");
          if (num > player.hp) {
            return 0;
          }
          if (num == 1) {
            return -2;
          }
          if (num == 2) {
            return -1;
          }
          return -0.7;
        },
        target(player, target) {
          var num = target.countCards("h");
          if (num == 1) {
            return -1;
          }
          if (num == 2) {
            return -0.7;
          }
          return -0.5;
        }
      },
      threaten: 1.3
    }
  },
  decadexianzhen2: {
    audio: "decadexianzhen",
    charlotte: true,
    onremove: true,
    sourceSkill: "decadexianzhen",
    mod: {
      targetInRange(card, player, target) {
        if (target == player.storage.decadexianzhen2) {
          return true;
        }
      },
      cardUsableTarget(card, player, target) {
        if (target == player.storage.decadexianzhen2) {
          return true;
        }
      }
    },
    ai: {
      unequip: true,
      skillTagFilter(player, tag, arg) {
        if (arg.target != player.storage.decadexianzhen2) {
          return false;
        }
      }
    },
    group: "decadexianzhen2_damage",
    subSkill: {
      damage: {
        audio: "decadexianzhen",
        trigger: { source: "damageBegin1" },
        forced: true,
        filter(event, player) {
          return event.card && event.player == player.storage.decadexianzhen2 && !player.hasHistory("custom", function(evt) {
            return evt.name == "decadexianzhen" && evt.cardname == event.card.name;
          });
        },
        logTarget: "player",
        async content(event, trigger, player) {
          trigger.num++;
          player.getHistory("custom").push({
            name: "decadexianzhen",
            cardname: trigger.card.name
          });
        }
      }
    }
  },
  decadexianzhen3: {
    charlotte: true,
    mod: {
      cardEnabled(card) {
        if (card.name == "sha") {
          return false;
        }
      },
      ignoredHandcard(card, player) {
        if (get.name(card) == "sha") {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && get.name(card) == "sha") {
          return false;
        }
      }
    }
  },
  decadejinjiu: {
    global: "decadejinjiu_global",
    mod: {
      cardname(card) {
        if (card.name == "jiu") {
          return "sha";
        }
      },
      cardnumber(card) {
        if (card.name == "jiu") {
          return 13;
        }
      }
    },
    audio: 2,
    audioname2: {
      ol_gaoshun: "rejinjiu"
    },
    trigger: { player: ["useCard1", "respond"] },
    filter(event, player) {
      return event.card.name == "sha" && !event.skill && event.cards && event.cards.length == 1 && event.cards[0].name == "jiu";
    },
    forced: true,
    firstDo: true,
    async content(_) {
    },
    subSkill: {
      global: {
        mod: {
          cardEnabled(card, player) {
            if (card.name == "jiu") {
              var source = _status.currentPhase;
              if (source && source != player && source.hasSkill("decadejinjiu")) {
                return false;
              }
            }
          },
          cardSavable(card, player) {
            if (card.name == "jiu") {
              var source = _status.currentPhase;
              if (source && source != player && source.hasSkill("decadejinjiu")) {
                return false;
              }
            }
          }
        }
      }
    }
  },
  rebotu: {
    audio: "botu",
    trigger: { player: "phaseEnd" },
    frequent: true,
    filter(event, player) {
      if (player.countMark("rebotu_used") >= Math.min(3, game.countPlayer())) {
        return false;
      }
      var suits = [];
      game.getGlobalHistory("cardMove", function(evt) {
        if (suits.length >= 4) {
          return;
        }
        if (evt.name == "lose") {
          if (evt.position == ui.discardPile) {
            for (var i of evt.cards) {
              suits.add(get.suit(i, false));
            }
          }
        } else {
          if (evt.name == "cardsDiscard") {
            for (var i of evt.cards) {
              suits.add(get.suit(i, false));
            }
          }
        }
      });
      return suits.length >= 4;
    },
    async content(event, trigger, player) {
      player.addTempSkill("rebotu_used", "roundStart");
      player.addMark("rebotu_used", 1, false);
      player.insertPhase();
    },
    group: "rebotu_mark",
    subSkill: {
      used: {
        onremove: true,
        charlotte: true
      },
      mark: {
        trigger: {
          global: ["loseAfter", "cardsDiscardAfter"],
          player: "phaseAfter"
        },
        forced: true,
        firstDo: true,
        silent: true,
        filter(event, player) {
          if (event.name == "phase") {
            return true;
          }
          if (player != _status.currentPhase) {
            return false;
          }
          if (event.name == "lose") {
            return event.position == ui.discardPile;
          }
          return true;
        },
        async content(event, trigger, player) {
          if (trigger.name == "phase") {
            player.unmarkSkill("rebotu_mark");
            return;
          }
          const suits = [];
          game.getGlobalHistory("cardMove", (evt) => {
            if (suits.length >= 4) {
              return false;
            }
            if (evt.name == "lose") {
              if (evt.position == ui.discardPile) {
                for (const c of evt.cards) {
                  suits.add(get.suit(c, false));
                }
              }
            } else if (evt.name == "cardsDiscard") {
              for (const c of evt.cards) {
                suits.add(get.suit(c, false));
              }
            }
            return false;
          });
          player.storage.rebotu_mark = suits;
          player.markSkill("rebotu_mark");
        },
        intro: {
          onunmark: true,
          content: "\u672C\u56DE\u5408\u5DF2\u6709$\u82B1\u8272\u7684\u724C\u8FDB\u5165\u8FC7\u5F03\u724C\u5806"
        }
      }
    }
  },
  xinganlu: {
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
      if (ui.selected.targets[0].countCards("e") == 0 && target.countCards("e") == 0) {
        return false;
      }
      return true;
    },
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const targets = event.targets;
      await targets[0].swapEquip(targets[1]).forResult();
      await game.delayex().forResult();
      var num = Math.abs(targets[0].countCards("e") - targets[1].countCards("e"));
      if (num > player.getDamagedHp()) {
        await player.chooseToDiscard("h", 2, true).forResult();
      }
    },
    ai: {
      order: 10,
      expose: 0.2,
      threaten(player, target) {
        return 0.8 * Math.max(1 + target.maxHp - target.hp);
      },
      result: {
        target(player, target) {
          if (!ui.selected.targets.length) {
            return -get.value(target.getCards("e"), target);
          }
          var target2 = ui.selected.targets[0];
          var eff_target = get.value(target2.getCards("e"), target) - get.value(target.getCards("e"), target);
          if (get.sgn(eff_target) == get.sgn(-get.value(target2.getCards("e"), target2))) {
            return 0;
          }
          return eff_target;
        }
      }
    }
  },
  xinbuyi: {
    audio: 2,
    trigger: { global: "dying" },
    filter(event, player) {
      return event.player.countCards("h") > 0;
    },
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    async content(event, trigger, player) {
      let result;
      if (player == trigger.player) {
        result = await player.chooseCard("h", true).set("ai", function(card2) {
          if (get.type(card2) != "basic") {
            return 100 - get.value(card2);
          }
          return 0;
        }).forResult();
      } else {
        result = await player.choosePlayerCard("h", trigger.player, true).forResult();
      }
      var card = result.cards[0], target = trigger.player;
      player.showCards(card, get.translation(player) + "\u5BF9" + (player == target ? "\u81EA\u5DF1" : get.translation(target)) + "\u53D1\u52A8\u4E86\u3010\u8865\u76CA\u3011");
      if (get.type(card, null, target) != "basic") {
        target.discard(card);
        target.recover();
        if (target.countCards("h") == 1) {
          target.draw();
        }
      }
    },
    logTarget: "player"
  },
  rejiaozhao: {
    audio: 2,
    enable: "phaseUse",
    group: "rejiaozhao_base",
    locked: false,
    mod: {
      targetEnabled(card, player, target) {
        if (player == target && card.storage && card.storage.rejiaozhao) {
          return false;
        }
      }
    },
    filter(event, player) {
      return player.hasMark("redanxin") && player.countCards("h") && player.getStorage("rejiaozhao_clear").length < player.countMark("redanxin");
    },
    chooseButton: {
      dialog(event, player) {
        var list = [], storage = player.getStorage("rejiaozhao_clear");
        for (var name of lib.inpile) {
          var type = get.type(name);
          if ((type == "basic" || type == "trick") && !storage.includes(type)) {
            list.push([type, "", name]);
            if (name == "sha") {
              for (var nature of lib.inpile_nature) {
                list.push([type, "", name, nature]);
              }
            }
          }
        }
        return ui.create.dialog("\u77EB\u8BCF", [list, "vcard"]);
      },
      filter(button, player) {
        var card = { name: button.link[2], nature: button.link[3] };
        if (player.countMark("redanxin") < 2) {
          card.storage = { rejiaozhao: true };
        }
        var evt = _status.event.getParent();
        return evt.filterCard(card, player, evt);
      },
      check(button) {
        var card = { name: button.link[2], nature: button.link[3] }, player = _status.event.player;
        if (player.countMark("redanxin") < 2) {
          card.storage = { rejiaozhao: true };
        }
        return player.getUseValue(card, null, true);
      },
      backup(links, player) {
        var next = {
          audio: "redanxin",
          viewAs: { name: links[0][2], nature: links[0][3] },
          filterCard: true,
          position: "h",
          popname: true,
          ai1: (card) => 8 - get.value(card),
          onuse(result, player2) {
            player2.addTempSkill("rejiaozhao_clear", "phaseUseAfter");
            player2.markAuto("rejiaozhao_clear", [get.type(result.card)]);
          }
        };
        if (player.countMark("redanxin") < 2) {
          next.viewAs.storage = { rejiaozhao: true };
        }
        return next;
      },
      prompt(links) {
        return "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    ai: {
      order: 6,
      result: {
        player: 1
      }
    },
    derivation: ["rejiaozhao_lv2", "rejiaozhao_lv3"],
    subSkill: {
      clear: { onremove: true },
      base: {
        audio: "rejiaozhao",
        enable: "phaseUse",
        usable: 1,
        filter(event, player) {
          if (player.hasMark("redanxin")) {
            return false;
          }
          return player.countCards("h") > 0 && game.hasPlayer((current) => current != player);
        },
        filterCard: true,
        position: "h",
        discard: false,
        lose: false,
        check(card) {
          return 1 / Math.max(1, _status.event.player.getUseValue(card));
        },
        prompt: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u624B\u724C\uFF0C\u5E76\u4EE4\u4E00\u540D\u8DDD\u79BB\u4F60\u6700\u8FD1\u7684\u89D2\u8272\u9009\u62E9\u4E00\u79CD\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u724C\u540D\u3002\u4F60\u53EF\u5C06\u6B64\u724C\u5F53\u505A\u5176\u58F0\u660E\u7684\u724C\u4F7F\u7528\u76F4\u5230\u6B64\u9636\u6BB5\u7ED3\u675F\uFF08\u4F60\u4E0D\u662F\u6B64\u724C\u7684\u5408\u6CD5\u76EE\u6807\uFF09\u3002",
        async content(event, trigger, player) {
          const cards2 = event.cards;
          let result;
          player.showCards(cards2);
          var targets = game.filterPlayer();
          targets.remove(player);
          targets.sort(function(a, b) {
            return Math.max(1, get.distance(player, a)) - Math.max(1, get.distance(player, b));
          });
          var distance = Math.max(1, get.distance(player, targets[0]));
          for (var i = 1; i < targets.length; i++) {
            if (Math.max(1, get.distance(player, targets[i])) > distance) {
              targets.splice(i);
              break;
            }
          }
          result = await player.chooseTarget("\u8BF7\u9009\u62E9\u3010\u77EB\u8BCF\u3011\u7684\u76EE\u6807", true, function(card, player2, target2) {
            return _status.event.targets.includes(target2);
          }).set("ai", function(target2) {
            return get.attitude(_status.event.player, target2);
          }).set("targets", targets).forResult();
          if (!result.bool) {
            return;
          }
          var target = result.targets[0];
          event.target = target;
          var list = [];
          for (var i = 0; i < lib.inpile.length; i++) {
            var name = lib.inpile[i];
            if (name == "sha") {
              list.push(["\u57FA\u672C", "", "sha"]);
              for (var j of lib.inpile_nature) {
                list.push(["\u57FA\u672C", "", "sha", j]);
              }
            } else if (get.type(name) == "basic") {
              list.push(["\u57FA\u672C", "", name]);
            } else if (get.type(name) == "trick") {
              list.push(["\u9526\u56CA", "", name]);
            }
          }
          result = await target.chooseButton(["\u77EB\u8BCF", [list, "vcard"]], true).set("ai", function(button) {
            var player2 = _status.event.getParent().player, card = {
              name: button.link[2],
              nature: button.link[3],
              storage: {
                rejiaozhao: true
              }
            };
            return player2.getUseValue(card, null, true) * _status.event.att;
          }).set("att", get.attitude(event.target, player) > 0 ? 1 : -1).forResult();
          var chosen = result.links[0][2];
          var nature = result.links[0][3];
          var fakecard = {
            name: chosen,
            storage: { rejiaozhao: true }
          };
          if (nature) {
            fakecard.nature = nature;
          }
          event.target.showCards(
            game.createCard({
              name: chosen,
              nature,
              suit: cards2[0].suit,
              number: cards2[0].number
            }),
            get.translation(event.target) + "\u58F0\u660E\u4E86" + get.translation(chosen)
          );
          game.broadcastAll(
            (player2, fakecard2) => {
              player2.storage.rejiaozhao_viewas = fakecard2;
            },
            player,
            fakecard
          );
          cards2[0].addGaintag("rejiaozhao");
          player.addTempSkill("rejiaozhao_viewas", "phaseUseEnd");
        },
        ai: {
          order: 9,
          result: {
            player: 1
          }
        }
      },
      backup: { audio: "rejiaozhao" },
      viewas: {
        enable: "phaseUse",
        mod: {
          targetEnabled(card, player, target) {
            if (player == target && card.storage && card.storage.rejiaozhao) {
              return false;
            }
          }
        },
        filter(event, player) {
          if (!player.storage.rejiaozhao_viewas) {
            return false;
          }
          var cards2 = player.getCards("h", function(card2) {
            return card2.hasGaintag("rejiaozhao");
          });
          if (!cards2.length) {
            return false;
          }
          if (!game.checkMod(cards2[0], player, "unchanged", "cardEnabled2", player)) {
            return false;
          }
          var card = get.autoViewAs(player.storage.rejiaozhao_viewas, cards2);
          return event.filterCard(card, player, event);
        },
        viewAs(cards2, player) {
          return player.storage.rejiaozhao_viewas;
        },
        filterCard(card) {
          return card.hasGaintag("rejiaozhao");
        },
        selectCard: -1,
        position: "h",
        popname: true,
        prompt() {
          return "\u5C06\u201C\u77EB\u8BCF\u201D\u724C\u5F53\u505A" + get.translation(_status.event.player.storage.rejiaozhao_viewas) + "\u4F7F\u7528";
        },
        onremove(player) {
          player.removeGaintag("rejiaozhao");
          delete player.storage.rejiaozhao_viewas;
        },
        ai: { order: 8 }
      }
    }
  },
  redanxin: {
    audio: 2,
    trigger: { player: "damageEnd" },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw();
      if (player.countMark("redanxin") < 2) {
        player.addMark("redanxin", 1, false);
      }
    },
    intro: { content: "\u5F53\u524D\u5347\u7EA7\u7B49\u7EA7\uFF1ALv#" },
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
          if (!target.hasSkill("rejiaozhao") || target.countMark("redanxin") > 1) {
            return [1, 1];
          }
          return [1, 0.8 * target.hp - 0.4];
        }
      }
    }
  },
  //马岱
  reqianxi: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    frequent: true,
    async content(event, trigger, player) {
      let result;
      await player.draw();
      if (player.hasCard((card) => {
        return lib.filter.cardDiscardable(card, player, "reqianxi");
      }, "he")) {
        result = await player.chooseToDiscard("he", true).set("ai", (card) => {
          let player2 = get.event().player;
          if (get.color(card, player2)) {
            return 7 - get.value(card, player2);
          }
          return 4 - get.value(card, player2);
        }).forResult();
      } else {
        return;
      }
      if (result.bool && game.hasPlayer((current) => current != player && get.distance(player, current) <= 1)) {
        var selectedColor = get.color(result.cards[0], player);
        var color = get.translation(selectedColor);
        result = await player.chooseTarget(true, "\u9009\u62E9\u3010\u6F5C\u88AD\u3011\u7684\u76EE\u6807", "\u4EE4\u5176\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA" + color + "\u724C\uFF0C\u4E14" + color + "\u9632\u5177\u5931\u6548\uFF0C\u4E14\u56DE\u590D\u4F53\u529B\u65F6\uFF0C\u4F60\u6478\u4E24\u5F20\u724C", function(card, player2, target2) {
          return target2 != player2 && get.distance(player2, target2) <= 1;
        }).set("ai", function(target2) {
          return -get.attitude(_status.event.player, target2) * Math.sqrt(1 + target2.countCards("he"));
        }).forResult();
      } else {
        return;
      }
      if (result.bool) {
        var target = result.targets[0];
        player.line(target, "green");
        target.storage.reqianxi_effect = [selectedColor, player];
        target.addTempSkill("reqianxi_effect");
        target.markSkill("reqianxi_effect");
      }
    },
    subSkill: {
      effect: {
        mark: true,
        intro: {
          markcount: () => 0,
          content(storage, player) {
            var color = get.translation(storage[0]), source = get.translation(storage[1]);
            return "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA" + color + "\u724C\uFF0C\u4E14" + color + "\u9632\u5177\u5931\u6548\uFF0C\u4E14\u56DE\u590D\u4F53\u529B\u65F6\uFF0C" + source + "\u6478\u4E24\u5F20\u724C";
          }
        },
        charlotte: true,
        onremove: true,
        mod: {
          cardEnabled2(card, player) {
            if (get.itemtype(card) == "card" && get.color(card) == player.getStorage("reqianxi_effect")[0]) {
              return false;
            }
          }
        },
        trigger: { player: "recoverEnd" },
        forced: true,
        popup: false,
        filter(event, player) {
          return player.storage.reqianxi_effect && player.storage.reqianxi_effect[1].isIn();
        },
        async content(event, trigger, player) {
          const target = player.storage.reqianxi_effect[1];
          target.logSkill("reqianxi", player);
          await target.draw(2);
        },
        ai: {
          unequip2: true,
          skillTagFilter(player) {
            var evt = _status.event, color = player.getStorage("reqianxi_effect")[0];
            if (evt.name == "lose" && evt.loseEquip) {
              var card = evt.cards[evt.num];
              if (card && get.subtype(card, false) == "equip2" && get.color(card) == color) {
                return true;
              }
              return false;
            } else {
              var equip = player.getEquip(2);
              if (equip && get.color(equip) == color) {
                return true;
              }
              return false;
            }
          }
        }
      }
    }
  },
  //徐晃
  olduanliang: {
    audio: 2,
    locked: false,
    enable: "chooseToUse",
    filterCard(card) {
      return get.type2(card) != "trick" && get.color(card) == "black";
    },
    filter(event, player) {
      return player.hasCard((card) => get.type2(card) != "trick" && get.color(card) == "black", "hes");
    },
    position: "hes",
    viewAs: { name: "bingliang" },
    prompt: "\u5C06\u4E00\u5F20\u9ED1\u8272\u975E\u9526\u56CA\u724C\u5F53\u505A\u5175\u7CAE\u5BF8\u65AD\u4F7F\u7528",
    check(card) {
      return 6 - get.value(card);
    },
    ai: {
      order: 9
    },
    mod: {
      targetInRange(card, player, target) {
        if (card.name == "bingliang" && !player.getStat("damage")) {
          return true;
        }
      }
    }
  },
  oljiezi: {
    audio: 2,
    trigger: { global: ["phaseDrawSkipped", "phaseDrawCancelled"] },
    direct: true,
    async content(event, trigger, player) {
      let result = await player.chooseTarget(get.prompt("oljiezi"), "\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002\u82E5\u8BE5\u89D2\u8272\uFF1A\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u5C11\u4E14\u6CA1\u6709\u201C\u8F8E\u201D\uFF0C\u5219\u5176\u83B7\u5F97\u4E00\u679A\u201C\u8F8E\u201D\u3002\u5426\u5219\u5176\u6478\u4E00\u5F20\u724C\u3002").set("ai", function(target2) {
        var att = get.attitude(_status.event.player, target2);
        if (!target2.hasMark("oljiezi") && target2.isMinHandcard()) {
          att *= 2;
        }
        return att;
      }).forResult();
      if (result.bool) {
        var target = result.targets[0];
        player.logSkill("oljiezi", target);
        if (!target.hasMark("oljiezi") && target.isMinHandcard()) {
          target.addMark("oljiezi", 1);
        } else {
          target.draw();
        }
      }
    },
    marktext: "\u8F8E",
    intro: {
      name2: "\u8F8E",
      content: "mark",
      onunmark: true
    },
    group: "oljiezi_extra",
    subSkill: {
      extra: {
        audio: "oljiezi",
        trigger: { global: "phaseDrawAfter" },
        forced: true,
        filter(event, player) {
          return event.player.hasMark("oljiezi");
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const evt = trigger.getParent("phase", true, true);
          if (evt == null ? void 0 : evt.phaseList) {
            evt.phaseList.splice(evt.num + 1, 0, "phaseDraw|oljiezi");
          }
          trigger.player.removeMark("oljiezi", trigger.player.countMark("oljiezi"));
        }
      }
    }
  },
  //界护驾
  rehujia: {
    audio: "hujia",
    inherit: "hujia",
    filter(event, player) {
      if (event.responded) {
        return false;
      }
      if (player.storage.hujiaing) {
        return false;
      }
      if (!player.hasZhuSkill("rehujia")) {
        return false;
      }
      if (!event.filterCard({ name: "shan" }, player, event)) {
        return false;
      }
      return game.hasPlayer((current) => current != player && current.group == "wei");
    },
    ai: {
      respondShan: true,
      skillTagFilter(player) {
        if (player.storage.hujiaing) {
          return false;
        }
        if (!player.hasZhuSkill("rehujia")) {
          return false;
        }
        return game.hasPlayer((current) => current != player && current.group == "wei");
      }
    },
    group: "rehujia_draw",
    subSkill: {
      draw: {
        trigger: { global: ["useCard", "respond"] },
        usable: 1,
        filter(event, player) {
          return event.card.name == "shan" && event.player != player && event.player.group == "wei" && event.player.isIn() && event.player != _status.currentPhase && player.hasZhuSkill("rehujia");
        },
        async cost(event, trigger, player) {
          event.result = await trigger.player.chooseBool(`\u62A4\u9A7E\uFF1A\u662F\u5426\u4EE4${get.translation(player)}\u6478\u4E00\u5F20\u724C\uFF1F`).set("ai", () => {
            const evt = _status.event;
            return get.attitude(evt.player, evt.getParent().player) > 0;
          }).forResult();
        },
        async content(event, trigger, player) {
          trigger.player.line(player, "fire");
          await player.draw();
        }
      }
    }
  },
  //夏侯氏
  reqiaoshi: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return event.player != player && event.player.countCards("h") == player.countCards("h") && event.player.isIn();
    },
    check(event, player) {
      return get.attitude(player, event.player) >= 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      while (player.isIn() && target.isIn()) {
        const list1 = (await player.draw("nodelay").forResult()).cards;
        const list2 = (await target.draw().forResult()).cards;
        await game.delayx();
        if ([list1, list2].every((cards2) => get.itemtype(cards2) == "cards") && list1.length == list2.length && list1.map((card) => get.suit(card, player)).toUniqued().every((suit) => list2.some((card) => get.suit(card, target) == suit))) {
          const result = await player.chooseBool("\u662F\u5426\u7EE7\u7EED\u53D1\u52A8\u3010\u6A35\u62FE\u3011\uFF1F", `\u548C${get.translation(target)}\u5404\u6478\u4E00\u5F20\u724C`).forResult();
          if (!(result == null ? void 0 : result.bool)) {
            break;
          }
        } else {
          break;
        }
      }
    },
    ai: { expose: 0.1 }
  },
  reyanyu: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCard((card) => lib.skill.reyanyu.filterCard(card, player), "h");
    },
    filterCard: (card, player) => get.name(card) == "sha" && player.canRecast(card),
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      await player.recast(cards2);
    },
    ai: {
      basic: {
        order: 1
      },
      result: {
        player: 1
      }
    },
    group: "reyanyu2"
  },
  reyanyu2: {
    trigger: { player: "phaseUseEnd" },
    direct: true,
    sourceSkill: "reyanyu",
    filter: (event, player) => player.hasHistory("useSkill", (evt) => evt.skill == "reyanyu" && evt.event.getParent(2) == event) && game.hasPlayer((target) => target.hasSex("male") && target != player),
    async content(event, trigger, player) {
      let result;
      const num = Math.min(3, player.getHistory("useSkill", (evt) => evt.skill == "reyanyu" && evt.event.getParent(2) == trigger).length);
      result = await player.chooseTarget(get.prompt("reyanyu"), "\u4EE4\u4E00\u540D\u7537\u6027\u89D2\u8272\u6478" + get.cnNumber(num) + "\u5F20\u724C", function(card, player2, target) {
        return target.hasSex("male") && target != player2;
      }).set("ai", function(target) {
        return get.attitude(_status.event.player, target);
      }).forResult();
      if (result.bool) {
        player.logSkill("reyanyu", result.targets);
        await result.targets[0].draw(num).forResult();
      }
    }
  },
  //虞翻
  xinzongxuan: {
    audio: 2,
    trigger: {
      player: "loseAfter",
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      if (event.type != "discard") {
        return false;
      }
      var evt = event.getl(player);
      if (!evt || !evt.cards2) {
        return false;
      }
      for (var i = 0; i < evt.cards2.length; i++) {
        if (get.position(evt.cards2[i]) == "d") {
          return true;
        }
      }
      return false;
    },
    check(trigger, player) {
      if (trigger.getParent(3).name == "phaseDiscard") {
        return true;
      }
      if (!game.hasPlayer(function(current) {
        return current != player && get.attitude(player, current) > 0 && !current.hasSkillTag("nogain");
      })) {
        return false;
      }
      var cards2 = trigger.getl(player).cards2;
      for (var i = 0; i < cards2.length; i++) {
        if (get.position(cards2[i], true) == "d" && get.type2(cards2[i], false) == "trick") {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const cards2 = [], cards22 = trigger.getl(player).cards2;
      cards2.push(...cards22.filter((card) => get.position(card, true) == "d"));
      const result = await player.chooseToMove("\u7EB5\u7384\uFF1A\u5C06\u4EFB\u610F\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF08\u5DE6\u8FB9\u7684\u724C\u66F4\u63A5\u8FD1\u724C\u5806\u9876\uFF09", true, "allowChooseAll").set("list", [["\u672C\u6B21\u5F03\u7F6E\u7684\u724C\uFF08\u8BF7\u5C06\u8981\u7ED9\u51FA\u7684\u9526\u56CA\u724C\u7559\u5728\u8FD9\u91CC\uFF09", cards2], ["\u724C\u5806\u9876"]]).set("filterOk", function(moved) {
        if (moved[0].length == 1 && get.type2(moved[0][0], false) == "trick") {
          return true;
        }
        return moved[1].length > 0;
      }).set("processAI", function(list) {
        const cards3 = list[0][1].slice(0), player2 = _status.event.player;
        let result2 = [[], []];
        if (game.hasPlayer(function(current) {
          return current != player2 && get.attitude(player2, current) > 0 && !current.hasSkillTag("nogain");
        })) {
          var max_val = 0;
          var max_card = false;
          for (var i of cards3) {
            if (get.type2(i, false) == "trick") {
              var val = get.value(i, "raw");
              if (val > max_val) {
                max_card = i;
                max_val = val;
              }
            }
          }
          if (max_card) {
            result2[0].push(max_card);
            cards3.remove(max_card);
          }
        }
        if (cards3.length) {
          var max_val = 0;
          var max_card = false;
          var equip = game.hasPlayer(function(current) {
            return current.isDamaged() && get.recoverEffect(current, player2, player2) > 0;
          });
          for (var i of cards3) {
            var val = get.value(i);
            var type = get.type2(i, false);
            if (type == "basic") {
              val += 3;
            }
            if (type == "equip" && equip) {
              val += 9;
            }
            if (max_val == 0 || val > max_val) {
              max_card = i;
              max_val = val;
            }
          }
          if (max_card) {
            result2[1].push(max_card);
            cards3.remove(max_card);
          }
          result2[0].addArray(cards3);
        }
        return result2;
      }).forResult();
      if (result.bool) {
        const cards3 = result.moved[1].slice(0);
        if (cards3 == null ? void 0 : cards3.length) {
          cards3.reverse();
          game.log(player, "\u5C06", cards3, "\u7F6E\u4E8E\u724C\u5806\u9876");
          await game.cardsGotoPile(cards3, "insert");
        }
        const list = result.moved[0].filter(function(i) {
          return get.type2(i, false) == "trick";
        });
        if (!list.length || !game.hasPlayer((current) => current != player)) {
          return;
        }
        const result2 = await player.chooseButtonTarget({
          createDialog: ["\u7EB5\u7384\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u9526\u56CA\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF1F", list],
          filterButton: true,
          filterTarget: lib.filter.notMe,
          ai1(button) {
            if (_status.event.goon) {
              return Math.max(0.1, get.value(button.link, "raw"));
            }
            return 0;
          },
          forced: !result.moved[1].length,
          goon: game.hasPlayer(function(current) {
            return current != player && get.attitude(player, current) > 0 && !current.hasSkillTag("nogain");
          }),
          ai2(target) {
            const card = ui.selected.buttons[0].link, player2 = get.player();
            let eff = Math.max(0.1, get.value(card, target)) * get.attitude(player2, target);
            if (target.hasSkill("nogain")) {
              eff /= 10;
            }
            return eff;
          }
        }).forResult();
        if (result2.bool && ((_a = result2.links) == null ? void 0 : _a.length) && ((_b = result2.targets) == null ? void 0 : _b.length)) {
          const {
            links: cards4,
            targets: [target]
          } = result2;
          player.line(target, "green");
          await target.gain(cards4, "gain2");
        }
      }
    }
  },
  xinzhiyan: {
    audio: "zhiyan",
    audioname: ["re_yufan", "xin_yufan"],
    audioname2: { gexuan: "zhiyan_gexuan" },
    trigger: { player: "phaseJieshuBegin" },
    direct: true,
    async content(event, trigger, player) {
      var _a;
      let result = await player.chooseTarget(get.prompt("zhiyan"), "\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\u5E76\u5C55\u793A\u4E4B\u3002\u82E5\u4E3A\u57FA\u672C\u724C\u5219\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u82E5\u4E3A\u88C5\u5907\u724C\uFF0C\u5219\u5176\u56DE\u590D1\u70B9\u4F53\u529B").set("ai", function(target2) {
        return get.attitude(_status.event.player, target2) * (target2.isDamaged() ? 2 : 1);
      }).forResult();
      if (!result.bool) {
        return;
      }
      var target = result.targets[0];
      player.logSkill("xinzhiyan", result.targets);
      var needRecover = false;
      result = await target.draw("visible").forResult();
      var card = (_a = result == null ? void 0 : result.cards) == null ? void 0 : _a[0];
      if (get.type(card) == "basic") {
        player.draw();
      }
      if (get.type(card) == "equip") {
        if (target.getCards("h").includes(card) && target.hasUseTarget(card)) {
          target.chooseUseTarget(card, true, "nopopup");
          game.delay();
        }
        needRecover = true;
      }
      if (needRecover) {
        target.recover();
      }
    },
    ai: {
      expose: 0.2,
      threaten: 1.2
    }
  },
  //新主公技
  xinhuangtian: {
    audio: "xinhuangtian2",
    audioname: ["zhangjiao", "re_zhangjiao"],
    global: "xinhuangtian2",
    zhuSkill: true
  },
  xinhuangtian2: {
    audio: 2,
    enable: "phaseUse",
    discard: false,
    lose: false,
    delay: false,
    line: true,
    prepare(cards2, player, targets) {
      targets[0].logSkill("xinhuangtian");
    },
    prompt() {
      var player = _status.event.player;
      var list = game.filterPlayer(function(target) {
        return target != player && target.hasZhuSkill("xinhuangtian", player);
      });
      var str = "\u5C06\u4E00\u5F20\u3010\u95EA\u3011\u6216\u9ED1\u6843\u624B\u724C\u4EA4\u7ED9" + get.translation(list);
      if (list.length > 1) {
        str += "\u4E2D\u7684\u4E00\u4EBA";
      }
      return str;
    },
    filter(event, player) {
      if (player.group != "qun") {
        return false;
      }
      if (!game.hasPlayer(function(target) {
        return target != player && target.hasZhuSkill("xinhuangtian", player) && !target.hasSkill("xinhuangtian3");
      })) {
        return false;
      }
      return player.hasCard(function(card) {
        return lib.skill.xinhuangtian2.filterCard(card, player);
      }, "h");
    },
    filterCard(card, player) {
      return get.name(card, player) == "shan" || get.suit(card, player) == "spade";
    },
    log: false,
    visible: true,
    filterTarget(card, player, target) {
      return target != player && target.hasZhuSkill("xinhuangtian", player) && !target.hasSkill("xinhuangtian3");
    },
    //usable:1,
    //forceaudio:true,
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      await player.give(cards2, target);
      target.addTempSkill("xinhuangtian3", "phaseUseEnd");
    },
    ai: {
      expose: 0.3,
      order: 10,
      result: {
        target: 5
      }
    }
  },
  xinhuangtian3: {},
  rejijiang: {
    audio: "jijiang1",
    audioname: ["liushan", "re_liubei", "re_liushan", "ol_liushan"],
    group: ["rejijiang1", "rejijiang3"],
    zhuSkill: true,
    filter(event, player) {
      if (!player.hasZhuSkill("rejijiang") || !game.hasPlayer(function(current) {
        return current != player && current.group == "shu";
      })) {
        return false;
      }
      return !event.jijiang && (event.type != "phase" || !player.hasSkill("jijiang3"));
    },
    enable: ["chooseToUse", "chooseToRespond"],
    viewAs: { name: "sha" },
    filterCard: () => false,
    selectCard: -1,
    ai: {
      order() {
        return get.order({ name: "sha" }) + 0.3;
      },
      respondSha: true,
      skillTagFilter(player) {
        if (!player.hasZhuSkill("rejijiang") || !game.hasPlayer(function(current) {
          return current != player && current.group == "shu";
        })) {
          return false;
        }
      }
    }
  },
  rejijiang1: {
    audio: "jijiang1",
    audioname: ["liushan", "re_liubei", "re_liushan", "ol_liushan"],
    trigger: { player: ["useCardBegin", "respondBegin"] },
    logTarget: "targets",
    sourceSkill: "rejijiang",
    filter(event, player) {
      return event.skill == "rejijiang";
    },
    forced: true,
    async content(event, trigger, player) {
      delete trigger.skill;
      trigger.getParent().set("jijiang", true);
      var current = player.next;
      while (current != player) {
        if (current.group == "shu") {
          var next = current.chooseToRespond("\u662F\u5426\u66FF" + get.translation(player) + "\u6253\u51FA\u4E00\u5F20\u6740\uFF1F");
          next.set("filterCard", function(card, player2) {
            if (get.name(card) !== "sha") {
              return false;
            }
            return lib.filter.cardRespondable(card, player2);
          });
          next.set("ai", function() {
            var event2 = _status.event;
            return get.attitude(event2.player, event2.source) - 2;
          });
          next.set("source", player);
          next.set("jijiang", true);
          next.set("skillwarn", "\u66FF" + get.translation(player) + "\u6253\u51FA\u4E00\u5F20\u6740");
          next.noOrdering = true;
          next.autochoose = lib.filter.autoRespondSha;
          var result = await next.forResult();
          if (result.bool) {
            trigger.card = result.card;
            trigger.cards = result.cards;
            trigger.throw = false;
            if (typeof current.ai.shown == "number" && current.ai.shown < 0.95) {
              current.ai.shown += 0.3;
              if (current.ai.shown > 0.95) {
                current.ai.shown = 0.95;
              }
            }
            return;
          }
        }
        current = current.next;
      }
      player.addTempSkill("jijiang3");
      trigger.cancel();
      trigger.getParent().goto(0);
    }
  },
  rejijiang3: {
    trigger: { global: ["useCard", "respond"] },
    usable: 1,
    sourceSkill: "rejijiang",
    filter(event, player) {
      return event.card.name == "sha" && event.player != player && event.player.group == "shu" && event.player.isIn() && event.player != _status.currentPhase && player.hasZhuSkill("rejijiang");
    },
    async cost(event, trigger, player) {
      event.result = await trigger.player.chooseBool(`\u6FC0\u5C06\uFF1A\u662F\u5426\u4EE4${get.translation(player)}\u6478\u4E00\u5F20\u724C\uFF1F`).set("ai", () => {
        const evt = _status.event;
        return get.attitude(evt.player, evt.getParent().player) > 0;
      }).forResult();
    },
    async content(event, trigger, player) {
      trigger.player.line(player, "fire");
      await player.draw();
    }
  },
  //鲁肃
  olhaoshi: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      return !event.numFixed;
    },
    check(event, player) {
      return player.countCards("h") + 2 + event.num <= 5 || game.hasPlayer(function(target) {
        return player !== target && !game.hasPlayer(function(current) {
          return current !== player && current !== target && current.countCards("h") < target.countCards("h");
        }) && get.attitude(player, target) > 0;
      });
    },
    async content(event, trigger, player) {
      trigger.num += 2;
      player.addTempSkill("olhaoshi_give", "phaseDrawAfter");
    },
    subSkill: {
      give: {
        trigger: { player: "phaseDrawEnd" },
        forced: true,
        charlotte: true,
        popup: false,
        filter(event, player) {
          return player.countCards("h") > 5;
        },
        async content(event, trigger, player) {
          let result;
          var targets = game.filterPlayer(function(target2) {
            return target2 != player && !game.hasPlayer(function(current) {
              return current != player && current != target2 && current.countCards("h") < target2.countCards("h");
            });
          }), num = Math.floor(player.countCards("h") / 2);
          result = await player.chooseCardTarget({
            position: "h",
            filterCard: true,
            filterTarget(card, player2, target2) {
              return _status.event.targets.includes(target2);
            },
            targets,
            selectTarget: targets.length == 1 ? -1 : 1,
            selectCard: num,
            prompt: "\u5C06" + get.cnNumber(num) + "\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u624B\u724C\u6570\u6700\u5C11\u7684\u5176\u4ED6\u89D2\u8272",
            forced: true,
            ai1(card) {
              var goon = false, player2 = _status.event.player;
              for (var i of _status.event.targets) {
                if (get.attitude(i, player2) > 0 && get.attitude(player2, i) > 0) {
                  goon = true;
                }
                break;
              }
              if (goon) {
                if (!player2.hasValueTarget(card) || card.name == "sha" && player2.countCards("h", function(cardx) {
                  return cardx.name == "sha" && !ui.selected.cards.includes(cardx);
                }) > player2.getCardUsable("sha")) {
                  return 2;
                }
                return Math.max(2, get.value(card) / 4);
              }
              return 1 / Math.max(1, get.value(card));
            },
            ai2(target2) {
              return get.attitude(_status.event.player, target2);
            }
          }).forResult();
          if (result.bool) {
            var target = result.targets[0];
            player.line(target, "green");
            player.give(result.cards, target);
            player.markAuto("olhaoshi_help", [target]);
            player.addTempSkill("olhaoshi_help", { player: "phaseBeginStart" });
          }
        }
      },
      help: {
        trigger: { target: "useCardToTargeted" },
        direct: true,
        charlotte: true,
        onremove: true,
        filter(event, player) {
          if (!player.storage.olhaoshi_help || !player.storage.olhaoshi_help.length) {
            return false;
          }
          if (event.card.name != "sha" && get.type(event.card) != "trick") {
            return false;
          }
          for (var i of player.storage.olhaoshi_help) {
            if (i.countCards("h") > 0) {
              return true;
            }
          }
          return false;
        },
        async content(event, trigger, player) {
          let result;
          let targets = event.targets;
          let target = event.target;
          while (true) {
            if (!targets) {
              targets = player.storage.olhaoshi_help.slice(0).sortBySeat();
            }
            if (!targets.length) break;
            target = targets.shift();
            result = await target.chooseCard("h", "\u597D\u65BD\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9" + get.translation(player) + "\uFF1F").set("ai", function(card) {
              var player2 = _status.event.player, target2 = _status.event.getTrigger().player;
              if (!_status.event.goon) {
                if (get.value(card, player2) < 0 || get.value(card, target2) < 0) {
                  return 1;
                }
                return 0;
              }
              var cardx = _status.event.getTrigger().card;
              if (card.name == "shan" && get.tag(cardx, "respondShan") && target2.countCards("h", "shan") < player2.countCards("h", "shan")) {
                return 2;
              }
              if (card.name == "sha" && (cardx.name == "juedou" || get.tag(card, "respondSha") && target2.countCards("h", "sha") < player2.countCards("h", "sha"))) {
                return 2;
              }
              if (get.value(card, target2) > get.value(card, player2) || target2.getUseValue(card) > player2.getUseValue(card)) {
                return 1;
              }
              if (player2.hasSkillTag("noh")) {
                return 0.5 / Math.max(1, get.value(card, player2));
              }
              return 0;
            }).set("goon", get.attitude(target, player) > 0).forResult();
            if (result.bool) {
              target.logSkill("olhaoshi_help", player);
              target.give(result.cards, player);
            }
          }
        }
      }
    }
  },
  oldimeng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.oldimeng.filterTarget(null, player, current));
    },
    selectTarget: 2,
    complexTarget: true,
    filterTarget(card, player, target) {
      if (target == player) {
        return false;
      }
      var ps = player.countCards("he");
      if (!ui.selected.targets.length) {
        var hs = target.countCards("h");
        return game.hasPlayer(function(current2) {
          if (current2 == player || current2 == target) {
            return false;
          }
          var cs2 = current2.countCards("h");
          return (hs > 0 || cs2 > 0) && Math.abs(hs - cs2) <= ps;
        });
      }
      var current = ui.selected.targets[0], hs = target.countCards("h"), cs = current.countCards("h");
      return (hs > 0 || cs > 0) && Math.abs(hs - cs) <= ps;
    },
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const { targets } = event;
      await targets[0].swapHandcards(targets[1]);
      player.addTempSkill("oldimeng_discard", "phaseUseAfter");
      player.markAuto("oldimeng_discard", [targets]);
    },
    ai: {
      threaten: 4.5,
      pretao: true,
      nokeep: true,
      order: 1,
      expose: 0.2,
      result: {
        target(player, target) {
          if (!ui.selected.targets.length) {
            return -Math.sqrt(target.countCards("h"));
          }
          var h1 = ui.selected.targets[0].getCards("h"), h2 = target.getCards("h");
          if (h2.length > h1.length) {
            return 0;
          }
          var delval = get.value(h2, target) - get.value(h1, ui.selected.targets[0]);
          if (delval >= 0) {
            return 0;
          }
          return -delval * (h1.length - h2.length);
        }
      }
    },
    subSkill: {
      discard: {
        audio: "oldimeng",
        trigger: { player: "phaseUseEnd" },
        forced: true,
        charlotte: true,
        onremove: true,
        filter(event, player) {
          return player.countCards("he") > 0;
        },
        async content(event, trigger, player) {
          for (let targets of player.getStorage("oldimeng_discard")) {
            if (targets.length < 2) {
              continue;
            }
            const num = Math.abs(targets[0].countCards("h") - targets[1].countCards("h"));
            if (num > 0 && player.countCards("he") > 0) {
              await player.chooseToDiscard("he", true, num);
            }
          }
        }
      }
    }
  },
  //贾诩
  rewansha: {
    audio: "wansha",
    audioname: ["re_jiaxu", "boss_lvbu3", "new_simayi"],
    audioname2: { shen_simayi: "jilue_wansha" },
    global: "rewansha_global",
    trigger: { global: "dyingBegin" },
    forced: true,
    logTarget: "player",
    filter(event, player) {
      return player == _status.currentPhase;
    },
    async content(event, trigger, player) {
      const targets = game.filterPlayer();
      for (const current of targets) {
        if (current != player && current != trigger.player) {
          current.addSkillBlocker("rewansha_fengyin");
        }
      }
      player.addTempSkill("rewansha_clear");
    },
    subSkill: {
      global: {
        mod: {
          cardEnabled(card, player) {
            var source = _status.currentPhase;
            if (card.name == "tao" && source && source != player && source.hasSkill("rewansha") && !player.isDying()) {
              return false;
            }
          },
          cardSavable(card, player) {
            var source = _status.currentPhase;
            if (card.name == "tao" && source && source != player && source.hasSkill("rewansha") && !player.isDying()) {
              return false;
            }
          }
        }
      },
      fengyin: {
        inherit: "fengyin"
      },
      clear: {
        trigger: { global: "dyingAfter" },
        forced: true,
        charlotte: true,
        popup: false,
        filter(event, player) {
          return !_status.dying.length;
        },
        async content(event, trigger, player) {
          player.removeSkill("rewansha_clear");
        },
        onremove() {
          game.countPlayer2(function(current) {
            current.removeSkillBlocker("rewansha_fengyin");
          });
        }
      }
    }
  },
  reluanwu: {
    audio: "luanwu",
    inherit: "luanwu",
    async contentAfter(event, trigger, player) {
      await player.chooseUseTarget("sha", "\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1F", false, "nodistance");
    }
  },
  reweimu: {
    audio: 2,
    mod: {
      targetEnabled(card) {
        if (get.type2(card) == "trick" && get.color(card) == "black") {
          return false;
        }
      }
    },
    trigger: { player: "damageBegin4" },
    forced: true,
    filter(event, player) {
      return player == _status.currentPhase;
    },
    async content(event, trigger, player) {
      trigger.cancel();
      const num = trigger.num;
      await player.draw(2 * num);
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (target == _status.currentPhase && get.tag(card, "damage")) {
            return [0, 2, 0, 0];
          }
        }
      }
    },
    group: "reweimu_log",
    subSkill: {
      log: {
        audio: "reweimu",
        trigger: { global: "useCard1" },
        forced: true,
        firstDo: true,
        filter(event, player) {
          if (event.player == player) {
            return false;
          }
          if (get.color(event.card) != "black" || get.type(event.card) != "trick") {
            return false;
          }
          var info = lib.card[event.card.name];
          return info && info.selectTarget && info.selectTarget == -1 && !info.toself;
        },
        async content(_) {
        }
      }
    }
  },
  //顾雍
  reshenxing: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("he") >= Math.min(2, player.countMark("reshenxing_used"));
    },
    selectCard() {
      return Math.min(2, _status.event.player.countMark("reshenxing_used"));
    },
    prompt() {
      return "\u5F03\u7F6E" + get.cnNumber(Math.min(2, _status.event.player.countMark("reshenxing_used"))) + "\u5F20\u724C\u5E76\u6478\u4E00\u5F20\u724C";
    },
    check(card) {
      var num = _status.event.player.countCards("h", { color: get.color(card) });
      if (get.position(card) == "e") {
        num++;
      }
      return (Math.max(4, 7.1 - num) - get.value(card)) / num;
    },
    filterCard: lib.filter.cardDiscardable,
    position: "he",
    async content(event, trigger, player) {
      await player.draw();
      player.addTempSkill(event.name + "_used", "phaseUseAfter");
      player.addMark(event.name + "_used", 1, false);
    },
    ai: {
      order(item, player) {
        if (!player.hasMark("reshenxing_used")) {
          return 10;
        }
        return 1;
      },
      result: { player: 1 }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u5DF2\u53D1\u52A8\u8FC7#\u6B21"
        }
      }
    }
  },
  rebingyi: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    filterx(player) {
      var cards2 = player.getCards("h");
      if (cards2.length == 1) {
        return true;
      }
      var color = get.color(cards2[0], player);
      for (var i = 1; i < cards2.length; i++) {
        if (get.color(cards2[i], player) != color) {
          return false;
        }
      }
      return true;
    },
    filtery(player) {
      var cards2 = player.getCards("h");
      if (cards2.length == 1) {
        return true;
      }
      var color = get.number(cards2[0], player);
      for (var i = 1; i < cards2.length; i++) {
        if (get.number(cards2[i], player) != color) {
          return false;
        }
      }
      return true;
    },
    async cost(event, trigger, player) {
      const selfDraw = get.info(event.skill).filterx(player) && get.info(event.skill).filtery(player), asyncDraw = get.info(event.skill).filterx(player);
      if (asyncDraw) {
        const num = player.countCards("h");
        const result = await player.chooseTarget(get.prompt(event.skill), `\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u5E76\u9009\u62E9\u81F3\u591A${get.cnNumber(num)}\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C${selfDraw ? "\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C" : ""}`, [0, num]).set("ai", function(target) {
          return get.attitude(get.player(), target);
        }).forResult();
        if (result.bool) {
          event.result = {
            bool: result.bool,
            cost_data: {
              asyncDraw,
              selfDraw,
              targets: result.targets
            }
          };
        }
      } else {
        event.result = await player.chooseBool(get.prompt(event.skill), `\u5C55\u793A\u6240\u6709\u624B\u724C${selfDraw ? "\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C" : ""}`).set("choice", selfDraw).set("ai", () => get.event().choice).forResult();
        event.result.cost_data = { selfDraw };
      }
    },
    async content(event, trigger, player) {
      await player.showHandcards(get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u79C9\u58F9\u3011");
      const data = event.cost_data;
      if (data.asyncDraw && data.targets && data.targets.length) {
        const targets = data.targets.sortBySeat();
        await game.asyncDraw(targets);
      }
      if (data.selfDraw) {
        player.draw();
      }
    }
  },
  //钟会
  xinquanji: {
    audio: 2,
    trigger: {
      player: ["damageEnd"],
      global: ["gainAfter", "loseAsyncAfter"]
    },
    getIndex(event, player, triggername) {
      return event.name == "damage" ? event.num : 1;
    },
    filter(event, player) {
      var _a, _b, _c;
      if (event.name == "damage") {
        return event.num > 0;
      }
      if (event.name == "loseAsync") {
        if (event.type != "gain" || event.giver) {
          return false;
        }
        return game.hasPlayer((current) => {
          var _a2;
          if (current == player) {
            return false;
          }
          return (_a2 = event.getg) == null ? void 0 : _a2.call(event, current).some((card) => {
            var _a3, _b2, _c2;
            return (_c2 = (_b2 = (_a3 = event.getl) == null ? void 0 : _a3.call(event, player)) == null ? void 0 : _b2.cards2) == null ? void 0 : _c2.includes(card);
          });
        });
      }
      if (player == event.player) {
        return false;
      }
      if (event.giver || event.getParent().name == "gift") {
        return false;
      }
      return (_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.cards2) == null ? void 0 : _c.length;
    },
    frequent: true,
    async content(event, trigger, player) {
      var _a;
      await player.draw();
      const hs = player.getCards("h");
      if (!hs.length) {
        return;
      }
      const result = hs.length == 1 ? { bool: true, cards: hs } : await player.chooseCard("h", true, "\u9009\u62E9\u4E00\u5F20\u624B\u724C\u4F5C\u4E3A\u201C\u6743\u201D").forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
        const next = player.addToExpansion(result.cards, player, "give");
        next.gaintag.add(event.name);
        await next;
      }
    },
    locked: false,
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    mod: {
      maxHandcard(player, num) {
        return num + player.getExpansions("xinquanji").length;
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      notemp: true,
      threaten: 0.8,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage") && !target.storage.xinzili) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            if (!target.hasFriend()) {
              return;
            }
            if (target.hp >= 4) {
              return [0.5, get.tag(card, "damage") * 2];
            }
            if (!target.hasSkill("xinpaiyi") && target.hp > 1) {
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
  xinzili: {
    derivation: "xinpaiyi",
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return player.getExpansions("xinquanji").length > 2;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.recover();
      await player.draw(2);
      await player.loseMaxHp();
      await player.addSkills("xinpaiyi");
    },
    ai: {
      combo: "xinquanji"
    }
  },
  xinpaiyi: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      if (player.getStorage("xinpaiyi_used").length > 1) {
        return false;
      }
      return player.getExpansions("xinquanji").length > 0;
    },
    chooseButton: {
      check(button) {
        if (typeof button.link == "object") {
          return 1;
        }
        var player = _status.event.player, num = player.getExpansions("xinquanji").length - 1;
        if (button.link == 1) {
          if (game.countPlayer(function(current) {
            return get.damageEffect(current, player, player) > 0;
          }) < num) {
            return 0.5;
          }
          return 2;
        }
        if (num < 2) {
          return 0;
        }
        return 1;
      },
      dialog(event, player) {
        var dialog = ui.create.dialog("\u6743\u8BA1", "hidden");
        var table = document.createElement("div");
        table.classList.add("add-setting");
        table.style.margin = "0";
        table.style.width = "100%";
        table.style.position = "relative";
        var list = ["\u6478\u724C", "\u9020\u6210\u4F24\u5BB3"];
        dialog.add([
          list.map((item, i) => {
            return [i, item];
          }),
          "tdnodes"
        ]);
        dialog.add(player.getExpansions("xinquanji"));
        return dialog;
      },
      select: 2,
      filter(button, player) {
        if (typeof button.link == "number" && player.getStorage("xinpaiyi_used").includes(button.link)) {
          return false;
        }
        if (ui.selected.buttons.length) {
          return typeof ui.selected.buttons[0].link != typeof button.link;
        }
        return true;
      },
      backup(links) {
        if (typeof links[0] == "object") {
          links.reverse();
        }
        var next = get.copy(lib.skill["xinpaiyi_backup" + links[0]]);
        next.card = links[1];
        return next;
      },
      prompt(links, player) {
        if (typeof links[0] == "object") {
          links.reverse();
        }
        var num = get.cnNumber(Math.max(1, player.getExpansions("xinquanji").length - 1)), card = get.translation(links[1]);
        if (links[0] == 0) {
          return "\u79FB\u53BB" + card + "\u5E76\u4EE4\u4E00\u540D\u89D2\u8272\u6478" + num + "\u5F20\u724C";
        }
        return "\u79FB\u53BB" + card + "\u5E76\u5BF9\u81F3\u591A" + num + "\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3";
      }
    },
    ai: {
      order: 1,
      result: { player: 1 },
      combo: "xinquanji"
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      backup0: {
        audio: "xinpaiyi",
        filterCard: () => false,
        selectCard: -1,
        filterTarget: true,
        delay: false,
        async content(event, trigger, player) {
          const target = event.target;
          player.addTempSkill("xinpaiyi_used", "phaseUseEnd");
          player.markAuto("xinpaiyi_used", [0]);
          var card = lib.skill.xinpaiyi_backup.card;
          await player.loseToDiscardpile(card);
          await target.draw(Math.max(1, player.getExpansions("xinquanji").length)).forResult();
        },
        ai: {
          result: {
            target(player, target) {
              if (target.hasSkill("nogain")) {
                return 0;
              }
              if (player == target && !player.needsToDiscard()) {
                return 3;
              }
              return 1;
            }
          }
        }
      },
      backup1: {
        audio: "xinpaiyi",
        filterCard: () => false,
        selectCard: -1,
        filterTarget: true,
        delay: false,
        multitarget: true,
        multiline: true,
        selectTarget() {
          return [1, Math.max(1, _status.event.player.getExpansions("xinquanji").length - 1)];
        },
        async content(event, trigger, player) {
          const targets = event.targets;
          targets.sortBySeat();
          player.addTempSkill("xinpaiyi_used", "phaseUseEnd");
          player.markAuto("xinpaiyi_used", [1]);
          var card = lib.skill.xinpaiyi_backup.card;
          player.loseToDiscardpile(card);
          for (var i of targets) {
            await i.damage().forResult();
          }
        },
        ai: {
          tag: {
            damage: 1
          },
          result: {
            target: -1.5
          }
        }
      }
    }
  },
  //界蔡夫人
  reqieting: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    direct: true,
    filter(event, player) {
      var target = event.player;
      if (player == target) {
        return false;
      }
      if (!target.getHistory("sourceDamage").length) {
        var cards2 = target.getCards("e");
        for (var i of cards2) {
          if (player.canEquip(i)) {
            return true;
          }
        }
      }
      return target.getHistory("useCard", function(evt) {
        return evt.targets && evt.targets.filter(function(i2) {
          return i2 != target;
        }).length > 0;
      }).length == 0;
    },
    frequent: true,
    async content(event, trigger, player) {
      const target = trigger.player;
      let logged = false;
      let result;
      var list = [];
      if (!target.getHistory("sourceDamage").length) {
        var cards2 = target.getCards("e");
        for (var i of cards2) {
          if (player.canEquip(i)) {
            list.push(i);
          }
        }
      }
      if (list.length) {
        result = await player.choosePlayerCard(target, "e", get.prompt("reqieting", target)).set("list", list).set("filterButton", function(button) {
          return _status.event.list.includes(button.link);
        }).set("ai", function(button) {
          var evt = _status.event, val = get.value(button.link);
          if (evt.target.hasSkillTag("noe")) {
            val -= 4;
          }
          if (evt.att > 0 == val > 0) {
            return 0;
          }
          return get.effect(evt.player, button.link, evt.player, evt.player);
        }).set("att", get.attitude(player, target)).forResult();
        if (result.bool) {
          player.logSkill("reqieting", target);
          logged = true;
          var card = result.links[0];
          target.$give(card, player, false);
          await game.delay(0.5);
          player.equip(card);
        }
      }
      if (target.getHistory("useCard", function(evt) {
        return evt.targets && evt.targets.filter(function(i2) {
          return i2 != target;
        }).length > 0;
      }).length != 0) {
        return;
      }
      result = await player.chooseBool("\u662F\u5426\u53D1\u52A8\u3010\u7A83\u542C\u3011\u6478\u4E00\u5F20\u724C\uFF1F").set("frequentSkill", "reqieting").forResult();
      if (result.bool) {
        if (!logged) {
          player.logSkill("reqieting", target);
        }
        await player.draw().forResult();
      }
    }
  },
  rexianzhou: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return player.countCards("e") > 0;
    },
    filterCard: true,
    position: "e",
    selectCard: -1,
    filterTarget: lib.filter.notMe,
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      player.awakenSkill(event.name);
      player.give(cards2, target);
      player.recover(cards2.length);
      const list = game.filterPlayer(function(current) {
        return target.inRange(current);
      });
      if (list.length) {
        const max = Math.min(list.length, cards2.length);
        const result = await target.chooseTarget(true, [1, max], "\u5BF9\u81F3\u591A" + get.cnNumber(max) + "\u540D\u8303\u56F4\u5185\u7684\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3", function(card, player2, target2) {
          return _status.event.list.includes(target2);
        }).set("list", list).set("ai", function(target2) {
          var player2 = _status.event.player;
          return get.damageEffect(target2, player2, player2);
        }).forResult();
        if (result.bool) {
          const targets = result.targets.sortBySeat();
          player.line(targets, "green");
          for (const i of targets) {
            i.damage("nocard");
          }
        }
      } else {
        return;
      }
    },
    ai: {
      order: 1,
      result: {
        target: 1,
        player(player) {
          var bool = true, players = game.filterPlayer();
          for (var i = 0; i < players.length; i++) {
            if (players[i] != player && get.attitude(player, players[i]) > 2 && get.attitude(players[i], player) > 2) {
              bool = false;
              break;
            }
          }
          if (bool) {
            return -10;
          }
          if (player.hp == 1) {
            return 1;
          }
          if (game.phaseNumber < game.players.length) {
            return -10;
          }
          if (player.countCards("e") + player.hp <= player.maxHp) {
            return 1;
          }
          return -10;
        }
      }
    }
  },
  //界关平
  relongyin: {
    audio: 2,
    init: (player) => {
      game.addGlobalSkill("relongyin_order");
    },
    onremove: (player) => {
      if (!game.hasPlayer((current) => current.hasSkill("relongyin", null, null, false), true)) {
        game.removeGlobalSkill("relongyin_order");
      }
    },
    trigger: { global: "useCard" },
    direct: true,
    filter(event, player) {
      return event.card.name == "sha" && player.countCards("he") > 0 && event.player.isPhaseUsing();
    },
    async content(event, trigger, player) {
      let go = false;
      if (get.attitude(player, trigger.player) > 0) {
        if (get.color(trigger.card) == "red") {
          go = true;
        } else if (trigger.addCount === false || !trigger.player.isPhaseUsing()) {
          go = false;
        } else if (!trigger.player.hasSkill("paoxiao") && !trigger.player.hasSkill("tanlin3") && !trigger.player.hasSkill("zhaxiang2") && !trigger.player.hasSkill("fengnu") && !trigger.player.getEquip("zhuge")) {
          const nh = trigger.player.countCards("h");
          if (player == trigger.player) {
            go = player.countCards("h", "sha") > 0;
          } else if (nh >= 4) {
            go = true;
          } else if (player.countCards("h", "sha")) {
            if (nh == 3) {
              go = Math.random() < 0.8;
            } else if (nh == 2) {
              go = Math.random() < 0.5;
            }
          } else if (nh >= 3) {
            if (nh == 3) {
              go = Math.random() < 0.5;
            } else if (nh == 2) {
              go = Math.random() < 0.2;
            }
          }
        }
      }
      if (go && !event.isMine() && !event.isOnline() && player.hasCard(function(card) {
        return get.value(card) < 6 && lib.filter.cardDiscardable(card, player, event.name);
      }, "he")) {
        game.delayx();
      }
      const result = await player.chooseToDiscard(get.prompt("longyin"), "\u5F03\u7F6E\u4E00\u5F20\u724C" + (get.color(trigger.card) == "red" ? "\u5E76\u6478\u4E00\u5F20\u724C" : "") + "\uFF0C\u4EE4" + get.translation(trigger.player) + "\u672C\u6B21\u4F7F\u7528\u7684\u3010\u6740\u3011\u4E0D\u8BA1\u5165\u4F7F\u7528\u6B21\u6570", "he").set("logSkill", ["relongyin", trigger.player]).set("ai", function(card) {
        if (_status.event.go) {
          return 6 - get.value(card);
        }
        return 0;
      }).set("go", go).forResult();
      if (result.bool) {
        if (trigger.addCount !== false) {
          trigger.addCount = false;
          const stat = trigger.player.getStat().card, name = trigger.card.name;
          if (typeof stat[name] === "number") {
            stat[name]--;
          }
        }
        if (get.color(trigger.card) == "red") {
          player.draw();
        }
        if (get.number(result.cards[0], player) == get.number(trigger.card)) {
          player.restoreSkill("jiezhong");
        }
      }
    },
    ai: {
      expose: 0.2
    },
    subSkill: {
      order: {
        mod: {
          aiOrder: (player, card, num) => {
            if (num && card.name === "sha" && get.color(card) === "red") {
              let gp = game.findPlayer((current) => {
                return current.hasSkill("relongyin") && current.hasCard((i) => true, "he");
              });
              if (gp) {
                return num + 0.15 * Math.sign(get.attitude(player, gp));
              }
            }
          }
        },
        trigger: { player: "dieAfter" },
        filter: (event, player) => {
          return !game.hasPlayer((current) => current.hasSkill("relongyin", null, null, false), true);
        },
        silent: true,
        forceDie: true,
        charlotte: true,
        content: () => {
          game.removeGlobalSkill("relongyin_order");
        }
      }
    }
  },
  jiezhong: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    limited: true,
    skillAnimation: true,
    animationColor: "orange",
    filter(event, player) {
      return player.countCards("h") < player.maxHp;
    },
    async content(event, trigger, player) {
      const { name } = event;
      player.awakenSkill(name);
      await player.drawTo(player.maxHp);
    }
  },
  //新郭淮
  decadejingce: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    filter(event, player) {
      return player.getHistory("useCard").length >= player.hp;
    },
    async content(event, trigger, player) {
      const list = [], history = player.getHistory("useCard");
      for (const i of history) {
        let suit = get.suit(i.card);
        if (lib.suit.includes(suit)) {
          list.add(suit);
        }
        if (list.length >= player.hp) {
          break;
        }
      }
      let result;
      let goon = false;
      if (list.length >= player.hp) {
        goon = true;
      } else {
        result = await player.chooseControl("\u6478\u724C\u9636\u6BB5", "\u51FA\u724C\u9636\u6BB5").set("prompt", "\u7CBE\u7B56\uFF1A\u9009\u62E9\u8981\u6267\u884C\u7684\u989D\u5916\u9636\u6BB5").forResult();
      }
      const evt = trigger.getParent("phase", true, true);
      if (goon || result && result.index == 1) {
        if (evt == null ? void 0 : evt.phaseList) {
          evt.phaseList.splice(evt.num + 1, 0, `phaseUse|${event.name}`);
        }
      }
      if (goon || result && result.index == 0) {
        if (evt == null ? void 0 : evt.phaseList) {
          evt.phaseList.splice(evt.num + 1, 0, `phaseDraw|${event.name}`);
        }
      }
    }
  },
  //新于禁
  decadezhenjun: {
    audio: 2,
    trigger: {
      player: ["phaseZhunbeiBegin", "phaseJieshuBegin"]
    },
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current.countDiscardableCards(player, "he") > 0;
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const chooseResult = await player.chooseTarget(get.prompt2("decadezhenjun"), function(card, player2, target2) {
        return target2.countDiscardableCards(player2, "he") > 0;
      }).set("ai", function(target2) {
        const player2 = get.player();
        return -get.attitude(player2, target2) * (target2.countDiscardableCards(player2, "e") + 1);
      }).forResult();
      if (!chooseResult.bool) return;
      const target = chooseResult.targets[0];
      const num = Math.min(Math.max(target.countCards("h") - target.hp, 1), target.countDiscardableCards(player, "he"));
      player.logSkill("decadezhenjun", target);
      const discardResult = await player.discardPlayerCard(num, target, true, "allowChooseAll").forResult();
      if (discardResult.cards && discardResult.cards.length) {
        for (let i = 0; i < discardResult.cards.length; i++) {
          if (get.type(discardResult.cards[i]) == "equip") {
            return;
          }
        }
        const cardNum = discardResult.cards.length;
        if (cardNum > 0) {
          const prompt = "\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u6216\u4EE4" + get.translation(target) + "\u6478" + get.cnNumber(cardNum) + "\u5F20\u724C";
          const result = await player.chooseToDiscard(prompt, "he").set("ai", function(card) {
            return 7 - get.value(card);
          }).forResult();
          if (!result.bool) {
            target.draw(cardNum);
          }
        }
      }
    }
  },
  //界姜维
  oltiaoxin: {
    audio: "tiaoxin",
    audioname: ["sp_jiangwei", "xiahouba", "re_jiangwei", "gz_jiangwei", "ol_jiangwei"],
    enable: "phaseUse",
    usable(skill, player) {
      return 1 + (player.hasSkill(skill + "_rewrite", null, null, false) ? 1 : 0);
    },
    filter(event, player) {
      return game.hasPlayer((target) => lib.skill.oltiaoxin.filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      return target != player && target.inRange(player) && target.countCards("he") > 0;
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result = await target.chooseToUse(
        function(card, player2, event2) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        "\u6311\u8845\uFF1A\u5BF9" + get.translation(player) + "\u4F7F\u7528\u4E00\u5F20\u6740\uFF0C\u6216\u4EE4\u5176\u5F03\u7F6E\u4F60\u7684\u4E00\u5F20\u724C"
      ).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card, player2, target2) {
        if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.filterTarget.apply(this, arguments);
      }).set("sourcex", player).forResult();
      if (!result.bool || !player.hasHistory("damage", (evt) => {
        return evt.getParent().type == "card" && evt.getParent(4) == event;
      })) {
        if (target.countDiscardableCards(player, "he") > 0) {
          await player.discardPlayerCard(target, "he", true).set("boolline", true);
        }
        player.addTempSkill(event.name + "_rewrite", "phaseUseEnd");
      }
    },
    ai: {
      order: 4,
      expose: 0.2,
      result: {
        target: -1,
        player(player, target) {
          if (target.countCards("h") == 0) {
            return 0;
          }
          if (target.countCards("h") == 1) {
            return -0.1;
          }
          if (player.hp <= 2) {
            return -2;
          }
          if (player.countCards("h", "shan") == 0) {
            return -1;
          }
          return -0.5;
        }
      },
      threaten: 1.1
    },
    subSkill: { rewrite: { charlotte: true } }
  },
  olzhiji: {
    skillAnimation: true,
    animationColor: "fire",
    audio: 2,
    juexingji: true,
    //priority:-10,
    derivation: "reguanxing",
    trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
    forced: true,
    filter(event, player) {
      return player.countCards("h") == 0;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.chooseDrawRecover(2, true);
      player.loseMaxHp();
      player.addSkills("reguanxing");
    }
  },
  //界郭图逢纪
  rejigong: {
    audio: 2,
    direct: true,
    trigger: { player: "phaseUseBegin" },
    async content(event, trigger, player) {
      const result = await player.chooseControl("\u4E00\u5F20", "\u4E24\u5F20", "\u4E09\u5F20", "cancel2").set("prompt", get.prompt2("rejigong")).set("ai", () => "\u4E09\u5F20").forResult();
      if (result.control != "cancel2") {
        player.logSkill("rejigong");
        player.addTempSkill("rejigong2");
        player.draw(1 + result.index);
      }
    }
  },
  rejigong2: {
    audio: "rejigong",
    mod: {
      maxHandcardBase(player) {
        if (game.online) {
          return player.getStat("damage") || 0;
        }
        var num = 0;
        player.getHistory("sourceDamage", function(evt) {
          num += evt.num;
        });
        return num;
      }
    },
    trigger: { player: "phaseUseEnd" },
    forced: true,
    charlotte: true,
    sourceSkill: "rejigong",
    filter(event, player) {
      if (player.isHealthy()) {
        return false;
      }
      var num = 0;
      player.getHistory("sourceDamage", function(evt) {
        num += evt.num;
      });
      if (!num) {
        return false;
      }
      var num2 = 0;
      player.getHistory("gain", function(evt) {
        var evtx = evt.getParent(2);
        if (evtx.name == "rejigong" && evtx.player == player) {
          num2 += evt.cards.length;
        }
      });
      return num >= num2;
    },
    async content(event, trigger, player) {
      await player.recover();
    }
  },
  reshizhi: {
    audio: 2,
    mod: {
      cardname(card, player) {
        if (card.name == "shan" && player.hp == 1) {
          return "sha";
        }
      }
    },
    trigger: { source: "damageEnd" },
    forced: true,
    filter(event, player) {
      return event.card && event.card.name == "sha" && player.hp == 1 && event.cards && event.cards.length == 1 && event.cards[0].name == "shan";
    },
    async content(event, trigger, player) {
      await player.recover();
    },
    ai: {
      halfneg: true
    }
  },
  //界陈群
  redingpin: {
    audio: 2,
    enable: "phaseUse",
    onChooseToUse(event) {
      if (event.type != "phase" || game.online) {
        return;
      }
      var list = [], player = event.player;
      player.getHistory("useCard", function(evt) {
        list.add(get.type2(evt.card));
      });
      player.getHistory("lose", function(evt) {
        if (evt.type != "discard" || evt.getParent(2).redingpin_ignore) {
          return;
        }
        for (var i of evt.cards2) {
          list.add(get.type2(i, evt.hs.includes(i) ? player : false));
        }
      });
      event.set("redingpin_types", list);
    },
    filter(event, player) {
      var list = event.redingpin_types || [];
      return player.countCards("he", function(card) {
        return !list.includes(get.type2(card));
      }) > 0;
    },
    filterCard(card) {
      var list = _status.event.redingpin_types || [];
      return !list.includes(get.type2(card));
    },
    position: "he",
    filterTarget(card, player, target) {
      return !target.hasSkill("redingpin2");
    },
    async content(event, trigger, player) {
      const { target } = event;
      const judgeResult = await target.judge(function(card) {
        var evt = _status.event.getParent("redingpin"), suit = get.suit(card);
        switch (suit) {
          case "club":
          case "spade":
            return evt.target.hp;
          case "diamond":
            return get.sgn(get.attitude(evt.target, evt.player)) * -3;
        }
        return 0;
      }).forResult();
      judgeResult.judge2 = function(result) {
        if (result.color == "black") {
          return true;
        }
        return false;
      };
      switch (judgeResult.suit) {
        case "spade":
        case "club":
          if (target.hp > 0) {
            target.draw(Math.min(3, target.hp));
          }
          target.addTempSkill("redingpin2");
          break;
        case "heart":
          event.getParent().redingpin_ignore = true;
          break;
        case "diamond":
          player.turnOver();
          break;
      }
    },
    ai: {
      order: 9,
      result: {
        target(player, target) {
          if (player.isTurnedOver()) {
            return target.hp;
          }
          var card = ui.cardPile.firstChild;
          if (!card) {
            return;
          }
          if (get.color(card) == "black") {
            return target.hp;
          }
          return 0;
        }
      }
    }
  },
  redingpin2: { charlotte: true },
  refaen: {
    audio: 2,
    audioname: ["dc_chenqun"],
    trigger: { global: ["turnOverAfter", "linkAfter"] },
    logTarget: "player",
    filter(event, player) {
      if (event.name == "link") {
        return event.player.isLinked();
      }
      return true;
    },
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    async content(event, trigger, player) {
      await trigger.player.draw();
    },
    global: "faen_global"
  },
  dcfaen: {
    audio: "refaen",
    audioname: ["dc_chenqun"],
    trigger: { global: ["turnOverAfter", "linkAfter"] },
    logTarget: "player",
    filter(event, player) {
      if (event.name == "link") {
        return event.player.isLinked();
      }
      return !event.player.isTurnedOver();
    },
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    async content(event, trigger, player) {
      await trigger.player.draw();
    },
    global: "faen_global"
  },
  //界曹彰
  xinjiangchi: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    direct: true,
    async content(event, trigger, player) {
      const list = ["\u6478\u4E00\u5F20\u724C", "\u6478\u4E24\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u3010\u6740\u3011"];
      if (player.countCards("he", function(card) {
        return lib.filter.cardDiscardable(card, player, "xinjiangchi") > 0;
      }) > 0) {
        list.push("\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u53EF\u4EE5\u591A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u4E14\u65E0\u8DDD\u79BB\u9650\u5236");
      }
      const result = await player.chooseControl("cancel2").set("prompt", get.prompt("xinjiangchi")).set("choiceList", list).set("ai", function() {
        var player2 = _status.event.player;
        if (!player2.countCards("hs", function(card) {
          return get.name(card) == "sha" && player2.hasValueTarget(card, false);
        })) {
          return 1;
        }
        return 0;
      }).forResult();
      if (result.control != "cancel2") {
        player.logSkill("xinjiangchi");
        switch (result.index) {
          case 0: {
            player.draw();
            break;
          }
          case 1: {
            await player.draw(2);
            player.addTempSkill("xinjiangchi_less");
            break;
          }
          case 2: {
            await player.chooseToDiscard("he", true);
            player.addTempSkill("xinjiangchi_more");
            break;
          }
        }
      }
    },
    subSkill: {
      less: {
        mod: {
          cardEnabled(card) {
            if (card.name == "sha") {
              return false;
            }
          },
          cardRespondable(card) {
            if (card.name == "sha") {
              return false;
            }
          }
        },
        charlotte: true
      },
      more: {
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
        },
        charlotte: true
      }
    }
  },
  //界周仓和程普
  ollihuo: {
    mod: {
      aiOrder(player, card, num) {
        if (card.name == "sha" && !player.getHistory("useCard").length) {
          return num + 7;
        }
      }
    },
    trigger: { player: "useCard1" },
    filter(event, player) {
      if (event.card.name == "sha" && !game.hasNature(event.card)) {
        return true;
      }
      return false;
    },
    audio: "lihuo",
    locked: false,
    prompt2(event) {
      return "\u5C06" + get.translation(event.card) + "\u6539\u4E3A\u706B\u5C5E\u6027";
    },
    audioname: ["re_chengpu"],
    check(event, player) {
      return (event.baseDamage > 1 || player.getHistory("useCard").indexOf(event) == 0) && (player.hp > 1 || player.getExpansions("rechunlao").length) && game.hasPlayer(function(current) {
        return !event.targets.includes(current) && player.canUse(event.card, current) && get.attitude(player, current) < 0 && !current.hasShan() && get.effect(current, { name: "sha", nature: "fire" }, player, player) > 0;
      });
    },
    async content(event, trigger, player) {
      game.setNature(trigger.card, "fire");
      trigger.lihuo_changed = true;
    },
    group: ["ollihuo2", "ollihuo3", "ollihuo4"],
    ai: {
      fireAttack: true
    }
  },
  ollihuo2: {
    trigger: { player: "useCard2" },
    sourceSkill: "ollihuo",
    filter(event, player) {
      if (event.card.name != "sha" || !game.hasNature(event.card, "fire")) {
        return false;
      }
      return game.hasPlayer(function(current) {
        return !event.targets.includes(current) && lib.filter.targetEnabled(event.card, player, current) && lib.filter.targetInRange(event.card, player, current);
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const targetResult = await player.chooseTarget(get.prompt("ollihuo"), "\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u4E00\u4E2A\u76EE\u6807", function(card, player2, target2) {
        return !_status.event.sourcex.includes(target2) && lib.filter.targetInRange(_status.event.card, player2, target2) && lib.filter.targetEnabled(_status.event.card, player2, target2);
      }).set("sourcex", trigger.targets).set("card", trigger.card).set("ai", function(target2) {
        var player2 = _status.event.player;
        return get.effect(target2, _status.event.card, player2, player2);
      }).forResult();
      if (!targetResult.bool) {
        return;
      }
      if (!event.isMine() && !_status.connectMode) {
        game.delayx();
      }
      const target = targetResult.targets[0];
      player.logSkill("ollihuo", target);
      trigger.targets.push(target);
    }
  },
  ollihuo3: {
    trigger: { player: "useCardEnd" },
    sourceSkill: "ollihuo",
    filter(event, player) {
      return event.lihuo_changed == true && player.getHistory("sourceDamage", function(evt) {
        return evt.card == event.card;
      }).length > 0;
    },
    forced: true,
    audio: "lihuo",
    audioname: ["re_chengpu"],
    async content(event, trigger, player) {
      await player.loseHp();
    }
  },
  ollihuo4: {
    trigger: { player: "useCardAfter" },
    frequent: true,
    audio: "lihuo",
    audioname: ["re_chengpu"],
    sourceSkill: "ollihuo",
    filter(event, player) {
      return event.card.name == "sha" && player.getHistory("useCard").indexOf(event) == 0 && event.cards.filterInD().length > 0;
    },
    async content(event, trigger, player) {
      const cards2 = trigger.cards.filterInD();
      const next = player.addToExpansion(cards2, "gain2");
      next.gaintag.add("rechunlao");
      await next;
    }
  },
  rezhongyong: {
    trigger: { player: "useCardAfter" },
    audio: 2,
    direct: true,
    filter(event, player) {
      return event.card.name == "sha";
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      const usedCards = trigger.cards.filterInD();
      let allCards = usedCards.slice();
      game.countPlayer2(function(current) {
        current.getHistory("useCard", function(evt) {
          if (evt.card.name == "shan" && evt.getParent(3) == trigger) {
            allCards.addArray(evt.cards.filterInD("od"));
          }
        });
      });
      if (!allCards.length) {
        return;
      }
      const targetResult = await player.chooseTarget(get.prompt2("rezhongyong"), "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97" + get.translation(allCards), function(card, player2, target) {
        return !_status.event.source.includes(target) && target != player2;
      }).set("ai", function(target) {
        return get.attitude(_status.event.player, target);
      }).set("source", trigger.targets).forResult();
      if (targetResult.bool) {
        const target = targetResult.targets[0];
        player.logSkill("rezhongyong", target);
        target.gain(allCards, "gain2");
        let red = false, black = false;
        for (const i of allCards) {
          const color = get.color(i, false);
          if (color == "red") {
            red = true;
          }
          if (color == "black") {
            black = true;
          }
          if (red && black) {
            break;
          }
        }
        if (red) {
          target.chooseToUse("\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F", { name: "sha" }).set("filterTarget", function(card, player2, target2) {
            return target2 != _status.event.sourcex && _status.event.sourcex.inRange(target2) && lib.filter.targetEnabled.apply(this, arguments);
          }).set("sourcex", player).set("addCount", false);
        }
        if (black) {
          target.draw();
        }
      }
    }
  },
  //长标
  changbiao: {
    audio: 2,
    mod: {
      targetInRange(card, player, target) {
        if (card.changbiao) {
          return true;
        }
      }
    },
    enable: "phaseUse",
    usable: 1,
    viewAs: {
      name: "sha",
      changbiao: true
    },
    locked: false,
    filter(event, player) {
      return player.countCards("hs") > 0;
    },
    filterCard: true,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    position: "hs",
    check(card) {
      let player = _status.event.player;
      if (ui.selected.cards.length) {
        let list = game.filterPlayer(function(current) {
          return current !== player && player.canUse("sha", current, false) && get.effect(current, { name: "sha" }, player, player) > 0;
        }).sort(function(a, b) {
          return get.effect(b, { name: "sha" }, player, player) - get.effect(a, { name: "sha" }, player, player);
        });
        if (!list.length) {
          return 0;
        }
        let target = list[0], cards2 = ui.selected.cards.concat([card]), color = [];
        for (let i of cards2) {
          if (!color.includes(get.color(i, player))) {
            color.add(get.color(i, player));
          }
        }
        if (color.length !== 1) {
          color[0] = "none";
        }
        if (player.hasSkillTag(
          "directHit_ai",
          true,
          {
            target,
            card: {
              name: "sha",
              suit: "none",
              color: color[0],
              cards: cards2,
              isCard: true
            }
          },
          true
        )) {
          return 6.5 - get.value(card, player);
        }
        if (Math.random() * target.countCards("hs") < 1 || player.needsToDiscard(0, (i, player2) => {
          return !ui.selected.cards.includes(i) && !player2.canIgnoreHandcard(i);
        })) {
          return 6 - get.value(card, player);
        }
        return 0;
      }
      return 6.3 - get.value(card);
    },
    onuse(result, player) {
      player.addTempSkill("changbiao_draw");
    },
    subSkill: {
      draw: {
        audio: "changbiao",
        trigger: { player: "phaseUseEnd" },
        forced: true,
        charlotte: true,
        filter(event, player) {
          return player.hasHistory("sourceDamage", function(evxt) {
            var evt = evxt.getParent();
            return evt && evt.name == "sha" && evt.skill == "changbiao" && evt.getParent("phaseUse") == event;
          });
        },
        async content(event, trigger, player) {
          const cards2 = [];
          for (const evxt of player.getHistory("sourceDamage")) {
            const evt = evxt.getParent();
            if (evt && evt.name === "sha" && evt.skill === "changbiao" && evt.getParent("phaseUse") === trigger) {
              cards2.addArray(evt.cards);
            }
          }
          if (cards2.length) {
            await player.draw(cards2.length);
          }
        }
      }
    },
    ai: {
      order(item, player) {
        return get.order({ name: "sha" }, player) + 0.3 * (Math.min(
          player.getCardUsable("sha"),
          player.countCards("hs", "sha") + player.hasCard(function(card) {
            return card.name != "sha" && get.value(card, player) < 6.3;
          }, "hs") ? 1 : 0
        ) > 1 ? -1 : 1);
      },
      nokeep: true,
      skillTagFilter(player, tag, arg) {
        if (tag === "nokeep") {
          let num = 0;
          if (arg && (!arg.card || get.name(arg.card) !== "tao")) {
            return false;
          }
          player.getHistory("sourceDamage", function(evxt) {
            let evt = evxt.getParent();
            if (evt && evt.name == "sha" && evt.skill == "changbiao") {
              num += evt.cards.length;
            }
          });
          return player.needsToDiscard(num) > 0;
        }
      }
    }
  },
  //国钟会
  gzquanji: {
    audio: 2,
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    frequent: true,
    preHidden: true,
    filter(event, player, name) {
      if (player.getStorage("gzquanji_used").includes(name)) {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      player.addTempSkill("gzquanji_used");
      player.markAuto("gzquanji_used", event.triggername);
      player.draw();
      const hs = player.getCards("he");
      if (hs.length > 0) {
        let result;
        if (hs.length == 1) {
          result = { bool: true, cards: hs };
        } else {
          result = await player.chooseCard("he", true, "\u9009\u62E9\u4E00\u5F20\u724C\u4F5C\u4E3A\u201C\u6743\u201D").forResult();
        }
        if (result.bool) {
          const cs = result.cards;
          player.addToExpansion(cs, player, "give").gaintag.add("gzquanji");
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
    locked: false,
    mod: {
      maxHandcard(player, num) {
        return num + player.getExpansions("gzquanji").length;
      }
    },
    ai: {
      notemp: true
    },
    subSkill: {
      used: {
        onremove: true,
        charlotte: true
      }
    }
  },
  gzpaiyi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.getExpansions("gzquanji").length > 0;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u6392\u5F02", player.getExpansions("gzquanji"), "hidden");
      },
      backup(links, player) {
        return {
          audio: "gzpaiyi",
          filterTarget: true,
          filterCard() {
            return false;
          },
          selectCard: -1,
          card: links[0],
          delay: false,
          content: lib.skill.gzpaiyi.contentx,
          ai: {
            order: 10,
            result: {
              target(player2, target) {
                if (target != player2) {
                  return 0;
                }
                if (player2.getExpansions("gzquanji").length <= 1 || player2.needsToDiscard() && !player2.getEquip("zhuge") && !player2.hasSkill("new_paoxiao")) {
                  return 0;
                }
                return 1;
              }
            }
          }
        };
      },
      prompt() {
        return "\u8BF7\u9009\u62E9\u3010\u6392\u5F02\u3011\u7684\u76EE\u6807";
      }
    },
    async contentx(event, trigger, player) {
      const { target } = event;
      const card = lib.skill.gzpaiyi_backup.card;
      await player.loseToDiscardpile(card);
      const num = player.getExpansions("gzquanji").length;
      if (num > 0) {
        await target.draw(Math.min(7, num));
      }
      if (target.countCards("h") > player.countCards("h")) {
        await target.damage();
      }
    },
    ai: {
      order(item, player) {
        var num = player.getExpansions("gzquanji").length;
        if (num == 1) {
          return 8;
        }
        return 1;
      },
      result: {
        player: 1
      },
      combo: "gzquanji"
    }
  },
  gzquanji2: { charlotte: true },
  xingongji: {
    enable: "phaseUse",
    usable: 1,
    audio: 2,
    position: "he",
    filterCard: true,
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    check(card) {
      var base = 0, player = _status.event.player, suit = get.suit(card, player), added = false, added2 = false, added3;
      if (get.type(card) == "equip" && game.hasPlayer(function(target) {
        var att = get.attitude(player, target);
        if (att >= 0) {
          return 0;
        }
        if (target.countCards("he", function(card2) {
          return get.value(card2) > 5;
        })) {
          return -att;
        }
      })) {
        base += 6;
      }
      var hs = player.getCards("h");
      var muniu = player.getEquip("muniu");
      if (muniu && card != muniu && muniu.cards) {
        hs = hs.concat(muniu.cards);
      }
      for (var i of hs) {
        if (i != card && get.name(i) == "sha") {
          if (get.suit(i, player) == suit) {
            if (player.hasValueTarget(i, false)) {
              added3 = true;
              base += 5.5;
            }
          } else {
            if (player.hasValueTarget(i, false)) {
              added2 = true;
            }
            if (!added && !player.hasValueTarget(i, null, true) && player.hasValueTarget(i, false, true)) {
              base += 4;
              added = true;
            }
          }
        }
      }
      if (added3 && !added2) {
        base -= 4.5;
      }
      return base - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      if (!player.storage.xingongji2) {
        player.storage.xingongji2 = [];
      }
      player.storage.xingongji2.add(get.suit(cards2[0], player));
      player.addTempSkill("xingongji2");
      if (get.type(cards2[0], null, cards2[0].original == "h" ? player : false) == "equip") {
        const targetResult = await player.chooseTarget("\u662F\u5426\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF1F", function(card, player2, target) {
          return player2 != target && target.countCards("he") > 0;
        }).set("ai", function(target) {
          var att = get.attitude(player, target);
          if (att >= 0) {
            return 0;
          }
          if (target.countCards("he", function(card) {
            return get.value(card) > 5;
          })) {
            return -att;
          }
          return -att * 0.8;
        }).forResult();
        if (targetResult.bool) {
          player.line(targetResult.targets, "green");
          player.discardPlayerCard(targetResult.targets[0], "he", true);
        }
      }
    },
    ai: {
      order: 4.5,
      result: {
        player: 1
      }
    }
  },
  xingongji2: {
    charlotte: true,
    onremove: true,
    mod: {
      attackRangeBase() {
        return Infinity;
      },
      cardUsable(card, player) {
        if (card.name == "sha") {
          const suit = get.suit(card);
          if (suit === "unsure" || player.storage.xingongji2.includes(suit)) {
            return Infinity;
          }
        }
      },
      aiOrder(player, card, num) {
        if (get.name(card) == "sha" && !player.storage.xingongji2.includes(get.suit(card))) {
          return num + 1;
        }
      }
    },
    mark: true,
    intro: {
      content: "\u4F7F\u7528$\u82B1\u8272\u7684\u6740\u65E0\u6B21\u6570\u9650\u5236"
    }
  },
  xinjiefan: {
    skillAnimation: true,
    animationColor: "wood",
    audio: 2,
    limited: true,
    enable: "phaseUse",
    filterTarget: true,
    async content(event, trigger, player) {
      const { target } = event;
      let result;
      player.awakenSkill(event.name);
      event.players = game.filterPlayer(function(current) {
        return current != target && current.inRange(target);
      });
      event.players.sortBySeat();
      while (event.players.length) {
        event.current = event.players.shift();
        event.current.addTempClass("target");
        player.line(event.current, "green");
        if (event.current.countCards("he") && target.isIn()) {
          result = await event.current.chooseToDiscard({ subtype: "equip1" }, "he", "\u5F03\u7F6E\u4E00\u5F20\u6B66\u5668\u724C\u6216\u8BA9" + get.translation(target) + "\u6478\u4E00\u5F20\u724C").set("ai", function(card) {
            if (get.attitude(_status.event.player, _status.event.target) < 0) {
              return 7 - get.value(card);
            }
            return -1;
          }).set("target", target).forResult();
          event.tempbool = false;
        } else {
          event.tempbool = true;
        }
        if (event.tempbool || result.bool == false) {
          await target.draw();
        }
      }
      if (game.roundNumber <= 1) {
        player.addTempSkill("xinjiefan2");
      }
    },
    ai: {
      order: 5,
      result: {
        target(player, target) {
          if (player.hp > 2 && game.roundNumber > 1) {
            if (game.phaseNumber < game.players.length * 2) {
              return 0;
            }
          }
          var num = 0, players = game.filterPlayer();
          for (var i = 0; i < players.length; i++) {
            if (players[i] != target && players[i].inRange(target)) {
              num++;
            }
          }
          return num;
        }
      }
    }
  },
  xinjiefan2: {
    trigger: { player: "phaseEnd" },
    forced: true,
    popup: false,
    sourceSkill: "xinjiefan",
    async content(event, trigger, player) {
      player.restoreSkill("xinjiefan");
    }
  },
  residi: {
    trigger: { player: "phaseJieshuBegin" },
    direct: true,
    audio: 2,
    filter(event, player) {
      return player.countCards("he", function(card) {
        if (_status.connectMode) {
          return true;
        }
        return get.type(card) != "basic";
      }) > 0;
    },
    async content(event, trigger, player) {
      let result;
      result = await player.chooseCard("he", get.prompt("residi"), "\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A\u201C\u53F8\u201D", function(card, player2) {
        return get.type(card) != "basic";
      }).set("ai", function(card) {
        if (get.position(card) == "e") {
          return 5 + player.hp - get.value(card);
        }
        return 7 - get.value(card);
      }).forResult();
      if (result.bool) {
        player.logSkill("residi");
        player.addToExpansion(result.cards, "give", player).gaintag.add("residi");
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
    group: "residi_push",
    ai: {
      notemp: true
    }
  },
  residi_push: {
    trigger: { global: "phaseUseBegin" },
    direct: true,
    sourceSkill: "residi",
    filter(event, player) {
      return event.player != player && player.getExpansions("residi").length > 0;
    },
    async content(event, trigger, player) {
      let result;
      result = await player.chooseButton([get.prompt("residi", trigger.player), player.getExpansions("residi")]).set("ai", function(button) {
        var player2 = _status.event.player;
        var target2 = _status.event.getTrigger().player;
        if (get.attitude(player2, target2) > -1) {
          return 0;
        }
        button.link;
        var color2 = get.color(button.link, false);
        var eff = target2.countCards("h", function(card2) {
          return get.color(card2, target2) == color2 && target2.hasValueTarget(card2);
        });
        if (!target2.countCards("h", function(card2) {
          return get.color(card2, target2) == color2 && get.name(card2, target2) == "sha" && target2.hasValueTarget(card2);
        })) {
          eff += 1.5;
        }
        if (!target2.countCards("h", function(card2) {
          return get.color(card2, target2) == color2 && get.type2(card2, target2) == "trick" && target2.hasValueTarget(card2);
        })) {
          eff += 1.5;
        }
        return eff - 1;
      }).forResult();
      if (result.bool) {
        if (!trigger.residi) {
          trigger.residi = [];
        }
        trigger.residi.push(player);
        var card = result.links[0];
        var target = trigger.player;
        player.logSkill("residi", target);
        player.loseToDiscardpile(card);
        var color = get.color(card, false);
        if (!target.storage.residi2) {
          target.storage.residi2 = [];
        }
        target.storage.residi2.add(color);
        target.addTempSkill("residi2", "phaseUseAfter");
        target.markSkill("residi2");
        player.addTempSkill("residi3", "phaseUseAfter");
      }
    }
  },
  residi2: {
    onremove: true,
    mod: {
      cardEnabled(card, player) {
        if (player.getStorage("residi2").includes(get.color(card, player))) {
          return false;
        }
      },
      cardRespondable(card, player) {
        if (player.getStorage("residi2").includes(get.color(card, player))) {
          return false;
        }
      },
      cardSavable(card, player) {
        if (player.getStorage("residi2").includes(get.color(card, player))) {
          return false;
        }
      }
    },
    intro: {
      content: "\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA$\u724C"
    },
    marktext: "\u654C"
  },
  residi3: {
    audio: "residi",
    trigger: { global: "phaseUseEnd" },
    forced: true,
    sourceSkill: "residi",
    filter(event, player) {
      if (!event.residi || !event.residi.includes(player)) {
        return false;
      }
      var sha = player.canUse("sha", event.player, false), trick = true;
      event.player.getHistory("useCard", function(evt) {
        if (evt.getParent("phaseUse") != event) {
          return false;
        }
        if (sha && evt.card.name == "sha") {
          sha = false;
        }
        if (trick && get.type2(evt.card, false) == "trick") {
          trick = false;
        }
      });
      return sha || trick;
    },
    async content(event, trigger, player) {
      const canUseSha = player.canUse("sha", trigger.player, false);
      let sha = canUseSha;
      let trick = true;
      trigger.player.getHistory("useCard", (evt) => {
        if (evt.getParent("phaseUse") != trigger) {
          return false;
        }
        if (sha && evt.card.name == "sha") {
          sha = false;
        }
        if (trick && get.type2(evt.card, false) == "trick") {
          trick = false;
        }
        return false;
      });
      if (sha) {
        await player.useCard({ name: "sha", isCard: true }, trigger.player).forResult();
      }
      if (trick) {
        await player.draw(2).forResult();
      }
    }
  },
  rehuaiyi: {
    audio: 2,
    enable: "phaseUse",
    usable(skill, player) {
      return 1 + (player.hasSkill(skill + "_rewrite", null, null, false) ? 1 : 0);
    },
    delay: false,
    filter(event, player) {
      return player.countCards("h");
    },
    async content(event, trigger, player) {
      await player.showHandcards();
      const hs = player.getCards("h"), color = get.color(hs[0], player);
      if (hs.length === 1 || !hs.some((card, index) => {
        return index > 0 && get.color(card) !== color;
      })) {
        await player.draw();
        player.addTempSkill(event.name + "_rewrite", "phaseUseEnd");
      } else {
        const list = [], bannedList = [], indexs = Object.keys(lib.color);
        player.getCards("h").forEach((card) => {
          const color2 = get.color(card, player);
          list.add(color2);
          if (!lib.filter.cardDiscardable(card, player, "rehuaiyi")) {
            bannedList.add(color2);
          }
        });
        list.removeArray(bannedList);
        list.sort((a, b) => indexs.indexOf(a) - indexs.indexOf(b));
        let result;
        if (!list.length) {
          return;
        } else if (list.length === 1) {
          result = { control: list[0] };
        } else {
          result = await player.chooseControl(list.map((i) => `${i}2`)).set("ai", () => {
            const player2 = get.player();
            if (player2.countCards("h", { color: "red" }) == 1 && player2.countCards("h", { color: "black" }) > 1) {
              return 1;
            }
            return 0;
          }).set("prompt", "\u8BF7\u9009\u62E9\u5F03\u7F6E\u4E00\u79CD\u989C\u8272\u7684\u6240\u6709\u624B\u724C").forResult();
        }
        const control = result.control.slice(0, -1);
        const cards2 = player.getCards("h", { color: control }), num = cards2.length;
        await player.discard(cards2);
        const { targets } = await player.chooseTarget(`\u8BF7\u9009\u62E9\u81F3\u591A${get.cnNumber(num)}\u540D\u6709\u724C\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u83B7\u5F97\u8FD9\u4E9B\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C\u3002`, [1, num], (card, player2, target) => {
          return target != player2 && target.countGainableCards(player2, "he");
        }).set("ai", (target) => {
          return -get.attitude(get.player(), target) + 0.5;
        }).forResult();
        if (!targets || !targets.length) {
          return;
        }
        player.line(targets, "green");
        for (const target of targets.sortBySeat()) {
          if (target.isIn() && target.countGainableCards(player, "he")) {
            await player.gainPlayerCard(target, "he", true);
          }
        }
        if (player.getHistory("gain", (evt) => evt.getParent(2) == event).reduce((sum, evt) => sum + evt.cards.length, 0) > 1) {
          await player.loseHp();
        }
      }
    },
    ai: {
      order(item, player) {
        if (player.countCards("h", { color: "red" }) == 0) {
          return 10;
        }
        if (player.countCards("h", { color: "black" }) == 0) {
          return 10;
        }
        return 1;
      },
      result: {
        player: 1
      }
    },
    subSkill: { rewrite: { charlotte: true } }
  },
  rezhuikong: {
    audio: 2,
    audioname: ["ol_fuhuanghou"],
    audioname2: { tw_fuhuanghou: "xinzhuikong" },
    trigger: { global: "phaseZhunbeiBegin" },
    check(event, player) {
      if (get.attitude(player, event.player) < -2) {
        var cards2 = player.getCards("h");
        if (cards2.length > player.hp) {
          return true;
        }
        for (var i = 0; i < cards2.length; i++) {
          var useful = get.useful(cards2[i]);
          if (useful < 5) {
            return true;
          }
          if (get.number(cards2[i]) > 7 && useful < 7) {
            return true;
          }
        }
      }
      return false;
    },
    logTarget: "player",
    filter(event, player) {
      return player.hp < player.maxHp && player.canCompare(event.player);
    },
    async content(event, trigger, player) {
      const { player: target } = trigger;
      const result = await player.chooseToCompare(target).set("small", player.hp > 1 && get.effect(player, { name: "sha" }, target, player) > 0 && Math.random() < 0.9).forResult();
      if (result.bool) {
        target.addTempSkill("zishou2");
      } else {
        if (result.target && get.position(result.target) == "d") {
          await player.gain(result.target, "gain2", "log");
        }
        const card = { name: "sha", isCard: true };
        if (target.canUse(card, player, false)) {
          await target.useCard(card, player, false);
        }
      }
    }
  },
  reqiuyuan: {
    inherit: "qiuyuan",
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      const { card } = trigger;
      const result = await target.chooseToGive(
        (card2, player2) => {
          const name = get.name(card2, player2);
          return name != "sha" && get.type(name) == "basic";
        },
        `\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u4E0D\u4E3A\u3010\u6740\u3011\u7684\u57FA\u672C\u724C\uFF0C\u6216\u6210\u4E3A${get.translation(card)}\u7684\u989D\u5916\u76EE\u6807\u4E14\u4E0D\u53EF\u54CD\u5E94\u6B64\u724C`,
        player
      ).set("ai", (card2) => {
        const { player: player2, target: target2 } = get.event();
        return get.attitude(player2, target2) >= 0 ? 1 : -1;
      }).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        trigger.getParent().targets.push(target);
        trigger.getParent().triggeredTargets2.push(target);
        trigger.directHit.push(target);
        game.log(target, "\u6210\u4E3A\u4E86", card, "\u7684\u989D\u5916\u76EE\u6807");
      }
    }
  },
  reenyuan: {
    audio: 2,
    group: ["reenyuan1", "reenyuan2"]
  },
  reenyuan1: {
    audio: "reenyuan",
    inherit: "xinenyuan1",
    sourceSkill: "reenyuan"
  },
  reenyuan2: {
    audio: "reenyuan",
    inherit: "xinenyuan2",
    sourceSkill: "reenyuan",
    prompt2: (event) => `\u4EE4${get.translation(event.source)}\u9009\u62E9\u4E00\u9879\uFF1A1.\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B2.\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u6B64\u724C\u7684\u82B1\u8272\u4E0D\u4E3A\u2665\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002`,
    async content(event, trigger, player) {
      var _a, _b;
      const result = await trigger.source.chooseToGive(`\u6069\u6028\uFF1A\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u624B\u724C\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B`, "h", player).set("ai", (card) => {
        const { player: player2, target } = get.event();
        if (get.attitude(player2, target) > 0) {
          if (get.suit(card) != "heart") {
            return 15 - get.value(card);
          }
          return 11 - get.value(card);
        } else {
          let num = 12 - player2.hp * 2;
          if (get.suit(card) != "heart") {
            num -= 2;
          }
          return num - get.value(card);
        }
      }).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
        await trigger.source.loseHp();
      } else if (((_b = result == null ? void 0 : result.cards) == null ? void 0 : _b.length) && get.suit(result.cards[0]) !== "heart") {
        await player.draw();
      }
    }
  },
  rexuanhuo: {
    audio: 2,
    trigger: { player: "phaseDrawEnd" },
    filter(event, player) {
      return player.countCards("h") > 1 && game.countPlayer() > 2;
    },
    async cost(event, trigger, player) {
      const ai2 = function(target) {
        const player2 = get.player();
        if (get.attitude(player2, target) <= 0) {
          return 0;
        }
        const list = [null, "juedou"].concat(lib.inpile_nature);
        if (target.hasSkill("ayato_zenshen")) {
          list.push("kami");
        }
        let num = Math.max.apply(
          Math,
          list.map(function(i) {
            if (i == "juedou") {
              return target.getUseValue({ name: "juedou", isCard: true }, false);
            }
            const card = { name: "sha", nature: i, isCard: true };
            return target.getUseValue(card, false);
          })
        );
        if (target.hasSkillTag("nogain")) {
          num /= 4;
        }
        return num;
      };
      event.result = await player.chooseCardTarget({
        prompt: get.prompt2(event.skill),
        filterCard: true,
        selectCard: 2,
        position: "h",
        filterTarget: lib.filter.notMe,
        goon: game.hasPlayer((current) => {
          return current != player && ai2(current) > 0;
        }),
        ai1(card) {
          if (!_status.event.goon) {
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
      let result;
      const targets = game.filterPlayer((current) => {
        return current != player && current != target;
      });
      if (!targets.length) {
        return;
      }
      result = targets.length == 1 ? { bool: true, targets } : await player.chooseTarget(
        (card, player2, target3) => {
          var _a;
          return (_a = _status.event.targets) == null ? void 0 : _a.includes(target3);
        },
        `\u9009\u62E9${get.translation(target)}\u4F7F\u7528\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\u7684\u76EE\u6807`,
        true
      ).set("target", target).set("ai", (target3) => {
        const evt = _status.event;
        const list2 = [null, "juedou"].concat(lib.inpile_nature);
        if (evt.target.hasSkill("ayato_zenshen")) {
          list2.push("kami");
        }
        return Math.max.apply(
          Math,
          list2.map((item) => {
            const card = { name: "sha", isCard: true };
            if (item == "juedou") {
              card.name = "juedou";
            } else if (item) {
              card.nature = item;
            }
            if (!evt.target.canUse(card, target3, false)) {
              return 0;
            }
            return get.effect(target3, card, evt.target, evt.player);
          })
        );
      }).set("targets", targets).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        return;
      }
      const target2 = result.targets[0];
      event.target2 = target2;
      player.line(target2);
      game.log(player, "\u9009\u62E9\u4E86", target2);
      const list = lib.inpile_nature.slice(0);
      list.unshift(null);
      let vcards = [];
      if (target.hasSkill("ayato_zenshen")) {
        list.add("kami");
      }
      vcards = list.filter((nature) => target.canUse({ name: "sha", isCard: true, nature }, target2, false)).map((nature) => {
        return ["\u57FA\u672C", "", "sha", nature];
      });
      if (target.canUse({ name: "juedou", isCard: true }, target2, false)) {
        vcards.push(["\u57FA\u672C", "", "juedou"]);
      }
      if (!vcards.length) {
        if (!target.countCards("h")) {
          return;
        } else {
          result = { index: 1 };
        }
      } else if (!target.countCards("h")) {
        result = { index: 0 };
      } else {
        result = await target.chooseControl().set("choiceList", [`\u89C6\u4E3A\u5BF9${get.translation(target2)}\u4F7F\u7528\u4EFB\u610F\u4E00\u79CD\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011`, `\u5C06\u6240\u6709\u624B\u724C\u4EA4\u7ED9${get.translation(player)}`]).forResult();
      }
      if ((result == null ? void 0 : result.index) == 0) {
        result = await target.chooseButton([`\u7729\u60D1\uFF1A\u8BF7\u9009\u62E9\u8981\u5BF9${get.translation(target2)}\u4F7F\u7528\u7684\u724C`, [vcards, "vcard"]], true).set("target", target2).set("direct", true).set("ai", (button) => {
          const { player: player2, target: target3 } = get.event();
          return get.effect(target3, { name: button.link[2], isCard: true, nature: button.link[3] }, player2, player2);
        }).forResult();
        if (result == null ? void 0 : result.bool) {
          await target.useCard({ name: result.links[0][2], isCard: true, nature: result.links[0][3] }, false, target2);
        }
      } else if ((result == null ? void 0 : result.index) == 1) {
        await target.give(target.getCards("h"), player, "giveAuto");
      }
    },
    ai: {
      expose: 0.17,
      fireAttack: true,
      skillTagFilter(player) {
        return player.hasFriend();
      }
    }
  },
  decadezongshi: {
    audio: 2,
    mod: {
      maxHandcard(player, num) {
        return num + game.countGroup();
      }
    },
    trigger: { target: "useCardToTargeted" },
    forced: true,
    filter(event, player) {
      return player != _status.currentPhase && player.countCards("h") >= player.getHandcardLimit() && (get.type(event.card) == "delay" || get.color(event.card) == "none");
    },
    async content(event, trigger, player) {
      trigger.excluded.add(player);
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (target != _status.currentPhase && target.countCards("h") >= target.getHandcardLimit() && (get.type(card) == "delay" || get.color(card) == "none")) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  decadezishou: {
    audio: 2,
    inherit: "rezishou",
    group: "decadezishou_zhiheng",
    ai: {
      threaten: 1.8
    }
  },
  decadezishou_zhiheng: {
    trigger: { player: "phaseJieshuBegin" },
    direct: true,
    sourceSkill: "decadezishou",
    filter(event, player) {
      return player.countCards("h") > 0 && !player.getHistory("useCard", function(evt) {
        return evt.targets.filter(function(target) {
          return target != player;
        }).length > 0;
      }).length;
    },
    async content(event, trigger, player) {
      var list = [];
      var hs = player.getCards("h");
      for (var i of hs) {
        list.add(get.suit(i, player));
      }
      const result = await player.chooseToDiscard("h", get.prompt("decadezishou"), "\u5F03\u7F6E\u4EFB\u610F\u5F20\u82B1\u8272\u4E0D\u540C\u7684\u624B\u724C\u5E76\u6478\u7B49\u91CF\u7684\u724C", [1, list.length], function(card, player2) {
        if (ui.selected.cards.length) {
          var suit = get.suit(card, player2);
          for (var i2 of ui.selected.cards) {
            if (get.suit(i2, player2) == suit) {
              return false;
            }
          }
        }
        return true;
      }).set("ai", lib.skill.zhiheng.check).set("complexCard", true).forResult();
      if (result.bool) {
        player.logSkill("decadezishou");
        await player.draw(result.cards.length);
      }
    }
  },
  yongjin: {
    audio: 2,
    audioname: ["xin_lingtong"],
    limited: true,
    skillAnimation: true,
    animationColor: "wood",
    enable: "phaseUse",
    filter(event, player, cards2) {
      return game.hasPlayer(function(current) {
        var es = current.getCards("e", function(card) {
          return !cards2 || !cards2.includes(card);
        });
        for (var i = 0; i < es.length; i++) {
          if (game.hasPlayer(function(current2) {
            return current != current2 && !current2.isMin() && current2.canEquip(es[i]);
          })) {
            return true;
          }
        }
      });
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      event.count = 3;
      event.cards = [];
      while (event.count > 0) {
        event.count--;
        if (!lib.skill.yongjin.filter(null, player, event.cards)) {
          break;
        }
        const chooseTargetResult = await player.chooseTarget(2, function(card, player2, target) {
          if (ui.selected.targets.length) {
            var from = ui.selected.targets[0];
            if (target.isMin()) {
              return false;
            }
            var es = from.getCards("e", function(card2) {
              return !_status.event.cards.includes(card2);
            });
            for (var i = 0; i < es.length; i++) {
              if (target.canEquip(es[i])) {
                return true;
              }
            }
            return false;
          } else {
            return target.countCards("e", function(card2) {
              return !_status.event.cards.includes(card2);
            }) > 0;
          }
        }).set("ai", function(target) {
          var player2 = _status.event.player;
          var att = get.attitude(player2, target);
          var sgnatt = get.sgn(att);
          if (ui.selected.targets.length == 0) {
            if (target == player2 && player2.hasSkill("decadexuanfeng")) {
              if (player2.countCards("e", function(card) {
                return !_status.event.cards.includes(card) && game.hasPlayer(function(current) {
                  return current != target && current.canEquip(card) && get.effect(current, card, player2, player2) < 0;
                });
              }) > 0) {
                return 18;
              }
              return 7;
            } else if (att > 0) {
              if (target.countCards("e", function(card) {
                return get.value(card, target) < 0 && !_status.event.cards.includes(card) && game.hasPlayer(function(current) {
                  return current != target && current.canEquip(card) && get.effect(current, card, player2, player2) < 0;
                });
              }) > 0) {
                return 9;
              }
            } else if (att < 0) {
              if (game.hasPlayer(function(current) {
                if (current != target && get.attitude(player2, current) > 0) {
                  var es2 = target.getCards("e", function(card) {
                    return !_status.event.cards.includes(card);
                  });
                  for (var i2 = 0; i2 < es2.length; i2++) {
                    if (get.value(es2[i2], target) > 0 && current.canEquip(es2[i2]) && get.effect(current, es2[i2], player2, current) > 0) {
                      return true;
                    }
                  }
                }
              })) {
                return -att;
              }
            }
            return 0;
          }
          var es = ui.selected.targets[0].getCards("e", function(card) {
            return !_status.event.cards.includes(card);
          });
          var i;
          var att2 = get.sgn(get.attitude(player2, ui.selected.targets[0]));
          for (i = 0; i < es.length; i++) {
            if (ui.selected.targets[0] == player2 && player2.hasSkill("decadexuanfeng")) {
              var bool = game.hasPlayer(function(current) {
                return get.attitude(player2, current) < 0 && current.countDiscardableCards(player2, "he") > 0 && get.damageEffect(current, player2, player2) > 0;
              });
              if (bool && player2.countCards("e", function(card) {
                return !_status.event.cards.includes(card) && target.canEquip(card) && get.effect(target, card, player2, player2) > 0;
              })) {
                return 2.5 * Math.abs(att);
              } else if (bool) {
                return 1 / Math.max(1, Math.abs(att));
              } else {
                return get.damageEffect(target, player2, player2);
              }
            }
            if (sgnatt != 0 && att2 != 0 && sgnatt != att2 && get.sgn(get.value(es[i], ui.selected.targets[0])) == -att2 && get.sgn(get.effect(target, es[i], player2, target)) == sgnatt && target.canEquip(es[i])) {
              return Math.abs(att);
            }
          }
          if (i == es.length) {
            return 0;
          }
          return -att * get.attitude(player2, ui.selected.targets[0]);
        }).set("multitarget", true).set("cards", event.cards).set("targetprompt", ["\u88AB\u79FB\u8D70", "\u79FB\u52A8\u76EE\u6807"]).set("prompt", "\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u88C5\u5907\u724C").forResult();
        if (chooseTargetResult.bool) {
          player.line2(chooseTargetResult.targets, "green");
          event.targets = chooseTargetResult.targets;
        } else {
          break;
        }
        await game.delay();
        if (event.targets.length == 2) {
          const chooseCardResult = await player.choosePlayerCard(
            "e",
            true,
            function(button) {
              var player2 = _status.event.player;
              var targets0 = _status.event.targets0;
              var targets1 = _status.event.targets1;
              if (get.attitude(player2, targets0) > 0 && get.attitude(player2, targets1) < 0) {
                if (get.value(button.link, targets0) < 0 && get.effect(targets1, button.link, player2, targets1) > 0) {
                  return 10;
                }
                return 0;
              } else {
                return get.value(button.link) * get.effect(targets1, button.link, player2, player2);
              }
            },
            event.targets[0]
          ).set("nojudge", event.nojudge || false).set("targets0", event.targets[0]).set("targets1", event.targets[1]).set("filterButton", function(button) {
            if (_status.event.cards.includes(button.link)) {
              return false;
            }
            var targets1 = _status.event.targets1;
            return targets1.canEquip(button.link);
          }).set("cards", event.cards).forResult();
          if (chooseCardResult.bool && chooseCardResult.links.length) {
            var link = chooseCardResult.links[0];
            event.cards.add(link);
            await event.targets[1].equip(link);
            event.targets[0].$give(link, event.targets[1]);
            await game.delay();
          } else {
            break;
          }
        } else {
          break;
        }
      }
    },
    ai: {
      order: 7,
      result: {
        player(player) {
          var num = 0;
          var friends = game.filterPlayer(function(current) {
            return get.attitude(player, current) >= 4;
          });
          var vacancies = {
            equip1: 0,
            equip2: 0,
            equip3: 0,
            equip4: 0,
            equip5: 0
          };
          for (var i = 0; i < friends.length; i++) {
            for (var j = 1; j <= 5; j++) {
              if (friends[i].hasEmptySlot(j)) {
                vacancies["equip" + j]++;
              }
            }
          }
          var sources = game.filterPlayer(function(current) {
            return (current == player && current.hasSkill("decadexuanfeng") || get.attitude(player, current) < 0) && current.countCards("e");
          });
          for (var i = 0; i < sources.length; i++) {
            var es = sources[i].getCards("e");
            for (var j = 0; j < es.length; j++) {
              var type = get.subtype(es[j]);
              if (sources[i] == player || vacancies[type] > 0 && get.value(es[j]) > 0) {
                num++;
                if (sources[i] == player && vacancies[type] && game.hasPlayer(function(current) {
                  return get.attitude(player, current) < 0 && current.countDiscardableCards(player, "he") > 0 && get.damageEffect(current, player, player) > 0;
                })) {
                  num += 0.5;
                }
                if (num >= 3) {
                  return 1;
                }
                vacancies[type]--;
              }
            }
          }
          if (num && player.hp == 1) {
            return 0.5;
          }
          return 0;
        }
      }
    }
  },
  decadexuanfeng: {
    audio: "xuanfeng",
    audioname: ["boss_lvbu3", "re_heqi", "xin_lingtong"],
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || !player.isPhaseUsing() || player.needsToDiscard() !== 2 || !card.cards || !card.cards.some((i) => {
          return get.position(i) === "h";
        }) || get.tag(card, "draw") || get.tag(card, "gain")) {
          return;
        }
        if (get.type(card) == "equip" && player.hasCard((cardx) => card != cardx && (!card.cards || !card.cards.includes(cardx)) && (player.hasSkill("yongjin") || get.subtype(card) == get.subtype(cardx)) && (get.position(cardx) == "e" || player.canUse(cardx, player)), "hes")) {
          return;
        }
        if (!game.hasPlayer((current) => get.attitude(player, current) < 0 && current.countDiscardableCards(player, "he") > 0 && get.damageEffect(current, player, player) > 0)) {
          return;
        }
        return 0;
      }
    },
    trigger: {
      player: ["loseAfter", "phaseDiscardEnd"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      if (_status.dying.length) {
        return false;
      }
      if (event.name == "phaseDiscard") {
        var cards2 = [];
        player.getHistory("lose", function(evt2) {
          if (evt2 && evt2.type == "discard" && evt2.getParent("phaseDiscard") == event && evt2.hs) {
            cards2.addArray(evt2.hs);
          }
        });
        return cards2.length > 1;
      } else {
        var evt = event.getl(player);
        return evt && evt.es && evt.es.length > 0;
      }
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(
        get.prompt2(event.skill),
        (card, player2, target) => {
          if (player2 == target) {
            return false;
          }
          return target.countDiscardableCards(player2, "he");
        },
        [1, 2]
      ).set("ai", (target) => {
        let player2 = get.event().player, att = get.attitude(player2, target), hs = target.countCards("h"), es = target.countCards("e");
        if (hs && target.hasSkillTag("noh") || es && target.hasSkillTag("noe")) {
          att *= 0.8;
        } else {
          att = -att;
        }
        if (ui.selected.targets.length) {
          let pre = ui.selected.targets[0], damage = get.event().damage;
          if (get.attitude(player2, pre) < 0 && (damage ? get.damageEffect(pre, player2, player2) > 0 : true) && pre.countCards("he") >= 2) {
            return 0;
          }
          if (damage) {
            return att + get.damageEffect(target, player2, player2);
          }
        }
        return att;
      }).set("damage", player == _status.currentPhase).set("complexTarget", true).forResult();
    },
    locked: false,
    async content(event, trigger, player) {
      const targets = event.targets;
      for (const target of targets) {
        let num = targets.length > 1 ? 1 : 2;
        if (get.mode() !== "identity" || player.identity !== "nei") {
          player.addExpose(0.2);
        }
        for (let i = 0; i < num; i++) {
          if (!target.countDiscardableCards(player, "he")) {
            break;
          }
          const next = player.discardPlayerCard(target, "he");
          if (i > 0) {
            next.set("prompt", `\u65CB\u98CE\uFF1A\u662F\u5426\u7EE7\u7EED\u5F03\u7F6E${get.translation(target)}\u4E00\u5F20\u724C\uFF1F`);
          } else {
            next.set("forced", true);
          }
        }
      }
      if (player !== _status.currentPhase) {
        return;
      }
      const result = await player.chooseTarget("\u662F\u5426\u5BF9\u4E00\u540D\u76EE\u6807\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1F", (card, player2, target) => {
        return _status.event.targets.includes(target);
      }).set("targets", targets).set("ai", (target) => {
        const player2 = get.event().player;
        return get.damageEffect(target, player2, player2);
      }).forResult();
      if (result.bool) {
        player.line(result.targets[0], "thunder");
        await result.targets[0].damage();
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (get.type(card) == "equip" && !get.cardtag(card, "gifts")) {
            return [1, 3];
          }
          if (get.tag(card, "damage") && target.hp > 2) {
            var num1 = target.countCards("h"), num2 = target.getHandcardLimit();
            if (num1 > num2) {
              return [1, 1];
            }
            if (num1 == num2) {
              return [1.1, _status.event.player == target ? 3 : 0.5];
            }
            if (num1 == num2 - 1) {
              return [0.1, _status.event.player == target ? 4.5 : 0.1];
            }
          }
          if (typeof card !== "object") {
            return;
          }
          if ((get.tag(card, "discard") || get.tag(card, "loseCard")) && target.countCards("h") > 0 && get.attitude(player, target) < 0) {
            return [1, -1];
          }
        }
      },
      reverseEquip: true,
      noe: true,
      threaten(player, target) {
        return target.countCards("e") + target.countCards("h") / 3;
      }
    }
  },
  oltuntian: {
    inherit: "tuntian",
    filter(event, player) {
      if (player == _status.currentPhase) {
        if (event.type != "discard") {
          return false;
        }
        var evt = event.getl(player);
        return evt && evt.cards2 && evt.cards2.filter(function(i) {
          return get.name(i, evt.hs.includes(i) ? player : false) == "sha";
        }).length > 0;
      }
      if (event.name == "gain" && event.player == player) {
        return false;
      }
      var evt = event.getl(player);
      return evt && evt.cards2 && evt.cards2.length > 0;
    }
  },
  olzaoxian: {
    inherit: "zaoxian",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      player.addSkills("jixi");
      player.insertPhase();
    },
    ai: {
      combo: "oltuntian"
    }
  },
  rejunxing: {
    enable: "phaseUse",
    audio: 2,
    usable: 1,
    filterCard: lib.filter.cardDiscardable,
    selectCard: [1, Infinity],
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    check(card) {
      if (ui.selected.cards.length) {
        return -1;
      }
      return 6 - get.value(card);
    },
    filterTarget(card, player, target) {
      return player != target;
    },
    allowChooseAll: true,
    async content(event, trigger, player) {
      const { target, cards: cards2 } = event;
      const result = await target.chooseToDiscard(cards2.length, "\u5F03\u7F6E" + get.cnNumber(cards2.length) + "\u5F20\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u6216\u70B9\u53D6\u6D88\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\u5E76\u6478" + get.cnNumber(cards2.length) + "\u5F20\u724C", "he").set("ai", function(card) {
        var _a;
        const player2 = get.event().player;
        if (((_a = get.event().cardsx) == null ? void 0 : _a.length) > 3 || player2.hasSkillTag("noturn") || player2.isTurnedOver() || (get.name(card) == "tao" || get.name(card) == "jiu") && lib.filter.cardSavable(card, player2, player2)) {
          return -1;
        }
        if (player2.hp <= 1) {
          if (cards2.length < player2.getEnemies().length && player2.hasCard((cardx) => {
            return (get.name(cardx) == "tao" || get.name(cardx) == "jiu") && lib.filter.cardSavable(cardx, player2, player2);
          }, "hs")) {
            return 7 - get.value(card);
          }
          return -1;
        }
        return 24 - 5 * cards2.length - 2 * Math.min(4, player2.hp) - get.value(card);
      }).set("cardsx", cards2).forResult();
      if (!result.bool) {
        await target.turnOver();
        await target.draw(cards2.length);
      } else {
        await target.loseHp();
      }
    },
    ai: {
      order: 2,
      threaten: 1.8,
      result: {
        target(player, target) {
          if (target.hasSkillTag("noturn")) {
            return 0;
          }
          if (target.isTurnedOver()) {
            return 2;
          }
          return -1 / (target.countCards("h") + 1);
        }
      }
    }
  },
  rejuece: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    direct: true,
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current != player && current.getHistory("lose", function(evt) {
          return evt.cards2 && evt.cards2.length > 0;
        }).length > 0;
      });
    },
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt("rejuece"), "\u5BF9\u4E00\u540D\u672C\u56DE\u5408\u5931\u53BB\u8FC7\u724C\u7684\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", function(card, player2, target2) {
        return _status.event.targets.includes(target2);
      }).set(
        "targets",
        game.filterPlayer(function(current) {
          return current != player && current.getHistory("lose", function(evt) {
            return evt.cards2 && evt.cards2.length > 0;
          }).length > 0;
        })
      ).set("ai", function(target2) {
        var player2 = _status.event.player;
        return get.damageEffect(target2, player2, player2);
      }).forResult();
      if (result.bool) {
        var target = result.targets[0];
        player.logSkill("rejuece", target);
        await target.damage();
      }
    }
  },
  remieji: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h", { type: ["trick", "delay"], color: "black" });
    },
    filterCard(card) {
      return get.color(card) == "black" && get.type(card, "trick") == "trick";
    },
    filterTarget(card, player, target) {
      return target != player && target.countCards("he") > 0;
    },
    discard: false,
    delay: false,
    loseTo: "cardPile",
    insert: true,
    visible: true,
    check(card) {
      return 8 - get.value(card);
    },
    async content(event, trigger, player) {
      var _a;
      const { target, cards: cards2 } = event;
      await player.showCards(cards2, `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`);
      if (!target.countCards("he", function(card) {
        if (get.type2(card) == "trick") {
          return true;
        }
        return lib.filter.cardDiscardable(card, target, "remieji");
      })) {
        return;
      } else {
        const result = await target.chooseCard("he", true, function(card, player2) {
          if (get.type2(card) == "trick") {
            return true;
          }
          return lib.filter.cardDiscardable(card, player2, "remieji");
        }).set("prompt", "\u9009\u62E9\u4EA4\u7ED9" + get.translation(player) + "\u4E00\u5F20\u9526\u56CA\u724C\uFF0C\u6216\u4F9D\u6B21\u5F03\u7F6E\u4E24\u5F20\u975E\u9526\u56CA\u724C\u3002").forResult();
        if ((_a = result.cards) == null ? void 0 : _a.length) {
          const {
            cards: [card]
          } = result;
          if (get.type2(card) == "trick") {
            await target.give(card, player);
          } else {
            await target.discard(card);
            await target.chooseToDiscard("he", true, function(card2) {
              return get.type2(card2) != "trick";
            });
          }
        }
      }
    },
    ai: {
      order: 9,
      result: {
        target: -1
      }
    }
  },
  decadelihuo: {
    trigger: { player: "useCard1" },
    filter(event, player) {
      if (event.card.name == "sha" && !game.hasNature(event.card)) {
        return true;
      }
      return false;
    },
    audio: "lihuo",
    prompt2(event) {
      return "\u5C06" + get.translation(event.card) + "\u6539\u4E3A\u706B\u5C5E\u6027";
    },
    audioname: ["re_chengpu"],
    check(event, player) {
      return event.baseDamage > 1 && game.hasPlayer(function(current) {
        return !event.targets.includes(current) && player.canUse(event.card, current) && get.attitude(player, current) < 0 && !current.hasShan() && get.effect(current, { name: "sha", nature: "fire" }, player, player) > 0;
      });
    },
    async content(event, trigger, player) {
      game.setNature(trigger.card, "fire");
    },
    group: ["decadelihuo2", "decadelihuo3"],
    ai: {
      fireAttack: true
    }
  },
  decadelihuo2: {
    trigger: { player: "useCard2" },
    sourceSkill: "decadelihuo",
    filter(event, player) {
      if (event.card.name != "sha" || !game.hasNature(event.card, "fire")) {
        return false;
      }
      return game.hasPlayer(function(current) {
        return !event.targets.includes(current) && player.canUse(event.card, current);
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt("decadelihuo"), "\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u4E00\u4E2A\u76EE\u6807", function(card, player2, target) {
        return !_status.event.sourcex.includes(target) && player2.canUse(_status.event.card, target);
      }).set("sourcex", trigger.targets).set("card", trigger.card).set("ai", function(target) {
        var player2 = _status.event.player;
        return get.effect(target, _status.event.card, player2, player2);
      }).forResult();
      if (result.bool) {
        if (!event.isMine() && !_status.connectMode) {
          await game.delayx();
        }
        const target = result.targets[0];
        player.logSkill("decadelihuo", target);
        trigger.targets.push(target);
      }
    }
  },
  decadelihuo3: {
    trigger: { player: "useCardAfter" },
    sourceSkill: "decadelihuo",
    filter(event, player) {
      return event.card.name == "sha" && game.hasNature(event.card, "fire") && event.targets.length > 1 && player.getHistory("sourceDamage", function(evt) {
        return evt.card == event.card;
      }).length > 0;
    },
    forced: true,
    audio: "lihuo",
    audioname: ["re_chengpu"],
    async content(event, trigger, player) {
      await player.loseHp();
    }
  },
  decadechunlao: {
    audio: "chunlao",
    audioname: ["re_chengpu"],
    enable: "chooseToUse",
    viewAs: { name: "jiu", isCard: true },
    viewAsFilter(player) {
      return !player.isLinked();
    },
    filter(event, player) {
      return !player.isLinked();
    },
    filterCard: () => false,
    selectCard: -1,
    log: false,
    async precontent(event, trigger, player) {
      player.logSkill("decadechunlao");
      await player.link();
    },
    group: ["decadechunlao2", "decadechunlaox"],
    ai: { jiuOther: true }
  },
  decadechunlaox: {
    trigger: { player: "damageBegin2" },
    silent: true,
    lastDo: true,
    sourceSkill: "decadechunlao",
    filter(event, player) {
      return !player.isLinked();
    },
    async content(event, trigger, player) {
      trigger.decadechunlaox = true;
    }
  },
  decadechunlao2: {
    trigger: {
      source: "damageSource",
      player: "damageEnd"
    },
    prompt: "\u662F\u5426\u53D1\u52A8\u3010\u9187\u91AA\u3011\u5C06\u6B66\u5C06\u724C\u91CD\u7F6E\uFF1F",
    sourceSkill: "decadechunlao",
    filter(event, player) {
      return player.isLinked() && event.num > 1 && !event.decadechunlaox;
    },
    async content(event, trigger, player) {
      await player.link();
    }
  },
  oltianxiang: {
    audio: "tianxiang",
    audioname: ["daxiaoqiao", "re_xiaoqiao", "ol_xiaoqiao"],
    trigger: { player: "damageBegin4" },
    direct: true,
    filter(event, player) {
      return player.countCards("he", function(card) {
        if (_status.connectMode && get.position(card) == "h") {
          return true;
        }
        return get.suit(card, player) == "heart";
      }) > 0 && event.num > 0;
    },
    async content(event, trigger, player) {
      const result = await player.chooseCardTarget({
        filterCard(card, player2) {
          return get.suit(card) == "heart" && lib.filter.cardDiscardable(card, player2);
        },
        filterTarget(card, player2, target2) {
          return player2 != target2;
        },
        position: "he",
        ai1(card) {
          return 10 - get.value(card);
        },
        ai2(target2) {
          var att = get.attitude(_status.event.player, target2);
          var trigger2 = _status.event.getTrigger();
          var da = 0;
          if (_status.event.player.hp == 1) {
            da = 10;
          }
          var eff = get.damageEffect(target2, trigger2.source, target2);
          if (att == 0) {
            return 0.1 + da;
          }
          if (eff >= 0 && att > 0) {
            return att + da;
          }
          if (att > 0 && target2.hp > 1) {
            if (target2.maxHp - target2.hp >= 3) {
              return att * 1.1 + da;
            }
            if (target2.maxHp - target2.hp >= 2) {
              return att * 0.9 + da;
            }
          }
          return -att + da;
        },
        prompt: get.prompt("oltianxiang"),
        prompt2: lib.translate.oltianxiang_info
      }).forResult();
      if (result.bool) {
        await player.discard(result.cards);
        var target = result.targets[0];
        const result2 = await player.chooseControlList(
          true,
          function(event2, player2) {
            var target2 = _status.event.target;
            var att = get.attitude(player2, target2);
            if (target2.hasSkillTag("maihp")) {
              att = -att;
            }
            if (att > 0) {
              return 0;
            } else {
              return 1;
            }
          },
          ["\u4EE4" + get.translation(target) + "\u53D7\u5230\u4F24\u5BB3\u6765\u6E90\u5BF9\u5176\u9020\u6210\u76841\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u5DF2\u635F\u5931\u4F53\u529B\u503C\u4E14\u81F3\u591A\u4E3A5\uFF09", "\u4EE4" + get.translation(target) + "\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F97" + get.translation(result.cards)]
        ).set("target", target).forResult();
        player.logSkill(event.name, target);
        trigger.cancel();
        event.target = target;
        event.card = result.cards[0];
        if (typeof result2.index == "number") {
          event.index = result2.index;
          if (result2.index) {
            event.related = event.target.loseHp();
          } else {
            const param = trigger.source ? { source: trigger.source, nocard: true } : { nosource: true, nocard: true };
            event.related = event.target.damage(param);
          }
          await event.related;
        } else {
          return;
        }
        if (event.related.cancelled || target.isDead()) {
          return;
        }
        if (event.index && event.card.isInPile()) {
          await target.gain(event.card, "gain2");
        } else if (target.getDamagedHp()) {
          await target.draw({ num: Math.min(5, target.getDamagedHp()) });
        }
      }
    },
    ai: {
      maixie_defend: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return;
          }
          if (get.tag(card, "damage") && target.countCards("he") > 1) {
            return 0.7;
          }
        }
      }
    }
  },
  olhongyan: {
    audio: "rehongyan",
    mod: {
      suit(card, suit) {
        if (suit == "spade") {
          return "heart";
        }
      },
      maxHandcardBase(player, num) {
        if (player.countCards("e", function(card) {
          return get.suit(card, player) == "heart";
        })) {
          return player.maxHp;
        }
      }
    }
  },
  piaoling: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    async content(event, trigger, player) {
      var _a;
      const result = await player.judge(function(card) {
        return get.suit(card) == "heart" ? 2 : 0;
      }).set("judge2", function(result2) {
        return result2.bool ? true : false;
      }).forResult();
      if ((result == null ? void 0 : result.card) && result.suit == "heart") {
        const { card } = result;
        if (get.position(card, true) == "d") {
          const result2 = await player.chooseTarget("\u98D8\u96F6\uFF1A\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97" + get.translation(card) + "\uFF0C\u6216\u70B9\u3010\u53D6\u6D88\u3011\u5C06\u5176\u7F6E\u4E8E\u724C\u5806\u9876").set("ai", function(target) {
            var player2 = _status.event.player;
            var att = get.attitude(player2, target);
            if (player2 == target) {
              att /= 2;
            }
            return att;
          }).forResult();
          if (result2.bool && ((_a = result2.targets) == null ? void 0 : _a.length)) {
            const {
              targets: [target]
            } = result2;
            player.line(target, "green");
            await target.gain(card, "gain2");
            if (player == target) {
              await player.chooseToDiscard("he", true);
            }
          } else {
            game.log(player, "\u5C06", card, "\u7F6E\u4E8E\u724C\u5806\u9876");
            await game.cardsGotoPile(card, "insert");
          }
        }
      }
    }
  },
  xinyicong: {
    audio: "yicong",
    mod: {
      globalFrom(from, to, current) {
        return current - Math.max(0, from.hp - 1);
      },
      globalTo(from, to, current) {
        return current + Math.max(0, to.getDamagedHp() - 1);
      }
    },
    ai: {
      threaten: 0.8
    }
  },
  rezongshi: {
    audio: 2,
    mod: {
      maxHandcard(player, num) {
        return num + game.countGroup();
      }
    },
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.countCards("h") > player.hp;
    },
    async content(event, trigger, player) {
      player.addTempSkill("rezongshi_paoxiao");
    }
  },
  rezongshi_paoxiao: {
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return Infinity;
        }
      }
    }
  },
  olbaonue: {
    audio: 2,
    zhuSkill: true,
    trigger: { global: "damageSource" },
    frequent: true,
    filter(event, player) {
      if (player == event.source || !event.source || event.source.group != "qun") {
        return false;
      }
      return player.hasZhuSkill("olbaonue", event.source);
    },
    getIndex: (event) => event.num,
    logTarget: "source",
    async content(event, trigger, player) {
      const next = player.judge((card) => {
        if (get.suit(card) == "spade") {
          return 4;
        }
        return 0;
      });
      next.set("callback", async (event2) => {
        if (event2.judgeResult.suit == "spade") {
          await player.recover();
          if (get.position(event2.judgeResult.card, true) == "o") {
            await player.gain(event2.judgeResult.card, "gain2", "log");
          }
        }
      });
      next.judge2 = (result) => result.bool;
      await next;
    }
  },
  rezishou: {
    audio: "zishou",
    audioname: ["re_liubiao"],
    trigger: { player: "phaseDrawBegin2" },
    check(event, player) {
      return player.countCards("h") <= (player.hasSkill("zongshi") ? player.maxHp : player.hp - 2) || player.skipList.includes("phaseUse") || !player.countCards("h", function(card) {
        return get.tag(card, "damage") && player.hasUseTarget(card);
      });
    },
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      trigger.num += game.countGroup();
      player.addTempSkill("rezishou2");
    },
    ai: {
      threaten: 1.5
    }
  },
  rezishou2: {
    audio: "rezishou",
    trigger: {
      source: "damageBegin2"
      //player:'phaseJieshuBegin',
    },
    forced: true,
    sourceSkill: "rezishou",
    filter(event, player) {
      if (event.name == "damage") {
        return event.player != player;
      }
      if (player.getHistory("skipped").includes("phaseUse")) {
        return false;
      }
      return player.getHistory("useCard", function(evt) {
        if (evt.targets && evt.targets.length && evt.isPhaseUsing()) {
          var targets = evt.targets.slice(0);
          while (targets.includes(player)) {
            targets.remove(player);
          }
          return targets.length > 0;
        }
        return false;
      }).length == 0;
    },
    popup: false,
    async content(event, trigger, player) {
      if (trigger.name == "damage") {
        player.logSkill("rezishou", trigger.player);
        trigger.cancel();
        return;
      } else {
        var filterTarget = function(card, player2, target2) {
          return target2 != player2 && target2.countCards("e", function(card2) {
            return player2.canEquip(card2);
          });
        };
        if (game.hasPlayer(function(current) {
          return filterTarget(null, player, current);
        })) {
          const result = await player.chooseTarget(filterTarget, "\u662F\u5426\u5C06\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C\u79FB\u52A8\u5230\u81EA\u5DF1\u7684\u88C5\u5907\u533A\uFF1F").set("ai", function(target2) {
            var player2 = _status.event.player;
            var att = get.attitude(player2, target2);
            if (att > 0 && !target2.hasSkillTag("noe")) {
              return 0;
            }
            var num = 0;
            target2.countCards("e", function(card) {
              if (player2.canEquip(card)) {
                var eff = get.effect(player2, card, player2, player2);
                if (eff > num) {
                  num = eff;
                }
              }
            });
            if (num <= 0) {
              return 0;
            }
            if (att < 0) {
              return num * -att;
            }
            return 1 / num;
          }).forResult();
          if (result.bool) {
            var target = result.targets[0];
            event.target = target;
            player.logSkill("rezishou", target);
            const result2 = await player.choosePlayerCard(target, "e", "\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u79FB\u81F3\u4F60\u7684\u88C5\u5907\u533A").set("filterButton", function(button) {
              return _status.event.player.canEquip(button.link);
            }).forResult();
            if (result2 && result2.links && result2.links.length) {
              await game.delay(2);
              await target.$give(result2.links[0], player, false);
              await player.equip(result2.links[0]);
              player.addExpose(0.2);
            }
          }
        }
      }
    },
    ai: {
      effect: {
        player(card, player, target) {
          if (get.tag(card, "damage")) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  decadepojun: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    direct: true,
    filter(event, player) {
      return event.card.name == "sha" && event.target.hp > 0 && event.target.countCards("he") > 0;
    },
    async content(event, trigger, player) {
      const next = player.choosePlayerCard(trigger.target, "he", [1, Math.min(trigger.target.hp, trigger.target.countCards("he"))], get.prompt("decadepojun", trigger.target), "allowChooseAll");
      next.set("ai", function(button) {
        if (!_status.event.goon) {
          return 0;
        }
        const val = get.value(button.link);
        if (button.link == _status.event.target.getEquip(2)) {
          return 2 * (val + 3);
        }
        return val;
      });
      next.set("goon", get.attitude(player, trigger.target) <= 0);
      next.set("forceAuto", true);
      const result = await next.forResult();
      if (result.bool) {
        event.cards = result.cards;
        const target = trigger.target;
        player.logSkill("decadepojun", trigger.target);
        target.addSkill("decadepojun2");
        const next2 = target.addToExpansion(result.cards, "giveAuto", target);
        next2.gaintag.add("decadepojun2");
        await next2;
      } else {
        return;
      }
      let discard = false, draw = false;
      for (const i of event.cards) {
        const type = get.type2(i);
        if (type == "equip") {
          discard = true;
        }
        if (type == "trick") {
          draw = true;
        }
      }
      let result2;
      if (discard) {
        event.equip = true;
        result2 = await player.chooseButton(
          [
            "\u9009\u62E9\u4E00\u5F20\u724C\u7F6E\u5165\u5F03\u724C\u5806",
            event.cards.filter(function(card) {
              return get.type(card) == "equip";
            })
          ],
          true
        ).set("ai", function(button) {
          return get.value(button.link, _status.event.getTrigger().target);
        }).forResult();
      }
      if (draw) {
        event.draw = true;
      }
      if (event.equip && result2 && result2.links && result2.links.length) {
        await trigger.target.loseToDiscardpile(result2.links);
      }
      if (event.draw) {
        await player.draw();
      }
    },
    ai: {
      unequip_ai: true,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (get.attitude(player, arg.target) > 0) {
          return false;
        }
        if (tag == "directHit_ai") {
          return arg.target.hp >= Math.max(1, arg.target.countCards("h") - 1);
        }
        if (arg && arg.name == "sha" && arg.target.getEquip(2)) {
          return true;
        }
        return false;
      }
    }
  },
  decadepojun2: {
    trigger: { global: "phaseEnd" },
    forced: true,
    popup: false,
    charlotte: true,
    sourceSkill: "decadepojun",
    filter(event, player) {
      return player.getExpansions("decadepojun2").length > 0;
    },
    async content(event, trigger, player) {
      const cards2 = player.getExpansions("decadepojun2");
      game.log(player, "\u6536\u56DE\u4E86" + get.cnNumber(cards2.length) + "\u5F20\u201C\u7834\u519B\u201D\u724C");
      await player.gain(cards2, "draw");
      player.removeSkill("decadepojun2");
    },
    intro: {
      markcount: "expansion",
      mark(dialog, storage, player) {
        var cards2 = player.getExpansions("decadepojun2");
        if (player.isUnderControl(true)) {
          dialog.addAuto(cards2);
        } else {
          return "\u5171\u6709" + get.cnNumber(cards2.length) + "\u5F20\u724C";
        }
      }
    }
  },
  hanzhan: {
    audio: 2,
    trigger: {
      global: "chooseToCompareBegin"
    },
    filter(event, player) {
      if (player == event.player) {
        return true;
      }
      if (event.targets) {
        return event.targets.includes(player);
      }
      return player == event.target;
    },
    logTarget(event, player) {
      if (player != event.player) {
        return event.player;
      }
      return event.targets || event.target;
    },
    prompt2(event, player) {
      return "\u4EE4\u5176\u6539\u4E3A\u4F7F\u7528\u968F\u673A\u7684\u624B\u724C\u8FDB\u884C\u62FC\u70B9";
    },
    check(trigger, player) {
      var num = 0;
      var targets = player == trigger.player ? trigger.targets ? trigger.targets.slice(0) : [trigger.target] : [trigger.player];
      while (targets.length) {
        var target = targets.shift();
        if (target.getCards("h").length > 1) {
          num -= get.attitude(player, target);
        }
      }
      return num > 0;
    },
    async content(event, trigger, player) {
      const targets = player == trigger.player ? trigger.targets ? trigger.targets.slice(0) : [trigger.target] : [trigger.player];
      if (!trigger.fixedResult) {
        trigger.fixedResult = {};
      }
      for (const target of targets) {
        const hs = target.getCards("h");
        if (hs.length) {
          trigger.fixedResult[target.playerid] = hs.randomGet();
        }
      }
    },
    group: "hanzhan_gain",
    subfrequent: ["gain"]
  },
  hanzhan_gain: {
    trigger: {
      global: "chooseToCompareAfter"
    },
    audio: "hanzhan",
    sourceSkill: "hanzhan",
    filter(event, player) {
      if (event.preserve) {
        return false;
      }
      if (player != event.player && player != event.target && (!event.targets || !event.targets.includes(player))) {
        return false;
      }
      for (var i of event.lose_list) {
        if (Array.isArray(i[1])) {
          for (var j of i[1]) {
            if (get.name(j, i[0]) == "sha" && get.position(j, true) == "o") {
              return true;
            }
          }
        } else {
          var j = i[1];
          if (get.name(j, i[0]) == "sha" && get.position(j, true) == "o") {
            return true;
          }
        }
      }
      return false;
    },
    frequent: true,
    prompt2(event, player) {
      var cards2 = [], max = 0;
      for (var i of event.lose_list) {
        if (Array.isArray(i[1])) {
          for (var j of i[1]) {
            if (get.name(j, i[0]) == "sha" && get.position(j, true) == "o") {
              var num = get.number(j, i[0]);
              if (num > max) {
                cards2 = [];
                max = num;
              }
              if (num == max) {
                cards2.push(j);
              }
            }
          }
        } else {
          var j = i[1];
          if (get.name(j, i[0]) == "sha" && get.position(j, true) == "o") {
            var num = get.number(j, i[0]);
            if (num > max) {
              cards2 = [];
              max = num;
            }
            if (num == max) {
              cards2.push(j);
            }
          }
        }
      }
      return "\u83B7\u5F97" + get.translation(cards2);
    },
    async content(event, trigger, player) {
      const cards2 = [];
      let max = 0;
      for (const entry of trigger.lose_list) {
        const owner = entry[0];
        const item = entry[1];
        if (Array.isArray(item)) {
          for (const j of item) {
            if (get.name(j, owner) === "sha" && get.position(j, true) === "o") {
              const num = get.number(j, owner);
              if (num > max) {
                cards2.length = 0;
                max = num;
              }
              if (num === max) {
                cards2.push(j);
              }
            }
          }
        } else {
          const j = item;
          if (get.name(j, owner) === "sha" && get.position(j, true) === "o") {
            const num = get.number(j, owner);
            if (num > max) {
              cards2.length = 0;
              max = num;
            }
            if (num === max) {
              cards2.push(j);
            }
          }
        }
      }
      if (cards2.length) {
        await player.gain(cards2, "gain2");
      }
    }
  },
  rejianchu: {
    audio: 2,
    audioname: ["re_pangde"],
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.card.name == "sha" && event.target.countDiscardableCards(player, "he") > 0;
    },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.discardPlayerCard(trigger.target, get.prompt("rejianchu", trigger.target)).set("ai", function(button) {
        if (!_status.event.att) {
          return 0;
        }
        if (get.position(button.link) == "e") {
          if (get.subtype(button.link) == "equip2") {
            return 5 * get.value(button.link);
          }
          return get.value(button.link);
        }
        return 1;
      }).set("logSkill", ["rejianchu", trigger.target]).set("att", get.attitude(player, trigger.target) <= 0).forResult();
      if (result.bool && result.links && result.links.length) {
        if (get.type(result.links[0], null, result.links[0].original == "h" ? player : false) != "basic") {
          trigger.getParent().directHit.add(trigger.target);
          player.addTempSkill("rejianchu2");
          player.addMark("rejianchu2", 1, false);
        } else if (trigger.cards) {
          var list = [];
          for (var i = 0; i < trigger.cards.length; i++) {
            if (get.position(trigger.cards[i], true) == "o") {
              list.push(trigger.cards[i]);
            }
          }
          if (list.length) {
            await trigger.target.gain(list, "gain2", "log");
          }
        }
      }
    },
    ai: {
      unequip_ai: true,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (tag == "directHit_ai") {
          return arg.card.name == "sha" && arg.target.countCards("e", function(card) {
            return get.value(card) > 1;
          }) > 0;
        }
        if (arg && arg.name == "sha" && arg.target.getEquip(2)) {
          return true;
        }
        return false;
      }
    }
  },
  rejianchu2: {
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + player.countMark("rejianchu2");
        }
      }
    },
    onremove: true
  },
  wulie: {
    trigger: { player: "phaseJieshuBegin" },
    audio: 2,
    direct: true,
    limited: true,
    skillAnimation: true,
    animationColor: "wood",
    filter(event, player) {
      return player.hp > 0;
    },
    async content(event, trigger, player) {
      const result = await player.chooseTarget([1, player.hp], get.prompt2("wulie"), lib.filter.notMe).set("ai", function(target) {
        var player2 = _status.event.player;
        if (player2.hasUnknown()) {
          return 0;
        }
        if (player2.hp - ui.selected.targets.length > 1 + player2.countCards("hs", (card) => player2.canSaveCard(card, player2))) {
          return get.attitude(player2, target);
        }
        return 0;
      }).forResult();
      if (result.bool) {
        var targets = result.targets.sortBySeat();
        player.logSkill("wulie", targets);
        player.awakenSkill(event.name);
        await player.loseHp(targets.length);
        while (targets.length) {
          targets[0].addSkill("wulie2");
          targets.shift().addMark("wulie2");
        }
      }
    }
  },
  wulie2: {
    marktext: "\u70C8",
    intro: { name2: "\u70C8", content: "mark" },
    trigger: { player: "damageBegin3" },
    forced: true,
    sourceSkill: "wulie",
    async content(event, trigger, player) {
      trigger.cancel();
      player.removeMark("wulie2", 1);
      if (!player.storage.wulie2) {
        player.removeSkill("wulie2");
      }
    }
  },
  regongji: {
    mod: {
      attackRangeBase(player) {
        if (player.getEquips(3).length > 0 || player.getEquips(4).length > 0) {
          return Infinity;
        }
      }
    },
    locked: false,
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    position: "he",
    filter(event, player) {
      return player.hasCard(function(card) {
        return lib.skill.regongji.filterCard(card);
      }, "eh");
    },
    filterCard(card, player) {
      return get.type(card) != "basic";
    },
    filterTarget(card, player, target) {
      return target != player && target.countDiscardableCards(player, "he") > 0;
    },
    check(card) {
      return 4.5 - get.value(card);
    },
    async content(event, trigger, player) {
      const { target } = event;
      if (target.countDiscardableCards(player, "he") > 0) {
        await player.discardPlayerCard(target, "he", true);
      }
    },
    ai: {
      order: 5,
      result: {
        target(player, target) {
          var att = get.attitude(player, target);
          var nh = target.countCards("h");
          if (att > 0) {
            if (target.getEquip("baiyin") && target.isDamaged() && get.recoverEffect(target, player, player) > 0) {
              if (target.hp == 1 && !target.hujia) {
                return 1.6;
              }
              if (target.hp == 2) {
                return 0.01;
              }
              return 0;
            }
          }
          var es = target.getCards("e");
          var noe = es.length == 0 || target.hasSkillTag("noe");
          var noe2 = es.length == 1 && es[0].name != "tengjia" && get.value(es[0]) <= 0;
          var noh = nh == 0 || target.hasSkillTag("noh");
          if (noh && (noe || noe2)) {
            return 0;
          }
          if (att <= 0 && !target.countCards("he")) {
            return 1.5;
          }
          return -1.5;
        }
      },
      tag: {
        loseCard: 1,
        discard: 1
      }
    }
  },
  ollongdan: {
    mod: {
      aiValue(player, card, num) {
        if (card.name != "sha" && card.name != "shan") {
          return;
        }
        var geti = function() {
          var cards2 = player.getCards("hs", function(card2) {
            return card2.name == "sha" || card2.name == "shan";
          });
          if (cards2.includes(card)) {
            return cards2.indexOf(card);
          }
          return cards2.length;
        };
        return Math.max(num, [7, 5, 5, 3][Math.min(geti(), 3)]);
      },
      aiUseful() {
        return lib.skill.ollongdan.mod.aiValue.apply(this, arguments);
      }
    },
    locked: false,
    audio: "longdan_sha",
    audioname: ["re_zhaoyun", "huan_zhaoyun", "sp_zhaoyun"],
    audioname2: { tongyuan: "longdan_tongyuan" },
    hiddenCard(player, name) {
      if (name == "tao") {
        return player.countCards("hs", "jiu") > 0;
      }
      if (name == "jiu") {
        return player.countCards("hs", "tao") > 0;
      }
      return false;
    },
    enable: ["chooseToUse", "chooseToRespond"],
    position: "hs",
    prompt: "\u5C06\u6740\u5F53\u505A\u95EA\uFF0C\u6216\u5C06\u95EA\u5F53\u505A\u6740\uFF0C\u6216\u5C06\u6843\u5F53\u505A\u9152\uFF0C\u6216\u5C06\u9152\u5F53\u505A\u6843\u4F7F\u7528\u6216\u6253\u51FA",
    viewAs(cards2, player) {
      if (cards2.length) {
        var name = false;
        switch (get.name(cards2[0], player)) {
          case "sha":
            name = "shan";
            break;
          case "shan":
            name = "sha";
            break;
          case "tao":
            name = "jiu";
            break;
          case "jiu":
            name = "tao";
            break;
        }
        if (name) {
          return { name };
        }
      }
      return null;
    },
    check(card) {
      var player = _status.event.player;
      if (_status.event.type == "phase") {
        var max = 0;
        var name2;
        var list = ["sha", "tao", "jiu"];
        var map = { sha: "shan", tao: "jiu", jiu: "tao" };
        for (var i = 0; i < list.length; i++) {
          var name = list[i];
          if (player.countCards("hs", map[name]) > (name == "jiu" ? 1 : 0) && player.getUseValue({ name }) > 0) {
            var temp = get.order({ name });
            if (temp > max) {
              max = temp;
              name2 = map[name];
            }
          }
        }
        if (name2 == get.name(card, player)) {
          return 1;
        }
        return 0;
      }
      return 1;
    },
    filterCard(card, player, event) {
      event = event || _status.event;
      var filter = event._backup.filterCard;
      var name = get.name(card, player);
      if (name == "sha" && filter({ name: "shan", cards: [card] }, player, event)) {
        return true;
      }
      if (name == "shan" && filter({ name: "sha", cards: [card] }, player, event)) {
        return true;
      }
      if (name == "tao" && filter({ name: "jiu", cards: [card] }, player, event)) {
        return true;
      }
      if (name == "jiu" && filter({ name: "tao", cards: [card] }, player, event)) {
        return true;
      }
      return false;
    },
    filter(event, player) {
      var filter = event.filterCard;
      if (filter(get.autoViewAs({ name: "sha" }, "unsure"), player, event) && player.countCards("hs", "shan")) {
        return true;
      }
      if (filter(get.autoViewAs({ name: "shan" }, "unsure"), player, event) && player.countCards("hs", "sha")) {
        return true;
      }
      if (filter(get.autoViewAs({ name: "tao" }, "unsure"), player, event) && player.countCards("hs", "jiu")) {
        return true;
      }
      if (filter(get.autoViewAs({ name: "jiu" }, "unsure"), player, event) && player.countCards("hs", "tao")) {
        return true;
      }
      return false;
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        var name;
        switch (tag) {
          case "respondSha":
            name = "shan";
            break;
          case "respondShan":
            name = "sha";
            break;
        }
        if (!player.countCards("hs", name)) {
          return false;
        }
      },
      order(item, player) {
        if (player && _status.event.type == "phase") {
          var max = 0;
          var list = ["sha", "tao", "jiu"];
          var map = { sha: "shan", tao: "jiu", jiu: "tao" };
          for (var i = 0; i < list.length; i++) {
            var name = list[i];
            if (player.countCards("hs", map[name]) > (name == "jiu" ? 1 : 0) && player.getUseValue({ name }) > 0) {
              var temp = get.order({ name });
              if (temp > max) {
                max = temp;
              }
            }
          }
          if (max > 0) {
            max += 0.3;
          }
          return max;
        }
        return 4;
      }
    }
  },
  olyajiao: {
    audio: "reyajiao",
    trigger: {
      player: "loseAfter",
      global: "loseAsyncAfter"
    },
    frequent: true,
    filter(event, player) {
      var _a, _b;
      if (player == _status.currentPhase) {
        return false;
      }
      return ["useCard", "respond"].includes(event.getParent().name) && ((_b = (_a = event.getl(player)) == null ? void 0 : _a.hs) == null ? void 0 : _b.length);
    },
    async content(event, trigger, player) {
      const cards2 = get.cards(1, true);
      await player.showCards(cards2, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u6DAF\u89D2\u3011", true).set("type", get.type2(trigger.getParent().card)).set("clearArena", false).set("removeHighlight", false).set("callback", async (event2, trigger2, player2) => {
        var _a, _b;
        const { cards: cards3 } = event2;
        const [card] = cards3;
        const evt = event2.getParent();
        const { type, videoId, highlightRemove } = evt;
        if (get.type2(card) == type) {
          const result = await player2.chooseTarget("\u6DAF\u89D2\uFF1A\u9009\u62E9\u83B7\u5F97\u6B64\u724C\u7684\u89D2\u8272").set("ai", function(target) {
            var att = get.attitude(_status.event.player, target);
            if (_status.event.du) {
              if (target.hasSkillTag("nodu")) {
                return 0;
              }
              return -att;
            }
            if (att > 0) {
              return att + Math.max(0, 5 - target.countCards("h"));
            }
            return att;
          }).set("du", get.name(card) == "du").forResult();
          highlightRemove();
          if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
            const {
              targets: [target]
            } = result;
            player2.line(target, "green");
            await target.gain(cards3, "gain2");
          }
        } else {
          const result = await player2.chooseTarget("\u6DAF\u89D2\uFF1A\u662F\u5426\u5F03\u7F6E\u653B\u51FB\u8303\u56F4\u5185\u5305\u542B\u4F60\u7684\u4E00\u540D\u89D2\u8272\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\uFF1F", function(card2, player3, target) {
            return target.inRange(player3) && target.countDiscardableCards(player3, "hej") > 0;
          }).set("ai", function(target) {
            var player3 = _status.event.player;
            return get.effect(target, { name: "guohe" }, player3, player3);
          }).forResult();
          highlightRemove();
          if ((result == null ? void 0 : result.bool) && ((_b = result.targets) == null ? void 0 : _b.length)) {
            const {
              targets: [target]
            } = result;
            player2.line(target, "green");
            await player2.discardPlayerCard(target, "hej", true);
          }
        }
        game.broadcastAll(ui.clear);
        game.addVideo("judge2", null, videoId);
        if (cards3.someInD()) {
          await game.cardsGotoPile(cards3.filterInD(), "insert");
        }
      });
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.tag(card, "respond") && target.countCards("h") > 1) {
            return [1, 0.2];
          }
        }
      }
    }
  },
  olpaoxiao: {
    audio: "paoxiao",
    audioname: ["re_zhangfei", "xiahouba", "re_guanzhang"],
    audioname2: { guanzhang: "paoxiao_guanzhang", ol_guanzhang: "paoxiao_ol_guanzhang" },
    trigger: { player: "shaMiss" },
    forced: true,
    async content(event, trigger, player) {
      player.addTempSkill("olpaoxiao2");
      player.addMark("olpaoxiao2", 1, false);
    },
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return Infinity;
        }
      }
    }
  },
  olpaoxiao2: {
    trigger: { source: "damageBegin1" },
    forced: true,
    audio: "paoxiao",
    audioname: ["re_zhangfei", "xiahouba", "re_guanzhang"],
    audioname2: { guanzhang: "paoxiao_guanzhang", ol_guanzhang: "paoxiao_ol_guanzhang" },
    sourceSkill: "olpaoxiao",
    filter(event, player) {
      return event.card && event.card.name == "sha" && player.countMark("olpaoxiao2") > 0;
    },
    onremove: true,
    async content(event, trigger, player) {
      trigger.num += player.countMark("olpaoxiao2");
      player.removeSkill("olpaoxiao2");
    },
    intro: { content: "\u672C\u56DE\u5408\u5185\u4E0B\u4E00\u6B21\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u65F6\u4EE4\u4F24\u5BB3\u503C+#" }
  },
  paoxiao_ol_guanzhang: { audio: 1 },
  oltishen: {
    audio: "retishen",
    skillAnimation: true,
    animationColor: "soil",
    limited: true,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.isDamaged();
    },
    check(event, player) {
      if (player.hp <= 2 || player.getDamagedHp() > 2) {
        return true;
      }
      if (player.getDamagedHp() <= 1) {
        return false;
      }
      return player.getDamagedHp() < game.roundNumber;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const num = player.getDamagedHp(true);
      await player.recover(num);
      await player.draw(num);
    }
  },
  rexuanfeng: {
    audio: "xuanfeng",
    audioname: ["boss_lvbu3", "re_lingtong"],
    audioname2: { re_heqi: "fenwei_heqi" },
    trigger: {
      player: ["loseAfter", "phaseDiscardEnd"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      if (!game.hasPlayer(function(current) {
        return current != player && current.countCards("he") > 0;
      })) {
        return false;
      }
      if (event.name == "phaseDiscard") {
        var cards2 = [];
        player.getHistory("lose", function(evt2) {
          if (evt2 && evt2.type == "discard" && evt2.getParent("phaseDiscard") == event && evt2.hs) {
            cards2.addArray(evt2.hs);
          }
        });
        return cards2.length > 1;
      }
      var evt = event.getl(player);
      return evt && evt.es && evt.es.length > 0;
    },
    async cost(event, trigger, player) {
      const list = ["\u5F03\u7F6E\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u7684\u5408\u8BA1\u4E24\u5F20\u724C"];
      const choices = ["\u9009\u9879\u4E00"];
      if (player.canMoveCard(
        null,
        true,
        game.filterPlayer((target) => target != player),
        game.filterPlayer((target) => target != player)
      )) {
        list.push("\u5C06\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C\u79FB\u52A8\u5230\u53E6\u4E00\u540D\u89D2\u8272\u7684\u88C5\u5907\u533A\u5185");
        choices.push("\u9009\u9879\u4E8C");
      }
      if (list.length > 1 && player.countEnabledSlot()) {
        list.push("\u80CC\u6C34\uFF1A\u5E9F\u9664\u4F60\u7684\u4E00\u4E2A\u88C5\u5907\u680F");
        choices.push("\u80CC\u6C34\uFF01");
      }
      choices.push("cancel2");
      const result = await player.chooseControl(choices).set("choiceList", list).set("prompt", get.prompt(event.skill)).set("ai", function() {
        if (get.player().canMoveCard(
          null,
          true,
          game.filterPlayer((target) => target != player),
          game.filterPlayer((target) => target != player)
        )) {
          return 1;
        }
        return 0;
      }).forResult();
      if ((result == null ? void 0 : result.control) != "cancel2") {
        event.result = {
          bool: true,
          cost_data: result.index
        };
      }
    },
    async content(event, trigger, player) {
      var _a;
      const index = event.cost_data;
      if (index % 2 == 0) {
        for (let i = 0; i < 2; i++) {
          const result = await player.chooseTarget("\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C", function(card, player2, target) {
            if (player2 == target) {
              return false;
            }
            return target.countDiscardableCards(player2, "he");
          }).set("ai", function(target) {
            return -get.attitude(_status.event.player, target);
          }).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
            player.line(result.targets[0], "green");
            await player.discardPlayerCard(result.targets[0], "he", true);
          }
        }
      }
      if (index > 0 && player.canMoveCard(
        null,
        true,
        game.filterPlayer((target) => target != player),
        game.filterPlayer((target) => target != player)
      )) {
        await player.moveCard(
          true,
          game.filterPlayer((target) => target != player),
          game.filterPlayer((target) => target != player)
        ).set("noJudge", true);
      }
      if (index == 2) {
        await player.chooseToDisable();
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (get.type(card) == "equip" && !get.cardtag(card, "gifts")) {
            return [1, 3];
          }
        }
      },
      reverseEquip: true,
      noe: true
    }
  },
  reyongjin: {
    audio: "yongjin",
    trigger: {
      global: "phaseAnyEnd"
    },
    filter(event, player) {
      const count = (current) => {
        let cards2 = [];
        current.getHistory("lose", (evt) => {
          if (evt.getParent(event.name) == event) {
            cards2.addArray(evt.cards2);
          }
        });
        return cards2.length;
      };
      const num = count(player), card = new lib.element.VCard({ name: "sha", isCard: true });
      return num > 0 && game.hasPlayer((current) => {
        return count(current) == num && player.canUse(card, current, false);
      });
    },
    async cost(event, trigger, player) {
      const count = (current) => {
        let cards2 = [];
        current.getHistory("lose", (evt) => {
          if (evt.getParent(trigger.name) == trigger) {
            cards2.addArray(evt.cards2);
          }
        });
        return cards2.length;
      };
      const num = count(player), card = new lib.element.VCard({ name: "sha", isCard: true });
      const targets = game.filterPlayer((current) => {
        return count(current) == num && player.canUse(card, current, false);
      });
      event.result = await player.chooseTarget(
        get.prompt2(event.skill),
        (card2, player2, target) => {
          return get.event().targetx.includes(target);
        },
        [1, Infinity]
      ).set("targetx", targets).set("ai", (target) => {
        const card2 = new lib.element.VCard({ name: "sha", isCard: true }), player2 = get.player();
        return get.effect(target, card2, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const card = new lib.element.VCard({ name: "sha", storage: { reyongjin: true }, isCard: true }), targets = event.targets.filter((target) => player.canUse(card, target, false));
      if (!targets.length) {
        return;
      }
      const skill = "reyongjin_effect";
      player.addSkill(skill);
      const next = player.useCard(card, targets, false);
      player.markAuto(skill, next);
      await next;
    },
    subSkill: {
      effect: {
        trigger: {
          player: "useCardAfter",
          source: "damageSource"
        },
        charlotte: true,
        filter(event, player) {
          const evt = event.name == "damage" ? event.getParent(2) : event;
          return player.getStorage("reyongjin_effect").includes(evt);
        },
        async cost(event, trigger, player) {
          if (trigger.name == "useCard") {
            player.unmarkAuto(event.skill, trigger);
            return;
          }
          event.result = {
            bool: true
          };
        },
        async content(event, trigger, player) {
          const slots = Array.from(Array(13)).map((v, i) => `equip${parseFloat(i + 1)}`).filter((i) => player.hasDisabledSlot(i));
          if (slots.length) {
            const slot = slots.randomGet();
            await player.enableEquip(slot);
            return;
          }
          const card = get.discardPile((card2) => get.type(card2) == "equip" && player.canEquip(card2) && !get.tag(card2, "gifts"));
          if (card) {
            player.$gain2(card, false);
            await player.equip(card);
          }
        }
      }
    }
  },
  rechunlao: {
    trigger: { player: "phaseUseEnd" },
    audio: 2,
    filter(event, player) {
      return player.countCards("h") > 0 && (_status.connectMode || player.countCards("h", "sha") > 0) && !player.hasExpansions("rechunlao");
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
    async cost(event, trigger, player) {
      event.result = await player.chooseCard({
        selectCard: [1, Math.max(1, player.countCards("h", "sha"))],
        prompt: get.prompt(event.skill),
        prompt2: '\u5C06\u4EFB\u610F\u5F20\u3010\u6740\u3011\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A"\u9187"',
        filterCard(card) {
          return get.name(card) == "sha";
        },
        allowChooseAll: true
      }).set("ai", function() {
        return 1;
      }).forResult();
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      await player.addToExpansion({ cards: cards2, animate: "giveAuto", gaintag: [event.name] });
    },
    ai: {
      threaten: 1.4
    },
    group: "rechunlao2"
  },
  rechunlao2: {
    enable: "chooseToUse",
    sourceSkill: "rechunlao",
    filter(event, player) {
      return event.type == "dying" && event.dying && event.dying.hp <= 0 && player.getExpansions("rechunlao").length > 0;
    },
    filterTarget(card, player, target) {
      return target == _status.event.dying;
    },
    direct: true,
    delay: false,
    selectTarget: -1,
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await player.chooseCardButton(get.translation("rechunlao"), player.getExpansions("rechunlao"), true).forResult();
      if (result.bool) {
        player.logSkill("rechunlao");
        event.type = "dying";
        await player.loseToDiscardpile(result.links);
        await target.useCard({ name: "jiu", isCard: true }, target);
        const natures = get.natureList(result.links[0]);
        if (natures.includes("fire")) {
          await player.recover();
        }
        if (natures.includes("thunder")) {
          await player.draw(2);
        }
      }
    },
    ai: {
      order: 6,
      skillTagFilter(player) {
        return player.getExpansions("rechunlao").length > 0;
      },
      save: true,
      result: {
        target: 3
      },
      threaten: 1.6
    }
  },
  reluoying: {
    audio: 2,
    audioname: ["dc_caozhi", "ol_caozhi"],
    group: ["reluoying_discard", "reluoying_judge"],
    subfrequent: ["judge"],
    subSkill: {
      discard: {
        audio: "reluoying",
        audioname: ["dc_caozhi", "ol_caozhi"],
        trigger: { global: ["loseAfter", "loseAsyncAfter"] },
        filter(event, player) {
          if (event.type != "discard" || event.getlx === false) {
            return false;
          }
          var cards2 = event.cards.slice(0);
          var evt = event.getl(player);
          if (evt && evt.cards) {
            cards2.removeArray(evt.cards);
          }
          for (var i = 0; i < cards2.length; i++) {
            if (cards2[i].original != "j" && get.suit(cards2[i], event.player) == "club" && get.position(cards2[i], true) == "d") {
              return true;
            }
          }
          return false;
        },
        direct: true,
        async content(event, trigger, player) {
          if (trigger.delay == false) {
            await game.delay();
          }
          var cards2 = [], cards22 = trigger.cards.slice(0), evt = trigger.getl(player);
          if (evt && evt.cards) {
            cards22.removeArray(evt.cards);
          }
          for (var i = 0; i < cards22.length; i++) {
            if (cards22[i].original != "j" && get.suit(cards22[i], trigger.player) == "club" && get.position(cards22[i], true) == "d") {
              cards2.push(cards22[i]);
            }
          }
          let result;
          if (cards2.length) {
            result = await player.chooseButton(["\u843D\u82F1\uFF1A\u9009\u62E9\u8981\u83B7\u5F97\u7684\u724C", cards2], [1, cards2.length]).set("ai", function(button) {
              return get.value(button.link, _status.event.player, "raw");
            }).forResult();
          }
          if (result && result.bool) {
            player.logSkill(event.name);
            await player.gain(result.links, "gain2", "log");
          }
        }
      },
      judge: {
        audio: "reluoying",
        audioname: ["dc_caozhi", "ol_caozhi"],
        trigger: { global: "cardsDiscardAfter" },
        direct: true,
        filter(event, player) {
          var evt = event.getParent().relatedEvent;
          if (!evt || evt.name != "judge") {
            return;
          }
          if (evt.player == player) {
            return false;
          }
          if (get.position(event.cards[0], true) != "d") {
            return false;
          }
          return get.suit(event.cards[0]) == "club";
        },
        async content(event, trigger, player) {
          const result = await player.chooseButton(["\u843D\u82F1\uFF1A\u9009\u62E9\u8981\u83B7\u5F97\u7684\u724C", trigger.cards], [1, trigger.cards.length]).set("ai", function(button) {
            return get.value(button.link, _status.event.player, "raw");
          }).forResult();
          if (result.bool) {
            player.logSkill(event.name);
            await player.gain(result.links, "gain2", "log");
          }
        }
      }
    }
  },
  chengzhang: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    derivation: "rejiushi_mark",
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "water",
    filter(event, player) {
      var num = 0;
      player.getAllHistory("sourceDamage", function(evt) {
        num += evt.num;
      });
      if (num >= 7) {
        return true;
      }
      player.getAllHistory("damage", function(evt) {
        num += evt.num;
      });
      return num >= 7;
    },
    async content(event, trigger, player) {
      player.markSkill("rejiushi_mark");
      player.awakenSkill(event.name);
      player.storage.chengzhang = true;
      await player.recover();
      await player.draw();
    },
    ai: {
      combo: "rejiushi"
    }
  },
  rejiushi: {
    audio: 2,
    group: ["rejiushi1", "rejiushi3", "rejiushi_gain"],
    subfrequent: ["gain"],
    subSkill: {
      gain: {
        audio: "rejiushi",
        trigger: { player: "turnOverAfter" },
        frequent: true,
        filter(event, player) {
          return player.storage.chengzhang == true;
        },
        prompt: "\u662F\u5426\u53D1\u52A8\u3010\u9152\u8BD7\u3011\uFF0C\u4ECE\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u9526\u56CA\u724C\uFF1F",
        async content(event, trigger, player) {
          const card = get.cardPile2((card2) => get.type2(card2) == "trick", "random");
          if (card) {
            await player.gain(card, "gain2", "log");
          }
        }
      }
    }
  },
  rejiushi1: {
    hiddenCard(player, name) {
      if (name == "jiu") {
        return !player.isTurnedOver();
      }
      return false;
    },
    audio: "rejiushi",
    enable: "chooseToUse",
    sourceSkill: "rejiushi",
    filter(event, player) {
      if (player.classList.contains("turnedover")) {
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
                if (!player.countCards("h", { name: "sha", nature: "fire" }) && !player.getEquip("zhuque")) {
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
  rejiushi3: {
    audio: "rejiushi",
    trigger: { player: "damageEnd" },
    sourceSkill: "rejiushi",
    check(event, player) {
      return player.isTurnedOver();
    },
    filter(event, player) {
      if (player.hasHistory("useCard", (evt) => {
        if (evt.card.name != "jiu" || evt.getParent().name != "rejiushi1") {
          return false;
        }
        return evt.getParent("damage", true) == event;
      })) {
        return false;
      }
      return player.isTurnedOver();
    },
    prompt(event, player) {
      var str = "\u662F\u5426\u53D1\u52A8\u3010\u9152\u8BD7\u3011\uFF0C\u5C06\u6B66\u5C06\u724C\u7FFB\u9762";
      if (!player.storage.chengzhang) {
        str += "\uFF0C\u5E76\u83B7\u5F97\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u9526\u56CA\u724C";
      }
      str += "\uFF1F";
      return str;
    },
    async content(event, trigger, player) {
      await player.turnOver();
      if (!player.storage.chengzhang) {
        const card = get.cardPile2((card2) => get.type2(card2) == "trick");
        if (card) {
          await player.gain(card, "gain2", "log");
        }
      }
    }
  },
  rejiushi_mark: {
    mark: true,
    marktext: "\u6539",
    intro: {
      content: "\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u3010\u9152\u3011\u65F6\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u6B63\u9762\u5411\u4E0A\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\u3002\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u4E8E\u53D7\u5230\u4F24\u5BB3\u65F6\u80CC\u9762\u5411\u4E0A\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\u3002\u5F53\u4F60\u7FFB\u9762\u65F6\uFF0C\u4F60\u83B7\u5F97\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u968F\u673A\u9526\u56CA\u724C\u3002"
    }
  },
  rehongyan: {
    audio: 2,
    mod: {
      suit(card, suit) {
        if (suit == "spade") {
          return "heart";
        }
      }
    },
    trigger: { player: "loseEnd" },
    filter(event, player) {
      if (player == _status.currentPhase || !event.visible || player.hp <= player.countCards("h")) {
        return false;
      }
      for (var i = 0; i < event.cards2.length; i++) {
        if (get.suit(event.cards2[i], player) == "heart") {
          return true;
        }
      }
      return false;
    },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  reqimou: {
    limited: true,
    audio: 2,
    enable: "phaseUse",
    skillAnimation: true,
    animationColor: "orange",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const result = await player.chooseNumbers(get.prompt(event.name), [{ prompt: "\u8BF7\u9009\u62E9\u4F60\u8981\u5931\u53BB\u7684\u4F53\u529B\u503C", min: 1, max: player.getHp() }], true).set("processAI", () => {
        const player2 = get.player();
        let num = player2.getHp() - 1;
        if (player2.countCards("hs", { name: ["tao", "jiu"] })) {
          num = player2.getHp();
        }
        return [num];
      }).forResult();
      const number = result.numbers[0];
      player.storage.reqimou2 = number;
      await player.loseHp(number);
      await player.draw(number);
      player.addTempSkill("reqimou2");
    },
    ai: {
      order: 14,
      result: {
        player(player) {
          if (player.hp < 3) {
            return false;
          }
          var mindist = player.hp;
          if (player.countCards("hs", (card) => player.canSaveCard(card, player))) {
            mindist++;
          }
          if (game.hasPlayer(function(current) {
            return get.distance(player, current) <= mindist && player.canUse("sha", current, false) && get.effect(current, { name: "sha" }, player, player) > 0;
          })) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  reqimou2: {
    onremove: true,
    mod: {
      cardUsable(card, player, num) {
        if (typeof player.storage.reqimou2 == "number" && card.name == "sha") {
          return num + player.storage.reqimou2;
        }
      },
      globalFrom(from, to, distance) {
        if (typeof from.storage.reqimou2 == "number") {
          return distance - from.storage.reqimou2;
        }
      }
    }
  },
  olniepan: {
    audio: 2,
    enable: "chooseToUse",
    skillAnimation: true,
    limited: true,
    animationColor: "orange",
    filter(event, player) {
      if (event.type == "dying") {
        if (player != event.dying) {
          return false;
        }
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.storage.olniepan = true;
      await player.discard(player.getCards("hej"));
      await player.link(false);
      await player.turnOver(false);
      await player.draw(3);
      if (player.hp < 3) {
        await player.recover(3 - player.hp);
      }
      const result = await player.chooseControl("bazhen", "olhuoji", "olkanpo").set("prompt", "\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD").set("ai", () => {
        let player2 = get.event().player, threaten = get.threaten(player2);
        if (!player2.hasEmptySlot(2)) {
          return "olhuoji";
        }
        if (threaten < 0.8) {
          return "olkanpo";
        }
        if (threaten < 1.6) {
          return "bazhen";
        }
        return ["olhuoji", "bazhen"].randomGet();
      }).forResult();
      player.addSkills(result.control);
    },
    derivation: ["bazhen", "olhuoji", "olkanpo"],
    ai: {
      order: 1,
      skillTagFilter(player, tag, target) {
        if (player != target || player.storage.olniepan) {
          return false;
        }
      },
      save: true,
      result: {
        player(player) {
          if (player.hp <= 0) {
            return 10;
          }
          if (player.hp <= 2 && player.countCards("he") <= 1) {
            return 10;
          }
          return 0;
        }
      },
      threaten(player, target) {
        if (!target.storage.olniepan) {
          return 0.6;
        }
      }
    }
  },
  rewurong: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    filterTarget(card, player, target) {
      return target != player && target.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const { target } = event;
      if (target.countCards("h") == 0 || player.countCards("h") == 0) {
        return;
      }
      const sendback = function() {
        if (_status.event != event) {
          return function() {
            event.resultOL = _status.event.resultOL;
          };
        }
      };
      if (player.isOnline()) {
        player.wait(sendback);
        event.ol = true;
        player.send(function() {
          game.me.chooseCard(true).set("glow_result", true).ai = function() {
            return Math.random();
          };
          game.resume();
        });
      } else {
        event.localPlayer = true;
        const hasShan = !target.countCards("h", "shan");
        player.chooseCard(true).set("glow_result", true).ai = function(card) {
          if (hasShan && get.name(card) == "sha") {
            return 1;
          }
          return Math.random();
        };
      }
      if (target.isOnline()) {
        target.wait(sendback);
        event.ol = true;
        target.send(function() {
          const rand = Math.random() < 0.4;
          game.me.chooseCard(true).set("glow_result", true).set("ai", function(card) {
            if (rand) {
              return card.name == "shan" ? 1 : 0;
            }
            return card.name == "shan" ? 0 : 1;
          });
          game.resume();
        });
      } else {
        event.localTarget = true;
      }
      let result;
      if (event.localPlayer) {
        result = await player.chooseCard(true).set("glow_result", true).set("ai", function(card) {
          if (!target.countCards("h", "shan") && get.name(card) == "sha") {
            return 1;
          }
          return Math.random();
        }).forResult();
        event.card1 = result.cards[0];
      }
      if (event.localTarget) {
        const rand = Math.random() < 0.4;
        result = await target.chooseCard(true).set("glow_result", true).set("ai", function(card) {
          if (rand) {
            return card.name == "shan" ? 1 : 0;
          }
          return card.name == "shan" ? 0 : 1;
        }).forResult();
        event.card2 = result.cards[0];
      }
      if (!event.resultOL && event.ol) {
        game.pause();
      }
      try {
        if (!event.card1) {
          event.card1 = event.resultOL[player.playerid].cards[0];
        }
        if (!event.card2) {
          event.card2 = event.resultOL[target.playerid].cards[0];
        }
        if (!event.card1 || !event.card2) {
          throw new Error("err");
        }
      } catch (e) {
        console.log(e);
        return;
      }
      game.broadcastAll(
        function(card1, card2) {
          card1.classList.remove("glow");
          card2.classList.remove("glow");
        },
        event.card1,
        event.card2
      );
      game.broadcastAll(function() {
        ui.arena.classList.add("thrownhighlight");
      });
      game.addVideo("thrownhighlight1");
      player.$compare(event.card1, target, event.card2);
      game.delay(4);
      let next = game.createEvent("showCards");
      next.player = player;
      next.cards = [event.card1];
      next.setContent("emptyEvent");
      game.log(player, "\u5C55\u793A\u4E86", event.card1);
      next = game.createEvent("showCards");
      next.player = target;
      next.cards = [event.card2];
      next.setContent("emptyEvent");
      game.log(target, "\u5C55\u793A\u4E86", event.card2);
      const name1 = get.name(event.card1);
      const name2 = get.name(event.card2);
      if (name1 == "sha" && name2 != "shan") {
        target.$gain2(event.card2);
        const clone = event.card1.clone;
        if (clone) {
          clone.style.transition = "all 0.5s";
          clone.style.transform = "scale(1.2)";
          clone.delete();
          game.addVideo("deletenode", player, get.cardsInfo([clone]));
        }
        game.broadcast(function(card) {
          const clone2 = card.clone;
          if (clone2) {
            clone2.style.transition = "all 0.5s";
            clone2.style.transform = "scale(1.2)";
            clone2.delete();
          }
        }, event.card1);
        await target.damage("nocard");
      } else if (name1 != "sha" && name2 == "shan") {
        target.$gain2(event.card2);
        const clone = event.card1.clone;
        if (clone) {
          clone.style.transition = "all 0.5s";
          clone.style.transform = "scale(1.2)";
          clone.delete();
          game.addVideo("deletenode", player, get.cardsInfo([clone]));
        }
        game.broadcast(function(card) {
          const clone2 = card.clone;
          if (clone2) {
            clone2.style.transition = "all 0.5s";
            clone2.style.transform = "scale(1.2)";
            clone2.delete();
          }
        }, event.card1);
        await player.gainPlayerCard(target, true, "he");
      } else {
        player.$gain2(event.card1);
        target.$gain2(event.card2);
      }
      game.broadcastAll(function() {
        ui.arena.classList.remove("thrownhighlight");
      });
      game.addVideo("thrownhighlight2");
    },
    ai: {
      order: 6,
      result: {
        target: -1
      }
    }
  },
  cangzhuo: {
    trigger: { player: "phaseDiscardBegin" },
    frequent: true,
    audio: 2,
    filter(event, player) {
      return player.getHistory("useCard", function(card) {
        return get.type(card.card, "trick") == "trick";
      }).length == 0;
    },
    async content(event, trigger, player) {
      player.addTempSkill("cangzhuo2");
    }
  },
  cangzhuo2: {
    mod: {
      ignoredHandcard(card, player) {
        if (get.type(card, "trick") == "trick") {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && get.type(card, "trick") == "trick") {
          return false;
        }
      }
    }
  },
  shebian: {
    audio: 2,
    trigger: { player: "turnOverEnd" },
    check(event, player) {
      return player.canMoveCard(true, true);
    },
    filter(event, player) {
      return player.canMoveCard(null, true);
    },
    async content(event, trigger, player) {
      await player.moveCard().set("nojudge", true);
    }
  },
  rexianzhen: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const target = event.target;
      const result = await player.chooseToCompare(target).forResult();
      if (result.player && get.name(result.player, player) == "sha") {
        player.addTempSkill("rexianzhen4");
      }
      if (result.bool) {
        player.storage[event.name] = target;
        player.addTempSkill(event.name + 2);
      } else {
        player.addTempSkill(event.name + 3);
      }
    },
    ai: {
      order(name, player) {
        var cards2 = player.getCards("h");
        if (player.countCards("h", "sha") == 0) {
          return 1;
        }
        for (var i = 0; i < cards2.length; i++) {
          if (cards2[i].name != "sha" && get.number(cards2[i]) > 11 && get.value(cards2[i]) < 7) {
            return 9;
          }
        }
        return get.order({ name: "sha" }) - 1;
      },
      result: {
        player(player) {
          if (player.countCards("h", "sha") > 0) {
            return 0;
          }
          var num = player.countCards("h");
          if (num > player.hp) {
            return 0;
          }
          if (num == 1) {
            return -2;
          }
          if (num == 2) {
            return -1;
          }
          return -0.7;
        },
        target(player, target) {
          var num = target.countCards("h");
          if (num == 1) {
            return -1;
          }
          if (num == 2) {
            return -0.7;
          }
          return -0.5;
        }
      },
      threaten: 1.3
    }
  },
  rexianzhen2: {
    charlotte: true,
    mod: {
      targetInRange(card, player, target) {
        if (target == player.storage.rexianzhen) {
          return true;
        }
      },
      cardUsableTarget(card, player, target) {
        if (target == player.storage.rexianzhen) {
          return true;
        }
      }
    },
    ai: {
      unequip: true,
      skillTagFilter(player, tag, arg) {
        if (arg.target != player.storage.rexianzhen) {
          return false;
        }
      }
    }
  },
  rexianzhen3: {
    charlotte: true,
    mod: {
      cardEnabled(card) {
        if (card.name == "sha") {
          return false;
        }
      }
    }
  },
  rexianzhen4: {
    mod: {
      ignoredHandcard(card, player) {
        if (get.name(card) == "sha") {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && get.name(card) == "sha") {
          return false;
        }
      }
    }
  },
  rejinjiu: {
    mod: {
      cardname(card, player) {
        if (card.name == "jiu") {
          return "sha";
        }
      }
    },
    ai: {
      skillTagFilter(player) {
        if (!player.countCards("h", "jiu")) {
          return false;
        }
      },
      respondSha: true
    },
    audio: 2,
    trigger: { player: ["useCard1", "respond"] },
    firstDo: true,
    forced: true,
    filter(event, player) {
      return event.card.name == "sha" && !event.skill && event.cards.length == 1 && event.cards[0].name == "jiu";
    },
    async content(event, trigger, player) {
    },
    group: "rejinjiu2",
    global: "rejinjiu3"
  },
  rejinjiu3: {
    mod: {
      cardEnabled(card, player) {
        if (card.name == "jiu" && _status.currentPhase && _status.currentPhase != player && _status.currentPhase.hasSkill("rejinjiu")) {
          return false;
        }
      },
      cardSavable(card, player) {
        if (card.name == "jiu" && _status.currentPhase && _status.currentPhase != player && _status.currentPhase.hasSkill("rejinjiu")) {
          return false;
        }
      }
    }
  },
  rejinjiu2: {
    audio: "rejinjiu",
    forced: true,
    trigger: { player: "damageBegin3" },
    sourceSkill: "rejinjiu",
    filter(event, player) {
      return event.getParent(2).jiu == true;
    },
    async content(event, trigger, player) {
      trigger.num -= trigger.getParent(2).jiu_add;
    },
    ai: {
      filterDamage: true,
      skillTagFilter(player, tag, arg) {
        return arg && arg.jiu == true;
      }
    }
  },
  repojun: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    direct: true,
    filter(event, player) {
      return event.card.name == "sha" && event.target.hp > 0 && event.target.countCards("he") > 0;
    },
    preHidden: true,
    async content(event, trigger, player) {
      var next = player.choosePlayerCard(trigger.target, "he", [1, Math.min(trigger.target.hp, trigger.target.countCards("he"))], get.prompt("repojun", trigger.target), "allowChooseAll");
      next.set("ai", function(button) {
        if (!_status.event.goon) {
          return 0;
        }
        var val = get.value(button.link);
        if (button.link == _status.event.target.getEquip(2)) {
          return 2 * (val + 3);
        }
        return val;
      });
      next.set("goon", get.attitude(player, trigger.target) <= 0);
      next.set("forceAuto", true);
      next.setHiddenSkill(event.name);
      const result = await next.forResult();
      if (result.bool) {
        const target = trigger.target;
        player.logSkill("repojun", target);
        target.addSkill("repojun2");
        const next2 = target.addToExpansion("giveAuto", result.cards, target);
        next2.gaintag.add("repojun2");
        await next2;
      }
    },
    ai: {
      unequip_ai: true,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (get.attitude(player, arg.target) > 0) {
          return false;
        }
        if (tag == "directHit_ai") {
          return arg.target.hp >= Math.max(1, arg.target.countCards("h") - 1);
        }
        if (arg && arg.name == "sha" && arg.target.getEquip(2)) {
          return true;
        }
        return false;
      }
    },
    group: "repojun3"
  },
  repojun3: {
    audio: "repojun",
    trigger: { source: "damageBegin1" },
    sourceSkill: "repojun",
    filter(event, player) {
      var target = event.player;
      return event.card && event.card.name == "sha" && player.countCards("h") >= target.countCards("h") && player.countCards("e") >= target.countCards("e");
    },
    forced: true,
    locked: false,
    logTarget: "player",
    preHidden: true,
    check(event, player) {
      return get.attitude(player, event.player) < 0;
    },
    async content(event, trigger, player) {
      trigger.num++;
    }
  },
  repojun2: {
    trigger: { global: "phaseEnd" },
    forced: true,
    popup: false,
    charlotte: true,
    sourceSkill: "repojun",
    filter(event, player) {
      return player.getExpansions("repojun2").length > 0;
    },
    async content(event, trigger, player) {
      const cards2 = player.getExpansions("repojun2");
      if (cards2.length) {
        await player.gain(cards2, "draw");
      }
      game.log(player, "\u6536\u56DE\u4E86" + get.cnNumber(cards2.length) + "\u5F20\u201C\u7834\u519B\u201D\u724C");
      player.removeSkill("repojun2");
    },
    intro: {
      markcount: "expansion",
      mark(dialog, storage, player) {
        var cards2 = player.getExpansions("repojun2");
        if (player.isUnderControl(true)) {
          dialog.addAuto(cards2);
        } else {
          return "\u5171\u6709" + get.cnNumber(cards2.length) + "\u5F20\u724C";
        }
      }
    }
  },
  sishu: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => {
        const att = get.attitude(get.player(), target);
        if (target.countMark("sishu2") % 2 == 1) {
          return -att;
        }
        return att;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addSkill("sishu_reverse");
      target.addMark("sishu_reverse", 1, false);
    },
    subSkill: {
      reverse: {
        charlotte: true,
        onremove: true,
        marktext: "\u601D",
        intro: {
          name: "\u601D\u8700",
          content: "\u672C\u5C40\u6E38\u620F\u5185\u8BA1\u7B97\u3010\u4E50\u4E0D\u601D\u8700\u3011\u7684\u6548\u679C\u65F6\u53CD\u8F6C#\u6B21"
        },
        trigger: {
          player: "judgeBefore"
        },
        filter(event, player) {
          var _a;
          return ((_a = event.card) == null ? void 0 : _a.name) == "lebu";
        },
        firstDo: true,
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          trigger.judgeFromSishu = trigger.judge;
          trigger.judge = function(card) {
            const { player: player2, judgeFromSishu } = this;
            let result = judgeFromSishu(card);
            if (player2.countMark("sishu_reverse") % 2 == 1) {
              result *= -1;
            }
            return result;
          };
        }
      }
    }
  },
  sishu2: {
    charlotte: true,
    marktext: "\u601D",
    intro: {
      name: "\u601D\u8700",
      content: "\u672C\u5C40\u6E38\u620F\u5185\u8BA1\u7B97\u3010\u4E50\u4E0D\u601D\u8700\u3011\u7684\u6548\u679C\u65F6\u53CD\u8F6C#\u6B21"
    },
    mod: {
      judge(player, result) {
        if (_status.event.cardname == "lebu" && player.countMark("sishu2") % 2 == 1) {
          if (result.bool == false) {
            result.bool = true;
          } else {
            result.bool = false;
          }
        }
      }
    }
  },
  olruoyu: {
    skillAnimation: true,
    animationColor: "fire",
    audio: 2,
    juexingji: true,
    zhuSkill: true,
    keepSkill: true,
    derivation: ["rejijiang", "sishu"],
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      if (!player.hasZhuSkill("olruoyu")) {
        return false;
      }
      return player.isMinHp();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp();
      if (player.hp < 3) {
        await player.recover(3 - player.hp);
      }
      player.addSkills(["sishu", "rejijiang"]);
    }
  },
  olfangquan: {
    audio: 2,
    audioname2: { shen_caopi: "olfangquan_shen_caopi" },
    trigger: { player: "phaseUseBefore" },
    filter(event, player) {
      return player.countCards("h") > 0 && !player.hasSkill("olfangquan3");
    },
    direct: true,
    async content(event, trigger, player) {
      var fang = player.countMark("olfangquan2") == 0 && player.hp >= 2 && player.countCards("h") <= player.hp + 2;
      const result = await player.chooseBool(get.prompt2("olfangquan")).set("ai", function() {
        if (!_status.event.fang) {
          return false;
        }
        return game.hasPlayer(function(target) {
          if (target.hasJudge("lebu") || target == player) {
            return false;
          }
          if (get.attitude(player, target) > 4) {
            return get.threaten(target) / Math.sqrt(target.hp + 1) / Math.sqrt(target.countCards("h") + 1) > 0;
          }
          return false;
        });
      }).set("fang", fang).forResult();
      if (result.bool) {
        player.logSkill("olfangquan");
        trigger.cancel();
        player.addTempSkill("olfangquan2");
        player.addMark("olfangquan2", 1, false);
      }
    }
  },
  olfangquan2: {
    trigger: { player: "phaseDiscardBegin" },
    forced: true,
    popup: false,
    audio: false,
    onremove: true,
    sourceSkill: "olfangquan",
    async content(event, trigger, player) {
      event.count = player.countMark(event.name);
      player.removeMark(event.name, event.count, false);
      while (event.count > 0) {
        event.count--;
        const result = await player.chooseToDiscard("\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408\uFF1F").set("logSkill", "olfangquan").set("ai", (card) => {
          return 20 - get.value(card);
        }).forResult();
        if (result.bool) {
          const result2 = await player.chooseTarget(true, "\u8BF7\u9009\u62E9\u8FDB\u884C\u989D\u5916\u56DE\u5408\u7684\u76EE\u6807\u89D2\u8272", lib.filter.notMe).set("ai", (target2) => {
            if (target2.hasJudge("lebu")) {
              return -1;
            }
            if (get.attitude(player, target2) > 4) {
              return get.threaten(target2) / Math.sqrt(target2.hp + 1) / Math.sqrt(target2.countCards("h") + 1);
            }
            return -1;
          }).forResult();
          if (result2.bool) {
            var target = result2.targets[0];
            player.line(target, "fire");
            target.markSkillCharacter("olfangquan", player, "\u653E\u6743", "\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408");
            target.insertPhase();
            target.addSkill("olfangquan3");
          }
        } else {
          break;
        }
      }
    }
  },
  olfangquan3: {
    trigger: { player: ["phaseAfter", "phaseCancelled"] },
    forced: true,
    popup: false,
    audio: false,
    sourceSkill: "olfangquan",
    async content(event, trigger, player) {
      player.unmarkSkill("olfangquan");
      player.removeSkill("olfangquan3");
    }
  },
  olluanji: {
    inherit: "luanji",
    audioname2: { shen_caopi: "olluanji_shen_caopi" },
    audio: 2,
    line: false,
    group: "olluanji_remove",
    check(card) {
      return 7 - get.value(card);
    }
  },
  olluanji_remove: {
    trigger: { player: "useCard2" },
    direct: true,
    sourceSkill: "olluanji",
    filter(event, player) {
      return event.card.name == "wanjian" && event.targets.length > 0;
    },
    line: false,
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt("olluanji"), "\u4E3A" + get.translation(trigger.card) + "\u51CF\u5C11\u4E00\u4E2A\u76EE\u6807", function(card, player2, target) {
        return _status.event.targets.includes(target);
      }).set("targets", trigger.targets).set("ai", function(target) {
        var player2 = _status.event.player;
        return -get.effect(target, _status.event.getTrigger().card, player2, player2);
      }).forResult();
      if (result.bool) {
        player.logSkill("olluanji", result.targets);
        trigger.targets.remove(result.targets[0]);
      }
    }
  },
  olxueyi: {
    audio: 2,
    trigger: { global: "phaseBefore", player: "enterGame" },
    forced: true,
    zhuSkill: true,
    filter(event, player) {
      return (event.name != "phase" || game.phaseNumber == 0) && player.hasZhuSkill("olxueyi");
    },
    async content(event, trigger, player) {
      const num = game.countPlayer((current) => current.group == "qun");
      if (num) {
        player.addMark("olxueyi", num * 2);
      }
    },
    marktext: "\u88D4",
    intro: {
      name2: "\u88D4",
      content: "mark"
    },
    mod: {
      maxHandcard(player, num) {
        if (player.hasZhuSkill("olxueyi")) {
          return num + player.countMark("olxueyi");
        }
      }
    },
    group: "olxueyi_draw",
    subSkill: {
      draw: {
        audio: "olxueyi",
        trigger: { player: "phaseUseBegin" },
        prompt2: "\u5F03\u7F6E\u4E00\u679A\u300C\u88D4\u300D\u6807\u8BB0\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C",
        check(event, player) {
          return player.getUseValue("wanjian") > 0 || !player.needsToDiscard();
        },
        filter(event, player) {
          return player.hasZhuSkill("olxueyi") && player.hasMark("olxueyi");
        },
        async content(event, trigger, player) {
          player.removeMark("olxueyi", 1);
          await player.draw();
        }
      }
    }
  },
  olhunzi: {
    audio: 2,
    audioname: ["re_sunyi"],
    inherit: "hunzi",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      await player.addSkills(["reyingzi", "gzyinghun"]);
      player.addTempSkill("olhunzi_effect");
    },
    subSkill: {
      effect: {
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        popup: false,
        charlotte: true,
        async content(event, trigger, player) {
          await player.chooseDrawRecover(2, true);
        }
      }
    }
  },
  olzhiba: {
    audio: 2,
    zhuSkill: true,
    global: "olzhiba2"
  },
  olzhiba2: {
    ai: {
      order: 1,
      result: {
        target(player, target) {
          if (player.hasZhuSkill("olzhiba") && !player.hasSkill("olzhiba3") && target.group == "wu") {
            if (player.countCards("h", function(card) {
              var val = get.value(card);
              if (val < 0) {
                return true;
              }
              if (val <= 5) {
                return get.number(card) >= 12;
              }
              if (val <= 6) {
                return get.number(card) >= 13;
              }
              return false;
            }) > 0) {
              return -1;
            }
            return 0;
          } else {
            if (player.countCards("h", "du") && get.attitude(player, target) < 0) {
              return -1;
            }
            if (player.countCards("h") <= player.hp) {
              return 0;
            }
            var maxnum = 0;
            var cards2 = target.getCards("h");
            for (var i = 0; i < cards2.length; i++) {
              if (get.number(cards2[i]) > maxnum) {
                maxnum = get.number(cards2[i]);
              }
            }
            if (maxnum > 10) {
              maxnum = 10;
            }
            if (maxnum < 5 && cards2.length > 1) {
              maxnum = 5;
            }
            var cards3 = player.getCards("h");
            for (var i = 0; i < cards3.length; i++) {
              if (get.number(cards3[i]) < maxnum) {
                return 1;
              }
            }
            return 0;
          }
        }
      }
    },
    enable: "phaseUse",
    //usable:1,
    prompt: "\u8BF7\u9009\u62E9\u3016\u5236\u9738\u3017\u7684\u76EE\u6807",
    filter(event, player) {
      if (player.hasZhuSkill("olzhiba") && !player.hasSkill("olzhiba3") && game.hasPlayer(function(current) {
        return current != player && current.group == "wu" && player.canCompare(current);
      })) {
        return true;
      }
      return player.group == "wu" && game.hasPlayer(function(current) {
        return current != player && current.hasZhuSkill("olzhiba", player) && !current.hasSkill("olzhiba3") && player.canCompare(current);
      });
    },
    filterTarget(card, player, target) {
      if (player.hasZhuSkill("olzhiba") && !player.hasSkill("olzhiba3") && target.group == "wu" && player.canCompare(target)) {
        return true;
      }
      return player.group == "wu" && target.hasZhuSkill("olzhiba", player) && !target.hasSkill("olzhiba3") && player.canCompare(target);
    },
    prepare(cards2, player, targets) {
      if (player.hasZhuSkill("olzhiba")) {
        player.logSkill("olzhiba");
      }
      if (targets[0].hasZhuSkill("olzhiba", player)) {
        targets[0].logSkill("olzhiba");
      }
    },
    direct: true,
    clearTime: true,
    async contentBefore(event, trigger, player) {
      const { targets } = event;
      const list = [];
      if (player.hasZhuSkill("olzhiba") && targets[0].group === "wu" && !player.hasSkill("olzhiba3")) {
        list.push(player);
      }
      if (player.group === "wu" && targets[0].hasZhuSkill("olzhiba") && !targets[0].hasSkill("olzhiba3")) {
        list.push(targets[0]);
      }
      let chooseRes;
      if (list.length === 1) {
        event.target = list[0];
      } else {
        chooseRes = await player.chooseTarget(true, "\u8BF7\u9009\u62E9\u83B7\u5F97\u6240\u6709\u62FC\u70B9\u724C\u7684\u89D2\u8272", (card, pl, target2) => _status.event.list.includes(target2)).set("list", list).forResult();
        if (!(chooseRes == null ? void 0 : chooseRes.bool)) {
          return;
        }
        event.target = chooseRes.targets[0];
      }
      const target = event.target;
      target.addTempSkill("olzhiba3", "phaseUseEnd");
      let acceptRes;
      if (target === targets[0]) {
        acceptRes = await target.chooseBool("\u662F\u5426\u63A5\u53D7\u6765\u81EA" + get.translation(player) + "\u7684\u62FC\u70B9\u8BF7\u6C42\uFF1F").set(
          "choice",
          get.attitude(target, player) > 0 || target.countCards("h", (card) => {
            const val = get.value(card);
            if (val < 0) return true;
            if (val <= 5) return get.number(card) >= 12;
            if (val <= 6) return get.number(card) >= 13;
            return false;
          }) > 0
        ).set("ai", () => _status.event.choice).forResult();
      } else {
        acceptRes = { bool: true };
      }
      if (acceptRes.bool) {
        event.getParent().zhiba_target = target;
      } else {
        game.log(target, "\u62D2\u7EDD\u4E86", player, "\u7684\u62FC\u70B9\u8BF7\u6C42");
        target.chat("\u62D2\u7EDD");
      }
    },
    async content(event, trigger, player) {
      const { target } = event;
      const parent = event.getParent();
      const source = parent == null ? void 0 : parent.zhiba_target;
      event.source = source;
      if (!source) {
        return;
      }
      const comp = player.chooseToCompare(target).set("small", target == source && get.attitude(player, target) > 0);
      comp.clear = false;
      const cmpResult = await comp.forResult();
      if (player === source && (cmpResult.bool || cmpResult.tie) || target === source && !cmpResult.bool) {
        event.cards = [cmpResult.player, cmpResult.target].filterInD("d");
        if (!event.cards.length) return;
        const ctrl = await source.chooseControl("ok", "cancel2").set("dialog", ["\u662F\u5426\u83B7\u5F97\u62FC\u70B9\u724C\uFF1F", event.cards]).set("ai", () => get.value(event.cards, source, "raw") > 0).forResult();
        if (ctrl.control !== "cancel2") {
          await source.gain(event.cards, "gain2", "log");
        } else {
          ui.clear();
        }
      } else {
        return;
      }
    }
  },
  olzhiba3: {},
  rehuashen: {
    unique: true,
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: ["enterGame", "phaseBegin", "phaseEnd"]
    },
    filter(event, player, name) {
      var _a, _b;
      if (event.name != "phase") {
        return true;
      }
      if (name == "phaseBefore") {
        return game.phaseNumber == 0;
      }
      return ((_b = (_a = player.storage.rehuashen) == null ? void 0 : _a.character) == null ? void 0 : _b.length) > 0;
    },
    async cost(event, trigger, player) {
      if (trigger.name !== "phase" || event.triggername === "phaseBefore") {
        event.result = { bool: true, cost_data: ["\u66FF\u6362\u5F53\u524D\u5316\u8EAB"] };
        return;
      }
      const prompt = "###" + get.prompt(event.skill) + '###<div class="text center">\u66FF\u6362\u5F53\u524D\u5316\u8EAB\u724C\u6216\u5236\u8861\u81F3\u591A\u4E24\u5F20\u5176\u4ED6\u5316\u8EAB\u724C</div>';
      const result = await player.chooseControl("\u66FF\u6362\u5F53\u524D\u5316\u8EAB", "\u5236\u8861\u5176\u4ED6\u5316\u8EAB", "cancel2").set("ai", () => {
        const { player: player2, cond } = get.event();
        let skills2 = player2.storage.rehuashen.character.map((i) => get.character(i).skills).flat();
        skills2.randomSort();
        skills2.sort((a, b) => get.skillRank(b, cond) - get.skillRank(a, cond));
        if (skills2[0] === player2.storage.rehuashen.current2 || get.skillRank(skills2[0], cond) < 1) {
          return "\u5236\u8861\u5176\u4ED6\u5316\u8EAB";
        }
        return "\u66FF\u6362\u5F53\u524D\u5316\u8EAB";
      }).set("cond", event.triggername).set("prompt", prompt).forResult();
      const control = result.control;
      event.result = { bool: typeof control === "string" && control !== "cancel2", cost_data: control };
    },
    async content(event, trigger, player) {
      var _a;
      let choice = event.cost_data;
      if (Array.isArray(choice)) {
        lib.skill.rehuashen.addHuashens(player, 3);
        [choice] = choice;
      }
      _status.noclearcountdown = true;
      const id = lib.status.videoId++, prompt = choice === "\u66FF\u6362\u5F53\u524D\u5316\u8EAB" ? "\u5316\u8EAB\uFF1A\u8BF7\u9009\u62E9\u4F60\u8981\u66F4\u6362\u7684\u6B66\u5C06\u724C" : "\u5316\u8EAB\uFF1A\u9009\u62E9\u5236\u8861\u81F3\u591A\u4E24\u5F20\u6B66\u5C06\u724C";
      const cards2 = player.storage.rehuashen.character;
      if (player.isOnline2()) {
        player.send(
          (cards3, prompt2, id2) => {
            const dialog2 = ui.create.dialog(prompt2, [cards3, lib.skill.rehuashen.$createButton]);
            dialog2.videoId = id2;
          },
          cards2,
          prompt,
          id
        );
      }
      const dialog = ui.create.dialog(prompt, [cards2, lib.skill.rehuashen.$createButton]);
      dialog.videoId = id;
      if (!event.isMine()) {
        dialog.style.display = "none";
      }
      if (choice === "\u66FF\u6362\u5F53\u524D\u5316\u8EAB") {
        const buttons = dialog.content.querySelector(".buttons");
        const array = dialog.buttons.filter((item) => !item.classList.contains("nodisplay") && item.style.display !== "none");
        const choosed = player.storage.rehuashen.choosed;
        const groups = array.map((i) => get.character(i.link).group).unique().sort((a, b) => {
          const getNum = (g) => lib.group.includes(g) ? lib.group.indexOf(g) : lib.group.length;
          return getNum(a) - getNum(b);
        });
        if (choosed.length > 0 || groups.length > 1) {
          dialog.style.bottom = (parseInt(dialog.style.top || "0", 10) + get.is.phoneLayout() ? 230 : 220) + "px";
          dialog.addPagination({
            data: array,
            totalPageCount: groups.length + Math.sign(choosed.length),
            container: dialog.content,
            insertAfter: buttons,
            onPageChange(state) {
              const { pageNumber, data, pageElement } = state;
              const { groups: groups2, choosed: choosed2 } = pageElement;
              data.forEach((item) => {
                item.classList[(() => {
                  const name = item.link, goon = choosed2.length > 0;
                  if (goon && pageNumber === 1) {
                    return choosed2.includes(name);
                  }
                  const group = get.character(name).group;
                  return groups2.indexOf(group) + (1 + goon) === pageNumber;
                })() ? "remove" : "add"]("nodisplay");
              });
              ui.update();
            },
            pageLimitForCN: ["\u2190", "\u2192"],
            pageNumberForCN: (choosed.length > 0 ? ["\u5E38\u7528"] : []).concat(
              groups.map((i) => {
                const isChineseChar = (char) => {
                  const regex = /[\u4e00-\u9fff\u3400-\u4dbf\ud840-\ud86f\udc00-\udfff\ud870-\ud87f\udc00-\udfff\ud880-\ud88f\udc00-\udfff\ud890-\ud8af\udc00-\udfff\ud8b0-\ud8bf\udc00-\udfff\ud8c0-\ud8df\udc00-\udfff\ud8e0-\ud8ff\udc00-\udfff\ud900-\ud91f\udc00-\udfff\ud920-\ud93f\udc00-\udfff\ud940-\ud97f\udc00-\udfff\ud980-\ud9bf\udc00-\udfff\ud9c0-\ud9ff\udc00-\udfff]/u;
                  return regex.test(char);
                };
                const str = get.plainText(lib.translate[i + "2"] || lib.translate[i] || "\u65E0");
                return isChineseChar(str.slice(0, 1)) ? str.slice(0, 1) : str;
              })
            ),
            changePageEvent: "click",
            pageElement: {
              groups,
              choosed
            }
          });
        }
      }
      const finish = () => {
        if (player.isOnline2()) {
          player.send("closeDialog", id);
        }
        dialog.close();
        delete _status.noclearcountdown;
        if (!_status.noclearcountdown) {
          game.stopCountChoose();
        }
      };
      while (true) {
        const next = player.chooseButton(true).set("dialog", id);
        if (choice === "\u5236\u8861\u5176\u4ED6\u5316\u8EAB") {
          next.set("selectButton", [1, 2]);
          next.set("filterButton", (button) => button.link !== get.event().current);
          next.set("current", player.storage.rehuashen.current);
        } else {
          next.set("ai", (button) => {
            const { player: player2, cond } = get.event();
            let skills2 = player2.storage.rehuashen.character.map((i) => get.character(i).skills).flat();
            skills2.randomSort();
            skills2.sort((a, b) => get.skillRank(b, cond) - get.skillRank(a, cond));
            return player2.storage.rehuashen.map[button.link].includes(skills2[0]) ? 2.5 : 1 + Math.random();
          });
          next.set("cond", event.triggername);
        }
        const result = await next.forResult();
        if (choice === "\u5236\u8861\u5176\u4ED6\u5316\u8EAB") {
          finish();
          lib.skill.rehuashen.removeHuashen(player, result.links);
          lib.skill.rehuashen.addHuashens(player, result.links.length);
          return;
        } else {
          const card = result.links[0];
          const func = function(card2, id2) {
            var _a2;
            const dialog2 = get.idDialog(id2);
            if (dialog2) {
              const paginationInstance = (_a2 = dialog2.paginationMap) == null ? void 0 : _a2.get(dialog2.content.querySelector(".buttons"));
              if (paginationInstance == null ? void 0 : paginationInstance.state) {
                paginationInstance.state.pageRefuseChanged = true;
              }
              for (let i = 0; i < dialog2.buttons.length; i++) {
                if (dialog2.buttons[i].link == card2) {
                  dialog2.buttons[i].classList.add("selectedx");
                } else {
                  dialog2.buttons[i].classList.add("unselectable");
                }
              }
            }
          };
          if (player.isOnline2()) {
            player.send(func, card, id);
          } else if (event.isMine()) {
            func(card, id);
          }
          const result2 = await player.chooseControl(player.storage.rehuashen.map[card], "\u8FD4\u56DE").set("ai", () => {
            const { player: player2, cond, controls } = get.event();
            let skills2 = controls.slice();
            skills2.randomSort();
            skills2.sort((a, b) => get.skillRank(b, cond) - get.skillRank(a, cond));
            return skills2[0];
          }).set("cond", event.triggername).forResult();
          const control = result2.control;
          if (control === "\u8FD4\u56DE") {
            const func2 = function(card2, id2) {
              var _a2;
              const dialog2 = get.idDialog(id2);
              if (dialog2) {
                const paginationInstance = (_a2 = dialog2.paginationMap) == null ? void 0 : _a2.get(dialog2.content.querySelector(".buttons"));
                if (paginationInstance == null ? void 0 : paginationInstance.state) {
                  paginationInstance.state.pageRefuseChanged = false;
                }
                for (let i = 0; i < dialog2.buttons.length; i++) {
                  dialog2.buttons[i].classList.remove("selectedx");
                  dialog2.buttons[i].classList.remove("unselectable");
                }
              }
            };
            if (player.isOnline2()) {
              player.send(func2, card, id);
            } else if (event.isMine()) {
              func2(card, id);
            }
          } else {
            finish();
            player.storage.rehuashen.choosed.add(card);
            if (player.storage.rehuashen.current != card) {
              const old = player.storage.rehuashen.current;
              player.storage.rehuashen.current = card;
              game.broadcastAll(
                (player2, character, old2) => {
                  player2.tempname.remove(old2);
                  player2.tempname.add(character);
                  player2.sex = lib.character[character][0];
                },
                player,
                card,
                old
              );
              game.log(player, "\u5C06\u6027\u522B\u53D8\u4E3A\u4E86", "#y" + get.translation(get.character(card).sex) + "\u6027");
              player.changeGroup(get.character(card).group);
            }
            player.storage.rehuashen.current2 = control;
            if (!((_a = player.additionalSkills.rehuashen) == null ? void 0 : _a.includes(control))) {
              player.flashAvatar("rehuashen", card);
              player.syncStorage("rehuashen");
              player.updateMarks("rehuashen");
              await player.addAdditionalSkills("rehuashen", control);
            }
            return;
          }
        }
      }
    },
    init(player, skill) {
      if (!player.storage[skill]) {
        player.storage[skill] = {
          character: [],
          choosed: [],
          map: {}
        };
      }
    },
    banned: ["lisu", "sp_xiahoudun", "xushao", "jsrg_xushao", "zhoutai", "old_zhoutai", "shixie", "xin_zhoutai", "dc_shixie", "old_shixie"],
    bannedType: ["Charlotte", "\u4E3B\u516C\u6280", "\u89C9\u9192\u6280", "\u9650\u5B9A\u6280", "\u9690\u533F\u6280", "\u4F7F\u547D\u6280"],
    addHuashen(player) {
      if (!player.storage.rehuashen) {
        return;
      }
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      _status.characterlist.randomSort();
      for (let i = 0; i < _status.characterlist.length; i++) {
        let name = _status.characterlist[i];
        if (name.indexOf("zuoci") != -1 || name.indexOf("key_") == 0 || name.indexOf("sp_key_") == 0 || get.is.double(name) || lib.skill.rehuashen.banned.includes(name) || player.storage.rehuashen.character.includes(name)) {
          continue;
        }
        let skills2 = lib.character[name][3].filter((skill) => {
          const categories = get.skillCategoriesOf(skill, player);
          return !categories.some((type) => lib.skill.rehuashen.bannedType.includes(type));
        });
        if (skills2.length) {
          player.storage.rehuashen.character.push(name);
          player.storage.rehuashen.map[name] = skills2;
          _status.characterlist.remove(name);
          return name;
        }
      }
    },
    addHuashens(player, num) {
      var list = [];
      for (var i = 0; i < num; i++) {
        var name = lib.skill.rehuashen.addHuashen(player);
        if (name) {
          list.push(name);
        }
      }
      if (list.length) {
        player.syncStorage("rehuashen");
        player.updateMarks("rehuashen");
        game.log(player, "\u83B7\u5F97\u4E86", get.cnNumber(list.length) + "\u5F20", "#g\u5316\u8EAB");
        lib.skill.rehuashen.drawCharacter(player, list);
      }
    },
    removeHuashen(player, links) {
      player.storage.rehuashen.character.removeArray(links);
      _status.characterlist.addArray(links);
      game.log(player, "\u79FB\u53BB\u4E86", get.cnNumber(links.length) + "\u5F20", "#g\u5316\u8EAB");
    },
    drawCharacter(player, list) {
      game.broadcastAll(
        function(player2, list2) {
          if (player2.isUnderControl(true)) {
            var cards2 = [];
            for (var i = 0; i < list2.length; i++) {
              var cardname = "huashen_card_" + list2[i];
              lib.card[cardname] = {
                fullimage: true,
                image: "character:" + list2[i]
              };
              lib.translate[cardname] = get.rawName2(list2[i]);
              cards2.push(game.createCard(cardname, "", ""));
            }
            player2.$draw(cards2, "nobroadcast");
          }
        },
        player,
        list
      );
    },
    $createButton(item, type, position, noclick, node) {
      node = ui.create.buttonPresets.character(item, "character", position, noclick);
      const info = lib.character[item];
      const skills2 = info[3].filter(function(skill) {
        const categories = get.skillCategoriesOf(skill, get.player());
        return !categories.some((type2) => lib.skill.rehuashen.bannedType.includes(type2));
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
          capt += `&nbsp;&nbsp;${get.translation(characterInfo.sex)}`;
          let charactergroup;
          const charactergroups = get.is.double(character, true);
          if (charactergroups) {
            charactergroup = charactergroups.map((i) => get.translation(i)).join("/");
          } else {
            charactergroup = get.translation(characterInfo.group);
          }
          capt += `&nbsp;&nbsp;${charactergroup}`;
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
    // createAudio:(character,skillx,name)=>{
    // 	var skills=game.expandSkills([skillx]);
    // 	skills=skills.filter(skill=>get.info(skill));
    // 	if(!skills.length) return;
    // 	var skillss=skills.filter(skill=>get.info(skill).derivation);
    // 	if(skillss.length){
    // 		skillss.forEach(skill=>{
    // 			var derivationSkill=get.info(skill).derivation;
    // 			skills[Array.isArray(derivationSkill)?'addArray':'add'](derivationSkill);
    // 		});
    // 	}
    // 	skills.forEach(skill=>{
    // 		var info=lib.skill[skill];
    // 		if(info){
    // 			if(!info.audioname2) info.audioname2={};
    // 			if(info.audioname&&info.audioname.includes(character)){
    // 				if(info.audio){
    // 					if(typeof info.audio=='string') skill=info.audio;
    // 					if(Array.isArray(info.audio)) skill=info.audio[0];
    // 				}
    // 				if(!lib.skill[skill+'_'+character]) lib.skill[skill+'_'+character]={audio:2};
    // 				info.audioname2[name]=(skill+'_'+character);
    // 			}
    // 			else if(info.audioname2[character]){
    // 				info.audioname2[name]=info.audioname2[character];
    // 			}
    // 			else{
    // 				if(info.audio){
    // 					if(typeof info.audio=='string') skill=info.audio;
    // 					if(Array.isArray(info.audio)) skill=info.audio[0];
    // 				}
    // 				info.audioname2[name]=skill;
    // 			}
    // 		}
    // 	});
    // },
    mark: true,
    intro: {
      onunmark(storage, player) {
        _status.characterlist.addArray(storage.character);
        storage.character = [];
        const name = player.name ? player.name : player.name1;
        if (name) {
          const sex = get.character(name).sex;
          const group = get.character(name).group;
          if (player.sex !== sex) {
            game.broadcastAll(
              (player2, sex2) => {
                player2.sex = sex2;
              },
              player,
              sex
            );
            game.log(player, "\u5C06\u6027\u522B\u53D8\u4E3A\u4E86", "#y" + get.translation(sex) + "\u6027");
          }
          if (player.group !== group) {
            game.broadcastAll(
              (player2, group2) => {
                player2.group = group2;
                player2.node.name.dataset.nature = get.groupnature(group2);
              },
              player,
              group
            );
            game.log(player, "\u5C06\u52BF\u529B\u53D8\u4E3A\u4E86", "#y" + get.translation(group + 2));
          }
        }
      },
      mark(dialog, storage, player) {
        if (storage && storage.current) {
          dialog.addSmall([[storage.current], (item, type, position, noclick, node) => lib.skill.rehuashen.$createButton(item, type, position, noclick, node)]);
        }
        if (storage && storage.current2) {
          dialog.add('<div><div class="skill">\u3010' + get.translation(lib.translate[storage.current2 + "_ab"] || get.translation(storage.current2).slice(0, 2)) + "\u3011</div><div>" + get.skillInfoTranslation(storage.current2, player, false) + "</div></div>");
        }
        if (storage && storage.character.length) {
          if (player.isUnderControl(true)) {
            dialog.addSmall([storage.character, (item, type, position, noclick, node) => lib.skill.rehuashen.$createButton(item, type, position, noclick, node)]);
          } else {
            dialog.addText("\u5171\u6709" + get.cnNumber(storage.character.length) + "\u5F20\u201C\u5316\u8EAB\u201D");
          }
        } else {
          return "\u6CA1\u6709\u5316\u8EAB";
        }
      },
      content(storage, player) {
        return "\u5171\u6709" + get.cnNumber(storage.character.length) + "\u5F20\u201C\u5316\u8EAB\u201D";
      },
      markcount(storage, player) {
        if (storage && storage.character) {
          return storage.character.length;
        }
        return 0;
      }
    }
  },
  rexinsheng: {
    inherit: "xinsheng",
    async content(event, trigger, player) {
      lib.skill.rehuashen.addHuashens(player, 1);
    },
    ai: { combo: "rehuashen" }
  },
  reguhuo: {
    audio: 2,
    derivation: "rechanyuan",
    enable: ["chooseToUse", "chooseToRespond"],
    hiddenCard(player, name) {
      return lib.inpile.includes(name) && player.countCards("h") > 0 && !player.hasSkill("reguhuo_used");
    },
    filter(event, player) {
      if (!player.countCards("hs") || player.hasSkill("reguhuo_used")) {
        return false;
      }
      for (var i of lib.inpile) {
        var type = get.type(i);
        if ((type == "basic" || type == "trick") && event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) {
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
      dialog() {
        var list = [];
        for (var i of lib.inpile) {
          var type = get.type(i);
          if (type == "basic" || type == "trick") {
            list.push([type, "", i]);
          }
          if (i == "sha") {
            for (var j of lib.inpile_nature) {
              list.push(["\u57FA\u672C", "", "sha", j]);
            }
          }
        }
        return ui.create.dialog("\u86CA\u60D1", [list, "vcard"]);
      },
      filter(button, player) {
        var evt = _status.event.getParent();
        return evt.filterCard(get.autoViewAs({ name: button.link[2], nature: button.link[3] }, "unsure"), player, evt);
      },
      check(button) {
        var player = _status.event.player;
        var rand = _status.event.getParent().getRand("reguhuo");
        var hasEnemy = game.hasPlayer(function(current) {
          return current != player && !current.hasSkill("rechanyuan") && (get.realAttitude || get.attitude)(current, player) < 0;
        });
        var card = { name: button.link[2], nature: button.link[3] };
        var val = _status.event.getParent().type == "phase" ? player.getUseValue(card) : 1;
        if (val <= 0) {
          return 0;
        }
        if (hasEnemy && rand > 0.3) {
          if (!player.countCards("h", function(cardx) {
            if (card.name == cardx.name) {
              if (card.name != "sha") {
                return true;
              }
              return get.is.sameNature(card, cardx);
            }
            return false;
          })) {
            return 0;
          }
          return 3 * val;
        }
        return val;
      },
      backup(links, player) {
        return {
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            suit: "none",
            number: null
          },
          filterCard(card, player2, target) {
            var result = true;
            var suit = card.suit, number = card.number;
            card.suit = "none";
            card.number = null;
            var mod = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
            if (mod != "unchanged") {
              result = mod;
            }
            card.suit = suit;
            card.number = number;
            return result;
          },
          position: "hs",
          ignoreMod: true,
          ai1(card) {
            var player2 = _status.event.player;
            var hasEnemy = game.hasPlayer(function(current) {
              return current != player2 && !current.hasSkill("rechanyuan") && (get.realAttitude || get.attitude)(current, player2) < 0;
            });
            var rand = _status.event.getRand("reguhuo");
            var cardx = lib.skill.reguhuo_backup.viewAs;
            if (hasEnemy && rand > 0.3) {
              if (card.name == cardx.name && (card.name != "sha" || get.is.sameNature(card, cardx))) {
                return 10;
              }
              return 0;
            }
            return 6 - get.value(card);
          },
          async precontent(event, trigger, player2) {
            const { result } = event;
            player2.logSkill("reguhuo");
            player2.addTempSkill("reguhuo_guess");
            const card = result.cards[0];
            result.card.suit = get.suit(card);
            result.card.number = get.number(card);
          }
        };
      },
      prompt(links) {
        return "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    ai: {
      fireAttack: true,
      respondShan: true,
      respondSha: true,
      skillTagFilter(player) {
        if (!player.countCards("hs") || player.hasSkill("reguhuo_used")) {
          return false;
        }
      },
      order: 10,
      result: {
        player: 1
      },
      threaten: 1.3
    },
    subSkill: {
      backup: {},
      used: { charlotte: true },
      guess: {
        trigger: {
          player: ["useCardBefore", "respondBefore"]
        },
        forced: true,
        silent: true,
        popup: false,
        charlotte: true,
        firstDo: true,
        sourceSkill: "reguhuo",
        filter(event, player) {
          return event.skill && event.skill.indexOf("reguhuo_") == 0;
        },
        async content(event, trigger, player) {
          player.addTempSkill("reguhuo_used");
          event.fake = false;
          const card = trigger.cards[0];
          if (card.name != trigger.card.name || card.name == "sha" && !get.is.sameNature(trigger.card, card)) {
            event.fake = true;
          }
          player.line(trigger.targets, get.nature(trigger.card));
          event.cardTranslate = get.translation(trigger.card.name);
          trigger.card.number = get.number(card);
          trigger.card.suit = get.suit(card);
          trigger.skill = "reguhuo_backup";
          if (trigger.card.name == "sha" && get.natureList(trigger.card).length) {
            event.cardTranslate = get.translation(trigger.card.nature) + event.cardTranslate;
          }
          player.popup(event.cardTranslate, trigger.name == "useCard" ? "metal" : "wood");
          event.prompt = "\u662F\u5426\u8D28\u7591" + get.translation(player) + "\u58F0\u660E\u7684" + event.cardTranslate + "\uFF1F";
          game.log(player, "\u58F0\u660E\u4E86", "#y" + event.cardTranslate);
          event.targets = game.filterPlayer(function(current) {
            return current != player && !current.hasSkill("rechanyuan");
          }).sortBySeat();
          event.targets2 = event.targets.slice(0);
          player.lose(card, ui.ordering).relatedEvent = trigger;
          if (!event.targets.length) {
            event.betrays = [];
            for (const i of event.targets2) {
              i.popup("\u4E0D\u8D28\u7591", "wood");
              game.log(i, "#g\u4E0D\u8D28\u7591");
            }
            game.delay();
            player.showCards(trigger.cards);
            return;
          }
          event.betrays = [];
          let list = event.targets.map(function(target) {
            return [target, [event.prompt, [["reguhuo_ally", "reguhuo_betray"], "vcard"]], true];
          });
          const result = await player.chooseButtonOL(list).set("switchToAuto", function() {
            _status.event.result = "ai";
          }).set("processAI", function() {
            let choice = Math.random() > 0.5 ? "reguhuo_ally" : "reguhuo_betray";
            const playerx = _status.event.player;
            const evt = _status.event.getParent("reguhuo_guess");
            if (playerx.hp <= 1 || evt && (get.realAttitude || get.attitude)(playerx, evt.player) >= 0) {
              choice = "reguhuo_ally";
            }
            return {
              bool: true,
              links: [["", "", choice]]
            };
          }).forResult();
          for (const i in result) {
            if (result[i].links[0][2] == "reguhuo_betray") {
              const current = (_status.connectMode ? lib.playerOL : game.playerMap)[i];
              event.betrays.push(current);
              current.addExpose(0.2);
            }
          }
          for (const i of event.targets2) {
            const b = event.betrays.includes(i);
            i.popup(b ? "\u8D28\u7591" : "\u4E0D\u8D28\u7591", b ? "fire" : "wood");
            game.log(i, b ? "#y\u8D28\u7591" : "#g\u4E0D\u8D28\u7591");
          }
          game.delay();
          player.showCards(trigger.cards);
          if (event.betrays.length) {
            event.betrays.sortBySeat();
            if (event.fake) {
              game.asyncDraw(event.betrays);
              trigger.cancel();
              trigger.getParent().goto(0);
              game.log(player, "\u58F0\u660E\u7684", "#y" + event.cardTranslate, "\u4F5C\u5E9F\u4E86");
            } else {
              const next = game.createEvent("reguhuo_final", false);
              event.next.remove(next);
              trigger.after.push(next);
              next.targets = event.betrays;
              next.setContent(lib.skill.reguhuo_guess.contentx);
            }
          }
          game.delayx();
        },
        async contentx(event, trigger, player) {
          const targets = (event.targets || []).slice(0);
          let result;
          while (targets.length) {
            const target = targets.shift();
            event.target = target;
            result = await target.chooseToDiscard("\u5F03\u7F6E\u4E00\u5F20\u724C\u6216\u5931\u53BB1\u70B9\u4F53\u529B").set("ai", (card) => 9 - get.value(card)).forResult();
            if (!result.bool) {
              await target.loseHp();
            }
            await target.addSkills("rechanyuan");
          }
        }
      }
    }
  },
  rechanyuan: {
    init(player, skill) {
      if (player.hp <= 1) {
        player.logSkill(skill);
      }
      player.addSkillBlocker(skill);
    },
    onremove(player, skill) {
      player.removeSkillBlocker(skill);
    },
    skillBlocker(skill, player) {
      return skill != "chanyuan" && skill != "rechanyuan" && !lib.skill[skill].charlotte && !lib.skill[skill].persevereSkill && player.hp <= 1;
    },
    mark: true,
    intro: {
      content(storage, player, skill) {
        var str = "<li>\u9501\u5B9A\u6280\uFF0C\u4F60\u4E0D\u80FD\u4E8E\u3016\u86CA\u60D1\u3017\u7684\u7ED3\u7B97\u6D41\u7A0B\u4E2D\u8FDB\u884C\u8D28\u7591\u3002\u5F53\u4F60\u7684\u4F53\u529B\u503C\u4E0D\u5927\u4E8E1\u65F6\uFF0C\u4F60\u7684\u5176\u4ED6\u6280\u80FD\u5931\u6548\u3002";
        var list = player.getSkills(null, false, false).filter(function(i) {
          return lib.skill.rechanyuan.skillBlocker(i, player);
        });
        if (list.length) {
          str += "<br><li>\u5931\u6548\u6280\u80FD\uFF1A" + get.translation(list);
        }
        return str;
      }
    },
    audio: 2,
    trigger: { player: "changeHp" },
    filter(event, player) {
      if (event.changedHp == 0) {
        return false;
      }
      return get.sgn(player.hp - 1.5) != get.sgn(player.hp - 1.5 - event.changedHp);
    },
    forced: true,
    async content(event, trigger, player) {
    }
  },
  botu: {
    audio: 2,
    trigger: { player: "phaseAfter" },
    frequent: true,
    filter(event, player) {
      var history = player.getHistory("useCard", function(evt) {
        return evt.isPhaseUsing();
      });
      var suits = [];
      for (var i = 0; i < history.length; i++) {
        var suit = get.suit(history[i].card);
        if (suit) {
          suits.add(suit);
        }
      }
      return suits.length == 4;
    },
    async content(event, trigger, player) {
      player.insertPhase();
    }
  },
  xinleiji: {
    group: "xinleiji_misa",
    audio: 2,
    derivation: "xinleiji_faq",
    audioname: ["boss_qinglong"],
    trigger: { player: ["useCard", "respond"] },
    filter(event, player) {
      return event.card.name == "shan" || event.name == "useCard" && event.card.name == "shandian";
    },
    judgeCheck(card, bool) {
      var suit = get.suit(card);
      if (suit == "spade") {
        if (bool && get.number(card) > 1 && get.number(card) < 10) {
          return 5;
        }
        return 4;
      }
      if (suit == "club") {
        return 2;
      }
      return 0;
    },
    async content(event, trigger, player) {
      const judgeEvent = player.judge(lib.skill.xinleiji.judgeCheck);
      judgeEvent.judge2 = (result) => !!result.bool;
      await judgeEvent;
    },
    ai: {
      useShan: true,
      effect: {
        target_use(card, player, target, current) {
          let name;
          if (typeof card == "object") {
            if (card.viewAs) {
              name = card.viewAs;
            } else {
              name = get.name(card);
            }
          }
          if (name == "shandian" || get.tag(card, "respondShan") && !player.hasSkillTag(
            "directHit_ai",
            true,
            {
              target,
              card
            },
            true
          )) {
            let club = 0, spade = 0;
            if (game.hasPlayer(function(current2) {
              return get.attitude(target, current2) < 0 && get.damageEffect(current2, target, target, "thunder") > 0;
            })) {
              club = 2;
              spade = 4;
            }
            if (!target.isHealthy()) {
              club += 2;
            }
            if (!club && !spade) {
              return 1;
            }
            if (name === "sha") {
              if (!target.mayHaveShan(player, "use")) {
                return;
              }
            } else if (!target.mayHaveShan(player)) {
              return 1 - 0.1 * Math.min(5, target.countCards("hs"));
            }
            if (!target.hasSkillTag("rejudge")) {
              return [1, (club + spade) / 4];
            }
            let pos = player == target || player.hasSkillTag("viewHandcard", null, target, true) ? "hes" : "e", better = club > spade ? "club" : "spade", max = 0;
            target.hasCard(function(cardx) {
              if (get.suit(cardx) == better) {
                max = 2;
                return true;
              }
              if (spade && get.color(cardx) == "black") {
                max = 1;
              }
            }, pos);
            if (max == 2) {
              return [1, Math.max(club, spade)];
            }
            if (max == 1) {
              return [1, Math.min(club, spade)];
            }
            if (pos == "e") {
              return [1, Math.min(Math.max(1, target.countCards("hs")) * (club + spade) / 4, Math.max(club, spade))];
            }
            return [1, (club + spade) / 4];
          }
        },
        target(card, player, target) {
          let name;
          if (typeof card == "object") {
            if (card.viewAs) {
              name = card.viewAs;
            } else {
              name = get.name(card);
            }
          }
          if (name == "lebu" || name == "bingliang") {
            return [target.hasSkillTag("rejudge") ? 0.4 : 1, 2, target.hasSkillTag("rejudge") ? 0.4 : 1, 0];
          }
        }
      }
    }
  },
  xinleiji_misa: {
    audio: "xinleiji",
    trigger: { player: "judgeEnd" },
    direct: true,
    disableReason: ["\u66B4\u8650", "\u52A9\u796D", "\u5F18\u4EEA", "\u5B64\u5F71"],
    sourceSkill: "xinleiji",
    filter(event, player) {
      return !lib.skill.xinleiji_misa.disableReason.includes(event.judgestr) && ["spade", "club"].includes(event.result.suit);
    },
    async content(event, trigger, player) {
      event.num = 1 + ["club", "spade"].indexOf(trigger.result.suit);
      event.logged = false;
      if (event.num == 1 && player.isDamaged()) {
        event.logged = true;
        player.logSkill("xinleiji");
        await player.recover();
      }
      const result = await player.chooseTarget("\u96F7\u51FB\uFF1A\u662F\u5426\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210" + event.num + "\u70B9\u96F7\u7535\u4F24\u5BB3\uFF1F").set("ai", (target) => {
        const player2 = _status.event.player;
        let eff = get.damageEffect(target, player2, target, "thunder");
        if (get.event().num > 1 && !target.hasSkillTag("filterDamage", null, {
          player: player2,
          card: null,
          nature: "thunder"
        })) {
          if (eff > 0) {
            eff -= 25;
          } else if (eff < 0) {
            eff *= 2;
          }
        }
        return eff * get.attitude(player2, target);
      }).set("num", event.num).forResult();
      if (result.bool && result.targets && result.targets.length) {
        if (!event.logged) {
          player.logSkill("xinleiji", result.targets);
        } else {
          player.line(result.targets, "thunder");
        }
        await result.targets[0].damage(event.num, "thunder");
      }
    }
  },
  xinguidao: {
    audio: 2,
    mod: {
      aiOrder(player, card, num) {
        if (num > 0 && get.itemtype(card) == "card" && get.color(card) == "black" && get.type(card) == "equip") ;
      },
      aiValue(player, card, num) {
        if (num > 0 && get.itemtype(card) == "card" && get.color(card) == "black") {
          return num * 1.15;
        }
      },
      aiUseful(player, card, num) {
        if (num > 0 && get.itemtype(card) == "card" && get.color(card) == "black") {
          return num * 1.35;
        }
      }
    },
    locked: false,
    trigger: { global: "judge" },
    filter(event, player) {
      return player.hasCards("hes", { color: "black" });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard({
        prompt: `${get.translation(trigger.player)}\u7684${trigger.judgestr || ""}\u5224\u5B9A\u4E3A${get.translation(trigger.player.judging[0])}\uFF0C${get.prompt(event.skill)}`,
        filterCard(card) {
          const player2 = get.player();
          if (get.color(card) !== "black") {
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
        },
        position: "hes",
        ai(card) {
          const trigger2 = get.event().getTrigger();
          const { player: player2, judging } = get.event();
          const result = trigger2.judge(card) - trigger2.judge(judging);
          const attitude = get.attitude(player2, trigger2.player);
          if (attitude == 0 || result == 0) {
            if (trigger2.player != player2) {
              return 0;
            }
            if (game.hasPlayer((current) => get.attitude(player2, current) < 0)) {
              const checkx = lib.skill.xinleiji.judgeCheck(card, true) - lib.skill.xinleiji.judgeCheck(judging);
              if (checkx > 0) {
                return checkx;
              }
            }
            return 0;
          }
          let val = get.value(card);
          if (get.subtype(card) == "equip2") {
            val /= 2;
          } else {
            val /= 7;
          }
          if (attitude == 0 || result == 0) {
            return 0;
          }
          if (attitude > 0) {
            return result - val;
          }
          return -result - val;
        }
      }).set("judging", trigger.player.judging[0]).forResult();
    },
    popup: false,
    async content(event, trigger, player) {
      const next = player.respond({
        cards: event.cards,
        skill: event.name,
        highlight: true,
        noOrdering: true
      });
      await next;
      const { cards: cards2 } = next;
      if (cards2 == null ? void 0 : cards2.length) {
        player.$gain2(trigger.player.judging[0]);
        await player.gain(trigger.player.judging[0]);
        const card = cards2[0];
        if (get.suit(card) == "spade" && get.number(card) > 1 && get.number(card) < 10) {
          await player.draw("nodelay");
        }
        trigger.player.judging[0] = card;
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
  reqingguo: {
    mod: {
      aiValue(player, card, num) {
        if (get.name(card) != "shan" && get.color(card) != "black") {
          return;
        }
        var cards2 = player.getCards("hs", function(card2) {
          return get.name(card2) == "shan" || get.color(card2) == "black";
        });
        cards2.sort(function(a, b) {
          return (get.name(b) == "shan" ? 1 : 2) - (get.name(a) == "shan" ? 1 : 2);
        });
        var geti = function() {
          if (cards2.includes(card)) {
            return cards2.indexOf(card);
          }
          return cards2.length;
        };
        if (get.name(card) == "shan") {
          return Math.min(num, [6, 4, 3][Math.min(geti(), 2)]) * 0.6;
        }
        return Math.max(num, [6.5, 4, 3][Math.min(geti(), 2)]);
      },
      aiUseful() {
        return lib.skill.reqingguo.mod.aiValue.apply(this, arguments);
      }
    },
    locked: false,
    audio: 2,
    enable: ["chooseToRespond", "chooseToUse"],
    filterCard(card) {
      return get.color(card) == "black";
    },
    position: "hes",
    viewAs: { name: "shan" },
    viewAsFilter(player) {
      if (!player.countCards("hes", { color: "black" })) {
        return false;
      }
    },
    prompt: "\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u95EA\u6253\u51FA",
    check() {
      return 1;
    },
    ai: {
      order: 2,
      respondShan: true,
      skillTagFilter(player) {
        if (!player.countCards("hes", { color: "black" })) {
          return false;
        }
      },
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "respondShan") && current < 0) {
            return 0.6;
          }
        }
      }
    }
  },
  reqiangxi: {
    subSkill: {
      off: {
        sub: true
      }
    },
    audio: 2,
    enable: "phaseUse",
    filterCard(card) {
      return get.subtype(card) == "equip1";
    },
    selectCard() {
      return [0, 1];
    },
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      if (target.hasSkill("reqiangxi_off")) {
        return false;
      }
      return player.inRange(target);
    },
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      if (cards2.length === 0) {
        await player.loseHp();
      }
      target.addTempSkill("reqiangxi_off", "phaseUseAfter");
      await target.damage("nocard");
    },
    check(card) {
      return 10 - get.value(card);
    },
    position: "he",
    ai: {
      order: 8.5,
      result: {
        target(player, target) {
          if (!ui.selected.cards.length) {
            if (player.hp < 2) {
              return 0;
            }
            if (target.hp >= player.hp) {
              return 0;
            }
          }
          return get.damageEffect(target, player);
        }
      }
    },
    threaten: 1.5
  },
  rehuoji: {
    position: "hes",
    audio: 2,
    audioname: ["ol_sp_zhugeliang", "ol_pangtong"],
    enable: "chooseToUse",
    filterCard(card) {
      return get.color(card) == "red";
    },
    viewAs: {
      name: "huogong"
    },
    viewAsFilter(player) {
      if (!player.countCards("hes", { color: "red" })) {
        return false;
      }
    },
    prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u706B\u653B\u4F7F\u7528",
    check(card) {
      var player = get.player();
      if (player.countCards("h") > player.hp) {
        return 6 - get.value(card);
      }
      return 4 - get.value(card);
    },
    ai: {
      fireAttack: true
    }
  },
  rekanpo: {
    mod: {
      aiValue(player, card, num) {
        if (get.name(card) != "wuxie" && get.color(card) != "black") {
          return;
        }
        var cards2 = player.getCards("hs", function(card2) {
          return get.name(card2) == "wuxie" || get.color(card2) == "black";
        });
        cards2.sort(function(a, b) {
          return (get.name(b) == "wuxie" ? 1 : 2) - (get.name(a) == "wuxie" ? 1 : 2);
        });
        var geti = function() {
          if (cards2.includes(card)) {
            return cards2.indexOf(card);
          }
          return cards2.length;
        };
        if (get.name(card) == "wuxie") {
          return Math.min(num, [6, 4, 3][Math.min(geti(), 2)]) * 0.6;
        }
        return Math.max(num, [6, 4, 3][Math.min(geti(), 2)]);
      },
      aiUseful() {
        return lib.skill.rekanpo.mod.aiValue.apply(this, arguments);
      }
    },
    locked: false,
    audio: 2,
    audioname: ["ol_sp_zhugeliang", "ol_pangtong"],
    position: "hes",
    enable: "chooseToUse",
    filterCard(card) {
      return get.color(card) == "black";
    },
    viewAsFilter(player) {
      return player.countCards("hes", { color: "black" }) > 0;
    },
    viewAs: {
      name: "wuxie"
    },
    prompt: "\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u65E0\u61C8\u53EF\u51FB\u4F7F\u7528",
    check(card) {
      return 8 - get.value(card);
    }
  },
  reshuangxiong: {
    audio: "shuangxiong",
    audioname: ["re_yanwen"],
    group: ["reshuangxiong_judge", "reshuangxiong_gain"],
    subSkill: {
      judge: {
        audio: "reshuangxiong",
        logAudio: () => 1,
        trigger: { player: "phaseDrawBegin1" },
        check(event, player) {
          if (player.countCards("h") > player.hp) {
            return true;
          }
          if (player.countCards("h") > 3) {
            return true;
          }
          return false;
        },
        filter(event, player) {
          return !event.numFixed;
        },
        prompt2() {
          return "\u653E\u5F03\u6478\u724C\uFF0C\u7136\u540E\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E24\u5F20\u724C\u5E76\u9009\u62E9\u83B7\u5F97\u5176\u4E2D\u7684\u4E00\u5F20\u3002\u672C\u56DE\u5408\u5185\u53EF\u4EE5\u5C06\u4E0E\u6B64\u724C\u989C\u8272\u4E0D\u540C\u7684\u4E00\u5F20\u624B\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528";
        },
        async content(event, trigger, player) {
          trigger.changeToZero();
          event.cards = get.cards(2);
          event.videoId = lib.status.videoId++;
          game.broadcastAll(
            function(player2, id, cards2) {
              const str = player2 == game.me && !_status.auto ? "\u3010\u53CC\u96C4\u3011\u9009\u62E9\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C" : "\u53CC\u96C4";
              const dialog = ui.create.dialog(str, cards2);
              dialog.videoId = id;
            },
            player,
            event.videoId,
            event.cards
          );
          event.time = get.utc();
          game.addVideo("showCards", player, ["\u53CC\u96C4", get.cardsInfo(event.cards)]);
          game.addVideo("delay", null, 2);
          const result = await player.chooseButton([1, 1], true).set("dialog", event.videoId).set("ai", function(button) {
            const playerx = _status.event.player;
            const color = get.color(button.link);
            let value = get.value(button.link, playerx);
            if (playerx.countCards("h", { color }) > playerx.countCards("h", ["red", "black"].remove(color)[0])) {
              value += 5;
            }
            return value;
          }).forResult();
          if (result.bool && result.links) {
            const cards2 = [];
            for (const link of result.links) {
              cards2.push(link);
              event.cards.remove(link);
            }
            await game.cardsDiscard(event.cards);
            event.card2 = cards2[0];
          }
          const time = 1e3 - (get.utc() - event.time);
          if (time > 0) {
            await game.delay(0, time);
          }
          game.broadcastAll("closeDialog", event.videoId);
          const card2 = event.card2;
          if (card2) {
            await player.gain(card2, "gain2");
            player.addTempSkill("reshuangxiong_viewas");
            player.markAuto("reshuangxiong_viewas", [get.color(card2, false)]);
          }
        }
      },
      gain: {
        trigger: {
          player: "damageEnd"
        },
        audio: "reshuangxiong",
        filter(event, player) {
          var _a;
          const evt = event.getParent();
          return (evt == null ? void 0 : evt.name) == "juedou" && ((_a = evt[player == evt.player ? "targetCards" : "playerCards"]) == null ? void 0 : _a.someInD("od"));
        },
        async cost(event, trigger, player) {
          let evt = trigger.getParent();
          let cards2 = evt[player == evt.player ? "targetCards" : "playerCards"].slice(0).filterInD("od");
          event.result = await player.chooseBool("\u662F\u5426\u53D1\u52A8\u3010\u53CC\u96C4\u3011\uFF0C\u83B7\u5F97" + get.translation(cards2) + "?").forResult();
          event.result.cards = cards2;
        },
        async content(event, trigger, player) {
          await player.gain(event.cards, "gain2");
        }
      },
      viewas: {
        charlotte: true,
        onremove: true,
        audio: "reshuangxiong",
        logAudio: () => "shuangxiong_re_yanwen2.mp3",
        enable: "chooseToUse",
        viewAs: { name: "juedou" },
        position: "hs",
        viewAsFilter(player) {
          return player.hasCard((card) => lib.skill.reshuangxiong_viewas.filterCard(card, player), "hs");
        },
        filterCard(card, player) {
          const color = get.color(card), colors = player.getStorage("reshuangxiong_viewas");
          for (const i of colors) {
            if (color != i) {
              return true;
            }
          }
          return false;
        },
        prompt() {
          const colors = _status.event.player.getStorage("reshuangxiong_viewas");
          let str = "\u5C06\u4E00\u5F20\u989C\u8272";
          for (let i = 0; i < colors.length; i++) {
            if (i > 0) {
              str += "\u6216";
            }
            str += "\u4E0D\u4E3A";
            str += get.translation(colors[i]);
          }
          str += "\u7684\u624B\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528";
          return str;
        },
        check(card) {
          const player = _status.event.player;
          const raw = player.getUseValue(card, null, true);
          const eff = player.getUseValue(get.autoViewAs({ name: "juedou" }, [card]));
          return eff - raw;
        },
        ai: { order: 7 }
      }
    }
  },
  reshuangxiong1: {
    audio: "shuangxiong1",
    audioname2: {
      re_yanwen: "shuangxiong_re_yanwen1"
    },
    trigger: { player: "phaseDrawBegin1" },
    sourceSkill: "reshuangxiong",
    check(event, player) {
      if (player.countCards("h") > player.hp) {
        return true;
      }
      if (player.countCards("h") > 3) {
        return true;
      }
      return false;
    },
    filter(event, player) {
      return !event.numFixed;
    },
    prompt2() {
      return "\u653E\u5F03\u6478\u724C\uFF0C\u7136\u540E\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E24\u5F20\u724C\u5E76\u9009\u62E9\u83B7\u5F97\u5176\u4E2D\u7684\u4E00\u5F20\u3002\u672C\u56DE\u5408\u5185\u53EF\u4EE5\u5C06\u4E0E\u6B64\u724C\u989C\u8272\u4E0D\u540C\u7684\u4E00\u5F20\u624B\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528";
    },
    async content(event, trigger, player) {
      const cards2 = event.cards.slice(0);
      let result;
      trigger.changeToZero();
      event.cards = get.cards(2);
      event.videoId = lib.status.videoId++;
      game.broadcastAll(
        (player2, id, cardsInner) => {
          const str = player2 == game.me && !_status.auto ? "\u3010\u53CC\u96C4\u3011\u9009\u62E9\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C" : "\u53CC\u96C4";
          const dialog = ui.create.dialog(str, cardsInner);
          dialog.videoId = id;
        },
        player,
        event.videoId,
        event.cards
      );
      event.time = get.utc();
      game.addVideo("showCards", player, ["\u53CC\u96C4", get.cardsInfo(event.cards)]);
      game.addVideo("delay", null, 2);
      result = await player.chooseButton([1, 1], true).set("dialog", event.videoId).set("ai", function(button) {
        const playerx = _status.event.player;
        const color = get.color(button.link);
        let value = get.value(button.link, playerx);
        if (playerx.countCards("h", { color }) > playerx.countCards("h", ["red", "black"].remove(color)[0])) {
          value += 5;
        }
        return value;
      }).forResult();
      if ((result == null ? void 0 : result.bool) && result.links) {
        const cards22 = [];
        for (const link of result.links) {
          cards22.push(link);
          cards2.remove(link);
        }
        await game.cardsDiscard(cards2);
        event.card2 = cards22[0];
      }
      const time = 1e3 - (get.utc() - event.time);
      if (time > 0) {
        await game.delay(0, time);
      }
      game.broadcastAll("closeDialog", event.videoId);
      const card2 = event.card2;
      if (card2) {
        await player.gain(card2, "gain2");
        player.addTempSkill("shuangxiong2");
        player.markAuto("shuangxiong2", [get.color(card2, false)]);
      }
    }
  },
  reshuangxiong2: {
    trigger: {
      player: "damageEnd"
    },
    direct: true,
    sourceSkill: "reshuangxiong",
    filter(event, player) {
      var evt = event.getParent();
      return (evt && evt.name == "juedou" && evt[player == evt.player ? "targetCards" : "playerCards"].length) > 0;
    },
    async content(event, trigger, player) {
      const evt = trigger.getParent();
      let cards2 = (evt[player == evt.player ? "targetCards" : "playerCards"] || []).slice(0);
      cards2 = cards2.filter((card) => get.position(card) == "d");
      if (!cards2.length) {
        return;
      }
      event.cards = cards2;
      const result = await player.chooseBool("\u662F\u5426\u53D1\u52A8\u3010\u53CC\u96C4\u3011\uFF0C\u83B7\u5F97" + get.translation(event.cards) + "?").set("ai", () => true).forResult();
      if (result.bool) {
        player.logSkill("reshuangxiong");
        await player.gain(cards2, "gain2");
      }
    }
  },
  new_yajiao: {
    audio: "reyajiao",
    trigger: { player: ["useCard", "respond"] },
    frequent: true,
    filter(event, player) {
      return player != _status.currentPhase;
    },
    async content(event, trigger, player) {
      var _a;
      event.card = get.cards()[0];
      await player.showCards(event.card);
      event.same = get.type2(event.card) == get.type2(trigger.card);
      const result = await player.chooseTarget(`\u6DAF\u89D2\uFF1A\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97${get.translation(event.card)}`, true).set("ai", (target) => {
        const { player: player2, du, same } = get.event();
        let att = get.attitude(player2, target);
        if (du) {
          if (target.hasSkillTag("nodu")) {
            return 0;
          }
          return -att;
        }
        if (!same) {
          att += target == player2 ? 1 : 0;
        }
        if (att > 0) {
          return att + Math.max(0, 5 - target.countCards("h"));
        }
        return att;
      }).set("du", event.card.name == "du").set("same", event.same).forResult();
      if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
        player.line(result.targets, "green");
        await result.targets[0].gain(event.card, "gain2");
        if (!event.same) {
          await player.chooseToDiscard(true, "he");
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.tag(card, "respond") && target.countCards("h") > 1) {
            return [1, 0.2];
          }
        }
      }
    }
  },
  new_liyu: {
    audio: "liyu",
    trigger: {
      source: "damageSource"
    },
    filter(event, player) {
      if (event._notrigger.includes(event.player)) {
        return false;
      }
      return event.card && event.card.name == "sha" && event.player != player && event.player.isIn() && event.player.countGainableCards(player, "hej") > 0;
    },
    direct: true,
    async content(event, trigger, player) {
      var _a, _b;
      const gainResult = await player.gainPlayerCard(get.prompt("new_liyu", trigger.player), trigger.player, "hej", "visibleMove").set("ai", function(button) {
        const player2 = _status.event.player;
        const target = _status.event.target;
        if (get.attitude(player2, target) > 0 && get.position(button.link) === "j") {
          return 4 + get.value(button.link);
        }
        if (get.type(button.link) === "equip") {
          return _status.event.juedou;
        }
        return 3;
      }).set(
        "juedou",
        (() => {
          if (get.attitude(player, trigger.player) > 0 && game.hasPlayer((current) => {
            return player.canUse({ name: "juedou" }, current) && current != trigger.player && current != player && get.effect(current, { name: "juedou" }, player, player) > 2;
          })) {
            return 5;
          }
          if (game.hasPlayer((current) => {
            return player.canUse({ name: "juedou" }, current) && current != trigger.player && current != player && get.effect(current, { name: "juedou" }, player, player) < 0;
          })) {
            return 1;
          }
          return 4;
        })()
      ).set("logSkill", ["new_liyu", trigger.player]).forResult();
      if (!(gainResult == null ? void 0 : gainResult.bool)) return;
      const gained = (_a = gainResult.cards) == null ? void 0 : _a[0];
      if (!gained) return;
      if (get.type(gained) !== "equip") {
        await trigger.player.draw();
        return;
      }
      if (!game.hasPlayer((current) => current != player && current != trigger.player && player.canUse("juedou", current))) {
        return;
      }
      const chooseRes = await trigger.player.chooseTarget(
        true,
        (card, player2, target) => {
          const evt = _status.event.getParent();
          return evt.player.canUse({ name: "juedou" }, target) && target != _status.event.player;
        },
        "\u8BF7\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u89C6\u4E3A" + get.translation(player) + "\u5BF9\u5176\u4F7F\u7528\u3010\u51B3\u6597\u3011"
      ).set("ai", (target) => {
        const evt = _status.event.getParent();
        return get.effect(target, { name: "juedou" }, evt.player, _status.event.player) - 2;
      }).forResult();
      if ((_b = chooseRes == null ? void 0 : chooseRes.targets) == null ? void 0 : _b.length) {
        await player.useCard({ name: "juedou", isCard: true }, chooseRes.targets[0], "noai");
      }
    },
    ai: {
      halfneg: true
    }
  },
  new_retuxi: {
    audio: "retuxi",
    audioname2: { gz_jun_caocao: "jianan_tuxi" },
    trigger: {
      player: "phaseDrawBegin2"
    },
    direct: true,
    preHidden: true,
    filter(event, player) {
      return event.num > 0 && !event.numFixed && game.hasPlayer(function(target) {
        return target.countCards("h") > 0 && player != target;
      });
    },
    async content(event, trigger, player) {
      let result;
      let num = get.copy(trigger.num);
      if (get.mode() == "guozhan" && num > 2) {
        num = 2;
      }
      result = await player.chooseTarget(get.prompt("new_retuxi"), "\u83B7\u5F97\u81F3\u591A" + get.translation(num) + "\u540D\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u5C11\u6478\u7B49\u91CF\u7684\u724C", [1, num], (card, player2, target) => target.countCards("h") > 0 && player2 != target).set("ai", (target) => {
        let att = get.attitude(_status.event.player, target);
        if (target.hasSkill("tuntian")) {
          return att / 10;
        }
        return 1 - att;
      }).setHiddenSkill("new_retuxi").forResult();
      if (result.bool) {
        result.targets.sortBySeat();
        player.logSkill("new_retuxi", result.targets);
        await player.gainMultiple(result.targets);
        trigger.num -= result.targets.length;
      } else {
        return;
      }
      if (trigger.num <= 0) {
        await game.delay();
      }
    },
    ai: {
      threaten: 1.6,
      expose: 0.2
    }
  },
  new_reyiji: {
    audio: "reyiji",
    audioname: ["yj_sb_guojia", "yj_sb_guojia_shadow"],
    audioname2: { sxrm_caocao: "reyiji_sxrm_caocao", tw_sxrm_caocao: "reyiji_sxrm_caocao" },
    trigger: {
      player: "damageEnd"
    },
    frequent: true,
    filter(event) {
      return event.num > 0;
    },
    getIndex(event, player, triggername) {
      return event.num;
    },
    async content(event, trigger, player) {
      let result;
      result = await player.draw(2).forResult();
      if (_status.connectMode) {
        game.broadcastAll(() => {
          _status.noclearcountdown = true;
        });
      }
      event.given_map = {};
      event.num = 2;
      while (event.num > 0) {
        result = await player.chooseCardTarget({
          filterCard(card) {
            return get.itemtype(card) == "card" && !card.hasGaintag("reyiji_tag");
          },
          filterTarget: lib.filter.notMe,
          selectCard: [1, event.num],
          prompt: "\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u5361\u724C\u548C\u76EE\u6807",
          ai1(card) {
            return ui.selected.cards.length ? 0 : 1;
          },
          ai2(target) {
            const player2 = _status.event.player;
            const card = ui.selected.cards[0];
            const val = target.getUseValue(card);
            if (val > 0) return val * get.attitude(player2, target) * 2;
            return get.value(card, target) * get.attitude(player2, target);
          }
        }).forResult();
        if (result.bool) {
          const res = result.cards;
          const targetId = result.targets[0].playerid;
          player.addGaintag(res, "reyiji_tag");
          event.num -= res.length;
          if (!event.given_map[targetId]) event.given_map[targetId] = [];
          event.given_map[targetId].addArray(res);
          continue;
        }
        if (event.num === 2) {
          if (_status.connectMode) {
            game.broadcastAll(() => {
              delete _status.noclearcountdown;
              game.stopCountChoose();
            });
          }
          return;
        }
        break;
      }
      if (_status.connectMode) {
        game.broadcastAll(() => {
          delete _status.noclearcountdown;
          game.stopCountChoose();
        });
      }
      const map = [];
      const cards2 = [];
      for (const id of Object.keys(event.given_map)) {
        const source = (_status.connectMode ? lib.playerOL : game.playerMap)[id];
        player.line(source, "green");
        if (player !== source && (get.mode() !== "identity" || player.identity !== "nei")) {
          player.addExpose(0.18);
        }
        map.push([source, event.given_map[id]]);
        cards2.addArray(event.given_map[id]);
      }
      await game.loseAsync({
        gain_list: map,
        player,
        cards: cards2,
        giver: player,
        animate: "giveAuto"
      }).setContent("gaincardMultiple");
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            if (!target.hasFriend()) {
              return;
            }
            let num = 1;
            if (get.attitude(player, target) > 0) {
              if (player.needsToDiscard()) {
                num = 0.7;
              } else {
                num = 0.5;
              }
            }
            if (target.hp >= 4) {
              return [1, num * 2];
            }
            if (target.hp == 3) {
              return [1, num * 1.5];
            }
            if (target.hp == 2) {
              return [1, num * 0.5];
            }
          }
        }
      },
      threaten: 0.6
    }
  },
  new_rejianxiong: {
    audio: "rejianxiong",
    audioname: ["shen_caopi", "mb_caocao"],
    audioname2: { caoying: "lingren_jianxiong" },
    frequent: true,
    trigger: { player: "damageEnd" },
    async content(event, trigger, player) {
      if (get.itemtype(trigger.cards) == "cards" && get.position(trigger.cards[0], true) == "o") {
        await player.gain(trigger.cards, "gain2");
      }
      await player.draw("nodelay");
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return [1, -1];
          }
          if (get.tag(card, "damage") && player != target) {
            var cards2 = card.cards, evt = _status.event;
            if (evt.player == target && card.name == "damage" && evt.getParent().type == "card") {
              cards2 = evt.getParent().cards.filterInD();
            }
            if (target.hp <= 1) {
              return;
            }
            if (get.itemtype(cards2) != "cards") {
              return;
            }
            for (var i of cards2) {
              if (get.name(i, target) == "tao") {
                return [1, 4.5];
              }
            }
            if (get.value(cards2, target) >= 7 + target.getDamagedHp()) {
              return [1, 2.5];
            }
            return [1, 0.6];
          }
        }
      }
    }
  },
  new_reluoyi: {
    audio: "reluoyi",
    trigger: {
      player: "phaseDrawBegin1"
    },
    forced: true,
    locked: false,
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      const cards2 = get.cards(3, true);
      await player.showCards(cards2, "\u88F8\u8863", true);
      const cardsx = [];
      for (const c of cards2) {
        const type = get.type(c);
        if (type == "basic" || c.name == "juedou" || type == "equip" && get.subtype(c) == "equip1") {
          cardsx.push(c);
        }
      }
      event.cards = cardsx;
      const prompt = "\u662F\u5426\u653E\u5F03\u6478\u724C" + (cardsx.length ? "\uFF0C\u6539\u4E3A\u83B7\u5F97" + get.translation(cardsx) : "") + "\uFF1F";
      const result = await player.chooseBool(prompt).set("choice", cardsx.length >= trigger.num).forResult();
      if (result.bool) {
        if (cardsx.length) {
          await player.gain(cardsx, "gain2");
        }
        player.addTempSkill("new_reluoyi_buff", { player: "phaseBeforeStart" });
        trigger.changeToZero();
      }
    },
    subSkill: { buff: { inherit: "reluoyi2", sourceSkill: "new_reluoyi" } }
  },
  new_rewusheng: {
    mod: {
      targetInRange(card) {
        if (get.suit(card) == "diamond" && card.name == "sha") {
          return true;
        }
      }
    },
    locked: false,
    audio: "wusheng",
    audioname: ["re_guanyu", "jsp_guanyu", "re_guanzhang", "dc_jsp_guanyu"],
    audioname2: {
      dc_guansuo: "wusheng_guansuo",
      guanzhang: "wusheng_guanzhang",
      guansuo: "wusheng_guansuo",
      gz_jun_liubei: "shouyue_wusheng",
      std_guanxing: "wusheng_guanzhang",
      ty_guanxing: "wusheng_guanzhang",
      ol_guanzhang: "wusheng_ol_guanzhang",
      re_baosanniang: "wusheng_re_baosanniang"
    },
    enable: ["chooseToRespond", "chooseToUse"],
    filterCard(card, player) {
      if (get.zhu(player, "shouyue")) {
        return true;
      }
      return get.color(card) == "red";
    },
    position: "hes",
    viewAs: {
      name: "sha"
    },
    viewAsFilter(player) {
      if (get.zhu(player, "shouyue")) {
        if (!player.countCards("hes")) {
          return false;
        }
      } else {
        if (!player.countCards("hes", { color: "red" })) {
          return false;
        }
      }
    },
    prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u6740\u4F7F\u7528\u6216\u6253\u51FA",
    check(card) {
      var val = get.value(card);
      if (_status.event.name == "chooseToRespond") {
        return 1 / Math.max(0.1, val);
      }
      return 5 - val;
    },
    ai: {
      respondSha: true,
      skillTagFilter(player) {
        if (get.zhu(player, "shouyue")) {
          if (!player.countCards("hes")) {
            return false;
          }
        } else {
          if (!player.countCards("hes", { color: "red" })) {
            return false;
          }
        }
      }
    }
  },
  wusheng_ol_guanzhang: { audio: 1 },
  new_yijue: {
    initSkill(skill) {
      if (!lib.skill[skill]) {
        lib.skill[skill] = {
          charlotte: true,
          onremove: true,
          mark: true,
          marktext: "\u7EDD",
          intro: {
            markcount: () => 0,
            content: (storage) => `\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C\u3001\u975E\u9501\u5B9A\u6280\u5931\u6548\u4E14\u53D7\u5230${get.translation(storage[1])}\u7EA2\u6843\u3010\u6740\u3011\u7684\u4F24\u5BB3+1`
          },
          group: "new_yijue_ban"
        };
        lib.translate[skill] = "\u4E49\u7EDD";
        lib.translate[skill + "_bg"] = "\u7EDD";
      }
    },
    audio: "yijue",
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player != target && target.countCards("h");
    },
    filterCard: lib.filter.cardDiscardable,
    position: "he",
    check(card) {
      return 8 - get.value(card);
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      const { target } = event;
      if (!target.countCards("h")) {
        return;
      }
      const result = await target.chooseCard(true, "h").set("ai", (card) => {
        get.player();
        if (get.color(card) == "black") {
          return 18 - get.event().black - get.value(card);
        }
        return 18 - get.value(card);
      }).set(
        "black",
        (() => {
          if (get.attitude(target, player) > 0) {
            return 18;
          }
          if (target.hasCard((card) => {
            const name = get.name(card, target);
            return name === "shan" || name === "tao" || name === "jiu" && target.hp < 3;
          })) {
            return 18 / target.hp;
          }
          if (target.hp < 3) {
            return 12 / target.hp;
          }
          return 0;
        })()
      ).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
        const { cards: cards2 } = result;
        await target.showCards(cards2);
        const [card] = cards2;
        if (get.color(card) == "black") {
          if (!target.hasSkill("fengyin")) {
            target.addTempSkill("fengyin");
          }
          const skill = "new_yijue_" + player.playerid;
          game.broadcastAll(lib.skill.new_yijue.initSkill, skill);
          target.addTempSkill(skill);
          (_c = (_b = target.storage)[skill]) != null ? _c : _b[skill] = [0, player];
          target.storage[skill][0]++;
          target.markSkill(skill);
          player.addTempSkill("new_yijue_effect");
        } else if (get.color(card) == "red") {
          await player.gain(card, target, "give", "bySelf");
          if (target.isDamaged()) {
            const result2 = await player.chooseBool(`\u662F\u5426\u8BA9${get.translation(target)}\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F`).set("choice", get.recoverEffect(target, player, player) > 0).forResult();
            if (result2 == null ? void 0 : result2.bool) {
              await target.recover();
            }
          }
        }
      }
    },
    ai: {
      result: {
        target(player, target) {
          var hs = player.getCards("h");
          if (hs.length < 3) {
            return 0;
          }
          if (target.countCards("h") > target.hp + 1 && get.recoverEffect(target) > 0) {
            return 1;
          }
          if (player.canUse("sha", target) && (player.countCards("h", "sha") || player.countCards("he", { color: "red" }))) {
            return -2;
          }
          return -0.5;
        }
      },
      order: 9,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        var _a;
        if (!((_a = arg == null ? void 0 : arg.target) == null ? void 0 : _a.hasSkill("new_yijue_" + player.playerid))) {
          return false;
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { source: "damageBegin1" },
        filter(event, player) {
          var _a, _b;
          return ((_a = event.card) == null ? void 0 : _a.name) == "sha" && get.suit(event.card) == "heart" && event.notLink() && ((_b = event.player.storage["new_yijue_" + player.playerid]) == null ? void 0 : _b[1]) == player;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.num += trigger.player.storage["new_yijue_" + player.playerid][0];
        }
      },
      ban: {
        charlotte: true,
        mod: {
          cardEnabled2(card) {
            if (get.position(card) == "h") {
              return false;
            }
          }
        }
      }
    }
  },
  paoxiao_re_zhangfei: { audio: 2 },
  new_repaoxiao: {
    audio: "paoxiao",
    firstDo: true,
    audioname2: {
      old_guanzhang: "old_fuhun",
      xin_zhangfei: "paoxiao_re_zhangfei",
      old_zhangfei: "paoxiao_re_zhangfei"
    },
    audioname: ["re_zhangfei", "guanzhang", "xiahouba", "re_guanzhang"],
    trigger: { player: "useCard1" },
    forced: true,
    filter(event, player) {
      return event.card.name == "sha" && (!event.audioed || !player.hasSkill("new_repaoxiao2"));
    },
    async content(event, trigger, player) {
      trigger.audioed = true;
      player.addTempSkill("new_repaoxiao2");
    },
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return Infinity;
        }
      }
    },
    ai: {
      unequip: true,
      skillTagFilter(player, tag, arg) {
        if (!get.zhu(player, "shouyue")) {
          return false;
        }
        if (arg && arg.name == "sha") {
          return true;
        }
        return false;
      }
    }
  },
  new_repaoxiao2: {
    charlotte: true,
    mod: {
      targetInRange(card, player) {
        if (card.name == "sha") {
          return true;
        }
      }
    }
  },
  new_tishen: {
    trigger: {
      player: "phaseUseEnd"
    },
    check(event, player) {
      var num = 0;
      var he = player.getCards("he");
      for (var i = 0; i < he.length; i++) {
        if (get.type(he[i], "trick") == "trick") {
          num++;
        }
        if (get.type(he[i]) == "equip") {
          var subtype = get.subtype(he[i]);
          if (subtype == "equip3" || subtype == "equip4" || subtype == "equip6") {
            num++;
          }
        }
      }
      return num == 0 || num <= player.countCards("h") - player.getHandcardLimit();
    },
    async content(event, trigger, player) {
      const list = [];
      const he = player.getCards("he");
      for (const card of he) {
        if (get.type(card, "trick") == "trick") {
          list.push(card);
        }
        if (get.type(card) == "equip") {
          const subtype = get.subtype(card);
          if (subtype == "equip3" || subtype == "equip4" || subtype == "equip6") {
            list.push(card);
          }
        }
      }
      if (list.length) {
        await player.discard(list);
      }
      player.addTempSkill("new_tishen2", { player: "phaseBefore" });
    },
    audio: "retishen"
  },
  new_tishen2: {
    audio: "retishen",
    trigger: {
      global: "useCardAfter"
    },
    filter(event, player) {
      return event.card.name == "sha" && event.targets && event.targets.includes(player) && !player.hasHistory("damage", (evt) => evt.card == event.card) && event.cards.filterInD("od").length;
    },
    forced: true,
    charlotte: true,
    sourceSkill: "new_tishen",
    async content(event, trigger, player) {
      await player.gain(trigger.cards.filterInD("od"), "gain2");
    }
  },
  new_qingjian: {
    audio: "qingjian",
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    usable: 1,
    filter(event, player) {
      const evt = event.getParent("phaseDraw");
      if ((evt == null ? void 0 : evt.player) == player) {
        return false;
      }
      return event.getg(player).length > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        position: "he",
        filterCard: true,
        selectCard: [1, Infinity],
        filterTarget: lib.filter.notMe,
        ai1(card) {
          var _a;
          const player2 = get.player();
          if (card.name != "du" && get.attitude(player2, _status.currentPhase) < 0 && ((_a = _status.currentPhase) == null ? void 0 : _a.needsToDiscard())) {
            return -1;
          }
          for (var i = 0; i < ui.selected.cards.length; i++) {
            if (get.type(ui.selected.cards[i]) == get.type(card) || ui.selected.cards[i].name == "du" && card.name != "du") {
              return -1;
            }
          }
          if (card.name == "du") {
            return 20;
          }
          return player2.countCards("h") - player2.hp;
        },
        allowChooseAll: true,
        ai2(target) {
          const player2 = get.player();
          if (get.attitude(player2, _status.currentPhase) < 0) {
            return -1;
          }
          const att = get.attitude(player2, target);
          if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
            if (target.hasSkillTag("nodu")) {
              return 0;
            }
            return 1 - att;
          }
          if (target.countCards("h") > player2.countCards("h")) {
            return 0;
          }
          return att - 4;
        },
        prompt: get.prompt2(event.name.slice(0, -5))
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target],
        cards: cards2
      } = event;
      await player.showCards(cards2);
      await player.give(cards2, target);
      const current = _status.currentPhase;
      if (current == null ? void 0 : current.isIn()) {
        current.addTempSkill("qingjian_add");
        current.addMark("qingjian_add", cards2.map((card) => get.type2(card)).toUniqued().length, false);
      }
    },
    ai: { expose: 0.3 }
  },
  qingjian_add: {
    mark: true,
    intro: { content: "\u624B\u724C\u4E0A\u9650+#" },
    mod: {
      maxHandcard(player, num) {
        return num + player.countMark("qingjian_add");
      }
    },
    charlotte: true,
    onremove: true
  },
  new_reqingnang: {
    subSkill: {
      off: {
        sub: true
      }
    },
    audio: 2,
    enable: "phaseUse",
    filterCard: true,
    check(card) {
      var player = _status.event.player;
      if (game.countPlayer(function(current) {
        return get.recoverEffect(current, player, player) > 0 && get.attitude(player, current) > 2;
      }) > 1 && get.color(card) == "black" && player.countCards("h", { color: "red" }) > 0) {
        return 3 - get.value(card);
      }
      return 9 - get.value(card);
    },
    filterTarget(card, player, target) {
      if (target.hp >= target.maxHp || target.hasSkill("new_reqingnang_off")) {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      target.addTempSkill("new_reqingnang_off");
      if (get.color(cards2[0]) == "black") {
        player.tempBanSkill("new_reqingnang");
      }
      await target.recover();
    },
    ai: {
      order: 9,
      result: {
        target(player, target) {
          if (target.hp == 1) {
            return 5;
          }
          if (player == target && player.countCards("h") > player.hp) {
            return 5;
          }
          return 2;
        }
      },
      threaten: 2
    }
  },
  reyaowu: {
    trigger: { player: "damageBegin3" },
    audio: "new_reyaowu",
    forced: true,
    filter(event) {
      return event.card && (get.color(event.card) != "red" || event.source && event.source.isIn());
    },
    async content(event, trigger, player) {
      if (get.color(trigger.card) == "red") {
        await trigger.source.draw();
      } else {
        await trigger.player.draw();
      }
    },
    ai: {
      effect: {
        target: (card, player, target) => {
          if (typeof card !== "object" || !get.tag(card, "damage")) {
            return;
          }
          if (player.hasSkillTag("jueqing", false, target)) {
            return;
          }
          if (get.color(card) === "red") {
            return [1, 0, 1, 0.6];
          }
          return [1, 0.6];
        }
      }
    }
  },
  new_reyaowu: {
    trigger: {
      player: "damageBegin3"
    },
    //priority:1,
    audio: 2,
    audioname: ["sb_huaxiong", "ol_huaxiong"],
    filter(event) {
      return event.card && event.card.name == "sha" && (get.color(event.card) != "red" || event.source && event.source.isIn());
    },
    forced: true,
    async content(event, trigger, player) {
      if (get.color(trigger.card) != "red") {
        await player.draw();
      } else {
        await trigger.source.chooseDrawRecover(true);
      }
    },
    ai: {
      effect: {
        target: (card, player, target, current) => {
          if (card.name == "sha") {
            if (get.color(card) == "red") {
              let num = player.isDamaged() ? 1.6 : 0.7;
              if (get.attitude(player, target) > 0 && player.hp < 3) {
                return [1, 0, 1, num];
              }
              return [1, 0, 1, num / 2];
            }
            return [1, 0.6];
          }
        }
      }
    }
  },
  reguanxing: {
    audio: "guanxing",
    audioname: ["jiangwei", "re_jiangwei", "re_zhugeliang", "ol_jiangwei"],
    audioname2: { gexuan: "guanxing_gexuan" },
    trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
    frequent: true,
    filter(event, player, name) {
      if (name == "phaseJieshuBegin") {
        return player.hasSkill("reguanxing_on");
      }
      return true;
    },
    async content(event, trigger, player) {
      const result = await player.chooseToGuanxing(game.countPlayer() < 4 ? 3 : 5).set("prompt", "\u89C2\u661F\uFF1A\u70B9\u51FB\u6216\u62D6\u52A8\u5C06\u724C\u79FB\u52A8\u5230\u724C\u5806\u9876\u6216\u724C\u5806\u5E95").forResult();
      if ((!result.bool || !result.moved[0].length) && event.triggername == "phaseZhunbeiBegin") {
        player.addTempSkill(["reguanxing_on", "guanxing_fail"]);
      }
    },
    subSkill: {
      on: { charlotte: true }
    },
    ai: {
      guanxing: true
    }
  },
  reluoshen: {
    audio: 2,
    locked: false,
    trigger: { player: "phaseZhunbeiBegin" },
    frequent: true,
    async content(event, trigger, player) {
      player.addTempSkill("reluoshen_add");
      const cards2 = /* @__PURE__ */ new Set();
      let continuing = false;
      do {
        const next = player.judge({
          judge(card) {
            return get.color(card) === "black" ? 1.5 : -1.5;
          },
          judge2(result2) {
            return result2.bool;
          }
        });
        if (get.mode() !== "guozhan" && !player.hasSkillTag("rejudge")) {
          next.set("callback", async (event2, trigger2, player2) => {
            if (event2.judgeResult.color === "black" && get.position(event2.card, true) === "o") {
              await player2.gain({
                cards: [event2.card],
                gaintag: ["reluoshen"]
              });
            }
          });
        } else {
          next.set("callback", async (event2, trigger2, player2) => {
            if (event2.judgeResult.color === "black") {
              event2.getParent().orderingCards.remove(event2.card);
            }
          });
        }
        const result = await next.forResult();
        if (!result.bool) {
          break;
        }
        cards2.add(result.card);
        const continueResult = await player.chooseBool({ prompt: "\u662F\u5426\u7EE7\u7EED\u8FDB\u884C\u5224\u5B9A\uFF1F" }).set("frequentSkill", "reluoshen").forResult();
        continuing = continueResult.bool;
      } while (continuing);
      const gainning = [...cards2].filter((card) => get.position(card, true) === "o");
      if (gainning.length) {
        await player.gain({
          cards: gainning,
          animate: "gain2",
          gaintag: ["reluoshen"]
        });
      }
    },
    subSkill: {
      add: {
        mod: {
          ignoredHandcard(card, player) {
            if (card.hasGaintag("reluoshen")) {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name == "phaseDiscard" && card.hasGaintag("reluoshen")) {
              return false;
            }
          }
        },
        onremove(player) {
          player.removeGaintag("reluoshen");
        }
      }
    }
  },
  rejieyin: {
    audio: 2,
    enable: "phaseUse",
    filterCard: true,
    usable: 1,
    position: "he",
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    check(card) {
      var player = _status.event.player;
      if (get.position(card) == "e") {
        var subtype = get.subtype(card);
        if (!game.hasPlayer(function(current) {
          return current != player && get.attitude(player, current) > 0 && !current.countCards("e", { subtype });
        })) {
          return 0;
        }
        if (player.countCards("h", { subtype })) {
          return 20 - get.value(card);
        }
        return 10 - get.value(card);
      } else {
        if (player.countCards("e")) {
          return 0;
        }
        if (player.countCards("h", { type: "equip" })) {
          return 0;
        }
        return 8 - get.value(card);
      }
    },
    filterTarget(card, player, target) {
      if (!target.hasSex("male")) {
        return false;
      }
      var card = ui.selected.cards[0];
      if (!card) {
        return false;
      }
      if (get.position(card) == "e" && !target.canEquip(card)) {
        return false;
      }
      return true;
    },
    discard: false,
    delay: false,
    lose: false,
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      let result;
      if (get.position(cards2[0]) == "e") {
        result = { index: 0 };
      } else if (get.type(cards2[0]) != "equip" || !target.canEquip(cards2[0])) {
        result = { index: 1 };
      } else {
        result = await player.chooseControl().set("choiceList", ["\u5C06" + get.translation(cards2[0]) + "\u7F6E\u5165" + get.translation(target) + "\u7684\u88C5\u5907\u533A", "\u5F03\u7F6E" + get.translation(cards2[0])]).set("ai", () => 1).forResult();
      }
      if (result.index == 0) {
        player.$give(cards2, target, false);
        await target.equip(cards2[0]);
      } else {
        await player.discard(cards2);
      }
      if (player.hp > target.hp) {
        await player.draw();
        if (target.isDamaged()) {
          await target.recover();
        }
      } else if (player.hp < target.hp) {
        await target.draw();
        if (player.isDamaged()) {
          await player.recover();
        }
      }
    },
    ai: {
      order() {
        var player = _status.event.player;
        var es = player.getCards("e");
        for (var i = 0; i < es.length; i++) {
          if (player.countCards("h", { subtype: get.subtype(es[i]) })) {
            return 10;
          }
        }
        return 2;
      },
      result: {
        player(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          let card = ui.selected.cards[0], val = -get.value(card, player) / 6;
          if (get.position(card) == "e") {
            val += 2;
          }
          if (player.hp > target.hp) {
            val++;
          } else if (player.hp < target.hp && player.isDamaged()) {
            val += get.recoverEffect(player, player, player) / get.attitude(player, player);
          }
          return val;
        },
        target(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          let card = ui.selected.cards[0], val = get.position(card) == "e" ? get.value(card, target) / 6 : 0;
          if (target.hp > player.hp) {
            val++;
          } else if (target.hp < player.hp && target.isDamaged()) {
            val += get.recoverEffect(target, target, target) / get.attitude(target, target);
          }
          return val;
        }
      }
    }
  },
  rejiuyuan: {
    audio: 2,
    zhuSkill: true,
    trigger: { global: "recoverBefore" },
    direct: true,
    filter(event, player) {
      return player != event.player && event.player.group == "wu" && player.hp <= event.player.hp && event.getParent().name != "rejiuyuan" && player.hasZhuSkill("rejiuyuan", event.player) && event.player === _status.currentPhase;
    },
    async content(event, trigger, player) {
      const result = await trigger.player.chooseBool("\u662F\u5426\u5BF9" + get.translation(player) + "\u53D1\u52A8\u3010\u6551\u63F4\u3011\uFF1F", "\u6539\u4E3A\u4EE4\u5176\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C").set("ai", function() {
        const evt = _status.event;
        return get.attitude(evt.player, evt.getParent().player) > 0;
      }).forResult();
      if (result.bool) {
        player.logSkill("rejiuyuan");
        trigger.player.line(player, "green");
        trigger.cancel();
        await player.recover(trigger.player);
        await trigger.player.draw();
      }
    }
  },
  rezhiheng: {
    audio: 2,
    audioname2: { shen_caopi: "rezhiheng_shen_caopi", new_simayi: "rezhiheng_new_simayi" },
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || get.itemtype(card) !== "card" || get.type(card) !== "equip") {
          return num;
        }
        let eq = player.getEquip(get.subtype(card));
        if (eq && get.equipValue(card) - get.equipValue(eq) < Math.max(1.2, 6 - player.hp)) {
          return 0;
        }
      }
    },
    locked: false,
    enable: "phaseUse",
    usable: 1,
    position: "he",
    filterCard: lib.filter.cardDiscardable,
    discard: false,
    lose: false,
    delay: false,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    check(card) {
      let player = _status.event.player;
      if (get.position(card) == "h" && !player.countCards("h", "du") && (player.hp > 2 || !player.countCards("h", (i) => {
        return get.value(i) >= 8;
      }))) {
        return 1;
      }
      if (get.position(card) == "e") {
        let subs = get.subtypes(card);
        if (subs.includes("equip2") || subs.includes("equip3")) {
          return player.getHp() - get.value(card);
        }
      }
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      event.num = 1;
      const hs = player.getCards("h");
      if (!hs.length) {
        event.num = 0;
      }
      for (let i = 0; i < hs.length; i++) {
        if (!cards2.includes(hs[i])) {
          event.num = 0;
          break;
        }
      }
      await player.discard(cards2);
      await player.draw(event.num + cards2.length);
    },
    //group:'rezhiheng_draw',
    subSkill: {
      draw: {
        trigger: { player: "loseEnd" },
        silent: true,
        filter(event, player) {
          if (event.getParent(2).skill != "rezhiheng" && event.getParent(2).skill != "jilue_zhiheng") {
            return false;
          }
          if (player.countCards("h")) {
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
          player.addTempSkill("rezhiheng_delay", trigger.getParent(2).skill + "After");
        }
      },
      delay: {}
    },
    ai: {
      order(item, player) {
        if (player.hasCard((i) => get.value(i) > Math.max(6, 9 - player.hp), "he")) {
          return 1;
        }
        return 10;
      },
      result: {
        player: 1
      },
      nokeep: true,
      skillTagFilter(player, tag, arg) {
        if (tag === "nokeep") {
          return (!arg || arg && arg.card && get.name(arg.card) === "tao") && player.isPhaseUsing() && !player.getStat().skill.rezhiheng && player.hasCard((card) => get.name(card) !== "tao", "h");
        }
      },
      threaten: 1.55
    }
  },
  rezhiheng_new_simayi: { audio: 1 },
  reqicai: {
    audio: 2,
    mod: {
      targetInRange(card, player, target, now) {
        var type = get.type(card);
        if (type == "trick" || type == "delay") {
          return true;
        }
      },
      canBeDiscarded(card, player, target) {
        if (get.position(card) == "e" && get.subtypes(card).some((subtype) => ["equip2", "equip5"].includes(subtype)) && player != target) {
          return false;
        }
      }
    }
  },
  rejizhi: {
    audio: 2,
    audioname2: {
      lukang: "rejizhi_lukang",
      zj_lukang: "rejizhi_lukang",
      new_simayi: "rejizhi_new_simayi"
    },
    locked: false,
    trigger: { player: "useCard" },
    frequent: true,
    filter(event) {
      return get.type(event.card, "trick") == "trick" && event.card.isCard;
    },
    init(player) {
      player.storage.rejizhi = 0;
    },
    async content(event, trigger, player) {
      const result = await player.draw("nodelay").forResult();
      event.card = result.cards[0];
      if (get.type(event.card) !== "basic") {
        return;
      }
      const result2 = await player.chooseBool(`\u662F\u5426\u5F03\u7F6E${get.translation(event.card)}\u5E76\u4EE4\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+1\uFF1F`).set("ai", (evt, player2) => _status.currentPhase === player2 && player2.needsToDiscard(-3) && _status.event.value < 6).set("value", get.value(event.card, player)).forResult();
      if (result2.bool) {
        await player.discard(event.card);
        player.storage.rejizhi++;
        if (_status.currentPhase === player) {
          player.markSkill("rejizhi");
        }
      }
    },
    ai: {
      threaten: 1.4,
      noautowuxie: true
    },
    mod: {
      maxHandcard(player, num) {
        return num + player.storage.rejizhi;
      }
    },
    intro: {
      content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+#"
    },
    group: "rejizhi_clear",
    subSkill: {
      clear: {
        trigger: { global: "phaseAfter" },
        silent: true,
        async content(event, trigger, player) {
          player.storage.rejizhi = 0;
          player.unmarkSkill("rejizhi");
        }
      }
    }
  },
  rejizhi_new_simayi: { audio: 1 },
  rebiyue: {
    audio: 2,
    audioname2: { sp_diaochan: "biyue" },
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    async content(event, trigger, player) {
      await player.draw(player.countCards("h") ? 1 : 2);
    }
  },
  rerende: {
    audio: 2,
    audioname: ["gz_jun_liubei"],
    audioname2: { shen_caopi: "rerende_shen_caopi" },
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("h") && game.hasPlayer((current) => get.info("rerende").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      return !player.getStorage("rerende_targeted").includes(target);
    },
    filterCard: true,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    discard: false,
    lose: false,
    delay: false,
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
      if (player.hp == player.maxHp || player.countMark("rerende") < 0 || player.countCards("h") <= 1) {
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
    async content(event, trigger, player) {
      var _a;
      const { target, cards: cards2, name } = event;
      player.addTempSkill(name + "_targeted", "phaseUseAfter");
      player.markAuto(name + "_targeted", [target]);
      let num = 0;
      player.getHistory("lose", (evt) => {
        if (evt.getParent(2).name == name && evt.getParent("phaseUse") == event.getParent(3)) {
          num += evt.cards.length;
        }
      });
      if (!player.storage[event.name]) {
        player.when({ player: "phaseUseEnd" }).step(async () => {
          player.clearMark(event.name, false);
        });
      }
      player.addMark(event.name, num + cards2.length, false);
      await player.give(cards2, target);
      const list = get.inpileVCardList((info) => {
        return info[0] == "basic" && player.hasUseTarget(new lib.element.VCard({ name: info[2], nature: info[3], isCard: true }), null, true);
      });
      if (num < 2 && num + cards2.length > 1 && list.length) {
        const result = await player.chooseButton(["\u662F\u5426\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\uFF1F", [list, "vcard"]]).set("ai", (button) => {
          return get.player().getUseValue({ name: button.link[2], nature: button.link[3], isCard: true });
        }).forResult();
        if (!((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
          return;
        }
        await player.chooseUseTarget(get.autoViewAs({ name: result.links[0][2], nature: result.links[0][3], isCard: true }), true);
      }
    },
    ai: {
      fireAttack: true,
      order(skill, player) {
        if (player.hp < player.maxHp && player.countMark("rerende") < 2 && player.countCards("h") > 1) {
          return 10;
        }
        return 4;
      },
      result: {
        target(player, target) {
          if (target.hasSkillTag("nogain")) {
            return 0;
          }
          if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
            if (target.hasSkillTag("nodu")) {
              return 0;
            }
            return -10;
          }
          if (target.hasJudge("lebu")) {
            return 0;
          }
          var nh = target.countCards("h");
          var np = player.countCards("h");
          if (player.hp == player.maxHp || player.countMark("rerende") < 0 || player.countCards("h") <= 1) {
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
              if (game.hasPlayer((current) => current != player && get.attitude(player, current) > 0)) {
                return 0;
              }
            }
          }
        }
      },
      threaten: 0.8
    },
    marktext: "\u4EC1",
    onremove: true,
    intro: {
      content: "\u672C\u9636\u6BB5\u5DF2\u4EC1\u5FB7\u724C\u6570\uFF1A#",
      onunmark: true
    },
    subSkill: {
      targeted: {
        onremove: true,
        charlotte: true
      }
    }
  },
  liyu: {
    audio: 2,
    trigger: { source: "damageSource" },
    forced: true,
    filter(event, player) {
      if (event._notrigger.includes(event.player)) {
        return false;
      }
      return event.card && event.card.name == "sha" && event.player.isIn() && event.player.countGainableCards(player, "he") > 0;
    },
    check() {
      return false;
    },
    async content(event, trigger, player) {
      const result = await trigger.player.chooseTarget(function(card, player2, target) {
        var evt = _status.event.getParent();
        return evt.player.canUse({ name: "juedou" }, target) && target != _status.event.player;
      }, get.prompt("liyu")).set("ai", function(target) {
        var evt = _status.event.getParent();
        return get.effect(target, { name: "juedou" }, evt.player, _status.event.player) - 2;
      }).forResult();
      if (result.bool) {
        await player.gainPlayerCard(trigger.player, "he", true);
        event.target = result.targets[0];
        trigger.player.line(player, "green");
      } else {
        return;
      }
      if (event.target) {
        await player.useCard({ name: "juedou", isCard: true }, event.target, "noai");
      }
    },
    ai: {
      halfneg: true
    }
  },
  /*reqicai:{
  	trigger:{player:'equipEnd'},
  	frequent:true,
  	content:function(){
  		player.draw();
  	},
  	mod:{
  		targetInRange:function(card,player,target,now){
  			var type=get.type(card);
  			if(type=='trick'||type=='delay') return true;
  		}
  	},
  },*/
  retuxi: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    direct: true,
    filter(event) {
      return event.num > 0;
    },
    async content(event, trigger, player) {
      const result = await player.chooseTarget(
        get.prompt("retuxi"),
        [1, trigger.num],
        function(card, player2, target) {
          return target.countCards("h") > 0 && player2 != target && target.countCards("h") >= player2.countCards("h");
        },
        function(target) {
          var att = get.attitude(_status.event.player, target);
          if (target.hasSkill("tuntian")) {
            return att / 10;
          }
          return 1 - att;
        }
      ).forResult();
      if (result.bool) {
        player.logSkill("retuxi", result.targets);
        await player.gainMultiple(result.targets);
        trigger.num -= result.targets.length;
      } else {
        event.finish();
        return;
      }
      if (trigger.num <= 0) {
        await game.delay();
      }
    },
    ai: {
      threaten: 1.6,
      expose: 0.2
    }
  },
  reguicai: {
    audio: 2,
    audioname2: { new_simayi: "reguicai_new_simayi" },
    trigger: { global: "judge" },
    filter(event, player) {
      return player.countCards("hes") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(`${get.translation(trigger.player)}\u7684${trigger.judgestr || ""}\u5224\u5B9A\u4E3A${get.translation(trigger.player.judging[0])}\uFF0C${get.prompt(event.skill)}`, "hes", (card) => {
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
        const result = trigger2.judge(card) - trigger2.judge(judging);
        const attitude = get.attitude(player2, trigger2.player);
        let val = get.value(card);
        if (get.subtype(card) == "equip2") {
          val /= 2;
        } else {
          val /= 4;
        }
        if (attitude == 0 || result == 0) {
          return 0;
        }
        if (attitude > 0) {
          return result - val;
        }
        return -result - val;
      }).set("judging", trigger.player.judging[0]).setHiddenSkill(event.skill).forResult();
    },
    preHidden: true,
    popup: false,
    async content(event, trigger, player) {
      const next = player.respond(event.cards, event.name, "highlight", "noOrdering");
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
    },
    ai: {
      rejudge: true,
      tag: { rejudge: 1 }
    },
    subSkill: { new_simayi: { audio: 2 } }
  },
  refankui: {
    audio: 2,
    audioname2: { boss_chujiangwang: "boss_chujiangwang_fankui", sxrm_caocao: "refankui_sxrm_caocao", tw_sxrm_caocao: "refankui_sxrm_caocao" },
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return event.source && event.source.countGainableCards(player, event.source != player ? "he" : "e") && event.num > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.choosePlayerCard(get.prompt(event.skill, trigger.source), trigger.source, trigger.source != player ? "he" : "e").set("ai", (button) => {
        let val = get.buttonValue(button);
        if (get.event().att > 0) {
          return 1 - val;
        }
        return val;
      }).set("att", get.attitude(player, trigger.source)).forResult();
    },
    logTarget: "source",
    getIndex(event, player) {
      return event.num;
    },
    async content(event, trigger, player) {
      await player.gain(event.cards, trigger.source, "giveAuto", "bySelf");
    },
    ai: {
      maixie_defend: true,
      effect: {
        target(card, player, target) {
          if (player.countCards("he") > 1 && get.tag(card, "damage")) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -1.5];
            }
            if (get.attitude(target, player) < 0) {
              return [1, 1];
            }
          }
        }
      }
    }
  },
  reluoyi: {
    audio: 2,
    trigger: { player: "phaseDrawBegin1" },
    filter(event, player) {
      return !event.numFixed;
    },
    check(event, player) {
      if (player.countCards("h", "sha")) {
        return true;
      }
      return Math.random() < 0.5;
    },
    async content(event, trigger, player) {
      player.addTempSkill("reluoyi2", { player: "phaseBefore" });
      trigger.changeToZero();
      event.cards = get.cards(3);
      await player.showCards(event.cards, "\u88F8\u8863");
      const cards2 = event.cards;
      for (let i = 0; i < cards2.length; i++) {
        if (get.type(cards2[i]) != "basic" && cards2[i].name != "juedou" && (get.type(cards2[i]) != "equip" || get.subtype(cards2[i]) != "equip1")) {
          cards2[i].discard();
          cards2.splice(i--, 1);
        }
      }
      await player.gain(cards2, "gain2");
    }
  },
  reluoyi2: {
    trigger: { source: "damageBegin1" },
    sourceSkill: "reluoyi",
    filter(event) {
      return event.card && (event.card.name == "sha" || event.card.name == "juedou") && event.notLink();
    },
    forced: true,
    charlotte: true,
    async content(event, trigger, player) {
      trigger.num++;
    },
    ai: {
      damageBonus: true,
      skillTagFilter(player, tag, arg) {
        if (tag === "damageBonus") {
          return arg && arg.card && (arg.card.name === "sha" || arg.card.name === "juedou");
        }
      }
    }
  },
  reganglie: {
    audio: 2,
    audioname2: { sxrm_caocao: "reganglie_sxrm_caocao", tw_sxrm_caocao: "reganglie_sxrm_caocao" },
    trigger: { player: "damageEnd" },
    getIndex(event, player, triggername) {
      if (get.mode() == "guozhan") {
        return 1;
      }
      return event.num;
    },
    filter(event) {
      return event.num > 0;
    },
    check(event, player) {
      var _a;
      if (!((_a = event.source) == null ? void 0 : _a.isIn())) {
        return Math.random() < 0.5;
      }
      return get.attitude(player, event.source) <= 0;
    },
    prompt2(event, player) {
      var _a;
      let str = "\u4F60\u53EF\u4EE5\u5224\u5B9A";
      if ((_a = event.source) == null ? void 0 : _a.isIn()) {
        str += `\uFF0C\u82E5\u7ED3\u679C\u4E3A\uFF1A\u7EA2\u8272\uFF0C\u4F60\u5BF9${get.translation(event.source)}\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u9ED1\u8272\uFF0C\u4F60\u5F03\u7F6E${get.translation(event.source)}\u4E00\u5F20\u724C\u3002`;
      } else {
        str += "\u3002";
      }
      return str;
    },
    preHidden: true,
    async content(event, trigger, player) {
      const { source } = trigger;
      const result = await player.judge((card) => {
        if (get.color(card) == "red") {
          return 1;
        }
        return 0;
      }).forResult();
      if (!(source == null ? void 0 : source.isIn())) {
        return;
      }
      switch (result == null ? void 0 : result.color) {
        case "black":
          if (source.countDiscardableCards(player, "he")) {
            await player.discardPlayerCard(source, "he", true);
          }
          break;
        case "red":
          await source.damage();
          break;
      }
    },
    ai: {
      maixie_defend: true,
      expose: 0.4
    }
  },
  qinxue: {
    skillAnimation: true,
    animationColor: "wood",
    audio: 2,
    juexingji: true,
    derivation: "gongxin",
    trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
    forced: true,
    filter(event, player) {
      if (player.countCards("h") >= player.hp + 2) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      const { name } = event;
      player.awakenSkill(name);
      await player.loseMaxHp();
      await player.chooseDrawRecover(2, true);
      await player.addSkills("gongxin");
    }
  },
  qingjian: {
    audio: 2,
    trigger: { player: "gainAfter" },
    direct: true,
    usable: 4,
    filter(event, player) {
      var evt = event.getParent("phaseDraw");
      if (evt && evt.player == player) {
        return false;
      }
      return event.getg(player).length > 0;
    },
    async content(event, trigger, player) {
      let result;
      event.cards = trigger.getg(player);
      while (true) {
        result = await player.chooseCardTarget({
          filterCard(card) {
            return _status.event.getParent().cards.includes(card);
          },
          selectCard: [1, event.cards.length],
          filterTarget(card, player2, target) {
            return player2 != target;
          },
          allowChooseAll: true,
          ai1(card) {
            if (ui.selected.cards.length > 0) {
              return -1;
            }
            if (card.name == "du") {
              return 20;
            }
            return _status.event.player.countCards("h") - _status.event.player.hp;
          },
          ai2(target) {
            var att = get.attitude(_status.event.player, target);
            if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
              if (target.hasSkillTag("nodu")) {
                return 0;
              }
              return 1 - att;
            }
            if (target.countCards("h") > _status.event.player.countCards("h")) {
              return 0;
            }
            return att - 4;
          },
          prompt: "\u8BF7\u9009\u62E9\u8981\u9001\u4EBA\u7684\u5361\u724C"
        }).forResult();
        if (result.bool) {
          player.storage.qingjian++;
          player.logSkill("qingjian", result.targets);
          await result.targets[0].gain(result.cards, player, "give");
          for (var i = 0; i < result.cards.length; i++) {
            event.cards.remove(result.cards[i]);
          }
          if (event.cards.length) {
            continue;
          }
          break;
        } else {
          player.storage.counttrigger.qingjian--;
          break;
        }
      }
    },
    ai: {
      expose: 0.3
    }
  },
  reyingzi: {
    audio: 2,
    audioname: ["sunce", "re_sunben", "re_sunce"],
    audioname2: {
      gexuan: "reyingzi_gexuan",
      re_sunyi: "reyingzi_re_sunyi",
      heqi: "reyingzi_heqi",
      re_heqi: "reyingzi_heqi",
      boss_sunce: "reyingzi_sunce"
    },
    trigger: { player: "phaseDrawBegin2" },
    forced: true,
    preHidden: true,
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      trigger.num++;
    },
    ai: {
      threaten: 1.5
    },
    mod: {
      maxHandcardBase(player, num) {
        return player.maxHp;
      }
    }
  },
  refanjian: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    filterTarget(card, player, target) {
      return player != target;
    },
    filterCard: true,
    check(card) {
      return 8 - get.value(card);
    },
    discard: false,
    lose: false,
    delay: false,
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      let result;
      target.storage.refanjian = cards2[0];
      await player.give(cards2[0], target);
      if (!target.countCards("h")) {
        result = { control: "refanjian_hp" };
      } else {
        result = await target.chooseControl("refanjian_card", "refanjian_hp").set("ai", function(event2, player2) {
          var cards3 = player2.getCards("he", { suit: get.suit(player2.storage.refanjian) });
          if (cards3.length == 1) {
            return 0;
          }
          if (cards3.length >= 2) {
            for (var i = 0; i < cards3.length; i++) {
              if (get.tag(cards3[i], "save")) {
                return 1;
              }
            }
          }
          if (player2.hp == 1) {
            return 0;
          }
          for (var i = 0; i < cards3.length; i++) {
            if (get.value(cards3[i]) >= 8) {
              return 1;
            }
          }
          if (cards3.length > 2 && player2.hp > 2) {
            return 1;
          }
          if (cards3.length > 3) {
            return 1;
          }
          return 0;
        }).forResult();
      }
      if (result.control == "refanjian_card") {
        await target.showHandcards();
      } else {
        await target.loseHp();
        return;
      }
      const suit = get.suit(target.storage.refanjian);
      await target.discard(
        target.getCards("he", function(i) {
          return get.suit(i) == suit && lib.filter.cardDiscardable(i, target, "refanjian");
        })
      );
      delete target.storage.refanjian;
    },
    ai: {
      order: 9,
      result: {
        target(player, target) {
          return -target.countCards("he") - (player.countCards("h", "du") ? 1 : 0);
        }
      },
      threaten: 2
    }
  },
  reqianxun: {
    audio: 2,
    trigger: {
      target: "useCardToBegin",
      player: "judgeBefore"
    },
    filter(event, player) {
      if (player.countCards("h") == 0) {
        return false;
      }
      if (event.getParent().name == "phaseJudge") {
        return true;
      }
      if (event.name == "judge") {
        return false;
      }
      if (event.targets && event.targets.length > 1) {
        return false;
      }
      if (event.card && get.type(event.card) == "trick" && event.player != player) {
        return true;
      }
    },
    async content(event, trigger, player) {
      const cards2 = player.getCards("h");
      if (!cards2.length) {
        return;
      }
      const next = player.addToExpansion(cards2, "giveAuto", player);
      next.gaintag.add("reqianxun2");
      await next;
      player.addSkill("reqianxun2");
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (player == target || !target.hasFriend()) {
            return;
          }
          var type = get.type(card);
          var nh = Math.min(
            target.countCards(),
            game.countPlayer((i) => get.attitude(target, i) > 0)
          );
          if (type == "trick") {
            if (!get.tag(card, "multitarget") || get.info(card).singleCard) {
              if (get.tag(card, "damage")) {
                return [1.5, nh - 1];
              }
              return [1, nh];
            }
          } else if (type == "delay") {
            return [0.5, 0.5];
          }
        }
      }
    }
  },
  reqianxun2: {
    trigger: { global: "phaseEnd" },
    forced: true,
    audio: false,
    sourceSkill: "reqianxun",
    async content(event, trigger, player) {
      const cards2 = player.getExpansions("reqianxun2");
      if (cards2.length) {
        await player.gain(cards2, "draw");
      }
      player.removeSkill("reqianxun2");
    },
    intro: {
      mark(dialog, storage, player) {
        var cards2 = player.getExpansions("reqianxun2");
        if (player.isUnderControl(true)) {
          dialog.addAuto(cards2);
        } else {
          return "\u5171\u6709" + get.cnNumber(cards2.length) + "\u5F20\u724C";
        }
      },
      markcount: "expansion"
    }
  },
  relianying: {
    audio: 2,
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    direct: true,
    filter(event, player) {
      if (player.countCards("h")) {
        return false;
      }
      var evt = event.getl(player);
      return evt && evt.hs && evt.hs.length;
    },
    async content(event, trigger, player) {
      const num = trigger.getl(player).hs.length;
      const result = await player.chooseTarget(get.prompt("relianying"), "\u4EE4\u81F3\u591A" + get.cnNumber(num) + "\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C", [1, num]).set("ai", function(target) {
        const player2 = _status.event.player;
        if (player2 == target) {
          return get.attitude(player2, target) + 10;
        }
        return get.attitude(player2, target);
      }).forResult();
      if (!(result == null ? void 0 : result.bool)) return;
      player.logSkill("relianying", result.targets);
      await game.asyncDraw(result.targets);
      await game.delay();
    },
    ai: {
      threaten: 0.8,
      effect: {
        player_use(card, player, target) {
          if (player.countCards("h") === 1) {
            return [1, 0.8];
          }
        },
        target(card, player, target) {
          if (get.tag(card, "loseCard") && target.countCards("h") === 1) {
            return 0.5;
          }
        }
      },
      noh: true,
      freeSha: true,
      freeShan: true,
      skillTagFilter(player) {
        return player.countCards("h") === 1;
      }
    }
  },
  retishen: {
    audio: 2,
    skillAnimation: true,
    animationColor: "soil",
    limited: true,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      if (typeof player.storage.retishen2 == "number") {
        return player.hp < player.storage.retishen2;
      }
      return false;
    },
    check(event, player) {
      if (player.hp <= 1) {
        return true;
      }
      return player.hp < player.storage.retishen2 - 1;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.recover(player.storage.retishen2 - player.hp);
      await player.draw(player.storage.retishen2 - player.hp);
    },
    intro: {
      mark(dialog, content, player) {
        if (player.storage.retishen) {
          return;
        }
        if (typeof player.storage.retishen2 != "number") {
          return "\u4E0A\u56DE\u5408\u4F53\u529B\uFF1A\u65E0";
        }
        return "\u4E0A\u56DE\u5408\u4F53\u529B\uFF1A" + player.storage.retishen2;
      },
      content: "limited"
    },
    group: ["retishen2"]
  },
  retishen2: {
    trigger: { player: "phaseJieshuBegin" },
    priority: -10,
    silent: true,
    sourceSkill: "retishen",
    async content(event, trigger, player) {
      player.storage.retishen2 = player.hp;
      game.broadcast((pl) => {
        pl.storage.retishen2 = pl.hp;
      }, player);
      game.addVideo("storage", player, ["retishen2", player.storage.retishen2]);
    },
    intro: {
      content(storage, player) {
        if (player.storage.retishen) {
          return;
        }
        return "\u4E0A\u56DE\u5408\u4F53\u529B\uFF1A" + storage;
      }
    }
  },
  reyajiao: {
    audio: 2,
    trigger: { player: ["respond", "useCard"] },
    frequent: true,
    filter(event, player) {
      return player != _status.currentPhase && get.itemtype(event.cards) == "cards";
    },
    async content(event, trigger, player) {
      let result;
      event.card = get.cards()[0];
      game.broadcast(function(card) {
        ui.arena.classList.add("thrownhighlight");
        card.copy("thrown", "center", "thrownhighlight", ui.arena).addTempClass("start");
      }, event.card);
      event.node = event.card.copy("thrown", "center", "thrownhighlight", ui.arena).addTempClass("start");
      ui.arena.classList.add("thrownhighlight");
      game.addVideo("thrownhighlight1");
      game.addVideo("centernode", null, get.cardInfo(event.card));
      if (get.type(event.card, "trick") == get.type(trigger.card, "trick")) {
        result = await player.chooseTarget("\u9009\u62E9\u83B7\u5F97\u6B64\u724C\u7684\u89D2\u8272").set("ai", function(target) {
          var att = get.attitude(_status.event.player, target);
          if (_status.event.du) {
            if (target.hasSkillTag("nodu")) {
              return 0;
            }
            return -att;
          }
          if (att > 0) {
            return att + Math.max(0, 5 - target.countCards("h"));
          }
          return att;
        }).set("du", event.card.name == "du").forResult();
      } else {
        result = await player.chooseBool("\u662F\u5426\u5F03\u7F6E" + get.translation(event.card) + "\uFF1F").forResult();
        event.disbool = true;
      }
      await game.delay(2);
      if (event.disbool) {
        if (!result.bool) {
          game.log(player, "\u5C55\u793A\u4E86", event.card);
          ui.cardPile.insertBefore(event.card, ui.cardPile.firstChild);
        } else {
          game.log(player, "\u5C55\u793A\u5E76\u5F03\u6389\u4E86", event.card);
          await event.card.discard();
        }
        game.addVideo("deletenode", player, [get.cardInfo(event.node)]);
        event.node.delete();
        game.broadcast(function(card) {
          ui.arena.classList.remove("thrownhighlight");
          if (card.clone) {
            card.clone.delete();
          }
        }, event.card);
      } else if (result.targets) {
        player.line(result.targets, "green");
        await result.targets[0].gain(event.card, "log");
        event.node.moveDelete(result.targets[0]);
        game.addVideo("gain2", result.targets[0], [get.cardInfo(event.node)]);
        game.broadcast(
          function(card, target) {
            ui.arena.classList.remove("thrownhighlight");
            if (card.clone) {
              card.clone.moveDelete(target);
            }
          },
          event.card,
          result.targets[0]
        );
      } else {
        game.log(player, "\u5C55\u793A\u5E76\u5F03\u6389\u4E86", event.card);
        await event.card.discard();
        game.addVideo("deletenode", player, [get.cardInfo(event.node)]);
        event.node.delete();
        game.broadcast(function(card) {
          ui.arena.classList.remove("thrownhighlight");
          if (card.clone) {
            card.clone.delete();
          }
        }, event.card);
      }
      game.addVideo("thrownhighlight2");
      ui.arena.classList.remove("thrownhighlight");
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.tag(card, "respond") && target.countCards("h") > 1) {
            return [1, 0.2];
          }
        }
      }
    }
  },
  rejianxiong: {
    audio: 2,
    audioname: ["shen_caopi", "mb_caocao"],
    audioname2: { caoteng: "rejianxiong_caoteng" },
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return get.itemtype(event.cards) == "cards" && get.position(event.cards[0], true) == "o";
    },
    async content(event, trigger, player) {
      player.$gain2(trigger.cards);
      await player.gain(trigger.cards);
      await player.draw();
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return [1, -1];
          }
          if (get.tag(card, "damage")) {
            return [1, 0.55];
          }
        }
      }
    }
  },
  rejianxiong_old: {
    audio: "rejianxiong",
    audioname2: {
      gz_caocao: "jianxiong"
    },
    trigger: { player: "damageEnd" },
    async cost(event, trigger, player) {
      let list = ["\u6478\u724C"];
      if (get.itemtype(trigger.cards) == "cards" && trigger.cards.filterInD().length) {
        list.push("\u62FF\u724C");
      }
      list.push("cancel2");
      const { control } = await player.chooseControl(list).set("prompt", get.prompt2(event.skill)).set("ai", () => {
        const player2 = get.event().player, trigger2 = get.event().getTrigger();
        const cards2 = trigger2.cards ? trigger2.cards.filterInD() : [];
        if (get.event().controls.includes("\u62FF\u724C")) {
          if (cards2.reduce((sum, card) => {
            return sum + (card.name == "du" ? -1 : 1);
          }, 0) > 1 || player2.getUseValue(cards2[0]) > 6) {
            return "\u62FF\u724C";
          }
        }
        return "\u6478\u724C";
      }).forResult();
      event.result = { bool: control != "cancel2", cost_data: control };
    },
    async content(event, trigger, player) {
      if (event.cost_data == "\u6478\u724C") {
        await player.draw();
      } else {
        await player.gain(trigger.cards.filterInD(), "gain2");
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return [1, -1];
          }
          if (get.tag(card, "damage") && player != target) {
            return [1, 0.6];
          }
        }
      }
    }
  },
  reyiji: {
    audio: 2,
    audioname: ["yj_sb_guojia", "yj_sb_guojia_shadow"],
    trigger: { player: "damageEnd" },
    frequent: true,
    filter(event) {
      return event.num > 0;
    },
    async content(event, trigger, player) {
      event.num = 1;
      event.count = 1;
      let result;
      while (event.count <= trigger.num) {
        await player.gain(get.cards(2));
        player.$draw(2);
        while (true) {
          result = await player.chooseCardTarget({
            filterCard: true,
            selectCard: [1, 2],
            filterTarget(card, player2, target) {
              return player2 != target && target != event.temp;
            },
            ai1(card) {
              if (ui.selected.cards.length > 0) return -1;
              if (card.name == "du") return 20;
              return _status.event.player.countCards("h") - _status.event.player.hp;
            },
            ai2(target) {
              var att = get.attitude(_status.event.player, target);
              if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
                if (target.hasSkillTag("nodu")) return 0;
                return 1 - att;
              }
              return att - 4;
            },
            prompt: "\u8BF7\u9009\u62E9\u8981\u9001\u4EBA\u7684\u5361\u724C"
          }).forResult();
          if (result == null ? void 0 : result.bool) {
            await player.lose(result.cards, ui.special, "toStorage");
            const tar = result.targets[0];
            if (tar.hasSkill("reyiji2")) {
              tar.storage.reyiji2 = tar.storage.reyiji2.concat(result.cards);
            } else {
              tar.addSkill("reyiji2");
              tar.storage.reyiji2 = result.cards;
            }
            player.$give(result.cards.length, tar, false);
            player.line(result.targets, "green");
            game.addVideo("storage", tar, ["reyiji2", get.cardsInfo(tar.storage.reyiji2), "cards"]);
            if (event.num === 1) {
              event.temp = tar;
              event.num++;
              continue;
            }
            delete event.temp;
            event.num = 1;
            event.count++;
            break;
          } else {
            if (event.count < trigger.num) {
              delete event.temp;
              event.num = 1;
              event.count++;
              break;
            }
            return;
          }
        }
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            if (!target.hasFriend()) {
              return;
            }
            var num = 1;
            if (get.attitude(player, target) > 0) {
              if (player.needsToDiscard()) {
                num = 0.7;
              } else {
                num = 0.5;
              }
            }
            if (player.hp >= 4) {
              return [1, num * 2];
            }
            if (target.hp == 3) {
              return [1, num * 1.5];
            }
            if (target.hp == 2) {
              return [1, num * 0.5];
            }
          }
        }
      },
      threaten: 0.6
    }
  },
  reyiji2: {
    trigger: { player: "phaseDrawBegin" },
    forced: true,
    mark: true,
    popup: "\u9057\u8BA1\u62FF\u724C",
    audio: false,
    sourceSkill: "reyiji",
    async content(event, trigger, player) {
      await player.$draw(player.storage.reyiji2.length);
      await player.gain(player.storage.reyiji2, "fromStorage");
      delete player.storage.reyiji2;
      player.removeSkill("reyiji2");
      await game.delay();
    },
    intro: {
      content: "cardCount"
    }
  },
  yijue: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player != target && target.countCards("h");
    },
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const { target } = event;
      let result;
      result = await player.chooseToCompare(target).set("small", true).forResult();
      if (result.bool) {
        if (!target.hasSkill("fengyin")) {
          target.addTempSkill("fengyin");
        }
        target.addTempSkill("yijue2");
        return;
      } else if (target.hp < target.maxHp) {
        result = await player.chooseBool("\u662F\u5426\u8BA9\u76EE\u6807\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F").set("ai", function() {
          return get.recoverEffect(target, player, player) > 0;
        }).forResult();
      } else {
        return;
      }
      if (result.bool) {
        await target.recover();
      }
    },
    ai: {
      result: {
        target(player, target) {
          var hs = player.getCards("h");
          if (hs.length < 3) {
            return 0;
          }
          var bool = false;
          for (var i = 0; i < hs.length; i++) {
            if (get.number(hs[i]) >= 9 && get.value(hs[i]) < 7) {
              bool = true;
              break;
            }
          }
          if (!bool) {
            return 0;
          }
          if (target.countCards("h") > target.hp + 1 && get.recoverEffect(target) > 0) {
            return 1;
          }
          if (player.canUse("sha", target) && (player.countCards("h", "sha") || player.countCards("he", { color: "red" }))) {
            return -2;
          }
          return -0.5;
        }
      },
      order: 9
    }
  },
  yijue2: {
    charlotte: true,
    mark: true,
    mod: {
      cardEnabled2(card) {
        if (get.position(card) == "h") {
          return false;
        }
      }
    },
    intro: { content: "\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C" }
  },
  retieji: {
    audio: 2,
    audioname: ["boss_lvbu3", "tw_dm_quyi"],
    trigger: { player: "useCardToPlayered" },
    check(event, player) {
      return get.attitude(player, event.target) <= 0;
    },
    filter(event, player) {
      return event.card.name == "sha";
    },
    logTarget: "target",
    async content(event, trigger, player) {
      let result;
      result = await player.judge(function() {
        return 0;
      }).forResult();
      if (!trigger.target.hasSkill("fengyin")) {
        trigger.target.addTempSkill("fengyin");
      }
      const suit = result.suit;
      const target = trigger.target;
      const num = target.countCards("h", "shan");
      result = await target.chooseToGive({
        target: player,
        filterCard(card) {
          return get.suit(card) === get.event().suit;
        },
        position: "he",
        prompt: `\u8BF7\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20${get.translation(suit)}\u724C\uFF0C\u5426\u5219\u4E0D\u80FD\u4F7F\u7528\u95EA\u62B5\u6D88\u6B64\u6740\u4E14\u6B64\u6740\u4F24\u5BB3+1`,
        ai(card) {
          const num2 = get.event().num;
          if (num2 == 0) {
            return 0;
          }
          if (card.name == "shan") {
            return num2 > 1 ? 2 : 0;
          }
          return 8 - get.value(card);
        }
      }).set("num", num).set("suit", suit).forResult();
      if (!result.bool) {
        trigger.getParent().directHit.add(trigger.target);
        if (typeof trigger.getParent().baseDamage !== "number") {
          trigger.getParent().baseDamage = 1;
        }
        trigger.getParent().baseDamage++;
      }
    },
    ai: {
      ignoreSkill: true,
      skillTagFilter(player, tag, arg) {
        if (tag == "directHit_ai") {
          return (arg == null ? void 0 : arg.target) && get.attitude(player, arg.target) <= 0;
        }
        if (!arg || arg.isLink || !arg.card || arg.card.name != "sha") {
          return false;
        }
        if (!arg.target || get.attitude(player, arg.target) >= 0) {
          return false;
        }
        if (!arg.skill || !lib.skill[arg.skill] || lib.skill[arg.skill].charlotte || lib.skill[arg.skill].persevereSkill || get.is.locked(arg.skill) || !arg.target.getSkills(true, false).includes(arg.skill)) {
          return false;
        }
      },
      directHit_ai: true
    }
  },
  reyicong: {
    trigger: {
      player: ["changeHp"]
    },
    audio: 2,
    audioname2: { gongsunzan: "yicong" },
    forced: true,
    filter(event, player) {
      return get.sgn(player.hp - 2.5) != get.sgn(player.hp - 2.5 - event.num);
    },
    async content(event, trigger, player) {
    },
    mod: {
      globalFrom(from, to, current) {
        return current - 1;
      },
      globalTo(from, to, current) {
        if (to.hp <= 2) {
          return current + 1;
        }
      }
    },
    ai: {
      threaten: 0.8
    }
  },
  reqiaomeng: {
    audio: "qiaomeng",
    trigger: { source: "damageSource" },
    direct: true,
    filter(event, player) {
      if (event._notrigger.includes(event.player)) {
        return false;
      }
      return event.card && event.card.name == "sha" && event.player.countDiscardableCards(player, "hej");
    },
    async content(event, trigger, player) {
      const result = await player.discardPlayerCard(get.prompt("reqiaomeng", trigger.player), "hej", trigger.player).set("logSkill", ["reqiaomeng", trigger.player]).forResult();
      if (result == null ? void 0 : result.bool) {
        const card = result.cards[0];
        if (get.position(card) == "d") {
          const subtype = get.subtype(card);
          if (subtype == "equip3" || subtype == "equip4" || subtype == "equip6") {
            await player.gain(card, player, "gain2");
          }
        }
      }
    }
  },
  qiaomeng: {
    audio: 2,
    audioname: ["xin_gongsunzan"],
    trigger: { source: "damageSource" },
    direct: true,
    filter(event, player) {
      if (event._notrigger.includes(event.player)) {
        return false;
      }
      return event.card && event.card.name == "sha" && event.cards && get.color(event.cards) == "black" && event.player.countDiscardableCards(player, "e");
    },
    async content(event, trigger, player) {
      let result;
      result = await player.discardPlayerCard(get.prompt("qiaomeng", trigger.player), "e", trigger.player).set("logSkill", ["qiaomeng", trigger.player]).forResult();
      if (result == null ? void 0 : result.bool) {
        const card = result.cards[0];
        if (get.position(card) == "d") {
          const subtype = get.subtype(card);
          if (subtype == "equip3" || subtype == "equip4" || subtype == "equip6") {
            await player.gain(card, player, "gain2");
          }
        }
      }
    }
  },
  rekurou: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterCard: lib.filter.cardDiscardable,
    check(card) {
      return 8 - get.value(card);
    },
    position: "he",
    async content(event, trigger, player) {
      await player.loseHp();
    },
    ai: {
      order: 8,
      result: {
        player(player) {
          if (player.needsToDiscard(3) && !player.hasValueTarget({ name: "sha" }, false)) {
            return -1;
          }
          return get.effect(player, { name: "losehp" }, player, player);
        }
      },
      neg: true
    }
  },
  zhaxiang: {
    audio: 2,
    audioname2: { ol_sb_jiangwei: "zhaxiang_ol_sb_jiangwei" },
    trigger: { player: "loseHpEnd" },
    filter(event, player) {
      return player.isIn() && event.num > 0;
    },
    getIndex: (event) => event.num,
    forced: true,
    async content(event, trigger, player) {
      await player.draw(3);
      if (player.isPhaseUsing()) {
        player.addTempSkill(event.name + "_effect");
        player.addMark(event.name + "_effect", 1, false);
      }
    },
    subSkill: {
      effect: {
        mod: {
          targetInRange(card, player, target, now) {
            if (card.name == "sha" && get.color(card) == "red") {
              return true;
            }
          },
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("zhaxiang_effect");
            }
          }
        },
        charlotte: true,
        onremove: true,
        audio: "zhaxiang",
        audioname2: { ol_sb_jiangwei: "zhaxiang_ol_sb_jiangwei" },
        trigger: { player: "useCard" },
        sourceSkill: "zhaxiang",
        filter(event, player) {
          var _a;
          return ((_a = event.card) == null ? void 0 : _a.name) == "sha" && get.color(event.card) == "red";
        },
        forced: true,
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
        },
        intro: { content: "<li>\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+#<br><li>\u4F7F\u7528\u7EA2\u8272\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u4E0D\u80FD\u88AB\u3010\u95EA\u3011\u54CD\u5E94" },
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            var _a;
            return ((_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.name) == "sha" && get.color(arg.card) == "red";
          }
        }
      }
    },
    ai: {
      maihp: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, 1];
            }
            return 1.2;
          }
          if (get.tag(card, "loseHp")) {
            if (target.hp <= 1) {
              return;
            }
            var using = target.isPhaseUsing();
            if (target.hp <= 2) {
              return [1, player.countCards("h") <= 1 && using ? 3 : 0];
            }
            if (using && target.countCards("h", { name: "sha", color: "red" })) {
              return [1, 3];
            }
            return [1, target.countCards("h") <= target.hp || using && game.hasPlayer((current) => current != player && get.attitude(player, current) < 0 && player.inRange(current)) ? 3 : 2];
          }
        }
      }
    }
  },
  zhuhai: {
    audio: 2,
    audioname: ["gz_re_xushu"],
    trigger: { global: "phaseJieshuBegin" },
    direct: true,
    filter(event, player) {
      return event.player.isIn() && event.player.getStat("damage") && lib.filter.targetEnabled({ name: "sha" }, player, event.player) && (player.hasSha() || _status.connectMode && player.countCards("h") > 0);
    },
    clearTime: true,
    async content(event, trigger, player) {
      await player.chooseToUse(
        function(card, player2, event2) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        "\u8BDB\u5BB3\uFF1A\u662F\u5426\u5BF9" + get.translation(trigger.player) + "\u4F7F\u7528\u4E00\u5F20\u6740\uFF1F"
      ).set("logSkill", "zhuhai").set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card, player2, target) {
        if (target != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.targetEnabled.apply(this, arguments);
      }).set("sourcex", trigger.player);
    }
  },
  qianxin: {
    skillAnimation: true,
    animationColor: "orange",
    audio: 2,
    juexingji: true,
    trigger: { source: "damageSource" },
    forced: true,
    derivation: "jianyan",
    filter(event, player) {
      return player.hp < player.maxHp;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.addSkills("jianyan");
      await player.loseMaxHp();
    }
  },
  jianyan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    delay: false,
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current.hasSex("male");
      });
    },
    async content(event, trigger, player) {
      let result;
      result = await player.chooseControl(["red", "black", "basic", "trick", "equip"]).set("ai", function() {
        var player2 = _status.event.player;
        if (!player2.hasShan()) {
          return "basic";
        }
        if (player2.countCards("e") <= 1) {
          return "equip";
        }
        if (player2.countCards("h") > 2) {
          return "trick";
        }
        return "red";
      }).forResult();
      let func = function(card) {
        if (get.color(card) == result.control) {
          return true;
        }
        if (get.type(card, "trick") == result.control) {
          return true;
        }
        return false;
      };
      event.card = get.cardPile(func, "cardPile", "top");
      if (!event.card) {
        if (get.cardPile(func, "discardPile", "top")) {
          await game.washCard();
          event.card = get.cardPile(func, "cardPile", "top");
        }
        if (!event.card) {
          return;
        }
      }
      await player.showCards([event.card]);
      result = await player.chooseTarget(true, "\u9009\u62E9\u4E00\u540D\u7537\u6027\u89D2\u8272\u9001\u51FA" + get.translation(event.card), function(card, player2, target) {
        return target.hasSex("male");
      }).set("ai", function(target) {
        var att = get.attitude(_status.event.player, target);
        if (_status.event.neg) {
          return -att;
        }
        return att;
      }).set("neg", get.value(event.card, player, "raw") < 0).forResult();
      player.line(result.targets, "green");
      await result.targets[0].gain(event.card, "gain2");
    },
    ai: {
      order: 9,
      result: {
        player(player) {
          if (game.hasPlayer(function(current) {
            return current.hasSex("male") && get.attitude(player, current) > 0;
          })) {
            return 2;
          }
          return 0;
        }
      },
      threaten: 1.2
    }
  },
  reguose: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    discard: false,
    lose: false,
    delay: false,
    filter(event, player) {
      return player.countCards("hes", { suit: "diamond" }) > 0;
    },
    position: "hes",
    filterCard: { suit: "diamond" },
    filterTarget(card, player, target) {
      if (get.position(ui.selected.cards[0]) != "s" && lib.filter.cardDiscardable(ui.selected.cards[0], player, "reguose") && target.hasJudge("lebu")) {
        return true;
      }
      if (player == target) {
        return false;
      }
      if (!game.checkMod(ui.selected.cards[0], player, "unchanged", "cardEnabled2", player)) {
        return false;
      }
      return player.canUse({ name: "lebu", cards: ui.selected.cards }, target);
    },
    check(card) {
      return 7 - get.value(card);
    },
    async content(event, trigger, player) {
      const { target } = event;
      if (event.target.hasJudge("lebu")) {
        await player.discard(event.cards);
        await target.discard(event.target.getJudge("lebu"));
      } else {
        await player.useCard({ name: "lebu" }, event.target, event.cards).set("audio", false);
      }
      await player.draw();
    },
    ai: {
      result: {
        target(player, target) {
          if (target.hasJudge("lebu")) {
            return -get.effect(target, { name: "lebu" }, player, target);
          }
          return get.effect(target, { name: "lebu" }, player, target);
        }
      },
      order: 9
    }
  },
  fenwei: {
    audio: 2,
    audioname2: { heqi: "fenwei_heqi" },
    limited: true,
    trigger: { global: "useCardToPlayered" },
    filter(event, player) {
      if (event.getParent().triggeredTargets3.length > 1) {
        return false;
      }
      if (get.type(event.card) != "trick") {
        return false;
      }
      if (get.info(event.card).multitarget) {
        return false;
      }
      if (event.targets.length < 2) {
        return false;
      }
      return true;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), `\u4EE4${get.translation(trigger.card)}\u5BF9\u4EFB\u610F\u540D\u89D2\u8272\u65E0\u6548`, [1, trigger.targets.length], (card, player2, target) => {
        return get.event().targets.includes(target);
      }).set("ai", (target) => {
        const player2 = get.player();
        const trigger2 = get.event().getTrigger();
        return -get.effect(target, trigger2.card, trigger2.player, player2);
      }).set("targets", trigger.targets).forResult();
    },
    skillAnimation: true,
    animationColor: "wood",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      trigger.getParent().excluded.addArray(event.targets);
      await game.delayx();
    }
  },
  chulao: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      if (target.group == "unknown") {
        return false;
      }
      for (var i = 0; i < ui.selected.targets.length; i++) {
        if (ui.selected.targets[i].group == target.group) {
          return false;
        }
      }
      return target.countCards("he") > 0;
    },
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    filterCard: true,
    position: "he",
    selectTarget: [1, Infinity],
    check(card) {
      if (get.suit(card) == "spade") {
        return 8 - get.value(card);
      }
      return 5 - get.value(card);
    },
    async content(event, trigger, player) {
      const { num, cards: cards2, targets } = event;
      let result;
      if (num == 0 && get.suit(cards2[0]) == "spade") {
        await player.draw();
      }
      result = await player.choosePlayerCard(targets[num], "he", true).forResult();
      if (result.bool) {
        if (result.links && result.links.length) {
          await targets[num].discard(result.links[0]);
        }
        if (get.suit(result.links[0]) == "spade") {
          await targets[num].draw();
        }
      }
    },
    ai: {
      result: {
        target: -1
      },
      threaten: 1.2,
      order: 3
    }
  },
  xunxun: {
    audio: 2,
    trigger: { player: "phaseDrawBegin1" },
    preHidden: true,
    frequent: true,
    async content(event, trigger, player) {
      const cards2 = get.cards(4, true);
      await game.cardsGotoOrdering(cards2);
      const result = await player.chooseToMove("\u6042\u6042\uFF1A\u5C06\u4E24\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF08\u9760\u5DE6\u7684\u724C\u66F4\u9760\u4E0A\uFF09", true).set("list", [["\u724C\u5806\u9876", cards2], ["\u724C\u5806\u5E95"]]).set("filterMove", function(from, to, moved) {
        if (to == 1 && moved[1].length >= 2) {
          return false;
        }
        return true;
      }).set("filterOk", function(moved) {
        return moved[1].length == 2;
      }).set("processAI", function(list) {
        var cards3 = list[0][1].slice(0).sort(function(a, b) {
          return get.value(b) - get.value(a);
        });
        return [cards3, cards3.splice(2)];
      }).forResult();
      const top = result.moved[0];
      const bottom = result.moved[1];
      top.reverse();
      player.popup(`${get.cnNumber(top.length)}\u4E0A${get.cnNumber(bottom.length)}\u4E0B`);
      await game.cardsGotoPile(top.concat(bottom), ["top_cards", top], (event2, card) => {
        if (event2.top_cards.includes(card)) {
          return ui.cardPile.firstChild;
        }
        return null;
      });
    }
  },
  wangxi: {
    audio: 2,
    trigger: { player: "damageEnd", source: "damageSource" },
    getIndex: (event) => event.num,
    filter(event) {
      var _a, _b;
      if (event._notrigger.includes(event.player)) {
        return false;
      }
      return event.num && ((_a = event.source) == null ? void 0 : _a.isIn()) && ((_b = event.player) == null ? void 0 : _b.isIn()) && event.source != event.player;
    },
    check(event, player) {
      if (player.isPhaseUsing()) {
        return true;
      }
      if (event.player == player) {
        return get.attitude(player, event.source) > -3;
      }
      return get.attitude(player, event.player) > -3;
    },
    logTarget(event, player) {
      if (event.player == player) {
        return event.source;
      }
      return event.player;
    },
    preHidden: true,
    async content(event, trigger, player) {
      await game.asyncDraw([trigger.player, trigger.source].sortBySeat());
    },
    ai: {
      maixie: true,
      maixie_hp: true
    }
  },
  refangquan: {
    audio: 2,
    trigger: { player: "phaseUseBefore" },
    filter(event, player) {
      return player.countCards("h") > 0 && !player.hasSkill("fangquan3");
    },
    direct: true,
    async content(event, trigger, player) {
      let result;
      var fang = player.countMark("fangquan2") == 0 && player.hp >= 2 && player.countCards("h") <= player.maxHp + 1;
      result = await player.chooseBool(get.prompt2("refangquan")).set("ai", function() {
        if (!_status.event.fang) {
          return false;
        }
        return game.hasPlayer(function(target) {
          if (target.hasJudge("lebu") || target == player) {
            return false;
          }
          if (get.attitude(player, target) > 4) {
            return get.threaten(target) / Math.sqrt(target.hp + 1) / Math.sqrt(target.countCards("h") + 1) > 0;
          }
          return false;
        });
      }).set("fang", fang).forResult();
      if (result.bool) {
        player.logSkill("refangquan");
        trigger.cancel();
        player.addTempSkill("fangquan2", "phaseAfter");
        player.addMark("fangquan2", 1, false);
        player.addTempSkill("refangquan2");
      }
    }
  },
  refangquan2: {
    mod: {
      maxHandcardBase(player, num) {
        return player.maxHp;
      }
    }
  },
  rehunzi: {
    inherit: "hunzi",
    filter(event, player) {
      return player.hp <= 2 && !player.storage.rehunzi;
    },
    ai: {
      threaten(player, target) {
        if (target.hp <= 2) {
          return 2;
        }
        return 0.5;
      },
      maixie: true,
      effect: {
        target(card, player, target) {
          if (!target.hasFriend()) {
            return;
          }
          if (target.hp === 3 && get.tag(card, "damage") == 1 && !target.isTurnedOver() && _status.currentPhase != target && get.distance(_status.currentPhase, target, "absolute") <= 3) {
            return [0.5, 1];
          }
          if (target.hp === 1 && get.tag(card, "recover") && !target.isTurnedOver() && _status.currentPhase !== target && get.distance(_status.currentPhase, target, "absolute") <= 3) {
            return [1, -3];
          }
        }
      }
    }
  },
  rezhijian: {
    inherit: "zhijian",
    group: ["rezhijian_use"],
    subfrequent: ["use"],
    subSkill: {
      use: {
        audio: "rezhijian",
        trigger: { player: "useCard" },
        frequent: true,
        filter(event, player) {
          return get.type(event.card) == "equip";
        },
        prompt: "\u662F\u5426\u53D1\u52A8\u3010\u76F4\u8C0F\u3011\u6478\u4E00\u5F20\u724C\uFF1F",
        async content(event, trigger, player) {
          await player.draw("nodelay");
        }
      }
    }
  },
  retuntian: {
    audio: 2,
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    frequent: true,
    filter(event, player) {
      if (player == _status.currentPhase) {
        return false;
      }
      if (event.name == "gain" && event.player == player) {
        return false;
      }
      var evt = event.getl(player);
      return evt && evt.cards2 && evt.cards2.length > 0;
    },
    async content(event, trigger, player) {
      const judgeEvent = player.judge(function(card) {
        return 1;
      });
      judgeEvent.callback = lib.skill.retuntian.callback;
      await judgeEvent;
    },
    async callback(event, trigger, player) {
      let result;
      const { card } = event;
      if (event.judgeResult.suit == "heart") {
        player.gain(card, "gain2");
        return;
      } else if (get.mode() == "guozhan") {
        result = await player.chooseBool("\u662F\u5426\u5C06" + get.translation(card) + "\u4F5C\u4E3A\u201C\u7530\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF1F").set("frequentSkill", "retuntian").set("ai", function() {
          return true;
        }).forResult();
      } else {
        result = { bool: true };
      }
      if (!result.bool) {
        return;
      }
      const next = player.addToExpansion(card, "gain2");
      next.gaintag.add("tuntian");
      await next;
    },
    group: "tuntian_dist",
    locked: false,
    ai: {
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
  rebeige: {
    audio: "beige",
    audioname: ["re_caiwenji"],
    trigger: { global: "damageEnd" },
    filter(event, player) {
      return event.card && event.card.name == "sha" && event.source && event.player.classList.contains("dead") == false && player.countCards("he");
    },
    direct: true,
    checkx(event, player) {
      var att1 = get.attitude(player, event.player);
      var att2 = get.attitude(player, event.source);
      return att1 > 0 && att2 <= 0;
    },
    async content(event, trigger, player) {
      let result;
      const next = player.chooseToDiscard("he", get.prompt2("rebeige", trigger.player));
      const check = lib.skill.beige.checkx(trigger, player);
      next.set("ai", function(card) {
        if (_status.event.goon) {
          return 8 - get.value(card);
        }
        return 0;
      });
      next.set("logSkill", "rebeige");
      next.set("goon", check);
      result = await next.forResult();
      if (result.bool) {
        result = await trigger.player.judge().forResult();
      } else {
        return;
      }
      switch (result.suit) {
        case "heart":
          trigger.player.recover(trigger.num);
          break;
        case "diamond":
          trigger.player.draw(3);
          break;
        case "club":
          await trigger.source.chooseToDiscard("he", 2, true);
          break;
        case "spade":
          trigger.source.turnOver();
          break;
      }
    },
    ai: {
      expose: 0.3
    }
  },
  rexingshang: {
    audio: 2,
    audioname: ["v_caopi"],
    audioname2: { caoying: "lingren_xingshang" },
    trigger: { global: "die" },
    filter(event, player) {
      return player.isDamaged() || event.player.countCards("he") > 0;
    },
    direct: true,
    async content(event, trigger, player) {
      let result;
      const choice = [];
      if (player.isDamaged()) {
        choice.push("\u56DE\u590D\u4F53\u529B");
      }
      if (trigger.player.countCards("he")) {
        choice.push("\u83B7\u5F97\u724C");
      }
      choice.push("cancel2");
      result = await player.chooseControl(choice).set("prompt", get.prompt2("rexingshang")).set("ai", function() {
        if (choice.length == 2) {
          return 0;
        }
        if (get.value(trigger.player.getCards("he")) > 8) {
          return 1;
        }
        return 0;
      }).forResult();
      if (result.control != "cancel2") {
        player.logSkill(event.name, trigger.player);
        if (result.control == "\u83B7\u5F97\u724C") {
          const togain = trigger.player.getCards("he");
          await player.gain(togain, trigger.player, "giveAuto", "bySelf");
        } else {
          await player.recover();
        }
      }
    }
  },
  refangzhu: {
    audio: 2,
    trigger: {
      player: "damageEnd"
    },
    direct: true,
    async content(event, trigger, player) {
      let result;
      let next = player.chooseTarget(get.prompt2("refangzhu"), function(card, player2, target) {
        return player2 != target;
      });
      next.ai = function(target) {
        if (target.hasSkillTag("noturn")) {
          return 0;
        }
        var player2 = _status.event.player;
        if (get.attitude(_status.event.player, target) == 0) {
          return 0;
        }
        if (get.attitude(_status.event.player, target) > 0) {
          if (target.classList.contains("turnedover")) {
            return 1e3 - target.countCards("h");
          }
          if (player2.getDamagedHp() < 3) {
            return -1;
          }
          return 100 - target.countCards("h");
        } else {
          if (target.classList.contains("turnedover")) {
            return -1;
          }
          if (player2.getDamagedHp() >= 3) {
            return -1;
          }
          return 1 + target.countCards("h");
        }
      };
      result = await next.forResult();
      if (result.bool) {
        player.logSkill("refangzhu", result.targets);
        event.target = result.targets[0];
        if (player.isHealthy()) {
          result = { bool: false };
        } else {
          let next2 = event.target.chooseToDiscard("he", player.getDamagedHp());
          next2.set("ai", function(card) {
            var player2 = _status.event.player;
            if (player2.isTurnedOver() || _status.event.getTrigger().player.getDamagedHp() > 2) {
              return -1;
            }
            return player2.hp * player2.hp - get.value(card);
          });
          next2.set("prompt", "\u5F03\u7F6E" + get.cnNumber(player.getDamagedHp()) + "\u5F20\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B\u6216\u9009\u62E9\u4E0D\u5F03\u7F6E\uFF0C\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\u5E76\u6478" + get.cnNumber(player.getDamagedHp()) + "\u5F20\u724C\u3002");
          result = await next2.forResult();
        }
      } else {
        return;
      }
      if (result.bool) {
        await event.target.loseHp();
      } else {
        if (player.isDamaged()) {
          await event.target.draw(player.getDamagedHp()).forResult();
        }
        await event.target.turnOver().forResult();
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -1.5];
            }
            if (target.hp <= 1) {
              return;
            }
            if (!target.hasFriend()) {
              return;
            }
            var hastarget = false;
            var turnfriend = false;
            var players = game.filterPlayer();
            for (var i = 0; i < players.length; i++) {
              if (get.attitude(target, players[i]) < 0 && !players[i].isTurnedOver()) {
                hastarget = true;
              }
              if (get.attitude(target, players[i]) > 0 && players[i].isTurnedOver()) {
                hastarget = true;
                turnfriend = true;
              }
            }
            if (get.attitude(player, target) > 0 && !hastarget) {
              return;
            }
            if (turnfriend || target.hp == target.maxHp) {
              return [0.5, 1];
            }
            if (target.hp > 1) {
              return [1, 0.5];
            }
          }
        }
      }
    }
  },
  repolu: {
    audio: 1,
    trigger: {
      source: "dieAfter",
      player: "die"
    },
    forceDie: true,
    filter(event, player, name) {
      return name == "die" || player.isIn();
    },
    direct: true,
    async content(event, trigger, player) {
      let result;
      if (!player.storage.repolu) {
        player.storage.repolu = 0;
      }
      event.num = player.storage.repolu + 1;
      result = await player.chooseTarget([1, Infinity], get.prompt("repolu"), "\u4EE4\u4EFB\u610F\u540D\u89D2\u8272\u6478" + get.cnNumber(event.num) + "\u5F20\u724C").set("forceDie", true).set("ai", (target) => {
        return get.attitude(_status.event.player, target);
      }).forResult();
      if (result.bool) {
        player.storage.repolu++;
        result.targets.sortBySeat();
        player.logSkill("repolu", result.targets);
        await game.asyncDraw(result.targets, event.num);
      } else {
        return;
      }
      await game.delay();
    }
  },
  oljiuchi: {
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "jiu") {
          return Infinity;
        }
      }
    },
    audio: 2,
    enable: "chooseToUse",
    filterCard(card) {
      return get.suit(card) == "spade";
    },
    viewAs: { name: "jiu" },
    position: "hs",
    viewAsFilter(player) {
      return player.hasCard((card) => get.suit(card) == "spade", "hs");
    },
    prompt: "\u5C06\u4E00\u5F20\u9ED1\u6843\u624B\u724C\u5F53\u9152\u4F7F\u7528",
    check(cardx, player) {
      if (player && player == cardx.player) {
        return true;
      }
      if (_status.event.type == "dying") {
        return 1;
      }
      var player = _status.event.player;
      var shas = player.getCards("hs", function(card2) {
        return card2 != cardx && get.name(card2, player) == "sha";
      });
      if (!shas.length) {
        return -1;
      }
      if (shas.length > 1 && (player.getCardUsable("sha") > 1 || player.countCards("hs", "zhuge"))) {
        return 0;
      }
      shas.sort(function(a, b) {
        return get.order(b) - get.order(a);
      });
      var card = false;
      if (shas.length) {
        for (var i = 0; i < shas.length; i++) {
          if (shas[i] != cardx && lib.filter.filterCard(shas[i], player)) {
            card = shas[i];
            break;
          }
        }
      }
      if (card) {
        if (game.hasPlayer(function(current) {
          return get.attitude(player, current) < 0 && !current.hasShan() && current.hp + current.countCards("h", { name: ["tao", "jiu"] }) > 1 + (player.storage.jiu || 0) && player.canUse(card, current, true, true) && !current.hasSkillTag("filterDamage", null, {
            player,
            card,
            jiu: true
          }) && get.effect(current, card, player) > 0;
        })) {
          return 4 - get.value(cardx);
        }
      }
      return -1;
    },
    ai: {
      threaten: 1.5
    },
    trigger: { source: "damageEnd" },
    locked: false,
    forced: true,
    filter(event, player) {
      if (event.name == "chooseToUse") {
        return player.hasCard((card) => get.suit(card) == "spade", "hs");
      }
      return event.card && event.card.name == "sha" && event.getParent(2).jiu == true && !player.isTempBanned("benghuai");
    },
    async content(event, trigger, player) {
      player.logSkill("oljiuchi");
      player.tempBanSkill("benghuai");
    }
  },
  rezaiqi: {
    audio: 2,
    direct: true,
    filter(event, player) {
      return lib.skill.rezaiqi.count() > 0;
    },
    trigger: {
      player: "phaseJieshuBegin"
    },
    async content(event, trigger, player) {
      let result;
      result = await player.chooseTarget([1, lib.skill.rezaiqi.count()], get.prompt2("rezaiqi")).set("ai", function(target) {
        return get.attitude(_status.event.player, target);
      }).forResult();
      if (result.bool) {
        var targets = result.targets;
        targets.sortBySeat();
        player.line(targets, "fire");
        player.logSkill("rezaiqi", targets);
        event.targets = targets;
      } else {
        return;
      }
      while (event.targets.length) {
        event.current = event.targets.shift();
        if (player.isHealthy()) {
          result = { index: 0 };
        } else {
          result = await event.current.chooseControl().set("choiceList", ["\u6478\u4E00\u5F20\u724C", "\u4EE4" + get.translation(player) + "\u56DE\u590D1\u70B9\u4F53\u529B"]).set("ai", function() {
            if (get.attitude(event.current, player) > 0) {
              return 1;
            }
            return 0;
          }).forResult();
        }
        if (result.index == 1) {
          event.current.line(player);
          await player.recover(event.current);
        } else {
          await event.current.draw();
        }
        await game.delay();
      }
    },
    count: () => get.discarded().filter((card) => get.color(card) === "red").length
  }
};
const translates = {
  re_zhangliao: "\u754C\u5F20\u8FBD",
  re_zhangliao_prefix: "\u754C",
  re_simayi: "\u754C\u53F8\u9A6C\u61FF",
  re_simayi_prefix: "\u754C",
  re_xuzhu: "\u754C\u8BB8\u891A",
  re_xuzhu_prefix: "\u754C",
  re_xiahoudun: "\u754C\u590F\u4FAF\u60C7",
  re_xiahoudun_prefix: "\u754C",
  re_lvmeng: "\u754C\u5415\u8499",
  re_lvmeng_prefix: "\u754C",
  re_zhouyu: "\u754C\u5468\u745C",
  re_zhouyu_prefix: "\u754C",
  re_luxun: "\u754C\u9646\u900A",
  re_luxun_prefix: "\u754C",
  re_zhaoyun: "\u754C\u8D75\u4E91",
  re_zhaoyun_prefix: "\u754C",
  re_guanyu: "\u754C\u5173\u7FBD",
  re_guanyu_prefix: "\u754C",
  re_zhangfei: "\u754C\u5F20\u98DE",
  re_zhangfei_prefix: "\u754C",
  re_machao: "\u754C\u9A6C\u8D85",
  re_machao_prefix: "\u754C",
  re_caocao: "\u754C\u66F9\u64CD",
  re_caocao_prefix: "\u754C",
  re_guojia: "\u754C\u90ED\u5609",
  re_guojia_prefix: "\u754C",
  re_lvbu: "\u754C\u5415\u5E03",
  re_lvbu_prefix: "\u754C",
  re_huanggai: "\u754C\u9EC4\u76D6",
  re_huanggai_prefix: "\u754C",
  re_daqiao: "\u754C\u5927\u4E54",
  re_daqiao_prefix: "\u754C",
  re_ganning: "\u754C\u7518\u5B81",
  re_ganning_prefix: "\u754C",
  re_huatuo: "\u754C\u534E\u4F57",
  re_huatuo_prefix: "\u754C",
  re_liubei: "\u754C\u5218\u5907",
  re_liubei_prefix: "\u754C",
  re_diaochan: "\u754C\u8C82\u8749",
  re_diaochan_prefix: "\u754C",
  re_huangyueying: "\u754C\u9EC4\u6708\u82F1",
  re_huangyueying_prefix: "\u754C",
  re_sunquan: "\u754C\u5B59\u6743",
  re_sunquan_prefix: "\u754C",
  re_sunshangxiang: "\u754C\u5B59\u5C1A\u9999",
  re_sunshangxiang_prefix: "\u754C",
  re_zhugeliang: "\u754C\u8BF8\u845B\u4EAE",
  re_zhugeliang_prefix: "\u754C",
  re_zhenji: "\u754C\u7504\u5B93",
  re_zhenji_prefix: "\u754C",
  re_huaxiong: "\u754C\u534E\u96C4",
  re_huaxiong_prefix: "\u754C",
  ol_sp_zhugeliang: "\u754C\u5367\u9F99",
  ol_sp_zhugeliang_prefix: "\u754C",
  re_zhangjiao: "\u754C\u5F20\u89D2",
  re_zhangjiao_prefix: "\u754C",
  re_sunce: "\u754C\u5B59\u7B56",
  re_sunce_prefix: "\u754C",
  ol_yuanshao: "\u754C\u8881\u7ECD",
  ol_yuanshao_prefix: "\u754C",
  ol_liushan: "\u754C\u5218\u7985",
  ol_liushan_prefix: "\u754C",
  olfangquan: "\u653E\u6743",
  olfangquan_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u524D\uFF0C\u4F60\u53EF\u4EE5\u8DF3\u8FC7\u6B64\u9636\u6BB5\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408\u3002",
  olruoyu: "\u82E5\u611A",
  olruoyu_info: "\u4E3B\u516C\u6280\uFF0C\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u5C11\uFF0C\u5219\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u5C06\u4F53\u529B\u56DE\u590D\u81F33\u70B9\uFF0C\u7136\u540E\u83B7\u5F97\u6280\u80FD\u3016\u601D\u8700\u3017\u548C\u3016\u6FC0\u5C06\u3017\u3002",
  sishu: "\u601D\u8700",
  sishu_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u672C\u5C40\u6E38\u620F\u5185\u3010\u4E50\u4E0D\u601D\u8700\u3011\u7684\u5224\u5B9A\u6548\u679C\u53CD\u8F6C\u3002",
  olluanji: "\u4E71\u51FB",
  olluanji_info: "\u4F60\u53EF\u4EE5\u5C06\u4E24\u5F20\u82B1\u8272\u76F8\u540C\u7684\u624B\u724C\u5F53\u505A\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u4F7F\u7528\u3002\u5F53\u4F60\u4F7F\u7528\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u9009\u62E9\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4E3A\u6B64\u724C\u51CF\u5C11\u4E00\u4E2A\u76EE\u6807\u3002",
  olluanji_remove: "\u4E71\u51FB",
  olxueyi: "\u8840\u88D4",
  olxueyi_info: "\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F972X\u4E2A\u201C\u88D4\u201D\u6807\u8BB0\uFF08X\u4E3A\u573A\u4E0A\u7FA4\u52BF\u529B\u89D2\u8272\u7684\u6570\u76EE\uFF09\u3002\u2461\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u4E2A\u201C\u88D4\u201D\u6807\u8BB0\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002\u2462\u4F60\u7684\u624B\u724C\u4E0A\u9650+Y\uFF08Y\u4E3A\u201C\u88D4\u201D\u6807\u8BB0\u6570\uFF09\u3002",
  olxueyi_draw: "\u8840\u88D4",
  olhunzi: "\u9B42\u59FF",
  olhunzi_info: "\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A1\uFF0C\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u83B7\u5F97\u6280\u80FD\u3016\u82F1\u59FF\u3017\u548C\u3016\u82F1\u9B42\u3017\uFF1B\u672C\u56DE\u5408\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  olzhiba: "\u5236\u9738",
  olzhiba_info: "\u4E3B\u516C\u6280\uFF0C\u5176\u4ED6\u5434\u52BF\u529B\u7684\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5176\u53EF\u4EE5\u4E0E\u4F60\u62FC\u70B9\uFF08\u4F60\u53EF\u62D2\u7EDD\u6B64\u62FC\u70B9\uFF09\uFF1B\u4F60\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u548C\u4E00\u540D\u5434\u52BF\u529B\u89D2\u8272\u62FC\u70B9\uFF1A\u82E5\u5176\u6CA1\u8D62\uFF0C\u4F60\u83B7\u5F97\u4E24\u5F20\u62FC\u70B9\u724C\u3002",
  olzhiba2: "\u5236\u9738",
  xinleiji: "\u96F7\u51FB",
  xinleiji_misa: "\u96F7\u51FB",
  xinguidao: "\u9B3C\u9053",
  xinleiji_info: "\u2460\u5F53\u4F60\u4F7F\u7528\u3010\u95EA\u3011\u6216\u3010\u95EA\u7535\u3011\uFF0C\u6216\u6253\u51FA\u3010\u95EA\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u5224\u5B9A\u3002\u2461\u5F53\u4F60\u7684\u5224\u5B9A\u7684\u5224\u5B9A\u724C\u751F\u6548\u540E\uFF0C\u82E5\u7ED3\u679C\u4E3A\uFF1A\u9ED1\u6843\uFF0C\u4F60\u53EF\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62102\u70B9\u96F7\u7535\u4F24\u5BB3\uFF1B\u6885\u82B1\uFF1A\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u53EF\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3\u3002",
  xinleiji_append: '<span style="font-family:yuanli">\u4E0D\u80FD\u89E6\u53D1\u3016\u96F7\u51FB\u3017\u7684\u5224\u5B9A\uFF1A\u3016\u66B4\u8650\u3017\u3001\u3016\u52A9\u796D\u3017\u3001<br>\u3016\u5F18\u4EEA\u3017\u3001\u3016\u5B64\u5F71\u3017\u3002</span>',
  xinleiji_faq: "\u4E0D\u80FD\u89E6\u53D1\u3016\u96F7\u51FB\u3017\u7684\u5224\u5B9A",
  xinleiji_faq_info: "<br>\u8463\u5353/\u754C\u8463\u5353\u3016\u66B4\u8650\u3017<br>\u9EC4\u5DFE\u96F7\u4F7F\u3016\u52A9\u796D\u3017<br>\u7F8A\u5FBD\u745C\u3016\u5F18\u4EEA\u3017<br>\u9E23\u6FD1\u767D\u7FBD\u3016\u5B64\u5F71\u3017",
  xinguidao_info: "\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u6253\u51FA\u4E00\u5F20\u9ED1\u8272\u724C\u4F5C\u4E3A\u5224\u5B9A\u724C\u5E76\u83B7\u5F97\u539F\u5224\u5B9A\u724C\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u6253\u51FA\u7684\u724C\u4E3A\u9ED1\u68432-9\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  xinhuangtian: "\u9EC4\u5929",
  xinhuangtian2: "\u9EC4\u5929",
  xinhuangtian_info: "\u4E3B\u516C\u6280\u3002\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u8BE5\u89D2\u8272\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u4E00\u5F20\u3010\u95EA\u3011\u6216\u9ED1\u6843\u624B\u724C\u3002",
  reqiangxi: "\u5F3A\u88AD",
  reqiangxi_info: "\u51FA\u724C\u9636\u6BB5\u5BF9\u6BCF\u540D\u5176\u4ED6\u89D2\u8272\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1. \u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u5BF9\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B2. \u5F03\u7F6E\u4E00\u5F20\u6B66\u5668\u724C\u5E76\u5BF9\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  rehuoji: "\u706B\u8BA1",
  rehuoji_info: "\u4F60\u53EF\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u4F5C\u3010\u706B\u653B\u3011\u4F7F\u7528\u3002",
  rekanpo: "\u770B\u7834",
  rekanpo_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u4F5C\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528\u3002",
  reshuangxiong: "\u53CC\u96C4",
  reshuangxiong1: "\u53CC\u96C4",
  reshuangxiong2: "\u53CC\u96C4",
  reshuangxiong_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u653E\u5F03\u6478\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E24\u5F20\u724C\u5E76\u9009\u62E9\u83B7\u5F97\u5176\u4E2D\u7684\u4E00\u5F20\u3002\u7136\u540E\uFF0C\u4F60\u672C\u56DE\u5408\u5185\u53EF\u4EE5\u5C06\u4E0E\u6B64\u724C\u989C\u8272\u4E0D\u540C\u7684\u4E00\u5F20\u624B\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528\u3002\u5F53\u4F60\u53D7\u5230\u6B64\u3010\u51B3\u6597\u3011\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5BF9\u65B9\u4E8E\u6B64\u51B3\u6597\u4E2D\u6253\u51FA\u7684\u6240\u6709\u3010\u6740\u3011\u3002",
  reguanxing: "\u89C2\u661F",
  reguanxing_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u7684\u4E94\u5F20\u724C\uFF08\u5B58\u6D3B\u89D2\u8272\u5C0F\u4E8E4\u65F6\u6539\u4E3A\u4E09\u5F20\uFF09\uFF0C\u5E76\u5C06\u5176\u4EE5\u4EFB\u610F\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u9876\u6216\u724C\u5806\u5E95\uFF0C\u82E5\u4F60\u5C06\u3016\u89C2\u661F\u3017\u7684\u724C\u90FD\u653E\u5728\u4E86\u724C\u5806\u5E95\uFF0C\u5219\u4F60\u53EF\u4EE5\u5728\u7ED3\u675F\u9636\u6BB5\u518D\u6B21\u53D1\u52A8\u3016\u89C2\u661F\u3017\u3002",
  reluoshen: "\u6D1B\u795E",
  reluoshen_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E3A\u9ED1\u8272\u5219\u83B7\u5F97\u6B64\u5224\u5B9A\u724C\uFF0C\u4E14\u53EF\u91CD\u590D\u6B64\u6D41\u7A0B\u76F4\u5230\u51FA\u73B0\u7EA2\u8272\u7684\u5224\u5B9A\u7ED3\u679C\u3002\u4F60\u901A\u8FC7\u3016\u6D1B\u795E\u3017\u5F97\u5230\u7684\u724C\u4E0D\u8BA1\u5165\u5F53\u524D\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650\u3002",
  reluoshen_info_guozhan: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u4E3A\u9ED1\u8272\u5219\u53EF\u4EE5\u7EE7\u7EED\u5224\u5B9A\uFF0C\u76F4\u5230\u51FA\u73B0\u7EA2\u8272\u3002\u7136\u540E\u4F60\u83B7\u5F97\u6240\u6709\u9ED1\u8272\u7684\u5224\u5B9A\u724C\u3002\u4F60\u901A\u8FC7\u3016\u6D1B\u795E\u3017\u5F97\u5230\u7684\u724C\u4E0D\u8BA1\u5165\u5F53\u524D\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650\uFF08\u7ED3\u679C\u4E3A\u9ED1\u8272\u7684\u5224\u5B9A\u724C\u4E8E\u6B64\u8FC7\u7A0B\u4E2D\u4E0D\u4F1A\u8FDB\u5165\u5F03\u724C\u5806\uFF09\u3002",
  rejieyin: "\u7ED3\u59FB",
  rejieyin_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u7537\u6027\u89D2\u8272\u5E76\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u6216\u5C06\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u5176\u88C5\u5907\u533A\uFF0C\u4F60\u4E0E\u5176\u4F53\u529B\u8F83\u9AD8\u7684\u89D2\u8272\u6478\u4E00\u5F20\u724C\uFF0C\u4F53\u529B\u503C\u8F83\u4F4E\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  rebiyue: "\u95ED\u6708",
  rebiyue_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u82E5\u4F60\u6CA1\u6709\u624B\u724C\uFF0C\u5219\u6539\u4E3A\u6478\u4E24\u5F20\u724C\u3002",
  rejizhi: "\u96C6\u667A",
  rejizhi_info: "\u5F53\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u4E3A\u57FA\u672C\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E4B\uFF0C\u7136\u540E\u4EE4\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+1\u3002",
  reqicai: "\u5947\u624D",
  reqicai_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u65E0\u8DDD\u79BB\u9650\u5236\uFF0C\u4F60\u88C5\u5907\u533A\u5185\u7684\u9632\u5177\u724C\u548C\u5B9D\u7269\u724C\u4E0D\u80FD\u88AB\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E\u3002",
  rezhiheng: "\u5236\u8861",
  rezhiheng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u5E76\u6478\u7B49\u91CF\u7684\u724C\uFF0C\u82E5\u4F60\u5728\u53D1\u52A8\u3016\u5236\u8861\u3017\u65F6\u5F03\u7F6E\u4E86\u6240\u6709\u624B\u724C\uFF0C\u5219\u4F60\u591A\u6478\u4E00\u5F20\u724C\u3002",
  rejiuyuan: "\u6551\u63F4",
  rejiuyuan_info: "\u4E3B\u516C\u6280\uFF0C\u5176\u4ED6\u5434\u52BF\u529B\u89D2\u8272\u4E8E\u5176\u56DE\u5408\u5185\u56DE\u590D\u4F53\u529B\u65F6\uFF0C\u82E5\u5176\u4F53\u529B\u503C\u5927\u4E8E\u7B49\u4E8E\u4F60\uFF0C\u5219\u8BE5\u89D2\u8272\u53EF\u4EE5\u6539\u4E3A\u4EE4\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u5176\u6478\u4E00\u5F20\u724C\u3002",
  new_yajiao: "\u6DAF\u89D2",
  new_yajiao_info: "\u6BCF\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u4F7F\u7528\u6216\u6253\u51FA\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\uFF0C\u5E76\u5C06\u5176\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\u3002\u82E5\u6B64\u724C\u4E0E\u4F60\u6B64\u6B21\u4F7F\u7528\u6216\u6253\u51FA\u7684\u724C\u7C7B\u522B\u4E0D\u540C\uFF0C\u5219\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
  new_liyu: "\u5229\u9A6D",
  new_liyu_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u4E0D\u4E3A\u88C5\u5907\u724C\uFF0C\u5219\u5176\u6478\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u4E3A\u88C5\u5907\u724C\uFF0C\u5219\u89C6\u4E3A\u4F60\u5BF9\u5176\u9009\u62E9\u7684\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\u3002",
  new_retuxi: "\u7A81\u88AD",
  new_retuxi_info: "\u6478\u724C\u9636\u6BB5\u6478\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C11\u6478\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u7B49\u91CF\u7684\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\u3002",
  new_retuxi_info_guozhan: "\u6478\u724C\u9636\u6BB5\u6478\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C11\u6478\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u7B49\u91CF\u7684\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\u3002",
  reyiji_tag: "\u5DF2\u5206\u914D",
  new_reyiji: "\u9057\u8BA1",
  new_reyiji_info: "\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u53EF\u4EE5\u5C06\u81F3\u591A\u4E24\u5F20\u624B\u724C\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\u3002",
  new_rejianxiong: "\u5978\u96C4",
  new_rejianxiong_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u7684\u724C\u5E76\u6478\u4E00\u5F20\u724C\u3002",
  new_reluoyi: "\u88F8\u8863",
  new_reluoyi_info: "\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E09\u5F20\u724C\u3002\u7136\u540E\uFF0C\u4F60\u53EF\u4EE5\u653E\u5F03\u6478\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u83B7\u5F97\u5176\u4E2D\u7684\u57FA\u672C\u724C\u3001\u6B66\u5668\u724C\u548C\u3010\u51B3\u6597\u3011\uFF0C\u4E14\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\uFF0C\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002\u5426\u5219\uFF0C\u4F60\u5C06\u8FD9\u4E9B\u724C\u7F6E\u5165\u5F03\u724C\u5806\u3002",
  new_rewusheng: "\u6B66\u5723",
  new_rewusheng_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002\u4F60\u4F7F\u7528\u7684\u65B9\u7247\u3010\u6740\u3011\u6CA1\u6709\u8DDD\u79BB\u9650\u5236\u3002",
  new_yijue: "\u4E49\u7EDD",
  new_yijue_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u4EE4\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u5C55\u793A\u4E00\u5F20\u624B\u724C\u3002\u82E5\u6B64\u724C\u4E3A\u9ED1\u8272\uFF0C\u5219\u8BE5\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C\uFF0C\u975E\u9501\u5B9A\u6280\u5931\u6548\u4E14\u53D7\u5230\u6765\u81EA\u4F60\u7684\u7EA2\u6843\u3010\u6740\u3011\u7684\u4F24\u5BB3+1\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002\u82E5\u6B64\u724C\u4E3A\u7EA2\u8272\uFF0C\u5219\u4F60\u53EF\u4EE5\u83B7\u5F97\u6B64\u724C\uFF0C\u5E76\u53EF\u4EE5\u4EE4\u5176\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  new_repaoxiao: "\u5486\u54EE",
  new_repaoxiao_info: "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6CA1\u6709\u6570\u91CF\u9650\u5236\u3002\u82E5\u4F60\u4E8E\u6B64\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u8FC7\u3010\u6740\u3011\uFF0C\u5219\u4F60\u672C\u56DE\u5408\u5185\u4F7F\u7528\u3010\u6740\u3011\u6CA1\u6709\u8DDD\u79BB\u9650\u5236\u3002",
  new_tishen: "\u66FF\u8EAB",
  new_tishen_info: "\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4F60\u6240\u6709\u7684\u9526\u56CA\u724C\u4E0E\u5750\u9A91\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\uFF0C\u5F53\u4E00\u5F20\u3010\u6740\u3011\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u4F60\u662F\u6B64\u724C\u76EE\u6807\u4E14\u4F60\u672A\u53D7\u5230\u6B64\u724C\u4F24\u5BB3\uFF0C\u4F60\u83B7\u5F97\u6B64\u724C\u5BF9\u5E94\u7684\u6240\u6709\u5B9E\u4F53\u724C\u3002",
  new_tishen2: "\u66FF\u8EAB",
  new_tishen2_info: "",
  new_qingjian: "\u6E05\u4FED",
  new_qingjian_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u4E8E\u6478\u724C\u9636\u6BB5\u5916\u5F97\u5230\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4EFB\u610F\u5F20\u724C\u5E76\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u7136\u540E\uFF0C\u5F53\u524D\u56DE\u5408\u89D2\u8272\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u4F60\u7ED9\u51FA\u7684\u724C\u4E2D\u5305\u542B\u7684\u7C7B\u522B\u6570\uFF09\u3002",
  qingjian_add: "\u6E05\u4FED",
  qingjian_add_info: "",
  new_reqingnang: "\u9752\u56CA",
  new_reqingnang_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u4EE4\u4E00\u540D\u672C\u56DE\u5408\u5185\u672A\u6210\u4E3A\u8FC7\u3016\u9752\u56CA\u3017\u7684\u76EE\u6807\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u82E5\u4F60\u5F03\u7F6E\u7684\u662F\u9ED1\u8272\u724C\uFF0C\u5219\u4F60\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u53D1\u52A8\u3016\u9752\u56CA\u3017\u3002",
  new_reyaowu: "\u8000\u6B66",
  new_reyaowu_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u6B64\u3010\u6740\u3011\u4E3A\u7EA2\u8272\uFF0C\u8BE5\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u6478\u4E00\u5F20\u724C\u3002\u5426\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  reyaowu: "\u8000\u6B66",
  reyaowu_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u724C\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u82E5\u6B64\u724C\u4E3A\u7EA2\u8272\uFF0C\u5219\u4F24\u5BB3\u6765\u6E90\u6478\u4E00\u5F20\u724C\uFF1B\u5426\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  reqingguo: "\u503E\u56FD",
  reqingguo_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u505A\u3010\u95EA\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002",
  qinxue: "\u52E4\u5B66",
  retuxi: "\u7A81\u88AD",
  reluoyi: "\u88F8\u8863",
  reluoyi2: "\u88F8\u8863",
  reganglie: "\u521A\u70C8",
  qingjian: "\u6E05\u4FED",
  reyingzi: "\u82F1\u59FF",
  refanjian: "\u53CD\u95F4",
  refanjian_card: "\u5F03\u724C",
  refanjian_hp: "\u5931\u53BB\u4F53\u529B",
  reqianxun: "\u8C26\u900A",
  reqianxun2: "\u8C26\u900A",
  relianying: "\u8FDE\u8425",
  retishen: "\u66FF\u8EAB",
  retishen2: "\u66FF\u8EAB",
  reyajiao: "\u6DAF\u89D2",
  rejianxiong: "\u5978\u96C4",
  rejianxiong_mopai: "\u6478\u724C",
  rejianxiong_napai: "\u62FF\u724C",
  reyiji: "\u9057\u8BA1",
  reyiji2: "\u9057\u8BA1",
  yijue: "\u4E49\u7EDD",
  yijue2: "\u4E49\u7EDD",
  retieji: "\u94C1\u9A91",
  refankui: "\u53CD\u9988",
  reyicong: "\u4E49\u4ECE",
  qiaomeng: "\u8DAB\u731B",
  rekurou: "\u82E6\u8089",
  zhaxiang: "\u8BC8\u964D",
  zhaxiang2: "\u8BC8\u964D",
  zhuhai: "\u8BDB\u5BB3",
  qianxin: "\u6F5C\u5FC3",
  jianyan: "\u8350\u8A00",
  reguicai: "\u9B3C\u624D",
  xunxun: "\u6042\u6042",
  wangxi: "\u5FD8\u9699",
  reguose: "\u56FD\u8272",
  fenwei: "\u594B\u5A01",
  chulao: "\u9664\u75A0",
  liyu: "\u5229\u9A6D",
  rerende: "\u4EC1\u5FB7",
  rerende_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u81F3\u5C11\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u4E8E\u6B64\u9636\u6BB5\u5185\u4E0D\u80FD\u518D\u4EE5\u6B64\u6CD5\u4EA4\u7ED9\u8BE5\u89D2\u8272\u724C\uFF1B\u82E5\u4F60\u4E8E\u6B64\u9636\u6BB5\u5185\u7ED9\u51FA\u7684\u724C\u9996\u6B21\u8FBE\u5230\u4E24\u5F20\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\u3002",
  liyu_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u8BE5\u89D2\u8272\u53EF\u4EE4\u4F60\u83B7\u5F97\u5176\u4E00\u5F20\u724C\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u5219\u89C6\u4E3A\u4F60\u5BF9\u5176\u9009\u62E9\u7684\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\u3002",
  xunxun_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u7684\u56DB\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u5176\u4E2D\u7684\u4E24\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u5E76\u5C06\u5176\u4F59\u7684\u724C\u4EE5\u4EFB\u610F\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u5E95\u3002",
  wangxi_info: "\u6BCF\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u540E\uFF0C\u6216\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u76841\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4E0E\u8BE5\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002",
  reguose_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u5C06\u4E00\u5F20\u65B9\u7247\u82B1\u8272\u724C\u5F53\u505A\u3010\u4E50\u4E0D\u601D\u8700\u3011\u4F7F\u7528\uFF1B\u6216\u5F03\u7F6E\u4E00\u5F20\u65B9\u7247\u82B1\u8272\u724C\u5E76\u5F03\u7F6E\u573A\u4E0A\u7684\u4E00\u5F20\u3010\u4E50\u4E0D\u601D\u8700\u3011\u3002\u9009\u62E9\u5B8C\u6210\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  fenwei_info: "\u9650\u5B9A\u6280\uFF0C\u5F53\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u7684\u9526\u56CA\u724C\u6307\u5B9A\u4E86\u81F3\u5C11\u4E24\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6B64\u724C\u5BF9\u5176\u4E2D\u4EFB\u610F\u540D\u89D2\u8272\u65E0\u6548\u3002",
  chulao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u82E5\u4F60\u6709\u724C\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4EFB\u610F\u540D\u52BF\u529B\u5404\u4E0D\u76F8\u540C\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u5F03\u7F6E\u4F60\u548C\u8FD9\u4E9B\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C\u3002\u7136\u540E\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u9ED1\u6843\u724C\u7684\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002",
  reguicai_info: "\u5728\u4EFB\u610F\u89D2\u8272\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u6253\u51FA\u4E00\u5F20\u724C\u4EE3\u66FF\u4E4B\u3002",
  zhuhai_info: "\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u8BE5\u89D2\u8272\u672C\u56DE\u5408\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  qianxin_info: "\u89C9\u9192\u6280\uFF0C\u5F53\u4F60\u9020\u6210\u4E00\u6B21\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u4F60\u987B\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u5E76\u83B7\u5F97\u6280\u80FD\u3016\u8350\u8A00\u3017\u3002",
  jianyan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u58F0\u660E\u4E00\u79CD\u724C\u7684\u7C7B\u522B\u6216\u989C\u8272\uFF0C\u5E76\u4EAE\u51FA\u724C\u5E93\u4E2D\u7B2C\u4E00\u5F20\u7B26\u5408\u4F60\u58F0\u660E\u7684\u724C\uFF0C\u7136\u540E\u4F60\u4EE4\u4E00\u540D\u7537\u6027\u89D2\u8272\u83B7\u5F97\u6B64\u724C\u3002",
  rekurou_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  zhaxiang_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u540E\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\u3002\u7136\u540E\u82E5\u6B64\u65F6\u662F\u4F60\u7684\u51FA\u724C\u9636\u6BB5\uFF0C\u5219\u4F60\u672C\u56DE\u5408\u83B7\u5F97\u6B64\u4E0B\u6548\u679C\uFF1A\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\uFF0C\u4F7F\u7528\u7EA2\u8272\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u4E0D\u80FD\u88AB\u3010\u95EA\u3011\u54CD\u5E94\u3002",
  qiaomeng_info: "\u5F53\u4F60\u4F7F\u7528\u9ED1\u8272\u3010\u6740\u3011\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u8BE5\u89D2\u8272\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\uFF0C\u82E5\u6B64\u724C\u662F\u5750\u9A91\u724C\uFF0C\u4F60\u4E8E\u6B64\u724C\u7F6E\u5165\u5F03\u724C\u5806\u540E\u83B7\u5F97\u4E4B\u3002",
  reyicong_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB\u65F6-1\u3002\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E0D\u5927\u4E8E2\uFF0C\u5219\u5176\u4ED6\u89D2\u8272\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB\u65F6+1\u3002",
  refankui_info: "\u6BCF\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4F24\u5BB3\u6765\u6E90\u7684\u4E00\u5F20\u724C\u3002",
  retieji_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\u5E76\u4EE4\u8BE5\u89D2\u8272\u7684\u975E\u9501\u5B9A\u6280\u5931\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF0C\u9664\u975E\u8BE5\u89D2\u8272\u4EA4\u7ED9\u4F60\u4E00\u5F20\u4E0E\u5224\u5B9A\u7ED3\u679C\u82B1\u8272\u76F8\u540C\u7684\u724C\uFF0C\u5426\u5219\u4E0D\u80FD\u4F7F\u7528\u3010\u95EA\u3011\u62B5\u6D88\u6B64\u3010\u6740\u3011\u4E14\u6B64\u3010\u6740\u3011\u4F24\u5BB3+1\u3002",
  yijue_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\uFF0C\u82E5\u4F60\u8D62\uFF0C\u5219\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF0C\u8BE5\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C\u4E14\u5176\u975E\u9501\u5B9A\u6280\u5931\u6548\uFF0C\u82E5\u4F60\u6CA1\u8D62\uFF0C\u4F60\u53EF\u4EE4\u8BE5\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  reyiji_info: "\u6BCF\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\u3002\u7136\u540E\u4F60\u53EF\u4EE5\u5728\u81F3\u591A\u4E24\u540D\u89D2\u8272\u7684\u6B66\u5C06\u724C\u65C1\u8FB9\u5206\u522B\u6263\u7F6E\u81F3\u591A\u4E24\u5F20\u624B\u724C\uFF0C\u8FD9\u4E9B\u89D2\u8272\u7684\u4E0B\u4E2A\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u8BE5\u89D2\u8272\u83B7\u5F97\u5176\u6B66\u5C06\u724C\u65C1\u7684\u8FD9\u4E9B\u724C\u3002",
  rejianxiong_info: "\u6BCF\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u7684\u724C\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002",
  reyajiao_info: "\u6BCF\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u624B\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\uFF0C\u82E5\u6B64\u724C\u4E0E\u4F60\u6B64\u6B21\u4F7F\u7528\u6216\u6253\u51FA\u7684\u724C\u7C7B\u522B\u76F8\u540C\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E4B\u4EA4\u7ED9\u4EFB\u610F\u4E00\u540D\u89D2\u8272\uFF1B\u82E5\u4E0D\u540C\u5219\u4F60\u53EF\u4EE5\u5C06\u4E4B\u7F6E\u5165\u5F03\u724C\u5806\u3002",
  retishen_info: "\u9650\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4F53\u529B\u56DE\u590D\u81F3\u7B49\u540C\u4E8E\u4F60\u4E0A\u56DE\u5408\u7ED3\u675F\u65F6\u7684\u4F53\u529B\u503C\uFF0C\u7136\u540E\u4F60\u6BCF\u4EE5\u6B64\u6CD5\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u4FBF\u6478\u4E00\u5F20\u724C\u3002",
  reqianxun_info: "\u6BCF\u5F53\u4E00\u5F20\u5EF6\u65F6\u7C7B\u9526\u56CA\u724C\u6216\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u7684\u666E\u901A\u9526\u56CA\u724C\u751F\u6548\u65F6\uFF0C\u82E5\u4F60\u662F\u6B64\u724C\u7684\u552F\u4E00\u76EE\u6807\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u624B\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u83B7\u5F97\u4F60\u6B66\u5C06\u724C\u4E0A\u7684\u6240\u6709\u724C\u3002",
  relianying_info: "\u5F53\u4F60\u5931\u53BB\u6700\u540E\u7684\u624B\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u81F3\u591AX\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\uFF08X\u4E3A\u4F60\u6B64\u6B21\u5931\u53BB\u7684\u624B\u724C\u6570\uFF09\u3002",
  reyingzi_info: "\u9501\u5B9A\u6280\uFF0C\u6478\u724C\u9636\u6BB5\u6478\u724C\u65F6\uFF0C\u4F60\u989D\u5916\u6478\u4E00\u5F20\u724C\uFF1B\u4F60\u7684\u624B\u724C\u4E0A\u9650\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u3002",
  refanjian_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u624B\u724C\u5E76\u5C06\u6B64\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u7136\u540E\u8BE5\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u5C55\u793A\u5176\u624B\u724C\u5E76\u5F03\u7F6E\u6240\u6709\u4E0E\u6B64\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  qingjian_info: "\u6BCF\u5F53\u4F60\u4E8E\u6478\u724C\u9636\u6BB5\u5916\u5F97\u5230\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u5176\u4E2D\u4EFB\u610F\u724C\u4EE5\u4EFB\u610F\u987A\u5E8F\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\uFF0C\u6BCF\u56DE\u5408\u6700\u591A\u53D1\u52A8\u56DB\u6B21\u3002",
  qinxue_info: "\u89C9\u9192\u6280\u3002\u51C6\u5907\u9636\u6BB5\u6216\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u51CF\u4F53\u529B\u503C\u5927\u4E8E1\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u6478\u4E24\u5F20\u724C\uFF0C\u83B7\u5F97\u6280\u80FD\u3016\u653B\u5FC3\u3017\u3002",
  retuxi_info: "\u6478\u724C\u9636\u6BB5\u6478\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C11\u6478\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u9009\u62E9\u7B49\u91CF\u7684\u624B\u724C\u6570\u5927\u4E8E\u6216\u7B49\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u83B7\u5F97\u8FD9\u4E9B\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\u3002",
  reluoyi_info: "\u4F60\u53EF\u4EE5\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\uFF0C\u7136\u540E\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E09\u5F20\u724C\uFF0C\u83B7\u5F97\u5176\u4E2D\u7684\u57FA\u672C\u724C\u3001\u6B66\u5668\u724C\u548C\u3010\u51B3\u6597\u3011\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\uFF0C\u4F60\u4E3A\u4F24\u5BB3\u6765\u6E90\u7684\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\u9020\u6210\u7684\u4F24\u5BB3+1\u3002",
  reganglie_info: "\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E3A\uFF1A\u7EA2\u8272\uFF0C\u4F60\u5BF9\u4F24\u5BB3\u6765\u6E90\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u9ED1\u8272\uFF0C\u4F60\u5F03\u7F6E\u4F24\u5BB3\u6765\u6E90\u4E00\u5F20\u724C\u3002",
  reganglie_info_guozhan: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E3A\uFF1A\u7EA2\u8272\uFF0C\u4F60\u5BF9\u4F24\u5BB3\u6765\u6E90\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u9ED1\u8272\uFF0C\u4F60\u5F03\u7F6E\u4F24\u5BB3\u6765\u6E90\u4E00\u5F20\u724C\u3002",
  botu: "\u535A\u56FE",
  botu_info: "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u7684\u724C\u5305\u542B\u56DB\u79CD\u82B1\u8272\uFF0C\u5219\u4F60\u53EF\u4EE5\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408\u3002",
  rebotu: "\u535A\u56FE",
  rebotu_info: "\u6BCF\u8F6E\u9650X\u6B21\u3002\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u672C\u56DE\u5408\u5185\u7F6E\u5165\u5F03\u724C\u5806\u7684\u724C\u4E2D\u5305\u542B\u81F3\u5C11\u56DB\u79CD\u82B1\u8272\uFF0C\u5219\u4F60\u53EF\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408\u3002\uFF08X\u4E3A\u5B58\u6D3B\u89D2\u8272\u6570\u4E14\u81F3\u591A\u4E3A3\uFF09",
  xin_yuji: "\u754C\u4E8E\u5409",
  xin_yuji_prefix: "\u754C",
  re_zuoci: "\u754C\u5DE6\u6148",
  re_zuoci_prefix: "\u754C",
  reguhuo: "\u86CA\u60D1",
  reguhuo_info: "\u6BCF\u540D\u89D2\u8272\u7684\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6263\u7F6E\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\u6216\u6253\u51FA\u3002\u5176\u4ED6\u89D2\u8272\u540C\u65F6\u9009\u62E9\u662F\u5426\u8D28\u7591\u3002\u7136\u540E\uFF0C\u4F60\u5C55\u793A\u6B64\u724C\u3002\u82E5\u6709\u8D28\u7591\u7684\u89D2\u8272\uFF1A\u82E5\u6B64\u724C\u4E3A\u5047\uFF0C\u5219\u6B64\u724C\u4F5C\u5E9F\uFF0C\u4E14\u6240\u6709\u8D28\u7591\u8005\u5404\u6478\u4E00\u5F20\u724C\uFF1B\u4E3A\u771F\uFF0C\u5219\u6240\u6709\u8D28\u7591\u89D2\u8272\u4E8E\u6B64\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\u4F9D\u6B21\u5F03\u7F6E\u4E00\u5F20\u724C\u6216\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u5E76\u83B7\u5F97\u6280\u80FD\u3016\u7F20\u6028\u3017\u3002",
  rechanyuan: "\u7F20\u6028",
  rechanyuan_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4E0D\u80FD\u4E8E\u3016\u86CA\u60D1\u3017\u7684\u7ED3\u7B97\u6D41\u7A0B\u4E2D\u8FDB\u884C\u8D28\u7591\u3002\u5F53\u4F60\u7684\u4F53\u529B\u503C\u4E0D\u5927\u4E8E1\u65F6\uFF0C\u4F60\u7684\u5176\u4ED6\u6280\u80FD\u5931\u6548\u3002",
  reguhuo_ally: "\u4FE1\u4EFB",
  reguhuo_betray: "\u8D28\u7591",
  reguhuo_ally_bg: "\u771F",
  reguhuo_betray_bg: "\u5047",
  rehuashen: "\u5316\u8EAB",
  rehuashen_info: "\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u968F\u673A\u83B7\u5F97\u4E09\u5F20\u672A\u52A0\u5165\u6E38\u620F\u7684\u6B66\u5C06\u724C\uFF0C\u9009\u4E00\u5F20\u7F6E\u4E8E\u4F60\u9762\u524D\u5E76\u58F0\u660E\u8BE5\u6B66\u5C06\u724C\u7684\u4E00\u9879\u6280\u80FD\uFF0C\u4F60\u62E5\u6709\u8BE5\u6280\u80FD\u4E14\u540C\u65F6\u5C06\u6027\u522B\u548C\u52BF\u529B\u5C5E\u6027\u53D8\u6210\u4E0E\u8BE5\u6B66\u5C06\u76F8\u540C\u76F4\u5230\u8BE5\u5316\u8EAB\u88AB\u66FF\u6362\u3002\u56DE\u5408\u5F00\u59CB\u65F6\u6216\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5F03\u7F6E\u81F3\u591A\u4E24\u5F20\u672A\u5C55\u793A\u7684\u5316\u8EAB\u724C\u5E76\u91CD\u65B0\u83B7\u5F97\u7B49\u91CF\u5316\u8EAB\u724C\uFF1B\u2461\u66F4\u6362\u6240\u5C55\u793A\u7684\u5316\u8EAB\u724C\u6216\u6280\u80FD\u3002\uFF08\u4F60\u4E0D\u53EF\u58F0\u660E\u9650\u5B9A\u6280\u3001\u89C9\u9192\u6280\u3001\u9690\u533F\u6280\u3001\u4F7F\u547D\u6280\u3001\u4E3B\u516C\u6280\u7B49\u7279\u6B8A\u6280\u80FD\uFF09\u3002",
  rexinsheng: "\u65B0\u751F",
  rexinsheng_info: "\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u5F20\u65B0\u7684\u5316\u8EAB\u724C\u3002",
  re_menghuo: "\u754C\u5B5F\u83B7",
  re_menghuo_prefix: "\u754C",
  re_caopi: "\u754C\u66F9\u4E15",
  re_caopi_prefix: "\u754C",
  oljiuchi: "\u9152\u6C60",
  oljiuchi_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u6843\u624B\u724C\u5F53\u505A\u3010\u9152\u3011\u4F7F\u7528\u3002\u4F60\u4F7F\u7528\u3010\u9152\u3011\u65E0\u6B21\u6570\u9650\u5236\uFF0C\u4E14\u5F53\u4F60\u4E8E\u56DE\u5408\u5185\u4F7F\u7528\u5E26\u6709\u3010\u9152\u3011\u6548\u679C\u7684\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u4EE4\u4F60\u7684\u3016\u5D29\u574F\u3017\u5931\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002",
  repolu: "\u7834\u864F",
  repolu_info: "\u5F53\u4F60\u6740\u6B7B\u4E00\u540D\u89D2\u8272/\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4EFB\u610F\u540D\u89D2\u8272\u6478X+1\u5F20\u724C\u3002\uFF08X\u4E3A\u4F60\u6B64\u524D\u53D1\u52A8\u8FC7\u3016\u7834\u864F\u3017\u7684\u6B21\u6570\uFF09",
  rexingshang: "\u884C\u6B87",
  rexingshang_info: "\u5F53\u5176\u4ED6\u89D2\u8272\u6B7B\u4EA1\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u6216\u83B7\u5F97\u5176\u6240\u6709\u724C\u3002",
  refangzhu: "\u653E\u9010",
  refangzhu_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u6478X\u5F20\u724C\u5E76\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\uFF0C\u6216\u5F03\u7F6EX\u5F20\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B\u3002\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09",
  rezaiqi: "\u518D\u8D77",
  rezaiqi_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u81F3\u591AX\u540D\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u6478\u4E00\u5F20\u724C\uFF0C2.\u4EE4\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF08X\u4E3A\u672C\u56DE\u5408\u8FDB\u5165\u8FC7\u5F03\u724C\u5806\u7684\u7EA2\u8272\u724C\u6570\uFF09\u3002",
  ol_caiwenji: "\u754C\u8521\u7430",
  ol_caiwenji_prefix: "\u754C",
  retuntian: "\u5C6F\u7530",
  rebeige: "\u60B2\u6B4C",
  retuntian_info: "\u2460\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u5931\u53BB\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u5224\u5B9A\u3002\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\u2665\uFF0C\u4F60\u83B7\u5F97\u6B64\u5224\u5B9A\u724C\u3002\u5426\u5219\u4F60\u5C06\u6B64\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u7530\u201D\u3002\u2461\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB\u65F6-X\uFF08X\u4E3A\u4F60\u6B66\u5C06\u724C\u4E0A\u201C\u7530\u201D\u7684\u6570\u76EE\uFF09\u3002",
  rebeige_info: "\u5F53\u6709\u89D2\u8272\u53D7\u5230\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u4E00\u5F20\u724C\uFF0C\u5E76\u4EE4\u5176\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\uFF1A\u2665\u8BE5\u89D2\u8272\u56DE\u590DX\u70B9\u4F53\u529B(X\u4E3A\u4F24\u5BB3\u70B9\u6570)\uFF1B\u2666\uFE0E\u8BE5\u89D2\u8272\u6478\u4E09\u5F20\u724C\uFF1B\u2663\u4F24\u5BB3\u6765\u6E90\u5F03\u4E24\u5F20\u724C\uFF1B\u2660\u4F24\u5BB3\u6765\u6E90\u5C06\u5176\u6B66\u5C06\u724C\u7FFB\u9762\u3002",
  rehunzi: "\u9B42\u59FF",
  rehunzi_info: "\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E0D\u5927\u4E8E2\uFF0C\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u5E76\u83B7\u5F97\u6280\u80FD\u3016\u82F1\u59FF\u3017\u548C\u3016\u82F1\u9B42\u3017\u3002",
  rezhijian: "\u76F4\u8C0F",
  rezhijian_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u4E2D\u7684\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\u91CC\uFF08\u4E0D\u5F97\u66FF\u6362\u539F\u88C5\u5907\uFF09\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002\u5F53\u4F60\u4F7F\u7528\u88C5\u5907\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002",
  refangquan: "\u653E\u6743",
  refangquan_info: "\u4F60\u53EF\u8DF3\u8FC7\u4F60\u7684\u51FA\u724C\u9636\u6BB5\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF0C\u4E14\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408\u3002",
  xin_gaoshun: "\u754C\u9AD8\u987A",
  xin_gaoshun_prefix: "\u754C",
  repojun: "\u7834\u519B",
  repojun2: "\u7834\u519B",
  repojun3: "\u7834\u519B",
  repojun_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u5176\u7684\u81F3\u591AX\u5F20\u724C\u7F6E\u4E8E\u5176\u6B66\u5C06\u724C\u4E0A\uFF08X\u4E3A\u5176\u4F53\u529B\u503C\uFF09\uFF0C\u7136\u540E\u5176\u4E8E\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u65F6\u83B7\u5F97\u8FD9\u4E9B\u724C\u3002\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u8BE5\u89D2\u8272\u7684\u624B\u724C\u6570\u548C\u88C5\u5907\u533A\u5185\u7684\u724C\u6570\u5747\u4E0D\u5927\u4E8E\u4F60\uFF0C\u5219\u6B64\u4F24\u5BB3+1\u3002",
  rexianzhen: "\u9677\u9635",
  rexianzhen_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF0C\u4F60\u672C\u56DE\u5408\u5185\u5BF9\u5176\u4F7F\u7528\u724C\u6CA1\u6709\u6B21\u6570\u548C\u8DDD\u79BB\u9650\u5236\u4E14\u65E0\u89C6\u5176\u9632\u5177\u3002\u82E5\u4F60\u6CA1\u8D62\uFF0C\u4F60\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u3010\u6740\u3011\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u5931\u53BB\u7684\u62FC\u70B9\u724C\u4E3A\u3010\u6740\u3011\uFF0C\u5219\u4F60\u7684\u3010\u6740\u3011\u4E0D\u8BA1\u5165\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650\u3002",
  rejinjiu: "\u7981\u9152",
  rejinjiu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u3010\u9152\u3011\u5747\u89C6\u4E3A\u3010\u6740\u3011\u3002\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u4E8E\u4F60\u7684\u56DE\u5408\u5185\u4F7F\u7528\u3010\u9152\u3011\u3002\u5F53\u4F60\u53D7\u5230\u9152\u3010\u6740\u3011\u7684\u4F24\u5BB3\u65F6\uFF0C\u4F60\u4EE4\u6B64\u4F24\u5BB3-X\uFF08X\u4E3A\u5F71\u54CD\u8FC7\u6B64\u3010\u6740\u3011\u7684\u4F24\u5BB3\u503C\u7684\u3010\u9152\u3011\u7684\u6570\u91CF\uFF09\u3002",
  rejinjiu2: "\u7981\u9152",
  rejinjiu3: "\u7981\u9152",
  ol_xiahouyuan: "\u754C\u590F\u4FAF\u6E0A",
  ol_xiahouyuan_prefix: "\u754C",
  shebian: "\u8BBE\u53D8",
  shebian_info: "\u5F53\u4F60\u7684\u6B66\u5C06\u724C\u7FFB\u9762\u540E\uFF0C\u4F60\u53EF\u4EE5\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u88C5\u5907\u724C\u3002",
  cangzhuo: "\u85CF\u62D9",
  cangzhuo_info: "\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5185\u6CA1\u6709\u4F7F\u7528\u8FC7\u9526\u56CA\u724C\uFF0C\u5219\u4F60\u7684\u9526\u56CA\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002",
  re_zhangyi: "\u754C\u5F20\u5DB7",
  re_zhangyi_prefix: "\u754C",
  rewurong: "\u6003\u620E",
  rewurong_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E0E\u4F60\u540C\u65F6\u5C55\u793A\u4E00\u5F20\u624B\u724C\uFF1A\u82E5\u4F60\u5C55\u793A\u7684\u662F\u3010\u6740\u3011\u4E14\u8BE5\u89D2\u8272\u5C55\u793A\u7684\u4E0D\u662F\u3010\u95EA\u3011\uFF0C\u5219\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u82E5\u4F60\u5C55\u793A\u7684\u4E0D\u662F\u3010\u6740\u3011\u4E14\u8BE5\u89D2\u8272\u5C55\u793A\u7684\u662F\u3010\u95EA\u3011\uFF0C\u5219\u4F60\u83B7\u5F97\u5176\u4E00\u5F20\u724C\u3002",
  ol_pangtong: "\u754C\u5E9E\u7EDF",
  ol_pangtong_prefix: "\u754C",
  olniepan: "\u6D85\u69C3",
  olniepan_info: "\u9650\u5B9A\u6280\uFF0C\u5F53\u4F60\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4F60\u533A\u57DF\u5185\u7684\u6240\u6709\u724C\u5E76\u590D\u539F\u4F60\u7684\u6B66\u5C06\u724C\uFF0C\u7136\u540E\u6478\u4E09\u5F20\u724C\u5E76\u5C06\u4F53\u529B\u56DE\u590D\u81F33\u70B9\u3002\u7136\u540E\u4F60\u9009\u62E9\u83B7\u5F97\u4EE5\u4E0B\u6280\u80FD\u4E2D\u7684\u4E00\u4E2A\uFF1A\u3016\u516B\u9635\u3017/\u3016\u706B\u8BA1\u3017/\u3016\u770B\u7834\u3017\u3002",
  ol_weiyan: "\u754C\u9B4F\u5EF6",
  ol_weiyan_prefix: "\u754C",
  reqimou: "\u5947\u8C0B",
  reqimou_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB\u4EFB\u610F\u70B9\u4F53\u529B\u5E76\u6478\u7B49\u91CF\u7684\u724C\uFF0C\u7136\u540E\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF0C\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB\u65F6-X\uFF0C\u4E14\u4F60\u53EF\u4EE5\u591A\u4F7F\u7528X\u5F20\u3010\u6740\u3011\uFF08X\u4E3A\u4F60\u5931\u53BB\u7684\u4F53\u529B\u503C\uFF09\u3002",
  ol_xiaoqiao: "\u754C\u5C0F\u4E54",
  ol_xiaoqiao_prefix: "\u754C",
  rehongyan: "\u7EA2\u989C",
  rehongyan_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u533A\u57DF\u5185\u7684\u9ED1\u6843\u724C\u548C\u9ED1\u6843\u5224\u5B9A\u724C\u5747\u89C6\u4E3A\u7EA2\u6843\u3002\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u6B63\u9762\u671D\u4E0A\u5931\u53BB\u7EA2\u6843\u724C\u540E\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5C0F\u4E8E\u4F53\u529B\u503C\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  reluoying: "\u843D\u82F1",
  reluoying_discard: "\u843D\u82F1",
  reluoying_judge: "\u843D\u82F1",
  reluoying_info: "\u5F53\u5176\u4ED6\u89D2\u8272\u7684\u6885\u82B1\u724C\u56E0\u5F03\u7F6E\u6216\u5224\u5B9A\u800C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E4B\u3002",
  rejiushi: "\u9152\u8BD7",
  rejiushi_info: "\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u3010\u9152\u3011\u65F6\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u6B63\u9762\u5411\u4E0A\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\u3002\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u80CC\u9762\u5411\u4E0A\u4E14\u4F60\u672A\u56E0\u6B64\u6B21\u4F24\u5BB3\u53D1\u52A8\u8FC7\u3016\u9152\u8BD7\u3017\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\u5E76\u4ECE\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u9526\u56CA\u724C\u3002",
  rejiushi1: "\u9152\u8BD7",
  rejiushi3: "\u9152\u8BD7",
  rejiushi_mark: "\u9152\u8BD7\xB7\u6539",
  rejiushi_mark_info: "\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u3010\u9152\u3011\u65F6\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u6B63\u9762\u5411\u4E0A\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\u3002\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u80CC\u9762\u5411\u4E0A\u4E14\u4F60\u672A\u56E0\u6B64\u6B21\u4F24\u5BB3\u53D1\u52A8\u8FC7\u3016\u9152\u8BD7\u3017\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\u3002\u5F53\u4F60\u7FFB\u9762\u65F6\uFF0C\u4F60\u4ECE\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u9526\u56CA\u724C\u3002",
  chengzhang: "\u6210\u7AE0",
  chengzhang_info: "\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u9020\u6210\u4F24\u5BB3\u4E0E\u53D7\u5230\u4F24\u5BB3\u503C\u4E4B\u548C\u7D2F\u8BA17\u70B9\u6216\u4EE5\u4E0A\uFF0C\u5219\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u6539\u5199\u3016\u9152\u8BD7\u3017\u3002",
  re_wuyi: "\u754C\u5434\u61FF",
  re_wuyi_prefix: "\u754C",
  re_zhuran: "\u754C\u6731\u7136",
  re_zhuran_prefix: "\u754C",
  re_quancong: "\u754C\u5168\u742E",
  re_quancong_prefix: "\u754C",
  re_liaohua: "\u754C\u5ED6\u5316",
  re_liaohua_prefix: "\u754C",
  re_guohuai: "\u754C\u90ED\u6DEE",
  re_guohuai_prefix: "\u754C",
  re_chengpu: "\u754C\u7A0B\u666E",
  re_chengpu_prefix: "\u754C",
  rechunlao: "\u9187\u91AA",
  rechunlao2: "\u9187\u91AA",
  rechunlao_info: "\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u6CA1\u6709\u201C\u9187\u201D\uFF0C\u4F60\u53EF\u4EE5\u5C06\u81F3\u5C11\u4E00\u5F20\u3010\u6740\u3011\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u9187\u201D\u3002\u5F53\u4E00\u540D\u89D2\u8272\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u5F20\u201C\u9187\u201D\uFF0C\u89C6\u4E3A\u8BE5\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\uFF0C\u7136\u540E\u82E5\u6B64\u201C\u9187\u201D\u7684\u5C5E\u6027\u4E3A\uFF1A\u706B\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3001\u96F7\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  re_caozhang: "\u754C\u66F9\u5F70",
  re_caozhang_prefix: "\u754C",
  yujin_yujin: "\u754C\u4E8E\u7981",
  yujin_yujin_prefix: "\u754C",
  rexuanfeng: "\u65CB\u98CE",
  rexuanfeng_info: `\u5F53\u4F60\u5931\u53BB\u88C5\u5907\u533A\u5185\u7684\u724C\u65F6\uFF0C\u6216\u4E8E\u5F03\u724C\u9636\u6BB5\u5F03\u7F6E\u4E86\u4E24\u5F20\u6216\u66F4\u591A\u7684\u624B\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u4F9D\u6B21\u5F03\u7F6E\u4E00\u81F3\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u7684\u5171\u8BA1\u4E24\u5F20\u724C\uFF1B2.\u5C06\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C\u79FB\u52A8\u5230\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u533A\u5185\u3002${get.poptip("rule_beishui")}\uFF1A\u5E9F\u9664\u4F60\u7684\u4E00\u4E2A\u88C5\u5907\u680F\u3002`,
  reyongjin: "\u52C7\u8FDB",
  reyongjin_info: "\u4F60\u5931\u53BB\u8FC7\u724C\u7684\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u89C6\u4E3A\u5BF9\u672C\u9636\u6BB5\u5931\u53BB\u724C\u6570\u4E0E\u4F60\u76F8\u540C\u7684\u4EFB\u610F\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\u3002\u6B64\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u968F\u673A\u6062\u590D\u4E00\u4E2A\u88C5\u5907\u680F\uFF08\u5747\u672A\u5E9F\u9664\u5219\u6539\u4E3A\u5C06\u5F03\u724C\u5806\u4E2D\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u5165\u4F60\u7684\u7A7A\u7F6E\u88C5\u5907\u680F\uFF09\u3002",
  olpaoxiao: "\u5486\u54EE",
  olpaoxiao2: "\u5486\u54EE",
  olpaoxiao_info: "\u2460\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65E0\u6B21\u6570\u9650\u5236\u3002\u2461\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u88AB\u3010\u95EA\u3011\u62B5\u6D88\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E00\u679A\u201C\u5486\u201D\uFF08\u2192\uFF09\u5F53\u4F60\u56E0\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u5F03\u7F6E\u6240\u6709\u201C\u5486\u201D\u5E76\u4EE4\u4F24\u5BB3\u503C+X\uFF08X\u4E3A\u201C\u5486\u201D\u6570\uFF09\u3002\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u4F60\u5F03\u7F6E\u6240\u6709\u201C\u5486\u201D\u3002",
  oltishen: "\u66FF\u8EAB",
  oltishen_info: "\u9650\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4F53\u529B\u56DE\u590D\u81F3\u4E0A\u9650\uFF0C\u7136\u540E\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u56DE\u590D\u7684\u4F53\u529B\u503C\uFF09\u3002",
  ollongdan: "\u9F99\u80C6",
  ollongdan_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u3010\u6740\u3011\u5F53\u505A\u3010\u95EA\u3011\u3001\u3010\u95EA\u3011\u5F53\u505A\u3010\u6740\u3011\u3001\u3010\u9152\u3011\u5F53\u505A\u3010\u6843\u3011\u3001\u3010\u6843\u3011\u5F53\u505A\u3010\u9152\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002",
  olyajiao: "\u6DAF\u89D2",
  olyajiao_info: "\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u56E0\u4F7F\u7528\u6216\u6253\u51FA\u800C\u5931\u53BB\u624B\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\u3002\u82E5\u8FD9\u4E24\u5F20\u724C\u7684\u7C7B\u522B\u76F8\u540C\uFF0C\u4F60\u53EF\u4EE5\u5C06\u5C55\u793A\u7684\u724C\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\uFF1B\u82E5\u7C7B\u522B\u4E0D\u540C\uFF0C\u4F60\u53EF\u5F03\u7F6E\u653B\u51FB\u8303\u56F4\u5185\u5305\u542B\u4F60\u7684\u89D2\u8272\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u724C\u3002",
  regongji: "\u5F13\u9A91",
  regongji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u975E\u57FA\u672C\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u3002\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u7684\u88C5\u5907\u533A\u5185\u6709\u5750\u9A91\u724C\u65F6\uFF0C\u4F60\u7684\u653B\u51FB\u8303\u56F4\u65E0\u9650\u3002",
  ol_sunjian: "\u754C\u5B59\u575A",
  ol_sunjian_prefix: "\u754C",
  wulie: "\u6B66\u70C8",
  wulie2: "\u6B66\u70C8",
  wulie_info: "\u9650\u5B9A\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB\u4EFB\u610F\u70B9\u4F53\u529B\u5E76\u6307\u5B9A\u7B49\u91CF\u7684\u5176\u4ED6\u89D2\u8272\u3002\u8FD9\u4E9B\u89D2\u8272\u5404\u83B7\u5F97\u4E00\u679A\u300C\u70C8\u300D\u3002\u6709\u300C\u70C8\u300D\u7684\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u5176\u79FB\u53BB\u4E00\u679A\u300C\u70C8\u300D\uFF0C\u7136\u540E\u9632\u6B62\u6B64\u4F24\u5BB3\u3002",
  re_sunluban: "\u754C\u5B59\u9C81\u73ED",
  re_sunluban_prefix: "\u754C",
  re_masu: "\u754C\u9A6C\u8C21",
  re_masu_prefix: "\u754C",
  ol_pangde: "\u754C\u5E9E\u5FB7",
  ol_pangde_prefix: "\u754C",
  rejianchu: "\u97AC\u51FA",
  rejianchu_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\uFF0C\u82E5\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u4E0D\u4E3A\u57FA\u672C\u724C\uFF0C\u6B64\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u3010\u95EA\u3011\u54CD\u5E94\u4E14\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\uFF0C\u4E3A\u57FA\u672C\u724C\uFF0C\u8BE5\u89D2\u8272\u83B7\u5F97\u6B64\u3010\u6740\u3011\u3002",
  re_taishici: "\u754C\u592A\u53F2\u6148",
  re_taishici_prefix: "\u754C",
  hanzhan: "\u9163\u6218",
  hanzhan_gain: "\u9163\u6218",
  hanzhan_info: "\u2460\u5F53\u4F60\u53D1\u8D77\u62FC\u70B9\u65F6\uFF0C\u6216\u6210\u4E3A\u62FC\u70B9\u7684\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5BF9\u65B9\u9009\u62E9\u62FC\u70B9\u724C\u7684\u65B9\u5F0F\u6539\u4E3A\u968F\u673A\u9009\u62E9\u4E00\u5F20\u624B\u724C\u3002\u2461\u5F53\u4F60\u62FC\u70B9\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u672C\u6B21\u62FC\u70B9\u7684\u62FC\u70B9\u724C\u4E2D\u70B9\u6570\u6700\u5927\u7684\u3010\u6740\u3011\u3002",
  re_jianyong: "\u754C\u7B80\u96CD",
  re_jianyong_prefix: "\u754C",
  xin_xusheng: "\u754C\u5F90\u76DB",
  xin_xusheng_prefix: "\u754C",
  decadepojun: "\u7834\u519B",
  decadepojun2: "\u7834\u519B",
  decadepojun_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u5176\u7684\u81F3\u591AX\u5F20\u724C\u7F6E\u4E8E\u5176\u6B66\u5C06\u724C\u4E0A\uFF08X\u4E3A\u5176\u4F53\u529B\u503C\uFF09\u3002\u82E5\u8FD9\u4E9B\u724C\u4E2D\uFF1A\u6709\u88C5\u5907\u724C\uFF0C\u4F60\u5C06\u8FD9\u4E9B\u88C5\u5907\u724C\u4E2D\u7684\u4E00\u5F20\u7F6E\u4E8E\u5F03\u724C\u5806\uFF1B\u6709\u9526\u56CA\u724C\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u5176\u4E8E\u56DE\u5408\u7ED3\u675F\u65F6\u83B7\u5F97\u5176\u6B66\u5C06\u724C\u4E0A\u7684\u8FD9\u4E9B\u724C\u3002",
  re_wangyi: "\u754C\u738B\u5F02",
  re_wangyi_prefix: "\u754C",
  guanzhang: "\u5173\u5174\u5F20\u82DE",
  rezishou: "\u81EA\u5B88",
  rezishou2: "\u81EA\u5B88",
  rezishou_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u591A\u6478X\u5F20\u724C\uFF08X\u4E3A\u5B58\u6D3B\u52BF\u529B\u6570\uFF09\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u672C\u56DE\u5408\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u9632\u6B62\u6B64\u4F24\u5BB3\u3002",
  rezongshi: "\u5B97\u5BA4",
  rezongshi_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u5B58\u6D3B\u52BF\u529B\u6570\uFF09\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5927\u4E8E\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u672C\u56DE\u5408\u5185\u4F7F\u7528\u3010\u6740\u3011\u65E0\u6B21\u6570\u9650\u5236\u3002",
  ol_dongzhuo: "\u754C\u8463\u5353",
  ol_dongzhuo_prefix: "\u754C",
  olbaonue: "\u66B4\u8650",
  olbaonue_info: "\u4E3B\u516C\u6280\uFF0C\u5176\u4ED6\u7FA4\u96C4\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u4E3A\u2660\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u83B7\u5F97\u5224\u5B9A\u724C\u3002",
  re_panzhangmazhong: "\u754C\u6F58\u748B\u9A6C\u5FE0",
  re_panzhangmazhong_prefix: "\u754C",
  re_hanhaoshihuan: "\u754C\u97E9\u6D69\u53F2\u6DA3",
  re_hanhaoshihuan_prefix: "\u754C",
  xinyicong: "\u4E49\u4ECE",
  xinyicong_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB\u65F6-X\uFF0C\u5176\u4ED6\u89D2\u8272\u8BA1\u7B97\u4E0E\u4F60\u7684\u8DDD\u79BB\u65F6+Y\u3002\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u503C-1\uFF0CY\u4E3A\u4F60\u7684\u5DF2\u635F\u5931\u4F53\u529B\u503C-1\uFF09",
  oltianxiang: "\u5929\u9999",
  oltianxiang_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u7EA2\u6843\u724C\uFF0C\u9632\u6B62\u6B64\u4F24\u5BB3\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EE4\u5176\u53D7\u5230\u4F24\u5BB3\u6765\u6E90\u5BF9\u5176\u9020\u6210\u76841\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u5DF2\u635F\u5931\u4F53\u529B\u503C\u4E14\u81F3\u591A\u4E3A5\uFF09\uFF1B2.\u4EE4\u5176\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F97\u4F60\u5F03\u7F6E\u7684\u724C\u3002",
  olhongyan: "\u7EA2\u989C",
  olhongyan_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u9ED1\u6843\u724C\u7684\u82B1\u8272\u89C6\u4E3A\u7EA2\u6843\u3002\u82E5\u4F60\u7684\u88C5\u5907\u533A\u5185\u6709\u7EA2\u6843\u724C\uFF0C\u5219\u4F60\u7684\u624B\u724C\u4E0A\u9650\u57FA\u6570\u89C6\u4E3A\u4F53\u529B\u4E0A\u9650\u3002",
  piaoling: "\u98D8\u96F6",
  piaoling_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u5224\u5B9A\u3002\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\u7EA2\u6843\uFF0C\u5219\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u5C06\u6B64\u724C\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\u3002\u82E5\u4F60\u4EA4\u7ED9\u4E86\u81EA\u5DF1\uFF0C\u5219\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u30022.\u5C06\u6B64\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u3002",
  decadelihuo: "\u75A0\u706B",
  decadelihuo2: "\u75A0\u706B",
  decadelihuo3: "\u75A0\u706B",
  decadelihuo_info: "\u5F53\u4F60\u58F0\u660E\u4F7F\u7528\u666E\u3010\u6740\u3011\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6B64\u3010\u6740\u3011\u6539\u4E3A\u706B\u3010\u6740\u3011\u3002\u5F53\u4F60\u4F7F\u7528\u706B\u3010\u6740\u3011\u9009\u62E9\u76EE\u6807\u65F6\uFF0C\u53EF\u4EE5\u9009\u62E9\u4E00\u4E2A\u989D\u5916\u76EE\u6807\u3002\u4F60\u4F7F\u7528\u7684\u706B\u3010\u6740\u3011\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u82E5\u6B64\u3010\u6740\u3011\u7684\u76EE\u6807\u6570\u5927\u4E8E1\u4E14\u4F60\u56E0\u6B64\u3010\u6740\u3011\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  decadechunlao: "\u9187\u91AA",
  decadechunlao2: "\u9187\u91AA",
  decadechunlao_info: "\u4F60\u53EF\u4EE5\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u9152\uFF08\u4F7F\u7528\u65B9\u6CD5\u2461\uFF09\u3011\u3002\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u3010\u9152\u3011\u65F6\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u672A\u6A2A\u7F6E\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u6B66\u5C06\u724C\u6A2A\u7F6E\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u3010\u9152\u3011\u3002\u5F53\u4F60\u53D7\u5230\u6216\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F24\u5BB3\u503C\u5927\u4E8E1\u4E14\u4F60\u7684\u6B66\u5C06\u724C\u6A2A\u7F6E\uFF0C\u5219\u4F60\u53EF\u4EE5\u91CD\u7F6E\u6B66\u5C06\u724C\u3002",
  rejuece: "\u7EDD\u7B56",
  rejuece_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u672C\u56DE\u5408\u5185\u5931\u53BB\u8FC7\u724C\u7684\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  remieji: "\u706D\u8BA1",
  remieji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u9526\u56CA\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u6709\u724C\u7684\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u4EA4\u7ED9\u4F60\u4E00\u5F20\u9526\u56CA\u724C\uFF0C\u6216\u4F9D\u6B21\u5F03\u7F6E\u4E24\u5F20\u975E\u9526\u56CA\u724C\u3002",
  re_manchong: "\u754C\u6EE1\u5BA0",
  re_manchong_prefix: "\u754C",
  rejunxing: "\u5CFB\u5211",
  rejunxing_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u624B\u724C\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6EX\u5F20\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B\u30022.\u7FFB\u9762\u5E76\u6478X\u5F20\u724C\u3002\uFF08X\u4E3A\u4F60\u5F03\u7F6E\u7684\u724C\u6570\uFF09",
  re_gongsunzan: "\u754C\u516C\u5B59\u74D2",
  re_gongsunzan_prefix: "\u754C",
  reqiaomeng: "\u8DAB\u731B",
  reqiaomeng_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u8BE5\u89D2\u8272\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u4E3A\u5750\u9A91\u724C\uFF0C\u5219\u4F60\u4E8E\u6B64\u5F03\u7F6E\u4E8B\u4EF6\u7ED3\u7B97\u7ED3\u675F\u540E\u83B7\u5F97\u6B64\u724C\u3002",
  ol_dengai: "\u754C\u9093\u827E",
  ol_dengai_prefix: "\u754C",
  oltuntian: "\u5C6F\u7530",
  olzaoxian: "\u51FF\u9669",
  oltuntian_info: "\u2460\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u5931\u53BB\u724C\u540E\uFF0C\u6216\u4E8E\u56DE\u5408\u5185\u56E0\u5F03\u7F6E\u800C\u5931\u53BB\u3010\u6740\u3011\u540E\uFF0C\u4F60\u53EF\u4EE5\u5224\u5B9A\u3002\u82E5\u5224\u5B9A\u7ED3\u679C\u4E0D\u4E3A\u2665\uFF0C\u5219\u4F60\u5C06\u6B64\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u7530\u201D\u3002\u2461\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB\u65F6-X\uFF08X\u4E3A\u4F60\u6B66\u5C06\u724C\u4E0A\u201C\u7530\u201D\u7684\u6570\u76EE\uFF09\u3002",
  olzaoxian_info: "\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u6B66\u5C06\u724C\u4E0A\u81F3\u5C11\u62E5\u6709\u4E09\u5F20\u201C\u7530\u201D\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u5E76\u83B7\u5F97\u6280\u80FD\u3016\u6025\u88AD\u3017\u3002\u4F60\u4E8E\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408\u3002",
  re_sunxiu: "\u754C\u5B59\u4F11",
  re_sunxiu_prefix: "\u754C",
  re_caoxiu: "\u754C\u66F9\u4F11",
  re_caoxiu_prefix: "\u754C",
  xin_lingtong: "\u754C\u51CC\u7EDF",
  xin_lingtong_prefix: "\u754C",
  decadexuanfeng: "\u65CB\u98CE",
  decadexuanfeng_info: "\u5F53\u4F60\u4E8E\u5F03\u724C\u9636\u6BB5\u5F03\u7F6E\u8FC7\u81F3\u5C11\u4E24\u5F20\u724C\uFF0C\u6216\u5F53\u4F60\u5931\u53BB\u88C5\u5907\u533A\u91CC\u7684\u724C\u540E\uFF0C\u82E5\u573A\u4E0A\u6CA1\u6709\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u7684\u89D2\u8272\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u7684\u5171\u8BA1\u4E24\u5F20\u724C\u3002\u82E5\u6B64\u65F6\u5904\u4E8E\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u5176\u4E2D\u4E00\u540D\u76EE\u6807\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  yongjin: "\u52C7\u8FDB",
  yongjin_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4F9D\u6B21\u79FB\u52A8\u573A\u4E0A\u7684\u81F3\u591A\u4E09\u5F20\u4E0D\u540C\u7684\u88C5\u5907\u724C\u3002",
  xin_liubiao: "\u754C\u5218\u8868",
  xin_liubiao_prefix: "\u754C",
  decadezishou: "\u81EA\u5B88",
  decadezishou_zhiheng: "\u81EA\u5B88",
  decadezishou_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u591A\u6478X\u5F20\u724C\uFF08X\u4E3A\u5B58\u6D3B\u52BF\u529B\u6570\uFF09\uFF1B\u7136\u540E\u672C\u56DE\u5408\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u9632\u6B62\u6B64\u4F24\u5BB3\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u6CA1\u6709\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u82B1\u8272\u4E0D\u540C\u7684\u624B\u724C\uFF0C\u7136\u540E\u6478\u7B49\u91CF\u7684\u724C\u3002",
  decadezongshi: "\u5B97\u5BA4",
  decadezongshi_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u5B58\u6D3B\u52BF\u529B\u6570\uFF09\u3002\u4F60\u7684\u56DE\u5408\u5916\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5927\u4E8E\u7B49\u4E8E\u624B\u724C\u4E0A\u9650\uFF0C\u5219\u5F53\u4F60\u6210\u4E3A\u5EF6\u65F6\u7C7B\u9526\u56CA\u724C\u6216\u65E0\u989C\u8272\u7684\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u4EE4\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\u3002",
  re_fazheng: "\u754C\u6CD5\u6B63",
  re_fazheng_prefix: "\u754C",
  reenyuan: "\u6069\u6028",
  reenyuan1: "\u6069\u6028",
  reenyuan2: "\u6069\u6028",
  reenyuan_info: "\u5F53\u4F60\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u81F3\u5C11\u4E24\u5F20\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u6478\u4E00\u5F20\u724C\u3002\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE4\u4F24\u5BB3\u6765\u6E90\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u2461\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\u3002\u82E5\u6B64\u724C\u4E0D\u4E3A\u2665\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  rexuanhuo: "\u7729\u60D1",
  rexuanhuo_info: "\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E24\u5F20\u624B\u724C\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1. \u89C6\u4E3A\u5BF9\u4F60\u9009\u62E9\u7684\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4EFB\u610F\u4E00\u79CD\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\uFF0C2. \u4EA4\u7ED9\u4F60\u6240\u6709\u624B\u724C\u3002",
  re_fuhuanghou: "\u754C\u4F0F\u5BFF",
  re_fuhuanghou_prefix: "\u754C",
  reqiuyuan: "\u6C42\u63F4",
  reqiuyuan_info: "\u5F53\u4F60\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u9664\u975E\u8BE5\u89D2\u8272\u4EA4\u7ED9\u4F60\u4E00\u5F20\u9664\u3010\u6740\u3011\u4EE5\u5916\u7684\u57FA\u672C\u724C\uFF0C\u5426\u5219\u5176\u4E5F\u6210\u4E3A\u6B64\u3010\u6740\u3011\u7684\u76EE\u6807\u4E14\u8BE5\u89D2\u8272\u4E0D\u80FD\u54CD\u5E94\u6B64\u3010\u6740\u3011\u3002",
  rezhuikong: "\u60F4\u6050",
  rezhuikong_info: "\u5176\u4ED6\u89D2\u8272\u7684\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u4F60\u53EF\u4E0E\u5176\u62FC\u70B9\uFF1A\u82E5\u4F60\u8D62\uFF0C\u672C\u56DE\u5408\u8BE5\u89D2\u8272\u53EA\u80FD\u5BF9\u81EA\u5DF1\u4F7F\u7528\u724C\uFF1B\u82E5\u4F60\u6CA1\u8D62\uFF0C\u4F60\u83B7\u5F97\u5176\u62FC\u70B9\u7684\u724C\uFF0C\u7136\u540E\u5176\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  re_gongsunyuan: "\u754C\u516C\u5B59\u6E0A",
  re_gongsunyuan_prefix: "\u754C",
  rehuaiyi: "\u6000\u5F02",
  rehuaiyi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u82E5\u8FD9\u4E9B\u724C\u7684\u989C\u8272\uFF1A\u5168\u90E8\u76F8\u540C\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u5E76\u5C06\u6B64\u6280\u80FD\u4E8E\u672C\u9636\u6BB5\u5185\u6539\u4E3A\u201C\u9650\u4E24\u6B21\u201D\uFF0C\u7136\u540E\u7EC8\u6B62\u6B64\u6280\u80FD\u7684\u7ED3\u7B97\u6D41\u7A0B\uFF1B\u4E0D\u5168\u90E8\u76F8\u540C\uFF0C\u5219\u4F60\u9009\u62E9\u4E00\u79CD\u989C\u8272\u5E76\u5F03\u7F6E\u8BE5\u989C\u8272\u7684\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u83B7\u5F97\u81F3\u591AX\u540D\u5176\u4ED6\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C\uFF08X\u4E3A\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u624B\u724C\u6570\uFF09\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u5F97\u5230\u7684\u724C\u4E0D\u5C11\u4E8E\u4E24\u5F20\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  re_caozhen: "\u754C\u66F9\u771F",
  re_caozhen_prefix: "\u754C",
  residi: "\u53F8\u654C",
  residi_push: "\u53F8\u654C",
  residi2: "\u53F8\u654C",
  residi3: "\u53F8\u654C",
  residi_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u53F8\u201D\u3002\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u5F20\u201C\u53F8\u201D\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5176\u672C\u9636\u6BB5\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u4E0E\u201C\u53F8\u201D\u989C\u8272\u76F8\u540C\u7684\u724C\u3002\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u4E8E\u6B64\u9636\u6BB5\u5185\u672A\u4F7F\u7528\u8FC7\uFF1A\u3010\u6740\u3011\uFF0C\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002\u9526\u56CA\u724C\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  gz_re_xushu: "\u5F90\u5EB6",
  re_zhangchunhua: "\u754C\u5F20\u6625\u534E",
  re_zhangchunhua_prefix: "\u754C",
  xin_handang: "\u754C\u97E9\u5F53",
  xin_handang_prefix: "\u754C",
  xingongji: "\u5F13\u9A91",
  xingongji2: "\u5F13\u9A91",
  xingongji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u7684\u653B\u51FB\u8303\u56F4\u89C6\u4E3A\u65E0\u9650\u4E14\u4F7F\u7528\u4E0E\u6B64\u724C\u82B1\u8272\u76F8\u540C\u7684\u3010\u6740\u3011\u65E0\u6B21\u6570\u9650\u5236\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u4E3A\u88C5\u5907\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u3002",
  xinjiefan: "\u89E3\u70E6",
  xinjiefan_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u4EE4\u653B\u51FB\u8303\u56F4\u5185\u542B\u6709\u8BE5\u89D2\u8272\u7684\u6240\u6709\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u4E00\u5F20\u6B66\u5668\u724C\uFF1B2.\u4EE4\u5176\u6478\u4E00\u5F20\u724C\u3002\u7136\u540E\u82E5\u6E38\u620F\u8F6E\u6570\u4E3A1\uFF0C\u5219\u4F60\u4E8E\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\u6062\u590D\u6B64\u6280\u80FD\u3002",
  gzquanji: "\u6743\u8BA1",
  gzquanji_info: "\u6BCF\u56DE\u5408\u6BCF\u9879\u5404\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\u6216\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u6743\u201D\uFF1B\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u201C\u6743\u201D\u7684\u6570\u91CF\uFF09\u3002",
  gzpaiyi: "\u6392\u5F02",
  gzpaiyi_backup: "\u6392\u5F02",
  gzpaiyi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u5F20\u201C\u6743\u201D\u5E76\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002\u4EE4\u5176\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u201C\u6743\u201D\u6570\u4E14\u81F3\u591A\u4E3A7\uFF09\u3002\u7136\u540E\u82E5\u5176\u624B\u724C\u6570\u5927\u4E8E\u4F60\uFF0C\u5219\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  ol_zhurong: "\u754C\u795D\u878D",
  ol_zhurong_prefix: "\u754C",
  changbiao: "\u957F\u6807",
  changbiao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u5F53\u505A\u3010\u6740\u3011\u4F7F\u7528\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\u3002\u82E5\u4F60\u56E0\u6B64\u3010\u6740\u3011\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\u6478X\u5F20\u724C\uFF08X\u4E3A\u6B64\u3010\u6740\u3011\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u6570\u91CF\uFF09\u3002",
  re_zhoucang: "\u754C\u5468\u4ED3",
  re_zhoucang_prefix: "\u754C",
  rezhongyong: "\u5FE0\u52C7",
  rezhongyong_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6B64\u3010\u6740\u3011\u4EE5\u53CA\u76EE\u6807\u89D2\u8272\u4F7F\u7528\u7684\u3010\u95EA\u3011\u4EA4\u7ED9\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u82E5\u5176\u83B7\u5F97\u7684\u724C\u4E2D\u6709\u7EA2\u8272\uFF0C\u5219\u5176\u53EF\u4EE5\u5BF9\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002\u82E5\u5176\u83B7\u5F97\u7684\u724C\u4E2D\u6709\u9ED1\u8272\uFF0C\u5176\u6478\u4E00\u5F20\u724C\u3002",
  ollihuo: "\u75A0\u706B",
  ollihuo2: "\u75A0\u706B",
  ollihuo3: "\u75A0\u706B",
  ollihuo4: "\u75A0\u706B",
  ollihuo_info: "\u4F60\u4F7F\u7528\u666E\u901A\u7684\u3010\u6740\u3011\u53EF\u4EE5\u6539\u4E3A\u706B\u3010\u6740\u3011\uFF0C\u82E5\u6B64\u3010\u6740\u3011\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B\u4F60\u4F7F\u7528\u706B\u3010\u6740\u3011\u53EF\u4EE5\u591A\u9009\u62E9\u4E00\u4E2A\u76EE\u6807\u3002\u4F60\u6BCF\u56DE\u5408\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u724C\u5982\u679C\u662F\u3010\u6740\u3011\uFF0C\u5219\u6B64\u3010\u6740\u3011\u7ED3\u7B97\u5B8C\u6BD5\u540E\u53EF\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\u3002",
  xinjiangchi: "\u5C06\u9A70",
  xinjiangchi_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\uFF1A\u2460\u6478\u4E00\u5F20\u724C\u3002\u2461\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u3010\u6740\u3011\u3002\u2462\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u672C\u56DE\u5408\u5185\u53EF\u4EE5\u591A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u4E14\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\u3002",
  redingpin: "\u5B9A\u54C1",
  redingpin_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u672C\u56DE\u5408\u672A\u4F7F\u7528\u8FC7/\u5F03\u7F6E\u8FC7\u7684\u7C7B\u578B\u7684\u724C\u5E76\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002\u5176\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u7ED3\u679C\u4E3A\uFF1A\u9ED1\u8272\uFF0C\u5176\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u4F53\u529B\u503C\u4E14\u81F3\u591A\u4E3A3\uFF09\u4E14\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u6210\u4E3A\u3016\u5B9A\u54C1\u3017\u7684\u76EE\u6807\uFF1B\u7EA2\u6843\uFF0C\u4F60\u4EE4\u6B64\u6B21\u5F03\u7F6E\u7684\u724C\u4E0D\u8BA1\u5165\u3016\u5B9A\u54C1\u3017\u5F03\u7F6E\u724C\u5408\u6CD5\u6027\u7684\u68C0\u6D4B\uFF1B\u65B9\u7247\uFF0C\u4F60\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\u3002",
  refaen: "\u6CD5\u6069",
  refaen_info: "\u4E00\u540D\u89D2\u8272\u7FFB\u9762\u6216\u6A2A\u7F6E\u540E\uFF0C\u4F60\u53EF\u4EE4\u5176\u6478\u4E00\u5F20\u724C\u3002",
  dcfaen: "\u6CD5\u6069",
  dcfaen_info: "\u4E00\u540D\u89D2\u8272\u7FFB\u81F3\u6B63\u9762\u6216\u6A2A\u7F6E\u540E\uFF0C\u4F60\u53EF\u4EE4\u5176\u6478\u4E00\u5F20\u724C\u3002",
  reshizhi: "\u77E2\u5FD7",
  reshizhi_info: "\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A1\uFF0C\u5219\u4F60\u7684\u3010\u95EA\u3011\u89C6\u4E3A\u3010\u6740\u3011\uFF0C\u4E14\u5F53\u4F60\u4F7F\u7528\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u4E3A\u4E00\u5F20\u3010\u95EA\u3011\u7684\u975E\u8F6C\u5316\u666E\u901A\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  re_guotufengji: "\u754C\u90ED\u56FE\u9022\u7EAA",
  re_guotufengji_prefix: "\u754C",
  rejigong: "\u6025\u653B",
  rejigong2: "\u6025\u653B",
  rejigong_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u81F3\u591A\u4E09\u5F20\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650\u57FA\u6570\u6539\u4E3AX\uFF0C\u4E14\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5X\u4E0D\u5C0F\u4E8EY\uFF0C\u5219\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u5185\u9020\u6210\u7684\u4F24\u5BB3\u503C\u4E4B\u548C\uFF0CY\u4E3A\u4F60\u672C\u56DE\u5408\u5185\u56E0\u3016\u6025\u653B\u3017\u6478\u724C\u800C\u5F97\u5230\u7684\u724C\u7684\u6570\u91CF\u603B\u548C\uFF09",
  ol_jiangwei: "\u754C\u59DC\u7EF4",
  ol_jiangwei_prefix: "\u754C",
  oltiaoxin: "\u6311\u8845",
  oltiaoxin_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5185\u5305\u542B\u4F60\u7684\u89D2\u8272\u3002\u7136\u540E\u9664\u975E\u8BE5\u89D2\u8272\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u4E14\u6B64\u3010\u6740\u3011\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\uFF0C\u5426\u5219\u4F60\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u6B64\u6280\u80FD\u4E8E\u6B64\u51FA\u724C\u9636\u6BB5\u5185\u4FEE\u6539\u4E3A\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\u3002",
  olzhiji: "\u5FD7\u7EE7",
  olzhiji_info: "\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\u6216\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u6CA1\u6709\u624B\u724C\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u83B7\u5F97\u3016\u89C2\u661F\u3017\u3002",
  decadezhenjun: "\u9547\u519B",
  decadezhenjun_info: "\u51C6\u5907\u9636\u6BB5\u6216\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u540D\u89D2\u8272X\u5F20\u724C\uFF08X\u4E3A\u5176\u624B\u724C\u6570\u51CF\u4F53\u529B\u503C\u4E14\u81F3\u5C11\u4E3A1\uFF09\uFF0C\u82E5\u5176\u4E2D\u6CA1\u6709\u88C5\u5907\u724C\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u4F60\u5F03\u4E00\u5F20\u724C\uFF1B2.\u8BE5\u89D2\u8272\u6478\u7B49\u91CF\u7684\u724C\u3002",
  decadejingce: "\u7CBE\u7B56",
  decadejingce_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u8FC7\u7684\u724C\u6570\u4E0D\u5C0F\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u53EF\u6267\u884C\u4E00\u4E2A\u6478\u724C\u9636\u6BB5\u6216\u51FA\u724C\u9636\u6BB5\uFF1B\u82E5\u8FD9\u4E9B\u724C\u5305\u542B\u7684\u82B1\u8272\u6570\u4E5F\u4E0D\u5C0F\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u5C06\u201C\u6216\u201D\u6539\u4E3A\u201C\u548C\u201D\u3002",
  re_guanping: "\u754C\u5173\u5E73",
  re_guanping_prefix: "\u754C",
  relongyin: "\u9F99\u541F",
  relongyin_info: "\u5F53\u4E00\u540D\u89D2\u8272\u4E8E\u5176\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u3010\u6740\u3011\u65F6\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u5F20\u724C\u4EE4\u6B64\u3010\u6740\u3011\u4E0D\u8BA1\u5165\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u6B21\u6570\u3002\u82E5\u6B64\u3010\u6740\u3011\u4E3A\u7EA2\u8272\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u82E5\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u4E0E\u6B64\u3010\u6740\u3011\u70B9\u6570\u76F8\u540C\uFF0C\u5219\u4F60\u91CD\u7F6E\u201C\u7AED\u5FE0\u201D\u3002",
  jiezhong: "\u7AED\u5FE0",
  jiezhong_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u8865\u81F3\u4F53\u529B\u4E0A\u9650\u3002",
  re_caifuren: "\u754C\u8521\u592B\u4EBA",
  re_caifuren_prefix: "\u754C",
  reqieting: "\u7A83\u542C",
  reqieting_info: "\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u672C\u56DE\u5408\u5185\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u53EF\u5C06\u5176\u88C5\u5907\u533A\u5185\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u88C5\u5907\u533A\u5185\uFF1B\u82E5\u5176\u672C\u56DE\u5408\u5185\u672A\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u8FC7\u724C\uFF0C\u5219\u4F60\u53EF\u6478\u4E00\u5F20\u724C\u3002",
  rexianzhou: "\u732E\u5DDE",
  rexianzhou_info: "\u9650\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u5C06\u88C5\u5907\u533A\u5185\u7684\u6240\u6709\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u4F60\u56DE\u590DX\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u5BF9\u5176\u653B\u51FB\u8303\u56F4\u5185\u7684\u81F3\u591AX\u540D\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\uFF08X\u4E3A\u4F60\u4EE5\u6B64\u6CD5\u7ED9\u51FA\u7684\u724C\u6570\uFF09\u3002",
  xin_zhonghui: "\u754C\u949F\u4F1A",
  xin_zhonghui_prefix: "\u754C",
  xinquanji: "\u6743\u8BA1",
  xinquanji_info: "\u2460\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u6216\u5176\u4ED6\u89D2\u8272\u4E0D\u56E0\u4F60\u7684\u8D60\u4E88\u6216\u4EA4\u7ED9\u800C\u5F97\u5230\u4F60\u7684\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u6743\u201D\u3002\u2461\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u201C\u6743\u201D\u7684\u6570\u91CF\uFF09\u3002",
  xinzili: "\u81EA\u7ACB",
  xinzili_info: "\u89C9\u9192\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u201C\u6743\u201D\u6570\u5927\u4E8E2\uFF0C\u5219\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E24\u5F20\u724C\uFF0C\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u83B7\u5F97\u3016\u6392\u5F02\u3017\u3002",
  xinpaiyi: "\u6392\u5F02",
  xinpaiyi_backup: "\u6392\u5F02",
  xinpaiyi_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u9879\u5404\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u79FB\u53BB\u4E00\u5F20\u201C\u6743\u201D\u5E76\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u4EE4\u4E00\u540D\u89D2\u8272\u6478X\u5F20\u724C\u3002\u2461\u5BF9\u81F3\u591AX\u540D\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\u3002\uFF08X\u4E3A\u201C\u6743\u201D\u6570\uFF09",
  re_guyong: "\u754C\u987E\u96CD",
  re_guyong_prefix: "\u754C",
  reshenxing: "\u614E\u884C",
  reshenxing_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u4F60\u672C\u9636\u6BB5\u5185\u53D1\u52A8\u8FC7\u3016\u614E\u884C\u3017\u7684\u6B21\u6570\u4E14\u81F3\u5C11\u4E3A0\uFF0C\u81F3\u591A\u4E3A2\uFF09\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002",
  rebingyi: "\u79C9\u58F9",
  rebingyi_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u5C55\u793A\u6240\u6709\u624B\u724C\u3002\u82E5\u8FD9\u4E9B\u724C\uFF1A\u989C\u8272\u5747\u76F8\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u81F3\u591AX\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u624B\u724C\u6570\uFF09\uFF1B\u989C\u8272\u70B9\u6570\u5747\u76F8\u540C\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  re_jiaxu: "\u754C\u8D3E\u8BE9",
  re_jiaxu_prefix: "\u754C",
  rewansha: "\u5B8C\u6740",
  rewansha_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u4E0D\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u7684\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u3010\u6843\u3011\u3002\u2461\u5F53\u6709\u89D2\u8272\u4E8E\u4F60\u7684\u56DE\u5408\u5185\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u4EE4\u5176\u4EE5\u5916\u7684\u6240\u6709\u5176\u4ED6\u89D2\u8272\u7684\u975E\u9501\u5B9A\u6280\u5931\u6548\u76F4\u5230\u6B64\u6FD2\u6B7B\u72B6\u6001\u7ED3\u7B97\u7ED3\u675F\u3002",
  reluanwu: "\u4E71\u6B66",
  reluanwu_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5BF9\u8DDD\u79BB\u6700\u8FD1\uFF08\u6216\u4E4B\u4E00\uFF09\u7684\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1B\u2461\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u4F60\u53EF\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\u3002",
  reweimu: "\u5E37\u5E55",
  reweimu_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u4E0D\u80FD\u6210\u4E3A\u9ED1\u8272\u9526\u56CA\u724C\u7684\u76EE\u6807\u3002\u2461\u5F53\u4F60\u4E8E\u56DE\u5408\u5185\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u9632\u6B62\u6B64\u4F24\u5BB3\u5E76\u64782X\u5F20\u724C\uFF08X\u4E3A\u4F24\u5BB3\u503C\uFF09\u3002",
  ol_lusu: "\u754C\u9C81\u8083",
  ol_lusu_prefix: "\u754C",
  olhaoshi: "\u597D\u65BD",
  olhaoshi_info: "\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u591A\u6478\u4E24\u5F20\u724C\u3002\u7136\u540E\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5927\u4E8E5\uFF0C\u5219\u4F60\u5C06\u624B\u724C\u6570\u7684\u4E00\u534A\uFF08\u5411\u4E0B\u53D6\u6574\uFF09\u4EA4\u7ED9\u4E00\u540D\u624B\u724C\u6700\u5C11\u5176\u4ED6\u89D2\u8272\u5E76\u83B7\u5F97\u5982\u4E0B\u6548\u679C\u76F4\u5230\u4F60\u4E0B\u56DE\u5408\u5F00\u59CB\uFF1A\u5F53\u4F60\u6210\u4E3A\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u76EE\u6807\u540E\uFF0C\u5176\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\u3002",
  oldimeng: "\u7F14\u76DF",
  oldimeng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE4\u4E24\u540D\u624B\u724C\u6570\u4E4B\u5DEE\u4E0D\u5927\u4E8E\u4F60\u724C\u6570\u7684\u5176\u4ED6\u89D2\u8272\u4EA4\u6362\u624B\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u8FD9\u4E24\u540D\u89D2\u8272\u624B\u724C\u6570\u4E4B\u5DEE\uFF09\u3002",
  rejijiang: "\u6FC0\u5C06",
  rejijiang1: "\u6FC0\u5C06",
  rejijiang2: "\u6FC0\u5C06",
  rejijiang_info: "\u4E3B\u516C\u6280\u3002\u2460\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u6216\u6253\u51FA\u3010\u6740\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u4ED6\u8700\u52BF\u529B\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u6253\u51FA\u4E00\u5F20\u3010\u6740\u3011\u3002\u82E5\u6709\u89D2\u8272\u54CD\u5E94\uFF0C\u5219\u4F60\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E86\u6B64\u3010\u6740\u3011\u3002\u2461\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u6709\u8700\u52BF\u529B\u89D2\u8272\u4E8E\u56DE\u5408\u5916\u4F7F\u7528\u6216\u6253\u51FA\u3010\u6740\u3011\u65F6\uFF0C\u5176\u53EF\u4EE5\u4EE4\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  xin_yufan: "\u754C\u865E\u7FFB",
  xin_yufan_prefix: "\u754C",
  xinzongxuan: "\u7EB5\u7384",
  xinzongxuan_info: "\u5F53\u4F60\u7684\u724C\u56E0\u5F03\u7F6E\u800C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u53EF\u5C06\u5176\u4E2D\u7684\u4EFB\u610F\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u3002\u82E5\u5269\u4F59\u7684\u724C\u4E2D\u6709\u9526\u56CA\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u5176\u4E2D\u7684\u4E00\u5F20\u3002",
  xinzhiyan: "\u76F4\u8A00",
  xinzhiyan_info: "\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\uFF08\u6B63\u9762\u671D\u4E0A\u79FB\u52A8\uFF09\u3002\u82E5\u6B64\u724C\u4E3A\u57FA\u672C\u724C\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u4E3A\u88C5\u5907\u724C\uFF0C\u5219\u5176\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u4F7F\u7528\u6B64\u88C5\u5907\u724C\u3002",
  re_xiahoushi: "\u754C\u590F\u4FAF\u6C0F",
  re_xiahoushi_prefix: "\u754C",
  reqiaoshi: "\u6A35\u62FE",
  reqiaoshi_info: "\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E0E\u5176\u76F8\u7B49\uFF0C\u5219\u4F60\u53EF\u4EE5\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\u3002\u82E5\u8FD9\u4E24\u5F20\u724C\u82B1\u8272\u76F8\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u91CD\u590D\u6B64\u6B65\u9AA4\u3002",
  reyanyu: "\u71D5\u8BED",
  reyanyu2: "\u71D5\u8BED",
  reyanyu_info: "\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u91CD\u94F8\u3010\u6740\u3011\u3002\u2461\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u7537\u6027\u89D2\u8272\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u672C\u9636\u6BB5\u5185\u53D1\u52A8\u8FC7\u3016\u71D5\u8BED\u2460\u3017\u7684\u6B21\u6570\u4E14\u81F3\u591A\u4E3A3\uFF09\u3002",
  rehujia: "\u62A4\u9A7E",
  rehujia_info: "\u4E3B\u516C\u6280\u3002\u2460\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u3010\u95EA\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u4ED6\u9B4F\u52BF\u529B\u89D2\u8272\u9009\u62E9\u662F\u5426\u6253\u51FA\u4E00\u5F20\u3010\u95EA\u3011\u3002\u82E5\u6709\u89D2\u8272\u54CD\u5E94\uFF0C\u5219\u4F60\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E86\u4E00\u5F20\u3010\u95EA\u3011\u3002\u2461\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u6709\u9B4F\u52BF\u529B\u89D2\u8272\u4E8E\u56DE\u5408\u5916\u4F7F\u7528\u6216\u6253\u51FA\u3010\u95EA\u3011\u65F6\uFF0C\u5176\u53EF\u4EE5\u4EE4\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  ol_xuhuang: "\u754C\u5F90\u6643",
  ol_xuhuang_prefix: "\u754C",
  olduanliang: "\u65AD\u7CAE",
  olduanliang_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u975E\u9526\u56CA\u724C\u5F53\u505A\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u4F7F\u7528\u3002\u82E5\u4F60\u4E8E\u5F53\u524D\u56DE\u5408\u5185\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u4F7F\u7528\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u65E0\u8DDD\u79BB\u9650\u5236\u3002",
  oljiezi: "\u622A\u8F8E",
  oljiezi_info: "\u2460\u5F53\u6709\u89D2\u8272\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\u540E\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002\u82E5\u8BE5\u89D2\u8272\uFF1A\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u5C11\u4E14\u6CA1\u6709\u201C\u8F8E\u201D\uFF0C\u5219\u5176\u83B7\u5F97\u4E00\u679A\u201C\u8F8E\u201D\u3002\u5426\u5219\u5176\u6478\u4E00\u5F20\u724C\u3002\u2461\u4E00\u540D\u89D2\u8272\u7684\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u6709\u201C\u8F8E\u201D\uFF0C\u5219\u4F60\u79FB\u53BB\u5176\u201C\u8F8E\u201D\uFF0C\u7136\u540E\u4EE4\u5176\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\u6478\u724C\u9636\u6BB5\u3002",
  re_madai: "\u754C\u9A6C\u5CB1",
  re_madai_prefix: "\u754C",
  reqianxi: "\u6F5C\u88AD",
  reqianxi_info: "\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u9009\u62E9\u4E00\u540D\u8DDD\u79BB\u4E3A1\u7684\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u4E8E\u672C\u56DE\u5408\u5185\uFF1A{\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u4E0E\u6B64\u724C\u989C\u8272\u76F8\u540C\u7684\u624B\u724C\uFF0C\u4E14\u5176\u88C5\u5907\u533A\u5185\u4E0E\u6B64\u724C\u989C\u8272\u76F8\u540C\u7684\u9632\u5177\u724C\u65E0\u6548\uFF0C\u4E14\u5F53\u5176\u56DE\u590D\u4F53\u529B\u65F6\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002}",
  re_guohuanghou: "\u754C\u90ED\u7687\u540E",
  re_guohuanghou_prefix: "\u754C",
  rejiaozhao: "\u77EB\u8BCF",
  rejiaozhao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u624B\u724C\uFF0C\u5E76\u4EE4\u4E00\u540D\u8DDD\u79BB\u4F60\u6700\u8FD1\u7684\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u79CD\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u724C\u540D\u3002\u4F60\u53EF\u5C06\u6B64\u724C\u5F53\u505A\u5176\u58F0\u660E\u7684\u724C\u4F7F\u7528\u76F4\u5230\u6B64\u9636\u6BB5\u7ED3\u675F\uFF08\u4F60\u4E0D\u662F\u6B64\u724C\u7684\u5408\u6CD5\u76EE\u6807\uFF09\u3002",
  rejiaozhao_lv2: "\u77EB\u8BCF\xB7\u5347\u7EA7 Lv.1",
  rejiaozhao_lv2_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\uFF08\u4F60\u4E0D\u662F\u6B64\u724C\u7684\u5408\u6CD5\u76EE\u6807\uFF09\u3002",
  rejiaozhao_lv3: "\u77EB\u8BCF\xB7\u5347\u7EA7 Lv.2",
  rejiaozhao_lv3_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u79CD\u7C7B\u578B\u5404\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\u3002",
  redanxin: "\u6B9A\u5FC3",
  redanxin_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u5347\u7EA7\u3016\u77EB\u8BCF\u3017\u3002",
  xin_wuguotai: "\u754C\u5434\u56FD\u592A",
  xin_wuguotai_prefix: "\u754C",
  xinganlu: "\u7518\u9732",
  xinganlu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u4EE4\u4E24\u540D\u89D2\u8272\u4EA4\u6362\u88C5\u5907\u533A\u5185\u7684\u724C\uFF0C\u7136\u540E\u82E5\u8FD9\u4E24\u540D\u89D2\u8272\u88C5\u5907\u533A\u5185\u724C\u6570\u5DEE\u7684\u7EDD\u5BF9\u503C\u5927\u4E8E\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\u3002",
  xinbuyi: "\u8865\u76CA",
  xinbuyi_info: "\u4E00\u540D\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u5C55\u793A\u5176\u4E00\u5F20\u624B\u724C\u3002\u82E5\u6B64\u724C\u4E0D\u4E3A\u57FA\u672C\u724C\uFF0C\u5219\u5176\u5F03\u7F6E\u6B64\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u82E5\u5176\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u79FB\u52A8\u524D\u4E3A\u5176\u7684\u552F\u4E00\u4E00\u5F20\u624B\u724C\uFF0C\u5219\u5176\u6478\u4E00\u5F20\u724C\u3002",
  decadexianzhen: "\u9677\u9635",
  decadexianzhen2: "\u9677\u9635",
  decadexianzhen_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF1A\u672C\u56DE\u5408\u4F60\u65E0\u89C6\u8BE5\u89D2\u8272\u7684\u9632\u5177\uFF0C\u4E14\u5BF9\u5176\u4F7F\u7528\u724C\u6CA1\u6709\u6B21\u6570\u548C\u8DDD\u79BB\u9650\u5236\uFF0C\u4E14\u672C\u56DE\u5408\u5BF9\u5176\u4F7F\u7528\u724C\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\uFF08\u6BCF\u79CD\u724C\u540D\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF09\uFF1B\u82E5\u4F60\u6CA1\u8D62\uFF1A\u4F60\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u3010\u6740\u3011\uFF0C\u4E14\u3010\u6740\u3011\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002",
  decadejinjiu: "\u7981\u9152",
  decadejinjiu_info: "\u9501\u5B9A\u6280\u3002\u4F60\u7684\u3010\u9152\u3011\u7684\u724C\u540D\u5747\u89C6\u4E3A\u3010\u6740\u3011\u4E14\u70B9\u6570\u89C6\u4E3AK\uFF1B\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u3010\u9152\u3011\u3002",
  dc_xushu: "\u65B0\u6740\u5F90\u5EB6",
  dc_xushu_prefix: "\u65B0\u6740",
  rezhuhai: "\u8BDB\u5BB3",
  rezhuhai_info: "\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u672C\u56DE\u5408\u5185\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A\u3010\u6740\u3011\u5BF9\u5176\u4F7F\u7528\u3002\u2489\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u3002",
  xsqianxin: "\u6F5C\u5FC3",
  xsqianxin_info: "\u89C9\u9192\u6280\u3002\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u83B7\u5F97\u3016\u8350\u8A00\u3017\u3002",
  rejianyan: "\u8350\u8A00",
  rejianyan_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u9879\u5404\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u9009\u62E9\u4E00\u79CD\u989C\u8272\u6216\u4E00\u79CD\u724C\u7684\u7C7B\u522B\uFF0C\u7136\u540E\u7CFB\u7EDF\u4ECE\u724C\u5806\u4E2D\u68C0\u7D22\u51FA\u4E00\u5F20\u6EE1\u8DB3\u8BE5\u6761\u4EF6\u7684\u724C\u5E76\u5C55\u793A\u4E4B\u3002\u7136\u540E\u4F60\u5C06\u6B64\u724C\u4EA4\u7ED9\u4E00\u540D\u7537\u6027\u89D2\u8272\u6216Key\u52BF\u529B\u89D2\u8272\u3002",
  re_zhanghe: "\u754C\u5F20\u90C3",
  re_zhanghe_prefix: "\u754C",
  reqiaobian: "\u5DE7\u53D8",
  reqiaobian_info: "\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E24\u679A\u201C\u53D8\u201D\u3002\u2461\u5224\u5B9A\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u5F20\u724C\u6216\u4E00\u679A\u201C\u53D8\u201D\u5E76\u8DF3\u8FC7\u6B64\u9636\u6BB5\u3002\u2462\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u5F20\u724C\u6216\u4E00\u679A\u201C\u53D8\u201D\u5E76\u8DF3\u8FC7\u6B64\u9636\u6BB5\uFF0C\u7136\u540E\u53EF\u4EE5\u83B7\u5F97\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\u3002\u2463\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u5F20\u724C\u6216\u4E00\u679A\u201C\u53D8\u201D\u5E76\u8DF3\u8FC7\u6B64\u9636\u6BB5\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u3002\u2464\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u5F20\u724C\u6216\u4E00\u679A\u201C\u53D8\u201D\u5E76\u8DF3\u8FC7\u6B64\u9636\u6BB5\u3002\u2465\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u3016\u5DE7\u53D8\u2465\u3017\u8BB0\u5F55\u4E2D\u4E0D\u5305\u542B\u4F60\u7684\u624B\u724C\u6570\uFF0C\u5219\u4F60\u83B7\u5F97\u4E00\u679A\u201C\u53D8\u201D\u5E76\u8BB0\u5F55\u4F60\u7684\u624B\u724C\u6570\u3002",
  olbeige: "\u60B2\u6B4C",
  olbeige_info: "\u5F53\u6709\u89D2\u8272\u53D7\u5230\u6E20\u9053\u4E3A\u3010\u6740\u3011\u7684\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u6709\u724C\uFF0C\u4F60\u53EF\u4EE4\u5176\u8FDB\u884C\u5224\u5B9A\u3002\u7136\u540E\u4F60\u53EF\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u6839\u636E\u5224\u5B9A\u7ED3\u679C\u6267\u884C\u4EE5\u4E0B\u7684\u4E00\u4E2A\u9009\u9879\uFF1A\u2665\uFF0C\u5176\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u2666\uFF0C\u5176\u6478\u4E24\u5F20\u724C\uFF1B\u2663\uFF0C\u4F24\u5BB3\u6765\u6E90\u5F03\u7F6E\u4E24\u5F20\u724C\uFE0F\uFF1B\u2660\uFF0C\u4F24\u5BB3\u6765\u6E90\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\u3002\u82E5\u4F60\u5F03\u7F6E\u7684\u724C\u4E0E\u5224\u5B9A\u7ED3\u679C\uFF1A\u70B9\u6570\u76F8\u540C\uFF0C\u5219\u4F60\u83B7\u5F97\u4F60\u5F03\u7F6E\u7684\u724C\uFF1B\u82B1\u8272\u76F8\u540C\uFF0C\u5219\u4F60\u83B7\u5F97\u5224\u5B9A\u724C\u3002",
  dc_bulianshi: "\u754C\u6B65\u7EC3\u5E08",
  dc_bulianshi_prefix: "\u754C",
  dcanxu: "\u5B89\u6064",
  dcanxu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E24\u540D\u624B\u724C\u6570\u4E0D\u540C\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u5176\u4E2D\u624B\u724C\u5C11\u7684\u89D2\u8272\u83B7\u5F97\u624B\u724C\u591A\u7684\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\u5E76\u5C55\u793A\u4E4B\u3002\u7136\u540E\u82E5\u6B64\u724C\u4E0D\u4E3A\u9ED1\u6843\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u82E5\u8FD9\u4E24\u540D\u89D2\u8272\u624B\u724C\u6570\u76F8\u7B49\uFF0C\u5219\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  dczhuiyi: "\u8FFD\u5FC6",
  dczhuiyi_info: "\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u4E0D\u4E3A\u51FB\u6740\u8005\u7684\u5176\u4ED6\u89D2\u8272\u6478X\u5F20\u724C\uFF08X\u4E3A\u5B58\u6D3B\u89D2\u8272\u6570\uFF09\uFF0C\u7136\u540E\u5176\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  re_jushou: "\u754C\u6CAE\u6388",
  re_jushou_prefix: "\u754C",
  dcshibei: "\u77E2\u5317",
  dcshibei_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4E8E\u4E00\u56DE\u5408\u5185\u7B2C\u4E00\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u5F53\u4F60\u4E8E\u4E00\u56DE\u5408\u5185\u7B2C\u4E8C\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  dcjianying: "\u6E10\u8425",
  dcjianying_info: "\u5F53\u4F60\u4F7F\u7528\u4E0E\u4F60\u4F7F\u7528\u7684\u4E0A\u4E00\u5F20\u724C\u70B9\u6570\u6216\u82B1\u8272\u76F8\u540C\u7684\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002",
  re_duji: "\u754C\u675C\u757F",
  re_duji_prefix: "\u754C",
  reandong: "\u5B89\u4E1C",
  reandong_info: "\u5F53\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4F24\u5BB3\u6765\u6E90\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u9632\u6B62\u6B64\u4F24\u5BB3\u3002\u7136\u540E\u5176\u2665\u724C\u4E0D\u8BA1\u5165\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650\uFF1B\u2489\u4F60\u89C2\u770B\u5176\u624B\u724C\u5E76\u83B7\u5F97\u5176\u4E2D\u7684\u6240\u6709\u2665\u724C\uFF0C\u82E5\u5176\u6CA1\u6709\u624B\u724C\uFF0C\u5219\u4F60\u4E0B\u6B21\u53D1\u52A8\u3016\u5B89\u4E1C\u3017\u65F6\u6539\u4E3A\u81EA\u884C\u9009\u62E9\u3002",
  reyingshi: "\u5E94\u52BF",
  reyingshi_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u624B\u724C\uFF0C\u9009\u62E9\u4E00\u540D\u89D2\u8272A\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272B\uFF0C\u5C55\u793A\u724C\u5806\u4E2D\u4E0E\u5C55\u793A\u724C\u82B1\u8272\u70B9\u6570\u5747\u76F8\u540C\u7684\u6240\u6709\u724C\u3002A\u53EF\u4EE5\u5BF9B\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u7136\u540E\u83B7\u5F97\u4F60\u5C55\u793A\u7684\u724C\u3002\u82E5A\u56E0\u6B64\u3010\u6740\u3011\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219A\u83B7\u5F97\u724C\u5806\u4E2D\u7684\u5C55\u793A\u724C\u3002",
  dcqiaomeng: "\u8DAB\u731B",
  dcqiaomeng_info: "\u5F53\u4F60\u4F7F\u7528\u9ED1\u8272\u724C\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u76EE\u6807\u89D2\u8272\u4E2D\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u4E3A\uFF1A\u88C5\u5907\u724C\uFF0C\u4F60\u83B7\u5F97\u6B64\u724C\uFF1B\u9526\u56CA\u724C\uFF0C\u4F60\u4EE4\u6B64\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002",
  dc_gongsunzan: "\u65B0\u6740\u516C\u5B59\u74D2",
  dc_gongsunzan_prefix: "\u65B0\u6740",
  re_liuchen: "\u754C\u5218\u8C0C",
  re_liuchen_prefix: "\u754C",
  rezhanjue: "\u6218\u7EDD",
  rezhanjue_effect: "\u6218\u7EDD",
  rezhanjue_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u672C\u9636\u6BB5\u5185\u56E0\u3016\u6218\u7EDD\u3017\u5F97\u5230\u8FC7\u7684\u724C\u6570\u5C0F\u4E8E3\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u4E0D\u5177\u6709\u201C\u52E4\u738B\u201D\u6807\u8BB0\u7684\u624B\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528\u3002\u6B64\u3010\u51B3\u6597\u3011\u4F7F\u7528\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u7136\u540E\u6240\u6709\u56E0\u6B64\u3010\u51B3\u6597\u3011\u53D7\u5230\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u4E5F\u5404\u6478\u4E00\u5F20\u724C\u3002",
  reqinwang: "\u52E4\u738B",
  reqinwang_info: "\u4E3B\u516C\u6280\u3002\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6240\u6709\u5176\u4ED6\u8700\u52BF\u529B\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u4EA4\u7ED9\u4F60\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u4EE4\u9009\u62E9\u662F\u7684\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002",
  shizhan: "\u52BF\u65A9",
  shizhan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\u3002",
  ol_xunyu: "\u754C\u8340\u5F67",
  ol_xunyu_prefix: "\u754C",
  oljieming: "\u8282\u547D",
  oljieming_info: "\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\u6216\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u89D2\u8272\u6478X\u5F20\u724C\u3002\u7136\u540E\u82E5\u5176\u624B\u724C\u6570\u5927\u4E8EX\uFF0C\u5219\u5176\u5C06\u624B\u724C\u5F03\u7F6E\u81F3X\u5F20\uFF08X\u4E3A\u5176\u4F53\u529B\u4E0A\u9650\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
  re_liufeng: "\u754C\u5218\u5C01",
  re_liufeng_prefix: "\u754C",
  rexiansi: "\u9677\u55E3",
  rexiansi2: "\u9677\u55E3",
  rexiansi_info: "\u2460\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u81F3\u4E24\u540D\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u9006\u201D\u3002\u2461\u5F53\u4E00\u540D\u89D2\u8272\u9700\u8981\u5BF9\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65F6\uFF0C\u5176\u53EF\u4EE5\u79FB\u53BB\u4E24\u5F20\u201C\u9006\u201D\uFF0C\u7136\u540E\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002\u2462\u82E5\u4F60\u7684\u201C\u9006\u201D\u6570\u5927\u4E8E\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u5F20\u201C\u9006\u201D\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  re_sp_taishici: "\u754CSP\u592A\u53F2\u6148",
  re_sp_taishici_prefix: "\u754CSP",
  rejixu: "\u51FB\u865A",
  rejixu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u82E5\u4F60\u6709\u624B\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u9009\u62E9\u81F3\u591AX\u540D\u89D2\u8272\uFF0C\u4EE4\u8FD9\u4E9B\u89D2\u8272\u731C\u6D4B\u4F60\u7684\u624B\u724C\u533A\u4E2D\u662F\u5426\u6709\u3010\u6740\u3011\u3002\u82E5\u4F60\uFF1A\u6709\u3010\u6740\u3011\uFF0C\u5219\u4F60\u672C\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+Y\uFF0C\u4E14\u5F53\u4F60\u4E8E\u672C\u9636\u6BB5\u5185\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u8FD9Y\u540D\u89D2\u8272\u4E5F\u6210\u4E3A\u6B64\u3010\u6740\u3011\u7684\u76EE\u6807\uFF1B\u6CA1\u6709\u3010\u6740\u3011\uFF0C\u5219\u4F60\u5F03\u7F6E\u8FD9Y\u540D\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C\u3002\u7136\u540E\u4F60\u6478Y\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u503C\uFF0CY\u4E3A\u8FD9\u4E9B\u89D2\u8272\u4E2D\u731C\u9519\u7684\u89D2\u8272\u6570\uFF09\u3002",
  ol_dianwei: "\u754C\u5178\u97E6",
  ol_dianwei_prefix: "\u754C",
  olqiangxi: "\u5F3A\u88AD",
  olqiangxi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\u3002\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u6B66\u5668\u724C\u6216\u53D7\u52301\u70B9\u65E0\u6765\u6E90\u4F24\u5BB3\uFF0C\u7136\u540E\u5BF9\u4E00\u540D\u672C\u56DE\u5408\u5185\u672A\u6210\u4E3A\u8FC7\u3016\u5F3A\u88AD\u3017\u76EE\u6807\u7684\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  olninge: "\u72DE\u6076",
  olninge_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4E00\u540D\u89D2\u8272A\u4E8E\u4E00\u56DE\u5408\u5185\u7B2C\u4E8C\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5A\u6216\u4F24\u5BB3\u6765\u6E90\u4E3A\u4F60\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u5176\u88C5\u5907\u533A\u6216\u5224\u5B9A\u533A\u5185\u7684\u4E00\u5F20\u724C\u3002",
  re_zhuhuan: "\u754C\u6731\u6853",
  re_zhuhuan_prefix: "\u754C",
  refenli: "\u594B\u52B1",
  refenli_info: "\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u4F60\u53EF\u4EE5\u8DF3\u8FC7\u5224\u5B9A\u9636\u6BB5\u548C\u6478\u724C\u9636\u6BB5\uFF1B\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u4F60\u53EF\u4EE5\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\uFF1B\u82E5\u4F60\u7684\u88C5\u5907\u533A\u91CC\u6709\u724C\u4E14\u6570\u91CF\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u4F60\u53EF\u4EE5\u8DF3\u8FC7\u5F03\u724C\u9636\u6BB5\u3002",
  //破界石不值钱了 就逮着免费突破硬削是吧
  repingkou: "\u5E73\u5BC7",
  repingkou_info: "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u81F3\u591AX\u540D\u5176\u4ED6\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u8DF3\u8FC7\u7684\u9636\u6BB5\u6570\uFF09\u3002\u82E5\u4F60\u9009\u62E9\u7684\u89D2\u8272\u6570\u5C0F\u4E8EX\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u968F\u673A\u5F03\u7F6E\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\u3002",
  dc_liru: "\u754C\u674E\u5112",
  dc_liru_prefix: "\u754C",
  dcmieji: "\u706D\u8BA1",
  dcmieji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u6B66\u5668\u724C\u6216\u9ED1\u8272\u9526\u56CA\u724C\u3002\u4F60\u5C06\u6B64\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u5F03\u7F6E\u4E00\u5F20\u9526\u56CA\u724C\uFF1B\u2489\u4F9D\u6B21\u5F03\u7F6E\u4E24\u5F20\u975E\u9526\u56CA\u724C\u3002",
  dcfencheng: "\u711A\u57CE",
  dcfencheng_info: "\u9650\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6307\u5B9A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u4ECE\u5176\u5F00\u59CB\u7684\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u5F03\u7F6E\u81F3\u5C11X\u5F20\u724C\uFF08X\u4E3A\u4E0A\u4E00\u540D\u89D2\u8272\u5F03\u7F6E\u7684\u724C\u6570+1\uFF09\u3002\u2489\u4F60\u5BF9\u5176\u9020\u62102\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
  oljiang: "\u6FC0\u6602",
  oljiang_info: "\u2460\u5F53\u4F60\u4F7F\u7528\u3010\u51B3\u6597\u3011\u6216\u7EA2\u8272\u3010\u6740\u3011\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u6216\u6210\u4E3A\u3010\u51B3\u6597\u3011\u6216\u7EA2\u8272\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002\u2461\u5F53\u6709\u3010\u51B3\u6597\u3011\u6216\u7EA2\u8272\u3010\u6740\u3011\u4E8E\u6BCF\u56DE\u5408\u5185\u9996\u6B21\u56E0\u5F03\u7F6E\u800C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u83B7\u5F97\u8FD9\u4E9B\u724C\u3002",
  re_xunyou: "\u754C\u8340\u6538",
  re_xunyou_prefix: "\u754C",
  reqice: "\u5947\u7B56",
  reqice_info: "\u51FA\u724C\u9636\u6BB5\u9650X\u6B21\uFF08X\u4E3A\u4F60\u7684\u201C\u5947\u7B56\u201D\u6570+1\uFF09\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u624B\u724C\u5F53\u505A\u4EFB\u610F\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\u3002",
  rezhiyu: "\u667A\u611A",
  rezhiyu_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u4EE4\u4F24\u5BB3\u6765\u6E90\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u3002\u82E5\u4F60\u5C55\u793A\u7684\u724C\u989C\u8272\u5747\u76F8\u540C\uFF0C\u4F60\u83B7\u5F971\u679A\u201C\u5947\u7B56\u201D\u76F4\u5230\u4E0B\u56DE\u5408\u7ED3\u675F\u4E14\u83B7\u5F97\u6765\u6E90\u5F03\u7F6E\u7684\u724C\u3002",
  re_caiyong: "\u754C\u8521\u9095",
  re_caiyong_prefix: "\u754C",
  rebizhuan: "\u8F9F\u64B0",
  rebizhuan_bg: "\u4E66",
  rebizhuan_info: "\u2460\u5F53\u4F60\u4F7F\u7528\u2660\u724C\u65F6\uFF0C\u6216\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u2660\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u4E66\u201D\uFF08\u4F60\u81F3\u591A\u62E5\u6709\u56DB\u5F20\u201C\u4E66\u201D\uFF09\u3002\u2461\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u201C\u4E66\u201D\u6570\uFF09\u3002",
  retongbo: "\u901A\u535A",
  retongbo_info: "\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u7528\u4EFB\u610F\u624B\u724C\u4EA4\u6362\u7B49\u91CF\u201C\u4E66\u201D\u3002\u7136\u540E\u82E5\u201C\u4E66\u201D\u6570\u81F3\u5C11\u4E3A4\uFF0C\u4F60\u53EF\u4EE5\u5C06\u56DB\u5F20\u201C\u4E66\u201D\u4EFB\u610F\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\u3002\u82E5\u4F60\u4EA4\u51FA\u7684\u724C\u82B1\u8272\u5404\u4E0D\u76F8\u540C\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u4E14\u201C\u4E66\u201D\u7684\u4E0A\u9650+1\uFF08\u81F3\u591A\u589E\u52A0\u7B49\u540C\u5B58\u6D3B\u89D2\u8272\u6570\u7684\u4E0A\u9650\uFF09\u3002",
  re_chengong: "\u754C\u9648\u5BAB",
  re_chengong_prefix: "\u754C",
  remingce: "\u660E\u7B56",
  remingce_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u3010\u6740\u3011\u6216\u88C5\u5907\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5176\u9009\u62E9\u4E00\u9879\uFF1A1.\u89C6\u4E3A\u5BF9\u4F60\u9009\u62E9\u7684\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u4E14\u82E5\u6B64\u724C\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u6267\u884C\u9009\u98792\uFF1B2.\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\u3002",
  re_sundeng: "\u754C\u5B59\u767B",
  re_sundeng_prefix: "\u754C",
  rekuangbi: "\u5321\u5F3C",
  rekuangbi_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5C06\u81F3\u591A\u4E09\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\u76F4\u5230\u6B64\u9636\u6BB5\u7ED3\u675F\u3002\u7136\u540E\u5F53\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u82E5\u4F60\uFF1A\u6709\u4E0E\u6B64\u724C\u82B1\u8272\u76F8\u540C\u7684\u201C\u5321\u5F3C\u201D\u724C\uFF0C\u4F60\u79FB\u53BB\u5176\u4E2D\u4E00\u5F20\u5E76\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\uFF1B\u6CA1\u6709\u4E0E\u6B64\u724C\u82B1\u8272\u76F8\u540C\u7684\u201C\u5321\u5F3C\u201D\u724C\uFF0C\u4F60\u968F\u673A\u79FB\u53BB\u4E00\u5F20\u201C\u5321\u5F3C\u201D\u724C\u5E76\u6478\u4E00\u5F20\u724C\u3002",
  dc_chenqun: "\u754C\u9648\u7FA4",
  dc_chenqun_prefix: "\u754C",
  repindi: "\u54C1\u7B2C",
  repindi_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u672C\u9636\u6BB5\u672A\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u8FC7\u7684\u7C7B\u578B\u7684\u724C\u5E76\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u5176\u6478X\u5F20\u724C\uFF1B2.\u5176\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u53D1\u52A8\u3016\u54C1\u7B2C\u3017\u7684\u6B21\u6570\uFF09\u3002\u7136\u540E\u82E5\u5176\u5DF2\u53D7\u4F24\uFF0C\u4F60\u6A2A\u7F6E\u6216\u91CD\u7F6E\u3002",
  re_mazhong: "\u754C\u9A6C\u5FE0",
  re_mazhong_prefix: "\u754C",
  refuman: "\u629A\u86EE",
  refuman_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u4EE4\u4E00\u540D\u89D2\u8272\u4ECE\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u3010\u6740\u3011\u3002\u7136\u540E\u5176\u4E8E\u5176\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u524D\u5931\u53BB\u6B64\u724C\u540E\uFF0C\u5176\u6478\u4E00\u5F20\u724C\uFF1B\u82E5\u5176\u56E0\u4F7F\u7528\u6216\u6253\u51FA\u5931\u53BB\u6B64\u724C\uFF0C\u5219\u6539\u4E3A\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\u3002",
  re_guanzhang: "\u754C\u5173\u5174\u5F20\u82DE",
  re_guanzhang_prefix: "\u754C",
  retongxin: "\u540C\u5FC3",
  retongxin_info: "\u9501\u5B9A\u6280\u3002\u4F60\u7684\u653B\u51FB\u8303\u56F4+2\u3002",
  re_wenpin: "\u754C\u6587\u8058",
  re_wenpin_prefix: "\u754C",
  rezhenwei: "\u9547\u536B",
  rezhenwei_info: "\u5F53\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6210\u4E3A\u3010\u6740\u3011\u6216\u9ED1\u8272\u9526\u56CA\u724C\u7684\u76EE\u6807\u65F6\uFF08\u4F7F\u7528\u8005\u4E0D\u4E3A\u4F60\uFF09\uFF0C\u82E5\u8BE5\u89D2\u8272\u7684\u4F53\u529B\u503C\u4E0D\u5927\u4E8E\u4F60\u4E14\u6B64\u724C\u7684\u76EE\u6807\u89D2\u8272\u6570\u4E3A1\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u9009\u62E9\u4E00\u9879\uFF1A1.\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u6B64\u3010\u6740\u3011\u6216\u9ED1\u8272\u9526\u56CA\u724C\u7684\u76EE\u6807\u8F6C\u79FB\u7ED9\u4F60\uFF1B2.\u4EE4\u6B64\u3010\u6740\u3011\u6216\u9ED1\u8272\u9526\u56CA\u724C\u65E0\u6548\u4E14\u5C06\u6B64\u3010\u6740\u3011\u6216\u9ED1\u8272\u9526\u56CA\u724C\u7F6E\u4E8E\u4F7F\u7528\u8005\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u7136\u540E\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u4F7F\u7528\u8005\u83B7\u5F97\u8FD9\u4E9B\u724C\u3002",
  ol_huangzhong: "\u754C\u9EC4\u5FE0",
  ol_huangzhong_prefix: "\u754C",
  remoshi: "\u6CA1\u77E2",
  remoshi_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u5176\u88C5\u5907\u533A\u91CC\u6709\u9632\u5177\u724C\u6216\u5750\u9A91\u724C\uFF0C\u4F60\u5C06\u6B64\u3010\u6740\u3011\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u7F6E\u4E8E\u5176\u6B66\u5C06\u724C\u4E0A\u3002\u2461\u5F53\u6709\u201C\u6CA1\u77E2\u201D\u724C\u7684\u89D2\u8272\u5931\u53BB\u9632\u5177\u724C\u6216\u5750\u9A91\u724C\u540E\uFF0C\u4F60\u83B7\u5F97\u5176\u201C\u6CA1\u77E2\u201D\u724C\u3002",
  dc_caozhi: "\u754C\u66F9\u690D",
  dc_caozhi_prefix: "\u754C",
  dcjiushi: "\u9152\u8BD7",
  dcjiushi_info: "\u2460\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u3010\u9152\u3011\u65F6\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u6B63\u9762\u5411\u4E0A\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\u3002\u2461\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u4E8E\u53D7\u5230\u4F24\u5BB3\u65F6\u80CC\u9762\u5411\u4E0A\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\u3002\u2462\u5F53\u4F60\u4F7F\u7528\u3010\u9152\u3011\u540E\uFF0C\u4F60\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u3002",
  olhuoji: "\u706B\u8BA1",
  olhuoji_info: "\u2460\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u3010\u706B\u653B\u3011\u4F7F\u7528\u3002\u2461\u4F60\u4F7F\u7528\u3010\u706B\u653B\u3011\u7684\u4F5C\u7528\u6548\u679C\u6539\u4E3A\u201C\u76EE\u6807\u89D2\u8272\u968F\u673A\u5C55\u793A\u4E00\u5F20\u624B\u724CA\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u4E0EA\u989C\u8272\u76F8\u540C\u7684\u624B\u724C\uFF0C\u5BF9\u76EE\u6807\u9020\u62101\u70B9\u706B\u5C5E\u6027\u4F24\u5BB3\u201D\u3002",
  olkanpo: "\u770B\u7834",
  olkanpo_info: "\u2460\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528\u3002\u2461\u4F60\u4F7F\u7528\u7684\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002",
  xinwangxi: "\u5FD8\u9699",
  xinwangxi_info: "\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u540E\uFF0C\u6216\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u76841\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\u3002",
  ol_yanwen: "\u754C\u989C\u826F\u6587\u4E11",
  ol_yanwen_prefix: "\u754C",
  olshuangxiong: "\u53CC\u96C4",
  olshuangxiong_info: "\u2460\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u672C\u56DE\u5408\u5185\u53EF\u4EE5\u5C06\u4E00\u5F20\u4E0E\u6B64\u724C\u989C\u8272\u4E0D\u540C\u7684\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528\u3002\u2461\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u4ECE\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u672C\u56DE\u5408\u5185\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u7684\u6240\u6709\u724C\u3002",
  re_zhuzhi: "\u754C\u6731\u6CBB",
  re_zhuzhi_prefix: "\u754C",
  reanguo: "\u5B89\u56FD",
  reanguo_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u82E5\u5176\uFF1A\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u5C11\uFF0C\u5176\u6478\u4E00\u5F20\u724C\uFF1B\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u4F4E\uFF0C\u5176\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u88C5\u5907\u533A\u5185\u724C\u6570\u4E3A\u5168\u573A\u6700\u5C11\uFF0C\u5176\u968F\u673A\u4F7F\u7528\u4E00\u5F20\u88C5\u5907\u724C\u3002\u7136\u540E\u82E5\u8BE5\u89D2\u8272\u6709\u672A\u6267\u884C\u7684\u6548\u679C\u4E14\u4F60\u6EE1\u8DB3\u6761\u4EF6\uFF0C\u4F60\u6267\u884C\u4E4B\u3002\u82E5\u4F60\u4E0E\u5176\u6267\u884C\u4E86\u5168\u90E8\u5206\u652F\uFF0C\u4F60\u53EF\u4EE5\u91CD\u94F8\u4EFB\u610F\u5F20\u724C\u3002",
  dcyicong: "\u4E49\u4ECE",
  dcyicong_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u81F3\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-1\u3002\u2461\u82E5\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\u4E0D\u5C0F\u4E8E2\uFF0C\u5219\u5176\u4ED6\u89D2\u8272\u81F3\u4F60\u7684\u8DDD\u79BB+1\u3002",
  re_zhangsong: "\u754C\u5F20\u677E",
  re_zhangsong_prefix: "\u754C",
  rexiantu: "\u732E\u56FE",
  rexiantu_info: "\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u4E24\u5F20\u724C\u4EA4\u7ED9\u8BE5\u89D2\u8272\u3002\u7136\u540E\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u4E8E\u6B64\u9636\u6BB5\u6CA1\u6709\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  re_jsp_huangyueying: "\u754CSP\u9EC4\u6708\u82F1",
  re_jsp_huangyueying_prefix: "\u754CSP",
  rejiqiao: "\u673A\u5DE7",
  rejiqiao_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u4EAE\u51FA\u724C\u5806\u9876X\u5F20\u724C\uFF08X\u4E3A\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u6570\u4E0E\u5176\u4E2D\u88C5\u5907\u724C\u6570\u4E4B\u548C\uFF09\uFF0C\u4F60\u83B7\u5F97\u5176\u4E2D\u6240\u6709\u975E\u88C5\u5907\u724C\u3002",
  relinglong: "\u73B2\u73D1",
  relinglong_info: "\u9501\u5B9A\u6280\u3002\u82E5\u4F60\u7684\u88C5\u5907\u533A\uFF1A\u6709\u7A7A\u7F6E\u7684\u9632\u5177\u680F\uFF0C\u4F60\u89C6\u4E3A\u62E5\u6709\u3016\u516B\u5366\u9635\u3017\uFF1B\u6709\u7A7A\u7F6E\u7684\u4E24\u79CD\u5750\u9A91\u680F\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650+2\uFF1B\u6709\u7A7A\u7F6E\u7684\u5B9D\u7269\u680F\uFF0C\u4F60\u89C6\u4E3A\u62E5\u6709\u3016\u5947\u624D\u3017\uFF1B\u4EE5\u4E0A\u5747\u6EE1\u8DB3\uFF1A\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002",
  ol_zhangzhang: "\u754C\u5F20\u662D\u5F20\u7EAE",
  ol_zhangzhang_prefix: "\u754C",
  olzhijian: "\u76F4\u8C0F",
  olzhijian_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u5176\u4ED6\u89D2\u8272\u7684\u88C5\u5907\u533A\uFF08\u53EF\u66FF\u6362\u539F\u88C5\u5907\uFF09\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002",
  olguzheng: "\u56FA\u653F",
  olguzheng_info: "\u6BCF\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u5F53\u5176\u4ED6\u89D2\u8272\u7684\u81F3\u5C11\u4E24\u5F20\u724C\u56E0\u5F03\u7F6E\u800C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u83B7\u5F97\u5269\u4F59\u7684\u724C\u3002",
  re_caochong: "\u754C\u66F9\u51B2",
  re_caochong_prefix: "\u754C",
  rechengxiang: "\u79F0\u8C61",
  rechengxiang_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u56DB\u5F20\u724C\u3002\u7136\u540E\u83B7\u5F97\u5176\u4E2D\u4EFB\u610F\u6570\u91CF\u70B9\u6570\u4E4B\u548C\u4E0D\u5927\u4E8E13\u7684\u724C\u3002\u82E5\u4F60\u5F97\u5230\u7684\u724C\u70B9\u6570\u4E4B\u548C\u4E3A13\uFF0C\u4F60\u590D\u539F\u6B66\u5C06\u724C\u3002",
  re_caorui: "\u754C\u66F9\u53E1",
  re_caorui_prefix: "\u754C",
  remingjian: "\u660E\u9274",
  remingjian_info: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u4E8E\u5176\u4E0B\u4E2A\u56DE\u5408\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A1.\u624B\u724C\u4E0A\u9650\u4E0E\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\uFF1B2.\u5F53\u8BE5\u89D2\u8272\u9996\u6B21\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53D1\u52A8\u4E00\u6B21${get.poptip("huituo")}\u3002`,
  rexingshuai: "\u5174\u8870",
  rexingshuai_info: "\u4E3B\u516C\u6280\uFF0C\u9650\u5B9A\u6280\u3002\u5F53\u4F60\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE4\u5176\u4ED6\u9B4F\u52BF\u529B\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u4EE4\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u7136\u540E\u8FD9\u4E9B\u89D2\u8272\u4F9D\u6B21\u53D7\u52301\u70B9\u4F24\u5BB3\u3002\u6709\u3016\u660E\u9274\u3017\u6548\u679C\u7684\u89D2\u8272\u4E8E\u5176\u56DE\u5408\u5185\u6740\u6B7B\u89D2\u8272\u540E\uFF0C\u4F60\u91CD\u7F6E\u3016\u5174\u8870\u3017\u3002",
  xin_zhangliang: "\u754C\u5F20\u6881",
  xin_zhangliang_prefix: "\u754C",
  rejijun: "\u96C6\u519B",
  rejijun_info: "\u5F53\u4F60\u4F7F\u7528\u76EE\u6807\u89D2\u8272\u542B\u6709\u81EA\u5DF1\u7684\u724C\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u4F60\u53EF\u4EE5\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\u5E76\u5C06\u5224\u5B9A\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u65B9\u201D\u3002",
  refangtong: "\u65B9\u7EDF",
  refangtong_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u65B9\u201D\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4EFB\u610F\u5F20\u201C\u65B9\u201D\u5E76\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3\uFF08\u82E5\u4F60\u79FB\u53BB\u7684\u201C\u65B9\u201D\u7684\u70B9\u6570\u548C\u5927\u4E8E36\uFF0C\u5219\u6539\u4E3A\u9020\u62103\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3\uFF09\u3002",
  re_simalang: "\u754C\u53F8\u9A6C\u6717",
  re_simalang_prefix: "\u754C",
  requji: "\u53BB\u75BE",
  requji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\u5E76\u4EE4\u81F3\u591AX\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u4ECD\u5904\u4E8E\u53D7\u4F24\u72B6\u6001\u7684\u76EE\u6807\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u4E86\u9ED1\u8272\u724C\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  rejunbing: "\u90E1\u5175",
  rejunbing_info: "\u4E00\u540D\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u5176\u624B\u724C\u6570\u5C0F\u4E8E\u5176\u4F53\u529B\u503C\uFF0C\u5176\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u5C06\u6240\u6709\u624B\u724C\u4EA4\u7ED9\u4F60\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u5176\u7B49\u91CF\u7684\u724C\u3002",
  re_zhugedan: "\u754C\u8BF8\u845B\u8BDE",
  re_zhugedan_prefix: "\u754C",
  regongao: "\u529F\u7352",
  regongao_info: "\u9501\u5B9A\u6280\u3002\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9996\u6B21\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  rejuyi: "\u4E3E\u4E49",
  rejuyi_info: "\u89C9\u9192\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u4E14\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u5927\u4E8E\u573A\u4E0A\u7684\u5B58\u6D3B\u89D2\u8272\u6570\uFF0C\u4F60\u5C06\u624B\u724C\u6570\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u83B7\u5F97\u6280\u80FD\u3016\u5D29\u574F\u3017\u548C\u3016\u5A01\u91CD\u3017\u3002",
  reweizhong: "\u5A01\u91CD",
  reweizhong_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u589E\u52A0\u6216\u51CF\u5C11\u65F6\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  re_zhongyao: "\u754C\u949F\u7E47",
  re_zhongyao_prefix: "\u754C",
  rehuomo: "\u6D3B\u58A8",
  rehuomo_info: "\u6BCF\u79CD\u724C\u540D\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u975E\u57FA\u672C\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u89C6\u4E3A\u4F7F\u7528\u6B64\u57FA\u672C\u724C\u3002",
  zhoutai: "\u754C\u5468\u6CF0",
  zhoutai_prefix: "\u754C",
  caoren: "\u754C\u66F9\u4EC1",
  caoren_prefix: "\u754C",
  ollianhuan: "\u8FDE\u73AF",
  ollianhuan_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u2663\u724C\u5F53\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u4F7F\u7528\u6216\u91CD\u94F8\u3002\u4F60\u4F7F\u7528\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u9009\u62E9\u76EE\u6807\u540E\uFF0C\u53EF\u4EE5\u7ED9\u6B64\u724C\u589E\u52A0\u4E00\u4E2A\u76EE\u6807\u3002",
  re_lidian: "\u754C\u674E\u5178",
  gz_re_lidian: "\u674E\u5178",
  re_lidian_prefix: "\u754C",
  re_xushu: "\u754C\u5F90\u5EB6",
  re_xushu_prefix: "\u754C",
  rejianxiong_old: "\u5978\u96C4",
  rejianxiong_old_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u6216\u83B7\u5F97\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u7684\u724C\u3002"
};
const characterTitles = {
  re_zhangliao: "\u664B\u9633\u4FAF",
  re_simayi: "\u664B\u9AD8\u7956",
  re_xuzhu: "\u725F\u4E61\u4FAF",
  re_xiahoudun: "\u9AD8\u5B89\u4E61\u4FAF",
  re_lvmeng: "\u58EB\u522B\u4E09\u65E5",
  re_zhouyu: "\u5E73\u864F\u4F2F",
  re_luxun: "\u6C5F\u9675\u4FAF",
  re_zhaoyun: "\u864E\u5A01\u5C06\u519B",
  re_guanyu: " \u58EE\u7F2A\u4FAF",
  re_zhangfei: "\u5F53\u9633\u6012\u543C",
  re_machao: "\u9AA0\u9A91\u5C06\u519B",
  re_caocao: "\u9B4F\u592A\u7956",
  re_guojia: "\u82F1\u624D\u5929\u5992",
  re_lvbu: "\u4E0D\u8D25\u6218\u795E",
  re_huanggai: "\u4E09\u671D\u5143\u52CB",
  re_daqiao: "\u8679\u5F69\u6D41\u79BB",
  re_ganning: "\u6298\u51B2\u5C06\u519B",
  re_huatuo: "\u836F\u5230\u75C5\u9664",
  re_liubei: "\u6C49\u662D\u70C8\u5E1D",
  re_diaochan: "\u5343\u821E\u98CE\u534E",
  re_huangyueying: "\u6DF1\u85CF\u4E0D\u9732",
  re_sunquan: "\u4E1C\u5434\u5927\u5E1D",
  re_sunshangxiang: "\u4E0D\u8BA9\u987B\u7709",
  re_zhugeliang: "\u97A0\u8EAC\u5C3D\u7601",
  re_zhenji: "\u8F7B\u4E91\u853D\u6708",
  re_huaxiong: "\u66B4\u8D70\u6C5C\u6C34",
  ol_sp_zhugeliang: "\u9686\u4E2D\u5BF9",
  re_zhangjiao: "\u592A\u5E73\u6559\u4E3B",
  re_sunce: "\u957F\u6C99\u6853\u738B",
  ol_yuanshao: "\u4E49\u519B\u76DF\u4E3B",
  ol_liushan: "\u8700\u540E\u4E3B",
  xin_yuji: "\u7F20\u6028\u7D22\u9B42",
  re_zuoci: "\u7FBD\u5316\u98DE\u5347",
  re_menghuo: "\u626B\u575B\u86EE\u738B",
  re_caopi: "\u9738\u4E1A\u7684\u7EE7\u627F\u8005",
  xin_gaoshun: "\u653B\u65E0\u4E0D\u514B",
  ol_xiahouyuan: "\u75BE\u884C\u7684\u730E\u8C79",
  re_zhangyi: "\u901A\u58EE\u903E\u53E4",
  ol_pangtong: "\u51E4\u96CF\u9AD8\u7FD4",
  ol_weiyan: "\u6C49\u4E2D\u9547\u5B88",
  ol_xiaoqiao: "\u4ED9\u59FF\u7389\u8D28",
  re_wuyi: "\u5954\u88AD\u5343\u91CC",
  re_zhuran: "\u4E0D\u52A8\u4E4B\u7763",
  re_quancong: "\u51AF\u8C16\u5E02\u4E49",
  re_liaohua: "\u5386\u5C3D\u6CA7\u6851",
  re_guohuai: "\u89C1\u76D4\u5FC3\u4F24",
  re_chengpu: "\u4E09\u671D\u864E\u81E3",
  re_caozhang: "\u9EC4\u987B\u513F",
  yujin_yujin: "\u8BA8\u66B4\u575A\u5792",
  ol_sunjian: "\u5FE0\u58EE\u4E4B\u70C8",
  re_sunluban: "\u4E3A\u864E\u4F5C\u4F25",
  re_masu: "\u519B\u7565\u4E4B\u624D\u5668",
  ol_caiwenji: "\u81F3\u67D4\u52A8\u521A",
  re_taishici: "\u4FE1\u4E49\u7B03\u70C8",
  ol_pangde: "\u5173\u95E8\u4EAD\u4FAF",
  re_jianyong: "\u4F18\u6E38\u98CE\u8BAE",
  xin_xusheng: "\u6574\u519B\u7ECF\u6B66",
  re_wangyi: "\u51B3\u610F\u7684\u5DFE\u5E3C",
  ol_dongzhuo: "\u7978\u4E71\u671D\u7EB2",
  re_manchong: "\u653F\u6CD5\u5175\u8C0B",
  re_gongsunzan: "\u767D\u9A6C\u5C06\u519B",
  ol_dengai: "\u58EE\u58EB\u89E3\u8155",
  re_sunxiu: "\u5F25\u6B87\u7684\u666F\u541B",
  re_caoxiu: "\u5F81\u4E1C\u5927\u5C06\u519B",
  xin_lingtong: "\u8C6A\u60C5\u70C8\u80C6",
  xin_liubiao: "\u8DE8\u8E48\u6C49\u5357",
  re_fazheng: "\u8700\u6C49\u7684\u8F85\u7FFC",
  re_fuhuanghou: "\u5B64\u6CE8\u4E00\u63B7",
  re_gongsunyuan: "\u72E1\u9EE0\u7684\u6295\u673A\u8005",
  gz_re_xushu: "\u5316\u5251\u4E3A\u7281",
  re_zhangchunhua: "\u51B7\u8840\u7687\u540E",
  xin_handang: "\u77F3\u57CE\u4FAF",
  ol_zhurong: "\u706B\u795E\u8840\u88D4",
  re_zhoucang: "\u62AB\u809D\u6CA5\u80C6",
  ol_jiangwei: "\u58F0\u7545\u534E\u590F",
  re_guanping: "\u5FE0\u81E3\u5B5D\u5B50",
  re_caifuren: "\u8944\u6C5F\u7684\u84B2\u82C7",
  xin_zhonghui: "\u6840\u9A9C\u7684\u91CE\u5FC3\u5BB6",
  re_guyong: "\u5E99\u5802\u7684\u7389\u78EC",
  re_jiaxu: "\u6D1E\u6089\u5148\u673A\u8005",
  ol_lusu: "\u80A1\u80B1\u8179\u5FC3",
  xin_yufan: "\u72C2\u76F4\u4E4B\u58EB",
  re_xiahoushi: "\u75BE\u51B2\u4E4B\u604B",
  ol_xuhuang: "\u5468\u4E9A\u592B\u4E4B\u98CE",
  re_madai: "\u4E34\u5371\u53D7\u547D",
  re_guohuanghou: "\u6708\u534E\u9A71\u973E",
  re_panzhangmazhong: "\u64D2\u9F99\u4F0F\u864E",
  xin_wuguotai: "\u6B66\u70C8\u7687\u540E",
  dc_xushu: "\u5316\u5251\u4E3A\u7282",
  re_zhanghe: "\u8BC6\u53D8\u5584\u8425",
  dc_bulianshi: "\u65E0\u5195\u4E4B\u540E",
  re_jushou: "\u76D1\u519B\u8C0B\u56FD",
  re_duji: "\u5367\u9547\u4EAC\u757F",
  rdc_gongsunzan: "\u84DF\u4FAF",
  re_liuchen: "\u8840\u8350\u8F69\u8F95",
  ol_xunyu: "\u4E07\u5C81\u4EAD\u4FAF",
  re_liufeng: "\u9A91\u864E\u4E4B\u6B87",
  re_sp_taishici: "\u5317\u6D77\u916C\u6069",
  ol_dianwei: "\u4E34\u5371\u6A2A\u8D2F",
  re_zhuhuan: "\u4E2D\u6D32\u62D2\u5929\u4EBA",
  dc_liru: "\u9B54\u4ED5",
  re_xunyou: "\u66F9\u9B4F\u7684\u8C0B\u4E3B",
  re_caiyong: "\u5927\u9E3F\u5112",
  re_chengong: "\u521A\u76F4\u58EE\u70C8",
  re_sundeng: "\u624D\u9AD8\u5FB7\u8302",
  dc_chenqun: "\u4E07\u4E16\u81E3\u8868",
  re_mazhong: "\u7B11\u5408\u5357\u4E2D",
  re_guanzhang: "\u5C06\u95E8\u864E\u5B50",
  re_wenpin: "\u575A\u57CE\u5BBF\u536B",
  ol_huangzhong: "\u8001\u5C06\u7684\u9006\u88AD",
  dc_caozhi: "\u516B\u6597\u4E4B\u624D",
  ol_yanwen: "\u4E8C\u592B\u4E4B\u52C7",
  re_zhuzhi: "\u738B\u4E8B\u9761\u76EC",
  re_guotufengji: "\u51F6\u86C7\u4E24\u7AEF",
  re_zhangsong: "\u6000\u74A7\u5F85\u51E4\u4EEA",
  re_jsp_huangyueying: "\u95FA\u4E2D\u749E\u7389",
  ol_zhangzhang: "\u5185\u4E8B\u4E4B\u6258",
  re_caochong: "\u4EC1\u7231\u7684\u795E\u7AE5",
  re_caorui: "\u5929\u59FF\u7684\u660E\u541B",
  xin_zhangliang: "\u4EBA\u516C\u5C06\u519B",
  re_simalang: "\u518D\u4E16\u795E\u519C",
  re_zhugedan: "\u85A4\u9732\u84BF\u91CC",
  re_zhongyao: "\u6B63\u6977\u8427\u66F9",
  zhoutai: "\u5386\u6218\u4E4B\u8EAF",
  caoren: "\u5927\u5C06\u519B",
  dc_gongsunzan: "\u767D\u9A6C\u5C06\u519B",
  re_lidian: "\u6DF1\u660E\u5927\u4E49",
  gz_re_lidian: "\u6DF1\u660E\u5927\u4E49",
  re_xushu: "\u5316\u5251\u4E3A\u7282"
};
const characterIntro = {
  jsp_huangyueying: "\u8346\u5DDE\u6C94\u5357\u767D\u6C34\u4EBA\uFF0C\u6C94\u9633\u540D\u58EB\u9EC4\u627F\u5F66\u4E4B\u5973\uFF0C\u8BF8\u845B\u4EAE\u4E4B\u59BB\uFF0C\u8BF8\u845B\u77BB\u4E4B\u6BCD\u3002\u5BB9\u8C8C\u751A\u4E11\uFF0C\u800C\u6709\u5947\u624D\uFF1A\u4E0A\u901A\u5929\u6587\uFF0C\u4E0B\u5BDF\u5730\u7406\uFF0C\u97EC\u7565\u8FD1\u4E8E\u8BF8\u4E66\u65E0\u6240\u4E0D\u6653\uFF0C\u8BF8\u845B\u4EAE\u5728\u5357\u9633\u95FB\u5176\u8D24\u800C\u8FCE\u5A36\u3002",
  re_gongsunzan: "\u7FA4\u96C4\u4E4B\u4E00\u3002\u51FA\u8EAB\u8D35\u65CF\uFF0C\u56E0\u6BCD\u5730\u4F4D\u5351\u8D31\uFF0C\u53EA\u5F53\u4E86\u90E1\u4E2D\u5C0F\u540F\u3002\u4ED6\u8C8C\u7F8E\uFF0C\u58F0\u97F3\u6D2A\u4EAE\uFF0C\u673A\u667A\u5584\u8FA9\u3002\u540E\u968F\u5362\u690D\u4E8E\u7F11\u6C0F\u5C71\u4E2D\u8BFB\u4E66\uFF0C\u7C97\u901A\u7ECF\u4F20\u3002",
  lidian: "\u5B57\u66FC\u6210\uFF0C\u66F9\u64CD\u9EBE\u4E0B\u5C06\u9886\u3002\u674E\u5178\u6DF1\u660E\u5927\u4E49\uFF0C\u4E0D\u4E0E\u4EBA\u4E89\u529F\uFF0C\u5D07\u5C1A\u5B66\u4E60\u4E0E\u9AD8\u8D35\u5112\u96C5\uFF0C\u5C0A\u91CD\u535A\u5B66\u4E4B\u58EB\uFF0C\u5728\u519B\u4E2D\u88AB\u79F0\u4E3A\u957F\u8005\u3002\u674E\u5178\u6709\u957F\u8005\u4E4B\u98CE\uFF0C\u5B98\u81F3\u7834\u864F\u5C06\u519B\uFF0C\u4E09\u5341\u516D\u5C81\u53BB\u4E16\u3002\u9B4F\u6587\u5E1D\u66F9\u4E15\u7EE7\u4F4D\u540E\u8FFD\u8C25\u53F7\u4E3A\u610D\u4FAF\u3002",
  sunben: " "
};
const characterFilters = {
  re_zuoci(mode) {
    return mode != "guozhan";
  }
};
const dynamicTranslates = {
  rejiushi(player) {
    if (player.storage.chengzhang) {
      return "\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u3010\u9152\u3011\u65F6\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u6B63\u9762\u5411\u4E0A\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\u3002\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u4E8E\u53D7\u5230\u4F24\u5BB3\u65F6\u80CC\u9762\u5411\u4E0A\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\u3002\u5F53\u4F60\u7FFB\u9762\u65F6\uFF0C\u4F60\u83B7\u5F97\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u968F\u673A\u9526\u56CA\u724C\u3002";
    }
    return "\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u3010\u9152\u3011\u65F6\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u6B63\u9762\u5411\u4E0A\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u9152\u3011\u3002\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u4E8E\u53D7\u5230\u4F24\u5BB3\u65F6\u80CC\u9762\u5411\u4E0A\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\u5E76\u83B7\u5F97\u724C\u5806\u4E2D\u7684\u4E00\u5F20\u968F\u673A\u9526\u56CA\u724C\u3002";
  },
  rejiaozhao(player) {
    return ["\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u624B\u724C\uFF0C\u5E76\u4EE4\u4E00\u540D\u8DDD\u79BB\u4F60\u6700\u8FD1\u7684\u89D2\u8272\u9009\u62E9\u4E00\u79CD\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u724C\u540D\u3002\u4F60\u53EF\u5C06\u6B64\u724C\u5F53\u505A\u5176\u58F0\u660E\u7684\u724C\u4F7F\u7528\u76F4\u5230\u6B64\u9636\u6BB5\u7ED3\u675F\uFF08\u4F60\u4E0D\u662F\u6B64\u724C\u7684\u5408\u6CD5\u76EE\u6807\uFF09\u3002", "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\uFF08\u4F60\u4E0D\u662F\u6B64\u724C\u7684\u5408\u6CD5\u76EE\u6807\uFF09\u3002", "\u51FA\u724C\u9636\u6BB5\u6BCF\u79CD\u7C7B\u578B\u5404\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\u3002"][player.countMark("redanxin")];
  }
};
const perfectPairs = {};
const voices = {
  "#regongao1": "\u767E\u6218\u4F59\u751F\u8005\uFF0C\u552F\u6211\u5927\u9B4F\u864E\u8D32\uFF01",
  "#regongao2": "\u5927\u9B4F\u51ED\u6B66\u7ACB\u56FD\uFF0C\u5F53\u4EE5\u9AA8\u8840\u4E3A\u9972\uFF01",
  "#rejuyi1": "\u4E3E\u4E49\u65D7\uFF0C\u5174\u738B\u5E08\uFF0C\u4F10\u4E0D\u81E3\uFF01",
  "#rejuyi2": "\u9006\u8D3C\u7BE1\u56FD\uFF0C\u5929\u4E0B\u4E49\u58EB\u5F53\u5171\u8BA8\u4E4B\uFF01",
  "#reweizhong1": "\u98DF\u541B\u4E4B\u7984\uFF0C\u5F53\u5FE0\u541B\u4E4B\u4E8B\u3002",
  "#benghuai_re_zhugedan1": "\u7CAE\u5C3D\uFF0C\u63F4\u7EDD\uFF0C\u5929\u4E0D\u4F51\u6211\u3002",
  "#re_zhugedan:die": "\u5927\u9B4F\u5371\u77E3\uFF0C\u793E\u7A37\u5371\u77E3\u3002",
  "#reqicai1": "\u543E\u4E4B\u624D\u5B66\uFF0C\u4E0D\u900A\u5148\u751F\u5206\u6BEB\u3002",
  "#reqicai2": "\u5973\u5B50\u4E4B\u624D\uFF0C\u8559\u8D28\u5170\u5FC3\u3002",
  "#reyiji_yj_sb_guojia1": "\u7B97\u65E0\u9057\u7B56\uFF0C\u65B9\u80FD\u51B3\u80DC\u4E8E\u5343\u91CC\u3002",
  "#reyiji_yj_sb_guojia2": "\u543E\u8EAB\u867D\u6B92\uFF0C\u7136\u667A\u8BA1\u957F\u5B58\u3002",
  "#reyiji_yj_sb_guojia_shadow1": "\u4ECA\u751F\u4E0D\u501F\u6B64\u8EAB\u5EA6\uFF0C\u66F4\u5411\u4F55\u751F\u5EA6\u6B64\u8EAB\uFF1F",
  "#reyiji_yj_sb_guojia_shadow2": "\u80F8\u6000\u4E39\u5FC3\u4E00\u9897\uFF0C\u6B32\u7167\u5C71\u6CB3\u4E07\u6735\u3002",
  "#huituo_re_caorui1": "\u62D3\u571F\u590D\u7586\uFF0C\u626C\u5927\u9B4F\u9E3F\u5A01\u3002",
  "#huituo_re_caorui2": "\u5236\u5F8B\u5F18\u6CD5\uFF0C\u56FA\u5929\u4E0B\u793E\u7A37\u3002",
  "#remingjian1": "\u654C\u5C06\u5BC7\u8FB9\uFF0C\u8FD8\u8BF7\u5C06\u519B\u9886\u5175\u5FA1\u4E4B\u3002",
  "#remingjian2": "\u9006\u8D3C\u6ED4\u4E71\uFF0C\u987B\u5F97\u9601\u4E0B\u51FA\u624B\u76F8\u52A9\u3002",
  "#rexingshuai1": "\u5BB6\u56FD\u5174\u8870\uFF0C\u4E0E\u541B\u5171\u62C5\u3002",
  "#rexingshuai2": "\u643A\u541B\u5E76\u8FDB\uFF0C\u5171\u514B\u6B64\u96BE\u3002",
  "#re_caorui:die": "\u80F8\u6709\u5B8F\u56FE\u5F85\u5C55\uFF0C\u5948\u4F55\u547D\u6570\u5DF2\u5C3D\u3002",
  "#zhuhai1": "\u5584\u6076\u6709\u62A5\uFF0C\u5929\u9053\u8F6E\u56DE\uFF01",
  "#zhuhai2": "\u65E9\u77E5\u4ECA\u65E5\uFF0C\u4F55\u5FC5\u5F53\u521D\uFF01",
  "#qianxin1": "\u65E2\u9047\u660E\u4E3B\uFF0C\u5929\u4E0B\u53EF\u56FE\uFF01",
  "#qianxin2": "\u5F03\u6B66\u4ECE\u6587\uFF0C\u5B89\u90A6\u536B\u56FD\uFF01",
  "#re_xushu:die": "\u6BCD\u4EB2\u2026\u2026\u5B69\u513F\u2026\u2026\u5C3D\u5B5D\u6765\u4E86\u2026\u2026",
  "#xunxun1": "\u4F17\u5C06\u6B7B\u6218\uFF0C\u975E\u6211\u4E4B\u529F\u3002",
  "#xunxun2": "\u7231\u5175\u5982\u5B50\uFF0C\u80DC\u4E43\u53EF\u5168\u3002",
  "#wangxi1": "\u5927\u4E08\u592B\uFF0C\u4F55\u62D8\u5C0F\u8282\u3002",
  "#wangxi2": "\u524D\u5C18\u5F80\u4E8B\uFF0C\u83AB\u518D\u63D0\u8D77\u3002",
  "#lidian:die": "\u62A5\u56FD\u6740\u654C\uFF0C\u867D\u6B7B\u72B9\u8363\u2026\u2026",
  "#huomo_re_zhongyao1": "\u7B14\u58A8\u6292\u80F8\u81C6\uFF0C\u5999\u624B\u6210\u6C57\u9752\u3002",
  "#huomo_re_zhongyao2": "\u80F8\u8574\u5927\u5BB6\u4E4B\u884C\uFF0C\u5219\u4E0B\u7B14\u5982\u6709\u795E\u52A9\u3002",
  "#zuoding_re_zhongyao1": "\u8179\u6709\u5927\u624D\uFF0C\u53EF\u52A9\u9601\u4E0B\u6210\u4E8B\u3002",
  "#zuoding_re_zhongyao2": "\u80F8\u6709\u826F\u7B56\uFF0C\u53EF\u6D4E\u5C06\u519B\u4E4B\u5371\u3002",
  "#re_zhongyao:die": "\u4EBA\u6709\u5BFF\u7EC8\u65E5\uFF0C\u7B14\u6709\u58A8\u5C3D\u65F6\u2026\u2026",
  "#rechengxiang1": "\u51B2\u6709\u4E00\u6CD5\uFF0C\u53EF\u5F97\u5176\u91CD\u3002",
  "#rechengxiang2": "\u5F85\u6211\u7EC6\u7EC6\u7B97\u6765\u3002",
  "#renxin_re_caochong1": "\u89C1\u6B7B\u800C\u4E0D\u6551\uFF0C\u975E\u4EC1\u8005\u6240\u4E3A\u3002",
  "#renxin_re_caochong2": "\u9047\u96BE\u800C\u4E0D\u63F4\uFF0C\u975E\u6211\u4E4B\u9053\u4E5F\u3002",
  "#re_caochong:die": "\u7236\u4EB2\uFF0C\u5144\u957F\u2026\u2026",
  "#olzhijian1": "\u541B\u6709\u6059\uFF0C\u81E3\u8005\u5F53\u820D\u547D\u9664\u4E4B\u3002",
  "#olzhijian2": "\u81E3\u6709\u8A00\u5728\u5589\uFF0C\u4E0D\u5410\u4E0D\u5FEB\u3002",
  "#olguzheng1": "\u5174\u56FD\u4E3A\u4EFB\uFF0C\u53EF\u9A71\u767E\u91CC\u4E4B\u884C\u3002",
  "#olguzheng2": "\u56FA\u653F\u4E4B\u8D23\uFF0C\u5728\u541B\u4EA6\u5728\u81E3\u3002",
  "#ol_zhangzhang:die": "\u8001\u81E3\u5E74\u8FC8\uFF0C\u65E0\u529B\u4E3A\u7EE7\u2026\u2026",
  "#rejiqiao1": "\u673A\u5173\u5C06\u4F5C\u4E4B\u672F\uFF0C\u5728\u4E4E\u624B\u5DE7\u5FC3\u7075\u3002",
  "#rejiqiao2": "\u673A\u5DE7\u85CF\u4E8E\u5FC3\uFF0C\u4EA6\u5982\u541B\u4E4B\u5BB9\u3002",
  "#relinglong1": "\u6211\u592B\u6240\u8D60\u4E4B\u73AB\uFF0C\u9057\u9999\u81EA\u957F\u5B58\u3002",
  "#relinglong2": "\u5FC3\u6709\u73B2\u73D1\u7F69\uFF0C\u4E0D\u6B87\u6625\u4E0E\u79CB\u3002",
  "#re_jsp_huangyueying:die": "\u6B64\u5FC3\u6B32\u7559\u590F\uFF0C\u5948\u4F55\u79CB\u98CE\u8D77\u2026\u2026",
  "#qiangzhi_re_zhangsong1": "\u8FC7\u76EE\u96BE\u5FD8\uFF0C\u5343\u8F7D\u5728\u6211\u8179\u95F4\u3002",
  "#qiangzhi_re_zhangsong2": "\u543E\u76EE\u4E3A\u955C\uFF0C\u53EF\u7167\u4E16\u95F4\u6587\u5B57\u3002",
  "#rexiantu1": "\u6B64\u56FE\u8F7D\u76CA\u5DDE\u5C71\u6C34\uFF0C\u8BF7\u541B\u7EB3\u4E4B\u3002",
  "#rexiantu2": "\u6211\u732E\u68A7\u6728\u4E00\u682A\uFF0C\u4E3A\u5F15\u51E4\u800C\u6765\u3002",
  "#re_zhangsong:die": "\u6068\u672A\u89C1\u4F7F\u541B\uFF0C\u5165\u4E3B\u76CA\u5DDE\u2026\u2026",
  "#reanguo1": "\u975E\u6B66\u4E0D\u53EF\u5B89\u90A6\uFF0C\u975E\u5175\u4E0D\u53EF\u5B9A\u56FD\u3002",
  "#reanguo2": "\u5929\u4E0B\u7EB7\u4E71\uFF0C\u6B63\u662F\u543E\u7B49\u7528\u6B66\u4E4B\u65F6\u3002",
  "#re_zhuzhi:die": "\u5200\u5728\u4EBA\u5728\uFF0C\u5200\u6298\u4EBA\u4EA1\u2026\u2026",
  "#reluoying_dc_caozhi1": "\u82B1\u843D\u65AD\u60C5\u4F24\uFF0C\u5FC3\u788E\u65A9\u75F4\u5984\u3002",
  "#reluoying_dc_caozhi2": "\u6D41\u6C34\u4E0D\u8A00\u6068\uFF0C\u843D\u82F1\u96BE\u89E3\u6101\u3002",
  "#dcjiushi1": "\u82B1\u5F00\u6613\u89C1\u843D\u96BE\u5BFB\u3002",
  "#dcjiushi2": "\u91D1\u6A3D\u76DB\u6E05\u9152\uFF0C\u70DF\u666F\u5165\u8BD7\u7BC7\u3002",
  "#dc_caozhi:die": "\u4E00\u751F\u8F7B\u677E\u5F85\u6765\u751F\u2026\u2026",
  "#liegong_ol_huangzhong1": "\u9F99\u9AA8\u6210\u955E\uFF0C\u77E2\u7834\u82CD\u7A79\uFF01",
  "#liegong_ol_huangzhong2": "\u51E4\u7FCE\u4E3A\u7FBD\uFF0C\u7BAD\u6CA1\u575A\u57CE\uFF01",
  "#ol_huangzhong:die": "\u672B\u5C06\uFF0C\u6709\u8D1F\u4E3B\u516C\u91CD\u6258\u2026\u2026",
  "#zhenwei_re_wenpin1": "\u60F3\u653B\u57CE\uFF0C\u95EE\u8FC7\u6211\u6CA1\u6709\uFF1F",
  "#zhenwei_re_wenpin2": "\u6709\u6211\u5750\u9547\uFF0C\u6211\u519B\u7109\u80FD\u6709\u5931\uFF1F",
  "#re_wenpin:die": "\u6CA1\u60F3\u5230\uFF0C\u654C\u519B\u7684\u653B\u52BF\u5982\u6B64\u51CC\u5389\u2026\u2026",
  "#fuhun_re_guanzhang1": "\u64CE\u5200\u6267\u77DB\uFF0C\u4EE5\u6548\u5148\u7236\u4E4B\u6CD5\uFF01",
  "#fuhun_re_guanzhang2": "\u82CD\u5929\u5728\u4E0A\uFF0C\u513F\u5FC5\u4E0D\u5815\u7236\u4EB2\u5A01\u540D\uFF01",
  "#re_guanzhang:die": "\u9A6C\u9769\u88F9\u5C38\uFF0C\u4E5D\u6CC9\u4E4B\u4E0B\u65E0\u6127\u89C1\u7236\u2026\u2026",
  "#refuman1": "\u86EE\u5937\u754F\u5A01\uFF0C\u6740\u4E4B\u79EF\u6028\uFF0C\u629A\u4E4B\u6000\u5FB7\u3002",
  "#refuman2": "\u4EE5\u5A01\u9547\u5937\uFF0C\u5B9C\u629A\u4E4B\uFF0C\u52FF\u623E\u4E4B\u3002",
  "#re_mazhong:die": "\u613F\u4ED8\u6B64\u751F\uFF0C\u89C1\u6C49\u86EE\u4E00\u5BB6\u2026\u2026",
  "#repindi1": "\u4EE5\u4E5D\u54C1\u8BBA\u624D\uFF0C\u6B63\u662F\u680B\u6881\u4E4B\u8C0B\u3002",
  "#repindi2": "\u7F6E\u5DDE\u90E1\u4E2D\u6B63\uFF0C\u53EF\u4E3A\u767E\u5E74\u4E4B\u653F\u3002",
  "#refaen_dc_chenqun1": "\u56FD\u6CD5\u867D\u4E25\uFF0C\u7136\u4E0D\u5916\u4E4E\u4E8E\u60C5\u3002",
  "#refaen_dc_chenqun2": "\u5F8B\u4EE4\u5982\u94C1\uFF0C\u4EA6\u6709\u53EF\u5546\u69B7\u4E4B\u5904\u3002",
  "#dc_chenqun:die": "\u543E\u8EAB\u867D\u4EA1\uFF0C\u7136\u543E\u5FD7\u5F53\u9057\u767E\u5E74\u2026\u2026",
  "#rekuangbi1": "\u6C5F\u4E1C\u591A\u5A07\uFF0C\u58EB\u5F53\u5F3C\u56FD\u4EE5\u5168\u65B9\u5706\u3002",
  "#rekuangbi2": "\u5434\u5792\u9526\u7EE3\uFF0C\u537F\u5F53\u5321\u4F50\u4F7F\u5EF6\u4E07\u5E74\u3002",
  "#re_sundeng:die": "\u6B64\u522B\u65E0\u671F\uFF0C\u6B64\u6068\u7EF5\u7EF5\u2026\u2026",
  "#rebizhuan1": "\u7B14\u4E66\u77F3\u7891\uFF0C\u4EE5\u52A9\u7FA4\u5112\u6B63\u9053\u3002",
  "#rebizhuan2": "\u6B63\u5B9A\u516D\u7ECF\uFF0C\u662F\u4E3A\u5929\u4E0B\u4E4B\u6CD5\u3002",
  "#retongbo1": "\u535A\u89C8\u8BD7\u4E66\uFF0C\u901A\u53E4\u5723\u4E4B\u5B66\u3002",
  "#retongbo2": "\u901A\u8BFB\u7ECF\u5178\uFF0C\u609F\u7FA4\u8D24\u4E4B\u9053\u3002",
  "#re_caiyong:die": "\u4E5E\u53D7\u5211\u7F5A\uFF0C\u4EE5\u6C42\u7EE7\u627F\u6C49\u53F2\uFF1F",
  "#remingce1": "\u9601\u4E0B\u82E5\u7EB3\u6B64\u8C0B\uFF0C\u5219\u5927\u4E1A\u53EF\u6210\u4E5F\uFF01",
  "#remingce2": "\u5F62\u52BF\u5982\u6B64\uFF0C\u5C06\u519B\u53EF\u6309\u8BA1\u884C\u4E8B\u3002",
  "#zhichi_re_chengong1": "\u4E0D\u82E5\u5148\u884C\u9000\u907F\uFF0C\u518D\u505A\u6253\u7B97\u3002",
  "#zhichi_re_chengong2": "\u654C\u52BF\u6C79\u6C79\uFF0C\u4E0D\u5B9C\u4E0E\u5176\u4EA4\u950B\u3002",
  "#re_chengong:die": "\u4E00\u6B65\u8FDF\uFF0C\u6B65\u6B65\u8FDF\u554A\uFF01",
  "#reqice1": "\u6538\u5DF2\u6709\u5999\u8BA1\u5728\u80F8\uFF0C\u6B64\u4E8B\u4E0D\u8DB3\u4E3A\u8651\u3002",
  "#reqice2": "\u4E3B\u516C\u52FF\u8651\uFF0C\u6538\u6709\u5947\u7B56\uFF0C\u53EF\u89E3\u6B64\u5C40\u3002",
  "#rezhiyu1": "\u7ECF\u8FBE\u6743\u53D8\uFF0C\u5927\u667A\u82E5\u611A\u3002",
  "#rezhiyu2": "\u5FAE\u672B\u4F0E\u4FE9\uFF0C\u8BA9\u9601\u4E0B\u89C1\u7B11\u4E86\u3002",
  "#re_xunyou:die": "\u518D\u4E0D\u80FD\u66FF\u4E3B\u516C\u51FA\u8C0B\u4E86\u2026\u2026",
  "#juece_dc_liru1": "\u4E4F\u8C0B\u5C11\u8BA1\uFF0C\u522B\u505A\u65E0\u8C13\u6323\u624E\u4E86\uFF01",
  "#juece_dc_liru2": "\u7F3A\u5175\u5C11\u7CAE\uFF0C\u770B\u4F60\u8FD8\u80FD\u5982\u4F55\u5E94\u5BF9\uFF1F",
  "#dcmieji1": "\u6B32\u6210\u5927\u4E8B\uFF0C\u5F53\u5F03\u5219\u5F03\uFF0C\u600E\u53EF\u4F18\u67D4\u5BE1\u65AD\uFF1F",
  "#dcmieji2": "\u6240\u8C13\u667A\u6597\uFF0C\u4FBF\u662F\u4EE5\u5151\u5B50\u5165\u5C40\u53D6\u52BF\uFF0C\u800C\u540E\u6210\u6740\u3002",
  "#dcfencheng1": "\u5806\u85AA\u805A\u579B\uFF0C\u4EE5\u71C3\u711A\u5929\u4E4B\u7130\uFF01",
  "#dcfencheng2": "\u5C31\u8BA9\u8FD9\u718A\u718A\u70C8\u7130\uFF0C\u4E3A\u5C14\u7B49\u9001\u846C\uFF01",
  "#dc_liru:die": "\u591A\u884C\u4E0D\u4E49\uFF0C\u5FC5\u81EA\u6BD9\u2026\u2026",
  "#refenli1": "\u5175\u5A01\u5DF2\u632F\uFF0C\u600E\u80FD\u8E1F\u8E70\u4E0D\u524D\uFF1F",
  "#refenli2": "\u654C\u52BF\u6C79\u6C79\uFF0C\u81EA\u5F53\u594B\u52C7\u4EE5\u5BF9\u3002",
  "#repingkou1": "\u7FA4\u5BC7\u8702\u8D77\uFF0C\u4EE5\u519B\u5E73\u4E4B\u3002",
  "#repingkou2": "\u6240\u5230\u4E4B\u5904\uFF0C\u5BC7\u60A3\u7686\u5E73\u3002",
  "#re_zhuhuan:die": "\u61BE\u8001\u6B7B\u75C5\u69BB\uFF0C\u6068\u672A\u9A6C\u9769\u88F9\u5C38\u2026\u2026",
  "#qiangxi_ol_dianwei1": "\u5178\u97E6\u6765\u4E5F\uFF0C\u8C01\u6562\u4E00\u6218\u3002",
  "#qiangxi_ol_dianwei2": "\u53CC\u621F\u9752\u7F61\uFF0C\u767E\u6B7B\u65E0\u751F\uFF01",
  "#olninge1": "\u53E4\u4E4B\u6076\u6765\uFF0C\u4ECA\u4E4B\u5178\u97E6\uFF01",
  "#olninge2": "\u5B81\u4E3A\u5200\u4FCE\uFF0C\u4E0D\u4E3A\u9C7C\u8089\u3002",
  "#ol_dianwei:die": "\u4E3A\u5C06\u8005\uFF0C\u600E\u53EF\u5F92\u624B\u800C\u4EA1\uFF1F",
  "#rejixu1": "\u8FA8\u575A\u8BC6\u949D\uFF0C\u53EF\u89E3\u5145\u680B\u4E4B\u725B\uFF01",
  "#rejixu2": "\u4EE5\u9510\u6B3A\u865A\uFF0C\u53EF\u51FB\u6CF0\u5C71\u4E4B\u8E35\uFF01",
  "#re_sp_taishici:die": "\u5371\u800C\u4E0D\u6551\u4E3A\u602F\uFF0C\u6551\u800C\u4E0D\u5F97\u4E3A\u5EB8\u2026\u2026",
  "#xiansi_re_liufeng1": "\u6B64\u7686\u5B5F\u8FBE\u4E4B\u8FC7\u4E5F\uFF01",
  "#xiansi_re_liufeng2": "\u975E\u6211\u4E0D\u6551\uFF0C\u5B9E\u4E43\u5B5F\u8FBE\u8C17\u8A00\u3002",
  "#re_liufeng:die": "\u7236\u4EB2\uFF0C\u513F\u5B9E\u65E0\u5F02\u5FC3\u2026\u2026",
  "#quhu_ol_xunyu1": "\u4E24\u864E\u76F8\u6597\uFF0C\u65C1\u89C2\u6210\u8D25\u3002",
  "#quhu_ol_xunyu2": "\u9A71\u517D\u76F8\u4E89\uFF0C\u5750\u6536\u6E14\u5229\u3002",
  "#oljieming1": "\u542B\u6C14\u5728\u80F8\uFF0C\u6709\u8FDB\u65E0\u9000\u3002",
  "#oljieming2": "\u8574\u8282\u4E8E\u5F62\uFF0C\u751F\u6B7B\u65E0\u60E7\u3002",
  "#ol_xunyu:die": "\u4E00\u62DB\u4E0D\u614E\uFF0C\u4E3A\u864E\u6240\u566C\u2026\u2026",
  "#rezhanjue1": "\u5343\u91CC\u9526\u7EE3\u6C5F\u5C71\uFF0C\u5C82\u80FD\u62F1\u624B\u76F8\u8BA9\uFF01",
  "#rezhanjue2": "\u5148\u5E1D\u4E00\u751F\u5FC3\u8840\uFF0C\u5B89\u53EF\u5750\u4EE5\u5F85\u6BD9\uFF01",
  "#reqinwang1": "\u5927\u6C5F\u6F6E\u6765\uFF0C\u600E\u65E0\u5FE0\u52C7\u4E4B\u58EB\uFF1F",
  "#reqinwang2": "\u6CF0\u5C71\u503E\u5D29\uFF0C\u53EF\u6709\u575A\u8D1E\u4E4B\u81E3\uFF1F",
  "#re_liuchen:die": "\u513F\u6B32\u6B7B\u6218\uFF0C\u7236\u4EB2\u4F55\u6545\u5148\u964D\uFF1F",
  "#dcyicong1": "\u6069\u4E49\u805A\u9AA0\u9A91\uFF0C\u767E\u6218\u4ECE\u516C\u5B59\uFF01",
  "#dcyicong2": "\u4E49\u4ECE\u547C\u5578\u81F3\uFF0C\u767D\u9A6C\u6296\u7CBE\u795E\uFF01",
  "#dcqiaomeng1": "\u731B\u58EB\u9A81\u9510\uFF0C\u53EF\u6151\u767E\u86EE\u5931\u8E44\uFF01",
  "#dcqiaomeng2": "\u9510\u58EB\u5FD7\u731B\uFF0C\u53EF\u51ED\u767D\u624B\u593A\u9A6C\uFF01",
  "#dc_gongsunzan:die": "\u826F\u5F13\u65AD\uFF0C\u767D\u9A6C\u4EA1\u2026\u2026",
  "#reandong1": "\u9752\u9F99\u6620\u6728\uFF0C\u661F\u51FA\u5176\u4E1C\u5219\u5929\u4E0B\u5B89\u3002",
  "#reandong2": "\u4EE5\u8EAB\u6D89\u9669\uFF0C\u5251\u4F10\u4E0D\u81E3\u800C\u5B9A\u6CB3\u4E1C\u3002",
  "#reyingshi1": "\u5927\u52BF\u5982\u6F6E\uFF0C\u53EF\u5E94\u4E4B\u800C\u4E0D\u53EF\u9006\u4E4B\u3002",
  "#reyingshi2": "\u5E94\u5927\u52BF\u4F10\u8D3C\u8005\uFF0C\u5F53\u4EE5\u91CD\u916C\u5F70\u4E4B\u3002",
  "#re_duji:die": "\u516C\u65E0\u6E21\u6CB3\uFF0C\u516C\u7ADF\u6E21\u6CB3\u2026\u2026",
  "#dcjianying1": "\u6B65\u6B65\u4E3A\u8425\uFF0C\u7F13\u7F13\u800C\u8FDB\u3002",
  "#dcjianying2": "\u4EE5\u5F3A\u51FB\u5F31\uFF0C\u4F55\u5FC5\u5FC3\u6025\uFF1F",
  "#dcshibei1": "\u5B81\u5411\u5317\u800C\u6B7B\uFF0C\u4E0D\u9762\u5357\u800C\u751F\u3002",
  "#dcshibei2": "\u4E3B\u516C\u5728\u5317\uFF0C\u543E\u5FC3\u4EA6\u5728\u5317\uFF01",
  "#re_jushou:die": "\u8EAB\u5904\u6CB3\u5357\uFF0C\u9B42\u5F52\u6CB3\u5317\u2026\u2026",
  "#reqiaobian1": "\u987A\u52BF\u800C\u53D8\uFF0C\u5219\u80DC\u77E3\u3002",
  "#reqiaobian2": "\u4E07\u7269\u53D8\u5316\uFF0C\u56FA\u65E0\u4F11\u606F\u3002",
  "#re_zhanghe:die": "\u4F55\u5904\u4E4B\u6D41\u77E2\u2026\u2026",
  "#rezhuhai1": "\u971C\u5203\u51FA\u9798\uFF0C\u8BDB\u6076\u65B9\u8FD8\u3002",
  "#rezhuhai2": "\u5FC3\u6709\u4E0D\u5E73\uFF0C\u62D4\u5251\u76F8\u5411\u3002",
  "#xsqianxin1": "\u5F03\u5251\u6267\u7B14\uFF0C\u4FEE\u4E60\u97EC\u7565\u3002",
  "#xsqianxin2": "\u4F11\u6B66\u5174\u6587\uFF0C\u4E13\u7814\u7B79\u5212\u3002",
  "#dc_xushu:die": "\u5FE0\u5B5D\u4E4B\u5FB7\uFF0C\u5EB6\u4E24\u8005\u7686\u7A7A\u2026\u2026",
  "#decadexianzhen1": "\u7CBE\u7EC3\u6574\u9F50\uFF0C\u6BCF\u6218\u5FC5\u514B\uFF01",
  "#decadexianzhen2": "\u9677\u9635\u6740\u654C\uFF0C\u597D\u4E0D\u723D\u5FEB\uFF01",
  "#decadejinjiu1": "\u597D\u9152\u4E4B\u5F92\uFF0C\u96BE\u582A\u5927\u4EFB\uFF0C\u4E0D\u5165\u6211\u8425\uFF01",
  "#decadejinjiu2": "\u996E\u9152\u8BEF\u4E8B\uFF0C\u5FC5\u5F53\u4E25\u7981\uFF01",
  "#xin_gaoshun:die": "\u529B\u5C3D\u4E8E\u5E03\uFF0C\u4E0E\u4E4B\u5055\u6B7B\u2026\u2026",
  "#rejiaozhao1": "\u4E8B\u5173\u793E\u7A37\uFF0C\u4E07\u671B\u9601\u4E0B\u8C28\u614E\u884C\u4E8B\u3002",
  "#rejiaozhao2": "\u4E3A\u7EED\u6C5F\u5C71\uFF0C\u8FD8\u8BF7\u7231\u537F\u4ED4\u7EC6\u89C2\u4E4B\u3002",
  "#redanxin1": "\u6B9A\u7CBE\u51FA\u8C0B\uFF0C\u4EE5\u4FDD\u793E\u7A37\u3002",
  "#redanxin2": "\u7AED\u5FC3\u7B79\u5212\uFF0C\u6C42\u7EED\u9B4F\u7EDF\u3002",
  "#re_guohuanghou:die": "\u54C0\u5BB6\u6127\u5BF9\u5148\u5E1D\u2026\u2026",
  "#reqiaoshi1": "\u6696\u98CE\u7EC6\u96E8\uFF0C\u5FC3\u6709\u7075\u7280\u3002",
  "#reqiaoshi2": "\u6A35\u91C7\u57CE\u90ED\u5916\uFF0C\u5FFD\u89C1\u90CE\u541B\u6765\u3002",
  "#reyanyu1": "\u8FB9\u529F\u672A\u6210\uFF0C\u8FD8\u8BF7\u90CE\u541B\u52AA\u529B\u3002",
  "#reyanyu2": "\u90CE\u541B\u6709\u610F\u503E\u5FC3\u8BC9\uFF0C\u59BE\u8EAB\u5FC3\u4E2D\u76F8\u601D\u57CB\u3002",
  "#re_xiahoushi:die": "\u5929\u6C14\u6E10\u5BD2\uFF0C\u90CE\u541B\u5982\u4ECA\u5B89\u5728\uFF1F",
  "#olhaoshi1": "\u4ED7\u4E49\u758F\u8D22\uFF0C\u6DF1\u5F97\u4EBA\u5FC3\u3002",
  "#olhaoshi2": "\u62DB\u805A\u5C11\u5E74\uFF0C\u7ED9\u5176\u8863\u98DF\u3002",
  "#oldimeng1": "\u6DF1\u77E5\u5176\u5947\uFF0C\u76F8\u4E0E\u4EB2\u7ED3\u3002",
  "#oldimeng2": "\u540C\u76DF\u4E4B\u4EBA\uFF0C\u8A00\u5F52\u4E8E\u597D\u3002",
  "#ol_lusu:die": "\u4E00\u751F\u4E3A\u56FD\uFF0C\u7EB5\u6B7B\u65E0\u61BE\u2026\u2026",
  "#wansha_re_jiaxu1": "\u6709\u8C01\u6562\u8BD5\u8BD5\uFF1F",
  "#wansha_re_jiaxu2": "\u65A9\u8349\u52A1\u5C3D\uFF0C\u4EE5\u7EDD\u540E\u60A3\u3002",
  "#luanwu_re_jiaxu1": "\u4E00\u5207\u90FD\u5728\u6211\u7684\u638C\u63A7\u4E2D\uFF01",
  "#luanwu_re_jiaxu2": "\u8FD9\u4E71\u4E16\u8FD8\u4E0D\u591F\u4E71\uFF01",
  "#reweimu1": "\u6B64\u4F24\u4E0E\u6211\u65E0\u5173\u3002",
  "#reweimu2": "\u8FD8\u662F\u53E6\u5BFB\u4ED6\u6CD5\u5427\u3002",
  "#re_jiaxu:die": "\u6B64\u52AB\uFF0C\u6211\u4EA6\u6709\u6240\u7B97\u2026\u2026",
  "#reshenxing1": "\u8C0B\u800C\u540E\u52A8\uFF0C\u884C\u4E0D\u5BB9\u5DEE\u3002",
  "#reshenxing2": "\u8C0B\u7565\u4E4B\u9053\uFF0C\u9700\u614E\u4E4B\u53C8\u614E\u3002",
  "#rebingyi1": "\u79C9\u6301\u5FC3\u6027\uFF0C\u5FC3\u53E3\u5982\u4E00\u3002",
  "#rebingyi2": "\u79C9\u5FE0\u804C\u5B88\uFF0C\u4E00\u751F\u4E0D\u4E8B\u4E8C\u4E3B\u3002",
  "#re_guyong:die": "\u541B\u4E0D\u53EF\u4E0D\u614E\u5450\u2026\u2026",
  "#xinquanji1": "\u64CD\u6743\u5F04\u7565\uFF0C\u820D\u5C0F\u5229\u800C\u8C0B\u5927\u5C40\u3002",
  "#xinquanji2": "\u5927\u4E08\u592B\u884C\u4E8B\uFF0C\u5C82\u8F83\u4E00\u5175\u4E00\u5C06\u4E4B\u5F97\u5931\uFF1F",
  "#xinzili1": "\u70E7\u53BB\u5251\u9601\u516B\u767E\u91CC\uFF0C\u8700\u4E2D\u81EA\u6709\u4E00\u7247\u5929\uFF01",
  "#xinzili2": "\u5929\u4E0B\u98CE\u6D41\u51FA\u6211\u8F88\uFF0C\u4E00\u9047\u98CE\u4E91\u4FBF\u5316\u9F99\u3002",
  "#xin_zhonghui:die": "\u8FD9\u5C31\u662F\u2026\u2026\u81EA\u98DF\u6076\u679C\u7684\u4E0B\u573A\u5417\uFF1F",
  "#reqieting1": "\u8C0B\u7565\u672A\u5B9A\uFF0C\u7A83\u542C\u4EE5\u5BDF\u5148\u673A\u3002",
  "#reqieting2": "\u6240\u89C1\u76F8\u540C\uFF0C\u4F55\u5FC5\u754F\u6211\uFF1F",
  "#rexianzhou1": "\u4E3E\u5DDE\u8BF7\u964D\uFF0C\u9AD8\u6795\u65E0\u5FE7\u3002",
  "#rexianzhou2": "\u5DDE\u56FA\u53EF\u8D35\uFF0C\u7136\u4E0D\u53CA\u6211\u513F\u5B89\u5371\u3002",
  "#re_caifuren:die": "\u6789\u8D39\u59BE\u8EAB\u673A\u5173\u7B97\u5C3D\u2026\u2026",
  "#relongyin1": "\u98CE\u4E91\u5C06\u8D77\uFF0C\u9F99\u864E\u9F50\u9E23\uFF01",
  "#relongyin2": "\u6B66\u5723\u9F99\u5A01\uFF0C\u7834\u654C\u65E0\u60E7\uFF01",
  "#jiezhong1": "\u72AF\u6211\u7586\u571F\u8005\uFF0C\u7AED\u5FE0\u5C3D\u8282\u4EE5\u706D\u4E4B\u3002",
  "#jiezhong2": "\u7AED\u529B\u5C3D\u80FD\u4EE5\u7ACB\u529F\u4E8E\u56FD\uFF0C\u5FE0\u5FC3\u4E0D\u4E8C\u3002",
  "#re_guanping:die": "\u9EC4\u6CC9\u8DEF\u8FDC\uFF0C\u513F\u613F\u4E3A\u7236\u4EB2\u7275\u9A6C\u6267\u97AD\u2026\u2026",
  "#rejigong1": "\u6B64\u65F6\u4E0D\u6218\uFF0C\u66F4\u5F85\u4F55\u65F6\uFF01",
  "#rejigong2": "\u7BAD\u5728\u5F26\u4E0A\uFF0C\u4E0D\u5F97\u4E0D\u53D1\uFF01",
  "#shifei_re_guotufengji1": "\u82E5\u4F9D\u543E\u8BA1\u800C\u884C\uFF0C\u8BB8\u660C\u65E6\u5915\u53EF\u7834\uFF01",
  "#shifei_re_guotufengji2": "\u5148\u950B\u602F\u6218\uFF0C\u975E\u8C0B\u7B56\u4E4B\u8FC7\u3002",
  "#re_guotufengji:die": "\u4E3B\u516C\uFF0C\u6211\u8FD8\u6709\u4E00\u8BA1\u554A\uFF01",
  "#rezhongyong1": "\u8D64\u5154\u5317\u5954\uFF0C\u9A6C\u8E0F\u9F20\u80C6\u4E4B\u8F88\uFF01",
  "#rezhongyong2": "\u9752\u9F99\u591C\u7167\uFF0C\u5200\u65A9\u6096\u4E3B\u4E4B\u8D3C\uFF01",
  "#re_zhoucang:die": "\u613F\u968F\u5C06\u519B\u8D74\u6B7B\uFF01",
  "#juxiang1_ol_zhurong1": "\u5DE8\u8C61\u51B2\u950B\uFF0C\u8E0F\u5E73\u654C\u9635\uFF01",
  "#juxiang1_ol_zhurong2": "\u5357\u5175\u8C61\u9635\uFF0C\u5200\u67AA\u4E0D\u5165\uFF01",
  "#lieren_ol_zhurong1": "\u70C8\u706B\u98DE\u5203\uFF0C\u4F8B\u65E0\u865A\u53D1\uFF01",
  "#lieren_ol_zhurong2": "\u70C8\u5203\u4E00\u51FA\uFF0C\u8C01\u4E0E\u4E89\u950B\uFF1F",
  "#changbiao1": "\u957F\u6807\u5982\u8679\uFF0C\u4EE5\u4F10\u8700\u6C49\uFF01",
  "#changbiao2": "\u957F\u6807\u5728\u6B64\uFF0C\u8C01\u6562\u62E6\u6211\uFF1F",
  "#ol_zhurong:die": "\u8FD9\u6C49\u4EBA\uFF0C\u7ADF\u2026\u2026\u5982\u6B64\u5389\u5BB3\u2026\u2026",
  "#rejueqing1": "\u4E0D\u77E5\u60C5\u4E4B\u6240\u8D77\uFF0C\u4EA6\u4E0D\u77E5\u60C5\u4E4B\u6240\u7EC8\u3002",
  "#rejueqing2": "\u552F\u6709\u60C5\u5B57\u6700\u4F24\u4EBA\uFF01",
  "#reshangshi1": "\u534A\u751F\u97F6\u534E\u968F\u6D41\u6C34\uFF0C\u601D\u541B\u4E0D\u89C1\u64B7\u843D\u82B1\u3002",
  "#reshangshi2": "\u897F\u98CE\u77E5\u6211\u610F\uFF0C\u9001\u6211\u4E09\u5C3A\u79CB\u3002",
  "#re_zhangchunhua:die": "\u4EF2\u8FBE\u8D1F\u6211\uFF01",
  "#rehuaiyi1": "\u66F9\u5218\u53EF\u738B\uFF0C\u5B64\u4EA6\u53EF\u738B\uFF01",
  "#rehuaiyi2": "\u6C49\u5931\u5176\u9E7F\uFF0C\u5929\u4E0B\u8C6A\u6770\u5F53\u5171\u9010\u4E4B\u3002",
  "#re_gongsunyuan:die": "\u5927\u661F\u843D\uFF0C\u541B\u738B\u6B7B\u2026\u2026",
  "#residi1": "\u603B\u7B97\u56F0\u4F4F\u4F60\u4E86\uFF01",
  "#residi2": "\u4F60\u51FA\u5F97\u4E86\u624B\u5417\uFF1F",
  "#re_caozhen:die": "\u672A\u7ADF\u4E4B\u4E1A\uFF0C\u8BF7\u4F60\u4EEC\u52A1\u5FC5\u7EE7\u7EED\uFF01",
  "#rezhuikong1": "\u66F9\u8D3C\uFF01\u4F60\u600E\u53EF\u5982\u6B64\u4E0D\u5C0A\u6C49\u5BA4\uFF01",
  "#rezhuikong2": "\u5BC6\u4FE1\u4E4B\u4E8B\uFF0C\u4E0D\u53EF\u88AB\u66F9\u8D3C\u77E5\u6653\u3002",
  "#reqiuyuan1": "\u965B\u4E0B\uFF0C\u6211\u4E0D\u60F3\u79BB\u5F00\u3002",
  "#reqiuyuan2": "\u5C06\u519B\u6B64\u4E8B\uFF0C\u53EF\u6709\u5E0C\u671B\u3002",
  "#re_fuhuanghou:die": "\u8FD9\u5E7D\u7981\u4E4B\u5730\uFF0C\u597D\u51B7\u2026\u2026",
  "#reenyuan1": "\u5584\u56E0\u5F97\u5584\u679C\uFF0C\u6076\u56E0\u5F97\u6076\u62A5\uFF01",
  "#reenyuan2": "\u79C1\u6211\u8005\u8D60\u4E4B\u743C\u7476\uFF0C\u538C\u6211\u8005\u62A5\u4E4B\u65A7\u94BA\uFF01",
  "#rexuanhuo1": "\u5149\u4EE5\u7729\u76EE\uFF0C\u8A00\u4EE5\u60D1\u4EBA\u3002",
  "#rexuanhuo2": "\u6211\u6CD5\u5B5D\u76F4\u5982\u4F55\u4F1A\u5BB3\u4F60\uFF1F",
  "#re_fazheng:die": "\u6068\u672A\u5F97\u89C1\u543E\u4E3B\uFF0C\u541B\u4E34\u5929\u4E0B\u2026\u2026",
  "#xuanfeng_xin_lingtong1": "\u98CE\u52A8\u626C\u5E06\u8D77\uFF0C\u67AA\u51FA\u654C\u519B\u6E83\uFF01",
  "#xuanfeng_xin_lingtong2": "\u5FA1\u98CE\u800C\u52A8\uFF0C\u654C\u519B\u56DB\u6563\uFF01",
  "#yongjin_xin_lingtong1": "\u93D6\u5175\u536B\u4E3B\uFF0C\u52C7\u8DB3\u4EE5\u5374\u654C\uFF01",
  "#yongjin_xin_lingtong2": "\u52C7\u4E0D\u53EF\u6321\uFF0C\u8FDB\u5219\u65E0\u9000\uFF01",
  "#xin_lingtong:die": "\u98CE\u8427\u800C\u529B\u53BB\uFF0C\u98CE\u6B8B\u2026\u2026\u800C\u529B\u5C3D\u2026\u2026",
  "#decadezishou1": "\u6069\u5A01\u5E76\u8457\uFF0C\u4ECE\u5BB9\u81EA\u4FDD\uFF01",
  "#decadezishou2": "\u636E\u6709\u8346\u5DDE\uFF0C\u4EE5\u89C2\u4E16\u4E8B\uFF01",
  "#decadezongshi1": "\u6C49\u5BA4\u6C5F\u5C71\uFF0C\u6C14\u6570\u672A\u5C3D\uFF01",
  "#decadezongshi2": "\u6211\u5218\u6C0F\u4E00\u65CF\uFF0C\u7686\u6D77\u5185\u4E4B\u4FCA\u6770\u4E5F\uFF01",
  "#xin_liubiao:die": "\u4EBA\u5FC3\u4E0D\u53E4\uFF01",
  "#reqingxi1": "\u864E\u8C79\u9A91\u503E\u5DE2\u800C\u52A8\uFF0C\u5B89\u6709\u4E0D\u80DC\u4E4B\u7406\uFF1F",
  "#reqingxi2": "\u4EFB\u5C14\u7B49\u56FA\u82E5\u91D1\u6C64\uFF0C\u864E\u8C79\u9A91\u53EF\u7834\u4E4B\uFF01",
  "#re_caoxiu:die": "\u5948\u4F55\u75C8\u53D1\u80CC\u85A8\uFF01",
  "#reyanzhu1": "\u89E5\u7B79\u4EA4\u9519\uFF0C\u6740\u4EBA\u4E8E\u65E0\u5F62\uFF01",
  "#reyanzhu2": "\u5B50\u70C8\u8BBE\u5BB4\uFF0C\u610F\u5728\u6C5D\u9879\u4E0A\u4EBA\u5934\uFF01",
  "#rexingxue1": "\u6848\u53E4\u7F6E\u5B66\u5B98\uFF0C\u4EE5\u6566\u738B\u5316\uFF0C\u4EE5\u9686\u98CE\u4FD7\u3002",
  "#rexingxue2": "\u5FD7\u5584\u597D\u5B66\uFF0C\u672A\u6765\u53EF\u671F\uFF01",
  "#re_sunxiu:die": "\u76DB\u4E16\u672A\u6210\uFF0C\u5B9E\u4E3A\u61BE\u4E8B\uFF01",
  "#oltuntian1": "\u5175\u519C\u4E00\u4F53\uFF0C\u4EE5\u5C6F\u517B\u6218\u3002",
  "#oltuntian2": "\u57A6\u7530\u5357\u5C71\uFF0C\u5FD7\u5728\u897F\u5DDD\u3002",
  "#olzaoxian1": "\u826F\u7530\u539A\u571F\uFF0C\u8DB3\u5E73\u8700\u9053\u4E4B\u96BE\uFF01",
  "#olzaoxian2": "\u6548\u4EFF\u4E94\u4E01\u5F00\u5DDD\uFF0C\u8D62\u7CAE\u76F4\u6363\u9EC4\u9F99\uFF01",
  "#ol_dengai:die": "\u949F\u4F1A\uFF01\u4F60\u4E3A\u4F55\u5BB3\u6211\uFF01",
  "#qiaomeng1": "\u79E3\u9A6C\u5389\u5175\uFF0C\u6795\u6208\u5F85\u6218\u3002",
  "#qiaomeng2": "\u593A\u654C\u8F8E\u91CD\uFF0C\u4EE5\u4E3A\u5DF1\u7528\u3002",
  "#reyicong1": "\u53D8\u9635\u51B2\u8F6D\uFF0C\u4EE5\u5B88\u4EE3\u653B\u3002",
  "#reyicong2": "\u5217\u9635\u950B\u77E2\uFF0C\u76F4\u53D6\u8981\u5BB3\u3002",
  "#re_gongsunzan:die": "\u7687\u56FE\u9738\u4E1A\u68A6\uFF0C\u4ED8\u4E4B\uFF0C\u4E00\u70AC\u4E2D\u2026\u2026",
  "#rejunxing1": "\u4E25\u6CD5\u5C1A\u516C\uFF0C\u5C82\u5206\u8D35\u8D31\u800C\u5F02\u65BD\uFF1F",
  "#rejunxing2": "\u60C5\u7406\u53EF\u5BB9\u4E4B\u4E8B\uFF0C\u6CD5\u672A\u5FC5\u80FD\u5BB9\uFF01",
  "#yuce_re_manchong1": "\u9A84\u4E4B\u4EE5\u5229\uFF0C\u793A\u4E4B\u4EE5\u6151\uFF01",
  "#yuce_re_manchong2": "\u867D\u4E3E\u5F97\u4E8E\u5916\uFF0C\u5219\u798F\u751F\u4E8E\u5185\u77E3\u3002",
  "#re_manchong:die": "\u5BA0\u4E00\u751F\u4E3A\u516C\uFF0C\u65E0\u6127\u5FE0\u4FED\u4E4B\u8282\u2026\u2026",
  "#zhiyan_xin_yufan1": "\u6B64\u4E8B\uFF0C\u81E3\u6709\u4E00\u8A00\u8981\u8BB2\u3002",
  "#zhiyan_xin_yufan2": "\u8FD8\u671B\u5C06\u519B\u542C\u6211\u4E00\u8A00\u3002",
  "#xinzongxuan1": "\u5929\u547D\u6240\u5B9A\uFF0C\u4E43\u5929\u6570\u4E4B\u6CD5\u3002",
  "#xinzongxuan2": "\u56E0\u679C\u5FAA\u574F\uFF0C\u5DF2\u6709\u5B9A\u6570\u3002",
  "#xin_yufan:die": "\u82E5\u542C\u8C0F\u8A00\uFF0C\u4F55\u81F3\u5982\u6B64\u2026\u2026",
  "#dcanxu1": "\u6E29\u8A00\u5462\u5583\uFF0C\u6D88\u541B\u4E4B\u6101\u3002",
  "#dcanxu2": "\u5434\u4FAC\u8F6F\u8BED\uFF0C\u4EE5\u89E3\u541B\u5FE7\u3002",
  "#dczhuiyi1": "\u522B\u540E\u5EAD\u4E2D\u6811\uFF0C\u76F8\u601D\u51E0\u5EA6\u6500\u3002",
  "#dczhuiyi2": "\u7A7A\u9980\u5BAB\u9619\u6068\uFF0C\u56E0\u6B64\u5BC4\u76F8\u601D\u3002",
  "#dc_bulianshi:die": "\u8FD8\u8BF7\u81F3\u5C0A\u591A\u4FDD\u91CD\u2026\u2026",
  "#reshenduan1": "\u884C\u519B\u65AD\u7B56\u9700\u614E\u4E4B\u53C8\u614E\uFF01",
  "#reshenduan2": "\u4E3A\u5C06\u8005\u52A1\u5F53\u614E\u884C\u8C28\u65AD\uFF01",
  "#reyonglve1": "\u5175\u52BF\u52C7\u5065\uFF0C\u6218\u80DC\u653B\u53D6\uFF0C\u65E0\u4E0D\u5982\u5FD7\uFF01",
  "#reyonglve2": "\u96C4\u624D\u5927\u7565\uFF0C\u4E3E\u65E0\u9057\u7B56\uFF0C\u5A01\u9707\u56DB\u6D77\uFF01",
  "#re_hanhaoshihuan:die": "\u672B\u5C06\u6127\u5BF9\u4E3B\u516C\u77E5\u9047\u4E4B\u6069\uFF01",
  "#reduodao1": "\u5B9D\u5200\u914D\u82F1\u96C4\uFF0C\u6B64\u5200\u5FD7\u5728\u5FC5\u5F97\uFF01",
  "#reduodao2": "\u4F60\u6839\u672C\u4E0D\u4F1A\u7528\u5200\uFF01",
  "#reanjian1": "\u6697\u7BAD\u4E2D\u4EBA\uFF0C\u5176\u75AE\u53CA\u9AA8\uFF01",
  "#reanjian2": "\u6218\u9635\u4E4B\u95F4\uFF0C\u4E0D\u538C\u8BC8\u4F2A\uFF01",
  "#re_panzhangmazhong:die": "\u4E0D\u77E5\u9EC4\u96C0\u5728\u5176\u508D\uFF01",
  "#zhenlie_re_wangyi1": "\u5973\u5B50\uFF0C\u4EA6\u53EF\u6709\u575A\u8D1E\u6C14\u8282\uFF01",
  "#zhenlie_re_wangyi2": "\u54C1\u5FB7\u7AEF\u6B63\uFF0C\u5FC3\u4E2D\u4E0D\u79FB\u3002",
  "#miji_re_wangyi1": "\u79D8\u8BA1\u5DF2\u6210\uFF0C\u5B9A\u52A9\u592B\u541B\u5F97\u80DC\u3002",
  "#miji_re_wangyi2": "\u79D8\u8BA1\u5728\u6B64\uFF0C\u5C06\u519B\u5FC5\u51EF\u65CB\u800C\u5F52\u3002",
  "#re_wangyi:die": "\u79D8\u8BA1\u4E0D\u6210\uFF0C\u6B64\u57CE\u96BE\u5B88\u2026\u2026",
  "#reqianxi1": "\u6697\u5F71\u6DF1\u5904\uFF0C\u88AD\u654C\u65A9\u9996\uFF01",
  "#reqianxi2": "\u54FC\uFF0C\u51FA\u4E0D\u4E86\u724C\u4E86\u5427\uFF1F",
  "#re_madai:die": "\u4E1E\u76F8\u4E34\u7EC8\u4F7F\u547D\uFF0C\u5CB1\u5DF2\u8FBE\u6210\u2026\u2026",
  "#decadepojun1": "\u594B\u8EAB\u51FA\u547D\uFF0C\u4E3A\u56FD\u5EFA\u529F\uFF01",
  "#decadepojun2": "\u62AB\u7532\u6301\u621F\uFF0C\u5148\u767B\u9677\u9648\uFF01",
  "#xin_xusheng:die": "\u6587\u5411\u5DF2\u65E0\u61BE\u77E3\uFF01",
  "#tianyi_re_taishici1": "\u5929\u964D\u5927\u4EFB\uFF0C\u901F\u6218\u89E3\u56F4\uFF01",
  "#tianyi_re_taishici2": "\u4E49\u4E0D\u4ECE\u4E4B\uFF0C\u5929\u5FC5\u4E0D\u4F51\uFF01",
  "#hanzhan1": "\u4F2F\u7B26\uFF0C\u4E14\u4E0E\u6211\u4E00\u6218\uFF01",
  "#hanzhan2": "\u4E0E\u541B\u9163\u6218\uFF0C\u5FEB\u54C9\u5FEB\u54C9\uFF01",
  "#re_taishici:die": "\u65E0\u5984\u4E4B\u707E\uFF0C\u96BE\u4EE5\u907F\u514D\u2026\u2026",
  "#resanyao1": "\u871A\u77ED\u6D41\u957F\uFF0C\u4EE5\u57FA\u6240\u6BC1\uFF0C\u654C\u519B\u81EA\u6E83\u3002",
  "#resanyao2": "\u7FA4\u8A00\u8C23\u6DF7\uFF0C\u79EF\u662F\u6210\u975E\uFF01",
  "#zhiman_re_masu1": "\u65AD\u5176\u7CAE\u8349\uFF0C\u4E0D\u6218\u800C\u80DC\uFF01",
  "#zhiman_re_masu2": "\u7528\u5175\u4E4B\u9053\uFF0C\u653B\u5FC3\u4E3A\u4E0A\uFF01",
  "#re_masu:die": "\u8C21\u867D\u6B7B\u65E0\u6068\u4E8E\u9EC4\u58E4\u4E5F\u2026\u2026",
  "#rechanhui1": "\u840B\u516E\u6590\u516E\uFF0C\u8C0B\u6B32\u8C2E\u4EBA\uFF01",
  "#rechanhui2": "\u7A0D\u7A0D\u8C2E\u6BC1\uFF0C\u4E07\u52AB\u4E0D\u590D\uFF01",
  "#rejiaojin1": "\u51ED\u6C5D\u4E4B\u529B\uFF0C\u4F55\u4E0D\u81EA\u9274\uFF1F",
  "#rejiaojin2": "\u4E07\u91D1\u4E4B\u8EAF\uFF0C\u5C82\u5BB9\u72CE\u4FAE\uFF01",
  "#re_sunluban:die": "\u8C01\u6562\u52A8\u54C0\u5BB6\u4E00\u6839\u5BD2\u6BDB\uFF01",
  "#xingongji1": "\u9A6C\u8E0F\u98DE\u7BAD\uFF0C\u5F13\u9A91\u65E0\u53CC\uFF01",
  "#xingongji2": "\u63D0\u5F13\u4E0A\u9A6C\uFF0C\u7BAD\u783A\u516B\u65B9\uFF01",
  "#xinjiefan1": "\u70E6\u5FE7\u5343\u4E07\uFF0C\u4E14\u770B\u6211\u4E00\u5200\u89E3\u4E4B\u3002",
  "#xinjiefan2": "\u83AB\u9053\u96C4\u5175\u5C5E\u5317\u5730\uFF0C\u89E3\u70E6\u5A01\u540D\u5929\u4E0B\u626C\u3002",
  "#xin_handang:die": "\u4E09\u77F3\u96D5\u5F13\u4ECA\u5C24\u5728\uFF0C\u4E0D\u89C1\u5F53\u5E74\u633D\u5F13\u4EBA\u2026\u2026",
  "#decadezhenjun1": "\u5949\u4EE4\u65E0\u72AF\uFF0C\u5F53\u654C\u5236\u51B3\uFF01",
  "#decadezhenjun2": "\u8D28\u4E2D\u6027\u4E00\uFF0C\u5B88\u6267\u8282\u4E49\uFF0C\u81EA\u5F53\u65E0\u575A\u4E0D\u9677\u3002",
  "#yujin_yujin:die": "\u5982\u4ECA\u4E34\u5371\u5904\u96BE\uFF0C\u5374\u8D1F\u4E1E\u76F8\u4E09\u5341\u5E74\u4E4B\u8D4F\u8BC6\uFF0C\u5509\u2026\u2026",
  "#xinjiangchi1": "\u7387\u5E08\u800C\u884C\uFF0C\u6240\u5411\u7686\u7834\uFF01",
  "#xinjiangchi2": "\u6570\u4ECE\u5F81\u4F10\uFF0C\u5FD7\u610F\u6177\u6168\uFF0C\u4E0D\u907F\u9669\u963B\uFF01",
  "#re_caozhang:die": "\u5948\u4F55\u75C5\u85A8\uFF01",
  "#lihuo_re_chengpu1": "\u53DB\u519B\u8005\uFF0C\u975E\u70C8\u706B\u707C\u8EAB\u96BE\u6CC4\u543E\u6068\u3002",
  "#lihuo_re_chengpu2": "\u6295\u654C\u4E8E\u706B\uFF0C\u70E7\u7099\u5176\u8EAB\uFF0C\u76AE\u7126\u8089\u70C2\uFF01",
  "#rechunlao1": "\u9189\u91CC\u62AB\u7532\u6267\u575A\uFF0C\u68A6\u4E2D\u6740\u654C\u7834\u9635\u3002",
  "#rechunlao2": "\u9187\u91AA\u987B\u4E0E\u660E\u541B\u996E\uFF0C\u6C99\u573A\u65E0\u8FD8\u4EA6\u4E0D\u6094\u3002",
  "#re_chengpu:die": "\u75C5\u75A0\u7F20\u8EAB\uFF0C\u7EC8\u5929\u547D\u96BE\u8FDD\u2026\u2026",
  "#xinyaoming1": "\u517B\u5A01\u6301\u91CD\uFF0C\u4E0D\u8425\u5C0F\u5229\u3002",
  "#xinyaoming2": "\u5219\u5929\u800C\u884C\uFF0C\u4F5C\u529F\u9080\u540D\u3002",
  "#re_quancong:die": "\u9080\u540D\u5C04\u5229\uFF0C\u5185\u4F24\u9AA8\u4F53\uFF0C\u5916\u4E4F\u7B4B\u8089\u3002",
  "#dangxian_re_liaohua1": "\u7AED\u8BDA\u5F53\u5148\uFF0C\u4E00\u4E3E\u514B\u5B9A\uFF01",
  "#dangxian_re_liaohua2": "\u4E00\u9A6C\u5F53\u5148\uFF0C\u594B\u52C7\u6740\u654C\uFF01",
  "#xinfuli1": "\u5321\u6276\u6C49\u5BA4\uFF0C\u6B7B\u800C\u540E\u5DF2\uFF01",
  "#xinfuli2": "\u4E00\u606F\u5C1A\u5B58\uFF0C\u4E0D\u5FD8\u541B\u6069\uFF01",
  "#re_liaohua:die": "\u6C49\u5BA4\uFF0C\u6C14\u6570\u5DF2\u5C3D\u2026\u2026",
  "#decadejingce1": "\u7CBE\u7EC6\u5165\u5FAE\uFF0C\u7B56\u654C\u5236\u80DC\u3002",
  "#decadejingce2": "\u5999\u7B56\u5982\u795E\uFF0C\u7CBE\u5175\u5F3A\u5C06\uFF0C\u5B89\u6709\u4E0D\u80DC\u4E4B\u7406\uFF1F",
  "#re_guohuai:die": "\u5C82\u6599\u59DC\u7EF4\u2026\u2026\u7A7A\u624B\u63A5\u7BAD\uFF01",
  "#xinbenxi1": "\u5317\u4F10\u66F9\u9B4F\uFF0C\u4EE5\u5F31\u5236\u5F3A\uFF01",
  "#xinbenxi2": "\u5F15\u519B\u6C49\u4E2D\uFF0C\u4EE5\u5FA1\u654C\u88AD\uFF01",
  "#re_wuyi:die": "\u7EC8\u6709\u75B2\u60EB\u4E4B\u65F6\uFF01\u4F11\u77E3\uFF01",
  "#xindanshou1": "\u80C6\u8BC6\u8FC7\u4EBA\u800C\u52B2\u52C7\uFF0C\u5219\u89C1\u654C\u65E0\u6240\u754F\u60E7\uFF01",
  "#xindanshou2": "\u80C6\u5B88\u6709\u4F59\uFF0C\u53EF\u582A\u5927\u4EFB\uFF01",
  "#re_zhuran:die": "\u4E49\u5C01\u4E00\u751F\u4E0D\u8D1F\u56FD\u5BB6\uFF01",
  "#xinlianhuan_ol_pangtong1": "\u8FDE\u73AF\u4E4B\u7B56\uFF0C\u653B\u654C\u4E4B\u8BA1\u3002",
  "#xinlianhuan_ol_pangtong2": "\u9501\u94FE\u8FDE\u821F\uFF0C\u56F0\u6B65\u96BE\u884C\u3002",
  "#olniepan1": "\u70C8\u706B\u8131\u80CE\uFF0C\u6D85\u69C3\u91CD\u751F\u3002",
  "#olniepan2": "\u7834\u800C\u540E\u7ACB\uFF0C\u65B9\u6709\u5927\u6210\u3002",
  "#ol_pangtong:die": "\u9AA5\u98DE\u7FBD\u843D\uFF0C\u5761\u9053\u5F52\u5C18\u2026\u2026",
  "#rewurong1": "\u7B56\u7565\u4EE5\u5165\u7B97\uFF0C\u679C\u70C8\u4EE5\u7ACB\u5A01\uFF01",
  "#rewurong2": "\u8BC8\u4E0E\u548C\u4EB2\uFF0C\u4E0D\u653B\u53EF\u5F97\uFF01",
  "#reshizhi1": "\u62A4\u6C49\u6210\u52CB\u4E1A\uFF0C\u77E2\u5FD7\u62A5\u56FD\u6069\u3002",
  "#reshizhi2": "\u6000\u7CBE\u5FE0\u4E4B\u5FD7\uFF0C\u5766\u8D64\u8BDA\u4E4B\u5FC3\u3002",
  "#re_zhangyi:die": "\u6325\u5E08\u672A\u6377\uFF0C\u6740\u8EAB\u4EE5\u62A5\uFF01",
  "#xinganlu1": "\u7EB3\u91C7\u95EE\u540D\uFF0C\u800C\u540E\u4EA4\u6362\u6587\u5B9A\u3002",
  "#xinganlu2": "\u5175\u6208\u76F8\u5411\uFF0C\u4F55\u5982\u5316\u6208\u4E3A\u5E1B\uFF1F",
  "#xinbuyi1": "\u6709\u8001\u8EAB\u5728\uFF0C\u9601\u4E0B\u52FF\u5FE7\u3002",
  "#xinbuyi2": "\u5982\u6B64\u4F73\u5A7F\uFF0C\u8C01\u6562\u4F24\u4E4B\uFF1F",
  "#xin_wuguotai:die": "\u7231\u5973\u5DF2\u53BB\uFF0C\u8001\u8EAB\u4F55\u5B58\uFF1F",
  "#rejianxiong1": "\u71D5\u96C0\uFF0C\u5B89\u77E5\u9E3F\u9E44\u4E4B\u5FD7\uFF01",
  "#rejianxiong2": "\u592B\u82F1\u96C4\u8005\uFF0C\u80F8\u6000\u5927\u5FD7\uFF0C\u8179\u6709\u826F\u8C0B\uFF01",
  "#hujia_re_caocao1": "\u5927\u80C6\u9006\u8D3C\uFF0C\u8C01\u53EF\u64D2\u4E4B\uFF01",
  "#hujia_re_caocao2": "\u62A4\u536B\u4F55\u5728\uFF01",
  "#re_caocao:die": "\u534E\u4F57\u4F55\u5728\uFF1F\u2026\u2026",
  "#refankui1": "\u54FC\uFF0C\u81EA\u4F5C\u5B7D\u4E0D\u53EF\u6D3B\uFF01",
  "#refankui2": "\u54FC\uFF0C\u6B63\u4E2D\u4E0B\u6000\uFF01",
  "#reguicai1": "\u5929\u547D\u96BE\u8FDD\uFF1F\u54C8\u54C8\u54C8\u54C8\u54C8\u2026\u2026",
  "#reguicai2": "\u624D\u901A\u5929\u5730\uFF0C\u9006\u5929\u6539\u547D\uFF01",
  "#re_simayi:die": "\u6211\u7684\u6C14\u6570\uFF0C\u5C31\u5230\u8FD9\u91CC\u4E86\u4E48\uFF1F",
  "#tiandu_re_guojia1": "\u5929\u610F\u5982\u6B64\u3002",
  "#tiandu_re_guojia2": "\u90A3\uFF0C\u5C31\u8FD9\u6837\u5427\u3002",
  "#reyiji1": "\u9526\u56CA\u5999\u7B56\uFF0C\u7EC8\u5B9A\u793E\u7A37\u3002",
  "#reyiji2": "\u4F9D\u6B64\u8BA1\u884C\uFF0C\u8FBD\u4E1C\u53EF\u5B9A\u3002",
  "#re_guojia:die": "\u54B3\uFF0C\u54B3\u54B3\u54B3\u2026\u2026",
  "#retuxi1": "\u5FEB\u9A6C\u7A81\u88AD\uFF0C\u5360\u5C3D\u5148\u673A\uFF01",
  "#retuxi2": "\u9A6C\u4F3C\u98DE\u5F71\uFF0C\u67AA\u5982\u9739\u96F3\uFF01",
  "#re_zhangliao:die": "\u88AB\u654C\u4EBA\u5360\u4E86\u5148\u673A\u2026\u2026\u5443\u2026\u2026",
  "#reluoyi1": "\u8FC7\u6765\u6253\u4E00\u67B6\uFF0C\u5BF9\uFF0C\u5C31\u662F\u4F60\uFF01",
  "#reluoyi2": "\u5E9F\u8BDD\u5C11\u8BF4\uFF0C\u653E\u9A6C\u8FC7\u6765\u5427\uFF01",
  "#re_xuzhu:die": "\u4E1E\u76F8\uFF0C\u672B\u5C06\u5C3D\u529B\u4E86\u2026\u2026",
  "#reganglie1": "\u4F24\u6211\u8005\uFF0C\u5341\u500D\u5949\u8FD8\uFF01",
  "#reganglie2": "\u54EA\u4E2A\u6562\u52A8\u6211\uFF01",
  "#qingjian1": "\u94B1\u8D22\uFF0C\u4E43\u8EAB\u5916\u4E4B\u7269\u3002",
  "#qingjian2": "\u798F\u751F\u4E8E\u6E05\u4FED\uFF0C\u5FB7\u751F\u4E8E\u5351\u9000\u3002",
  "#re_xiahoudun:die": "\u8BF8\u591A\u8D25\u7EE9\uFF0C\u6709\u8D1F\u4E1E\u76F8\u91CD\u6258\u2026\u2026",
  "#paoxiao_re_zhangfei1": "\u559D\u554A\uFF01",
  "#paoxiao_re_zhangfei2": "\u4ECA\uFF0C\u5FC5\u65A9\u6C5D\u9A6C\u4E0B\uFF01",
  "#retishen1": "\u8C01\uFF0C\u8FD8\u6562\u8FC7\u6765\u4E00\u6218\uFF1F\uFF01",
  "#retishen2": "\u6B3A\u6211\u65E0\u8C0B\uFF1F\u5B9A\u8981\u5C14\u7B49\u8840\u507F\uFF01",
  "#re_zhangfei:die": "\u6843\u56ED\u4E00\u62DC\uFF0C\u6B64\u751F\u2026\u2026\u65E0\u61BE\u2026\u2026",
  "#longdan_sha_re_zhaoyun1": "\u9F99\u5A01\u864E\u80C6\uFF0C\u65A9\u654C\u7834\u9635\uFF01",
  "#longdan_sha_re_zhaoyun2": "\u8FDB\u9000\u81EA\u5982\uFF0C\u6E38\u5203\u6709\u4F59\uFF01",
  "#reyajiao1": "\u7B56\u9A6C\u9A71\u524D\uFF0C\u65A9\u654C\u5F53\u5148\uFF01",
  "#reyajiao2": "\u904D\u5BFB\u5929\u4E0B\uFF0C\u4F46\u6C42\u4E00\u8D25\uFF01",
  "#re_zhaoyun:die": "\u4F60\u4EEC\u8C01\u2026\u2026\u8FD8\u6562\u518D\u4E0A\u2026\u2026",
  "#wusheng_re_guanyu1": "\u5200\u950B\u6240\u5411\uFF0C\u6218\u65E0\u4E0D\u514B\uFF01",
  "#wusheng_re_guanyu2": "\u9006\u8D3C\uFF0C\u54EA\u91CC\u8D70\uFF01",
  "#yijue1": "\u6069\u5DF2\u65AD\uFF0C\u4E49\u5F53\u7EDD\uFF01",
  "#yijue2": "\u5173\u67D0\uFF0C\u5411\u6765\u6069\u6028\u5206\u660E\uFF01",
  "#re_guanyu:die": "\u6843\u56ED\u4E00\u62DC\uFF0C\u6069\u4E49\u5E38\u5728\u2026\u2026",
  "#retieji1": "\u76EE\u6807\u654C\u9635\uFF0C\u5168\u519B\u7A81\u51FB\uFF01",
  "#retieji2": "\u654C\u4EBA\u9635\u578B\u5DF2\u4E71\uFF0C\u968F\u6211\u6740\uFF01",
  "#re_machao:die": "\u8BF7\u5C06\u6211\uFF0C\u846C\u5728\u897F\u51C9\u2026\u2026",
  "#reyingzi1": "\u54C8\u54C8\u54C8\u54C8\u54C8\u54C8\u54C8\u54C8\u2026\u2026\uFF01",
  "#reyingzi2": "\u4F2F\u7B26\uFF0C\u4E14\u770B\u6211\u8FD9\u4E00\u624B\uFF01",
  "#refanjian1": "\u4E0E\u6211\u4E3A\u654C\uFF0C\u5C31\u5F53\u8FD9\u822C\u751F\u4E0D\u5982\u6B7B\uFF01",
  "#refanjian2": "\u6289\u62E9\u5427\uFF01\u5728\u82E6\u4E0E\u75DB\u7684\u5730\u72F1\u4E2D\uFF01",
  "#re_zhouyu:die": "\u65E2\u751F\u745C\uFF0C\u4F55\u751F\u4EAE\uFF01\u2026\u2026\u65E2\u751F\u745C\uFF0C\u4F55\u751F\u4EAE\u2026\u2026\uFF01",
  "#keji_re_lvmeng1": "\u84C4\u529B\u5F85\u65F6\uFF0C\u4E0D\u4E89\u9996\u529F\u3002",
  "#keji_re_lvmeng2": "\u6700\u597D\u7684\u673A\u4F1A\uFF0C\u8FD8\u5728\u7B49\u7740\u6211\u3002",
  "#qinxue1": "\u52E4\u4EE5\u4FEE\u8EAB\uFF0C\u5B66\u4EE5\u62A5\u56FD\u3002",
  "#qinxue2": "\u5175\u4E66\u719F\u8BFB\uFF0C\u4E86\u7136\u4E8E\u80F8\u3002",
  "#botu1": "\u4ECA\u65E5\u8D77\u5175\uFF0C\u6E21\u6C5F\u653B\u654C\uFF01",
  "#botu2": "\u65F6\u673A\u5DF2\u5230\uFF0C\u5168\u519B\u51FA\u51FB\uFF01",
  "#re_lvmeng:die": "\u4F60\uFF0C\u7ED9\u6211\u7B49\u7740\uFF01",
  "#qixi_re_ganning1": "\u5F1F\u5144\u4EEC\uFF0C\u51C6\u5907\u52A8\u624B\uFF01",
  "#qixi_re_ganning2": "\u4F60\u7528\u4E0D\u4E86\u8FD9\u4E48\u591A\u4E86\uFF01",
  "#fenwei1": "\u54FC\uFF01\u6562\u6B3A\u6211\u4E1C\u5434\u65E0\u4EBA\u3002",
  "#fenwei2": "\u594B\u52C7\u5F53\u5148\uFF0C\u5A01\u540D\u8FDC\u626C\uFF01",
  "#re_ganning:die": "\u522B\u7BA1\u6211\uFF0C\u7EE7\u7EED\u4E0A\uFF01",
  "#reqianxun1": "\u6EE1\u62DB\u635F\uFF0C\u8C26\u53D7\u76CA\u3002",
  "#reqianxun2": "\u8C26\u8C26\u541B\u5B50\uFF0C\u6E29\u6DA6\u5982\u7389\u3002",
  "#relianying1": "\u751F\u751F\u4E0D\u606F\uFF0C\u6E90\u6E90\u4E0D\u7EDD\u3002",
  "#relianying2": "\u5931\u4E4B\u6DE1\u7136\uFF0C\u5F97\u4E4B\u5766\u7136\u3002",
  "#re_luxun:die": "\u6211\u7684\u672A\u7ADF\u4E4B\u4E1A\u2026\u2026",
  "#reguose1": "\u65C5\u9014\u52B3\u987F\uFF0C\u8BF7\u4E0B\u9A6C\u4F11\u6574\u5427~",
  "#reguose2": "\u8FD8\u6CA1\u5230\u4F11\u606F\u7684\u65F6\u5019\uFF01",
  "#liuli_re_daqiao1": "\u4F2F\u7B26\u4E0D\u5728\u8EAB\u8FB9\uFF0C\u6211\u8981\u81EA\u5DF1\u4FDD\u91CD\uFF01",
  "#liuli_re_daqiao2": "\u5E2E\u5E2E\u4EBA\u5BB6\u561B~",
  "#re_daqiao:die": "\u4F2F\u7B26\uFF0C\u518D\u4E5F\u6CA1\u4EBA\u80FD\u6B3A\u8D1F\u6211\u4E86\u2026\u2026",
  "#rekurou1": "\u6211\u8FD9\u628A\u8001\u9AA8\u5934\uFF0C\u4E0D\u7B97\u4EC0\u4E48\uFF01",
  "#rekurou2": "\u4E3A\u6210\u5927\u4E49\uFF0C\u6B7B\u4E0D\u8DB3\u60DC\uFF01",
  "#zhaxiang1": "\u94C1\u9501\u8FDE\u821F\u800C\u884C\uFF0C\u4E1C\u5434\u6C34\u5E08\u53EF\u7834\uFF01",
  "#zhaxiang2": "\u4E24\u519B\u9635\u524D\uFF0C\u4E0D\u65A9\u964D\u5C06\uFF01",
  "#re_huanggai:die": "\u76D6\uFF0C\u6709\u8D1F\u516C\u747E\u91CD\u6258\u2026\u2026",
  "#wushuang_re_lvbu1": "\u4E09\u4E2A\u9F50\u4E0A\uFF0C\u4E5F\u4E0D\u662F\u6211\u7684\u5BF9\u624B\uFF01",
  "#wushuang_re_lvbu2": "\u8FD8\u6709\u54EA\u4E2A\u6562\u6311\u6218\u6211\uFF01\uFF1F",
  "#liyu1": "\u4EBA\u4E0D\u4E3A\u5DF1\uFF0C\u5929\u8BDB\u5730\u706D\u3002",
  "#liyu2": "\u5927\u4E08\u592B\uFF0C\u76F8\u65F6\u800C\u52A8\u3002",
  "#re_lvbu:die": "\u6211\u7ADF\u7136\u8F93\u4E86\u2026\u2026\u4E0D\u53EF\u80FD\uFF01",
  "#jijiu_re_huatuo1": "\u5999\u624B\u4EC1\u5FC3\uFF0C\u836F\u5230\u75C5\u9664\u3002",
  "#jijiu_re_huatuo2": "\u6551\u6B7B\u6276\u4F24\uFF0C\u60AC\u58F6\u6D4E\u4E16\u3002",
  "#new_reqingnang1": "\u8212\u6D3B\u7B4B\u7EDC\uFF0C\u65B9\u89E3\u75C5\u75DB\u4E4B\u82E6\u3002",
  "#new_reqingnang2": "\u60AC\u4E1D\u8BCA\u8109\uFF0C\u987D\u75BE\u53EF\u533B\u3002",
  "#re_huatuo:die": "\u751F\u8001\u75C5\u6B7B\uFF0C\u547D\u4E0D\u53EF\u8FDD\u2026\u2026",
  "#rerende1": "\u65BD\u4EC1\u5E03\u6CFD\uFF0C\u4E43\u6211\u5927\u6C49\u7ACB\u56FD\u4E4B\u672C\uFF01",
  "#rerende2": "\u540C\u5FC3\u540C\u5FB7\uFF0C\u6551\u56F0\u6276\u5371\uFF01",
  "#jijiang1_re_liubei1": "\u54EA\u4F4D\u5C06\u519B\uFF0C\u66FF\u6211\u62FF\u4E0B\u6B64\u8D3C\uFF01",
  "#jijiang1_re_liubei2": "\u6B3A\u6211\u519B\u65E0\u4EBA\u4E4E\uFF1F\uFF01",
  "#re_liubei:die": "\u6C49\u5BA4\u672A\u5174\uFF0C\u7956\u5B97\u672A\u8000\uFF0C\u6715\u5B9E\u4E0D\u5FCD\u6B64\u65F6\u897F\u53BB\u2026\u2026",
  "#lijian_re_diaochan1": "\u8D62\u5BB6\uFF0C\u624D\u80FD\u5F97\u5230\u6211~",
  "#lijian_re_diaochan2": "\u8FD9\u573A\u6BD4\u8D5B\uFF0C\u5C06\u519B\u53EF\u8981\u8D62\u54E6~",
  "#rebiyue1": "\u68A6\u8776\u5E7B\u6708\uFF0C\u5982\u6CAB\u865A\u5984\u3002",
  "#rebiyue2": "\u6C34\u6620\u6708\u660E\uFF0C\u8299\u84C9\u7167\u5029\u5F71\u3002",
  "#re_diaochan:die": "\u6211\u7684\u4EFB\u52A1\uFF0C\u7EC8\u4E8E\u5B8C\u6210\u4E86\u2026\u2026",
  "#rejizhi1": "\u5F97\u4E0A\u901A\uFF0C\u667A\u96C6\u5FC3\u3002",
  "#rejizhi2": "\u96C6\u4E07\u5343\u624D\u667A\uFF0C\u81F4\u5DE7\u8DA3\u9C9C\u7528\u3002",
  "#re_huangyueying:die": "\u6211\u7684\u9762\u5BB9\uFF0C\u6709\u5413\u5230\u4F60\u5417\uFF1F",
  "#rezhiheng1": "\u5236\u8861\u4E92\u7275\uFF0C\u5927\u5C40\u53EF\u5B89\u3002",
  "#rezhiheng2": "\u4E0D\u6025\u4E0D\u8E81\uFF0C\u7A33\u8C0B\u5E94\u5BF9\u3002",
  "#rejiuyuan1": "\u4F60\u4EEC\u771F\u662F\u6715\u7684\u5F97\u529B\u5E72\u5C06\u3002",
  "#rejiuyuan2": "\u6709\u7231\u537F\u5728\uFF0C\u6715\u65E0\u70E6\u5FE7\u3002",
  "#re_sunquan:die": "\u9526\u7EE3\u6C5F\u4E1C\uFF0C\u5C82\u80FD\u5931\u4E8E\u6211\u624B\u2026\u2026",
  "#xiaoji_re_sunshangxiang1": "\u5251\u5229\u5F13\u6025\uFF0C\u4F60\u53EF\u6253\u4E0D\u8FC7\u6211\u7684\u3002",
  "#xiaoji_re_sunshangxiang2": "\u6211\u4F1A\u7684\u6B66\u5668\uFF0C\u53EF\u591A\u7740\u5462\u3002",
  "#rejieyin1": "\u5F97\u9047\u592B\u541B\uFF0C\u59BE\u8EAB\u798F\u5206\u3002",
  "#rejieyin2": "\u968F\u592B\u5AC1\u5A36\uFF0C\u5B9C\u5BA4\u5B9C\u5BB6\u3002",
  "#re_sunshangxiang:die": "\u54CE\u5440\uFF0C\u8FD9\u6B21\u5F13\u7BAD\u5C04\u6B6A\u4E86\u3002",
  "#reluoshen1": "\u5C4F\u7FF3\u6536\u98CE\uFF0C\u5DDD\u540E\u9759\u6CE2\u3002",
  "#reluoshen2": "\u51AF\u5937\u9E23\u9F13\uFF0C\u5973\u5A32\u6E05\u6B4C\u3002",
  "#reqingguo1": "\u80A9\u82E5\u524A\u6210\uFF0C\u8170\u5982\u7EA6\u7D20\u3002",
  "#reqingguo2": "\u5EF6\u9888\u79C0\u9879\uFF0C\u7693\u8D28\u5448\u9732\u3002",
  "#re_zhenji:die": "\u51FA\u4EA6\u590D\u4F55\u82E6\uFF0C\u5165\u4EA6\u590D\u4F55\u6101\u2026\u2026",
  "#guanxing_re_zhugeliang1": "\u5929\u661F\u4E4B\u53D8\uFF0C\u543E\u7AA5\u63A2\u4E00\u4E8C\u3002",
  "#guanxing_re_zhugeliang2": "\u661F\u9014\u83AB\u6D4B\uFF0C\u7EC6\u7EC6\u63A8\u6572\u3002",
  "#kongcheng1_re_zhugeliang1": "\u6DE1\u7136\u76F8\u5BF9\uFF0C\u8F6C\u5371\u4E3A\u5B89\u3002",
  "#kongcheng1_re_zhugeliang2": "\u7EDD\u5904\u9022\u751F\uFF0C\u6B64\u62DB\u614E\u7528\u3002",
  "#re_zhugeliang:die": "\u7A77\u5C3D\u6BD5\u751F\uFF0C\u6709\u61BE\u65E0\u6094\u2026\u2026",
  "#new_reyaowu1": "\u6709\u543E\u5728\u6B64\uFF0C\u89E3\u592A\u5E08\u70E6\u5FE7\u3002",
  "#new_reyaowu2": "\u8FD9\u4E9B\u6742\u5175\uFF0C\u6211\u6709\u4F55\u60E7\uFF01",
  "#shizhan1": "\u770B\u4F60\u80FD\u575A\u6301\u51E0\u4E2A\u56DE\u5408\uFF01",
  "#shizhan2": "\u5140\u90A3\u6C49\u5B50\uFF0C\u4E14\u62A5\u4E0A\u540D\u6765\uFF01",
  "#re_huaxiong:die": "\u6211\u6389\u4EE5\u8F7B\u5FC3\u4E86\u2026\u2026",
  "#xinleiji1": "\u75BE\u96F7\u8FC5\u7535\uFF0C\u4E0D\u53EF\u8D8B\u907F\uFF01",
  "#xinleiji2": "\u96F7\u9706\u4E4B\u8BDB\uFF0C\u706D\u519B\u6BC1\u57CE\uFF01",
  "#xinguidao1": "\u6C5D\u4E4B\u547D\u8FD0\uFF0C\u543E\u6765\u6539\u4E4B\uFF01",
  "#xinguidao2": "\u9B3C\u9053\u8FD0\u884C\uFF0C\u7531\u6211\u628A\u63A7\uFF01",
  "#xinhuangtian2_re_zhangjiao1": "\u5929\u4E66\u5E87\u4F51\uFF0C\u9EC4\u5DFE\u53EF\u5174\uFF01",
  "#xinhuangtian2_re_zhangjiao2": "\u9EC4\u5929\u6CD5\u529B\uFF0C\u4E07\u519B\u53EF\u706D\uFF01",
  "#re_zhangjiao:die": "\u5929\u4E66\u65E0\u6548\uFF0C\u4EBA\u5FC3\u96BE\u805A\u2026\u2026",
  "#reguhuo1": "\u8FD9\u724C\uFF0C\u731C\u5BF9\u4E86\u5417\uFF1F",
  "#reguhuo2": "\u771F\u771F\u5047\u5047\uFF0C\u865A\u5B9E\u96BE\u6D4B\u3002",
  "#xin_yuji:die": "\u7B26\u6C34\u5931\u6548\uFF0C\u6B64\u75C5\u96BE\u533B\u2026\u2026",
  "#rehuashen1": "\u5BB9\u8C8C\u53D1\u80A4\uFF0C\u4E0D\u8FC7\u6D6E\u5C18\u3002",
  "#rehuashen2": "\u76AE\u56CA\u4E07\u5343\uFF0C\u543E\u7686\u53EF\u5316\u3002",
  "#rexinsheng1": "\u67AF\u6728\u53D1\u8363\uFF0C\u673D\u6728\u9022\u6625\u3002",
  "#rexinsheng2": "\u98CE\u9761\u4E91\u6D8C\uFF0C\u4E07\u4E08\u5149\u8292\u3002",
  "#re_zuoci:die": "\u7EA2\u5C18\u770B\u7834\uFF0C\u9A7E\u9E64\u4ED9\u5347\u2026\u2026",
  "#shensu1_ol_xiahouyuan1": "\u5065\u6B65\u5982\u98DE\uFF0C\u7834\u654C\u4E0D\u5907\uFF01",
  "#shensu1_ol_xiahouyuan2": "\u5954\u9038\u7EDD\u5C18\uFF0C\u4E0D\u7559\u8E2A\u5F71\uFF01",
  "#shebian1": "\u968F\u673A\u5E94\u53D8\uFF0C\u4E34\u673A\u8BBE\u53D8\uFF01",
  "#shebian2": "\u8BBE\u53D8\u529B\u6218\uFF0C\u864F\u654C\u5343\u4E07\uFF01",
  "#ol_xiahouyuan:die": "\u6211\u7684\u901F\u5EA6\uFF0C\u8FD8\u662F\u4E0D\u591F\u2026\u2026",
  "#xinjushou1": "\u5175\u7CBE\u7CAE\u8DB3\uFF0C\u5B88\u571F\u4E00\u65B9\u3002",
  "#xinjushou2": "\u575A\u5B88\u6B64\u5730\uFF0C\u4E0D\u9000\u534A\u6B65\u3002",
  "#xinjiewei1": "\u5316\u5B88\u4E3A\u653B\uFF0C\u51FA\u5947\u5236\u80DC\uFF01",
  "#xinjiewei2": "\u575A\u58C1\u6E05\u91CE\uFF0C\u4EE5\u632B\u654C\u9510\uFF01",
  "#caoren:die": "\u957F\u6C5F\u4EE5\u5357\uFF0C\u518D\u65E0\u738B\u571F\u77E3\u2026\u2026",
  "#kuanggu_ol_weiyan1": "\u53CD\u9AA8\u72C2\u50B2\uFF0C\u5F70\u663E\u672C\u8272\uFF01",
  "#kuanggu_ol_weiyan2": "\u53EA\u6709\u6218\u573A\uFF0C\u80FD\u8BA9\u6211\u611F\u5230\u5174\u594B\uFF01",
  "#reqimou1": "\u52C7\u6218\u4E0D\u5982\u5947\u8C0B\u3002",
  "#reqimou2": "\u4E3A\u4E86\u80DC\u5229\uFF0C\u53EF\u4EE5\u51FA\u5176\u4E0D\u610F\uFF01",
  "#ol_weiyan:die": "\u8FD9\u6B21\u5931\u8D25\uFF0C\u610F\u6599\u4E4B\u4E2D\u2026\u2026",
  "#tianxiang_ol_xiaoqiao1": "\u4F60\u5C82\u4F1A\u61C2\u6211\u7684\u7F8E\u4E3D\uFF1F",
  "#tianxiang_ol_xiaoqiao2": "\u78A7\u7389\u95FA\u79C0\uFF0C\u53EA\u53EF\u8FDC\u89C2\u3002",
  "#rehongyan1": "\u7EA2\u989C\u5A07\u82B1\u597D\uFF0C\u6298\u82B1\u95E8\u524D\u76FC\u3002",
  "#rehongyan2": "\u6211\u7684\u5BB9\u8C8C\uFF0C\u8BA9\u4F60\u5FC3\u52A8\u4E86\u5417\uFF1F",
  "#piaoling1": "\u6E05\u98CE\u62C2\u679D\uFF0C\u843D\u82B1\u98D8\u96F6\u3002",
  "#piaoling2": "\u82B1\u81EA\u98D8\u96F6\u6C34\u81EA\u6D41\u3002",
  "#ol_xiaoqiao:die": "\u540C\u5FC3\u800C\u79BB\u5C45\uFF0C\u5FE7\u4F24\u4EE5\u7EC8\u8001\u2026\u2026",
  "#zhoutai:die": "\u654C\u4F17\u6211\u5BE1\uFF0C\u65E0\u529B\u56DE\u5929\u2026\u2026",
  "#rejianchu1": "\u4F60\u8FD9\u8EAB\u8EAF\uFF0C\u600E\u4E48\u80FD\u5FEB\u8FC7\u6211\uFF1F",
  "#rejianchu2": "\u8FD9\u4E9B\u600E\u4E48\u80FD\u6321\u4F4F\u6211\u7684\u5A01\u529B\uFF01",
  "#ol_pangde:die": "\u4EBA\u4EA1\u9A6C\u5012\uFF0C\u547D\u4E4B\u6240\u5F52\u2026\u2026",
  "#olduanliang1": "\u5175\u884C\u65E0\u5E38\uFF0C\u8BA1\u884C\u65AD\u7CAE\u3002",
  "#olduanliang2": "\u711A\u5176\u7CAE\u8425\uFF0C\u65AD\u5176\u7CAE\u9053\u3002",
  "#oljiezi1": "\u526A\u5F84\u622A\u8F8E\uFF0C\u9988\u6CFD\u540C\u888D\u3002",
  "#oljiezi2": "\u622A\u654C\u7CAE\u8349\uFF0C\u4EE5\u8D44\u888D\u6CFD\u3002",
  "#ol_xuhuang:die": "\u4E9A\u592B\u6613\u8001\uFF0C\u674E\u5E7F\u96BE\u5C01\u2026\u2026",
  "#bazhen_ol_sp_zhugeliang1": "\u516B\u9635\u8FDE\u5FC3\uFF0C\u65E5\u6708\u540C\u8F89\u3002",
  "#bazhen_ol_sp_zhugeliang2": "\u6B64\u9635\u53D8\u5316\uFF0C\u5C82\u662F\u6C5D\u7B49\u53EF\u89E3\uFF1F",
  "#rehuoji_ol_sp_zhugeliang1": "\u4E1C\u98CE\uFF0C\u8BA9\u8FD9\u706B\u70E7\u5F97\u518D\u731B\u70C8\u4E9B\u5427\uFF01",
  "#rehuoji_ol_sp_zhugeliang2": "\u8D64\u58C1\u501F\u4E1C\u98CE\uFF0C\u71C3\u706B\u706D\u9B4F\u519B\u3002",
  "#rekanpo_ol_sp_zhugeliang1": "\u8FD8\u6709\u4EC0\u4E48\u662F\u6211\u770B\u4E0D\u7834\u7684\uFF1F",
  "#rekanpo_ol_sp_zhugeliang2": "\u6B64\u8BA1\u5965\u5999\uFF0C\u6211\u5DF2\u770B\u7834\u3002",
  "#cangzhuo1": "\u85CF\u5DE7\u4E8E\u62D9\uFF0C\u7528\u6666\u800C\u660E\u3002",
  "#cangzhuo2": "\u5BD3\u6E05\u4E8E\u6D4A\uFF0C\u4EE5\u5C48\u4E3A\u4F38\u3002",
  "#ol_sp_zhugeliang:die": "\u661F\u9014\u534A\u5E9F\uFF0C\u5919\u613F\u672A\u5B8C\u2026\u2026",
  "#olshuangxiong1": "\u543E\u6267\u77DB\uFF0C\u541B\u6267\u69CA\uFF0C\u6B64\u5929\u4E0B\u53EF\u6709\u6321\u6211\u8005\uFF1F",
  "#olshuangxiong2": "\u5144\u5F1F\u534F\u529B\uFF0C\u5B9A\u53EF\u4E8E\u4E71\u4E16\u7EB5\u6A2A\uFF01",
  "#ol_yanwen:die": "\u53CC\u96C4\u7686\u9668\uFF0C\u5F92\u9686\u6B66\u5723\u4E4B\u540D\u2026\u2026",
  "#olluanji1": "\u6211\u7684\u7BAD\u652F\uFF0C\u51C6\u5907\u9887\u591A\uFF01",
  "#olluanji2": "\u8C01\u90FD\u6321\u4E0D\u4F4F\uFF0C\u6211\u7684\u7BAD\u9635\uFF01",
  "#olxueyi1": "\u9AD8\u8D35\u540D\u95E8\uFF0C\u65CF\u88D4\u76DB\u540D\u3002",
  "#olxueyi2": "\u8D35\u88D4\u4E4B\u8109\uFF0C\u540E\u8D77\u4E4B\u79C0\uFF01",
  "#ol_yuanshao:die": "\u5B5F\u5FB7\u6B64\u8BA1\uFF0C\u9632\u4E0D\u80DC\u9632\u2026\u2026",
  "#huoshou1_re_menghuo1": "\u5578\u636E\u54C0\u7262\uFF0C\u95FB\u7978\u800C\u559C\uFF01",
  "#huoshou1_re_menghuo2": "\u5750\u636E\u4E09\u5C71\uFF0C\u86EE\u9738\u56DB\u91CE\uFF01",
  "#rezaiqi1": "\u632B\u800C\u5F25\u575A\uFF0C\u6218\u800C\u5F25\u52C7\uFF01",
  "#rezaiqi2": "\u86EE\u4EBA\u9AA8\u786C\uFF0C\u5176\u52BF\u590D\u6765\uFF01",
  "#re_menghuo:die": "\u52FF\u518D\u653E\u6211\uFF0C\u4F46\u6C42\u901F\u6B7B\uFF01",
  "#oljiuchi1": "\u597D\u9152\uFF0C\u75DB\u5FEB\uFF01",
  "#oljiuchi2": "\u67D0\uFF0C\u5343\u676F\u4E0D\u9189\uFF01",
  "#roulin_ol_dongzhuo1": "\u9187\u9152\u7F8E\u4EBA\uFF0C\u5E78\u751A\u4E50\u751A\uFF01",
  "#roulin_ol_dongzhuo2": "\u8FD9\u4E9B\u7F8E\u4EBA\uFF0C\u90FD\u53EF\u8FDB\u8D21\u3002",
  "#benghuai_ol_dongzhuo1": "\u4F55\u4EBA\u4F24\u6211\uFF1F",
  "#benghuai_ol_dongzhuo2": "\u9152\u8272\u4F24\u8EAB\u5450\u2026\u2026",
  "#olbaonue1": "\u5929\u4E0B\u7FA4\u96C4\uFF0C\u552F\u6211\u72EC\u5C0A\uFF01",
  "#olbaonue2": "\u543E\u4E43\u4EBA\u5C60\uFF0C\u5F53\u4EE5\u5175\u4E3A\u8D21\u3002",
  "#ol_dongzhuo:die": "\u5730\u5E9C\u2026\u2026\u53EF\u6709\u7F8E\u4EBA\u4E4E\uFF1F",
  "#wulie1": "\u5B59\u6B66\u4E4B\u540E\uFF0C\u82F1\u70C8\u52C7\u6218\u3002",
  "#wulie2": "\u5174\u4E49\u4E4B\u4E2D\uFF0C\u5FE0\u70C8\u4E4B\u540D\u3002",
  "#ol_sunjian:die": "\u8881\u672F\u4E4B\u8F88\uFF0C\u4E0D\u53EF\u5171\u8C0B\uFF01",
  "#rexingshang1": "\u7FA4\u71D5\u8F9E\u5F52\u9E44\u5357\u7FD4\uFF0C\u5FF5\u541B\u5BA2\u6E38\u601D\u65AD\u80A0\u3002",
  "#rexingshang2": "\u971C\u9732\u7EB7\u516E\u6587\u4E0B\uFF0C\u6728\u53F6\u843D\u516E\u51C4\u51C4\u3002",
  "#refangzhu1": "\u56FD\u6CD5\u4E0D\u53EF\u5E9F\u8033\uFF0C\u6C5D\u5148\u9000\u53BB\u3002",
  "#refangzhu2": "\u5C06\u519B\u5F81\u6218\u8F9B\u82E6\uFF0C\u5B64\u5F53\u8D60\u4EE5\u826F\u5B85\u3002",
  "#songwei2_re_caopi1": "\u85E9\u5C4F\u5927\u5B97\uFF0C\u5FA1\u4FAE\u538C\u96BE\uFF01",
  "#songwei2_re_caopi2": "\u6715\uFF0C\u627F\u7B26\u8FD0\uFF0C\u7EC8\u53D7\u9769\u547D\uFF01",
  "#re_caopi:die": "\u5EFA\u5E73\u6240\u8A00\u516B\u5341\uFF0C\u8C13\u663C\u591C\u4E5F\uFF0C\u543E\u5176\u51B3\u77E3\u2026\u2026",
  "#tiaoxin_ol_jiangwei1": "\u4F1A\u95FB\u7528\u5E08\uFF0C\u89C2\u8845\u800C\u52A8\u3002",
  "#tiaoxin_ol_jiangwei2": "\u5B9C\u4E58\u5176\u8845\u4F1A\uFF0C\u4EE5\u6311\u654C\u5C06\u3002",
  "#olzhiji1": "\u4E1E\u76F8\u9057\u5FD7\uFF0C\u4E0D\u6B7B\u4E0D\u4F11\uFF01",
  "#olzhiji2": "\u5927\u4E1A\u672A\u6210\uFF0C\u77E2\u5FD7\u4E0D\u6E1D\uFF01",
  "#ol_jiangwei:die": "\u661F\u6563\u6D41\u79BB\u2026\u2026",
  "#beige_ol_caiwenji1": "\u7B9C\u7BCC\u9E23\u4E5D\u9704\uFF0C\u95FB\u8005\u5FC3\u4FF1\u4F24\u3002",
  "#beige_ol_caiwenji2": " \u7434\u5F39\u5341\u516B\u62CD\uFF0C\u542C\u6B64\u53CC\u6CEA\u6D41\u3002",
  "#duanchang_ol_caiwenji1": "\u7EA2\u989C\u7559\u585E\u5916\uFF0C\u6101\u601D\u6B32\u65AD\u80A0\u3002",
  "#duanchang_ol_caiwenji2": "\u83AB\u541F\u82E6\u8F9B\u66F2\uFF0C\u6B64\u751F\u8C01\u5FCD\u95FB\u3002",
  "#ol_caiwenji:die": "\u98D8\u98D8\u5916\u57DF\u91CC\uFF0C\u4F55\u65E5\u80FD\u5F52\u4E61\uFF1F",
  "#xiangle_ol_liushan1": "\u563F\u563F\u563F\uFF0C\u8FD8\u662F\u73A9\u800D\u5FEB\u4E50\u3002",
  "#xiangle_ol_liushan2": "\u7F8E\u597D\u7684\u65E5\u5B50\uFF0C\u5E94\u8BE5\u597D\u597D\u4EAB\u53D7\u3002",
  "#olfangquan1": "\u8700\u6C49\u6709\u76F8\u7236\u5728\uFF0C\u6211\u53EF\u5B89\u5FC3\u3002",
  "#olfangquan2": "\u8FD9\u4E9B\u4E8B\u60C5\uFF0C\u4F60\u4EEC\u5B89\u6392\u5C31\u597D\u3002",
  "#olruoyu1": "\u82E5\u611A\u6545\u6CF0\uFF0C\u5DE7\u9A97\u4F17\u4EBA\u3002",
  "#olruoyu2": "\u611A\u6627\u8005\uFF0C\u975E\u771F\u50BB\u4E5F\u3002",
  "#ol_liushan:die": "\u5C06\u519B\u82F1\u52C7\uFF0C\u6211\u2026\u2026\u6211\u6295\u964D\u2026\u2026",
  "#jiang_re_sunce1": "\u6536\u5408\u6D41\u6563\uFF0C\u4E1C\u636E\u5434\u4F1A\u3002",
  "#jiang_re_sunce2": "\u7B56\u867D\u6697\u7A1A\uFF0C\u7A83\u6709\u5FAE\u5FD7\u3002",
  "#olhunzi1": "\u6C5F\u4E1C\u65B0\u79C0\uFF0C\u7531\u6B64\u5D1B\u8D77\uFF01",
  "#olhunzi2": "\u770B\u6C5D\u7B49\u5927\u5C55\u82F1\u6C14\uFF01",
  "#olzhiba1": "\u8BA9\u5C06\u519B\u5728\u6B64\u606D\u5019\u591A\u65F6\u4E86\u3002",
  "#olzhiba2": "\u6709\u8BF8\u4F4D\u5C06\u519B\u5728\uFF0C\u6B64\u6218\u5C82\u4F1A\u4E0D\u80DC\uFF1F",
  "#re_sunce:die": "\u6C5D\u7B49\uFF0C\u600E\u80FD\u53D7\u4E8E\u5409\u86CA\u60D1\uFF1F",
  "#jyzongshi_re_jianyong1": "\u80FD\u65AD\u5927\u4E8B\u8005\uFF0C\u4E0D\u62D8\u5C0F\u8282\u3002",
  "#jyzongshi_re_jianyong2": "\u95F2\u6687\u81EA\u5F97\uFF0C\u5A01\u4EEA\u4E0D\u8083\u3002",
  "#re_jianyong:die": "\u6B64\u666F\u7ADF\u65E0\u8A00\u4EE5\u5BF9\u2026\u2026",
  "#rexianzhen1": "\u9677\u9635\u4E4B\u5FD7\uFF0C\u6709\u6B7B\u65E0\u751F\uFF01",
  "#rexianzhen2": "\u653B\u5219\u7834\u57CE\uFF0C\u6218\u5219\u514B\u654C\u3002",
  "#rejinjiu1": "\u803D\u6B64\u9EC4\u6C64\uFF0C\u5C82\u4E0D\u8BEF\u4E8B\uFF1F",
  "#rejinjiu2": "\u9677\u9635\u8425\u4E2D\uFF0C\u4E0D\u53EF\u996E\u9152\u3002",
  "#regongji1": "\u5C04\u77F3\u996E\u7FBD\uFF0C\u5F26\u65E0\u865A\u53D1\uFF01",
  "#regongji2": "\u9A6D\u9A6C\u524D\u884C\uFF0C\u5F13\u6025\u5F26\u53D1\uFF01",
  "#repolu1": "\u65A9\u654C\u590D\u57CE\uFF0C\u626C\u6211\u6C5F\u4E1C\u519B\u5A01\uFF01",
  "#jianyan1": "\u5F00\u8A00\u7EB3\u8C0F\uFF0C\u793E\u7A37\u4E4B\u798F\u3002",
  "#jianyan2": "\u5982\u6B64\u5982\u6B64\uFF0C\u654C\u519B\u81EA\u7834\uFF01",
  "#wusheng_re_guanzhang1": "\u9752\u9F99\u9A70\u9A8B\uFF0C\u604D\u82E5\u6C49\u5BFF\u518D\u4E16\u3002",
  "#wusheng_re_guanzhang2": "\u5043\u6708\u5E7D\u5149\uFF0C\u6070\u5982\u6B66\u5723\u51B2\u9635\u3002",
  "#paoxiao_re_guanzhang1": "\u6853\u4FAF\u4E4B\u5B50\uFF0C\u5F53\u6548\u7236\u4E4B\u52C7\u70C8\uFF01",
  "#paoxiao_re_guanzhang2": "\u86C7\u77DB\u5728\u624B\uFF0C\u8C01\u6562\u4E0E\u6211\u4E00\u6218\uFF01",
  "#rejianyan1": "\u6B64\u4EBA\u4E4B\u624D\uFF0C\u80DC\u543E\u5341\u500D\u3002",
  "#rejianyan2": "\u5148\u751F\u5927\u624D\uFF0C\u8BF7\u53D7\u6B64\u793C\u3002",
  "#xinpaiyi1": "\u8700\u5DDD\u4E09\u5343\u91CC\uFF0C\u7686\u7531\u6211\u4E00\u8A00\u51B3\u4E4B\uFF01",
  "#xinpaiyi2": "\u987A\u6211\u8005\uFF0C\u5C01\u4FAF\u62DC\u5C06\uFF1B\u9006\u6211\u8005\uFF0C\u65A7\u94BA\u52A0\u8EAB\uFF01",
  "#jixi_ol_dengai1": "\u826F\u7530\u4E3A\u6D4E\uFF0C\u795E\u5175\u5929\u964D\uFF01",
  "#jixi_ol_dengai2": "\u660E\u81F3\u5251\u9601\uFF0C\u6697\u88AD\u8700\u90FD\uFF01",
  "#bazhen_ol_pangtong1": "\u516B\u5366\u56DB\u8C61\uFF0C\u9634\u9633\u8FD0\u8F6C\u3002",
  "#bazhen_ol_pangtong2": "\u79BB\u706B\u826E\u5C71\uFF0C\u7686\u968F\u6211\u7528\u3002",
  "#rehuoji_ol_pangtong1": "\u706B\u70E7\u8D64\u58C1\uFF0C\u66F9\u8D3C\u5FC5\u8D25\u3002",
  "#rehuoji_ol_pangtong2": "\u706B\u8BA1\u8BF1\u654C\uFF0C\u6C5F\u6C34\u52A9\u52BF\u3002",
  "#rekanpo_ol_pangtong1": "\u8FD9\u4E9B\u5C0F\u4F0E\u4FE9\uFF0C\u9003\u4E0D\u51FA\u6211\u7684\u773C\u775B\uFF01",
  "#rekanpo_ol_pangtong2": "\u5367\u9F99\u4E4B\u624D\uFF0C\u543E\u4E5F\u7565\u61C2\u3002",
  "#gongxin_re_lvmeng1": "\u54FC\uFF0C\u65E9\u77E5\u5982\u6B64\u3002",
  "#gongxin_re_lvmeng2": "\u6D1E\u82E5\u89C2\u706B\uFF0C\u8FD0\u7B79\u5E37\u5E44\u3002",
  "#rechanyuan1": "\u6B64\u5492\u751A\u91CD\uFF0C\u6028\u5FF5\u7F20\u8EAB\u3002",
  "#rechanyuan2": "\u4E0D\u4FE1\u543E\u6CD5\uFF0C\u65E0\u798F\u4E4B\u7F18\u3002",
  "#guanxing_ol_jiangwei1": "\u661F\u8C61\u76F8\u5F26\uFF0C\u6B64\u4E43\u5409\u5146\uFF01",
  "#guanxing_ol_jiangwei2": "\u661F\u4E4B\u5206\u91CE\uFF0C\u5404\u6709\u6240\u5C5E\u3002",
  "#jijiang1_ol_liushan1": "\u7231\u537F\u7231\u537F\uFF0C\u5FEB\u6765\u62A4\u9A7E\uFF01",
  "#jijiang1_ol_liushan2": "\u5C06\u519B\u5FEB\u66FF\u6211\uFF0C\u62E6\u4E0B\u6B64\u8D3C\uFF01",
  "#sishu1": "\u8700\u4E50\u4E61\u571F\uFF0C\u600E\u4E0D\u601D\u5FF5\uFF1F",
  "#sishu2": "\u601D\u4E61\u5FC3\u5207\uFF0C\u5F98\u5F8A\u60F6\u60F6\u3002",
  "#reyingzi_re_sunce1": "\u5F97\u516C\u747E\u8F85\u52A9\uFF0C\u7B56\u5FC5\u5F53\u4E00\u6218\uFF01",
  "#reyingzi_re_sunce2": "\u516C\u747E\u5728\u6B64\uFF0C\u6B64\u6218\u65E0\u5FE7\uFF01",
  "#yinghun_re_sunce1": "\u4E1C\u5434\u7E41\u76DB\uFF0C\u671B\u7236\u4EB2\u53EF\u77E5\u3002",
  "#yinghun_re_sunce2": "\u7236\u4EB2\uFF0C\u543E\u5B9A\u4E0D\u8D1F\u4F60\u671F\u671B\uFF01"
};
const characterSort = {
  refresh_standard: ["re_caocao", "re_simayi", "re_guojia", "re_zhangliao", "re_xuzhu", "re_xiahoudun", "re_zhangfei", "re_zhaoyun", "re_guanyu", "re_machao", "re_zhouyu", "re_lvmeng", "re_ganning", "re_luxun", "re_daqiao", "re_huanggai", "re_lvbu", "re_huatuo", "re_liubei", "re_diaochan", "re_huangyueying", "re_sunquan", "re_sunshangxiang", "re_zhenji", "re_zhugeliang", "re_huaxiong", "re_gongsunzan", "re_lidian", "re_xushu"],
  refresh_feng: ["caoren", "ol_xiahouyuan", "ol_weiyan", "ol_xiaoqiao", "zhoutai", "re_zhangjiao", "xin_yuji", "ol_huangzhong"],
  refresh_huo: ["ol_sp_zhugeliang", "ol_xunyu", "ol_dianwei", "ol_yanwen", "ol_pangtong", "ol_yuanshao", "ol_pangde", "re_taishici"],
  refresh_lin: ["re_menghuo", "ol_sunjian", "re_caopi", "ol_xuhuang", "ol_dongzhuo", "ol_zhurong", "re_jiaxu", "ol_lusu"],
  refresh_shan: ["ol_jiangwei", "ol_caiwenji", "ol_liushan", "ol_zhangzhang", "re_zuoci", "re_sunce", "ol_dengai", "re_zhanghe"],
  refresh_yijiang1: ["xin_wuguotai", "xin_gaoshun", "dc_caozhi", "yujin_yujin", "re_masu", "xin_xusheng", "re_fazheng", "xin_lingtong", "re_zhangchunhua", "dc_xushu", "re_chengong"],
  refresh_yijiang2: ["re_madai", "re_wangyi", "xin_handang", "xin_zhonghui", "re_liaohua", "re_chengpu", "re_caozhang", "dc_bulianshi", "xin_liubiao", "re_xunyou", "re_guanzhang"],
  refresh_yijiang3: ["re_jianyong", "re_guohuai", "re_zhuran", "re_panzhangmazhong", "xin_yufan", "dc_liru", "re_manchong", "re_fuhuanghou", "re_guanping", "re_liufeng", "re_caochong"],
  refresh_yijiang4: ["re_sunluban", "re_wuyi", "re_hanhaoshihuan", "re_caozhen", "re_zhoucang", "dc_chenqun", "re_caifuren", "re_guyong", "re_jushou", "re_zhuhuan", "re_zhangsong"],
  refresh_yijiang5: ["re_zhangyi", "re_quancong", "re_caoxiu", "re_sunxiu", "re_gongsunyuan", "re_guotufengji", "re_xiahoushi", "re_liuchen", "re_zhuzhi", "re_caorui", "re_zhongyao"],
  refresh_yijiang6: ["re_guohuanghou", "re_sundeng"],
  refresh_xinghuo: ["xin_zhangliang", "re_zhugedan", "re_simalang", "re_duji", "dc_gongsunzan", "re_sp_taishici", "re_caiyong", "re_mazhong", "re_wenpin", "re_jsp_huangyueying"]
};
const characterSortTranslate = {
  refresh_standard: "\u754C\u9650\u7A81\u7834\xB7\u6807",
  refresh_feng: "\u754C\u9650\u7A81\u7834\xB7\u98CE",
  refresh_huo: "\u754C\u9650\u7A81\u7834\xB7\u706B",
  refresh_lin: "\u754C\u9650\u7A81\u7834\xB7\u6797",
  refresh_shan: "\u754C\u9650\u7A81\u7834\xB7\u5C71",
  refresh_yijiang1: "\u754C\u9650\u7A81\u7834\xB7\u5C061",
  refresh_yijiang2: "\u754C\u9650\u7A81\u7834\xB7\u5C062",
  refresh_yijiang3: "\u754C\u9650\u7A81\u7834\xB7\u5C063",
  refresh_yijiang4: "\u754C\u9650\u7A81\u7834\xB7\u5C064",
  refresh_yijiang5: "\u754C\u9650\u7A81\u7834\xB7\u5C065",
  refresh_yijiang6: "\u754C\u9650\u7A81\u7834\xB7\u539F6",
  refresh_xinghuo: "\u754C\u9650\u7A81\u7834\xB7\u661F\u706B"
};
game.import("character", function() {
  return {
    name: "refresh",
    connect: true,
    character: { ...characters },
    characterSort: {
      refresh: characterSort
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
