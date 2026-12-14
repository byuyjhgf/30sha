const characters = {
  ol_chitu: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: [],
    names: "null|null",
    isUnseen: true
  },
  ol_le_menghuo: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: [],
    groupBorder: "qun",
    isUnseen: true
  },
  ol_niuma: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["oldianbu", "oljuhun"],
    names: "null|null-null|null"
  },
  xiangxue_liushan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["xiangxue", "zhiyong"]
  },
  haoxue_lvmeng: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["haoxue", "qiongshe"]
  },
  boxue_caochong: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["boxue", "zhizhong"]
  },
  natu_guanyu: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["natuyi"]
  },
  natu_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["natuxing", "natufu"],
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  natu_zhaoyun: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["natulie", "natuheng"]
  },
  ol_le_caopi: {
    sex: "male",
    group: "wei",
    hp: 2,
    maxHp: 4,
    skills: ["olweidai", "olliangzi"]
  },
  tw_dm_zhouyu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["twjuyan", "twlihuo", "yingjian", "yiran"]
  },
  ol_re_nianshou: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olsuizhong", "olnianyi", "dchuace", "olfuyou"]
  },
  ol_le_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["oljiangwu", "olxinghan"],
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  meituizhishen: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["dcshentui", "dcxurui"],
    names: "null|null"
  },
  gongbaiwan: {
    sex: "female",
    group: "qun",
    hp: 4,
    skills: ["dchaoshi"]
  },
  nizhuanzhishen: {
    sex: "male",
    group: "shen",
    hp: 4,
    maxHp: 5,
    skills: ["dcfanzhuan", "dcniyun"],
    names: "null|null"
  },
  shuimianzhishen: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["dckeshui"],
    names: "null|null"
  },
  bianhuanzhishen: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["dcbaibian"],
    names: "null|null"
  },
  juezezhishen: {
    sex: "female",
    group: "shen",
    hp: 4,
    skills: ["dchuibian"],
    names: "null|null"
  },
  weiquzhishen: {
    sex: "female",
    group: "shen",
    hp: 3,
    skills: ["dcweiqu"],
    names: "null|null"
  },
  keaizhishen: {
    sex: "female",
    group: "shen",
    hp: 3,
    skills: ["dcmaimeng"],
    names: "null|null"
  },
  tizhongzhishen: {
    sex: "female",
    group: "shen",
    hp: 5,
    skills: ["dcgunyuan", "dczuandai"],
    names: "null|null"
  },
  mb_chitu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mbjunkui", "mbchiyuan"]
  },
  mb_jueying: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["mbjiguan", "mbzhengpeng"]
  },
  mb_dilu: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["mbjiguan", "mbyuetan"]
  },
  mb_muniu: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["mbshezi", "mbyixing"]
  },
  jm_yuanshu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mbjimi", "mbmaodie"]
  },
  tw_dm_quyi: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["retieji", "dmchongqi", "dmfanquan"]
  },
  ol_le_caohong: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["olmojin", "oldingbao"]
  },
  ol_le_liushan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["oltuoquan", "olxianglv", "olanle", "oldianzan"]
  },
  you_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["dcyingyou"]
  },
  bigsb_dengai: {
    sex: "male",
    group: "wei",
    hp: 3,
    maxHp: 5,
    skills: ["olandu", "olqiqi"]
  },
  wild_liru: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olhuaquan", "olsanou"]
  },
  ren_jiangwei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["renhuoluan", "renguxing"]
  },
  ren_dengai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["renneyan", "renqianyao"]
  },
  strong_caochong: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["strongduanti", "stronglianwu", "olchengxiang"]
  },
  taipingsangong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["oltiangong", "oldigong", "olrengong"],
    names: "\u5F20|\u89D2-\u5F20|\u5B9D-\u5F20|\u6881"
  },
  yuanshaoyuanshu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dclieti", "dcshigong", "dcluankui"],
    names: "\u8881|\u7ECD-\u8881|\u672F"
  },
  tianji: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcweiji", "dcsaima"]
  },
  ol_xiahouen: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["olyinfeng", "olfulu"],
    names: "\u590F\u4FAF|\u6069"
  },
  hanshiwuhu: {
    sex: "male",
    group: "wei",
    hp: 5,
    skills: ["oljuejue", "olpimi"],
    initFilters: ["noZhuHp"],
    names: "\u97E9|\u5FB7\u200C-\u97E9|\u745B-\u97E9|\u7476-\u97E9|\u743C-\u97E9|\u742A"
  },
  shi_cenhun: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["dcxinggong", "dcbaoshi"],
    names: "\u5C91|\u660F"
  },
  ol_zishu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["olzishu"]
  },
  ol_chouniu: {
    sex: "male",
    group: "qun",
    hp: 1,
    maxHp: 5,
    skills: ["olchouniu"]
  },
  ol_yinhu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olyinhu"]
  },
  ol_maotu: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["olmaotu"]
  },
  ol_chenlong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olchenlong"]
  },
  ol_sishe: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["olsishe"]
  },
  ol_wuma: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olwuma"]
  },
  ol_weiyang: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["olweiyang"]
  },
  ol_shenhou: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["olshenhou"]
  },
  ol_youji: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["olyouji"]
  },
  ol_xugou: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olxugou"]
  },
  ol_haizhu: {
    sex: "male",
    group: "qun",
    hp: 5,
    skills: ["olhaizhu"]
  },
  ol_nianshou: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["olsuichong", "olshouhun"]
  },
  ol_jsrg_lvbu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["olfengzhu", "olyuyu", "ollbzhiji", "oljiejiu"],
    img: "image/character/jsrg_lvbu.jpg",
    names: "\u5415|\u5E03"
  },
  weiqing: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcbeijin"]
  },
  liuxiecaojie: {
    sex: "male",
    group: "qun",
    hp: 2,
    skills: ["dcjuanlv", "dcqixin"],
    names: "\u5218|\u534F-\u66F9|\u8282"
  },
  dc_zhaoyun: {
    sex: "male",
    group: "shen",
    hp: 1,
    skills: ["boss_juejing", "dclonghun", "dczhanjiang"],
    groupInGuozhan: "shu",
    initFilters: ["noZhuHp", "noZhuSkill"]
  },
  dc_sunce: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["dcshuangbi"]
  },
  nezha: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcsantou", "dcfaqi"],
    initFilters: ["noZhuHp"],
    names: "\u674E|\u54EA\u5412"
  },
  dc_caocao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["dcjianxiong"]
  },
  dc_liubei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["dcrende"]
  },
  dc_sunquan: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["dczhiheng"]
  },
  zhutiexiong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcbianzhuang"],
    dieAudios: ["2"]
  },
  xiaoyuehankehan: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dctongliao", "dcwudao"],
    dieAudios: ["3"],
    names: "null|null"
  },
  libai: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dclbjiuxian", "dcshixian"],
    dieAudios: ["2"]
  },
  sunwukong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcjinjing", "dccibei", "dcruyi"]
  },
  longwang: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dclonggong", "dcsitian"],
    names: "\u6556|\u5E7F"
  },
  taoshen: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcnutao"],
    names: "\u4F0D|\u5B50\u80E5"
  },
  sunyang: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["clbshuijian"]
  },
  yeshiwen: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["clbjisu", "clbshuiyong"]
  },
  sp_jiben: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["spduanzhi", "spduyi"]
  },
  sp_fuhuanghou: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["spcangni", "spmixin"]
  },
  sp_fuwan: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["spfengyin", "spchizhong"]
  },
  old_lingju: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["jieyuan", "fenxin_old"],
    names: "\u5415|null"
  },
  sp_mushun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["moukui"]
  },
  dc_wuyi: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["dcbenxi"],
    clans: ["\u9648\u7559\u5434\u6C0F"]
  },
  quyuan: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcqiusuo", "dclisao"],
    names: "\u8288|\u539F"
  },
  xin_sunquan: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["dchuiwan", "dchuanli"]
  },
  wuhujiang: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["olhuyi"],
    names: "\u5173|\u7FBD-\u5F20|\u98DE-\u8D75|\u4E91-\u9A6C|\u8D85-\u9EC4|\u5FE0",
    dieAudios: ["5"]
  },
  dc_noname: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcchushan"],
    names: "null|null"
  },
  ol_jsrg_caocao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["oldingxi", "olnengchen", "olhuojie"]
  },
  jiangziya: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["xingzhou", "lieshen"],
    names: "\u59DC|\u5C1A"
  },
  shengongbao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["zhuzhou", "yaoxian"]
  },
  nanjixianweng: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["xwshoufa", "fuzhao"],
    names: "null|null"
  },
  bozai: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["quanjia"],
    names: "\u8004|\u800B"
  },
  xiangjiaoduanwu: {
    sex: "female",
    group: "qun",
    hp: 4,
    skills: ["xuyuan", "xiaomian"],
    names: "\u8004|\u800B"
  }
};
var character_default = characters;
export {
  character_default as default
};
