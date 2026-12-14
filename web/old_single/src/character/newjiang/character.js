const characters = {
  yj_wanglang: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["fuyu", "zhanshi"]
  },
  yj_x_xunxu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["diyin", "boqia"]
  },
  yj_fazheng: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["youtan", "ciren", "zhancai"]
  },
  yj_hanbing: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["bingling"],
    names: "null|null"
  },
  yj_tengjia: {
    sex: "male",
    group: "qun",
    hp: 1,
    maxHp: 4,
    skills: ["tenggu", "dunyong"],
    names: "null|null"
  },
  yj_puyuan: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["biancai", "cuiren", "shenfeng"]
  },
  v_sunce: {
    sex: "male",
    group: "wu",
    hp: 5,
    skills: ["dczhifeng", "dcweijing"]
  },
  yao_yuanshu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcwangyao", "dczengua", "dckanghui"]
  },
  yj_zhanghuan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcyiju", "dcshuguo"]
  },
  yj_zhangyan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcqiaolve", "dchanjie"]
  },
  wufu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dczhonge", "dcjuekai"]
  },
  yj_sb_guojia: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["xianmou", "lunshi"]
  },
  xunyuxunyou: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["zhinang", "gouzhu"],
    names: "\u8340|\u5F67-\u8340|\u6538",
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  xiahoumao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["tongwei", "cuguo"],
    names: "\u590F\u4FAF|\u6959"
  },
  chenshi: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["qingbei"]
  },
  sunli: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["kangli"]
  },
  feiyao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["zhenfeng"]
  },
  wuanguo: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["diezhang", "duanwan"]
  },
  hanlong: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["duwang", "cibei"]
  },
  yj_qiaozhou: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["shiming", "jiangxi"]
  },
  yj_sufei: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["shuojian"]
  },
  liwan: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["liandui", "biejun"]
  },
  zhugeshang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["sangu", "yizu"],
    names: "\u8BF8\u845B|\u5C1A",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  kebineng: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["kousheng"],
    names: "\u79D1\u6BD4|\u7F50\u5934"
  },
  lukai: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["lkbushi", "lkzhongzhuang"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  linghuyu: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["xvzhi"],
    names: "\u4EE4\u72D0|\u611A"
  },
  yj_simafu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["beiyu", "duchi"],
    names: "\u53F8\u9A6C|\u5B5A",
    groupBorder: "jin"
  },
  yj_xuangongzhu: {
    sex: "female",
    group: "wei",
    hp: 4,
    skills: ["yjqimei", "yjzhuiji"],
    names: "\u53F8\u9A6C|null",
    groupBorder: "jin"
  },
  xukun: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["fazhu"]
  },
  yj_zhangliao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["weifeng"]
  },
  yj_zhanghe: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xinzhilve"]
  },
  yj_xuhuang: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xinxhzhiyan"]
  },
  yj_ganning: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["gnjinfan", "gnsheque"]
  },
  yj_huangzhong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["spshidi", "spyishi", "spqishe"]
  },
  yj_weiyan: {
    sex: "male",
    group: "qun",
    hp: 4,
    maxHp: 4,
    hujia: 1,
    skills: ["mbguli", "mbaosi"]
  },
  yj_zhoubuyi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["mbhuiyao", "mbquesong"]
  },
  mp_wangrong: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["mpjianlin", "mpsixiao"]
  },
  mp_liuling: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["mpjiusong", "mpmaotao", "mpbishi"],
    doubleGroup: ["wei", "qun", "jin"]
  },
  mp_xiangxiu: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["mpmiaoxi", "mpsijiu"],
    doubleGroup: ["wei", "jin"]
  },
  yj_majun: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["gongqiao", "jingyi"],
    names: "\u9A6C|\u94A7"
  },
  new_yj_dongzhuo: {
    sex: "male",
    group: "qun",
    hp: 3,
    maxHp: 5,
    skills: ["xiongjin", "zhenbian", "baoxi"]
  },
  fj_peixiu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["fjzhitu", "dcfujue"],
    names: "\u88F4|\u79C0"
  }
};
var character_default = characters;
export {
  character_default as default
};
