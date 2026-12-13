const characters = {
  xin_fazheng: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["xinxuanhuo", "xinenyuan"]
  },
  guanzhang: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["fuhun"],
    names: "\u5173|\u5174-\u5F20|\u82DE"
  },
  wangyi: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["zhenlie", "miji"]
  },
  caozhang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["new_jiangchi"]
  },
  guohuai: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["rejingce"]
  },
  zhangchunhua: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["jueqing", "shangshi"]
  },
  caozhi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["luoying", "jiushi"]
  },
  caochong: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["chengxiang", "renxin"]
  },
  xunyou: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["qice", "zhiyu"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  xin_xushu: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["xinwuyan", "xinjujian"],
    groupBorder: "wei"
  },
  xin_masu: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["olsanyao", "rezhiman"]
  },
  zhuran: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["danshou"]
  },
  xusheng: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["xinpojun"]
  },
  wuguotai: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["ganlu", "buyi"],
    names: "\u4E01|null"
  },
  lingtong: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["xuanfeng"]
  },
  liubiao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["rezishou", "zongshi"]
  },
  yufan: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["zhiyan", "zongxuan"]
  },
  chengong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["mingce", "zhichi"]
  },
  bulianshi: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["old_anxu", "zhuiyi"]
  },
  handang: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["gongji", "jiefan"]
  },
  fuhuanghou: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["qiuyuan", "zhuikong"]
  },
  zhonghui: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["quanji", "zili"],
    clans: ["\u988D\u5DDD\u949F\u6C0F"]
  },
  jianyong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["qiaoshui", "jyzongshi"]
  },
  old_madai: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["mashu", "qianxi"]
  },
  liufeng: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["xiansi"]
  },
  manchong: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["junxing", "yuce"]
  },
  chenqun: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["pindi", "faen"],
    clans: ["\u988D\u5DDD\u9648\u6C0F"]
  },
  sunluban: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["chanhui", "jiaojin"]
  },
  guyong: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["shenxing", "olbingyi"]
  },
  caifuren: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["qieting", "xianzhou"],
    names: "\u8521|null"
  },
  yj_jushou: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jianying", "shibei"]
  },
  zhangsong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["qiangzhi", "xiantu"]
  },
  zhuhuan: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["fenli", "pingkou"]
  },
  xiahoushi: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["qiaoshi", "yanyu"],
    names: "\u590F\u4FAF|null"
  },
  panzhangmazhong: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["duodao", "anjian"],
    names: "\u6F58|\u748B-\u9A6C|\u5FE0"
  },
  zhoucang: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["xinzhongyong"]
  },
  guanping: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["longyin"]
  },
  liaohua: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["dangxian", "fuli"]
  },
  chengpu: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["lihuo", "chunlao"]
  },
  gaoshun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xinxianzhen", "jinjiu"]
  },
  caozhen: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["xinsidi"]
  },
  wuyi: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["olbenxi"],
    clans: ["\u9648\u7559\u5434\u6C0F"]
  },
  hanhaoshihuan: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["shenduan", "yonglve"],
    names: "\u97E9|\u6D69-\u53F2|\u6DA3"
  },
  caorui: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["huituo", "mingjian", "xingshuai"],
    isZhugong: true
  },
  caoxiu: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["qianju", "qingxi"]
  },
  zhongyao: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["huomo", "zuoding"],
    clans: ["\u988D\u5DDD\u949F\u6C0F"]
  },
  liuchen: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["zhanjue", "qinwang"],
    isZhugong: true
  },
  zhangyi: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["wurong", "shizhi"]
  },
  sunxiu: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["yanzhu", "xingxue", "xinzhaofu"],
    isZhugong: true
  },
  zhuzhi: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["xinanguo"]
  },
  quancong: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["yaoming"]
  },
  gongsunyuan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["huaiyi"],
    names: "\u516C\u5B59|\u6E0A"
  },
  guotufengji: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jigong", "shifei"],
    names: "\u90ED|\u56FE-\u9022|\u7EAA"
  },
  xin_liru: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["xinjuece", "xinmieji", "xinfencheng"],
    dieAudios: ["liru"]
  },
  guohuanghou: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["jiaozhao", "danxin"],
    names: "\u90ED|null"
  },
  liuyu: {
    sex: "male",
    group: "qun",
    hp: 2,
    skills: ["zhige", "zongzuo", "twchongwang"],
    isZhugong: true
  },
  liyan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["dcduliang", "fulin"]
  },
  sundeng: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["kuangbi"]
  },
  cenhun: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["jishe", "lianhuo"]
  },
  huanghao: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["qinqing", "huisheng"]
  },
  zhangrang: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["taoluan"],
    trashBin: ["sex:male_castrated"]
  },
  sunziliufang: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["guizao", "jiyu"],
    names: "\u5B59|\u8D44-\u5218|\u653E"
  },
  xinxianying: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["zhongjian", "caishi"]
  },
  wuxian: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["fumian", "daiyan"],
    clans: ["\u9648\u7559\u5434\u6C0F"]
  },
  xushi: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["wengua", "fuzhu"],
    names: "\u5F90|null"
  },
  caojie: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["shouxi", "huimin"]
  },
  caiyong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["bizhuan", "tongbo"]
  },
  jikang: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["qingxian", "juexiang"]
  },
  qinmi: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["jianzheng", "zhuandui", "tianbian"]
  },
  xuezong: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["funan", "xinjiexun"]
  },
  old_huaxiong: {
    sex: "male",
    group: "qun",
    hp: 6,
    skills: ["shiyong"]
  },
  yujin: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["rezhenjun"],
    dieAudios: ["ol_yujin.mp3"]
  }
};
var character_default = characters;
export {
  character_default as default
};
