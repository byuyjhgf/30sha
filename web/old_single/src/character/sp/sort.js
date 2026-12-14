const characterSort = {
  sp_tianji: ["ol_dongguiren", "ol_caojinyu", "huanshujun", "liuyan", "caoteng", "sunhao", "liuxie", "caoang", "hetaihou", "sunluyu", "ol_wangrong", "zuofen", "ol_bianfuren", "qinghegongzhu", "tengfanglan", "ruiji", "caoxiancaohua", "caoyu", "ol_qinlang", "ol_liuzhang", "ol_yuanji"],
  sp_sibi: ["pangji", "ol_liuye", "ol_cuiyan", "ol_qiaogong", "ol_yangfu", "ol_qiaoxuan", "ol_lifeng", "ol_yuanhuan", "liuyan", "yanjun", "panjun", "lvqian", "wangcan", "ol_lukai", "yangxiu", "guotu", "chenlin", "chengyu", "shixie", "fuwan", "wangyun", "zhugejin", "simalang", "maliang", "buzhi", "dongyun", "kanze", "sunqian", "xizhicai", "sunshao", "duxi", "jianggan", "ol_dengzhi", "ol_yangyi", "ol_dongzhao", "ol_chendeng", "jin_yanghu", "wangyan", "xiahouxuan", "quhuang", "zhanghua", "wangguan", "sunhong", "caoxi", "tianchou", "ol_hanfu", "ol_taoqian"],
  sp_tianzhu: ["ol_yangfeng", "ol_liupi", "budugen", "ol_kebineng", "yadan", "liyi", "zhangyan", "niujin", "hejin", "hansui", "wutugu", "yanbaihu", "shamoke", "zhugedan", "huangzu", "gaogan", "tadun", "fanjiangzhangda", "ahuinan", "dongtuna", "ol_wenqin", "mawan", "ol_niufu", "ol_wujing", "ol_peiyuanshao", "ol_guanhai", "ol_duanwei"],
  sp_nvshi: ["sunyuan", "ol_fanyufeng", "ol_caizhenji", "ol_sunru", "ol_dingshangwan", "lingju", "guanyinping", "zhangxingcai", "mayunlu", "dongbai", "zhaoxiang", "ol_zhangchangpu", "daxiaoqiao", "jin_guohuai", "ol_hujinding", "ol_luyusheng", "ol_liwan", "ol_dongxie", "kongshu", "wangai"],
  sp_shaowei: ["ol_zhangmancheng", "ol_pengyang", "simahui", "zhangbao", "zhanglu", "zhugeguo", "xujing", "zhangling", "huangchengyan", "zhangzhi", "lushi"],
  sp_huben: ["ol_huangfusong", "wangkuang", "zhoufang", "duanjiong", "liupan", "ol_mengda", "caohong", "xiahouba", "zhugeke", "zumao", "wenpin", "litong", "mazhong", "heqi", "quyi", "luzhi", "yuejin", "dingfeng", "wuyan", "ol_zhuling", "tianyu", "huojun", "zhaoy\u01CEn", "dengzhong", "ol_furong", "macheng", "ol_zhangy\xEC", "ol_zhujun", "maxiumatie", "luoxian", "ol_huban", "haopu", "ol_qianzhao", "caimao", "chenggongying", "ol_wuanguo"],
  sp_liesi: ["lvboshe", "mizhu", "weizi", "ol_liuba", "zhangshiping", "ol_zhaozhong"],
  sp_default: ["sp_ol_liubei", "sp_ol_caocao", "re_jsp_pangtong", "sp_diaochan", "sp_zhaoyun", "sp_sunshangxiang", "sp_caoren", "sp_jiangwei", "sp_machao", "sp_caiwenji", "jsp_guanyu", "jsp_huangyueying", "sp_pangde", "sp_jiaxu", "yuanshu", "sp_zhangliao", "sp_ol_zhanghe", "sp_menghuo", "sp_sunce"],
  sp_qifu: ["ol_lvlingqi", "zhangqiying", "ol_guozhao", "ol_xuelingyun", "ol_jiangwan", "ol_feiyi", "caoying", "panshu", "caochun", "yuantanyuanshang", "caoshuang", "wolongfengchu", "guansuo", "baosanniang", "fengfangnv", "jin_zhouchu"],
  sp_wanglang: ["ol_peixiu", "ol_miheng", "ol_nanhualaoxian", "ol_wanglang", "ol_puyuan", "ol_zhouqun"],
  sp_zhongdan: ["cuiyan", "huangfusong"],
  sp_guozhan2: ["sp_dongzhuo"],
  sp_others: ["hanba", "caiyang"],
  sp_waitforsort: ["ol_tw_zhangji"]
};
const characterSortTranslate = {
  sp_tianji: "\u5929\u6781\xB7\u7687\u5BA4\u5B97\u4EB2",
  sp_sibi: "\u56DB\u5F3C\xB7\u8F85\u56FD\u6587\u66F2",
  sp_tianzhu: "\u5929\u67F1\xB7\u52BF\u51A0\u4E00\u65B9",
  sp_nvshi: "\u5973\u53F2\xB7\u7559\u53F2\u5DFE\u5E3C",
  sp_shaowei: "\u5C11\u5FAE\xB7\u80FD\u4EBA\u5F02\u58EB",
  sp_huben: "\u864E\u8D32\xB7\u52C7\u51A0\u4E09\u519B",
  sp_liesi: "\u5217\u8086\xB7\u8C6A\u5546\u5DE8\u8D3E",
  sp_default: "\u5929\u540C\xB7\u540C\u540D\u5F02\u52BF",
  sp_qifu: "\u706F\u613F\xB7\u7948\u798F\u6B66\u5C06",
  sp_wanglang: "OL\xB7\u9650\u5B9A\u4E13\u5C5E",
  sp_zhongdan: "\u5FE0\u80C6\u82F1\u6770",
  sp_guozhan: "\u56FD\u6218",
  sp_guozhan2: "\u56FD\u6218\u79FB\u690D",
  sp_others: "\u5176\u4ED6",
  sp_waitforsort: "\u7B49\u5F85\u5206\u5305"
};
export {
  characterSort,
  characterSortTranslate
};
