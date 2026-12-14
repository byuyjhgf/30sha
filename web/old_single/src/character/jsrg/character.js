const characters = {
  //起
  jsrg_liuhong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgchaozheng", "jsrgshenchong", "jsrgjulian"],
    isZhugong: true
  },
  jsrg_hejin: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgzhaobing", "jsrgzhuhuan", "jsrgyanhuo"]
  },
  jsrg_sunjian: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgpingtao", "jsrgjuelie"]
  },
  jsrg_huangfusong: {
    sex: "male",
    group: "qun",
    hp: 4,
    names: "\u7687\u752B|\u5D69",
    skills: ["jsrgguanhuo", "jsrg_new_juxia"]
  },
  jsrg_xushao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["sbyingmen", "sbpingjian"]
  },
  jsrg_dongbai: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["jsrgshichong", "jsrg_new_lianzhu"]
  },
  jsrg_qiaoxuan: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jsrg_new_juezhi", "jsrgjizhao"]
  },
  jsrg_yangbiao: {
    sex: "male",
    group: "qun",
    hp: 3,
    maxHp: 4,
    skills: ["jsrgzhaohan", "jsrgrangjie", "jsrgyizheng"],
    dieAudios: ["yangbiao"],
    clans: ["\u5F18\u519C\u6768\u6C0F"]
  },
  jsrg_kongrong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jsrg_new_lirang", "jsrg_new_zhengyi"],
    dieAudios: ["kongrong"]
  },
  jsrg_zhujun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgfendi", "jsrgjuxiang"]
  },
  jsrg_liubei: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgjishan", "jsrgzhenqiao"]
  },
  jsrg_wangyun: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jsrgshelun", "jsrgfayi"],
    clans: ["\u592A\u539F\u738B\u6C0F"]
  },
  jsrg_liuyan: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["xinfu_limu", "jsrgtushe", "jsrgtongjue"],
    isZhugong: true,
    dieAudios: ["liuyan"]
  },
  jsrg_caocao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgzhenglve", "jsrghuilie"]
  },
  jsrg_nanhualaoxian: {
    sex: "male",
    group: "qun",
    hp: 3,
    names: "\u5E84|\u5468",
    skills: ["jsrgshoushu", "jsrgxundao", "jsrglinghua"]
  },
  //承
  jsrg_sunce: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["jsrgduxing", "jsrgzhiheng", "jsrgzhasi", "jsrgbashi"],
    isZhugong: true
  },
  jsrg_xuyou: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["jsrglipan", "jsrgqingxi", "jsrgjinmie"],
    doubleGroup: ["wei", "qun"]
  },
  jsrg_lvbu: {
    sex: "male",
    group: "qun",
    hp: 5,
    skills: ["jsrgwuchang", "jsrgqingjiao", "jsrgchengxu"],
    doubleGroup: ["shu", "qun"]
  },
  jsrg_zhanghe: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["jsrgqiongtu", "jsrgxianzhu"],
    doubleGroup: ["wei", "qun"]
  },
  jsrg_zoushi: {
    sex: "female",
    group: "qun",
    hp: 3,
    names: "\u90B9|null",
    skills: ["jsrgguyin", "jsrgzhangdeng"]
  },
  jsrg_guanyu: {
    sex: "male",
    group: "shu",
    hp: 5,
    skills: ["jsrgguanjue", "jsrgnianen"],
    groupBorder: "wei"
  },
  jsrg_chendeng: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jsrglunshi", "jsrgguitu"]
  },
  jsrg_zhenji: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["jsrgjixiang", "jsrgchengxian"]
  },
  jsrg_zhangliao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgzhengbing", "jsrgtuwei"],
    doubleGroup: ["wei", "qun"]
  },
  jsrg_xugong: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["jsrgbiaozhao", "jsrgyechou"]
  },
  jsrg_chunyuqiong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgcangchu", "jsrgshishou"],
    dieAudios: ["re_chunyuqiong"],
    names: "\u6DF3\u4E8E|\u743C"
  },
  //转
  jsrg_guojia: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["jsrgqingzi", "jsrgdingce", "jsrgzhenfeng"]
  },
  jsrg_zhangfei: {
    sex: "male",
    group: "shu",
    hp: 5,
    skills: ["jsrgbaohe", "jsrgxushi"]
  },
  jsrg_machao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgzhuiming", "mashu"]
  },
  jsrg_lougui: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["jsrgshacheng", "jsrgninghan"]
  },
  jsrg_zhangren: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgfuni", "jsrgchuanxin"]
  },
  jsrg_huangzhong: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["jsrgcuifeng", "jsrgdengnan"]
  },
  jsrg_xiahourong: {
    sex: "male",
    group: "wei",
    hp: 4,
    names: "\u590F\u4FAF|\u8363",
    skills: ["jsrgfenjian"]
  },
  jsrg_sunshangxiang: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["jsrgguiji", "jsrgjiaohao"]
  },
  jsrg_pangtong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jsrgmanjuan", "jsrgyangming"]
  },
  jsrg_hansui: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgniluan", "jsrghuchou", "jsrgjiemeng"],
    isZhugong: true
  },
  jsrg_zhangchu: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["jsrghuozhong", "jsrgrihui"],
    dieAudios: ["zhangchu"]
  },
  jsrg_xiahouen: {
    sex: "male",
    group: "wei",
    hp: 4,
    names: "\u590F\u4FAF|\u6069",
    skills: ["jsrghujian", "jsrgshili"],
    img: "image/character/tw_xiahouen.jpg",
    dieAudios: ["tw_xiahouen"]
  },
  jsrg_fanjiangzhangda: {
    sex: "male",
    group: "wu",
    hp: 5,
    names: "\u8303|\u5F3A-\u5F20|\u8FBE",
    skills: ["jsrgfushan"]
  },
  //合
  jsrg_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    names: "\u8BF8\u845B|\u4EAE",
    skills: ["jsrgwentian", "jsrgchushi", "jsrgyinlve"],
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  jsrg_jiangwei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["jsrgjinfa", "jsrgfumou", "jsrgxuanfeng"],
    groupBorder: "wei"
  },
  jsrg_luxun: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["jsrgyoujin", "jsrgdailao", "jsrgzhubei"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  jsrg_zhaoyun: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["jsrglonglin", "jsrgzhendan"]
  },
  jsrg_simayi: {
    sex: "male",
    group: "wei",
    hp: 4,
    names: "\u53F8\u9A6C|\u61FF",
    skills: ["jsrgyingshi", "jsrgtuigu"]
  },
  jsrg_guoxun: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["jsrgeqian", "jsrgfusha"]
  },
  jsrg_sunlubansunluyu: {
    sex: "female",
    group: "wu",
    hp: 3,
    names: "\u5B59|\u9C81\u73ED-\u5B59|\u9C81\u80B2",
    skills: ["jsrgdaimou", "jsrgfangjie"]
  },
  jsrg_caofang: {
    sex: "male",
    group: "wei",
    hp: 3,
    maxHp: 4,
    skills: ["jsrgzhaotu", "jsrgjingju", "jsrgweizhui"],
    isZhugong: true
  },
  jsrg_sunjun: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["jsrgyaoyan", "jsrgbazheng"]
  },
  jsrg_liuyong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["jsrgdanxin", "jsrgfengxiang"],
    dieAudios: ["liuyong"]
  },
  jsrg_weiwenzhugezhi: {
    sex: "male",
    group: "wu",
    hp: 4,
    names: "\u536B|\u6E29-\u8BF8\u845B|\u76F4",
    skills: ["jsrgfuhai"],
    dieAudios: ["weiwenzhugezhi"]
  },
  jsrg_zhangxuan: {
    sex: "female",
    group: "wu",
    hp: 4,
    skills: ["jsrgtongli", "jsrgshezang"],
    dieAudios: ["zhangxuan"]
  },
  jsrg_gaoxiang: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["jsrgchiying"],
    dieAudios: ["gaoxiang"]
  },
  jsrg_guozhao: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["jsrgpianchong", "jsrgzunwei"],
    dieAudios: ["guozhao"]
  },
  //衰
  jsrg_yuanshao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgzhimeng", "jsrgtianyu", "jsrgzhuni", "jsrghezhi"],
    isZhugong: true
  },
  jsrg_caojiewangfu: {
    sex: "male",
    group: "qun",
    hp: 3,
    names: "\u66F9|\u8282-\u738B|\u752B",
    skills: ["jsrgzonghai", "jsrgjueyin"]
  },
  jsrg_songhuanghou: {
    sex: "female",
    group: "qun",
    hp: 3,
    names: "\u5B8B|null",
    skills: ["jsrgzhongzen", "jsrgxuchong"]
  },
  jsrg_zhangjiao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgxiangru", "jsrgwudao"]
  },
  jsrg_yangqiu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mbsaojian"]
  },
  jsrg_dongzhuo: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgguanshi", "jsrgcangxiong", "jsrgjiebing"]
  },
  jsrg_zhanghuan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgzhushou", "jsrgyangge"]
  },
  jsrg_liubiao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jsrgyansha", "jsrgqingping"]
  },
  jsrg_yl_luzhi: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jsrgruzong", "jsrgdaoren"]
  },
  jsrg_chenfan: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jsrggangfen", "jsrgdangren"]
  },
  jsrg_zhangju: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgqiluan", "jsrgxiangjia"]
  },
  //兴
  jsrg_jiananfeng: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["jsrgshanzheng", "jsrgxiongbao", "jsrgliedu"]
  },
  jsrg_wenyang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["jsrgfuzhen"]
  },
  jsrg_zhugedan: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["jsrgzuozhan", "jsrgcuibing", "jsrglangan"],
    names: "\u8BF8\u845B|\u8BDE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  jsrg_wangjun: {
    sex: "male",
    group: "jin",
    hp: 4,
    skills: ["jsrgchengliu", "jsrgjianlou"]
  },
  jsrg_limi: {
    sex: "male",
    group: "shu",
    groupBorder: "jin",
    hp: 3,
    skills: ["jsrgciyin", "jsrgchendu"]
  },
  jsrg_simazhao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["jsrgqiantun", "jsrgxiezheng", "jsrgzhaoxiong"],
    names: "\u53F8\u9A6C|\u662D"
  },
  jin_jsrg_simazhao: {
    sex: "male",
    group: "jin",
    isZhugong: true,
    hp: 4,
    isUnseen: true,
    skills: ["jsrgweisi", "jsrgxiezheng", "jsrgdangyi"],
    names: "\u53F8\u9A6C|\u662D"
  },
  jsrg_dengai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["jsrgpiqi", "jsrgzhoulin"]
  },
  jsrg_simaliang: {
    sex: "male",
    group: "jin",
    hp: 3,
    maxHp: 4,
    skills: ["jsrgsheju", "jsrgzuwang"],
    names: "\u53F8\u9A6C|\u4EAE"
  },
  jsrg_tufashujineng: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["jsrgqinrao", "jsrgfuran"],
    names: "\u79C3\u53D1|\u6811\u673A\u80FD"
  },
  jsrg_lukang: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["jsrgzhuwei", "jsrgkuangjian"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  jsrg_malong: {
    sex: "male",
    group: "jin",
    hp: 4,
    skills: ["jsrgfennan", "jsrgxunji"]
  }
};
var character_default = characters;
export {
  character_default as default
};
