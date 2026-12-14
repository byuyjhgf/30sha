const characters = {
  sp_key_yuri: {
    sex: "female",
    group: "qun",
    hp: 4,
    skills: ["mubing", "ziqu", "diaoling"],
    groupBorder: "key",
    names: "\u4EF2\u6751|\u7531\u7406"
  },
  key_lucia: {
    sex: "female",
    group: "key",
    hp: 2,
    maxHp: 3,
    skills: ["lucia_duqu", "lucia_zhenren"],
    names: "\u6B64\u82B1|\u9732\u897F\u5A05"
  },
  key_kyousuke: {
    sex: "male",
    group: "key",
    hp: 4,
    skills: ["nk_shekong", "key_huanjie"],
    names: "\u67A3|\u606D\u4ECB"
  },
  key_yuri: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["yuri_xingdong", "key_huanjie", "yuri_wangxi"],
    isZhugong: true,
    names: "\u4EF2\u6751|\u7531\u7406"
  },
  key_haruko: {
    sex: "female",
    group: "key",
    hp: 4,
    skills: ["haruko_haofang", "haruko_zhuishi"],
    names: "\u795E\u5C3E|\u6674\u5B50"
  },
  key_umi: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["umi_chaofan", "umi_lunhui", "umi_qihuan"],
    names: "\u9E70\u539F|\u7FBD\u672A"
  },
  key_umi2: {
    sex: "female",
    group: "key",
    hp: 3,
    isUnseen: true,
    names: "\u9E70\u539F|\u7FBD\u672A"
  },
  key_rei: {
    sex: "male",
    group: "key",
    hp: 4,
    skills: ["xiandeng", "shulv", "xisheng"],
    names: "null|\u96F6"
  },
  key_komari: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["komari_tiankou", "komari_xueshang"],
    names: "\u795E\u5317|\u5C0F\u6BEC"
  },
  key_yukine: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["yukine_wenzhou"],
    names: "\u5BAB\u6CFD|\u6709\u7EAA\u5B81"
  },
  key_yusa: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["yusa_yanyi", "yusa_misa", "dualside"],
    dualSideCharacter: "key_misa",
    names: "\u9ED1\u7FBD|\u67DA\u54B2"
  },
  key_misa: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["misa_yehuo", "misa_yusa", "dualside"],
    isUnseen: true,
    names: "\u9ED1\u7FBD|\u7F8E\u7802"
  },
  key_masato: {
    sex: "male",
    group: "key",
    hp: 4,
    maxHp: 8,
    skills: ["masato_baoquan"],
    names: "\u4E95\u4E4B\u539F|\u771F\u4EBA"
  },
  key_iwasawa: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["iwasawa_yinhang", "iwasawa_mysong"],
    names: "\u5CA9\u6CFD|\u96C5\u7F8E"
  },
  key_kengo: {
    sex: "male",
    group: "key",
    hp: 4,
    skills: ["kengo_weishang", "kengo_guidui"],
    names: "\u5BAB\u6CFD|\u8C26\u543E"
  },
  key_yoshino: {
    sex: "male",
    group: "key",
    hp: 4,
    skills: ["yoshino_jueyi"],
    names: "\u5409\u91CE|\u6674\u5F66"
  },
  key_yui: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["yui_jiang", "yui_lieyin", "yui_takaramono"],
    names: "\u82B3\u5188|\u7531\u4F9D"
  },
  key_tsumugi: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["tsumugi_mugyu", "tsumugi_huilang"],
    names: "\u6587\u5FB7\u65AF|\u7D2C"
  },
  key_saya: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["saya_shouji", "saya_powei"],
    names: "\u6731\u9E6D\u6237|\u5F69"
  },
  key_harukakanata: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["haruka_shuangche"],
    names: "\u4E09\u679D|\u53F6\u7559\u4F73-\u4E8C\u6728|\u4F73\u5948\u591A"
  },
  key_inari: {
    sex: "female",
    group: "key",
    hp: 2,
    skills: ["inari_baiwei", "inari_huhun"],
    names: "\u7A7A\u95E8|\u7A3B\u8377"
  },
  key_shiina: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["shiina_qingshen", "shiina_feiyan"],
    names: "null|\u690E\u540D"
  },
  key_sunohara: {
    sex: "double",
    group: "key",
    hp: 3,
    hujia: 2,
    skills: ["sunohara_chengshuang", "sunohara_tiaoyin", "sunohara_jianren"],
    names: "\u6625\u539F|\u9633\u5E73-\u6625\u539F|\u82BD\u8863"
  },
  key_rin: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["rin_baoqiu"],
    names: "\u67A3|\u94C3"
  },
  key_sasami: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["sasami_miaobian"],
    names: "\u7B39\u6FD1\u5DDD|\u4F50\u4F50\u7F8E"
  },
  key_akane: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["akane_jugu", "akane_quanqing", "akane_yifu"],
    isZhugong: true,
    names: "\u5343\u91CC|\u6731\u97F3"
  },
  key_doruji: {
    sex: "female",
    group: "key",
    hp: 16,
    skills: ["doruji_feiqu"],
    names: "null|\u591A\u9C81\u57FA"
  },
  key_yuiko: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["yuiko_fenglun", "yuiko_dilve"],
    names: "\u6765\u8C37|\u552F\u6E56"
  },
  key_riki: {
    sex: "double",
    group: "key",
    hp: 3,
    skills: ["riki_spwenji", "riki_nvzhuang", "riki_mengzhong"],
    names: "\u76F4\u679D|\u7406\u6811"
  },
  key_hisako: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["hisako_yinbao", "hisako_zhuanyun"],
    names: "\u6E15\u7530|\u4E45\u5B50"
  },
  key_hinata: {
    sex: "male",
    group: "key",
    hp: 4,
    skills: ["hinata_qiulve", "hinata_ehou"],
    names: "\u65E5\u5411|\u79C0\u6811"
  },
  key_noda: {
    sex: "male",
    group: "key",
    hp: 4,
    skills: ["noda_fengcheng", "noda_xunxin"],
    names: "\u91CE\u7530|null"
  },
  key_tomoya: {
    sex: "male",
    group: "key",
    hp: 4,
    skills: ["tomoya_shangxian", "tomoya_wangjin"],
    names: "\u5188\u5D0E|\u670B\u4E5F"
  },
  key_nagisa: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["nagisa_tiandu", "nagisa_fuxin"],
    names: "\u53E4\u6CB3|\u6E1A"
  },
  key_ayato: {
    sex: "male",
    group: "key",
    hp: 3,
    skills: ["ayato_jianshen", "ayato_zonghuan"],
    names: "\u76F4\u4E95|\u6587\u4EBA"
  },
  key_ao: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["ao_xishi", "ao_kuihun", "ao_shixin"],
    names: "\u7A7A\u95E8|\u82CD"
  },
  key_yuzuru: {
    sex: "male",
    group: "key",
    hp: 5,
    skills: ["yuzuru_wuxin", "yuzuru_deyi"],
    names: "\u97F3\u65E0|\u7ED3\u5F26"
  },
  sp_key_kanade: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["kanade_mapo", "kanade_benzhan"],
    names: "\u7ACB\u534E|\u594F"
  },
  key_mio: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["mio_tuifu", "mio_tishen"],
    names: "\u897F\u56ED|\u7F8E\u9C7C"
  },
  key_midori: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["midori_nonghuan", "midori_tishen"],
    names: "\u897F\u56ED|\u7F8E\u9E1F"
  },
  key_kyoko: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["kyoko_juwu", "kyoko_zhengyi"],
    names: "\u5CAC|\u955C\u5B50"
  },
  key_shizuru: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["shizuru_nianli", "shizuru_benzhan"],
    names: "\u4E2D\u6D25|\u9759\u6D41"
  },
  key_shiorimiyuki: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["shiorimiyuki_banyin", "shiorimiyuki_tingxian"],
    names: "\u5173\u6839|\u8BD7\u7EC7-\u5165\u6C5F|\u7F8E\u96EA"
  },
  key_miki: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["miki_shenqiang", "miki_huanmeng", "miki_zhiluo"],
    names: "\u91CE\u6751|\u7F8E\u5E0C"
  },
  key_shiori: {
    sex: "female",
    group: "key",
    hp: 2,
    maxHp: 3,
    skills: ["shiori_huijuan"],
    names: "\u7F8E\u5742|\u681E"
  },
  key_kaori: {
    sex: "female",
    group: "key",
    hp: 3,
    maxHp: 4,
    skills: ["kaori_siyuan"],
    names: "\u7F8E\u5742|\u9999\u91CC"
  },
  key_akiko: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["akiko_dongcha"],
    names: "\u6C34\u6FD1|\u79CB\u5B50"
  },
  key_abyusa: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["abyusa_jueqing", "abyusa_dunying"],
    names: "null|\u6E38\u4F50"
  },
  key_godan: {
    sex: "male",
    group: "key",
    hp: 6,
    skills: ["godan_yuanyi", "godan_feiqu", "godan_xiaoyuan"],
    names: "\u677E\u4E0B|\u62A4\u9A52"
  },
  key_yuu: {
    sex: "male",
    group: "key",
    hp: 3,
    skills: ["yuu_lveduo"],
    names: "\u4E59\u5742|\u6709\u5B87"
  },
  key_ryoichi: {
    sex: "male",
    group: "key",
    hp: 4,
    skills: ["ryoichi_baoyi", "ryoichi_tuipi"],
    names: "\u4E09\u8C37|\u826F\u4E00"
  },
  key_kotori: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["kotori_yumo", "kotori_huazhan"],
    names: "\u795E\u6237|\u5C0F\u9E1F"
  },
  key_jojiro: {
    sex: "male",
    group: "key",
    hp: 4,
    skills: ["jojiro_shensu", "jojiro_shunying"],
    names: "\u9AD8\u57CE|\u4E08\u58EB\u6717"
  },
  key_shiroha: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["shiroha_yuzhao", "shiroha_guying", "shiroha_jiezhao"],
    names: "\u9E23\u6FD1|\u767D\u7FBD"
  },
  key_shizuku: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["shizuku_sizhi", "shizuku_biyi", "shizuku_sanhua"],
    names: "\u6C34\u7EC7|\u9759\u4E45"
  },
  key_hiroto: {
    sex: "male",
    group: "key",
    hp: 3,
    skills: ["hiroto_huyu", "hiroto_tuolao"],
    names: "\u94C3\u6728|\u592E\u4EBA"
  },
  key_sakuya: {
    sex: "male",
    group: "key",
    hp: 3,
    skills: ["youlong", "luanfeng", "sakuya_junbu"],
    names: "\u51E4|\u54B2\u591C"
  },
  key_youta: {
    sex: "male",
    group: "key",
    hp: 4,
    skills: [],
    names: "\u6210\u795E|\u9633\u592A"
  },
  key_rumi: {
    sex: "female",
    group: "key",
    hp: 3,
    maxHp: 4,
    skills: ["rumi_shuwu"],
    names: "\u4E03\u6FD1|\u7559\u7F8E"
  },
  key_chihaya: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["chihaya_liewu", "chihaya_youfeng"],
    names: "\u51E4|\u5343\u65E9"
  },
  key_yukito: {
    sex: "male",
    group: "key",
    hp: 4,
    skills: ["yukito_kongwu", "yukito_yaxiang"],
    names: "\u56FD\u5D0E|\u5F80\u4EBA"
  },
  key_crow: {
    sex: "male",
    group: "key",
    hp: 4,
    skills: [],
    isUnseen: true,
    names: "null|\u7A7A"
  },
  key_asara: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["asara_shelu", "asara_yingwei"],
    names: "\u4E95\u4E0A|\u6676"
  },
  key_kotomi: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["kotomi_qinji", "kotomi_chuanxiang"],
    names: "\u4E00\u4E4B\u6FD1|\u7434\u7F8E"
  },
  key_mia: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["mia_shihui", "mia_qianmeng"],
    names: "\u85E4\u5DDD|\u7C73\u5A05"
  },
  key_kano: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["kano_liezhen", "kano_poyu"],
    names: "\u96FE\u5C9B|\u4F73\u4E43"
  },
  db_key_liyingxia: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["liyingxia_sanli", "liyingxia_zhenjun", "liyingxia_wumai"],
    doubleGroup: ["shu", "key"],
    names: "\u674E|\u6620\u590F"
  },
  key_erika: {
    sex: "female",
    group: "key",
    hp: 3,
    hujia: 2,
    skills: ["erika_shisong", "erika_yousheng"],
    names: "\u82CD\u4E95|\u7ED8\u91CC\u9999"
  },
  key_satomi: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["satomi_luodao", "satomi_daohai"],
    names: "\u85CF|\u91CC\u89C1"
  },
  key_iriya: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["iriya_yinji", "iriya_haozhi"],
    names: "\u7F57\u6770\u65AF\u7279|\u6587\u65AF\u5361\u5A05"
  },
  key_fuuko: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["fuuko_xingdiao", "fuuko_chuanyuan"],
    names: "\u4F0A\u5439|\u98CE\u5B50"
  },
  key_kagari: {
    sex: "female",
    group: "shen",
    groupInGuozhan: "key",
    hp: 3,
    skills: ["kagari_zongsi"],
    names: "\u672A\u6765\u6765|\u7BDD"
  },
  key_shiki: {
    sex: "female",
    group: "shen",
    groupInGuozhan: "key",
    hp: 3,
    maxHp: 5,
    skills: ["shiki_omusubi"],
    names: "\u795E\u5C71|\u8BC6"
  },
  db_key_hina: {
    sex: "female",
    group: "shen",
    groupInGuozhan: "key",
    hp: 3,
    skills: ["hina_shenshi", "hina_xingzhi"],
    doubleGroup: ["key", "shen"],
    names: "\u4F50\u85E4|\u96CF"
  },
  key_kud: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["kud_qiaoshou", "kud_buhui"],
    names: "\u80FD\u7F8E|\u5E93\u7279\u8389\u4E9A\u8299\u5361"
  },
  key_misuzu: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["misuzu_hengzhou", "misuzu_nongyin", "misuzu_zhongxing"],
    names: "\u795E\u5C3E|\u89C2\u94C3"
  },
  key_kamome: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["kamome_yangfan", "kamome_huanmeng", "kamome_jieban"],
    names: "\u4E45\u5C9B|\u9E25"
  },
  key_nao: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["nao_duyin", "nao_wanxin", "nao_shouqing"],
    names: "\u53CB\u5229|\u5948\u7EEA"
  },
  key_yuuki: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["yuuki_yicha"],
    names: "\u51B0\u5BA4|\u5FE7\u5E0C"
  },
  key_kotarou: {
    sex: "male",
    group: "key",
    hp: 3,
    skills: ["kotarou_rewrite", "kotarou_aurora"],
    names: "\u5929\u738B\u5BFA|\u745A\u592A\u6717"
  },
  key_tenzen: {
    sex: "male",
    group: "key",
    hp: 4,
    skills: ["tenzen_fenghuan", "tenzen_retianquan"],
    names: "\u52A0\u7EB3|\u5929\u5584"
  },
  key_kyouko: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["kyouko_rongzhu", "kyouko_gongmian"],
    names: "\u4F0A\u5EA7\u5E76|\u674F\u5B50"
  },
  key_kyou: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["kyou_zhidian", "kyou_duanfa"],
    names: "\u85E4\u6797|\u674F"
  },
  key_seira: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["seira_xinghui", "seira_yuanying"],
    names: "\u6A31\u5EAD|\u661F\u7F57"
  },
  key_kiyu: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["kiyu_yuling", "kiyu_rexianyu"],
    names: "\u5929\u5BAB|\u5E0C\u4F18"
  },
  key_tomoyo: {
    sex: "female",
    group: "key",
    hp: 4,
    skills: ["tomoyo_wuwei", "tomoyo_zhengfeng"],
    names: "\u5742\u4E0A|\u667A\u4EE3"
  },
  key_minagi: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["minagi_peiquan", "minagi_huanliu"],
    names: "\u8FDC\u91CE|\u7F8E\u51EA"
  },
  key_michiru: {
    sex: "female",
    group: "key",
    hp: 3,
    skills: ["michiru_sheyuan"],
    names: "\u8FDC\u91CE|\u5C0F\u6EE1"
  }
};
var character_default = characters;
export {
  character_default as default
};
