const characters = {
  re_huangzhong: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["xinliegong"]
  },
  old_zhoutai: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["gzbuqu"]
  },
  old_caoren: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["jushou"],
    dieAudios: ["new_caoren"]
  },
  re_xuhuang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["duanliang", "jiezi"]
  },
  re_pangde: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mashu", "jianchu"]
  },
  re_xiahouyuan: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["xinshensu"],
    names: "\u590F\u4FAF|\u6E0A"
  },
  re_weiyan: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["xinkuanggu", "qimou"]
  },
  xiaoqiao: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["retianxiang", "hongyan"],
    names: "\u6865|null"
  },
  sp_zhangjiao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["releiji", "guidao", "huangtian"],
    isZhugong: true
  },
  re_yuji: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["xinfu_guhuo"]
  },
  sp_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["bazhen", "huoji", "kanpo"],
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  pangtong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["lianhuan", "oldniepan"]
  },
  xunyu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["quhu", "jieming"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  dianwei: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["qiangxix"]
  },
  taishici: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["tianyi"],
    names: "\u592A\u53F2|\u6148"
  },
  yanwen: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["shuangxiong"],
    names: "\u989C|\u826F-\u6587|\u4E11"
  },
  re_yuanshao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["luanji", "xueyi"],
    isZhugong: true,
    dieAudios: ["yuanshao"]
  },
  menghuo: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["huoshou", "zaiqixx", "twqiushou"],
    isZhugong: true,
    doubleGroup: ["shu", "qun"]
  },
  zhurong: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: ["juxiang", "lieren"],
    doubleGroup: ["shu", "qun"],
    names: "null|null"
  },
  caopi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["xingshang", "fangzhu", "songwei"],
    isZhugong: true
  },
  re_lusu: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["haoshi", "dimeng"]
  },
  sunjian: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["gzyinghun"]
  },
  dongzhuo: {
    sex: "male",
    group: "qun",
    hp: 8,
    skills: ["jiuchi", "roulin", "benghuai", "baonue"],
    isZhugong: true
  },
  jiaxu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["luanwu", "wansha", "weimu"]
  },
  jiangwei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["tiaoxin", "zhiji"]
  },
  liushan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["xiangle", "fangquan", "ruoyu"],
    isZhugong: true
  },
  zhanghe: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["qiaobian"]
  },
  dengai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["tuntian", "zaoxian"]
  },
  sunce: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["jiang", "hunzi", "zhiba"],
    isZhugong: true
  },
  zhangzhang: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["zhijian", "guzheng"],
    names: "\u5F20|\u662D-\u5F20|\u7EAE"
  },
  caiwenji: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["beige", "duanchang"]
  },
  zuoci: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["huashen", "xinsheng"]
  },
  wangji: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["qizhi", "jinqu"]
  },
  yanyan: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["nzry_juzhan"]
  },
  wangping: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["nzry_feijun", "nzry_binglve"]
  },
  luji: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["nzry_huaiju", "nzry_yili", "nzry_zhenglun"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  sunliang: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["nzry_kuizhu", "nzry_zhizheng", "nzry_lijun"],
    isZhugong: true
  },
  xuyou: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["nzry_chenglve", "nzry_shicai", "nzry_cunmu"]
  },
  yl_luzhi: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["nzry_mingren", "nzry_zhenliang"]
  },
  kuailiangkuaiyue: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["nzry_jianxiang", "nzry_shenshi"],
    names: "\u84AF|\u826F-\u84AF|\u8D8A"
  },
  guanqiujian: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["zhengrong", "hongju"],
    names: "\u6BCC\u4E18|\u4FED"
  },
  haozhao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["drlt_zhengu"]
  },
  zhugezhan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["xinfu_zuilun", "xinfu_fuyin"],
    names: "\u8BF8\u845B|\u77BB",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  lukang: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["drlt_qianjie", "drlt_jueyan", "drlt_poshi"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  yl_yuanshu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["drlt_yongsi", "drlt_weidi"],
    isZhugong: true
  },
  zhangxiu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["drlt_xiongluan", "drlt_congjian", "twjuxiang"],
    isZhugong: true
  },
  chendao: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["dcwanglie"]
  },
  zhoufei: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["olliangyin", "olkongsheng"],
    names: "\u5468|null"
  }
};
var character_default = characters;
export {
  character_default as default
};
