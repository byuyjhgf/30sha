const characters = {
  clan_lutan: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["clankuanqu", "clananliu", "clanzelie"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  clan_luyusheng: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["clanshixi", "clanjianbai", "clanzelie"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  clan_xunshi: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["clanqingjue", "clanxsyingxiang", "clandaojie"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  clan_chentai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["clanfenjian", "clandongxu", "clanshize"],
    clans: ["\u988D\u5DDD\u9648\u6C0F"]
  },
  clan_chenqun: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["clangezhi", "clanmingdian", "clanshize"],
    clans: ["\u988D\u5DDD\u9648\u6C0F"]
  },
  clan_xunyu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["clandingan", "clanfuning", "clandaojie"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  clan_hanfu: {
    sex: "male",
    group: "qun",
    hp: 3,
    maxHp: 4,
    skills: ["clanheta", "clanyingxiang", "clanxumin"],
    clans: ["\u988D\u5DDD\u97E9\u6C0F"]
  },
  clan_luji: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["clangailan", "clanfennu", "clanzelie"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  clan_lujing: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["clantanfeng", "clanjuewei", "clanzelie"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  clan_yangbiao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["clanjiannan", "clanyichi", "clanquhuo"],
    clans: ["\u5F18\u519C\u6768\u6C0F"]
  },
  clan_wuyi: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["clangaojin", "clanmuyin"],
    clans: ["\u9648\u7559\u5434\u6C0F"]
  },
  clan_wuxian: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["clanyirong", "clanguixiang", "clanmuyin"],
    clans: ["\u9648\u7559\u5434\u6C0F"]
  },
  clan_wuban: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["clanzhanding", "clanmuyin"],
    clans: ["\u9648\u7559\u5434\u6C0F"]
  },
  clan_xunshu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["clanshenjun", "clanbalong", "clandaojie"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  clan_xunchen: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["clansankuang", "clanbeishi", "clandaojie"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  clan_xuncai: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["clanlieshi", "clandianzhan", "clanhuanyin", "clandaojie"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  clan_xuncan: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["clanyunshen", "clanshangshen", "clanfenchai", "clandaojie"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  clan_xunguan: {
    sex: "female",
    group: "qun",
    hp: 4,
    skills: ["clandunji", "clanyunying", "clandaojie"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  clan_zhugeguo: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["clanfuyao", "clanfenshi"],
    names: "\u8BF8\u845B|\u679C",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  clan_zhugezhan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["clanchengwang", "clanfenshi"],
    names: "\u8BF8\u845B|\u77BB",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  clan_hanshao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["clanfangzhen", "clanliuju", "clanxumin"],
    clans: ["\u988D\u5DDD\u97E9\u6C0F"]
  },
  clan_hanrong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["clanlianhe", "clanhuanjia", "clanxumin"],
    clans: ["\u988D\u5DDD\u97E9\u6C0F"]
  },
  clan_wukuang: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["clanlianzhu", "clanmuyin"],
    clans: ["\u9648\u7559\u5434\u6C0F"]
  },
  clan_wangling: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["clanbolong", "clanzhongliu"],
    clans: ["\u592A\u539F\u738B\u6C0F"]
  },
  clan_zhongyan: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["clanguangu", "clanxiaoyong", "clanbaozu"],
    clans: ["\u988D\u5DDD\u949F\u6C0F"]
  },
  clan_wangyun: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["clanjiexuan", "clanmingjie", "clanzhongliu"],
    clans: ["\u592A\u539F\u738B\u6C0F"]
  },
  clan_wanghun: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["clanfuxun", "clanchenya", "clanzhongliu"],
    clans: ["\u592A\u539F\u738B\u6C0F"]
  },
  clan_zhonghui: {
    sex: "male",
    group: "wei",
    hp: 3,
    maxHp: 4,
    skills: ["clanyuzhi", "clanxieshu", "clanbaozu"],
    clans: ["\u988D\u5DDD\u949F\u6C0F"],
    dieAudios: ["3"]
  },
  clan_zhongyu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["clanjiejian", "clanhuanghan", "clanbaozu"],
    clans: ["\u988D\u5DDD\u949F\u6C0F"]
  },
  clan_wanglun: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["clanqiuxin", "clanjianyuan", "clanzhongliu"],
    clans: ["\u592A\u539F\u738B\u6C0F"],
    groupBorder: "jin"
  },
  clan_xunyou: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["clanbaichu", "clandaojie"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  clan_wuqiao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["clanqiajue", "clanmuyin"],
    clans: ["\u9648\u7559\u5434\u6C0F"],
    groupBorder: "jin"
  },
  clan_wangguang: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["clanlilun", "clanjianji", "clanzhongliu"],
    clans: ["\u592A\u539F\u738B\u6C0F"]
  },
  clan_wangmingshan: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["clantanque", "clanshengmo", "clanzhongliu"],
    clans: ["\u592A\u539F\u738B\u6C0F"]
  },
  clan_zhongyao: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["clanchengqi", "clanjieli", "clanbaozu"],
    clans: ["\u988D\u5DDD\u949F\u6C0F"]
  },
  clan_wangchang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["clankaiji", "clanzhongliu"],
    clans: ["\u592A\u539F\u738B\u6C0F"]
  },
  clan_wangshen: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["clananran", "clangaobian", "clanzhongliu"],
    clans: ["\u592A\u539F\u738B\u6C0F"]
  },
  clan_yangci: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["clanqieyi", "clanjianzhi", "clanquhuo"],
    clans: ["\u5F18\u519C\u6768\u6C0F"]
  },
  clan_yangxiu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["clanjiewu", "clangaoshi", "clanquhuo"],
    clans: ["\u5F18\u519C\u6768\u6C0F"]
  },
  clan_xunshuang: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["clanyangji", "clandandao", "clanqingli", "clandaojie"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  clan_yangzhong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["clanjuetu", "clankudu", "clanquhuo"],
    clans: ["\u5F18\u519C\u6768\u6C0F"]
  }
};
var character_default = characters;
export {
  character_default as default
};
