const characters = {
  shen_lusu: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["tamo", "dingzhou", "zhimeng"],
    groupInGuozhan: "wu"
  },
  shen_huatuo: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["wuling", "youyi"],
    groupInGuozhan: "qun"
  },
  shen_sunce: {
    sex: "male",
    group: "shen",
    hp: 1,
    maxHp: 6,
    skills: ["yingba", "scfuhai", "pinghe"],
    groupInGuozhan: "wu"
  },
  shen_taishici: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["dulie", "tspowei"],
    groupInGuozhan: "wu",
    names: "\u592A\u53F2|\u6148"
  },
  shen_xunyu: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["tianzuo", "lingce", "dinghan"],
    groupInGuozhan: "wei",
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  shen_guojia: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["reshuishi", "stianyi", "resghuishi"],
    groupInGuozhan: "wei"
  },
  mb_shen_machao: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["yuli", "tingwei", "jimie"]
  },
  mb_shen_jiangwei: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["mbtiantao", "mbxinghun", "mbshenpei"]
  },
  liuba: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["duanbi", "tongduo"]
  },
  sp_zhujun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xinyangjie", "xinjuxiang", "houfeng"]
  },
  sp_huangfusong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["spzhengjun", "spshiji", "sptaoluan"],
    names: "\u7687\u752B|\u5D69"
  },
  sp_lvfan: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["mbdiaodu", "mbdiancai", "spyanji"]
  },
  sp_jiangqing: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["spjianyi", "spshangyi"]
  },
  sp_jiangwan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["spzhenting", "spjincui"]
  },
  sp_zhangchangpu: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["spdifei", "spyanjiao"]
  },
  sp_cuiyan: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["spyajun", "spzundi"]
  },
  sp_huaman: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: ["spxiangzhen", "spfangzong", "spxizhan"],
    names: "\u5B5F|null"
  },
  sp_gaolan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["spjungong", "spdengli"]
  },
  sunyi: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["zaoli"]
  },
  sp_wangshuang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["yiyong", "shanxie"]
  },
  sp_zongyu: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["zhibian", "yuyan"]
  },
  yuanhuan: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["qingjue", "fengjie"]
  },
  sp_chendong: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["spyilie", "spfenming"],
    names: "\u9648|\u6B66-\u8463|\u88AD"
  },
  db_wenyang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["dbquedi", "dbzhuifeng", "dbchongjian", "dbchoujue"],
    doubleGroup: ["wei", "wu"]
  },
  sp_yanghu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mingfa", "rongbei"],
    groupBorder: "jin"
  },
  qiaogong: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["yizhu", "luanchou"],
    names: "\u6865|null"
  },
  liuzhang: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jutu", "yaohu", "rehuaibi"],
    isZhugong: true
  },
  sp_zhangwen: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["gebo", "spsongshu"]
  },
  zhangzhongjing: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jishi", "xinliaoyi", "binglun"]
  },
  sp_xujing: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["boming", "ejian"]
  },
  sp_huaxin: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["yuanqing", "shuchen"]
  },
  xiangchong: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["guying", "muzhen"]
  },
  caizhenji: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["sheyi", "tianyin"],
    names: "\u8521|null"
  },
  sp_kongrong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["xinlirang", "xinmingshi"]
  },
  zhouchu: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["xianghai", "rechuhai"]
  },
  wangfuzhaolei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["xunyi"],
    names: "\u738B|\u752B-\u8D75|\u7D2F"
  },
  wangling: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["xingqi", "xinzifu", "mibei"],
    clans: ["\u592A\u539F\u738B\u6C0F"]
  },
  wujing: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["heji", "liubing"]
  },
  sp_mifuren: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["xinguixiu", "qingyu"],
    names: "\u7CDC|null"
  },
  sp_xinpi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["spyinju", "spchijie"]
  },
  feiyi: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["mjshengxi", "fyjianyu"]
  },
  sp_bianfuren: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["spwanwei", "spyuejian"],
    names: "\u535E|null"
  },
  sp_duyu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["spwuku", "spsanchen"],
    groupBorder: "jin"
  },
  luotong: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["qinzheng"]
  },
  sp_wangcan: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["spqiai", "spshanxi"]
  },
  sp_chenzhen: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["shameng"]
  },
  sp_sunshao: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["mbdingyi", "mbzuici", "mbfubi"]
  },
  sp_xunchen: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["mjweipo", "mjchenshi", "mjmouzhi"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  }
};
var character_default = characters;
export {
  character_default as default
};
