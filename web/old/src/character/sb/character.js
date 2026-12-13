const characters = {
  sb_chentai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbdengxian", "sbzhejian"],
    clans: ["\u988D\u5DDD\u9648\u6C0F"]
  },
  sb_zhuran: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["sbzhenwei", "sbheyuan"]
  },
  sb_lvbu: {
    sex: "male",
    group: "qun",
    hp: 5,
    skills: ["sbwushuang", "sbliyu"]
  },
  sb_xiahouyuan: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbshensu", "sbzhengzi"],
    names: "\u590F\u4FAF|\u6E0A"
  },
  sb_guohuai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbjingce"]
  },
  sb_zhangliao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbtuxi", "sbdengfeng"]
  },
  sb_guojia: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["sbtiandu", "sbyiji"]
  },
  sb_zhugejin: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["sbhuanshi", "sbhongyuan", "sbmingzhe"],
    names: "\u8BF8\u845B|\u747E",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  sb_jiaxu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["sbwansha", "sbluanwu", "sbweimu"]
  },
  sb_handang: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["sbgongqi", "sbjiefan"]
  },
  sb_gongsunzan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["sbyicong", "sbqiaomeng"],
    names: "\u516C\u5B59|\u74D2"
  },
  sb_gaoshun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["sbxianzhen", "sbjinjiu"]
  },
  sb_xiahoudun: {
    sex: "male",
    group: "wei",
    hp: 4,
    maxHp: 4,
    skills: ["sbganglie", "sbqingjian"],
    names: "\u590F\u4FAF|\u60C7"
  },
  sb_xunyu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["sbquhu", "sbjieming"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  sb_caopi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["sbxingshang", "sbfangzhu", "sbsongwei"],
    isZhugong: true
  },
  sb_guanyu: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["sbwusheng", "sbyijue"]
  },
  sb_huangyueying: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["sbjizhi", "sbqicai"]
  },
  sb_sp_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["sbhuoji", "sbkanpo"],
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  sb_zhanghe: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbqiaobian", "sbliaoshi"]
  },
  sb_yujin: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbxiayuan", "sbjieyue"]
  },
  sb_huaxiong: {
    sex: "male",
    group: "qun",
    hp: 3,
    maxHp: 4,
    hujia: 1,
    skills: ["new_reyaowu", "sbyangwei"]
  },
  liucheng: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["splveying", "spyingwu"]
  },
  sp_yangwan: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["spmingxuan", "new_spxianchou"]
  },
  sb_huangzhong: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["sbliegong"]
  },
  sb_lvmeng: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["sbkeji", "sbdujiang"]
  },
  sb_sunshangxiang: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: ["sbjieyin", "sbliangzhu", "sbxiaoji"],
    doubleGroup: ["shu", "wu"]
  },
  sb_sunquan: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["sbzhiheng", "sbtongye", "sbjiuyuan"],
    isZhugong: true
  },
  sb_huanggai: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["sbkurou", "sbzhaxiang"]
  },
  sb_zhouyu: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["sbyingzi", "sbfanjian"]
  },
  sb_caoren: {
    sex: "male",
    group: "wei",
    hp: 4,
    maxHp: 4,
    hujia: 2,
    skills: ["sbjushou", "sbjiewei"]
  },
  sb_xiahoushi: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["sbqiaoshi", "sbyanyu"],
    names: "\u590F\u4FAF|null"
  },
  sb_zhangjiao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["sbleiji", "sbguidao", "sbhuangtian"],
    isZhugong: true
  },
  sb_caocao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbjianxiong", "sbqingzheng", "sbhujia"],
    isZhugong: true
  },
  sb_zhenji: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["sbluoshen", "qingguo"]
  },
  sb_ganning: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["sbqixi", "sbfenwei"]
  },
  sb_machao: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["mashu", "sbtieji"]
  },
  sb_xuhuang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sbduanliang", "sbshipo"]
  },
  sb_zhangfei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["sbpaoxiao", "sbxieji"]
  },
  sb_zhaoyun: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["sblongdan", "sbjizhu"]
  },
  sb_liubei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["sbrende", "sbzhangwu", "sbjijiang"],
    isZhugong: true
  },
  sb_jiangwei: {
    sex: "male",
    group: "shu",
    hp: 4,
    maxHp: 4,
    hujia: 1,
    skills: ["sbtiaoxin", "sbzhiji"]
  },
  sb_fazheng: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["sbxuanhuo", "sbenyuan"]
  },
  sb_chengong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["twmingce", "sbzhichi"]
  },
  sb_diaochan: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["sblijian", "sbbiyue"],
    names: "null|null"
  },
  sb_yuanshao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["sbluanji", "sbxueyi"],
    isZhugong: true
  },
  sb_pangtong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["sblianhuan", "sbniepan"]
  },
  sb_sunce: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["sbjiang", "sbhunzi", "sbzhiba"],
    isZhugong: true
  },
  sb_daqiao: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["sbguose", "sbliuli"],
    names: "\u6865|null"
  },
  sb_liubiao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["sbzishou", "sbzongshi"]
  },
  sb_zhurong: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: ["sblieren", "sbjuxiang"],
    doubleGroup: ["shu", "qun"],
    names: "null|null"
  },
  sb_menghuo: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["sbhuoshou", "sbzaiqi"],
    doubleGroup: ["shu", "qun"]
  },
  sb_yl_luzhi: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["sbmingren", "sbweiliu"]
  },
  sb_xiaoqiao: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["sbtianxiang", "xinhongyan"],
    names: "\u6865|null"
  },
  sb_luxun: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["sbqianxun", "sblianying"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  }
};
var character_default = characters;
export {
  character_default as default
};
