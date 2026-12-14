const characters = {
  pot_heqi: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["potshanxi", "potqizhou"]
  },
  pot_xiaoqiao: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["potheyun", "potyinhui"],
    names: "\u6865|null"
  },
  pot_zhouyu: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["potchiyun", "potyanhui", "potfentao", "potxiongzi"]
  },
  pot_chengpu: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["potduzuo", "potbihan"]
  },
  pot_xiahouba: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["potlibing", "potpoxi"],
    names: "\u590F\u4FAF|\u9738"
  },
  pot_chenqun: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["potfaen", "potdingpin"]
  },
  pot_caozhen: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["potsifeng"]
  },
  pot_lvyi: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["pothuilv", "potsongyan", "potshishi"]
  },
  pot_caoshuang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["potdianyi", "potshequan", "potjianzhuan"]
  },
  pot_zhangren: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["potfuan", "potyinxian"]
  },
  pot_sunchen: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["potnigu", "potlulian"]
  },
  sp_zhonghui: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["mbsizi", "mbxiezhi", "mbyunan", "mbkechang"],
    isZhugong: true,
    clans: ["\u988D\u5DDD\u949F\u6C0F"],
    doubleGroup: ["wei", "qun"]
  },
  pot_zanghong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["pot_liezhi", "pot_jugu"]
  },
  pot_chenjiao: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["potqingyan", "potceduan"]
  },
  pot_chendao: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["potwanglie", "pothongyi"]
  },
  pot_dengai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["pottuntian", "potzaoxian", "potjixi"]
  },
  pot_huanjie: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["potgongmou", "potzhengshuo"]
  },
  pot_xinxianying: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["potjiejie", "potqingshi"]
  },
  mb_chenzhi: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["mbquanchong", "mbrenxing"]
  },
  pot_lusu: {
    sex: "male",
    hp: 3,
    group: "wu",
    skills: ["pothaoshi", "potdimeng"]
  },
  mb_sunjun: {
    sex: "male",
    hp: 3,
    group: "wu",
    skills: ["mbxiongtu", "mbxianshuai"]
  },
  pot_weiyan: {
    hp: 4,
    sex: "male",
    group: "shu",
    skills: ["potzhongao", "potzhuangshi", "potyinzhan"]
  },
  mb_zhangyan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mbfeijing", "mbxiaoge"]
  },
  guoyuan: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["mbqingdao", "mbxiugeng", "mbchenshe"]
  },
  mb_huangzu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mbchizhang", "mbduanyang"]
  },
  mb_tianfeng: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["mbganggeng", "mbsijian"]
  },
  mb_luyusheng: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["mbrunwei", "mbshuanghuai"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  mb_yanghong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["mbjianji", "mbyuanmo"]
  },
  mb_xiahoushang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["mbtanfeng"],
    dieAudios: ["tw_xiahoushang"],
    img: "image/character/tw_xiahoushang.jpg",
    names: "\u590F\u4FAF|\u5C1A"
  },
  sunsh\u00E1o: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["mbganjue", "mbzhuji"]
  },
  //跟孙邵拼音字母相同了
  pangxi: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["mbxuye", "mbkuangxiang"]
  },
  pot_yuji: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["potfuji", "potdaozhuan"]
  },
  pot_lougui: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["potguansha", "potjiyu"]
  },
  pot_dongzhao: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["spmiaolve", "spyingjia"],
    dieAudios: ["tw_dongzhao"]
  },
  pot_taishici: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["pothanzhan", "potzhanlie", "potzhenfeng"],
    names: "\u592A\u53F2|\u6148"
  }
};
var character_default = characters;
export {
  character_default as default
};
