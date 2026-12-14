const characterSort = {
  extra_ol: ["shen_dianwei", "ol_zhangliao", "shen_caopi", "shen_zhenji", "shen_sunquan", "junk_zhangjiao", "ol_shen_huangzhong"],
  onlyOL_yijiang1: ["ol_zhangchunhua", "ol_lingtong", "ol_gaoshun", "ol_fazheng", "ol_wuguotai", "ol_caozhi", "ol_re_yujin"],
  onlyOL_yijiang2: ["ol_zhonghui", "ol_liaohua", "ol_caozhang", "ol_chengpu", "ol_wangyi", "ol_liubiao", "ol_guanzhang", "ol_madai", "ol_bulianshi"],
  onlyOL_yijiang3: ["ol_jianyong", "ol_guohuai", "ol_fuhuanghou", "ol_yufan", "ol_liru", "ol_caochong", "ol_guanping", "ol_liufeng"],
  onlyOL_yijiang4: ["ol_zhangsong", "ol_caifuren", "ol_sunluban"],
  onlyOL_yijiang5: ["ol_xiahoushi", "ol_sunxiu", "ol_quancong", "ol_caoxiu"],
  onlyOL_yijiang6: ["ol_guohuanghou"],
  onlyOL_yijiang7: ["ol_caojie", "ol_re_xinxianying"],
  onlyOL_ol_jsrg: ["ol_jsrg_zhanghe", "ol_jsrg_zhaoyun", "ol_jsrg_liuhong", "ol_jsrg_zhangliao", "ol_jsrg_zhujun", "ol_jsrg_sunjian"],
  onlyOL_sb_mouding: ["ol_sb_lusu", "ol_sb_zhugeliang", "ol_sb_jiangwei", "ol_sb_pangtong", "ol_sb_jiaxu", "ol_sb_guojia"],
  onlyOL_sb_wudong: ["ol_sb_zhaoyun", "ol_sb_zhangfei", "ol_sb_guanyu", "ol_sb_dongzhuo"],
  onlyOL_sb_fenwu: ["ol_sb_gongsunzan", "ol_sb_zhangxiu", "ol_sb_dengai", "ol_sb_taishici", "ol_sb_yuanshao", "ol_sb_sunjian", "ol_sb_huaxiong", "ol_sb_wenchou"],
  onlyOL_sb_shiren: ["ol_sb_kongrong", "ol_sb_yl_luzhi"],
  onlyOL_sb_daquan: ["ol_sb_dongzhao", "ol_sb_xuyou", "ol_sb_jushou", "ol_sb_yuanshu", "ol_sb_zhangrang"],
  onlyOL_sb_jichu: ["ol_sb_chengyu", "ol_sb_xizhicai"],
  onlyOL_sb_huahao: ["ol_sb_xiaoqiao", "ol_sb_huangyueying", "ol_sb_zhurong"],
  onlyOL_demonized: ["dm_simayi", "dm_diaochan", "dm_lvbu", "dm_sunquan", "dm_caocao", "dm_zhangfei"],
  onlyOL_waitingforsort: []
};
const characterSortTranslate = {
  onlyOL_yijiang1: "OL\u4E13\u5C5E\xB7\u5C061",
  onlyOL_yijiang2: "OL\u4E13\u5C5E\xB7\u5C062",
  onlyOL_yijiang3: "OL\u4E13\u5C5E\xB7\u5C063",
  onlyOL_yijiang4: "OL\u4E13\u5C5E\xB7\u5C064",
  onlyOL_yijiang5: "OL\u4E13\u5C5E\xB7\u5C065",
  onlyOL_yijiang6: "OL\u4E13\u5C5E\xB7\u539F6",
  onlyOL_yijiang7: "OL\u4E13\u5C5E\xB7\u539F7",
  onlyOL_ol_jsrg: "\u95EA\u8000\u661F\u6CB3\xB7\u6C5F\u5C71\u5982\u6545",
  onlyOL_sb_mouding: "\u4E0A\u5175\u4F10\u8C0B\xB7\u8C0B\u5B9A\u5929\u4E0B",
  onlyOL_sb_wudong: "\u4E0A\u5175\u4F10\u8C0B\xB7\u6B66\u52A8\u4E7E\u5764",
  onlyOL_sb_fenwu: "\u4E0A\u5175\u4F10\u8C0B\xB7\u594B\u52C7\u626C\u5A01",
  onlyOL_sb_shiren: "\u4E0A\u5175\u4F10\u8C0B\xB7\u65BD\u4EC1\u5E03\u5FB7",
  onlyOL_sb_daquan: "\u4E0A\u5175\u4F10\u8C0B\xB7\u8FBE\u6743\u901A\u53D8",
  onlyOL_sb_jichu: "\u4E0A\u5175\u4F10\u8C0B\xB7\u8BA1\u51FA\u4E07\u5168",
  onlyOL_sb_huahao: "\u4E0A\u5175\u4F10\u8C0B\xB7\u82B1\u597D\u6708\u5706",
  onlyOL_demonized: "OL\xB7\u9B54",
  onlyOL_waitingforsort: "\u7B49\u5F85\u5206\u5305",
  extra_ol: "\u795E\u5C06\u5F02\u6784\xB7OL"
};
export {
  characterSort,
  characterSortTranslate
};
