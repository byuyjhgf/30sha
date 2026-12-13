const characters = {
  dc_feiyi: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["dcqiansu", "dcxingbang", "dcfanhuo"]
  },
  yue_caozhi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["dcfuyue", "dcwenlan"]
  },
  dc_muludawang: {
    sex: "male",
    group: "qun",
    hp: 5,
    skills: ["dczhoufa", "dcshouqun"],
    names: "null|null"
  },
  dc_zhangshiping: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcbinji", "dczangmao"]
  },
  dc_weifeng: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["dchuozhong", "dczhuguo"]
  },
  mamiao: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["dczhangguan", "dccongfeng"],
    groupBorder: "wei"
  },
  jimiaojimu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dczouyi", "dcyanxi"],
    names: "\u5409|\u9088-\u5409|\u7A46"
  },
  dc_zhugejun: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["dcgengdu", "dcgumai"]
  },
  dc_xiangchong: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["dcguying", "dcmuzhen"]
  },
  dc_xiahouxuan: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["dcboxuan", "dcyizheng", "dcguilin"],
    names: "\u590F\u4FAF|\u7384"
  },
  houcheng: {
    sex: "male",
    group: "qun",
    hp: 5,
    skills: ["dcxianniang"]
  },
  dc_zhangy\u00EC: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["dcmurui", "dcaoren"]
  },
  panghong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["dcpingzhi", "dcgangjian"]
  },
  yue_zhouyu: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["dcguyin", "dcpinglu"]
  },
  yue_diaochan: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["dctanban", "dcdiou"],
    names: "null|null"
  },
  dc_huangwudie: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: ["dcshuangrui", "dcfuxie"]
  },
  dc_mateng: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mashu", "dcxiongyi"],
    dieAudios: ["mateng"]
  },
  dc_sp_zhurong: {
    sex: "female",
    group: "qun",
    hp: 4,
    skills: ["dcremanhou", "dcretanluan"],
    names: "null|null"
  },
  yue_zhugeguo: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["dcxidi", "dcchengyan"],
    names: "\u8BF8\u845B|\u679C",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  yue_zoushi: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["dcyunzheng", "dchuoxin"],
    names: "\u90B9|null"
  },
  yue_miheng: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcjigu", "dcsirui"]
  },
  dc_lifeng: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["dctunchu", "dcshuliang"]
  },
  wupu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcduanti", "dcshicao"]
  },
  zangba: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["rehengjiang"]
  },
  gongsunxiu: {
    sex: "male",
    group: "qun",
    hp: 5,
    skills: ["dcgangu", "dckuizhen"],
    names: "\u516C\u5B59|\u4FEE"
  },
  dc_liuli: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["dcfuli", "dcdehua"]
  },
  yue_daqiao: {
    sex: "female",
    group: "wu",
    hp: 4,
    skills: ["dcqiqin", "dczixi"],
    names: "\u6865|null"
  },
  dc_kongrong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dckrmingshi", "lirang"],
    dieAudios: ["kongrong"]
  },
  dc_sp_menghuo: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcmanwang"],
    dieAudios: ["sp_menghuo"]
  },
  yue_xiaoqiao: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["dcqiqin", "dcweiwan"],
    names: "\u6865|null"
  },
  dc_dongzhao: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["dcyijia", "dcdingji"]
  },
  kuaiqi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["dcliangxiu", "dcxunjie"]
  },
  yue_caiyong: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcjiaowei", "dcfeibai"]
  },
  pangshanmin: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["dccaisi", "dczhuoli"]
  },
  dc_jiachong: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["dcbeini", "dcshizong"],
    groupBorder: "jin"
  },
  dc_sunchen: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["dczigu", "dczuowei"]
  },
  dc_zhangmancheng: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dclvecheng", "dczhongji"]
  },
  yue_zhoufei: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["dclingkong", "dcxianshu"],
    names: "\u5468|null"
  },
  dc_wuban: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["dcyouzhan"],
    clans: ["\u9648\u7559\u5434\u6C0F"]
  },
  yue_caiwenji: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["dcshuangjia", "dcbeifen"]
  },
  liuchongluojun: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcminze", "dcjini"],
    names: "\u5218|\u5BA0-\u9A86|\u4FCA"
  },
  yuechen: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["dcporui", "dcgonghu"]
  },
  zhangkai: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcxiangshu"]
  },
  gaoxiang: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["dcchiying"]
  },
  yuanyin: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcmoshou", "dcyunjiu"]
  },
  dongwan: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["dcshengdu", "dcjieling"]
  },
  zhangchu: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["dcjizhong", "dcrihui", "dcguangshi"]
  },
  peiyuanshao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcmoyu"]
  },
  mengjie: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcyinlu", "dcyouqi"]
  },
  dc_huojun: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["dcgue", "dcsigong"]
  },
  dc_sunhanhua: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["dchuiling", "dcchongxu"]
  },
  dc_sunziliufang: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["dcqinshen", "dcweidang"],
    names: "\u5B59|\u8D44-\u5218|\u653E"
  },
  yuantanyuanxiyuanshang: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcneifa"],
    names: "\u8881|\u8C2D-\u8881|\u5C1A-\u8881|\u7199"
  },
  qiaorui: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcaishou", "dcsaowei"]
  },
  xianglang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["dckanji", "dcqianzheng"]
  },
  qinlang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["dchaochong", "dcjinjin"]
  },
  furongfuqian: {
    sex: "male",
    group: "shu",
    hp: 4,
    maxHp: 6,
    skills: ["dcxuewei", "dcyuguan"],
    names: "\u5085|\u809C-\u5085|\u4F65"
  },
  zhenghun: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["dcqiangzhi", "dcpitian"]
  },
  dc_zhaotongzhaoguang: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["yizan_use", "dcqingren", "dclongyuan"],
    dieAudios: ["zhaotongzhaoguang"],
    names: "\u8D75|\u7EDF-\u8D75|\u5E7F"
  },
  dc_huanghao: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["dcqinqing", "huisheng", "dccunwei"]
  },
  liupi: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcjuying"]
  },
  dc_sp_jiaxu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["zhenlue", "dcjianshu", "dcyongdi"],
    dieAudios: ["sp_jiaxu"]
  },
  leibo: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcsilve", "dcshuaijie"]
  },
  gongsundu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dczhenze", "dcanliao"],
    names: "\u516C\u5B59|\u5EA6"
  },
  panghui: {
    sex: "male",
    group: "wei",
    hp: 5,
    skills: ["dcyiyong", "dcsuchou"]
  },
  dc_yuejiu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dccuijin"]
  },
  chenjiao: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["dcxieshou", "dcqingyan", "dcqizi"]
  },
  wanglie: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcchongwang", "dchuagui"]
  },
  chengui: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcyingtu", "dccongshi"]
  },
  dc_huangquan: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["dcquanjian", "dctujue"]
  },
  yinfuren: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["dcyingyu", "dcyongbi"],
    names: "\u5C39|null"
  },
  dc_lvkuanglvxiang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["dcshuhe", "dcliehou"],
    names: "\u5415|\u65F7-\u5415|\u7FD4"
  },
  guanhai: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["suoliang", "qinbao"]
  },
  huzhao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["midu", "xianwang"]
  },
  dc_liuba: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["dczhubi", "dcliuzhuan"]
  },
  zhangxun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["suizheng"]
  },
  zongyu: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["zyqiao", "chengshang"]
  },
  dc_jiling: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["dcshuangren"],
    dieAudios: ["jiling"]
  },
  dc_yanghu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["dcdeshao", "dcmingfa"],
    groupBorder: "jin"
  },
  caimaozhangyun: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["lianzhou", "jinglan"],
    names: "\u8521|\u7441-\u5F20|\u5141"
  },
  tenggongzhu: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["xingchong", "liunian"],
    names: "\u5B59|null"
  },
  dc_huangchengyan: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dcjiezhen", "dczecai", "dcyinshi"]
  },
  dc_gaolan: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xizhen"]
  },
  guanning: {
    sex: "male",
    group: "qun",
    hp: 3,
    maxHp: 7,
    skills: ["dunshi"]
  },
  dc_jiben: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["xunli", "zhishi", "lieyi"]
  },
  mamidi: {
    sex: "male",
    group: "qun",
    hp: 4,
    maxHp: 6,
    skills: ["bingjie", "zhengding"]
  },
  re_dengzhi: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["jianliang", "weimeng"]
  },
  fengxi: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["yusui", "boyan"]
  },
  re_miheng: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["rekuangcai", "reshejian"]
  },
  re_chendeng: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["refuyuan", "reyingshui", "rewangzu"]
  },
  wanniangongzhu: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["zhenge", "xinghan"],
    names: "\u5218|null"
  },
  re_xunchen: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["refenglve", "anyong"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  re_kanze: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["xiashu", "rekuanshi"],
    dieAudios: ["kanze"]
  },
  lvlingqi: {
    sex: "female",
    group: "qun",
    hp: 4,
    skills: ["guowu", "zhuangrong"]
  },
  zhanghu: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["cuijian", "zhtongyuan"]
  },
  luyusheng: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["zhente", "zhiwei"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  huaxin: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["spwanggui", "xibing"]
  },
  mengyou: {
    sex: "male",
    group: "qun",
    hp: 5,
    skills: ["manyi", "dcmanzhi"]
  },
  liuyong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["zhuning", "fengxiang"]
  },
  dc_sunru: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["xiecui", "youxu"]
  },
  xiahoulingnv: {
    sex: "female",
    group: "wei",
    hp: 4,
    skills: ["fuping", "weilie"],
    names: "\u590F\u4FAF|\u4EE4\u5973"
  },
  zhangyao: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["yuanyu", "xiyan"]
  },
  tengyin: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["chenjian", "xixiu"]
  },
  zhangxuan: {
    sex: "female",
    group: "wu",
    hp: 4,
    skills: ["tongli", "shezang"]
  },
  wangtao: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["huguan", "yaopei"]
  },
  wangyue: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["huguan", "mingluan"]
  },
  zhaoyan: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["jinhui", "qingman"]
  },
  heyan: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["yachai", "qingtan"]
  },
  re_sunluyu: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["remeibu", "remumu"],
    dieAudios: ["sunluyu"]
  },
  re_dongbai: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["relianzhu", "rexiahui"],
    dieAudios: ["dongbai"]
  },
  zhoushan: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["dcmiyun", "dcdanying"]
  },
  dc_caiyang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["dcxunji", "dcjiaofeng"]
  },
  xiahoujie: {
    sex: "male",
    group: "wei",
    hp: 5,
    skills: ["liedan", "zhuangdan"],
    names: "\u590F\u4FAF|\u6770"
  },
  caoxing: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["cxliushi", "zhanwan"]
  },
  re_chunyuqiong: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["recangchu", "reliangying", "reshishou"],
    names: "\u6DF3\u4E8E|\u743C"
  },
  xingdaorong: {
    sex: "male",
    group: "qun",
    hp: 4,
    maxHp: 6,
    skills: ["xuxie"]
  },
  dc_xiahouen: {
    sex: "male",
    group: "wei",
    hp: 5,
    skills: ["chijian", "shiwu"],
    names: "\u590F\u4FAF|\u6069"
  },
  re_panfeng: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xinkuangfu"]
  },
  jiangfei: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["reshengxi", "dcshoucheng"],
    names: "\u848B|\u742C-\u8D39|\u794E"
  }
};
var character_default = characters;
export {
  character_default as default
};
