const characters = {
  chengjichengcui: {
    sex: "male",
    group: "wei",
    hp: 6,
    skills: ["oltousui", "olchuming"],
    names: "\u6210|\u6D4E-\u6210|\u5005",
    groupBorder: "jin"
  },
  wangxiang: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["bingxin"]
  },
  jin_jiachong: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["xiongshu", "jianhui"]
  },
  xuangongzhu: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["gaoling", "qimei", "ybzhuiji"],
    hasHiddenSkill: true,
    names: "\u53F8\u9A6C|null"
  },
  xinchang: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["canmou", "congjian"]
  },
  yangzhi: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["xinwanyi", "maihuo"],
    clans: ["\u5F18\u519C\u6768\u6C0F"]
  },
  yangyan: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["xinxuanbei", "xianwan"],
    clans: ["\u5F18\u519C\u6768\u6C0F"]
  },
  ol_huaxin: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["caozhao", "olxibing"]
  },
  zhongyan: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["bolan", "yifa"],
    clans: ["\u988D\u5DDD\u949F\u6C0F"]
  },
  weiguan: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["zhongyun", "shenpin"]
  },
  cheliji: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["chexuan", "qiangshou"],
    names: "null|null"
  },
  simazhou: {
    sex: "male",
    group: "jin",
    hp: 4,
    skills: ["recaiwang", "naxiang"],
    names: "\u53F8\u9A6C|\u4F37"
  },
  ol_lisu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["qiaoyan", "xianzhu"]
  },
  jin_yanghuiyu: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["huirong", "ciwei", "caiyuan"],
    hasHiddenSkill: true
  },
  shibao: {
    sex: "male",
    group: "jin",
    hp: 4,
    skills: ["zhuosheng"]
  },
  jin_zhangchunhua: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["huishi", "qingleng", "xuanmu"],
    hasHiddenSkill: true
  },
  jin_simayi: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["buchen", "smyyingshi", "xiongzhi", "xinquanbian"],
    hasHiddenSkill: true,
    names: "\u53F8\u9A6C|\u61FF"
  },
  jin_wangyuanji: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["shiren", "yanxi"],
    hasHiddenSkill: true
  },
  jin_simazhao: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["tuishi", "xinchoufa", "zhaoran", "chengwu"],
    isZhugong: true,
    hasHiddenSkill: true,
    names: "\u53F8\u9A6C|\u662D"
  },
  jin_xiahouhui: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["baoqie", "jyishi", "shiduo"],
    hasHiddenSkill: true,
    names: "\u590F\u4FAF|\u5FBD"
  },
  jin_simashi: {
    sex: "male",
    group: "jin",
    hp: 3,
    maxHp: 4,
    skills: ["taoyin", "yimie", "ruilve", "tairan"],
    hasHiddenSkill: true,
    isZhugong: true,
    names: "\u53F8\u9A6C|\u5E08"
  },
  zhanghuyuechen: {
    sex: "male",
    group: "jin",
    hp: 4,
    skills: ["xijue"],
    names: "\u5F20|\u864E-\u4E50|\u7D9D"
  },
  duyu: {
    sex: "male",
    group: "jin",
    hp: 4,
    skills: ["sanchen", "zhaotao"]
  }
};
var character_default = characters;
export {
  character_default as default
};
