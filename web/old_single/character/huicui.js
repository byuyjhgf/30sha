import { lib, _status, get, game, ui } from "noname";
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
const cards = {};
const pinyins = {};
const skills = {
  //新杀费祎
  dcqiansu: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return player != event.player && event.player.countCards("h") > player.countCards("h");
    },
    logTarget: "player",
    async content(event, trigger, player) {
      var _a;
      const result = await player.draw({ num: 3 }).forResult();
      const target = trigger.player;
      if ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) {
        const cards2 = result.cards.filter((card) => player.getCards("h").includes(card));
        if (!(cards2 == null ? void 0 : cards2.length)) {
          return;
        }
        await player.chooseToGive({
          target,
          position: "h",
          forced: true,
          filterCard(card) {
            return get.event().cards.includes(card);
          },
          cards: cards2
        });
      }
    }
  },
  dcxingbang: {
    audio: 2,
    enable: "phaseUse",
    usable(skill, player) {
      return player.hasSkill("dcfanhuo_mark") ? 3 : 1;
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.targets[0];
      await player.draw();
      if (!(target == null ? void 0 : target.isIn()) || !player.hasGainableCards(target, "he")) {
        return;
      }
      let result;
      result = await player.chooseToGive({ forced: true, position: "he", target }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
        const card = result.cards[0];
        for (let i = 0; i < 3; i++) {
          if (!(target == null ? void 0 : target.isIn()) || !target.hasGainableCards(player, "h")) {
            return;
          }
          result = await player.gainPlayerCard({ target, forced: true, position: "h" }).forResult();
          if ((result == null ? void 0 : result.bool) && ((_b = result.links) == null ? void 0 : _b.length)) {
            const cardx = result.links[0];
            const sha = get.autoViewAs({ name: "sha", isCard: true }, "unsure");
            if (card == cardx) {
              if (player.canUse(sha, target, false, false)) {
                await player.useCard({ card: sha, targets: [target], addCount: false });
                return;
              }
            }
          }
        }
      }
    },
    ai: {
      order: 5,
      result: {
        player: 1,
        target: -1
      }
    }
  },
  dcfanhuo: {
    audio: 2,
    enable: "phaseUse",
    manualConfirm: true,
    limited: true,
    skillAnimation: true,
    animationColor: "wood",
    filter(event, player) {
      return player.hasSkill("dcxingbang", null, false, false);
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.addTempSkill(event.name + "_mark");
    },
    subSkill: {
      mark: {
        mark: true,
        charlotte: true,
        intro: {
          content: "\u672C\u56DE\u5408\u5174\u90A6\u6539\u4E3A\u51FA\u724C\u9636\u6BB5\u9650\u4E09\u6B21\uFF0C\u7136\u540E\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\u4F60\u5931\u53BB3\u70B9\u4F53\u529B"
        },
        forced: true,
        trigger: { global: "phaseEnd" },
        async content(event, trigger, player) {
          await player.loseHp(3);
        }
      }
    },
    ai: {
      combo: "dcxingbang",
      order: 13,
      result: {
        player(player) {
          var _a, _b;
          if (!player.hasSkill("dcxingbang") || ((_b = (_a = player.getStat().skill) == null ? void 0 : _a.dcxingbang) != null ? _b : 0) >= 3) return 0;
          if (player.hp + player.countCards("hs", (card) => player.canSaveCard(card, player)) < 3) return 0;
          return !player.hasUnknown() && game.hasPlayer((target) => target !== player && get.effect(target, "dcxingbang", player, player) > 0) ? 1 : -1;
        }
      }
    }
  },
  //乐曹植
  dcfuyue: {
    mod: {
      ignoredHandcard(card, player) {
        if (get.info("dcfuyue").hasFuyueTag(card)) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name === "phaseDiscard" && get.info("dcfuyue").hasFuyueTag(card)) {
          return false;
        }
      }
    },
    audio: 2,
    hiddenCard(player, name) {
      return player.hasCards("hs", (card) => card.hasGaintag(`eternal_dcfuyue_${name}`));
    },
    enable: ["chooseToUse"],
    filter(event, player) {
      return player.hasCards("hs", (card) => {
        const name = get.info("dcfuyue").getFuyueName(card);
        if (!name) {
          return false;
        }
        const vcard = get.autoViewAs({ name }, "unsure");
        return event.filterCard(vcard, player, event);
      });
    },
    viewAs(cards2, player) {
      if (cards2.length) {
        var name = get.info("dcfuyue").getFuyueName(cards2[0]), nature = null;
        if (name) {
          return { name, nature };
        }
      }
      return null;
    },
    prompt(event, player) {
      return `\u5C06\u201C\u8D4B\u201D\u724C\u5F53\u8BE5\u724C\u6240\u62E5\u6709\u7684\u4EFB\u610F\u4E00\u79CD\u724C\u540D\u4F7F\u7528`;
    },
    position: "hs",
    filterCard(card, player, event) {
      event = event || _status.event;
      const filter = event._backup.filterCard;
      const name = get.info("dcfuyue").getFuyueName(card);
      if (!name) {
        return false;
      }
      return filter(get.autoViewAs({ name }, "unsure"), player, event);
    },
    check(card) {
      const player = get.player(), name = get.info("dcfuyue").getFuyueName(card);
      if (!name) {
        return 0;
      }
      if (_status.event.type != "phase") {
        return 1;
      }
      return player.getUseValue({ name }) + 0.1;
    },
    getFuyueName(card) {
      var _a;
      const skill = `eternal_dcfuyue_`;
      let tag = (_a = card.gaintag) == null ? void 0 : _a.find((tag2) => tag2.startsWith(skill));
      if (tag) {
        return tag.slice(skill.length);
      }
      return null;
    },
    hasFuyueTag(card) {
      var _a;
      return (_a = card.gaintag) == null ? void 0 : _a.some((tag) => tag.startsWith(`eternal_dcfuyue_`));
    },
    markAsFu(card, player) {
      var _a;
      const name = lib.inpile.filter((name2) => get.type(name2) != "equip" && card.name != name2).randomGet();
      const skill = `eternal_dcfuyue_`;
      let tag = (_a = card.gaintag) == null ? void 0 : _a.find((tag2) => tag2.startsWith(skill));
      if (tag) {
        player.removeGaintag(tag, card);
      }
      if (name) {
        tag = `${skill}${name}`;
        game.addTempTag(`dcfuyue_${name}`, `\u8D4B(${get.translation(name)})`);
        player.addGaintag(card, tag);
      }
    },
    group: ["dcfuyue_start"],
    subSkill: {
      start: {
        audio: "dcfuyue",
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        filter(event, player) {
          return event.name !== "phase" || game.phaseNumber === 0;
        },
        forced: true,
        locked: true,
        async content(event, trigger, player) {
          const { markAsFu, hasFuyueTag } = get.info("dcfuyue");
          const cards2 = player.getCards("h").filter((card) => !hasFuyueTag(card));
          cards2.forEach((card) => {
            markAsFu(card, player);
          });
        }
      }
    },
    ai: {
      threaten: 1.5,
      order: 11,
      result: { player: 1 },
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag) {
        const fuCards = player.getCards("hs", (card) => get.info("dcfuyue").hasFuyueTag(card));
        let name;
        if (tag === "respondSha") {
          name = "sha";
        } else if (tag === "respondShan") {
          name = "shan";
        } else {
          return false;
        }
        return fuCards.some((card) => get.info("dcfuyue").getFuyueName(card) === name);
      }
    }
  },
  dcwenlan: {
    init(player, skill) {
      player.addSkill(skill + "_mark");
    },
    onremove(player, skill) {
      player.removeSkill(skill + "_mark");
    },
    audio: 2,
    trigger: { player: ["useCardAfter", "respondAfter"] },
    filter(event, player) {
      const evts = game.getAllGlobalHistory("everything", (evt) => ["useCard", "respond"].includes(evt.name) && evt.player == player && get.type(evt.card) != "delay", event);
      if (evts.length < 2) {
        return false;
      }
      if (evts.indexOf(event) % 2 !== 1) {
        return false;
      }
      const { isFuyueCard, getNames } = get.info("dcwenlan");
      const bool1 = isFuyueCard(event, player);
      const lastEvt = evts.at(-2);
      const bool2 = isFuyueCard(lastEvt, player);
      const names1 = getNames(event, player);
      const names2 = getNames(lastEvt, player);
      return bool1 && bool2 && names1.containsSome(...names2) || player.hasCards("h");
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      var _a;
      const evts = game.getAllGlobalHistory("everything", (evt) => ["useCard", "respond"].includes(evt.name) && evt.player == player && get.type(evt.card) != "delay", trigger);
      const { markAsFu } = get.info("dcfuyue");
      const { isFuyueCard, getNames } = get.info(event.name);
      const bool1 = isFuyueCard(trigger, player);
      const lastEvt = evts.at(-2);
      const bool2 = isFuyueCard(lastEvt, player);
      const names1 = getNames(trigger, player);
      const names2 = getNames(lastEvt, player);
      if (bool1 && bool2 && names1.containsSome(...names2)) {
        const num = names1.length + names2.length;
        const cards2 = [];
        const names = [];
        for (let i = 0; i < num; i++) {
          const card = get.cardPile2((cardx) => {
            return !cards2.includes(cardx) && !names.includes(cardx.name) && (names1.includes(cardx.name) || names2.includes(cardx.name));
          });
          if (card) {
            cards2.push(card);
            names.push(card.name);
          } else {
            continue;
          }
        }
        if (cards2.length > 0) {
          await player.gain({
            cards: cards2,
            animate: "draw"
          });
          player.getCards("h", (card) => cards2.includes(card)).forEach((card) => markAsFu(card, player));
        }
      } else if (player.hasCards("h")) {
        const result = await player.chooseCard({
          prompt: `\u6587\u6F9C\uFF1A\u9009\u62E9\u4EFB\u610F\u5F20\u624B\u724C\u6807\u8BB0\u4E3A\u201C\u8D4B\u201D\u6216\u66FF\u6362\u201C\u8D4B\u201D\u724C\u540D`,
          position: "h",
          selectCard: [1, Infinity],
          allowChooseAll: true,
          forced: true
        }).set("ai", (card) => 5 - get.value(card)).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
          for (const card of result.cards) {
            markAsFu(card, player);
          }
        }
      }
    },
    ai: {
      combo: "dcfuyue",
      threaten: 1.2
    },
    getNames(event, player) {
      var _a;
      const skill = `eternal_dcfuyue_`;
      const evtx = (_a = player.getAllHistory(
        "lose",
        (evtx2) => evtx2.getParent() === event && Object.keys(evtx2.gaintag_map).some((i) => {
          return evtx2.gaintag_map[i].some((tag) => tag.startsWith(skill));
        })
      )) == null ? void 0 : _a[0];
      if (!evtx) {
        return [];
      }
      const list = Object.keys(evtx.gaintag_map).reduce((sum, i) => {
        const tag = evtx.gaintag_map[i].find((tag2) => tag2.startsWith(skill));
        if (tag) {
          sum.add(tag.slice(skill.length));
        }
        return sum;
      }, []);
      return list.addArray([event.card.name, event.cards[0].name]);
    },
    isFuyueCard(event, player) {
      const skill = `eternal_dcfuyue_`;
      return player.hasAllHistory(
        "lose",
        (evtx) => evtx.getParent() === event && event.cards.length == 1 && Object.keys(evtx.gaintag_map).some((i) => {
          return evtx.gaintag_map[i].some((tag) => tag.startsWith(skill));
        })
      );
    },
    subSkill: {
      mark: {
        charlotte: true,
        init(player, skill) {
          const evts = game.getAllGlobalHistory("everything", (evt) => ["useCard", "respond"].includes(evt.name) && evt.player == player && get.type(evt.card) != "delay");
          if (evts.length) {
            const evt = evts.at(-1);
            const { isFuyueCard, getNames } = get.info("dcwenlan");
            const bool = isFuyueCard(evt, player);
            const names = getNames(evt, player);
            player.setStorage(skill, { bool, names }, true);
          }
        },
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        trigger: { player: ["useCard1", "respond"] },
        forced: true,
        popup: false,
        firstDo: true,
        filter(event, player) {
          return get.type(event.card) != "delay";
        },
        async content(event, trigger, player) {
          const { isFuyueCard, getNames } = get.info("dcwenlan");
          const bool = isFuyueCard(trigger, player);
          const names = getNames(trigger, player);
          player.setStorage(event.name, { bool, names }, true);
          if (bool) {
            player.addTip(
              event.name,
              `${get.translation(event.name)} ${player.getStorage(event.name, { bool: false, names: [] }).names.map((name) => get.translation(name)).join("\u3001")}`
            );
          } else {
            player.removeTip(event.name);
          }
        },
        intro: {
          content(storage = { bool: false, names: [] }, player) {
            if (storage == null ? void 0 : storage.bool) {
              return `<br><li>\u4F7F\u7528\u7684\u4E0A\u4E00\u5F20\u724C\u4E3A\u201C\u8D4B\u201D<li>\u724C\u540D\uFF1A${storage.names.map((name) => get.translation(name)).join("\u3001")}`;
            }
            return "\u5BE5\u843D\u7EB8\u4E0A\u6570\u8A00";
          }
        }
      }
    }
  },
  //木鹿大王
  dczhoufa: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      if (!player.hasCards("hes", (card) => get.type(card) != "basic")) {
        return false;
      }
      const list = get.inpileVCardList(([type, _, name, nature]) => get.is.damageCard(get.autoViewAs({ name, nature }, "unsure")));
      return list.some(([type, _, name, nature]) => {
        const vcard = get.autoViewAs({ name, nature }, "unsure");
        return event.filterCard(vcard, player, event);
      });
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList(([type, _, name, nature]) => {
          let vcard = get.autoViewAs({ name, nature }, "unsure");
          if (!get.is.damageCard(vcard)) {
            return false;
          }
          return event.filterCard(vcard, player, event);
        });
        return ui.create.dialog("\u5492\u6CD5", [list, "vcard"]);
      },
      check({ link: [type, _, name, nature] }) {
        return get.player().getUseValue(get.autoViewAs({ name, nature }, "unsure"));
      },
      backup(links, player) {
        return {
          audio: "dczhoufa",
          position: "hse",
          filterCard: (card) => get.type(card) != "basic",
          check(card) {
            return 8 - get.value(card);
          },
          viewAs: { name: links[0][2], nature: links[0][3], storage: { dczhoufa: true } },
          popname: true
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u724C\u5F53\u505A" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    group: "dczhoufa_thunder",
    subSkill: {
      thunder: {
        charlotte: true,
        trigger: {
          source: "damageBegin1"
        },
        filter(event, player) {
          var _a, _b;
          return ((_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.dczhoufa) && !event.hasNature("thunder");
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          game.setNature(trigger, "thunder");
        }
      },
      backup: {}
    },
    ai: {
      order: 1,
      result: {
        player: 1
      }
    }
  },
  dcshouqun: {
    init(player, skill) {
      player.setStorage(skill, player.maxHp, true);
    },
    onremove: true,
    derivation: "dcyuxiang",
    frequent: true,
    audio: 2,
    trigger: {
      player: "phaseDrawBegin1"
    },
    filter(event) {
      return !event.numFixed;
    },
    check(event, player) {
      return player.maxHp > 0;
    },
    async content(event, trigger, player) {
      trigger.changeToZero();
      const cards2 = get.cards(player.maxHp, true);
      await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`, true).set("isFlash", false).set("clearArena", false).set("callback", async function(event2, trigger2, player2) {
        const list = event2.cards.filter((card) => {
          if (["equip3", "equip4", "equip3_4"].includes(get.subtype(card))) {
            return true;
          } else if (get.type2(card) == "trick") {
            return true;
          }
          return ["sha", "jiu"].includes(get.name(card));
        });
        const result = await player2.chooseControl({
          choiceList: [`\u83B7\u5F97\u5176\u4E2D\u7684\u5750\u9A91\u724C\u3001\u9526\u56CA\u724C\u3001\u3010\u6740\u3011\u548C\u3010\u9152\u3011\uFF0C\u7136\u540E\u4F60\u4F53\u529B\u4E0A\u9650+1\uFF08\u4E0D\u80FD\u8D85\u8FC7\u521D\u59CB\u4E0A\u9650\uFF09`, `\u83B7\u5F97\u6240\u6709\u5C55\u793A\u724C\uFF0C\u7136\u540E\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\uFF0C\u4F60\u83B7\u5F97\u201C\u9A6D\u8C61\u201D\u4E14\u6BCF\u6B21\u53D7\u5230\u706B\u7130\u4F24\u5BB3\u540E\uFF0C\u4F53\u529B\u4E0A\u9650-1`],
          ai(event3, player3) {
            const { list: list2 } = get.event();
            if (player3.maxHp < 4) {
              return 0;
            }
            return 1;
          },
          list
        }).forResult();
        if ((result == null ? void 0 : result.control) && result.control != "cancel2") {
          if (result.index == 0) {
            const next = player2.gain(list, "gain2");
            await next;
            const { cards: cards3 } = next;
            if (player2.maxHp < player2.getStorage("dcshouqun", 6)) {
              await player2.gainMaxHp();
            }
          } else {
            await player2.gain({ cards: event2.cards, animate: "gain2" });
            await player2.addTempSkills("dcyuxiang", { player: "phaseBegin" });
            player2.addTempSkill("dcshouqun_debuff", { player: "phaseBegin" });
          }
        }
        game.broadcastAll(ui.clear);
      });
    },
    subSkill: {
      debuff: {
        charlotte: true,
        audio: "dcshouqun",
        trigger: {
          player: "damageEnd"
        },
        filter(event, player) {
          return event.hasNature("fire");
        },
        forced: true,
        async content(event, trigger, player) {
          await player.loseMaxHp();
        },
        ai: {
          neg: true,
          effect: {
            target(card, player, target) {
              if (get.tag(card, "fireDamage")) {
                return [1, -2];
              }
            }
          }
        }
      }
    }
  },
  dcyuxiang: {
    mod: {
      globalFrom(from, to, distance) {
        return distance - 2;
      }
    },
    trigger: {
      player: "useCardToPlayered"
    },
    filter(event, player) {
      if (get.distance(player, event.target) > 2) {
        return false;
      }
      return event.card.name == "sha" && !event.directHit.includes(event.target);
    },
    forced: true,
    logTarget: "target",
    async content(event, trigger, player) {
      trigger.directHit.add(trigger.target);
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        var _a;
        return ((_a = arg == null ? void 0 : arg.card) == null ? void 0 : _a.name) == "sha" && get.distance(player, arg.target) <= 2;
      }
    }
  },
  //魏讽
  dchuozhong: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filterCard: true,
    position: "h",
    check(card) {
      return 9 - get.value(card);
    },
    filter(event, player) {
      return player.hasCards("h") && game.hasPlayer((p) => p !== player && p.hasCards("he"));
    },
    filterTarget(card, player, target) {
      return player.inRange(target) && target !== player;
    },
    selectTarget: [1, Infinity],
    multiline: true,
    multitarget: true,
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      const {
        cards: [card],
        targets
      } = event;
      const type = get.type2(card);
      await player.showCards(card, `${get.translation(player)}\u53D1\u52A8\u4E86\u3016\u60D1\u4F17\u3017`);
      await game.doAsyncInOrder(targets, async (target) => {
        var _a;
        if (!game.hasPlayer((target2) => target2.hasCards("he"))) {
          return;
        }
        const result = await target.chooseCardTarget({
          prompt: `\u60D1\u4F17\uFF1A\u9009\u62E9\u4E00\u9879\uFF1A1.\u83B7\u5F97\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF1B2.\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C\uFF08\u4E0D\u9009\u62E9\u5361\u724C\u5373\u89C6\u4E3A\u8FDB\u884C\u83B7\u5F97\u724C\u64CD\u4F5C\uFF09`,
          filterCard: true,
          position: "he",
          selectCard: [0, 1],
          complexSelect: true,
          filterTarget(card2, player2, target2) {
            var _a2;
            if (target2 === player2) return false;
            if (!((_a2 = ui.selected.cards) == null ? void 0 : _a2.length)) {
              if (target2 === get.event().sourcex) {
                return false;
              }
              return target2.hasCards("he");
            }
            return target2 === get.event().sourcex;
          },
          forced: true,
          type,
          sourcex: player,
          ai1(card2) {
            const player2 = get.player();
            if (player2.countCards("he") < 3) {
              return 0;
            }
            if (get.type2(card2) === get.event().type) {
              return 6.5 - get.value(card2);
            }
            return 5 - get.value(card2);
          },
          ai2(target2) {
            var _a2;
            const player2 = get.player();
            let att = get.attitude(player2, target2);
            if ((_a2 = ui.selected.cards) == null ? void 0 : _a2.length) {
              if (att < 0 && target2 === get.event().sourcex) {
                return 0;
              }
              if (target2.hasSkillTag("nogain")) {
                att /= 9;
              }
              return 4 - att;
            }
            return -att;
          }
        }).forResult();
        if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
          const { cards: cards2, targets: targets2 } = result;
          target.line(targets2);
          if (!(cards2 == null ? void 0 : cards2.length)) {
            await target.gainPlayerCard({
              target: targets2[0],
              position: "he",
              forced: true
            });
          } else {
            await target.give(cards2, targets2[0]);
          }
        }
      });
      const otherPlayers = game.filterPlayer((p) => p !== player);
      let maxHandCount = -1;
      const playersToDiscard = [];
      for (const p of otherPlayers) {
        let handNum = p.countCards("h");
        if (handNum > maxHandCount) {
          maxHandCount = handNum;
          playersToDiscard.length = 1;
          playersToDiscard[0] = p;
        } else if (handNum === maxHandCount) {
          playersToDiscard.push(p);
        }
      }
      await game.doAsyncInOrder(playersToDiscard, async (target) => {
        await target.showHandcards();
        const hs = target.getCards("he", (card2) => get.type2(card2) === type);
        if (hs.length) {
          target.$throw(hs.length, 1e3);
          game.log(target, "\u5C06", `#y${get.cnNumber(hs.length)}\u5F20\u724C`, "\u7F6E\u4E8E\u724C\u5806\u9876");
          await target.lose({
            cards: hs,
            position: ui.cardPile,
            insert_card: true
          });
        }
      });
    },
    ai: {
      order: 9,
      result: {
        player: 1,
        target: -1
      }
    }
  },
  dczhuguo: {
    audio: 2,
    forced: true,
    trigger: {
      global: ["loseAfter", "loseAsyncAfter", "cardsGotoPileAfter"]
    },
    usable: 3,
    filter(event, player, name, target) {
      if (event.name === "cardsGotoPile") {
        return true;
      }
      if (event.name === "lose") {
        if (event.position === ui.cardPile && event.getlx !== false && event.cards2.length) {
          return true;
        }
      }
      return game.hasPlayer((target2) => {
        return target2.hasHistory("lose", (evt) => {
          var _a;
          return evt.getParent() === event && evt.position === ui.cardPile && ((_a = evt.cards2) == null ? void 0 : _a.length);
        });
      });
    },
    async content(event, trigger, player) {
      await player.draw(2, "bottom");
    }
  },
  //张世平
  dcbinji: {
    audio: 2,
    trigger: { global: "roundStart" },
    filter(event, player) {
      return true;
    },
    check: () => true,
    async content(event, trigger, player) {
      await player.draw(3);
      if (!player.hasCards("he") || !game.hasPlayer((current) => current != player)) {
        return;
      }
      const result = await player.chooseCardTarget({
        prompt: `\u9554\u6D4E\uFF1A\u4EA4\u7ED9\u81F3\u591A\u4E09\u540D\u5176\u4ED6\u89D2\u8272\u5404\u4E00\u5F20\u724C`,
        filterTarget: lib.filter.notMe,
        selectTarget: [1, 3],
        filterCard: true,
        forced: true,
        selectCard: [1, 3],
        position: "he",
        complexSelect: true,
        targetprompt() {
          const links = ui.selected.cards;
          return ["\u83B7\u5F97", get.translation(links[ui.selected.targets.length - 1])].join("<br>");
        },
        filterOk() {
          return ui.selected.cards.length == ui.selected.targets.length;
        },
        ai1(card) {
          const player2 = get.player();
          const num = game.countPlayer((current) => current != player2 && get.attitude(player2, current) > 0);
          if (ui.selected.cards.length >= num) {
            return 0;
          }
          return 1 / Math.max(0.1, get.value(card));
        },
        ai2(target) {
          const player2 = get.player();
          if (ui.selected.targets.length >= ui.selected.cards.length) {
            return 0;
          }
          let att = get.attitude(player2, target);
          if (target.hasSkillTag("nogain")) {
            att /= 9;
          }
          return Math.max(4 + att, 1);
        }
      }).forResult();
      if (result == null ? void 0 : result.bool) {
        const { cards: cards2, targets } = result;
        player.addSkill(`${event.name}_gain`);
        await game.loseAsync({
          gain_list: targets.map((target, i) => [target, cards2[i]]),
          giver: player,
          player,
          cards: cards2,
          gaintag: [event.name],
          animate: "giveAuto"
        }).setContent("gaincardMultiple");
      }
    },
    subSkill: {
      gain: {
        audio: "dcbinji",
        charlotte: true,
        forced: true,
        trigger: { global: ["loseAfter", "loseAsyncAfter", "addToExpansionAfter", "equipAfter", "addJudgeAfter", "gainAfter"] },
        getIndex(event, player) {
          return game.filterPlayer((target) => {
            var _a, _b;
            const evt = (_a = event.getl) == null ? void 0 : _a.call(event, target);
            return ((_b = evt == null ? void 0 : evt.hs) == null ? void 0 : _b.length) > 0 && Object.values(evt.gaintag_map).flat().includes("dcbinji");
          }).sortBySeat();
        },
        filter(event, player, name, target) {
          return true;
        },
        logTarget(event, player, name, target) {
          return target;
        },
        async content(event, trigger, player) {
          const {
            targets: [target]
          } = event;
          const card = get.cardPile((card2) => get.subtype(card2) == "equip1", void 0, "random");
          if (card) {
            await target.gain(card, "gain2");
          } else {
            target.chat("\u5339\u592B\u4E4B\u52C7\uFF0C\u611A\u8822\u4E4B\u81F3\uFF01");
          }
          await player.draw();
        }
      }
    }
  },
  dczangmao: {
    audio: 2,
    enable: "phaseUse",
    usable: 3,
    map: {
      discard: ["\u5F03\u7F6E\u4EFB\u610F\u5F20\u65B9\u5757\u724C\uFF0C\u7136\u540E\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u968F\u673A\u83B7\u5F97\u7B49\u91CF\u5F20\u5750\u9A91\u724C", () => get.player().countDiscardableCards(get.player(), "he", { suit: "diamond" })],
      give: ["\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u65B9\u5757\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u5176\u88C5\u5907\u533A\u4E00\u5F20\u5750\u9A91\u724C", () => get.player().countCards("he", { suit: "diamond" })],
      equip: ["\u5C06\u4E00\u5F20\u5750\u9A91\u724C\u7F6E\u5165\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\uFF0C \u7136\u540E\u5176\u4EA4\u7ED9\u4F60\u4E24\u5F20\u624B\u724C", () => get.player().countCards("he", (card) => ["equip3", "equip4", "equip3_4"].includes(get.subtype(card)))]
    },
    chooseButton: {
      dialog(event, player) {
        const map = get.info("dczangmao").map;
        const keys = Object.keys(map);
        return ui.create.dialog("\u9A75\u8D38\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879", [keys.map((key) => [key, map[key][0]]), "textbutton"], "hidden");
      },
      filter(button) {
        const map = get.info("dczangmao").map;
        return map[button.link][1]();
      },
      check(button) {
        return Math.random();
      },
      backup(links, player) {
        return {
          audio: "dczangmao",
          position: "he",
          ...links[0] == "discard" ? {} : { lose: false, discard: false, delay: false },
          check(card) {
            return 6 - get.value(card);
          },
          ...{
            discard: {
              filterCard(card, player2) {
                return get.suit(card) == "diamond" && lib.filter.cardDiscardable(card, player2, "dczangmao");
              },
              selectCard: [1, Infinity],
              async content(event, trigger, player2) {
                const { cards: cards2 } = event;
                const gain = [];
                while (gain.length < cards2.length) {
                  const card = get.cardPile((card2) => ["equip3", "equip4", "equip3_4"].includes(get.subtype(card2)) && !gain.includes(card2), void 0, "random");
                  if (card) {
                    gain.push(card);
                  } else {
                    break;
                  }
                }
                if (gain.length) {
                  await player2.gain(gain, "gain2");
                } else {
                  player2.chat("\u585E\u7FC1\u5931\u9A6C\uFF0C\u7109\u77E5\u975E\u798F");
                }
              }
            },
            give: {
              filterCard: { suit: "diamond" },
              filterTarget: lib.filter.notMe,
              async content(event, trigger, player2) {
                const { cards: cards2, target } = event;
                await player2.give(cards2, target);
                if (target.countGainableCards(player2, "e", (card) => ["equip3", "equip4", "equip3_4"].includes(get.subtype(card)))) {
                  await player2.gainPlayerCard(target, "e", true).set("filterButton", (button) => ["equip3", "equip4", "equip3_4"].includes(get.subtype(button.link)));
                } else {
                  player2.chat("\u5176\u771F\u65E0\u9A6C\u90AA\uFF1F");
                }
              },
              ai: {
                result: {
                  target: 1
                }
              }
            },
            equip: {
              filterCard(card, player2) {
                return ["equip3", "equip4", "equip3_4"].includes(get.subtype(card));
              },
              filterTarget(card, player2, target) {
                return target != player2 && target.canEquip(ui.selected.cards[0], true);
              },
              async content(event, trigger, player2) {
                const { cards: cards2, target } = event;
                player2.$giveAuto(cards2, target, false);
                await target.equip(cards2[0]);
                const cardsx = target.getGainableCards(player2, "h");
                if (cardsx == null ? void 0 : cardsx.length) {
                  await target.chooseToGive({
                    target: player2,
                    position: "h",
                    selectCard: 2,
                    forced: true
                  });
                } else {
                  player2.chat("\u5176\u771F\u4E0D\u77E5\u9A6C\u4E5F\uFF01");
                }
              },
              ai: {
                result: {
                  target: -1
                }
              }
            }
          }[links[0]]
        };
      },
      prompt(links, player) {
        return `\u9A75\u8D38\uFF1A${get.info("dczangmao").map[links[0]][0]}`;
      }
    },
    subSkill: {
      backup: {}
    },
    ai: {
      order: 6,
      result: {
        player: 1
      }
    }
  },
  //马邈
  dczhangguan: {
    audio: 2,
    trigger: {
      global: "phaseBegin"
    },
    async cost(event, trigger, player) {
      const num = player.countCards("h") - player.hp;
      if (num > 0) {
        event.result = await player.chooseToDiscard(get.prompt2(event.skill), "h", num).set("ai", (card) => {
          if (get.event().eff) {
            return 10 - get.value(card);
          }
          return 0;
        }).set(
          "eff",
          (() => {
            const target = _status.currentPhase;
            if (!(target == null ? void 0 : target.countGainableCards(player, "he"))) {
              return false;
            }
            const eff = get.effect(target, { name: "shunshou_copy2" }, player, player);
            if (eff < 0 || get.attitude(player, target) > 0) {
              return false;
            }
            const bonos = player.hasSkill("dccongfeng") ? 3 : 6;
            return eff > Math.sqrt(num) * bonos;
          })()
        ).set("chooseonly", true).forResult();
      } else {
        event.result = await player.chooseBool({
          prompt: get.prompt2(event.skill),
          ai() {
            const player2 = get.player(), target = _status.currentPhase;
            if (player2.isDamaged()) return true;
            if ((target == null ? void 0 : target.isIn()) && get.attitude(player2, target) < 0) return true;
            return false;
          }
        }).forResult();
      }
    },
    async content(event, trigger, player) {
      var _a;
      const count = player.countCards("h");
      if (count < player.hp) {
        await player.drawTo(player.hp);
      }
      if ((_a = event.cards) == null ? void 0 : _a.length) {
        await player.modedDiscard(event.cards);
      }
      const num = player.countCards("h") - count;
      if (num <= 0) {
        await player.recover();
        const target = _status.currentPhase;
        const position = player == target ? "e" : "he";
        if ((target == null ? void 0 : target.isIn()) && target.hasGainableCards(player, position)) {
          await player.gainPlayerCard({ target, position, forced: true });
        }
      }
    },
    subSkill: {
      effect: {
        trigger: {
          global: "useCard"
        },
        charlotte: true,
        filter(event, player) {
          if (event.player == player) {
            return false;
          }
          const evts = game.getGlobalHistory("useCard", (evt) => evt.player != player);
          return (evts == null ? void 0 : evts.length) > 0 && get.color(event.card) == get.color(evts[0].card);
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          trigger.directHit.add(player);
        }
      }
    }
  },
  dccongfeng: {
    audio: 2,
    trigger: {
      global: ["gainAfter", "loseAsyncAfter"]
    },
    getIndex(event, player) {
      if (!event.getl || !event.getg) {
        return [];
      }
      const list = [], gains = event.getg(player), loses = event.getl(player).cards2;
      game.filterPlayer((current) => {
        const gains2 = event.getg(current), loses2 = event.getl(current).cards2;
        if (current == player) {
          return false;
        }
        if (gains2.length && loses.length && gains2.containsSome(...loses)) {
          list.add([current, player]);
        }
        if (gains.length && loses2.length && loses2.containsSome(...gains)) {
          list.add([player, current]);
        }
        return true;
      });
      return list;
    },
    filter(event, player, name, list) {
      if (event.getParent().name == "dccongfeng") {
        return false;
      }
      const [gain, lose] = list;
      return lose.countGainableCards(gain, "he");
    },
    async cost(event, trigger, player) {
      const [gain, lose] = event.indexedData;
      event.result = await gain.chooseBool(get.prompt(event.skill, lose, gain), "\u968F\u673A\u83B7\u5F97\u5176\u4E00\u5F20\u724C").set("choice", get.effect(lose, { name: "shunshou_copy2" }, gain, gain) > 0).forResult();
    },
    logTarget(event, player, name, list) {
      return list.find((current) => current != player);
    },
    async content(event, trigger, player) {
      const [gain, lose] = event.indexedData;
      const cards2 = lose.getGainableCards(gain, "he");
      if (cards2 == null ? void 0 : cards2.length) {
        await gain.gain(cards2.randomGets(1), "giveAuto");
      }
    }
  },
  //吉吉国王
  dczouyi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    selectTargetAI(event, player) {
      let cache = _status.event.getTempCache("dczouyi", "results");
      if (Array.isArray(cache)) {
        return cache;
      }
      let allPlayers = game.filterPlayer((current) => current != player), startNums = allPlayers.map((current) => current.countCards("h")), num = player.countCards("h");
      let draw = 0, discard = 0, all = 0;
      allPlayers.forEach((current, index) => {
        let countA = 1, countB = 1;
        for (let i = 0; i < startNums.length; i++) {
          let numx = startNums[i];
          if ((i != index || current.countCards("e")) && numx == num + 2 || i == index && num + 3 == numx) {
            countA++;
          }
          if (i != index && numx == num - 1 || i == index && num - 3 == numx) {
            countB++;
          }
        }
        allPlayers.forEach((current2, index2) => {
          let nums = startNums.slice(0), numx = num + 1, countC = 1;
          nums[index] -= 1;
          nums[index2] += 2;
          nums.forEach((value) => {
            if (value == numx) {
              countC++;
            }
          });
          if (countC > all) {
            all = countC;
          }
        });
        if (countA > draw) {
          draw = countA;
        }
        if (countB > discard) {
          discard = countB;
        }
      });
      event.putTempCache("dczouyi", "results", [draw, discard, all]);
      return [draw, discard, all];
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog(`###\u8BF9\u8BAE###${get.translation("dczouyi_info")}`, [
          [
            ["draw", "\u4F60\u6478\u4E24\u5F20\u724C\u5E76\u53EF\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C"],
            ["discard", "\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478\u4E24\u5F20\u724C"]
          ],
          "textbutton"
        ]);
      },
      filter(button, player) {
        if (button.link == "discard") {
          return player.countDiscardableCards(player, "he");
        }
        return true;
      },
      check(button) {
        const player = get.player(), results = get.info("dczouyi").selectTargetAI(get.event(), player);
        if (results.minBy((i) => i) == results[["draw", "discard"].indexOf(button.link)]) {
          return 0;
        }
        return 1;
      },
      select: [1, 2],
      backup(links, player) {
        return {
          audio: "dczouyi",
          links,
          async content(event, trigger, player2) {
            var _a, _b;
            const { links: links2 } = get.info(event.name);
            if (links2.includes("draw")) {
              await player2.draw(2);
              if (game.hasPlayer((target) => target.countDiscardableCards(player2, "he") && target != player2)) {
                const result = await player2.chooseTarget(`\u8BF9\u8BAE\uFF1A\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C`, (card, player3, target) => {
                  return target.countDiscardableCards(player3, "he") && target != player3;
                }).set("ai", (target) => {
                  const { player: player3, readyToDiscard: bool } = get.event(), num2 = player3.countCards("h") - (bool ? 1 : 0), numx = target.countCards("h");
                  let eff = get.effect(target, { name: "guohe_copy2" }, player3, player3);
                  if (numx == num2 && target.countCards("e") || numx == num2 + 1) {
                    eff *= 3;
                  }
                  return eff;
                }).set("readyToDiscard", links2.includes("discard")).forResult();
                if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
                  const target = result.targets[0];
                  player2.line(target, "yellow");
                  await player2.discardPlayerCard(target, "he", true);
                }
              }
            }
            if (links2.includes("discard")) {
              await player2.chooseToDiscard("he", true);
              const result = await player2.chooseTarget(`\u8BF9\u8BAE\uFF1A\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478\u4E24\u5F20\u724C`, lib.filter.notMe).set("ai", (target) => {
                const player3 = get.player(), num2 = player3.countCards("h"), numx = target.countCards("h") + 2;
                let eff = get.effect(target, { name: "wuzhong" }, player3, player3);
                if (num2 == numx) {
                  eff *= 3;
                }
                return eff;
              }).forResult();
              if ((_b = result == null ? void 0 : result.targets) == null ? void 0 : _b.length) {
                const target = result.targets[0];
                player2.line(target, "green");
                await target.draw(2);
              }
            }
            const num = game.countPlayer((target) => target.countCards("h") == player2.countCards("h"));
            if (num <= 0) {
              return;
            }
            player2.addMark("dcyanxi", num, false);
            if (player2.isDamaged()) {
              await player2.recover(num);
            }
          }
        };
      },
      prompt(links, player) {
        const map = {
          draw: "\u4F60\u6478\u4E24\u5F20\u724C\u5E76\u53EF\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C",
          discard: "\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478\u4E24\u5F20\u724C"
        };
        return `###\u8BF9\u8BAE\uFF1A\u662F\u5426\u6267\u884C\u4E0B\u5217\u9009\u9879\uFF1F###${links.map((type) => map[type]).join("<br>")}`;
      }
    },
    ai: {
      order(item, player) {
        if (!player) {
          return 1;
        }
        let results = lib.skill.dczouyi.selectTargetAI(get.event(), player);
        return results.maxBy((i) => i) * 3;
      },
      result: {
        player: 1
      }
    },
    subSkill: {
      backup: {}
    }
  },
  dcyanxi: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      const card = get.autoViewAs({ name: "sha", isCard: true, storage: { dcyanxi: true } });
      return event.player != player && player.countMark("dcyanxi") > 0 && player.canUse(card, event.player, false, false);
    },
    logTarget: "player",
    check(event, player) {
      const card = get.autoViewAs({ name: "sha", isCard: true, storage: { dcyanxi: true } });
      return get.effect(event.player, card, player, player) > 0;
    },
    async content(event, trigger, player) {
      const target = trigger.player, card = get.autoViewAs({ name: "sha", isCard: true, storage: { dcyanxi: true } });
      let isFirst = true;
      player.addTempSkill("dcyanxi_jueqing");
      while (player.countMark(event.name) > 0 && player.canUse(card, target, false, false) && target.isIn()) {
        if (isFirst) {
          isFirst = false;
        } else {
          player.logSkill(event.name, target);
        }
        player.removeMark(event.name, 1, false);
        await player.useCard(card, target, false);
      }
      player.removeSkill("dcyanxi_jueqing");
    },
    intro: {
      content: "\u8FD8\u53EF\u4EE5\u53D1\u52A8#\u6B21"
    },
    ai: {
      combo: "dczouyi"
    },
    subSkill: {
      jueqing: {
        trigger: {
          source: "damageBefore"
        },
        charlotte: true,
        filter(event, player) {
          var _a, _b;
          return (_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.dcyanxi;
        },
        direct: true,
        async content(event, trigger, player) {
          trigger.cancel();
          trigger.player.loseHp(trigger.num);
        },
        ai: {
          jueqing: true
        }
      }
    }
  },
  //新杀诸葛均
  dcgengdu: {
    audio: 2,
    trigger: {
      player: "phaseUseBegin"
    },
    frequent: true,
    async content(event, trigger, player) {
      const cards2 = get.cards(4);
      await game.cardsGotoOrdering(cards2);
      await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u8015\u8BFB\u3011`);
      const list = ["red", "black"];
      const result = await player.chooseControl(list).set("prompt", "\u8015\u8BFB\uFF1A\u9009\u62E9\u4E00\u79CD\u989C\u8272\u7684\u724C\u83B7\u5F97").set(
        "choiceList",
        list.map((i) => {
          const colors = cards2.filter((card) => get.color(card) == i);
          return `${get.translation(i)}\uFF1A${colors.length ? get.translation(colors) : "\u7A7A\u6C14"}`;
        })
      ).set("ai", () => {
        return get.event().results;
      }).set(
        "results",
        (() => {
          let count = (color2) => cards2.filter((card) => get.color(card) == color2);
          let results = list.sort((a, b) => count(b) - count(a));
          return results[0];
        })()
      ).forResult();
      const color = result.control, gains = cards2.filter((card) => get.color(card) == color);
      if (gains == null ? void 0 : gains.length) {
        await player.gain(gains, "gain2");
      }
      if (["red", "black"].includes(color)) {
        player.addTempSkill(`dcgengdu_${color}`, "phaseChange");
        player.setStorage(`dcgengdu_${color}`, cards2.length - gains.length, true);
      }
    },
    subSkill: {
      red: {
        enable: "chooseToUse",
        charlotte: true,
        filter(event, player) {
          const list = event.dcgengduList;
          return list.length && player.countCards("hes", { color: "red" });
        },
        usable(skill, player) {
          return player.getStorage(skill, 0);
        },
        onChooseToUse(event) {
          if (game.online || event.dcgengduList) {
            return;
          }
          const player = event.player;
          let list = lib.inpile.filter((i) => {
            if (get.type(i) != "trick") {
              return false;
            }
            if (event && !event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) {
              return false;
            }
            return true;
          });
          game.checkGlobalHistory("useCard", (evt) => {
            if (list.includes(evt.card.name)) {
              list.remove(evt.card.name);
            }
          });
          event.set("dcgengduList", list);
        },
        chooseButton: {
          dialog(event, player) {
            const list = event.dcgengduList;
            return ui.create.dialog("\u8015\u8BFB", [list, "vcard"]);
          },
          check(button) {
            if (get.event().getParent().type != "phase") {
              return 1;
            }
            return get.player().getUseValue({ name: button.link[2] });
          },
          prompt(links, player) {
            return "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u4F5C\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528";
          },
          backup(links, player) {
            return {
              audio: "dcgengdu",
              filterCard(card, player2) {
                return get.color(card) === "red";
              },
              popname: true,
              check(card) {
                return 6 - get.value(card);
              },
              position: "hes",
              viewAs: { name: links[0][2] }
            };
          }
        },
        hiddenCard(player, name) {
          const skill = "dcgengdu_red";
          const count = player.stat[player.stat.length - 1].skill[skill] || 0;
          if (count >= get.info(skill).usable(skill, player)) {
            return false;
          }
          return player.hasCard((card) => {
            if (_status.connectMode && get.position(card) === "h") {
              return true;
            }
            return get.color(card) === "red";
          }, "hes");
        },
        ai: {
          fireAttack: true,
          skillTagFilter(player) {
            if (!player.countCards("hse", { color: "red" })) {
              return false;
            }
          },
          order: 1,
          result: {
            player(player) {
              if (_status.event.dying) {
                return get.attitude(player, _status.event.dying);
              }
              return 1;
            }
          }
        },
        intro: {
          content: "\u672C\u9636\u6BB5\u9650$\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u4F5C\u672C\u56DE\u5408\u672A\u88AB\u4F7F\u7528\u8FC7\u7684\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528"
        },
        onremove: true
      },
      black: {
        audio: "dcgengdu",
        trigger: {
          player: "useCardAfter"
        },
        usable(skill, player) {
          return player.getStorage(skill, 0);
        },
        filter(event, player) {
          if (!player.getStorage("dcgengdu_black", 0)) {
            return false;
          }
          return get.color(event.card) == "black";
        },
        forced: true,
        locked: false,
        charlotte: true,
        async content(event, trigger, player) {
          const next = player.draw(2);
          next.gaintag.add("dcgengdu");
          await next;
          player.addTempSkill("dcgengdu_mark");
        },
        intro: {
          content: "\u672C\u9636\u6BB5\u9650$\u6B21\uFF0C\u4F60\u4F7F\u7528\u9ED1\u8272\u724C\u540E\u6478\u4E24\u5F20\u724C\uFF0C\u8FD9\u4E9B\u724C\u672C\u56DE\u5408\u65E0\u6CD5\u4F7F\u7528\u6216\u6253\u51FA\u4E14\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650"
        },
        onremove: true
      },
      mark: {
        charlotte: true,
        locked: true,
        onremove(player) {
          player.removeGaintag("dcgengdu");
        },
        mod: {
          ignoredHandcard(card, player) {
            if (card.hasGaintag("dcgengdu")) {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name == "phaseDiscard" && card.hasGaintag("dcgengdu")) {
              return false;
            }
          },
          cardEnabled(card, player) {
            var _a;
            if ((_a = card.cards) == null ? void 0 : _a.some((i) => i.hasGaintag("dcgengdu"))) {
              return false;
            }
          },
          cardRespondable(card, player) {
            var _a;
            if ((_a = card.cards) == null ? void 0 : _a.some((i) => i.hasGaintag("dcgengdu"))) {
              return false;
            }
          },
          cardSavable(card, player) {
            var _a;
            if ((_a = card.cards) == null ? void 0 : _a.some((i) => i.hasGaintag("dcgengdu"))) {
              return false;
            }
          }
        }
      },
      red_backup: {}
    }
  },
  dcgumai: {
    audio: 2,
    trigger: {
      player: "damageBegin3",
      source: "damageBegin1"
    },
    round: 1,
    filter(event, player) {
      return player.countCards("h");
    },
    check(event, player, name) {
      const { card } = event;
      if (name == "damageBegin3") {
        const effect2 = get.damageEffect(player, event.source, player, event.nature);
        const canFilterDamage2 = player.hasSkillTag("filterDamage", null, {
          player: event.source,
          card: event.card
        });
        if (canFilterDamage2) return false;
        return effect2 < 0;
      }
      const effect = get.damageEffect(event.player, player, player, event.nature);
      const canFilterDamage = event.player.hasSkillTag("filterDamage", null, {
        player,
        card
      });
      if (canFilterDamage) return false;
      return effect > 0;
    },
    prompt2(event, player, name) {
      const target = event.player;
      const { source } = event;
      return `${player == target ? "\u4F60" : get.translation(target)}\u5373\u5C06\u53D7\u5230${source ? `\u6765\u81EA${player == source ? "\u4F60" : get.translation(source)}` : "\u65E0\u6765\u6E90"}\u7684${event.num}\u70B9\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u4EE4\u6B64\u4F24\u5BB3${name == "damageBegin1" ? "+" : "-"}1`;
    },
    async content(event, trigger, player) {
      const suit = get.suit(player.getCards("h")[0], player), bool = player.getCards("h").every((card) => get.suit(card, player) == suit);
      await player.showHandcards(`${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u5B64\u8109\u3011`);
      if (event.triggername == "damageBegin1") {
        trigger.num++;
        player.popup(" +1 ", "fire");
        game.log(player, "\u4EE4\u6B64\u4F24\u5BB3+1");
      } else {
        trigger.num--;
        player.popup(" -1 ", "water");
        game.log(player, "\u4EE4\u6B64\u4F24\u5BB3-1");
      }
      if (bool) {
        const result = await player.chooseToDiscard("h", "\u5B64\u8109\uFF1A\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u91CD\u7F6E\u3010\u5B64\u8109\u3011").set("ai", (card) => {
          const { goon } = get.event();
          if (!goon) {
            return 0;
          }
          return 7 - get.value(card);
        }).set("goon", player.storage[`${event.name}_roundcount`]).forResult();
        if (result == null ? void 0 : result.bool) {
          player.refreshSkill(event.name);
        }
      }
    }
  },
  //新杀向宠
  dcguying: {
    getNum(player) {
      const history = player.getAllHistory("useSkill", (evt) => evt.skill == "dcguying");
      let count = 1;
      for (let i = history.length - 1; i >= 0; i--) {
        const record = history[i];
        if (record["dcguying_mark"] === true) {
          count++;
        } else {
          break;
        }
      }
      return count;
    },
    init(player, skill) {
      const num = get.info(skill).getNum(player);
      player.setStorage(skill, num, true);
      player.addTip(skill, `${get.translation(skill)} ${player.getStorage(skill)}`);
    },
    onremove(player, skill) {
      delete player.storage[skill];
      player.removeTip(skill);
    },
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      const num = get.info(event.skill).getNum(player);
      player.setStorage(event.skill, num, true);
      player.addTip(event.skill, `${get.translation(event.skill)} ${player.getStorage(event.skill)}`);
      event.result = await player.chooseTarget(get.prompt(event.skill), [1, num], `\u4EE4\u81F3\u591A${get.cnNumber(num)}\u540D\u89D2\u8272\u83B7\u5F97\u4EE5\u4E0B\u6548\u679C\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u524D\uFF1A\u4E0B\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u6478\u4F53\u529B\u4E0A\u9650\u5F20\u724C\uFF08\u81F3\u591A\u6478\u4E94\u5F20\uFF09\uFF0C\u7136\u540E\u5C06X\u5F20\u624B\u724C\u4EA4\u7ED9\u4F60\uFF08X\u4E3A\u5176\u624B\u724C\u6570\u51CF\u4F53\u529B\u4E0A\u9650\uFF09\u3002\u82E5\u5728\u6B64\u671F\u95F4\u6B64\u6548\u679C\u672A\u89E6\u53D1\uFF0C\u4F60\u4E0B\u6B21\u53D1\u52A8\u3016\u56FA\u8425\u3017\u53EF\u4EE5\u591A\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002`).set("ai", (target) => get.attitude(get.player(), target) / target.hp).forResult();
    },
    async content(event, trigger, player) {
      const history = player.getAllHistory("useSkill", (evt) => evt.skill == event.name);
      if (history.length) {
        history[history.length - 1][event.name + "_mark"] = true;
      }
      const targets = event.targets, skill = event.name + "_effect";
      player.addTempSkill(skill, { player: "phaseJieshuBegin" });
      player.markAuto(skill, targets);
    },
    intro: { content: "\u5F53\u524D\u3010\u56FA\u8425\u3011\u89D2\u8272\u6570\u4E0A\u9650\uFF1A#" },
    subSkill: {
      effect: {
        charlotte: true,
        onremove(player, skill) {
          delete player.storage[skill];
          lib.skill.dcguying.init(player, "dcguying");
        },
        marktext: "\u8425",
        intro: { content: "$\u4E0B\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u6478\u4F53\u529B\u4E0A\u9650\u5F20\u724C\uFF08\u81F3\u591A\u6478\u4E94\u5F20\uFF09\uFF0C\u7136\u540E\u5C06\u8D85\u51FA\u4F53\u529B\u4E0A\u9650\u7684\u624B\u724C\u4EA4\u7ED9\u4F60" },
        audio: "dcguying",
        trigger: { global: "damageEnd" },
        filter(event, player) {
          return event.num > 0 && player.getStorage("dcguying_effect").includes(event.player);
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          const history = player.getAllHistory("useSkill", (evt) => evt.skill == "dcguying");
          if (history.length) {
            history[history.length - 1]["dcguying_mark"] = false;
          }
          lib.skill.dcguying.init(player, "dcguying");
          const target = trigger.player;
          player.unmarkAuto(event.name, target);
          if (!player.getStorage(event.name).length) {
            player.removeSkill(event.name);
          }
          await target.draw(Math.min(5, target.maxHp));
          const num = target.countCards("h") - target.maxHp;
          if (num > 0 && target != player) {
            await target.chooseToGive(`\u56FA\u8425\uFF1A\u5C06${get.cnNumber(num)}\u5F20\u624B\u724C\u4EA4\u7ED9${get.translation(player)}`, player, num, true).set("ai", (card) => {
              return (get.event().goon > 0 ? 8 : 6) - get.value(card);
            }).set("goon", get.attitude(target, player));
          }
        }
      }
    }
  },
  dcmuzhen: {
    audio: 2,
    enable: "phaseUse",
    onChooseToUse(event) {
      if (game.online) {
        return;
      }
      const count = event.player.getHistory("useSkill", (evt) => evt.skill == "dcmuzhen" && evt.event.getParent("phaseUse") === event.getParent()).length + 1;
      event.set("dcmuzhen_count", count);
    },
    filter(event, player) {
      const types = player.getCards("he").map((card) => get.type2(card)).unique(), count = event.dcmuzhen_count;
      return types.length > 0 && types.some((type) => !player.getStorage("dcmuzhen_used").includes(type) && player.countCards("he", (card) => get.type2(card, player) == type) >= count);
    },
    filterTarget: lib.filter.notMe,
    filterCard(card, player) {
      const selected = ui.selected.cards, type = get.type2(card, player), bool = !player.getStorage("dcmuzhen_used").includes(type);
      if (!selected.length) {
        return bool;
      }
      return get.type2(selected[0], player) == type && bool;
    },
    selectCard() {
      const count = get.event().dcmuzhen_count;
      return count;
    },
    position: "he",
    complexCard: true,
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      var _a;
      const cards2 = event.cards, num = cards2.length, type = get.type2(cards2[0], player), target = event.targets[0], str = get.translation(target);
      player.addTempSkill(event.name + "_used", ["phaseChange", "phaseAfter"]);
      player.markAuto(event.name + "_used", type);
      await player.give(cards2, target);
      const list = [`\u4EE4${str}\u5F03\u7F6E\u7B49\u91CF\u5176\u4ED6\u7C7B\u578B\u7684\u724C`, `\u83B7\u5F97${str}\u573A\u4E0A\u7B49\u91CF\u7684\u724C`, `\u4EE4${str}\u5C55\u793A\u724C\u5806\u9876\u7B49\u91CF\u7684\u724C\uFF0C\u5E76\u83B7\u5F97\u5176\u4E2D\u7C7B\u578B\u76F8\u540C\u7684\u724C`], controls = [1, 2, 3].map((num2) => "\u9009\u9879" + (num2 == 2 ? "\u4E8C" : get.cnNumber(num2)));
      if (!target.countGainableCards(player, "ej")) {
        list[1] = `<span style="opacity:0.5; ">${list[1]}</span>`;
        controls.remove(controls[1]);
      }
      const result = await player.chooseControl(controls).set("choiceList", list).set("prompt", `\u7766\u9635\uFF1A\u4EE4${str}\u6267\u884C\u4E00\u9879`).set("ai", () => {
      }).forResult();
      if (!(result == null ? void 0 : result.control)) {
        return;
      }
      if (result.control == "\u9009\u9879\u4E00") {
        const resultx = await target.chooseToDiscard(`\u7766\u9635\uFF1A\u8BF7\u5F03\u7F6E${num}\u5F20\u7C7B\u578B\u4E0D\u4E3A${get.translation(type)}\u7684\u724C`, "he", num, true, (card) => {
          var _a2;
          return (_a2 = get.event().cardsx) == null ? void 0 : _a2.includes(card);
        }).set(
          "cardsx",
          target.getCards("he", (card) => get.type2(card, target) != type)
        ).forResult();
        if (((_a = resultx == null ? void 0 : resultx.cards) == null ? void 0 : _a.length) < num) {
          await target.showHandcards();
        }
      } else if (result.control == "\u9009\u9879\u4E8C") {
        await player.gainPlayerCard(target, "ej", num, true);
      } else if (result.control == "\u9009\u9879\u4E09") {
        const cardsx = get.cards(num, true);
        await target.showCards(cardsx);
        const gain = cardsx.filter((card) => get.type(card, false) === type);
        if (gain.length) {
          await target.gain(gain, "gain2");
        }
      }
    },
    subSkill: {
      used: {
        onremove: true,
        charlotte: true,
        intro: {
          content: "\u5DF2\u4EA4\u51FA\u8FC7<span class=thundertext>$</span>"
        }
      }
    }
  },
  //新杀夏侯玄
  dcboxuan: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      var _a, _b, _c;
      if (!((_a = event.targets) == null ? void 0 : _a.length) || !((_b = event.cards) == null ? void 0 : _b.length)) {
        return false;
      }
      if (!((_c = event.targets) == null ? void 0 : _c.some((target) => target != player)) && !player.storage.dcboxuan) {
        return false;
      }
      return player.hasHistory("lose", (evt) => {
        var _a2, _b2;
        const evtx = evt.relatedEvent || evt.getParent();
        if (evtx != event) {
          return false;
        }
        return (_b2 = (_a2 = evt.getl(player)) == null ? void 0 : _a2.hs) == null ? void 0 : _b2.length;
      });
    },
    frequent: true,
    check: () => true,
    async content(event, trigger, player) {
      const cards2 = get.bottomCards(3, true);
      await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u535A\u7384\u3011`).set("log", (cards3, player2) => [player2, "\u5C55\u793A\u4E86\u724C\u5806\u5E95\u7684", cards3]);
      const list = ["cardNameLength", "suit", "type2"].map((attri) => cards2.some((card) => get[attri](trigger.card) == get[attri](card)));
      if (list[0]) {
        await player.draw();
      }
      if (list[1] && game.hasPlayer((target) => {
        return target.countDiscardableCards(player, "he") && target != player;
      })) {
        const result = await player.chooseTarget(`\u535A\u7384\uFF1A\u4F60\u53EF\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C`, (card, player2, target) => {
          return target.countDiscardableCards(player2, "he") && target != player2;
        }).set("ai", (target) => get.effect(target, { name: "guohe_copy2" }, get.player(), get.player())).forResult();
        if (result == null ? void 0 : result.targets) {
          player.line(result.targets);
          await player.discardPlayerCard(result.targets[0], "he", true);
        }
      }
      if (list[2] && cards2.some((card) => player.hasUseTarget(card, true, true))) {
        const result = await player.chooseCardButton(`\u535A\u7384\uFF1A\u4F60\u53EF\u4EE5\u4F7F\u7528\u4E00\u5F20\u5C55\u793A\u724C`, cards2).set("filterButton", (button) => get.player().hasUseTarget(button.link, true, true)).set("ai", (button) => get.player().getUseValue(button.link)).forResult();
        if (result == null ? void 0 : result.links) {
          const card = result.links[0];
          if (player.hasUseTarget(card, true, true)) {
            await player.chooseUseTarget(card);
          }
        }
      }
    }
  },
  dcboxuan_rewrite: {
    //空技能，博玄修改后
  },
  dcyizheng: {
    audio: 2,
    trigger: { player: ["phaseBegin"] },
    filter(event, player) {
      return player.hasCards("h") && game.hasPlayer((target) => {
        return target != player && target.hasCards("h");
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), [1, Infinity], (card, player2, target) => {
        return target != player2 && target.hasCards("h");
      }).set("ai", (target) => {
        if (player.hp == 1) {
          return 0;
        }
        return -get.attitude(get.player(), target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const targets = [player].concat(event.targets).sortBySeat();
      let showEvent = player.chooseCardOL(targets, "\u8BAE\u653F\uFF1A\u8BF7\u9009\u62E9\u8981\u5C55\u793A\u7684\u724C", true).set("ai", function(card) {
        return -get.value(card);
      }).set("source", player);
      showEvent.aiCard = function(target) {
        const hs = target.getCards("h");
        return { bool: true, cards: [hs.randomGet()] };
      };
      showEvent._args.remove("glow_result");
      const result = await showEvent.forResult();
      const cards2 = [];
      for (var i = 0; i < targets.length; i++) {
        cards2.push(result[i].cards[0]);
      }
      await player.showCards(cards2, `${get.translation(player)} \u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`, false).set("multipleShow", true).set("customButton", (button) => {
        const target = get.owner(button.link);
        if (target) {
          button.node.gaintag.innerHTML = target.getName();
        }
      }).set("delay_time", targets.length * 1.5);
      if (cards2.map((card) => get.type2(card)).unique().length == 1) {
        player.popup("\u6D17\u5177");
        const result2 = await player.chooseTarget(true).set("createDialog", [`\u8BAE\u653F\uFF1A\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u8FD9\u4E9B\u724C`, cards2]).set("ai", (target) => get.attitude(get.player(), target)).forResult();
        if (result2 == null ? void 0 : result2.targets) {
          const target = result2.targets[0];
          player.line(target);
          let gainEvent = target.gain(cards2);
          gainEvent.set(
            "givers",
            targets.filter((i2) => i2 != target)
          );
          gainEvent.set("animate", function(event2) {
            const player2 = event2.player, cards3 = event2.cards, givers = event2.givers;
            for (let i2 = 0; i2 < givers.length; i2++) {
              givers[i2].$give(cards3[i2], player2);
            }
            return 500;
          });
          await gainEvent;
        }
      } else {
        player.popup("\u676F\u5177");
        await game.loseAsync({
          lose_list: targets.map((target, index) => {
            return [target, [cards2[index]]];
          }),
          discarder: player
        }).setContent("discardMultiple");
      }
    }
  },
  dcguilin: {
    audio: 2,
    derivation: ["dcboxuan_rewrite"],
    limited: true,
    unique: true,
    skillAnimation: true,
    animationColor: "thunder",
    enable: "phaseUse",
    trigger: { player: "dying" },
    filter(event, player) {
      if (event.name == "dying") {
        return player.isDying();
      }
      return true;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.recoverTo(player.maxHp);
      await player.removeSkills("dcyizheng");
      if (player.hasSkill("dcboxuan", null, null, false)) {
        player.storage.dcboxuan = true;
      }
      game.log(player, "\u4FEE\u6539\u4E86", "#g\u3010\u535A\u7384\u3011");
    },
    ai: {
      order: 10,
      result: {
        player: (player) => get.recoverEffect(player, player, player)
      }
    }
  },
  //侯成
  dcxianniang: {
    audio: 2,
    trigger: {
      player: ["loseAfter", "damageEnd"],
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      var _a, _b, _c;
      if (player.getStorage("dcxianniang_used").includes(event.name === "damage" ? "damage" : "lose")) {
        return false;
      }
      if (!game.hasPlayer((current) => player.countCards("h") <= current.countCards("h") && current.hasCards(current == player ? "e" : "he"))) {
        return false;
      }
      if (event.name === "damage") {
        return true;
      }
      if (event.type !== "discard" || (event.discarder || event.getParent(2).player) === player) {
        return false;
      }
      return ((_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.cards2) != null ? _c : []).length > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return player2.countCards("h") <= target.countCards("h") && target.hasCards(target == player2 ? "e" : "he");
      }).set("ai", (target) => {
        let att = get.attitude(get.player(), target) * -1;
        if (target.getHp() < target.countCards("h")) {
          return att * 2;
        }
        return att;
      }).forResult();
    },
    async content(event, trigger, player) {
      player.addTempSkill(event.name + "_used", "roundStart");
      player.markAuto(event.name + "_used", trigger.name == "damage" ? "damage" : "lose");
      const {
        targets: [target]
      } = event;
      const tag = event.name + "_tag";
      const position = target != player ? "he" : "e";
      if (!target.hasGainableCards(player, position)) {
        return;
      }
      const next = player.gainPlayerCard(target, [1, 2], position, true);
      next.gaintag.add(tag);
      const { links } = await next.forResult();
      if (!(links == null ? void 0 : links.length)) {
        return;
      }
      player.addSkill(tag);
      const num = links.length;
      const targetsx = game.filterPlayer((current) => current != player && current != target);
      if (player.countCards("h") && targetsx.length) {
        const { bool, cards: cards2, targets } = await player.chooseCardTarget({
          prompt: "\u732E\u917F\uFF1A\u4F60\u53EF\u5C06\u81F3\u591A" + get.cnNumber(num) + "\u5F20\u724C\u4EA4\u7ED9\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272",
          filterCard: true,
          position: "he",
          selectCard: [1, num],
          filterTarget: (card, player2, target2) => get.event().targetsx.includes(target2),
          ai1(card) {
            if (card.name == "du") {
              return 10;
            }
            const player2 = get.player();
            if (!game.hasPlayer((current) => {
              return get.attitude(player2, current) > 0 && !current.hasSkillTag("nogain");
            })) {
              return 0;
            }
            return 1 / Math.max(0.1, get.value(card));
          },
          ai2(target2) {
            let player2 = get.player(), att = get.attitude(player2, target2);
            if (ui.selected.cards[0].name == "du") {
              return -att;
            }
            if (target2.hasSkillTag("nogain")) {
              att /= 6;
            }
            return att;
          },
          targetsx
        }).forResult();
        if (bool) {
          player.line(targets[0]);
          targets[0].addSkill(tag);
          const next2 = targets[0].gain(cards2, player, "giveAuto");
          next2.gaintag.add(tag);
          await next2;
        }
      }
      if (player.getRoundHistory("gain", (evt) => evt.getParent(2).name == event.name && evt.source != player).reduce((num2, evt) => num2 + evt.cards.length, 0) > 2) {
        await player.loseHp();
      }
    },
    subSkill: {
      tag: {
        charlotte: true,
        mod: {
          cardname(card) {
            const evt = get.event();
            if (evt.name !== "chooseToUse") {
              return;
            }
            if (get.type(card, null, false) == "basic" && card.hasGaintag("dcxianniang_tag")) {
              return "jiu";
            }
          },
          cardnature(card) {
            const evt = get.event();
            if (evt.name !== "chooseToUse") {
              return;
            }
            if (get.type(card, null, false) == "basic" && card.hasGaintag("dcxianniang_tag")) {
              return false;
            }
          }
        },
        ai: {
          save: true,
          skillTagFilter(player, tag, arg) {
            if (!player.countCards("h", (card) => {
              return get.type(card, null, false) == "basic" && card.hasGaintag("dcxianniang_tag");
            })) {
              return false;
            }
          }
        }
      },
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //张翼
  dcmurui: {
    //direct打赢复活赛力
    audio: 2,
    trigger: {
      global: ["roundStart", "phaseAfter"],
      player: "phaseBegin"
    },
    filter(event, player, name) {
      if (player.getStorage("dcmurui_filter").includes(name)) {
        return false;
      }
      return name === "phaseAfter" && game.getGlobalHistory("everything", (evt) => evt.name == "die").length || ["phaseBegin", "roundStart"].includes(name);
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      let name = event.triggername;
      player.when({ player: ["useCardAfter", "dcmurui"] }, false).filter((evt, player2, namex) => {
        return namex === "dcmurui" || player2.getStorage("dcmurui").includes(evt.card) && ["sourceDamage", "damage"].some((type) => game.hasPlayer2((current) => current.hasHistory(type, (evtx) => evt.card === evtx.card)));
      }).assign({ firstDo: true }).step(async (event2, trigger2, player2) => {
        if (event2.triggername === "dcmurui") {
          return;
        }
        await player2.draw(2);
        player2.markAuto("dcmurui_filter", name);
        player2.markSkill("dcaoren");
      }).finish();
      await player.chooseToUse("\u4F7F\u7528\u4E00\u5F20\u724C\uFF0C\u82E5\u9020\u6210\u4F24\u5BB3\u5219\u4E0D\u80FD\u518D\u4E8E\u6B64\u65F6\u7528\u724C").set("oncard", () => {
        const event2 = get.event(), { card, player: player2 } = event2;
        player2.markAuto("dcmurui", [card]);
      }).set("addCount", false).set("logSkill", event.name).forResult();
      await event.trigger("dcmurui");
    }
  },
  dcaoren: {
    audio: 2,
    intro: {
      markcount: (_, player) => player.getStorage("dcmurui_filter").length - player.countMark("dcaoren_used"),
      content: (_, player) => "\u5F53\u524D\u5269\u4F59\u53D1\u52A8\u6B21\u6570\uFF1A" + (player.getStorage("dcmurui_filter").length - player.countMark("dcaoren_used"))
    },
    trigger: {
      player: "useCardAfter"
    },
    filter: (event, player) => player.countMark("dcaoren_used") < player.getStorage("dcmurui_filter").length && get.type(event.card) === "basic" && event.cards.filterInD().length,
    async content(event, trigger, player) {
      await player.gain(trigger.cards.filterInD(), "gain2");
      player.addMark("dcaoren_used", 1, false);
      player.addTempSkill("dcaoren_used", "roundStart");
    },
    ai: {
      combo: "dcmurui"
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //庞宏
  dcpingzhi: {
    audio: 2,
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    usable: 1,
    enable: "phaseUse",
    filterTarget(card, player, target) {
      return target.countCards("h");
    },
    intro: {
      content(storage) {
        return "\u8F6C\u6362\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u89C2\u770B\u4E00\u540D\u89D2\u8272\u7684\u624B\u724C\u5E76\u5C55\u793A\u5176\u4E2D\u4E00\u5F20\u724C\uFF0C" + (storage ? "\u7136\u540E\u5176\u4F7F\u7528\u6B64\u724C\uFF0C\u82E5\u6B64\u724C\u9020\u6210\u4F24\u5BB3" : "\u4F60\u5F03\u7F6E\u6B64\u724C\uFF0C\u7136\u540E\u5176\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u706B\u653B\u3011\uFF0C\u82E5\u5176\u672A\u56E0\u6B64\u9020\u6210\u4F24\u5BB3") + "\u5219\u6B64\u6280\u80FD\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7\u3002";
      }
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      player.changeZhuanhuanji(event.name);
      const result = await player.choosePlayerCard(target, true, `\u8BF7\u9009\u62E9${get.translation(target)}\u4E00\u5F20\u624B\u724C\u5C55\u793A`, "visible", "h").set("ai", (button) => {
        const { player: player2, target: target2 } = get.event(), { link } = button;
        const att = get.attitude(player2, target2), storage = player2.storage.dcpingzhi, huogong = get.autoViewAs({ name: "huogong", isCard: true });
        if (att > 0) {
          return storage ? 6 - get.value(link) : player2.getUseValue(link);
        }
        return storage ? get.value(link) + get.effect(player2, huogong, target2, player2) < 0 && !player2.hasCard((card) => get.suit(card) == get.suit(link)) ? 2 : 0 : -target2.getUseValue(link);
      }).forResult();
      if (!((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const { cards: cards2 } = result;
      player.addTempSkill(event.name + "_check", "phaseUseAfter");
      await player.showCards(cards2, `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u8BC4\u9A98\u3011`);
      if (player.storage[event.name]) {
        await target.modedDiscard(cards2, player);
        const huogong = get.autoViewAs({ name: "huogong", isCard: true });
        if (target.canUse(huogong, player, false)) {
          await target.useCard(huogong, player, false);
        } else if (player.getStat("skill")[event.name]) {
          delete player.getStat("skill")[event.name];
          game.log(player, "\u91CD\u7F6E\u4E86", "#g\u3010\u8BC4\u9A98\u3011");
        }
      } else if (target.hasUseTarget(cards2[0])) {
        await target.chooseUseTarget(cards2[0], true, false);
      }
    },
    ai: {
      order(item, player) {
        const storage = player.storage.dcpingzhi;
        if (!storage) {
          return game.hasPlayer((current) => get.effect(current, { name: "guohe_copy2" }, player, player) + get.effect(player, { name: "huogong" }, current, player) > 0) ? 10 : 1;
        }
        return game.hasPlayer((current) => get.effect(current, { name: "guohe_copy2" }, player, player) > 0 || current.hasCard((card) => current.hasValueTarget(card) > 0, "h") && get.attitude(player, current) > 0) ? 10 : 1;
      },
      result: {
        target(player, target) {
          const storage = player.storage.dcpingzhi;
          if (!storage) {
            return !player.countCards("h") || get.effect(target, { name: "guohe_copy2" }, player, player) + get.effect(player, { name: "huogong" }, target, player) > 0 ? -1 : 0;
          }
          return get.attitude(player, target) > 0 && target.hasCard((card) => target.hasValueTarget(card) > 0, "h") ? 1 : get.effect(target, { name: "guohe_copy2" }, player, player);
        }
      }
    },
    subSkill: {
      check: {
        trigger: { global: "useCardAfter" },
        filter(event, player) {
          if (!player.getStat().skill.dcpingzhi) {
            return false;
          }
          if (player.storage.dcpingzhi) {
            return event.getParent().name == "dcpingzhi" && !game.hasPlayer2((current) => current.hasHistory("damage", (evtx) => evtx.card === event.card));
          } else {
            return event.getParent(2).name == "dcpingzhi" && game.hasPlayer2((current) => current.hasHistory("damage", (evtx) => evtx.card === event.card));
          }
        },
        charlotte: true,
        silent: true,
        async content(event, trigger, player) {
          delete player.getStat("skill").dcpingzhi;
          game.log(player, "\u91CD\u7F6E\u4E86", "#g\u3010\u8BC4\u9A98\u3011");
        }
      }
    }
  },
  dcgangjian: {
    audio: 2,
    trigger: {
      global: "phaseAfter"
    },
    forced: true,
    filter(event, player) {
      if (player.getHistory("damage").length) {
        return false;
      }
      let num = 0;
      game.getGlobalHistory("everything", (evt) => {
        return evt.name == "showCards" && evt.cards.length;
      }).forEach((evt) => {
        num += evt.cards.length;
      });
      return num > 0;
    },
    async content(event, trigger, player) {
      let num = 0;
      game.getGlobalHistory("everything", (evt) => {
        return evt.name == "showCards" && evt.cards.length;
      }).forEach((evt) => {
        num += evt.cards.length;
      });
      await player.draw(Math.min(num, 5));
    }
  },
  //乐周瑜
  dcguyin: {
    audio: 2,
    trigger: { global: ["loseAfter", "cardsDiscardAfter", "loseAsyncAfter", "gameDrawBegin"] },
    filter(event, player) {
      if (event.name == "gameDraw") {
        return true;
      } else if (event.name.indexOf("lose") === 0) {
        if (event.type != "discard" || event.getlx === false || event.position !== ui.discardPile) {
          return false;
        }
      } else {
        const evtx = event.getParent();
        if (evtx.name !== "orderingDiscard") {
          return false;
        }
        const evt2 = evtx.relatedEvent || evtx.getParent();
        if (evt2.name != "useCard") {
          return false;
        }
      }
      const list = game.filterPlayer2((current) => player != current).reduce((listx, i) => {
        if (i._start_cards) {
          listx.addArray(i._start_cards);
        }
        return listx;
      }, []);
      return game.hasPlayer((current) => {
        var _a;
        const cards2 = event.name == "cardsDiscard" ? event.cards.filterInD("d") : ((_a = event.getl(current)) == null ? void 0 : _a.cards2) || [];
        return cards2.some((card) => list.includes(card));
      });
    },
    forced: true,
    async content(event, trigger, player) {
      if (trigger.name == "gameDraw") {
        const me = player;
        const numx = trigger.num;
        trigger.num = function(player2) {
          return player2 == me ? 0 : 1 + (typeof numx == "function" ? numx(player2) : numx);
        };
      } else {
        await player.draw();
      }
    }
  },
  dcpinglu: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      if (player.hasCard((card) => card.hasGaintag("dcpinglu_mark"), "h")) {
        return false;
      }
      return game.hasPlayer((current) => get.info("dcpinglu").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return player.inRange(target) && target.countGainableCards(player, "h");
    },
    selectTarget: -1,
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const gains = [];
      for (const target of event.targets.sortBySeat()) {
        const cards2 = target.getCards("h", (card) => lib.filter.canBeGained(card, target, player));
        if (cards2.length) {
          gains.push(cards2.randomGet());
        }
      }
      if (!gains.length) {
        return;
      }
      player.addTempSkill(event.name + "_mark", "phaseUseAfter");
      const next = player.gain(gains, "giveAuto");
      next.gaintag.add(event.name + "_mark");
      await next;
    },
    ai: {
      order: 10,
      result: {
        player: 1
      }
    },
    subSkill: {
      mark: {
        mod: {
          aiOrder(player, card, num) {
            if (get.itemtype(card) == "card" && card.hasGaintag("dcpinglu_mark") && game.hasPlayer((current) => {
              return player.inRange(current) && current.countGainableCards(player, "h") && get.attitude(player, current) < 0;
            })) {
              return num + 0.1;
            }
          }
        },
        charlotte: true,
        onremove: (player, skill) => player.removeGaintag(skill)
      }
    }
  },
  //乐貂蝉
  dctanban: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      const cards2 = player.getCards("h");
      player.addGaintag(cards2, "dctanban");
    },
    mod: {
      ignoredHandcard(card) {
        if (card.hasGaintag("dctanban")) {
          return true;
        }
      },
      cardDiscardable(card, _, name) {
        if (name == "phaseDiscard" && card.hasGaintag("dctanban")) {
          return false;
        }
      }
    },
    group: "dctanban_change",
    subSkill: {
      change: {
        audio: "dctanban",
        trigger: { player: "phaseDrawEnd" },
        filter(event, player) {
          return player.countCards("h");
        },
        prompt2: () => "\u4EA4\u6362\u624B\u724C\u4E2D\u7684\u201C\u6A80\u677F\u201D\u724C",
        check(event, player) {
          return player.countCards("h", (card) => !card.hasGaintag("dctanban")) * 2 < player.countCards("h");
        },
        async content(event, trigger, player) {
          const cards2 = player.getCards("h", (card) => !card.hasGaintag("dctanban"));
          player.removeGaintag("dctanban");
          player.addGaintag(cards2, "dctanban");
        }
      }
    }
  },
  dcdiou: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      if (!player.hasCard((card) => _status.connectMode || !card.hasGaintag("dctanban"), "h")) {
        return false;
      }
      return player.hasHistory("lose", (evt) => {
        const evtx = evt.relatedEvent || evt.getParent();
        if (evtx != event) {
          return false;
        }
        return Object.keys(evt.gaintag_map).some((i) => evt.gaintag_map[i].includes("dctanban"));
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt2(event.skill), (card, player2) => {
        return !card.hasGaintag("dctanban");
      }).set("ai", (card) => {
        const player2 = get.player();
        const shown = game.getGlobalHistory("everything", (evt) => {
          return evt.name === "showCards";
        }).reduce((list, evt) => list.addArray(evt.cards), []);
        const cardx = {
          name: get.name(card, player2),
          nature: get.nature(card, player2),
          isCard: true
        };
        return player2.getUseValue(cardx) + (shown.includes(card) && get.event().getTrigger().card.name !== cardx.name) ? 0 : get.effect(player2, { name: "draw" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const next = player.showCards(event.cards, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u4F4E\u8BB4\u3011");
      await next;
      const cardx = {
        name: get.name(event.cards[0], player),
        nature: get.nature(event.cards[0], player),
        isCard: true
      };
      if (get.type(cardx) !== "equip" && get.type(cardx) !== "delay" && player.hasUseTarget(cardx)) {
        await player.chooseUseTarget(cardx, true, false);
      }
      if (!game.getGlobalHistory(
        "everything",
        (evt) => {
          return evt.name === "showCards" && evt !== next && evt.cards.includes(event.cards[0]);
        },
        next
      ).length || trigger.card.name === cardx.name) {
        await player.draw(2);
      }
    },
    ai: {
      combo: "dctanban"
    }
  },
  //黄舞蝶
  dcshuangrui: {
    onChooseTarget(event, player) {
      event.targetprompt2.add((target) => {
        if (event.getParent().skill !== "dcshuangrui" || !target.classList.contains("selectable")) {
          return;
        }
        if (player.inRange(target)) {
          return "\u52A0\u4F24";
        } else {
          return "\u4E0D\u53EF\u54CD\u5E94";
        }
      });
    },
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => {
        return current != player && player.canUse({ name: "sha", isCard: true }, current, false);
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return target != player2 && player2.canUse({ name: "sha", isCard: true }, target, false);
      }).set("ai", (target) => {
        const player2 = get.player(), card = { name: "sha", isCard: true };
        return get.effect(target, card, player2, player2);
      }).set("_get_card", { name: "sha", isCard: true }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      let directHit = [], baseDamage = 1;
      if (player.inRange(target)) {
        baseDamage++;
        await player.addTempSkills("dcshaxue");
      } else {
        directHit.addArray(game.players);
        await player.addTempSkills("dcshouxing");
      }
      await player.useCard({ name: "sha", isCard: true }, target, false).set("directHit", directHit).set("baseDamage", baseDamage);
    },
    ai: {
      skillTagFilter(player, tag, arg) {
        if (!_status.event.getParent("dcshuangrui_cost", true, true)) {
          return false;
        }
        return !player.inRange(arg.target);
      },
      directHit_ai: true
    },
    derivation: ["dcshouxing", "dcshaxue"]
  },
  dcfuxie: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((current) => current != player && current.countCards("he"));
    },
    chooseButton: {
      dialog(event, player) {
        const skills2 = player.getSkills(null, false, false).filter((skill) => {
          let info = get.info(skill);
          if (!info || info.charlotte || get.skillInfoTranslation(skill, player).length == 0) {
            return false;
          }
          return true;
        });
        const dialog = ui.create.dialog("\u4F0F\u68B0\uFF1A\u5F03\u7F6E\u4E00\u5F20\u6B66\u5668\u724C\u6216\u5931\u53BB1\u4E2A\u6280\u80FD");
        dialog.direct = true;
        dialog.add([
          [["discardEquip1", "\u5F03\u7F6E\u6B66\u5668\u724C"]],
          (item, type, position, noclick, node) => {
            node = ui.create.buttonPresets.tdnodes(item, type, position, noclick);
            node.link = ["discard", "equip1"];
            return node;
          }
        ]);
        dialog.add([skills2, "skill"]);
        return dialog;
      },
      filter(button, player) {
        if (Array.isArray(button.link)) {
          return player.countDiscardableCards(player, "he", (card) => get.subtype(card) == button.link[1]);
        }
        return true;
      },
      check(button) {
        const player = get.player();
        if (Array.isArray(button.link)) {
          if (player.countDiscardableCards(player, "he", (card) => get.subtype(card) == button.link[1] && get.value(card) < 10)) {
            return 3;
          }
          return 1;
        }
        if (["dcshouxing", "dcshaxue"].includes(button.link)) {
          return 4;
        }
        return 2;
      },
      backup(links, player) {
        return {
          audio: "dcfuxie",
          choice: links[0],
          filterCard(card) {
            const { choice } = get.info("dcfuxie_backup");
            if (Array.isArray(choice)) {
              return get.subtype(card) == "equip1" && lib.filter.cardDiscardable(card, player, "dcfuxie");
            }
            return false;
          },
          position: "he",
          selectCard() {
            const { choice } = get.info("dcfuxie_backup");
            if (Array.isArray(choice)) {
              return 1;
            }
            return -1;
          },
          filterTarget(card, player2, target) {
            return target != player2 && target.countCards("he");
          },
          async content(event, trigger, player2) {
            const { choice } = get.info("dcfuxie_backup");
            if (Array.isArray(choice)) {
              await player2.modedDiscard(event.cards);
            } else {
              await player2.removeSkills(choice);
            }
            const target = event.target;
            await target.chooseToDiscard(2, true, "he");
          },
          ai1(card) {
            return 10 - get.value(card);
          },
          ai2(target) {
            const player2 = get.player();
            return get.effect(target, { name: "guohe_copy2" }, player2, player2);
          }
        };
      },
      prompt(links, player) {
        let prompt = Array.isArray(links[0]) ? "\u5F03\u7F6E\u4E00\u5F20\u6B66\u5668\u724C" : `\u5931\u53BB\u3010${get.translation(links[0])}\u3011`;
        return `${prompt}\uFF0C\u4EE4\u4E00\u540D\u89D2\u8272\u5F03\u7F6E\u4E24\u5F20\u724C`;
      }
    },
    subSkill: {
      backup: {}
    },
    ai: {
      order: 3,
      result: {
        player(player, target) {
          if (["dcshouxing", "dcshaxue"].some((skill) => player.hasSkill(skill))) {
            return 1;
          }
          if (player.countCards("he", (card) => get.subtype(card) == "equip1")) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  dcshouxing: {
    audio: 2,
    enable: "chooseToUse",
    filterCard: true,
    selectCard: [1, Infinity],
    position: "hse",
    viewAs: { name: "sha" },
    viewAsFilter(player) {
      if (!player.countCards("hse")) {
        return false;
      }
    },
    filterTarget(card, player, target) {
      const cards2 = ui.selected.cards;
      if (!cards2 || !cards2.length) {
        return false;
      }
      if (player.inRange(target)) {
        return false;
      }
      if (get.distance(player, target) != cards2.length) {
        return false;
      }
      return lib.filter.targetEnabled(card, player, target);
    },
    complexSelect: true,
    prompt: "\u5C06X\u5F20\u724C\u5F53\u6740\u5BF9\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5916\u7684\u89D2\u8272\u4F7F\u7528\uFF08X\u4E3A\u4F60\u8BA1\u7B97\u4E0E\u5176\u7684\u8DDD\u79BB\uFF09",
    check(card) {
      return 4.5 - get.value(card);
    },
    async precontent(event) {
      event.getParent().addCount = false;
    },
    ai: {
      skillTagFilter(player) {
        if (!player.countCards("hes")) {
          return false;
        }
      },
      respondSha: true
    }
  },
  dcshaxue: {
    audio: 2,
    trigger: {
      source: "damageSource"
    },
    filter(event, player) {
      return event.player != player;
    },
    check(event, player) {
      return get.distance(player, event.player) <= 2;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.draw(2);
      const num = get.distance(player, trigger.player);
      if (num > 0 && trigger.player.isIn()) {
        await player.chooseToDiscard(num, "he", true);
      }
    }
  },
  //马腾
  dcxiongyi: {
    skillAnimation: true,
    animationColor: "gray",
    unique: true,
    enable: "phaseUse",
    audio: "xiongyi",
    limited: true,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await game.asyncDraw([event.target, player], 3);
      if (game.getAllGlobalHistory("everything", (evt) => {
        return evt.name == event.name && evt.player == player;
      }).indexOf(event) == 0 && player.isMinHp(true)) {
        if (player.isDamaged()) {
          await player.recover();
        }
      }
      player.addAdditionalSkill(event.name, "dcxiongyi_restore");
    },
    ai: {
      order: 1,
      result: {
        target: 1
      }
    },
    subSkill: {
      restore: {
        trigger: {
          player: "dyingAfter"
        },
        charlotte: true,
        direct: true,
        filter(event, player) {
          return player.isIn();
        },
        async content(event, trigger, player) {
          game.log(player, "\u91CD\u7F6E\u4E86", "#g\u3010\u96C4\u5F02\u3011");
          player.restoreSkill("dcxiongyi");
          player.addAdditionalSkill("dcxiongyi", []);
        }
      }
    }
  },
  //群祝融
  dcremanhou: {
    audio: "dcmanhou",
    enable: "phaseUse",
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("###\u86EE\u540E###\u6478\u81F3\u591A\u56DB\u5F20\u724C\u5E76\u6267\u884C\u7B49\u91CF\u9879");
      },
      chooseControl(event, player) {
        var list = Array.from({
          length: 4
        }).map((_, i) => get.cnNumber(i + 1) + "\u5F20");
        list.push("cancel2");
        return list;
      },
      check(event, player) {
        if (get.effect(player, { name: "losehp" }, player, player) > 4 || player.countCards("hs", (card) => player.canSaveCard(card, player)) > 0 || player.hp > 2) {
          return "\u56DB\u5F20";
        }
        return "\u4E24\u5F20";
      },
      backup(result, player) {
        return {
          num: result.control,
          audio: "dcmanhou",
          filterCard: () => false,
          selectCard: -1,
          async content(event, trigger, player2) {
            var _a;
            var num = Array.from({
              length: 4
            }).map((_, i) => get.cnNumber(i + 1) + "\u5F20").indexOf(lib.skill.dcremanhou_backup.num) + 1;
            await player2.draw(num);
            if (num >= 1) {
              await player2.removeSkills("dcretanluan");
            }
            if (num >= 2 && player2.countCards("h")) {
              await player2.chooseToDiscard("h", true);
            }
            if (num >= 3) {
              if (game.hasPlayer((target) => target.countDiscardableCards(player2, "ej"))) {
                const [target] = (_a = (await player2.chooseTarget(
                  "\u5F03\u7F6E\u573A\u4E0A\u7684\u4E00\u5F20\u724C",
                  (card, player3, target2) => {
                    return target2.countDiscardableCards(player3, "ej");
                  },
                  true
                ).set("ai", (target2) => {
                  const player3 = get.player();
                  return get.effect(target2, { name: "guohe_copy", position: "ej" }, player3, player3);
                }).forResult()).targets) != null ? _a : [];
                if (target) {
                  player2.line(target);
                  await player2.discardPlayerCard(target, "ej", true);
                }
              }
            }
            if (num >= 4) {
              await player2.loseHp();
              await player2.addSkills("dcretanluan");
            }
          }
        };
      }
    },
    ai: {
      order: 8,
      result: { player: 1 }
    },
    subSkill: { backup: {} },
    derivation: "dcretanluan"
  },
  dcretanluan: {
    init(player, skill) {
      var _a;
      if (typeof ((_a = player.getStat("skill")) == null ? void 0 : _a[skill]) === "number") {
        delete player.getStat("skill")[skill];
      }
    },
    onChooseToUse(event) {
      if (!game.online && !event.dcretanluan) {
        event.set(
          "dcretanluan",
          game.filterPlayer2().reduce((list, target) => {
            return list.addArray(
              target.getHistory("lose", (evt) => {
                return evt.type === "discard";
              }).map((evt) => evt.cards.filterInD("d")).flat().unique()
            );
          }, [])
        );
      }
    },
    audio: "dctanluan",
    enable: "phaseUse",
    filter(event, player) {
      var _a;
      return (_a = event.dcretanluan) == null ? void 0 : _a.some((card) => player.hasUseTarget(card));
    },
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        const dialog = ui.create.dialog('###\u63A2\u4E71###<div class="text center">' + lib.translate.dcretanluan_info + "</div>");
        dialog.add(event.dcretanluan);
        return dialog;
      },
      filter(button, player) {
        return player.hasUseTarget(button.link);
      },
      check(button) {
        const card = button.link;
        return get.player().getUseValue(card) * (get.tag(card, "damage") >= 1 ? 3 : 1);
      },
      prompt(links) {
        return '###\u63A2\u4E71###<div class="text center">\u4F7F\u7528' + get.translation(links) + "\uFF0C\u82E5\u6B64\u724C\u88AB\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u62B5\u6D88\u6216\u4F60\u56E0\u6B64\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u91CD\u7F6E\u3016\u86EE\u540E\u3017</div>";
      },
      backup(links, player) {
        return {
          audio: "dctanluan",
          filterCard: () => false,
          selectCard: -1,
          popname: true,
          viewAs: links[0],
          card: links[0],
          async precontent(event, trigger, player2) {
            player2.addTempSkill("dcretanluan_effect");
            const card = get.info("dcretanluan_backup").card;
            event.result.cards = [card];
            event.result.card = get.autoViewAs(card, [card]);
            event.result.card.dcretanluan = true;
          }
        };
      }
    },
    subSkill: {
      backup: {},
      effect: {
        charlotte: true,
        audio: "dctanluan",
        trigger: {
          source: "damageSource",
          player: "eventNeutralized"
        },
        filter(event, player) {
          var _a, _b;
          if (typeof player.getStat("skill")["dcremanhou"] !== "number") {
            return false;
          }
          if (event.name == "damage") {
            return ((_a = event.card) == null ? void 0 : _a.dcretanluan) === true && event.player != player;
          }
          if (event.type != "card" && event.name != "_wuxie") {
            return false;
          }
          return ((_b = event.card) == null ? void 0 : _b.dcretanluan) === true;
        },
        forced: true,
        async content(event, trigger, player) {
          delete player.getStat("skill")["dcremanhou"];
          player.popup("dcremanhou");
          game.log(player, "\u91CD\u7F6E\u4E86\u6280\u80FD", "\u3010" + get.translation("dcremanhou") + "\u3011");
        }
      },
      record: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u3010\u63A2\u4E71\u3011\u5DF2\u8BB0\u5F55\u89D2\u8272\uFF1A$" }
      }
    }
  },
  dcmanhou: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("###\u86EE\u540E###\u6478\u81F3\u591A\u56DB\u5F20\u724C\u5E76\u6267\u884C\u7B49\u91CF\u9879");
      },
      chooseControl(event, player) {
        var list = Array.from({
          length: 4
        }).map((_, i) => get.cnNumber(i + 1) + "\u5F20");
        list.push("cancel2");
        return list;
      },
      check(event, player) {
        if (get.effect(player, { name: "losehp" }, player, player) > 4 || player.countCards("hs", (card) => player.canSaveCard(card, player)) > 0 || player.hp > 2) {
          return "\u56DB\u5F20";
        }
        return "\u4E24\u5F20";
      },
      backup(result, player) {
        return {
          num: result.control,
          audio: "dcmanhou",
          filterCard: () => false,
          selectCard: -1,
          async content(event, trigger, player2) {
            var num = Array.from({
              length: 4
            }).map((_, i) => get.cnNumber(i + 1) + "\u5F20").indexOf(lib.skill.dcmanhou_backup.num) + 1;
            await player2.draw(num);
            if (num >= 1) {
              await player2.removeSkills("dctanluan");
            }
            if (num >= 2 && player2.countCards("h")) {
              await player2.chooseToDiscard("h", true);
            }
            if (num >= 3) {
              await player2.loseHp();
            }
            if (num >= 4) {
              if (player2.countCards("he")) {
                await player2.chooseToDiscard("he", true);
              }
              await player2.addSkills("dctanluan");
            }
          }
        };
      }
    },
    ai: {
      order: 8,
      result: { player: 1 }
    },
    subSkill: { backup: {} }
  },
  dctanluan: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.isFirstTarget;
    },
    locked: true,
    async cost(event, trigger, player) {
      const num = trigger.targets.length, num1 = game.filterPlayer((current) => !trigger.targets.includes(current)).length;
      if (num >= num1 && trigger.targets.some((current) => current.countDiscardableCards(player, "ej"))) {
        event.result = await player.chooseTarget(get.prompt(event.skill), (card, player2, target) => {
          const evt = _status.event.getTrigger();
          return evt.targets.includes(target) && target.countDiscardableCards(player2, "ej");
        }).set("ai", (target) => {
          const player2 = get.player();
          const att = get.attitude(player2, target);
          if (att > 0 && (target.countCards("j") > 0 || target.countCards("e", (card) => {
            return get.value(card, target) < 0;
          }))) {
            return 2;
          }
          if (att < 0 && target.countCards("e") > 0 && !target.hasSkillTag("noe")) {
            return -1;
          }
          return 0;
        }).forResult();
      } else {
        event.result = {
          bool: true
        };
      }
    },
    async content(event, trigger, player) {
      if (event.targets && event.targets.length) {
        await player.discardPlayerCard(event.targets[0], "ej", `\u5F03\u7F6E${get.translation(event.targets[0])}\u573A\u4E0A\u7684\u4E00\u5F20\u724C`, true);
      } else {
        player.addTempSkill("dctanluan_add");
      }
    },
    subSkill: {
      add: {
        audio: "dctanluan",
        trigger: {
          player: "useCard2"
        },
        async cost(event, trigger, player) {
          player.removeSkill("dctanluan_add");
          var goon = false;
          var info = get.info(trigger.card);
          if (!["basic", "trick"].includes(get.type(trigger.card))) {
            return;
          }
          if (trigger.targets && !info.multitarget) {
            if (game.hasPlayer(function(current) {
              return !trigger.targets.includes(current) && lib.filter.targetEnabled2(trigger.card, player, current);
            })) {
              goon = true;
            }
          }
          if (!goon) {
            return;
          }
          event.result = await player.chooseTarget("\u662F\u5426\u53D1\u52A8\u3010\u63A2\u4E71\u3011\uFF1F", `\u4E3A${get.translation(trigger.card)}\u6DFB\u52A0\u4E00\u4E2A\u76EE\u6807`, (card, player2, target) => {
            const evt = _status.event.getTrigger();
            return !evt.targets.includes(target) && lib.filter.targetEnabled2(evt.card, player2, target);
          }).set("ai", (target) => {
            return get.effect(target, _status.event.getTrigger().card, get.player());
          }).forResult();
        },
        async content(event, trigger, player) {
          const targets = event.targets;
          player.line(targets, "green");
          trigger.targets.addArray(targets);
        }
      }
    }
  },
  //乐诸葛果
  dcxidi: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    async content(event, trigger, player) {
      const cards2 = player.getCards("h");
      player.addGaintag(cards2, "dcxidi_tag");
    },
    mod: {
      ignoredHandcard(card) {
        if (card.hasGaintag("dcxidi_tag")) {
          return true;
        }
      },
      cardDiscardable(card, _, name) {
        if (name == "phaseDiscard" && card.hasGaintag("dcxidi_tag")) {
          return false;
        }
      }
    },
    group: "dcxidi_guanxing",
    subSkill: {
      guanxing: {
        audio: "dcxidi",
        trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
        forced: true,
        locked: false,
        preHidden: true,
        async content(event, trigger, player) {
          const num = Math.max(
            1,
            player.countCards("h", (card) => card.hasGaintag("dcxidi_tag"))
          );
          const result = player.chooseToGuanxing(num).set("prompt", "\u7FB2\u7B1B\uFF1A\u70B9\u51FB\u6216\u62D6\u52A8\u5C06\u724C\u79FB\u52A8\u5230\u724C\u5806\u9876\u6216\u724C\u5806\u5E95").forResult();
          if (!result.bool || !result.moved[0].length) {
            player.addTempSkill("guanxing_fail");
          }
        },
        ai: {
          guanxing: true,
          skillTagFilter(player, tag, arg) {
            if (tag === "guanxing") {
              return true;
            }
          }
        }
      }
    }
  },
  dcchengyan: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      if (event.card.name != "sha" && get.type(event.card) != "trick") {
        return false;
      }
      if (!event.isFirstTarget) {
        return false;
      }
      return event.target != player;
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const target = trigger.target;
      const cards2 = (await player.draw().forResult()).cards;
      if (get.itemtype(cards2) != "cards") {
        return;
      }
      await player.showCards(cards2, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u4E58\u70DF\u3011");
      const card = cards2[0];
      if (card.name == "sha" || get.type(card, false) == "trick" && get.info(card, false).filterTarget) {
        player.addTempSkill("dcchengyan_effect");
        player.markAuto("dcchengyan_effect", [[trigger.card, card, target]]);
      } else {
        await player.draw().set("gaintag", ["dcxidi_tag"]);
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        trigger: { player: "useCardToBegin" },
        filter(event, player) {
          const storage = player.getStorage("dcchengyan_effect");
          return storage.some((list) => list[0] == event.card && list[2] == event.target);
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          const list = player.getStorage("dcchengyan_effect").find((list2) => list2[0] == trigger.card && list2[2] == trigger.target);
          trigger.setContent(lib.card[list[1].name].content);
        }
      }
    }
  },
  //乐邹氏
  dcyunzheng: {
    audio: 2,
    init() {
      game.addGlobalSkill("dcyunzheng_global");
    },
    onremove() {
      if (!game.hasPlayer((i) => i.hasSkill("dcyunzheng", null, null, false), true)) {
        game.removeGlobalSkill("dcyunzheng_global");
      }
    },
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    async content(event, trigger, player) {
      const cards2 = player.getCards("h");
      player.addGaintag(cards2, "eternal_dcyunzheng_tag");
    },
    mod: {
      ignoredHandcard(card) {
        if (card.hasGaintag("eternal_dcyunzheng_tag")) {
          return true;
        }
      },
      cardDiscardable(card, _, name) {
        if (name == "phaseDiscard" && card.hasGaintag("eternal_dcyunzheng_tag")) {
          return false;
        }
      }
    },
    group: "dcyunzheng_fengyin",
    subSkill: {
      fengyin: {
        audio: "dcyunzheng",
        trigger: {
          global: ["phaseBefore", "loseAfter", "loseAsyncAfter", "gainAfter", "equipAfter", "addJudgeAfter", "addToExpansionAfter"],
          player: ["dchuoxin_update", "enterGame"]
        },
        filter(event, player) {
          if (["lose", "loseAsync", "equip", "addJudge", "addToExpansion"].includes(event.name) && !game.hasPlayer((target) => {
            const evt = event.getl(target);
            return evt && (evt.hs || []).length;
          })) {
            return false;
          }
          return game.hasPlayer((target) => {
            if (player === target) {
              return false;
            }
            return target.hasCard((card) => card.hasGaintag("eternal_dcyunzheng_tag"), "h") == !target.hasSkill("dcyunzheng_block");
          });
        },
        logTarget(event, player) {
          return game.filterPlayer((target) => {
            if (player === target) {
              return false;
            }
            return target.hasCard((card) => card.hasGaintag("eternal_dcyunzheng_tag"), "h") == !target.hasSkill("dcyunzheng_block");
          }).sortBySeat();
        },
        forced: true,
        async content(event, trigger, player) {
          const targets = game.filterPlayer((target) => {
            if (player === target) {
              return false;
            }
            return target.hasCard((card) => card.hasGaintag("eternal_dcyunzheng_tag"), "h") == !target.hasSkill("dcyunzheng_block");
          }).sortBySeat();
          for (const target of targets) {
            target[target.hasSkill("dcyunzheng_block") ? "removeSkill" : "addSkill"]("dcyunzheng_block");
          }
        }
      },
      global: {
        mod: {
          aiValue(player, card, num) {
            if (num <= 0 || get.itemtype(card) !== "card" || !card.hasGaintag("eternal_dcyunzheng_tag")) {
              return;
            }
            if (player.hasSkill("dcyunzheng")) {
              return num * 1.2;
            }
            return num / 10;
          },
          aiUseful(player, card, num) {
            if (num <= 0 || get.itemtype(card) !== "card" || !card.hasGaintag("eternal_dcyunzheng_tag")) {
              return;
            }
            if (player.hasSkill("dcyunzheng")) {
              return num * 1.2;
            }
            return num / 10;
          },
          aiOrder(player, card, num) {
            if (num <= 0 || get.itemtype(card) !== "card" || !card.hasGaintag("eternal_dcyunzheng_tag")) {
              return;
            }
            if (player.hasSkill("dcyunzheng")) {
              return num * 0.8;
            }
            return num * 10;
          }
        },
        trigger: {
          player: ["dieAfter", "loseAfter"],
          global: ["loseAsyncAfter", "cardsDiscardAfter", "equipAfter", "addJudgeAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          var _a, _b;
          if (event.name == "die") {
            return !game.hasPlayer((cur) => cur.hasSkill("dcyunzheng", null, null, false), true);
          }
          return (_b = (_a = event.getd) == null ? void 0 : _a.call(event, player, "cards2")) == null ? void 0 : _b.some((card) => card.hasGaintag("eternal_dcyunzheng_tag"));
        },
        silent: true,
        forceDie: true,
        async content(event, trigger, player) {
          if (trigger.name == "die") {
            game.removeGlobalSkill("dcyunzheng_gloabl");
            game.countPlayer((cur) => cur.removeSkill("dcyunzheng_block"));
          } else {
            for (const card of trigger.getd(player, "cards2")) {
              if (card.hasGaintag("eternal_dcyunzheng_tag")) {
                game.broadcastAll((card2) => {
                  card2.removeGaintag("eternal_dcyunzheng_tag");
                }, card);
              }
            }
          }
        }
      },
      block: {
        inherit: "fengyin"
      }
    }
  },
  dchuoxin: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      return get.type(event.card) !== "equip" && game.hasPlayer((current) => {
        return player !== current && current.countCards("h");
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2(event.skill),
        filterTarget(card, player2, target) {
          return player2 !== target && target.countCards("h") > 0;
        },
        ai(target) {
          let att = get.attitude(get.player(), target);
          if (att > 0) {
            return 0;
          }
          if (!target.hasSkill("dcyunzheng_block")) {
            att *= target.getSkills(null, false, false).filter((i) => {
              return lib.skill.dcyunzheng_block.skillBlocker(i, target);
            }).length + 1;
          }
          return 1 - att;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const result = await player.choosePlayerCard({
        prompt: "\u60D1\u5FC3\uFF1A\u5C55\u793A" + get.translation(target) + "\u7684\u4E00\u5F20\u624B\u724C",
        position: "h",
        target,
        forced: true
      }).forResult();
      const tag = "eternal_dcyunzheng_tag";
      if (result.bool) {
        let cards2 = result.cards.slice();
        await player.showCards(cards2, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u60D1\u5FC3\u3011");
        const cardx = cards2.filter((card) => card.hasGaintag(tag) || get.suit(card) == get.suit(trigger.card));
        if (cards2.some((card) => !card.hasGaintag(tag))) {
          target.addGaintag(
            cards2.filter((card) => !card.hasGaintag(tag)),
            "eternal_dcyunzheng_tag"
          );
          await event.trigger("dchuoxin_update");
        }
        if (cardx.length) {
          const result2 = await player.chooseBool({
            prompt: "\u60D1\u5FC3\uFF1A\u662F\u5426\u83B7\u5F97" + get.translation(cardx) + "\uFF1F",
            choice: get.value(cardx, player) > 7
          }).forResult();
          if (result2.bool) {
            await player.gain({
              cards: cardx,
              source: target,
              animate: "give"
            });
          }
          cards2.removeArray(cardx);
        }
      }
    }
  },
  //乐祢衡
  dcjigu: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    async content(event, trigger, player) {
      const cards2 = player.getCards("h");
      player.addGaintag(cards2, "dcjigu");
    },
    mod: {
      ignoredHandcard(card) {
        if (card.hasGaintag("dcjigu")) {
          return true;
        }
      },
      cardDiscardable(card, _, name) {
        if (name == "phaseDiscard" && card.hasGaintag("dcjigu")) {
          return false;
        }
      }
    },
    group: "dcjigu_temp",
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      temp: {
        audio: "dcjigu",
        trigger: {
          player: "damageEnd",
          source: "damageSource"
        },
        filter(event, player) {
          return player.countCards("e") == player.countCards("h", (card) => card.hasGaintag("dcjigu"));
        },
        forced: true,
        prompt2(event, player) {
          return "\u6478" + get.cnNumber(
            Array.from({ length: 5 }).map((_, i) => i + 1).reduce((sum, i) => sum + player.countEmptySlot(i), 0)
          ) + "\u5F20\u724C";
        },
        async content(event, trigger, player) {
          player.addTempSkill("dcjigu_used", { global: "roundStart" });
          player.addMark("dcjigu_used", 1, false);
          await player.draw(
            Array.from({ length: 5 }).map((_, i) => i + 1).reduce((sum, i) => sum + player.countEmptySlot(i), 0)
          );
          let num1 = player.countMark("dcjigu_used");
          let num2 = game.countPlayer2((current) => {
            return current.actionHistory.some((i) => i.isMe && !i.isSkipped);
          });
          if (num1 >= num2) {
            player.tempBanSkill(event.name, "roundStart");
          }
        }
      }
    }
  },
  dcsirui: {
    audio: 2,
    mod: {
      targetInRange(card) {
        if (card.storage && card.storage.dcsirui) {
          return true;
        }
      },
      cardUsable(card, player, num) {
        if (card.storage && card.storage.dcsirui) {
          return Infinity;
        }
      }
    },
    enable: "phaseUse",
    filter(event, player) {
      if (!player.countCards("hes")) {
        return false;
      }
      return get.inpileVCardList((info) => {
        const name = info[2];
        if (get.type(name) != "basic" && get.type(name) != "trick") {
          return false;
        }
        return true;
      }).some((card) => player.hasCard((cardx) => get.cardNameLength(cardx) == get.cardNameLength(card[2]) && player.hasUseTarget(get.autoViewAs({ name: card[2], nature: card[3], storage: { dcsirui: true } }, [cardx]), false, false), "hes"));
    },
    usable: 1,
    locked: false,
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          const name = info[2];
          if (get.type(name) != "basic" && get.type(name) != "trick") {
            return false;
          }
          return true;
        }).filter((card) => player.hasCard((cardx) => get.cardNameLength(cardx) == get.cardNameLength(card[2]) && player.hasUseTarget(get.autoViewAs({ name: card[2], nature: card[3], storage: { dcsirui: true } }, [cardx]), false, false), "hes"));
        return ui.create.dialog("\u601D\u9510", [list, "vcard"]);
      },
      check(button) {
        return get.event().player.getUseValue({
          name: button.link[2],
          nature: button.link[3],
          storage: { dcsirui: true }
        });
      },
      backup(links, player) {
        return {
          audio: "dcsirui",
          filterCard(card, player2) {
            return get.cardNameLength(card) == get.cardNameLength(lib.skill.dcsirui_backup.viewAs.name);
          },
          popname: true,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: { dcsirui: true }
          },
          check(card) {
            return 7 - get.value(card);
          },
          position: "hes",
          async precontent(event, trigger, player2) {
            event.getParent().addCount = false;
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u5B57\u6570\u4E3A" + get.cardNameLength(links[0][2]) + "\u7684\u724C\u5F53\u4F5C" + get.translation(links[0][3] || "") + "\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528";
      }
    },
    ai: {
      order(item, player) {
        let list = get.inpileVCardList((info) => {
          const name = info[2];
          if (get.type(name) != "basic" && get.type(name) != "trick") {
            return false;
          }
          return true;
        }).filter((card) => player.hasCard((cardx) => get.cardNameLength(cardx) == get.cardNameLength(card[2]) && player.hasUseTarget(get.autoViewAs({ name: card[2], nature: card[3] }, [cardx]), false, false), "hes")).map((card) => {
          return { name: card[2], nature: card[3] };
        }).filter((card) => player.getUseValue(card, true, true) > 0);
        if (!list.length) {
          return 0;
        }
        list.sort((a, b) => (player.getUseValue(b, true, true) || 0) - (player.getUseValue(a, true, true) || 0));
        return get.order(list[0], player) * 0.99;
      },
      result: { player: 1 }
    },
    subSkill: {
      backup: { audio: "dcsirui" }
    }
  },
  //李丰
  dctunchu: {
    audio: 2,
    trigger: { global: "gameDrawBegin" },
    forced: true,
    async content(event, trigger, player) {
      const me = player;
      const numx = trigger.num;
      const sum = game.players.slice().concat(game.dead).length * 4;
      trigger.num = (player2) => player2 == me ? sum : typeof numx == "function" ? numx(player2) : numx;
    },
    mod: {
      cardDiscardable(card, player) {
        if (get.position(card) == "h") {
          return false;
        }
      },
      canBeDiscarded(card, player) {
        if (get.position(card) == "h") {
          return false;
        }
      },
      aiOrder(player, card, num) {
        if (num > 0 && get.name(card, player) == "huogong") {
          return 0;
        }
      },
      aiValue(player, card, num) {
        if (num > 0 && get.name(card, player) == "huogong") {
          return 0.01;
        }
      },
      aiUseful(player, card, num) {
        if (num > 0 && get.name(card, player) == "huogong") {
          return 0;
        }
      }
    },
    group: "dctunchu_limit",
    subSkill: {
      limit: {
        audio: "dctunchu",
        trigger: { player: "phaseZhunbeiBegin" },
        filter(event, player) {
          return player.countCards("h") > player.getHp();
        },
        forced: true,
        async content(event, trigger, player) {
          player.addTempSkill("dctunchu_debuff");
          player.addMark("dctunchu_debuff", 3, false);
        }
      },
      debuff: {
        mark: true,
        intro: {
          markcount(storage) {
            return (storage || 0).toString();
          },
          content(storage) {
            return "\u8FD8\u53EF\u4F7F\u7528" + (storage || 0).toString() + "\u5F20\u724C";
          }
        },
        charlotte: true,
        onremove: true,
        trigger: { player: "useCard0" },
        filter(event, player) {
          return player.hasMark("dctunchu_debuff");
        },
        forced: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          player.removeMark("dctunchu_debuff", 1, false);
        },
        mod: {
          cardEnabled(card, player) {
            if (player.hasMark("dctunchu_debuff")) {
              return;
            }
            if (get.itemtype(card) == "card" && get.position(card) == "h") {
              return false;
            }
            if (card.cards && (card.cards || []).some((i) => get.position(i) == "h")) {
              return false;
            }
          },
          cardSavable() {
            return lib.skill.dctunchu.subSkill.debuff.mod.cardEnabled.apply(this, arguments);
          }
        }
      }
    }
  },
  dcshuliang: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return player.countCards("he") && game.hasPlayer((target) => !target.countCards("h"));
    },
    async cost(event, trigger, player) {
      const num = Math.min(
        player.countCards("he"),
        game.countPlayer((target) => !target.countCards("h"))
      );
      let list = [];
      while (num - list.length > 0) {
        const { bool, targets, cards: cards2 } = await player.chooseCardTarget({
          prompt: list.length ? "\u662F\u5426\u7EE7\u7EED\u53D1\u52A8\u3010\u8F93\u7CAE\u3011\uFF1F" : get.prompt(event.skill),
          prompt2: lib.translate.dcshuliang_info,
          position: "he",
          animate: false,
          filterCard(card, player2) {
            return !get.event().list.some((list2) => list2[1] == card);
          },
          filterTarget(card, player2, target) {
            return !target.countCards("h") && !get.event().list.some((list2) => list2[0] == target);
          },
          ai1(card) {
            if (card.name == "du") {
              return 200;
            }
            let info = get.info(card);
            if (info && info.toself) {
              return 10;
            }
            return get.unuseful(card);
          },
          ai2(target) {
            const player2 = get.event().player, att = get.attitude(player2, target);
            if (player2.hasCard((card) => {
              return card.name == "du" && !get.event().list.some((list2) => list2[1] == card);
            }, "h") && !target.countCards("h") && !get.event().list.some((list2) => list2[0] == target) && !target.hasSkillTag("nodu")) {
              return -200 * att;
            }
            return att;
          }
        }).set("list", list).forResult();
        if (bool) {
          list.push([targets[0], cards2[0]]);
          player.addGaintag(cards2, "olsujian_given");
        } else {
          break;
        }
      }
      event.result = {
        bool: Boolean(list.length),
        targets: list.slice().map((list2) => list2[0]),
        cards: list.slice().flatMap((list2) => list2[1]),
        cost_data: list
      };
    },
    async content(event, trigger, player) {
      const list = event.cost_data;
      await game.loseAsync({
        gain_list: list,
        player,
        cards: event.cards,
        giver: player,
        animate: "giveAuto"
      }).setContent("gaincardMultiple");
      for (let i = 0; i < list.length; i++) {
        const target = event.targets[i], card = event.cards[i];
        if (get.owner(card) == target && get.position(card) == "h" && target.canUse(card, target)) {
          await target.chooseUseTarget(card);
        }
      }
    }
  },
  //吴普
  dcduanti: {
    audio: 2,
    trigger: {
      player: ["useCardAfter", "respondAfter"]
    },
    forced: true,
    filter(event, player) {
      return event._copdcduanti;
    },
    onremove: ["dcduanti", "dcduanti_counter"],
    group: "dcduanti_counter",
    async content(event, trigger, player) {
      await player.recover();
      if (player.countMark("dcduanti") >= 5) {
        return;
      }
      player.addMark("dcduanti", 1, false);
      await player.gainMaxHp();
    },
    subSkill: {
      counter: {
        trigger: {
          player: ["useCard1", "respond"]
        },
        forced: true,
        charlotte: true,
        popup: false,
        firstDo: true,
        async content(event, trigger, player) {
          if (!player.countMark("dcduanti_counter")) {
            const num = game.getAllGlobalHistory("everything", (evt) => {
              return evt.player === player && ["useCard", "respond"].includes(evt.name) && evt !== trigger;
            }).length;
            if (num) {
              player.addMark("dcduanti_counter", num, false);
            }
          }
          player.addMark("dcduanti_counter", 1, false);
          if (player.countMark("dcduanti_counter") % 5 === 0) {
            trigger._copdcduanti = true;
          }
          player.markSkill("dcduanti");
        }
      }
    },
    intro: {
      markcount(storage, player) {
        return player.countMark("dcduanti_counter");
      },
      content(storage, player) {
        return `<li>\u5DF2\u4F7F\u7528\u8FC7${get.cnNumber(player.countMark("dcduanti_counter"))}\u5F20\u724C<br><li>\u5DF2\u4EE5\u6B64\u6CD5\u589E\u52A0${player.countMark("dcduanti")}\u70B9\u4F53\u529B\u4E0A\u9650`;
      }
    }
  },
  dcshicao: {
    audio: 2,
    enable: "phaseUse",
    onremove: ["dcshicao_aiRecord"],
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("###\u8BC6\u8349###\u9009\u62E9\u4E00\u79CD\u7C7B\u578B\u4E0E\u8981\u6478\u724C\u7684\u6765\u6E90", [["caoying_basic", "caoying_trick", "caoying_equip"], "vcard"], [["\u724C\u5806\u9876", "\u724C\u5806\u5E95"], "tdnodes"]);
      },
      check(button) {
        const player = get.player();
        const bottom = player.storage.dcshicao_bottom, aiStorage = player.getStorage("dcshicao_aiRecord");
        if (bottom && aiStorage.length > 0 && ui.cardPile.lastChild && get.name(ui.cardPile.lastChild, false) === get.name(aiStorage.lastItem, false)) {
          if (button.link === "\u724C\u5806\u5E95" || button.link[2].slice(8) === get.type2(aiStorage.lastItem, false)) {
            return 20;
          }
        }
        if (button.link === "\u724C\u5806\u9876" || button.link[2].slice(8) === "basic") {
          return 10;
        }
        return 5 + Math.random();
      },
      filter(button, player) {
        if (!ui.selected.buttons.length) {
          return true;
        }
        return ui.selected.buttons[0].parentNode != button.parentNode;
      },
      select: 2,
      backup(links, player) {
        if (links[0].includes("\u724C\u5806")) {
          links.reverse();
        }
        return {
          audio: "dcshicao",
          type: links[0][2].slice(8),
          pos: links[1],
          filterCard: () => false,
          selectCard: -1,
          async content(event, trigger, player2) {
            let { type, pos } = lib.skill.dcshicao_backup;
            game.log(player2, "\u58F0\u660E\u4E86", `#y${get.translation(type)}\u724C`);
            const next = player2.draw();
            const bottom = pos === "\u724C\u5806\u5E95";
            if (bottom) {
              next.set("bottom", true);
              if (player2.getStorage("dcshicao_aiRecord").length > 0) {
                player2.storage.dcshicao_aiRecord.pop();
              }
            }
            const drawnCards = (await next.forResult()).cards;
            if (get.type2(drawnCards[0], player2) === type) {
              return;
            }
            let cards2;
            if (!bottom) {
              cards2 = get.bottomCards(2);
              cards2.reverse();
            } else {
              cards2 = get.cards(2);
            }
            await game.cardsGotoOrdering(cards2);
            await player2.viewCards(`${bottom ? "\u724C\u5806\u9876" : "\u724C\u5806\u5E95"}\u7684\u4E24\u5F20\u724C(\u9760\u5DE6\u7684\u5728\u724C\u5806\u66F4\u9760\u4E0A)`, cards2);
            player2.storage.dcshicao_record = cards2.slice();
            player2.storage.dcshicao_aiRecord = cards2.slice();
            player2.storage.dcshicao_bottom = !bottom;
            const skill = "dcshicao";
            player2.localMarkSkill(skill, player2, event);
            if (bottom) {
              cards2.reverse();
            }
            await game.cardsGotoPile(cards2, bottom ? "insert" : null);
            player2.tempBanSkill(skill);
          },
          ai: {
            result: { player: 1 }
          }
        };
      },
      prompt(links, player) {
        return `\u70B9\u51FB\u201C\u786E\u5B9A\u201D\uFF0C\u4ECE${links[1]}\u6478\u4E00\u5F20\u724C`;
      }
    },
    intro: {
      mark(dialog, content, player) {
        var cards2 = player.getStorage("dcshicao_record");
        if (cards2 && cards2.length) {
          if (player.isUnderControl(true)) {
            dialog.addText(`\u4E0A\u4E00\u6B21\u89C2\u770B\u7684${player.storage.dcshicao_bottom ? "\u724C\u5806\u5E95" : "\u724C\u5806\u9876"}\u7684\u724C\uFF1A`);
            dialog.addAuto(cards2);
            dialog.addText("\uFF08\u724C\u5806\u9876\u2014\u2014\u724C\u5806\u5E95\uFF09");
          } else {
            return "\u4E0D\u7ED9\u770B";
          }
        }
      }
    },
    subSkill: {
      backup: {}
    },
    ai: {
      order: 8,
      result: {
        player: 1
      }
    }
  },
  //新杀曹爽
  dcjianzhuan: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      const evtx = event.getParent("phaseUse");
      return player.isPhaseUsing() && player.getHistory("useSkill", (evt) => {
        return evt.skill == "dcjianzhuan" && evt.event.getParent("phaseUse") == evtx;
      }).length < 4 - player.getStorage("dcjianzhuan").length;
    },
    forced: true,
    derivation: "dcjianzhuan_faq",
    async content(event, trigger, player) {
      const evtx = event.getParent("phaseUse"), num = player.getHistory("useSkill", (evt) => {
        return evt.skill == "dcjianzhuan" && evt.event.getParent("phaseUse") == evtx;
      }).length, info = get.info("dcjianzhuan").choices;
      let choices = [], choiceList = [], map = {};
      for (const i in info) {
        map[info[i].intro] = i;
        if (player.getStorage("dcjianzhuan").includes(i) || player.getStorage("dcjianzhuan_used").includes(i)) {
          continue;
        }
        choices.push(info[i].intro);
        choiceList.push(info[i].introx(num));
      }
      const { control } = await player.chooseControl(choices).set("choiceList", choiceList).set("ai", () => {
        const player2 = get.event().player, num2 = get.event().num, info2 = get.info("dcjianzhuan").choices;
        let choices2 = get.event().controls.slice(), map2 = get.event().map;
        return choices2.sort((a, b) => info2[map2[b]].ai_effect(player2, num2) - info2[map2[a]].ai_effect(player2, num2))[0];
      }).set("num", num).set("map", map).set("prompt", "\u6E10\u4E13\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879\u6267\u884C").forResult();
      if (control) {
        if (!player.storage.dcjianzhuan_used) {
          player.when("phaseUseAfter").step(async () => delete player.storage.dcjianzhuan_used);
        }
        player.markAuto("dcjianzhuan_used", [map[control]]);
        await info[map[control]].content(player, num);
      }
    },
    choices: {
      discard_target: {
        intro: "\u62C6\u724C",
        introx: (num) => `\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E${get.cnNumber(num)}\u5F20\u724C`,
        weight: 1,
        ai_effect(player, num) {
          return game.hasPlayer((target) => {
            return player != target && get.effect(target, { name: "guohe_copy2" }, player, player) > 0;
          }) ? 2 + num : 0;
        },
        async content(player, num = 1) {
          if (!game.hasPlayer((current) => current != player)) {
            return;
          }
          const { bool, targets } = await player.chooseTarget(`\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E${get.cnNumber(num)}\u5F20\u724C`, true, lib.filter.notMe).set("ai", (target) => {
            return get.effect(target, { name: "guohe_copy2" }, get.event().player, get.event().player) * Math.sqrt(Math.min(get.event().num, target.countDiscardableCards(target, "he")));
          }).set("num", num).forResult();
          if (bool) {
            const target = targets[0];
            player.line(target);
            await target.chooseToDiscard(num, "he", true);
          }
        }
      },
      draw_self: {
        intro: "\u6478\u724C",
        introx: (num) => `\u6478${get.cnNumber(num)}\u5F20\u724C`,
        weight: 1,
        ai_effect(player, num) {
          return 3;
        },
        async content(player, num = 1) {
          await player.draw(num);
        }
      },
      recast_self: {
        intro: "\u91CD\u94F8",
        introx: (num) => `\u91CD\u94F8${get.cnNumber(num)}\u5F20\u724C`,
        weight: 1,
        ai_effect(player, num) {
          return 1;
        },
        async content(player, num = 1) {
          if (!player.hasCard(lib.filter.cardRecastable, "he")) {
            return;
          }
          const { bool, cards: cards2 } = await player.chooseCard(`\u91CD\u94F8${get.cnNumber(num)}\u5F20\u724C`, "he", num, lib.filter.cardRecastable, true).set("ai", lib.skill.zhiheng.check).forResult();
          if (bool) {
            await player.recast(cards2);
          }
        }
      },
      discard_self: {
        intro: "\u5F03\u724C",
        introx: (num) => `\u5F03\u7F6E${get.cnNumber(num)}\u5F20\u724C`,
        weight: "90%",
        ai_effect(player, num) {
          let cards2 = player.getCards("hs");
          cards2.sort((a, b) => get.value(b) - get.value(a));
          cards2 = cards2.slice(0, -Math.min(num, cards2.length));
          return cards2.some((card) => player.hasValueTarget(card, true, true)) ? 4 : -4;
        },
        async content(player, num = 1) {
          await player.chooseToDiscard(num, "he", true, "allowChooseAll");
        }
      }
    },
    group: "dcjianzhuan_remove",
    subSkill: {
      remove: {
        audio: "dcjianzhuan",
        trigger: { player: "phaseUseEnd" },
        filter(event, player) {
          if (player.getStorage("dcjianzhuan").length >= 3) {
            return false;
          }
          return player.getStorage("dcjianzhuan_used").length >= 4 - player.getStorage("dcjianzhuan").length;
        },
        forced: true,
        async content(event, trigger, player) {
          const info = get.info("dcjianzhuan").choices;
          let map = {};
          let unfixedWeightTotal = 0, remainedWeight = 100;
          let entries = [];
          for (const i in info) {
            const infox = info[i];
            map[infox.intro] = i;
            if (player.getStorage("dcjianzhuan").includes(i)) {
              continue;
            }
            let weight = (infox.weight || 1).toString();
            if (weight.endsWith("%")) {
              weight = Math.min(remainedWeight, parseInt(weight.slice(0, -1)));
              entries.push([infox.intro, weight]);
              remainedWeight -= weight;
            } else {
              weight = parseInt(weight);
              unfixedWeightTotal += weight;
              entries.push([infox.intro, -weight]);
            }
          }
          entries = entries.map((entry) => {
            let weight = entry[1];
            if (weight < 0) {
              weight = -remainedWeight / unfixedWeightTotal * weight;
            }
            return [entry[0], weight];
          });
          let rand = Math.random() * 100;
          let removeChoice = entries.find((entry) => {
            rand -= entry[1];
            return rand < 0;
          })[0];
          if (get.isLuckyStar(player) && Object.keys(entries).includes("\u5F03\u724C")) {
            removeChoice = "\u5F03\u724C";
          }
          player.markAuto("dcjianzhuan", [map[removeChoice]]);
          player.popup(removeChoice);
          game.log(player, "\u79FB\u53BB\u4E86", "#g" + removeChoice, "\u9879");
        }
      }
    },
    mark: true,
    intro: {
      markcount(storage) {
        return 4 - (storage || []).length;
      },
      content(storage) {
        if (!(storage || []).length) {
          return "\u6682\u672A\u79FB\u53BB\u4EFB\u4F55\u9879";
        }
        const info = get.info("dcjianzhuan").choices;
        let str = "";
        for (const i of storage) {
          str += info[i].intro;
          str += "\u3001";
        }
        str = str.slice(0, -1);
        return "\u5DF2\u79FB\u53BB" + str + "\u9879";
      }
    }
  },
  dcfanshi: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return 4 - player.getStorage("dcjianzhuan").length < 2;
    },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "thunder",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const info = get.info("dcjianzhuan").choices;
      let choices = [];
      for (const i in info) {
        if (!player.getStorage("dcjianzhuan").includes(i)) {
          choices.push(i);
        }
      }
      if (choices.length) {
        for (const choice of choices) {
          for (let i = 1; i <= 3; i++) {
            await info[choice].content(player, 1);
          }
        }
      }
      await player.gainMaxHp(2);
      await player.recover(2);
      await player.changeSkills(["dcfudou"], ["dcjianzhuan"]);
    },
    derivation: "dcfudou",
    ai: { combo: "dcjianzhuan" }
  },
  dcfudou: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      if (event.targets.length != 1 || event.target == player) {
        return false;
      }
      const color = get.color(event.card);
      if (!["black", "red"].includes(color)) {
        return false;
      }
      const damage = event.target.getAllHistory("sourceDamage", (evt) => evt.player == player).length;
      return Math.min(1, damage) == (color == "black");
    },
    check(event, player) {
      const color = get.color(event.card);
      if (color == "red") {
        return get.attitude(player, event.target) > 0;
      }
      if (player.getHp() + player.countCards("hs", (card) => player.canSaveCard(card, player)) <= 1) {
        return false;
      }
      return get.effect(player, { name: "losehp" }, player, player) >= get.effect(event.target, { name: "losehp" }, player, player);
    },
    prompt2(event, player) {
      return "\u4E0E" + get.translation(event.target) + "\u5404" + (get.color(event.card) == "black" ? "\u5931\u53BB1\u70B9\u4F53\u529B" : "\u6478\u4E00\u5F20\u724C");
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const color = get.color(trigger.card), target = trigger.target;
      if (color == "red") {
        await player.draw("nodelay");
        await target.draw();
      } else {
        await player.loseHp();
        await target.loseHp();
      }
    }
  },
  //司马师
  dcsanshi: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    group: ["dcsanshi_gain", "dcsanshi_directHit"],
    async content(event, trigger, player) {
      const recordedNumbers = [];
      let num = get.rand(0, ui.cardPile.childNodes.length - 1);
      for (let i = 0; i < ui.cardPile.childNodes.length; i++) {
        let j = i + num;
        if (j >= ui.cardPile.childNodes.length) {
          j -= ui.cardPile.childNodes.length;
        }
        const card = ui.cardPile.childNodes[j], number = get.number(card, false);
        if (!recordedNumbers.includes(number)) {
          recordedNumbers.add(number);
          card.storage.dcsanshi = true;
          num = get.rand(0, ui.cardPile.childNodes.length - 1);
        }
      }
      player.addSkill("dcsanshi_mark");
    },
    subSkill: {
      gain: {
        audio: "dcsanshi",
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          return game.hasGlobalHistory("cardMove", (evt) => {
            if (evt.name == "lose") {
              if (evt.position !== ui.discardPile) {
                return false;
              }
            } else if (evt.name !== "cardsDiscard") {
              return false;
            }
            if (lib.skill.dcsanshi_gain.notUseOrRespond(evt, player)) {
              return evt.cards.some((card) => {
                return card.storage.dcsanshi && get.position(card) === "d";
              });
            }
            return false;
          });
        },
        forced: true,
        notUseOrRespond(event, player) {
          if (event.name !== "cardsDiscard") {
            return true;
          }
          const evtx = event.getParent();
          if (evtx.name !== "orderingDiscard") {
            return true;
          }
          const evt2 = evtx.relatedEvent || evtx.getParent();
          return !["useCard", "respond"].includes(evt2.name) || evt2.player !== player;
        },
        async content(event, trigger, player) {
          const cards2 = [];
          game.checkGlobalHistory("cardMove", (evt) => {
            if (evt.name == "lose") {
              if (evt.position !== ui.discardPile) {
                return false;
              }
            } else if (evt.name !== "cardsDiscard") {
              return false;
            }
            if (lib.skill.dcsanshi_gain.notUseOrRespond(evt, player)) {
              cards2.addArray(
                evt.cards.filter((card) => {
                  return card.storage.dcsanshi && get.position(card) === "d";
                })
              );
            }
          });
          if (cards2.length) {
            player.gain(cards2, "gain2");
          }
        }
      },
      directHit: {
        audio: "dcsanshi",
        trigger: { player: "useCard" },
        forced: true,
        filter(event, player) {
          return event.cards && event.cards.some((card) => {
            return card.storage.dcsanshi;
          });
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.filterPlayer());
          game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        }
      },
      mark: {
        trigger: {
          player: "gainEnd",
          global: "loseAsyncEnd"
        },
        forced: true,
        popup: false,
        silent: true,
        lastDo: true,
        filter(event, player) {
          if (!["dcsanshi", "dcchenlve"].every((skill) => player.hasSkill(skill, null, false, false))) {
            return false;
          }
          const cards2 = event.getg(player);
          if (!cards2.length) {
            return false;
          }
          return cards2.some((card) => card.storage.dcsanshi);
        },
        async content(event, trigger, player) {
          var cards2 = trigger.getg(player);
          if (cards2.length) {
            cards2 = cards2.filter((card) => card.storage.dcsanshi);
            player.addGaintag(cards2, "dcsanshi_tag");
          }
        }
      }
    },
    ai: {
      threaten: 3
    }
  },
  dczhenrao: {
    audio: 2,
    trigger: { global: "useCardToPlayered" },
    filter(event, player) {
      if ((() => {
        if (event.player === player) {
          if (!event.isFirstTarget) {
            return false;
          }
          return event.targets.some((target) => target !== player);
        }
        return event.target === player;
      })()) {
        return event.targets.concat(event.player).some((target) => {
          return target.countCards("h") > player.countCards("h") && !player.getStorage("dczhenrao").includes(target);
        });
      }
      return false;
    },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt("dczhenrao"), "\u5BF9\u4E00\u540D\u53EF\u9009\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", (card, player2, target2) => {
        return get.event().targets.includes(target2) && !player2.getStorage("dczhenrao").includes(target2);
      }).set(
        "targets",
        trigger.targets.concat(trigger.player).filter((target2) => target2.countCards("h") > player.countCards("h"))
      ).set("ai", (target2) => {
        const player2 = get.player();
        return get.damageEffect(target2, player2, player2);
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.logSkill("dczhenrao", target);
      if (!player.storage.dczhenrao) {
        player.when({ global: "phaseAfter" }).step(async () => player.unmarkSkill("dczhenrao"));
      }
      player.markAuto("dczhenrao", target);
      await target.damage();
      await game.delayx();
    },
    intro: {
      content: "\u5DF2\u4EE5\u6B64\u6CD5\u5BF9$\u9020\u6210\u8FC7\u4F24\u5BB3",
      onunmark: true
    },
    ai: {
      expose: 0.2,
      threaten: 3
    }
  },
  dcchenlve: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    manualConfirm: true,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const cards2 = ["cardPile", "discardPile"].map((pos) => Array.from(ui[pos].childNodes)).flat();
      const sishiList = [];
      const isSishi = (card) => card.storage.dcsanshi;
      const lose_list = [], players = game.filterPlayer();
      players.forEach((current) => {
        const pos = "ej" + (current !== player ? "h" : "");
        const sishis = current.getCards(pos, isSishi);
        if (sishis.length > 0) {
          current.$throw(sishis);
          lose_list.push([current, sishis]);
          sishiList.addArray(sishis);
        }
      });
      if (lose_list.length) {
        await game.loseAsync({ lose_list }).setContent("chooseToCompareLose");
        await game.delayx();
      }
      sishiList.addArray(cards2.filter(isSishi));
      player.gain(sishiList, "gain2");
      player.when("phaseUseEnd").filter((evt) => evt === event.getParent("phaseUse")).step(async () => {
        const lose_list2 = [], players2 = game.filterPlayer();
        players2.forEach((current) => {
          const cards3 = current.getCards("hej").filter((card) => sishiList.includes(card));
          if (cards3.length > 0) {
            current.$throw(cards3, 1e3);
            lose_list2.push([current, cards3]);
          }
        });
        if (lose_list2.length) {
          await game.loseAsync({ lose_list: lose_list2 }).setContent("chooseToCompareLose");
        }
        await game.cardsGotoSpecial(sishiList);
        game.log(sishiList, "\u88AB\u79FB\u51FA\u4E86\u6E38\u620F");
      });
      player.when("die").assign({
        forceDie: true
      }).step(async () => {
        await game.cardsDiscard(sishiList);
        game.log(sishiList, "\u88AB\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
      });
    },
    ai: {
      order: 0.5,
      result: {
        player(player) {
          if (player.getHp(true) > 1 && player.countCards("he") > 1) {
            return 0;
          }
          if (!player.isDamaged() && (player.countCards("h") > 1 || player.countCards("e") > 0)) {
            return 0;
          }
          return 13;
        }
      },
      combo: "dcsanshi"
    }
  },
  //王凌
  dcjichou: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      const evts = player.getHistory("useCard");
      const names = evts.map((evt) => evt.card.name).unique();
      return evts.length > 0 && evts.length === names.length && evts.some((evt) => evt.cards.some((card) => get.position(card) === "d"));
    },
    async content(event, trigger, player) {
      const cards2 = [];
      player.checkHistory("useCard", (evt) => {
        cards2.addArray(evt.cards.filterInD("d"));
      });
      const num = Math.min(cards2.length, game.countPlayer());
      if (_status.connectMode) {
        game.broadcastAll(() => {
          _status.noclearcountdown = true;
        });
      }
      const { bool, links } = await player.chooseButton([`\u96C6\u7B79\uFF1A\u5C06${num < cards2.length ? "\u81F3\u591A" + get.cnNumber(num) + "\u5F20\u724C" : "\u4EFB\u610F\u5F20\u724C"}\u4EA4\u7ED9\u7B49\u91CF\u89D2\u8272`, cards2], "allowChooseAll").set("selectButton", [1, num]).set("population", [game.countPlayer((current) => get.attitude(player, current) > 0), game.countPlayer((current) => get.attitude(player, current) < 0)]).set("ai", (button) => {
        const card = button.link, population = get.event().population;
        if (ui.selected.buttons.length > population[0] + population[1]) {
          return 0;
        }
        if (ui.selected.buttons.length > get.event().population[0]) {
          return 2 - get.value(card);
        }
        return 2 + get.value(card);
      }).forResult();
      if (bool) {
        const { bool: bool2, targets } = await player.chooseTarget(`\u96C6\u7B79\uFF1A\u8BF7\u9009\u62E9${get.cnNumber(links.length)}\u540D\u89D2\u8272`, `\u64CD\u4F5C\u63D0\u793A\uFF1A\u8BF7\u6309\u7167\u987A\u5E8F\u9009\u62E9\u8981\u4EA4\u7ED9\u724C\u7684\u76EE\u6807\uFF0C\u4EE4\u8FD9\u4E9B\u89D2\u8272\u6309\u987A\u5E8F\u83B7\u5F97\u8FD9\u4E9B\u724C\uFF1A${get.translation(links)}`, true, links.length).set(
          "values",
          links.map((i) => get.value(i))
        ).set("ai", (target) => {
          const att = get.attitude(get.player(), target);
          const chosenNum = ui.selected.targets.length, values = get.event().values;
          if (values[chosenNum] > 0) {
            return att;
          }
          return 0.01 - att;
        }).forResult();
        if (_status.connectMode) {
          game.broadcastAll(() => {
            delete _status.noclearcountdown;
            game.stopCountChoose();
          });
        }
        if (bool2) {
          const gain_list = [], givenCards = [];
          targets.forEach((target, i) => {
            player.line(target, "green");
            gain_list.push([target, links[i]]);
            givenCards.push(links[i]);
            game.log(player, "\u5C06", links[i], "\u4EA4\u7ED9\u4E86", target);
          });
          event.getParent().set("givenCards", givenCards);
          await game.loseAsync({
            gain_list,
            player,
            cards: givenCards,
            giver: player,
            animate: "gain2"
          }).setContent("gaincardMultiple");
          const names = givenCards.map((card) => card.name).toUniqued();
          await game.delayx();
          const newNames = names.filter((name) => !player.getStorage(event.name).includes(name));
          if (newNames.length) {
            player.markAuto(event.name, newNames);
            await player.draw(newNames.length);
          }
        }
      }
      if (_status.connectMode) {
        game.broadcastAll(() => {
          delete _status.noclearcountdown;
          game.stopCountChoose();
        });
      }
    },
    onremove: true,
    intro: { content: "\u5DF2\u4EA4\u51FA\u724C\u540D\uFF1A$" }
  },
  dcmouli: {
    audio: 2,
    trigger: { player: "phaseEnd" },
    filter(event, player) {
      const names = [];
      player.checkAllHistory("useSkill", (evt) => {
        if (evt.skill !== "dcjichou") {
          return;
        }
        const evtx = evt.event;
        if (evtx.givenCards) {
          names.addArray(evtx.givenCards.map((card) => get.name(card, false)));
        }
      });
      return names.length > 5;
    },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "water",
    derivation: ["dczifu"],
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp();
      await player.recover();
      await player.addSkills("dczifu");
    },
    ai: {
      combo: "dcjichou"
    }
  },
  dczifu: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    forced: true,
    async content(event, trigger, player) {
      const maxLimit = Math.min(5, player.maxHp);
      let count = player.countCards("h");
      if (count < maxLimit) {
        await player.draw(maxLimit - count);
      }
      if (!player.hasHistory("gain", (evt) => evt.getParent(2) === event)) {
        return;
      }
      count = player.countCards("h");
      const toKeepCount = player.getCards("h").map((card) => get.name(card)).unique().length;
      if (count > toKeepCount) {
        const { bool, cards: cards2 } = await player.chooseCard("\u81EA\u7F1A\uFF1A\u9009\u62E9\u8981\u4FDD\u7559\u7684\u624B\u724C", "\u9009\u62E9\u4E0D\u540C\u724C\u540D\u7684\u624B\u724C\u5404\u4E00\u5F20\uFF0C\u7136\u540E\u5F03\u7F6E\u5176\u4F59\u624B\u724C", toKeepCount).set("filterCard", (card) => {
          if (!ui.selected.cards.length) {
            return true;
          }
          const name = get.name(card, player);
          if (ui.selected.cards.some((card2) => get.name(card2, player) === name)) {
            return false;
          }
          return true;
        }).set("complexCard", true).set("ai", get.value).forResult();
        if (!bool) {
          return;
        }
        const toDiscard = player.getCards("h").removeArray(cards2);
        if (toDiscard.length) {
          player.discard(toDiscard);
        }
      }
    },
    ai: {
      halfneg: true
    }
  },
  //蒋济
  dcshiju: {
    audio: 2,
    global: "dcshiju_global",
    subSkill: {
      global: {
        audio: "dcshiju",
        forceaudio: true,
        enable: "phaseUse",
        filter(event, player) {
          if (!player.countCards("he")) {
            return false;
          }
          return game.hasPlayer((current) => current.hasSkill("dcshiju") && !current.hasSkill("dcshiju_targeted"));
        },
        filterTarget(card, player, target) {
          return target.hasSkill("dcshiju") && !target.hasSkill("dcshiju_targeted");
        },
        selectTarget() {
          const num = game.countPlayer((current) => current.hasSkill("dcshiju") && !current.hasSkill("dcshiju_targeted"));
          return num > 1 ? 1 : -1;
        },
        filterCard: true,
        position: "he",
        check(card) {
          const player = get.player();
          if (get.type(card) === "equip") {
            const subtype = get.subtype(card);
            let valueFix = 0;
            if (game.hasPlayer((current) => {
              if (!current.hasSkill("dcshiju") || current.hasSkill("dcshiju_targeted")) {
                return false;
              }
              if (current.hasUseTarget(card) && !player.countEmptySlot(subtype)) {
                return true;
              }
            })) {
              valueFix += 5;
            }
            return valueFix + 6 - get.value(card);
          }
          if (get.is.damageCard(card)) {
            return 10 - get.value(card);
          }
          return 6 - get.value(card);
        },
        prompt() {
          const list = game.filterPlayer((current) => {
            return current.hasSkill("dcshiju") && !current.hasSkill("dcshiju_targeted");
          });
          return `\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9${get.translation(list)}${list.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""}\uFF0C\u5176\u53EF\u4EE5\u4F7F\u7528\u6B64\u724C\uFF0C\u4E14\u4F60\u672C\u56DE\u5408\u7684\u653B\u51FB\u8303\u56F4+X\uFF08X\u4E3A\u5176\u88C5\u5907\u533A\u7684\u724C\u6570\uFF09\u3002\u82E5\u6B64\u724C\u4E3A\u88C5\u5907\u724C\u6216\u6B64\u724C\u9020\u6210\u4E86\u4F24\u5BB3\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E24\u5F20\u724C\u3002`;
        },
        discard: false,
        lose: false,
        log: false,
        prepare(cards2, player, targets) {
          targets[0].logSkill("dcshiju");
        },
        async content(event, trigger, player) {
          const card = event.cards[0], target = event.target;
          target.addTempSkill("dcshiju_targeted", "phaseUseAfter");
          if (target != player) {
            await player.give(card, target);
          } else if (get.type(card) == "equip" && get.position(card) == "e") {
            await player.give(card, target);
          }
          if (!target.getCards("h").includes(card)) {
            return;
          }
          const next = target.chooseUseTarget(card);
          const result = await next.forResult();
          if (!(result == null ? void 0 : result.bool)) {
            return;
          }
          const count = target.countCards("e");
          if (count > 0) {
            player.addTempSkill("dcshiju_range");
            player.addMark("dcshiju_range", count, false);
          }
          if (get.type(card) == "equip" || target.hasHistory("sourceDamage", (evt) => evt.getParent(3) === next)) {
            await game.asyncDraw([player, target], 2);
          }
        },
        ai: {
          order: 8,
          result: {
            target(player, target) {
              const card = ui.selected.cards[0];
              if (!card) {
                return;
              }
              if (target.hasSkillTag("nogain")) {
                return 0;
              }
              if (card.name == "du" && target.hasSkillTag("nodu")) {
                return 0;
              }
              if (get.value(card) < 0) {
                return -5;
              }
              const nh = target.countCards("h");
              return Math.max(1, 5 - nh);
            }
          }
        }
      },
      range: {
        charlotte: true,
        onremove: true,
        mod: {
          attackRange(player, num) {
            return num + player.countMark("dcshiju_range");
          }
        },
        intro: { content: "\u672C\u56DE\u5408\u653B\u51FB\u8303\u56F4+#" }
      },
      targeted: { charlotte: true }
    }
  },
  dcyingshi: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      var _a;
      if (!event.isFirstTarget) {
        return false;
      }
      if ((_a = event.card.storage) == null ? void 0 : _a.dcyingshi) {
        return false;
      }
      return get.type(event.card) === "trick";
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget().set("prompt", get.prompt2(event.skill)).set("filterTarget", (card, player2, target) => {
        return get.event().getTrigger().targets.includes(target);
      }).set("ai", (target) => {
        const player2 = get.player(), trigger2 = get.event().getTrigger();
        const num = player2.countCards("e");
        const effect = get.effect(target, trigger2.card, player2, player2);
        if (!num) {
          if (effect > 0 && get.attitude(player2, target) < 0) {
            return 0;
          }
          return effect;
        }
        return Math.max(effect, get.effect(target, { name: "guohe_copy2" }, target, player2) * num);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0], count = player.countCards("e") + 1;
      let result;
      const prompt = `###${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u5E94\u65F6\u3011###\u5F03\u7F6E${get.cnNumber(count)}\u5F20\u724C\uFF0C\u4EE4\u5176\u672C\u56DE\u5408\u4E0D\u80FD\u518D\u53D1\u52A8\u3016\u5E94\u65F6\u3017\uFF0C\u6216\u4EE4\u5176\u4E8E\u6B64\u724C\u7ED3\u7B97\u540E\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u540C\u540D\u724C"`;
      result = await target.chooseToDiscard(prompt, count, "he").set("ai", (card) => {
        if (get.event().goon) {
          return 15 - get.value(card);
        }
        return 0;
      }).set("goon", !get.tag(trigger.card, "norepeat") && get.effect(target, trigger.card, trigger.player, target) < 0).forResult();
      if (result == null ? void 0 : result.bool) {
        player.tempBanSkill("dcyingshi");
      } else {
        const cardx = {
          name: trigger.card.name,
          nature: trigger.card.nature,
          isCard: true,
          storage: { dcyingshi: true }
        };
        player.when({ global: "useCardAfter" }).filter((evt) => evt === trigger.getParent()).step(async (event2, trigger2, player2) => {
          const next = player2.useCard(get.copy(cardx), target, false);
          if (trigger2.addedTarget) {
            next.addedTarget = trigger2.addedTarget;
          }
          if (trigger2.addedTargets && trigger2.addedTargets.length) {
            next.addedTargets = trigger2.addedTargets.slice(0);
          }
        });
      }
    }
  },
  //公孙修
  dcgangu: {
    audio: 2,
    trigger: { global: "loseHpAfter" },
    filter(event, player) {
      return event.player !== player;
    },
    usable: 1,
    forced: true,
    async content(event, trigger, player) {
      await player.draw(3);
      if (!player.isMinHp()) {
        await player.loseHp();
      }
    },
    ai: {
      combo: "dckuizhen",
      halfneg: true
    }
  },
  dckuizhen: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCards("h", (card) => game.hasPlayer((current) => current != player && lib.filter.canBeGained(card, player, current)));
    },
    filterTarget(card, player, target) {
      var _a;
      if (target == player || !((_a = ui.selected.cards) == null ? void 0 : _a.length)) {
        return false;
      }
      return ui.selected.cards.every((cardx) => lib.filter.canBeGained(cardx, player, target));
    },
    filterCard: true,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    position: "h",
    check(card) {
      return 8 - get.value(card);
    },
    discard: false,
    lose: false,
    delay: 0,
    usable: 1,
    async content(event, trigger, player) {
      const {
        targets: [target],
        cards: cards2
      } = event;
      const num = cards2.length;
      const next = player.give(cards2, target);
      next.gaintag.add(event.name);
      await next;
      await player.randomGain({ num, position: "h", target });
    },
    ai: {
      order: 1,
      result: {
        player: 1,
        target: -1
      }
    },
    group: ["dckuizhen_effect"],
    subSkill: {
      effect: {
        audio: "dckuizhen",
        forced: true,
        locked: false,
        trigger: { global: ["useCard", "phaseEnd"] },
        filter(event, player) {
          const target = event.player;
          if (event.name == "phase") {
            return game.hasPlayer((current) => {
              return !current.hasCards("h", (card) => card.hasGaintag("dckuizhen")) && current.hasHistory("lose", (evt) => {
                for (const i in evt.gaintag_map) {
                  if (evt.gaintag_map[i].includes("dckuizhen")) {
                    return true;
                  }
                }
                return false;
              });
            });
          }
          return target.hasHistory("lose", (evt) => {
            if (evt.getParent() != event) {
              return false;
            }
            for (const i in evt.gaintag_map) {
              if (evt.gaintag_map[i].includes("dckuizhen")) {
                return true;
              }
            }
            return false;
          });
        },
        logTarget(event, player) {
          if (event.name == "useCard") {
            return event.player;
          }
          return game.filterPlayer((current) => {
            return !current.hasCards("h", (card) => card.hasGaintag("dckuizhen")) && current.hasHistory("lose", (evt) => {
              for (const i in evt.gaintag_map) {
                if (evt.gaintag_map[i].includes("dckuizhen")) {
                  return true;
                }
              }
              return false;
            });
          }).sortBySeat();
        },
        async content(event, trigger, player) {
          const targets = event.targets;
          if (trigger.name == "useCard") {
            await player.draw({ num: 1 });
          } else {
            await game.doAsyncInOrder(targets, async (target) => {
              await target.loseHp();
            });
          }
        }
      }
    }
  },
  //刘理
  dcfuli: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countDiscardableCards(player, "h");
    },
    usable: 1,
    async content(event, trigger, player) {
      await player.showHandcards(get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u629A\u9ECE\u3011");
      const getNum = (type) => {
        let num = ["basic", "trick", "equip"].indexOf(type);
        if (num === -1) {
          num = 3;
        }
        return num;
      };
      const types = player.getDiscardableCards(player, "h").reduce((list, card) => {
        return list.add(get.type2(card));
      }, []).sort((a, b) => getNum(a) - getNum(b));
      if (types.length) {
        const { control } = await player.chooseControl(types).set("ai", () => {
          const player2 = get.event().player, types2 = get.event().controls.slice();
          const getNum2 = (type) => {
            const cards2 = player2.getDiscardableCards(player2, "h").filter((card) => get.type2(card) == type);
            const countCards = (target, player3, cards3) => {
              return target.countCards("h") - (target == player3 ? cards3.length : 0);
            };
            const max = game.findPlayer((target) => {
              return !game.hasPlayer((target2) => {
                return countCards(target2, player2, cards2) > countCards(target, player2, cards2);
              });
            }).countCards("h");
            return Math.min(
              max,
              cards2.reduce((sum, card) => sum + get.cardNameLength(card), 0)
            ) / cards2.length;
          };
          return types2.sort((a, b) => {
            return getNum2(b) - getNum2(a);
          })[0];
        }).set("prompt", "\u5F03\u7F6E\u4E00\u79CD\u7C7B\u522B\u7684\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u6478\u8FD9\u4E9B\u724C\u7684\u540D\u5B57\u5B57\u6570\u4E4B\u548C\u7684\u724C").forResult();
        if (control) {
          const cards2 = player.getDiscardableCards(player, "h").filter((card) => get.type2(card) == control);
          await player.discard(cards2);
          const max = game.findPlayer((target) => target.isMaxHandcard()).countCards("h");
          const num = Math.min(
            max,
            cards2.reduce((sum, card) => sum + get.cardNameLength(card), 0)
          );
          if (num) {
            await player.draw(num);
          }
          const goon = cards2.some((card) => get.is.damageCard(card));
          const { bool, targets } = await player.chooseTarget("\u629A\u9ECE\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272\u7684\u653B\u51FB\u8303\u56F4" + (goon ? "\u51CF\u81F30" : "-1") + "\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\uFF1F", (card, player2, target) => {
            return !get.event().goon || target.getAttackRange() > 0;
          }).set("ai", (target) => {
            const player2 = get.event().player, num2 = target.getAttackRange();
            if (get.attitude(player2, target) > 0) {
              return -1;
            }
            if (get.event().goon) {
              return num2;
            }
            if (num2 < 1) {
              return 1 / (1 - num2);
            }
            return 5 / num2;
          }).set("goon", goon).forResult();
          if (bool) {
            const target = targets[0];
            player.line(target);
            target.addSkill("dcfuli_range");
            target.addMark("dcfuli_range", goon ? target.getAttackRange() : 1, false);
            player.when(["phaseBegin", "dieBegin"]).step(async () => {
              target.removeMark("dcfuli_range", target.countMark("dcfuli_range"), false);
              if (!target.hasMark("dcfuli_range")) {
                target.removeSkill("dcfuli_range");
              }
            });
          }
        }
      }
    },
    ai: {
      order: 1,
      result: {
        player(player) {
          const types = player.getDiscardableCards(player, "h").reduce((list, card) => {
            return list.add(get.type2(card));
          }, []);
          if (!types.some((type) => {
            const cards2 = player.getDiscardableCards(player, "h").filter((card) => get.type2(card) == type);
            const countCards = (target, player2, cards3) => {
              return target.countCards("h") - (target == player2 ? cards3.length : 0);
            };
            return !game.filterPlayer((target) => {
              return !game.hasPlayer((target2) => {
                return countCards(target2, player, cards2) > countCards(target, player, cards2);
              });
            }).includes(player);
          })) {
            return 0;
          }
          return 1;
        }
      }
    },
    subSkill: {
      range: {
        charlotte: true,
        onremove: true,
        mod: {
          attackRange(player, num) {
            return num - player.countMark("dcfuli_range");
          }
        },
        marktext: " - ",
        intro: { content: "\u653B\u51FB\u8303\u56F4-#" }
      }
    }
  },
  dcdehua: {
    audio: 2,
    trigger: { global: "roundStart" },
    forced: true,
    async content(event, trigger, player) {
      const list = lib.inpile.filter((name) => {
        if (get.type(name) === "delay" || player.getStorage("dcdehua").includes(name)) {
          return false;
        }
        const card = new lib.element.VCard({ name, isCard: true });
        return get.tag(card, "damage") && player.hasUseTarget(card);
      });
      if (list.length) {
        const { bool, links } = await player.chooseButton(['###\u5FB7\u5316###<div class="text center">\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u672A\u4EE5\u6B64\u6CD5\u9009\u62E9\u8FC7\u4E14\u53EF\u4EE5\u4F7F\u7528\u7684\u4F24\u5BB3\u7C7B\u5361\u724C</div>', [list, "vcard"]], true).set("ai", (button) => {
          const name = button.link[2], player2 = get.player();
          let value = player2.getUseValue({ name, isCard: true }, null, true);
          if (player2.countCards("h", (card) => get.name(card) === name && player2.hasUseTarget(card))) {
            value /= 3;
          }
          if (name === "sha") {
            value /= 2;
          }
          return value;
        }).forResult();
        if (bool) {
          const name = links[0][2], card = new lib.element.VCard({ name, isCard: true });
          await player.chooseUseTarget(card, true);
          player.markAuto("dcdehua", [name]);
        }
      }
      if (!lib.inpile.some((name) => {
        if (get.type(name) === "delay") {
          return false;
        }
        const card = new lib.element.VCard({ name });
        return get.tag(card, "damage") && !player.getStorage("dcdehua").includes(name);
      })) {
        await player.removeSkills("dcdehua");
        player.addSkill("dcdehua_hand");
      }
    },
    mod: {
      maxHandcard(player, num) {
        return num + player.getStorage("dcdehua").length;
      },
      cardEnabled(card, player) {
        if (player.getStorage("dcdehua").includes(card.name) && (get.position(card) == "h" || card.cards && card.cards.some((i) => get.position(i) == "h"))) {
          return false;
        }
      },
      cardSavable(card, player) {
        if (player.getStorage("dcdehua").includes(card.name) && (get.position(card) == "h" || card.cards && card.cards.some((i) => get.position(i) == "h"))) {
          return false;
        }
      },
      aiValue(player, card) {
        if (player.getStorage("dcdehua").includes(get.name(card))) {
          return 0;
        }
      },
      aiUseful() {
        return lib.skill.dcdehua.mod.aiValue.apply(this, arguments);
      }
    },
    intro: {
      content(storage) {
        return "<li>\u624B\u724C\u4E0A\u9650+" + storage.length + "<br><li>\u4E0D\u80FD\u4F7F\u7528\u624B\u724C\u4E2D\u7684" + get.translation(storage);
      }
    },
    subSkill: {
      hand: {
        charlotte: true,
        mark: true,
        intro: { content: "\u4F24\u5BB3\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650" },
        mod: {
          ignoredHandcard(card) {
            if (get.is.damageCard(card)) {
              return true;
            }
          },
          cardDiscardable(card, _, name) {
            if (name == "phaseDiscard" && get.is.damageCard(card)) {
              return false;
            }
          }
        }
      }
    }
  },
  //蒋琬费祎
  dcshoucheng: {
    audio: "shoucheng",
    global: "dcshoucheng_ai",
    trigger: {
      global: ["equipAfter", "addJudgeAfter", "loseAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      const target = _status.currentPhase;
      return game.hasPlayer((current) => {
        if (target && current == target) {
          return false;
        }
        let evt = event.getl(current);
        return evt && evt.hs && evt.hs.length && current.countCards("h") == 0;
      });
    },
    async cost(event, trigger, player) {
      const targetx = _status.currentPhase;
      const targets = game.filterPlayer((current) => {
        if (targetx && current == targetx || !current.isIn()) {
          return false;
        }
        let evt = trigger.getl(current);
        return evt && evt.hs && evt.hs.length && current.countCards("h") == 0;
      }).sortBySeat(targetx || player);
      event.result = await player.chooseTarget("\u662F\u5426\u5BF9" + (targets.length > 1 ? "\u5176\u4E2D\u4E00\u540D\u89D2\u8272" : get.translation(targets[0])) + "\u53D1\u52A8\u3010\u5B88\u6210\u3011\uFF1F", "\u4EE4\u5176\u6478\u4E24\u5F20\u724C", (card, player2, target) => {
        return get.event().targets.includes(target);
      }).set("targets", targets).set("ai", (target) => get.attitude(get.event().player, target)).forResult();
    },
    usable: 1,
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (get.mode() != "identity" || player.identity != "nei") {
        player.addExpose(0.2);
      }
      target.draw(2);
    },
    subSkill: {
      ai: {
        ai: {
          noh: true,
          skillTagFilter(player, tag, arg) {
            if (player === _status.currentPhase || player.countCards("h") != 1) {
              return false;
            }
            return game.hasPlayer((current) => {
              return current.hasSkill("dcshoucheng") && get.attitude(current, player) > 0;
            });
          }
        }
      }
    }
  },
  //乐大乔
  dczixi: {
    init() {
      game.addGlobalSkill("dczixi_judge");
      game.broadcastAll(() => lib.skill.dczixi.video());
    },
    video() {
      const list = lib.skill.dczixi.zixiList;
      for (const name of list) {
        const namex = "dczixi_" + name;
        if (!lib.card[namex]) {
          lib.card[namex] = {
            type: "special_delay",
            fullskin: true,
            noEffect: true,
            wuxieable: false,
            judgeSlots: [name]
          };
          lib.card[namex].cardimage = name;
          lib.translate[namex] = lib.translate[name] + "\xB7\u59CA\u5E0C";
          lib.translate[namex + "_info"] = "\u7531\u3010\u59CA\u5E0C\u3011\u6280\u80FD\u521B\u9020\u7684\u65E0\u6548\u679C\u3010" + lib.translate[name] + "\u3011";
        }
      }
    },
    audio: 2,
    trigger: { player: ["phaseUseBegin", "phaseUseEnd"] },
    filter(event, player) {
      return player.hasCards("he", (card) => {
        return card.hasGaintag("eternal_dcqiqin_tag") && lib.skill.dczixi.zixiList.some((name) => {
          return game.hasPlayer((target) => target.canAddJudge(get.autoViewAs({ name: "dczixi_" + name }, [card])));
        });
      });
    },
    zixiList: ["lebu", "bingliang", "shandian"],
    selectAi(player, names) {
      const maxMap = /* @__PURE__ */ new Map();
      const cards2 = player.getCards("he", (card) => {
        return card.hasGaintag("eternal_dcqiqin_tag") && get.value(card) < 7;
      });
      if (!cards2.length) {
        return maxMap;
      }
      const targets = game.filterPlayer();
      const attitudeMap = /* @__PURE__ */ new Map();
      targets.forEach((target) => {
        attitudeMap.set(target, get.attitude(player, target));
      });
      for (const name of names) {
        let max = [0, null, null];
        let res = [null, null, 0];
        for (const card of cards2) {
          const card1 = get.autoViewAs({ name: `dczixi_${name}` }, [card]);
          const card2 = get.autoViewAs({ name }, [card]);
          for (const target of targets.filter((current) => current.canAddJudge(card1))) {
            const eff = get.effect(target, card2, player, player);
            const attitude = attitudeMap.get(target);
            if (attitude > 0) {
              if (-eff > res[2]) {
                res = [target, card, -eff / 16];
              }
            } else {
              if (eff > res[2]) {
                res = [target, card, eff];
              }
            }
            if (res[0] && res[2] > max[0]) {
              max = [res[2], res[1], res[0]];
            }
          }
        }
        maxMap.set(get.translation(name), max);
      }
      return maxMap;
    },
    async cost(event, trigger, player) {
      var _a, _b;
      game.addVideo("skill", player, ["dczixi", []]);
      const dialog = [];
      dialog.push(`###${get.prompt("dczixi")}###<div class="text center">\u5C06\u81F3\u591A\u4E24\u5F20\u201C\u7434\u201D\u4EE5\u4F60\u9009\u62E9\u7684\u724C\u540D\u7F6E\u4E8E\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u533A</div>`);
      const hs = player.getCards("h", (card) => card.hasGaintag("eternal_dcqiqin_tag"));
      const es = player.getCards("e", (card) => card.hasGaintag("eternal_dcqiqin_tag"));
      if (hs.length) {
        dialog.addArray(['<div class="text center">\u4F60\u7684\u624B\u724C</div>', hs]);
      }
      if (es.length) {
        dialog.addArray(['<div class="text center">\u4F60\u7684\u88C5\u5907</div>', es]);
      }
      const names = lib.skill.dczixi.zixiList.filter((name) => {
        return player.hasCards("he", (card) => {
          return card.hasGaintag("eternal_dcqiqin_tag") && game.hasPlayer((target) => target.canAddJudge(get.autoViewAs({ name: "dczixi_" + name }, [card])));
        });
      });
      let map = {};
      for (const name of names) {
        map[get.translation(name)] = name;
      }
      const maxMap = lib.skill.dczixi.selectAi(player, Object.values(map));
      dialog.push([Object.keys(map), "tdnodes"]);
      const result = await player.chooseButtonTarget({
        createDialog: dialog,
        filterButton(button) {
          const type = typeof button.link, card = button.link;
          const { player: player2, map: map2 } = get.event();
          if (type == "string") {
            if (ui.selected.buttons.filter((button2) => typeof button2.link == "string").length < 2) {
              const name = map2[card];
              return game.hasPlayer((target) => {
                return player2.hasCards("he", (cardx) => {
                  return cardx.hasGaintag("eternal_dcqiqin_tag") && target.canAddJudge(get.autoViewAs({ name: "dczixi_" + name }, [cardx]));
                });
              });
            }
          } else {
            if (ui.selected.buttons.filter((button2) => typeof button2.link != "string").length < 2) {
              const names2 = ui.selected.buttons.filter((button2) => typeof button2.link == "string").map((button2) => map2[button2.link]);
              if (names2.length) {
                return game.hasPlayer((target) => {
                  return names2.some((name) => card.hasGaintag("eternal_dcqiqin_tag") && target.canAddJudge(get.autoViewAs({ name: "dczixi_" + name }, [card])));
                });
              }
            }
          }
          return false;
        },
        selectButton: [1, 4],
        filterTarget(card, player2, target) {
          const links = ui.selected.buttons.map((button) => button.link);
          const map2 = get.event().map;
          const namex = links.filter((link) => typeof link == "string"), cards2 = links.filter((link) => !namex.includes(link));
          for (let i = 0; i < namex.length; i++) {
            const name = map2[namex[i]], card2 = cards2[i];
            if (!target.canAddJudge(get.autoViewAs({ name: "dczixi_" + name }, [card2]))) {
              return false;
            }
          }
          return true;
        },
        filterOk() {
          if (![2, 4].includes(ui.selected.buttons.length)) {
            return false;
          }
          return ui.selected.buttons.filter((button) => typeof button.link == "string").length == ui.selected.buttons.filter((button) => typeof button.link != "string").length;
        },
        ai1(button) {
          const { maxMap: maxMap2 } = get.event();
          const size = maxMap2.size;
          if (!size) {
            return 0;
          }
          if (ui.selected.buttons.length > 1) {
            return 0;
          }
          if (!ui.selected.buttons.length) {
            if (typeof button.link !== "string") {
              return 0;
            }
            const val = maxMap2.get(button.link);
            if (!val) {
              return 0;
            }
            return val[0];
          } else {
            if (typeof button.link == "string") {
              return 0;
            }
            if (ui.selected.buttons.some((btn) => {
              var _a2;
              return typeof btn.link == "string" && ((_a2 = maxMap2.get(btn.link)) == null ? void 0 : _a2[1]) == button.link;
            })) {
              return 1;
            }
            return 0;
          }
        },
        ai2(target) {
          const { maxMap: maxMap2 } = get.event();
          if (ui.selected.buttons.some((btn) => {
            var _a2;
            return typeof btn.link == "string" && ((_a2 = maxMap2.get(btn.link)) == null ? void 0 : _a2[2]) == target;
          })) {
            return 1;
          }
          return 0;
        },
        complexSelect: true,
        complexTarget: true
      }).set("map", map).set("maxMap", maxMap).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length) && ((_b = result.targets) == null ? void 0 : _b.length)) {
        event.result = {
          bool: true,
          cost_data: result.links,
          targets: result.targets
        };
      }
    },
    async content(event, trigger, player) {
      const {
        targets: [target],
        cost_data: links
      } = event;
      const namex = links.filter((link) => typeof link == "string"), cards2 = links.filter((link) => !namex.includes(link));
      const names = lib.skill.dczixi.zixiList.filter((name) => {
        return player.hasCards("he", (card) => {
          return card.hasGaintag("eternal_dcqiqin_tag") && game.hasPlayer((target2) => target2.canAddJudge(get.autoViewAs({ name: "dczixi_" + name }, [card])));
        });
      });
      let map = {};
      for (const name of names) {
        map[get.translation(name)] = name;
      }
      player.$give(cards2, target, false);
      await game.delay(0.5);
      for (let i = 0; i < namex.length; i++) {
        const name = map[namex[i]], card = cards2[i];
        await target.addJudge({ name: "dczixi_" + name }, [card]);
      }
    },
    ai: { combo: "dcqiqin" },
    group: "dczixi_effect",
    subSkill: {
      judge: {
        ai: {
          threaten(player, target) {
            if (!player.hasSkill("dczixi") || ![1, 2, 3].includes(target.countCards("j"))) {
              return;
            }
            return 3 + target.countCards("j");
          }
        }
      },
      effect: {
        audio: "dczixi",
        trigger: { player: "useCardToTargeted" },
        filter(event, player) {
          return event.isFirstTarget && event.targets.length == 1 && [1, 2, 3].includes(event.target.countCards("j")) && (get.type(event.card) == "basic" || get.type(event.card) == "trick");
        },
        prompt2(event, player) {
          const target = event.target, str = get.translation(target);
          return ["\u4EE4" + get.translation(event.card) + "\u5BF9" + str + "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21", "\u6478\u4E24\u5F20\u724C", "\u83B7\u5F97" + str + "\u5224\u5B9A\u533A\u548C\u88C5\u5907\u533A\u91CC\u7684\u6240\u6709\u724C\uFF0C\u5E76\u5BF9\u5176\u9020\u62103\u70B9\u4F24\u5BB3"][target.countCards("j") - 1];
        },
        check(event, player) {
          const target = event.target, num = target.countCards("j");
          if (num == 2) {
            return true;
          }
          if (num == 1) {
            return get.effect(target, event.card, player, player) > 0;
          }
          return get.attitude(player, target) < 0 && get.damageEffect(target, player, player) > 0;
        },
        logTarget: "target",
        async content(event, trigger, player) {
          const target = trigger.target, num = target.countCards("j");
          switch (num) {
            case 1:
              trigger.getParent().effectCount++;
              game.log(trigger.card, "\u989D\u5916\u7ED3\u7B97\u4E00\u6B21");
              break;
            case 2:
              await player.draw(2);
              break;
            case 3:
              const cards2 = target.getGainableCards(player, "ej");
              if (cards2.length) {
                await player.gain({ cards: cards2, source: target, animate: "giveAuto", bySelf: true });
              }
              await target.damage(3);
              break;
          }
        },
        ai: {
          effect: {
            player_use(card, player, target) {
              if (!target || player._dczixi_effect_use || get.tag(card, "multitarget")) {
                return;
              }
              let js = target.countCards("j");
              if (js == 1) {
                return [2, 0, 2, 0];
              } else if (js == 2) {
                return [1, 2];
              } else if (js == 3 && get.attitude(player, target) < 0) {
                player._dczixi_effect_use = true;
                let eff = get.damageEffect(target, player, player);
                delete player._dczixi_effect_use;
                if (eff > 0) {
                  return [1, 0, 1, -6];
                }
              }
            }
          }
        }
      }
    }
  },
  //孔融
  dckrmingshi: {
    audio: "mingshi",
    trigger: { player: "damageBegin4" },
    filter(event, player) {
      return event.source && event.source.countCards("h") > player.countCards("h");
    },
    forced: true,
    logTarget: "source",
    async content(event, trigger, player) {
      const target = trigger.source;
      const { bool } = await target.chooseToDiscard("\u540D\u58EB\uFF1A\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u6216\u4EE4\u5BF9" + get.translation(player) + "\u9020\u6210\u7684\u4F24\u5BB3-1").set("ai", (card) => {
        if (get.event().goon) {
          return 0;
        }
        return 6 - get.value(card);
      }).set("goon", get.damageEffect(player, target, target) <= 0).forResult();
      if (!bool) {
        trigger.num--;
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "damage") && target != player) {
            if (_status.event.name == "dckrmingshi") {
              return;
            }
            if (get.attitude(player, target) > 0 && current < 0) {
              return "zeroplayertarget";
            }
            var bs = player.getCards("h");
            bs.remove(card);
            if (card.cards) {
              bs.removeArray(card.cards);
            } else {
              bs.removeArray(ui.selected.cards);
            }
            if (bs.length > target.countCards("h")) {
              if (bs.some((bsi) => get.value(bsi) < 7)) {
                return [1, 0, 1, -0.5];
              }
              return [1, 0, 0.3, 0];
            }
            return [1, 0, 1, -0.5];
          }
        }
      }
    }
  },
  //新服SP孟获
  dcmanwang: {
    audio: "spmanwang",
    inherit: "spmanwang",
    check(card) {
      var player = _status.event.player;
      var max = Math.min(player.isDamaged() ? 3 : 2, 4 - player.countMark("dcmanwang"));
      if (!max && !player.hasSkill("dcpanqin")) {
        return 0;
      }
      if (max == 0 && ui.selected.length > 0) {
        return 0;
      }
      return 7 - ui.selected.cards.length - get.value(card);
    },
    async content(event, trigger, player) {
      const num = Math.min(event.cards.length, 4 - player.countMark("dcmanwang"));
      if (num >= 1) {
        await player.addSkills("dcpanqin");
      }
      if (num >= 2) {
        await player.draw();
      }
      if (num >= 3) {
        await player.recover();
      }
      if (num >= 4) {
        await player.draw({ num: 2 });
        await player.removeSkills("dcpanqin");
      }
    },
    ai: {
      order: 2,
      result: {
        player(player, target) {
          if (player.getUseValue({ name: "nanman" }) <= 0) {
            return 0;
          }
          if (player.getStat("skill").spmanwang && player.hasSkill("dcpanqin")) {
            return 0;
          }
          return 1;
        }
      }
    },
    derivation: "dcpanqin"
  },
  dcpanqin: {
    audio: "sppanqin",
    inherit: "sppanqin",
    async content(event, trigger, player) {
      const cards2 = [];
      for (const evt of player.getHistory("lose", (evt2) => evt2.type === "discard" && evt2.getParent(trigger.name) === trigger)) {
        for (const card of evt.cards2) {
          if (get.position(card, true) === "d") {
            cards2.add(card);
          }
        }
      }
      player.addTempSkill("dcpanqin_eff");
      await player.chooseUseTarget({
        forced: true,
        card: get.autoViewAs({ name: "nanman" }),
        cards: cards2
      });
    },
    subSkill: {
      eff: {
        charlotte: true,
        trigger: { player: "useCard" },
        filter(event, player) {
          return event.card.name == "nanman" && event.getParent(2).name == "dcpanqin" && player.countMark("dcmanwang") < 4 && player.hasSkill("dcmanwang", null, null, false) && event.cards.length <= event.targets.length;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const { source, target, targets, card, cards: cards2, skill, forced, num } = event;
          player.addMark("dcmanwang", 1, false);
          switch (player.countMark("dcmanwang")) {
            case 1: {
              await player.draw(2);
              await player.removeSkills("dcpanqin");
              break;
            }
            case 2: {
              await player.recover();
              break;
            }
            case 3: {
              await player.draw();
              break;
            }
            case 4: {
              await player.addSkills("dcpanqin");
              break;
            }
          }
          await player.gainMaxHp();
          await player.recover();
        }
      }
    }
  },
  //小乔
  dcqiqin: {
    audio: 2,
    audioname: ["yue_daqiao"],
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    async content(event, trigger, player) {
      const cards2 = player.getCards("h");
      player.addGaintag(cards2, "eternal_dcqiqin_tag");
    },
    group: "dcqiqin_restore",
    subSkill: {
      tag: {},
      restore: {
        audio: "dcqiqin",
        audioname: ["yue_daqiao"],
        trigger: { player: "phaseZhunbeiBegin" },
        filter(event, player) {
          return Array.from(ui.discardPile.childNodes).some((card) => card.hasGaintag("eternal_dcqiqin_tag"));
        },
        forced: true,
        async content(event, trigger, player) {
          const cards2 = Array.from(ui.discardPile.childNodes).filter((card) => card.hasGaintag("eternal_dcqiqin_tag"));
          await player.gain({
            cards: cards2,
            animate: "gain2"
          });
        }
      }
    },
    mod: {
      ignoredHandcard(card, player) {
        if (card.hasGaintag("eternal_dcqiqin_tag")) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && card.hasGaintag("eternal_dcqiqin_tag")) {
          return false;
        }
      }
    }
  },
  dcweiwan: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCards(lib.skill.dcweiwan.position, (card) => {
        return lib.skill.dcweiwan.filterCard(card, player);
      }) && game.hasPlayer((target) => {
        return lib.skill.dcweiwan.filterTarget(null, player, target);
      });
    },
    filterCard(card, player) {
      return card.hasGaintag("eternal_dcqiqin_tag") && lib.filter.cardDiscardable(card, player);
    },
    filterTarget(card, player, target) {
      return target != player && target.hasCards("hej");
    },
    position: "he",
    check(card) {
      const player = _status.event.player;
      const target = game.players.reduce(
        (result, current) => {
          if (current === player) {
            return result;
          }
          const effect = Math.abs(lib.skill.dcweiwan.ai.result.target(player, current));
          return effect > result[1] ? [current, effect] : result;
        },
        [null, 0]
      )[0];
      return target ? lib.skill.dcweiwan.getWeiWanEffect(player, card, target) : 0;
    },
    usable: 1,
    async content(event, trigger, player) {
      const target = event.target;
      let suit = get.suit(event.cards[0], player);
      let cards2 = target.getCards("hej", (card) => get.suit(card, target) != suit && lib.filter.canBeGained(card, player, target));
      if (!cards2.length) {
        player.chat("\u65E0\u724C\u53EF\u5F97\uFF01\uFF01");
        return;
      }
      let suits = lib.suit.slice();
      suits.reverse();
      suits.add("none");
      suits.forEach((suit2) => {
        let cards22 = cards2.filter((card) => get.suit(card, target) == suit2);
        if (cards22.length) {
          cards22.randomRemove();
          cards2.removeArray(cards22);
        }
      });
      if (!cards2.length) {
        player.chat("\u65E0\u724C\u53EF\u5F97\uFF01\uFF01");
        return;
      }
      await player.gain(cards2, target, "give");
      switch (cards2.length) {
        case 1:
          await target.loseHp();
          break;
        case 2:
          player.addTempSkill("dcweiwan_buff");
          player.markAuto("dcweiwan_buff", [target]);
          break;
        case 3:
          player.addTempSkill("dcweiwan_debuff");
          player.markAuto("dcweiwan_debuff", [target]);
          break;
      }
    },
    ai: {
      order: 9,
      result: {
        target: (player, target) => {
          const att = get.sgn(get.attitude(player, target)) - 1;
          const cards2 = player.getCards(lib.skill.dcweiwan.position, (card) => lib.skill.dcweiwan.filterCard(card, player));
          return att * cards2.reduce((result, card) => {
            const effect = lib.skill.dcweiwan.getWeiWanEffect(player, card, target);
            return effect > result ? effect : result;
          }, 0);
        }
      },
      combo: "dcqiqin"
    },
    getWeiWanEffect(player, cardx, target) {
      const suit = get.suit(cardx, player);
      const cards2 = target.getCards("hej", (card) => get.suit(card, target) !== suit && lib.filter.canBeGained(card, player, target));
      const num = lib.suits.filter((suit2) => cards2.some((card) => get.suit(card, target) === suit2)).length;
      switch (num) {
        case 1:
          return num + Math.max(0, get.sgn(get.effect(target, { name: "losehp" }, player, player)));
        case 2:
          return num + player.countCards("he", (card) => player.canUse(card, target, false) && get.effect(target, card, player, player) > 0);
        case 3:
          return Math.ceil(num / 2);
        default:
          return num;
      }
    },
    subSkill: {
      buff: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u56DE\u5408\u5BF9$\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236" },
        mod: {
          targetInRange(card, player, target) {
            if (player.getStorage("dcweiwan_buff").includes(target)) {
              return true;
            }
          },
          cardUsableTarget(card, player, target) {
            if (player.getStorage("dcweiwan_buff").includes(target)) {
              return true;
            }
          }
        }
      },
      debuff: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u56DE\u5408\u4E0D\u80FD\u5BF9$\u4F7F\u7528\u724C" },
        mod: {
          playerEnabled(card, player, target) {
            if (player.getStorage("dcweiwan_debuff").includes(target)) {
              return false;
            }
          }
        }
      }
    }
  },
  //董昭
  dcyijia: {
    audio: 2,
    trigger: { global: "damageEnd" },
    filter(event, player) {
      if (!event.player.isIn()) {
        return false;
      }
      if (get.distance(player, event.player) > 1) {
        return false;
      }
      return player.canMoveCard(
        null,
        true,
        game.filterPlayer((i) => i != event.player),
        event.player,
        "canReplace"
      );
    },
    check(event, player) {
      return player.canMoveCard(
        true,
        true,
        game.filterPlayer((i) => i != event.player),
        event.player,
        "canReplace"
      );
    },
    prompt2(event, player) {
      return `\u5C06\u573A\u4E0A\u4E00\u5F20\u88C5\u5907\u724C\u79FB\u52A8\u81F3${get.translation(event.player)}\u7684\u88C5\u5907\u533A\u5185\uFF08\u66FF\u6362\u539F\u88C5\u5907\uFF09\u3002\u7136\u540E\u82E5\u5176\u56E0\u6B64\u8131\u79BB\u4E86\u4E00\u540D\u89D2\u8272\u7684\u653B\u51FB\u8303\u56F4\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002`;
    },
    logTarget: "player",
    line: false,
    async content(event, trigger, player) {
      const target = trigger.player;
      const inRangeList = game.filterPlayer((current) => current.inRange(target));
      await player.moveCard(
        true,
        game.filterPlayer((i) => i != target),
        target,
        "canReplace"
      ).set("nojudge", true);
      const leaveSomeone = inRangeList.some((current) => !current.inRange(target));
      if (leaveSomeone) {
        player.draw();
      }
    },
    ai: {
      maixie: true,
      expose: 0.2,
      threaten: 3.3
    }
  },
  dcdingji: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    direct: true,
    async content(event, trigger, player) {
      let result;
      result = await player.chooseTarget(get.prompt2("dcdingji")).set("ai", (target2) => {
        let att = get.attitude(get.player(), target2) / 2;
        const delta2 = 5 - target2.countCards("h");
        let fix = 1;
        const hs2 = target2.getCards("h");
        outer: for (let i = 0; i < hs2.length - 1; i++) {
          const name1 = get.name(hs2[i]);
          for (let j = i + 1; j < hs2.length; j++) {
            const name2 = get.name(hs2[j]);
            if (name1 == name2) {
              fix = 0.5;
              break outer;
            }
          }
        }
        if (delta2 > 0) {
          if (target2.hasSkillTag("nogain")) {
            att /= 3;
          }
          return Math.sqrt(delta2) * att * fix;
        }
        if (delta2 > -2 && att > 0) {
          return fix == 0.5 ? 0.1 : -1;
        }
        return -Math.sqrt(-delta2) * att / 2;
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.logSkill("dcdingji", target);
      if (target != player) {
        player.addExpose(0.3);
      }
      const delta = 5 - target.countCards("h");
      if (delta != 0) {
        await target[delta > 0 ? "draw" : "chooseToDiscard"](Math.abs(delta), true, "allowChooseAll");
      }
      await target.showHandcards();
      const hs = target.getCards("h");
      let hasSame = false;
      outer: for (let i = 0; i < hs.length - 1; i++) {
        const name1 = get.name(hs[i]);
        for (let j = i + 1; j < hs.length; j++) {
          const name2 = get.name(hs[j]);
          if (name1 == name2) {
            hasSame = true;
            break outer;
          }
        }
      }
      await game.delayex();
      if (hasSame) {
        return;
      }
      const list = get.inpileVCardList((info) => {
        if (!["basic", "trick"].includes(info[0])) {
          return false;
        }
        if (!target.hasUseTarget(new lib.element.VCard({ name: info[2], nature: info[3], isCard: true }))) {
          return false;
        }
        return hs.some((card) => {
          return get.name(card) == info[2] && get.is.sameNature([card, info[3]], true);
        });
      });
      if (!list.length) {
        return;
      }
      result = await target.chooseButton(["\u662F\u5426\u89C6\u4E3A\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u724C\uFF1F", [list, "vcard"]]).set("ai", (button) => {
        return get.player().getUseValue({ name: button.link[2] });
      }).forResult();
      if (result.bool) {
        target.chooseUseTarget(
          new lib.element.VCard({
            name: result.links[0][2],
            nature: result.links[0][3],
            isCard: true
          }),
          true,
          false
        );
      }
    }
  },
  //蒯祺
  dcliangxiu: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.hasCard((card) => {
        const type = get.type2(card, player);
        return player.hasCard((cardx) => {
          if (card == cardx) {
            return false;
          }
          return get.type2(cardx, player) != type;
        }, "he");
      }, "he");
    },
    filterCard(card, player) {
      if (!ui.selected.cards.length) {
        return true;
      }
      return get.type2(ui.selected.cards[0], player) != get.type2(card, player);
    },
    selectCard: 2,
    check(card) {
      const player = get.player();
      const bannedTypes = [];
      bannedTypes.addArray(player.getStorage("dcliangxiu"));
      if (!ui.selected.cards.length) {
        let val = get.value(card);
        if (val > 5.5) {
          return 0;
        }
        if (bannedTypes.includes(get.type2(card, player))) {
          return 7.5 - val;
        }
        return 5.5 - val;
      }
      bannedTypes.addArray(ui.selected.cards.map((card2) => get.type2(card2, player)));
      bannedTypes.add(get.type2(card, player));
      const filter = (card2) => !bannedTypes.includes(get.type2(card2, player));
      if (!get.cardPile(filter)) {
        return 0;
      }
      return 6 - get.value(card);
    },
    position: "he",
    complexCard: true,
    onremove: true,
    async content(event, trigger, player) {
      let cards2 = [];
      const bannedTypes = [];
      bannedTypes.addArray(event.cards.map((card) => get.type2(card, player)));
      bannedTypes.addArray(player.getStorage("dcliangxiu"));
      const filter = (card) => !bannedTypes.includes(get.type2(card, player));
      const piles = ["cardPile", "discardPile"];
      for (const pile of piles) {
        for (let i = 0; i < ui[pile].childNodes.length; i++) {
          const card = ui[pile].childNodes[i];
          if (filter(card)) {
            cards2.add(card);
            if (cards2.length >= 2) {
              break;
            }
          }
        }
        if (cards2.length >= 2) {
          break;
        }
      }
      if (!cards2.length) {
        player.chat("\u6CA1\u724C\u4E86\u2026");
        game.log("\u4F46\u662F\u54EA\u91CC\u90FD\u627E\u4E0D\u5230\u6CA1\u6709\u7B26\u5408\u6761\u4EF6\u7684\u724C\uFF01");
        return;
      }
      player.markAuto("dcliangxiu", cards2.map((card) => get.type2(card, false)).toUniqued());
      player.when({ global: "phaseChange" }).step(async () => {
        player.unmarkSkill("dcliangxiu");
      });
      if (_status.connectMode) {
        game.broadcastAll(() => _status.noclearcountdown = true);
      }
      let given_map = {};
      while (cards2.length) {
        let result;
        if (cards2.length == 1) {
          result = { bool: true, links: cards2.slice() };
        } else {
          result = await player.chooseCardButton("\u826F\u79C0\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u724C", cards2, [1, cards2.length], true).set("ai", (button) => {
            if (!ui.selected.buttons.length) {
              return get.buttonValue(button);
            }
            return 0;
          }).forResult();
        }
        const gives = result.links;
        const result2 = await player.chooseTarget("\u9009\u62E9\u83B7\u5F97" + get.translation(gives) + "\u7684\u89D2\u8272", cards2.length == 1).set("ai", (target) => {
          return get.attitude(get.event().player, target) * get.sgn(get.sgn(get.event().goon) + 0.5);
        }).set(
          "goon",
          gives.reduce((sum, card) => sum + get.value(card), 0)
        ).forResult();
        if (result2.bool) {
          cards2.removeArray(gives);
          const id = result2.targets[0].playerid;
          if (!given_map[id]) {
            given_map[id] = [];
          }
          given_map[id].addArray(gives);
        }
      }
      if (_status.connectMode) {
        game.broadcastAll(() => delete _status.noclearcountdown);
      }
      let list = [];
      for (const i in given_map) {
        const source = (_status.connectMode ? lib.playerOL : game.playerMap)[i];
        player.line(source, "green");
        game.log(source, "\u83B7\u5F97\u4E86", given_map[i]);
        list.push([source, given_map[i]]);
      }
      await game.loseAsync({
        gain_list: list,
        giver: player,
        animate: "gain2"
      }).setContent("gaincardMultiple");
      game.delayx();
    },
    intro: {
      content: "\u5DF2\u56E0\u6B64\u6280\u80FD\u83B7\u5F97\u8FC7$\u724C",
      onunmark: true
    },
    ai: {
      order: 2,
      result: { player: 1 }
    }
  },
  dcxunjie: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      if (["handcard", "hp"].every((i) => player.isTempBanned(`dcxunjie_${i}`))) {
        return false;
      }
      return player.hasHistory("gain", (evt) => {
        return !evt.getParent("phaseDraw", true);
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const choices = [];
      const choiceList = ["\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6570\u6478\u6216\u5F03\u7F6E\u81F3\u4E0E\u5176\u4F53\u529B\u503C\u76F8\u540C", "\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u4F53\u529B\u56DE\u590D\u6216\u5931\u53BB\u81F3\u4E0E\u5176\u624B\u724C\u6570\u76F8\u540C"];
      if (!player.isTempBanned("dcxunjie_handcard")) {
        choices.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "\uFF08\u5DF2\u88AB\u9009\u62E9\u8FC7\uFF09</span>";
      }
      if (!player.isTempBanned("dcxunjie_hp")) {
        choices.push("\u9009\u9879\u4E8C");
      } else {
        choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "\uFF08\u5DF2\u88AB\u9009\u62E9\u8FC7\uFF09</span>";
      }
      let result;
      if (_status.connectMode) {
        game.broadcastAll(() => {
          _status.noclearcountdown = true;
        });
      }
      if (choices.length == 1) {
        result = { control: choices[0] };
      } else {
        result = await player.chooseControl(choices, "cancel2").set("choiceList", choiceList).set("prompt", get.prompt("dcxunjie")).set("ai", () => {
          return get.event().choice;
        }).set(
          "choice",
          (() => {
            const getValue = (index2, target2) => {
              let att = get.attitude(player, target2);
              att = Math.sign(att) * Math.sqrt(Math.abs(att));
              let delt2 = target2.getHp(true) - target2.countCards("h");
              if (index2 == 1 && delt2 < 0) {
                delt2 = 0;
              }
              return (1 - 3 * index2) * att * delt2;
            };
            const list = game.filterPlayer().map((current) => {
              const val0 = getValue(0, current), val1 = getValue(1, current);
              return [val0, val1, Math.max(val0, val1)];
            }).sort((a, b) => {
              return b[2] - a[2];
            });
            const toChoose = list[0];
            if (toChoose[2] <= 0) {
              return "cancel2";
            }
            return toChoose[0] > toChoose[1] ? 0 : 1;
          })()
        ).forResult();
      }
      if (result.control == "cancel2") {
        if (_status.connectMode) {
          game.broadcastAll(() => {
            delete _status.noclearcountdown;
            game.stopCountChoose();
          });
        }
        return;
      }
      let prompt = "";
      const choice = result.control, index = choice == "\u9009\u9879\u4E00" ? 0 : 1;
      if (choices.length == 1) {
        prompt = `###${get.prompt("dcxunjie")}###<div class="text center">${choiceList[index]}</div>`;
      } else {
        prompt = `###\u6B89\u8282\uFF1A\u8BF7\u9009\u62E9\u4E00\u540D\u89D2\u8272###<div class="text center">${choiceList[index].replace("\u4E00\u540D", "\u8BE5")}</div>`;
      }
      result = await player.chooseTarget(prompt).set("ai", (target2) => {
        const player2 = get.player(), index2 = get.event().index;
        let att = get.attitude(player2, target2);
        att = Math.sign(att) * Math.sqrt(Math.abs(att));
        let delt2 = target2.getHp(true) - target2.countCards("h");
        if (index2 == 1 && delt2 < 0) {
          delt2 = 0;
        }
        return (1 - 2 * index2) * att * delt2;
      }).set("index", index).forResult();
      if (_status.connectMode) {
        game.broadcastAll(() => {
          delete _status.noclearcountdown;
          game.stopCountChoose();
        });
      }
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      player.logSkill("dcxunjie", target);
      player.tempBanSkill(`dcxunjie_${index == 0 ? "handcard" : "hp"}`, "roundStart", false);
      const delt = (target.getHp(true) - target.countCards("h")) * (1 - 2 * index);
      if (delt == 0) {
        return;
      } else if (index == 0) {
        target[delt > 0 ? "draw" : "chooseToDiscard"](Math.abs(delt), true, "allowChooseAll");
      } else {
        target[delt > 0 ? "recover" : "loseHp"](Math.abs(delt));
      }
    }
  },
  //乐蔡邕
  dcjiaowei: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    group: "dcjiaowei_prevent",
    async content(event, trigger, player) {
      const cards2 = player.getCards("h");
      player.addGaintag(cards2, "dcjiaowei_tag");
    },
    mod: {
      ignoredHandcard(card, player) {
        if (card.hasGaintag("dcjiaowei_tag")) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && card.hasGaintag("dcjiaowei_tag")) {
          return false;
        }
      }
    },
    subSkill: {
      prevent: {
        audio: "dcjiaowei",
        trigger: {
          player: "loseAfter",
          global: ["loseAsyncAfter", "addJudgeAfter", "equipAfter", "gainAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          var _a, _b, _c;
          if (player.hasSkill("dcjiaowei_effect")) {
            return false;
          }
          if (!((_c = (_b = (_a = event.getl) == null ? void 0 : _a.call(event, player)) == null ? void 0 : _b.hs) == null ? void 0 : _c.length)) {
            return false;
          }
          if (event.name === "lose") {
            return Object.values(event.gaintag_map).flat().includes("dcjiaowei_tag");
          }
          return player.hasHistory("lose", (evt) => {
            if (event !== evt.getParent()) {
              return false;
            }
            return Object.values(evt.gaintag_map).flat().includes("dcjiaowei_tag");
          });
        },
        forced: true,
        async content(event, trigger, player) {
          player.addTempSkill("dcjiaowei_effect");
        }
      },
      effect: {
        audio: "dcjiaowei",
        trigger: { player: "damageBegin4" },
        forced: true,
        async content(event, trigger, player) {
          player.removeSkill(event.name);
          trigger.cancel();
        },
        mark: true,
        intro: { content: "\u9632\u6B62\u672C\u56DE\u5408\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3" }
      }
    }
  },
  dcfeibai: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    locked: false,
    prompt(event, player) {
      const history = player.getHistory("useCard");
      const ind = history.indexOf(event) - 1, evt = history[ind];
      const len = get.cardNameLength(event.card) + (evt ? get.cardNameLength(evt.card) : 0);
      return `${get.prompt("dcfeibai")}\uFF08\u5B57\u6570\u4E4B\u548C\u4E3A${len}\uFF09`;
    },
    async content(event, trigger, player) {
      var _a;
      const history = player.getHistory("useCard");
      const ind = history.indexOf(trigger) - 1, evt = history[ind], cards2 = [];
      const len = get.cardNameLength(trigger.card) + (evt ? get.cardNameLength(evt.card) : 0);
      while (cards2.length < 2) {
        const card = get.cardPile((cardx) => get.cardNameLength(cardx, false) === len && !cards2.includes(cardx));
        if (!card) {
          break;
        }
        cards2.add(card);
      }
      if (cards2.length) {
        const result = await player.chooseCardButton(`\u98DE\u767D\uFF1A\u83B7\u5F97\u4E00\u5F20\u724C`, cards2, true).set("ai", (button) => get.value(button.link, player)).forResult();
        if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
          await player.gain(result.links, "gain");
        }
      } else {
        await player.draw(2).gaintag.add("dcjiaowei_tag");
        player.tempBanSkill(event.name);
      }
    },
    mod: {
      aiOrder(player, card, num) {
        const evt = player.getLastUsed();
        const len = get.cardNameLength(card) + (evt ? get.cardNameLength(evt.card) : 0);
        const cardx = get.cardPile((card2) => get.cardNameLength(card2, false) === len);
        if (cardx) {
          return num + 8 + (len == 2 || len == 4 ? 2 : 0);
        }
      }
    }
  },
  //庞山民
  dccaisi: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      return get.type(event.card) === "basic" && _status.currentPhase;
    },
    prompt2(event, player) {
      const num = Math.pow(2, player.countMark("dccaisi_more"));
      return `\u4ECE${player == _status.currentPhase ? "" : "\u5F03"}\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97${get.cnNumber(num)}\u5F20\u975E\u57FA\u672C\u724C`;
    },
    async content(event, trigger, player) {
      const position = player == _status.currentPhase ? "cardPile2" : "discardPile";
      let cards2 = [], num = Math.pow(2, player.countMark("dccaisi_more"));
      while (num > 0) {
        num--;
        let card = get[position]((card2) => get.type(card2) != "basic" && !cards2.includes(card2), "random");
        if (card) {
          cards2.add(card);
        } else {
          break;
        }
      }
      if (cards2.length) {
        await player.gain(cards2, "gain2");
      } else {
        player.chat("\u6CA1\u6709\u975E\u57FA\u672C\u724C\u2026");
        game.log(`\u4F46\u662F${position == "discardPile" ? "\u5F03" : ""}\u724C\u5806\u91CC\u6CA1\u6709\u975E\u57FA\u672C\u724C\uFF01`);
      }
      const sum = player.getHistory("useSkill", (evt) => evt.skill == "dccaisi").length;
      if (sum <= player.maxHp) {
        player.addTempSkill("dccaisi_more");
        player.setStorage("dccaisi_more", player.getStorage("dccaisi_more", 0) + 1);
      } else {
        player.tempBanSkill("dccaisi");
      }
    },
    subSkill: { more: { charlotte: true, onremove: true } }
  },
  dczhuoli: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    forced: true,
    filter(event, player) {
      return player.getHistory("useCard").length > player.getHp() || player.getHistory("gain").reduce((sum, evt) => sum + evt.cards.length, 0) > player.getHp();
    },
    async content(event, trigger, player) {
      if (player.maxHp < game.countPlayer2()) {
        await player.gainMaxHp();
      }
      await player.recover();
    }
  },
  //魏贾充
  dcbeini: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterCard(card, player) {
      const delt = player.countCards("h") - player.maxHp;
      return delt > 0;
    },
    selectCard() {
      const player = get.player();
      const delt = player.countCards("h") - player.maxHp;
      return delt > 0 ? delt : -1;
    },
    promptfunc: () => {
      const player = get.player();
      const delt = player.countCards("h") - player.maxHp;
      let str = "";
      if (delt > 0) {
        str += `\u5F03\u7F6E${get.cnNumber(delt)}\u5F20\u724C`;
      } else if (delt == 0) {
        str += `\u70B9\u51FB\u201C\u786E\u5B9A\u201D`;
      } else {
        str += `\u6478${get.cnNumber(-delt)}\u5F20\u724C`;
      }
      return `${str}\uFF0C\u7136\u540E\u9009\u62E9\u4E24\u540D\u89D2\u8272\uFF0C\u524D\u8005\u89C6\u4E3A\u5BF9\u540E\u8005\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u4E14\u8FD9\u4E24\u8005\u7684\u975E\u9501\u5B9A\u6280\u5931\u6548\u3002`;
    },
    allowChooseAll: true,
    async content(event, trigger, player) {
      if (player.countCards("h") < player.maxHp) {
        await player.drawTo(player.maxHp);
      }
      if (game.countPlayer() < 2) {
        return;
      }
      var result = await player.chooseTarget("\u6096\u9006\uFF1A\u8BF7\u9009\u62E9\u4E24\u540D\u89D2\u8272", "\u524D\u8005\u89C6\u4E3A\u5BF9\u540E\u8005\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u4E14\u8FD9\u4E24\u540D\u89D2\u8272\u7684\u975E\u9501\u5B9A\u6280\u5931\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002", true, 2, (card, player2, target2) => {
        var sha2 = new lib.element.VCard({ name: "sha", isCard: true });
        if (ui.selected.targets.length) {
          var targetx = ui.selected.targets[0];
          return targetx.canUse(sha2, target2, false);
        }
        return lib.filter.cardEnabled(sha2, target2);
      }).set("targetprompt", ["\u6253\u4EBA", "\u88AB\u6253"]).set("multitarget", true).set("ai", (target2) => {
        var aiTargets = get.event().aiTargets;
        if (aiTargets) {
          return aiTargets[ui.selected.targets.length] == target2 ? 10 : 0;
        }
        return 0;
      }).set(
        "aiTargets",
        (() => {
          var targets = [], eff = 0;
          var sha2 = new lib.element.VCard({ name: "sha", isCard: true });
          for (var user2 of game.filterPlayer()) {
            for (var target2 of game.filterPlayer()) {
              if (user2 == target2) {
                continue;
              }
              var targetsx = [user2, target2];
              targetsx.forEach((i) => i.addSkill("dcbeini_fengyin2"));
              var effx = get.effect(target2, sha2, user2, player);
              targetsx.forEach((i) => i.removeSkill("dcbeini_fengyin2"));
              if (user2 == player) {
                effx += 1;
              }
              if (get.attitude(player, user2) > 0) {
                effx -= 0.1;
              }
              if (effx > eff) {
                eff = effx;
                targets = targetsx;
              }
            }
          }
          if (targets.length) {
            return targets;
          }
          return null;
        })()
      ).forResult();
      if (result.bool) {
        var user = result.targets[0], target = result.targets[1];
        result.targets.forEach((i) => i.addTempSkill("dcbeini_fengyin"));
        var sha = new lib.element.VCard({ name: "sha", isCard: true });
        if (user.canUse(sha, target, false)) {
          user.useCard(sha, target, false, "noai");
        }
      }
    },
    ai: {
      order: 0.1,
      result: {
        player(player) {
          if (player.countCards("h") - player.maxHp >= 3) {
            return 1;
          }
          return game.hasPlayer((current) => get.attitude(player, current) <= 0) ? 1 : 0;
        }
      }
    },
    subSkill: {
      fengyin: {
        inherit: "fengyin"
      },
      fengyin2: {
        inherit: "fengyin"
      }
    }
  },
  dcshizong: {
    audio: 2,
    enable: "chooseToUse",
    hiddenCard(player, name) {
      if (get.type(name) != "basic") {
        return false;
      }
      return player.countCards("he") >= player.countMark("dcshizong_used") + 1;
    },
    filter(event, player) {
      if (event.type == "wuxie" || event.dcshizong) {
        return false;
      }
      if (player.countCards("he") < player.countMark("dcshizong_used") + 1) {
        return false;
      }
      return get.inpileVCardList((info) => {
        return info[0] == "basic";
      }).some((info) => event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event));
    },
    chooseButton: {
      dialog(event, player) {
        const vcards = get.inpileVCardList((info) => {
          if (info[0] != "basic") {
            return false;
          }
          const card = { name: info[2], nature: info[3], isCard: true };
          return event.filterCard(card, player, event);
        });
        return ui.create.dialog("\u6043\u7EB5", [vcards, "vcard"], "hidden");
      },
      check(button) {
        if (get.event().getParent().type != "phase") {
          return 1;
        }
        const player = get.player();
        const card = { name: button.link[2], nature: button.link[3] };
        if (game.hasPlayer((current) => {
          return player.canUse(card, current) && get.effect(current, card, player, player) > 0;
        })) {
          switch (button.link[2]) {
            case "tao":
              return 5;
            case "jiu":
              return 3.01;
            case "sha":
              if (button.link[3] == "fire") {
                return 2.95;
              } else if (button.link[3] == "thunder") {
                return 2.92;
              } else {
                return 2.9;
              }
          }
        }
        return 0;
      },
      backup(links, player) {
        return {
          filterCard: true,
          filterTarget: lib.filter.notMe,
          selectTarget: 1,
          selectCard: () => get.player().countMark("dcshizong_used") + 1,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            suit: "none",
            number: null,
            isCard: true
          },
          position: "he",
          popname: true,
          ignoreMod: true,
          ai1(card) {
            return 1 / (1.1 + Math.max(-1, get.value(card)));
          },
          ai2(target) {
            return get.attitude(get.player(), target);
          },
          async precontent(event, trigger, player2) {
            const target = event.result.targets[0];
            player2.addTempSkill("dcshizong_used");
            player2.addMark("dcshizong_used", 1, false);
            player2.logSkill("dcshizong", target);
            await player2.give(event.result.cards.slice(), target);
            const viewAs = new lib.element.VCard({
              name: event.result.card.name,
              nature: event.result.card.nature,
              isCard: true
            });
            let result = await target.chooseCard("\u6043\u7EB5\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u5E95\uFF1F", `\u82E5\u5982\u6B64\u505A\uFF0C${get.translation(player2)}\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20${get.translation(viewAs.nature)}\u3010${get.translation(viewAs.name)}\u3011`, "he").set("ai", (card) => {
              if (get.event().goon) {
                return 7 - get.value(card);
              }
              return 0;
            }).set("goon", get.attitude(target, player2) * (player2.getUseValue(viewAs) || 1) >= 1).forResult();
            if (result == null ? void 0 : result.bool) {
              const card = result.cards[0];
              await game.delayex();
              const next = target.loseToDiscardpile(card, ui.cardPile);
              next.log = false;
              if (get.position(card) == "e") {
                game.log(target, "\u5C06", card, "\u7F6E\u4E8E\u4E86\u724C\u5806\u5E95");
              } else {
                next.blank = true;
                game.log(target, "\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u4E86\u724C\u5806\u5E95");
              }
              await next;
              game.broadcastAll((viewAs2) => {
                lib.skill.dcshizong_backup2.viewAs = viewAs2;
              }, lib.skill.dcshizong_backup.viewAs);
              const evt2 = event.getParent();
              evt2.set("_backupevent", "dcshizong_backup2");
              evt2.set("openskilldialog", `\u8BF7\u9009\u62E9${get.translation(viewAs.nature)}${get.translation(viewAs.name)}\u7684\u76EE\u6807`);
              evt2.backup("dcshizong_backup2");
              evt2.set("norestore", true);
              evt2.set("custom", {
                add: {},
                replace: { window() {
                } }
              });
              evt2.goto(0);
              if (target != _status.currentPhase) {
                player2.tempBanSkill("dcshizong");
              }
            } else {
              target.chat("\u4E0D\u653E\uFF01");
              game.log(target, "\u9009\u62E9\u4E0D\u5C06\u724C\u7F6E\u4E8E\u724C\u5806\u5E95");
              var evt = event.getParent();
              evt.set("dcshizong", true);
              evt.goto(0);
              player2.tempBanSkill("dcshizong");
            }
            await game.delayx();
          },
          ai: { order: 10 }
        };
      },
      prompt(links, player) {
        return `###\u6043\u7EB5\uFF1A\u9009\u62E9\u8981\u4EA4\u51FA\u7684\u724C\u548C\u76EE\u6807\u89D2\u8272###\u5C06${get.cnNumber(player.countMark("dcshizong_used") + 1)}\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5176\u53EF\u4EE5\u9009\u62E9\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u5E95\uFF0C\u89C6\u4E3A\u4F60\u4F7F\u7528\u4E00\u5F20${get.translation(links[0][3] || "")}${get.translation(links[0][2])}\u3002`;
      }
    },
    ai: {
      order() {
        const player = get.player(), event = get.event();
        if (event.filterCard({ name: "jiu" }, player, event) && get.effect(player, { name: "jiu" }) > 0) {
          return get.order({ name: "jiu" }) + 0.1;
        }
        return get.order({ name: "sha" }) + 0.1;
      },
      respondSha: true,
      fireAttack: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (arg === "respond" || tag == "fireAttack") {
          return true;
        }
        if (player.countCards("he") < player.countMark("dcshizong_used") + 1) {
          return false;
        }
        if (tag == "respondSha") {
          return false;
        }
      },
      result: {
        player(player) {
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    subSkill: {
      backup: {},
      backup2: {
        filterCard: () => false,
        selectCard: -1,
        log: false
      },
      used: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u56DE\u5408\u5DF2\u53D1\u52A8#\u6B21\u3010\u6043\u7EB5\u3011" }
      }
    }
  },
  //张曼成
  dclvecheng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { target } = event;
      player.addTempSkill("dclvecheng_xiongluan");
      player.markAuto("dclvecheng_xiongluan", [target]);
      var cards2 = player.getCards("h", "sha");
      if (cards2.length) {
        player.addGaintag(cards2, "dclvecheng_xiongluan");
      }
    },
    ai: {
      threaten: 3.1,
      order: 3.5,
      expose: 0.2,
      result: {
        target(player, target) {
          if (player.getStorage("dclvecheng_xiongluan").includes(target)) {
            return 0;
          }
          if (target.hasSkillTag(
            "freeShan",
            false,
            {
              player,
              type: "use"
            },
            true
          )) {
            return -0.6;
          }
          var hs = player.countCards("h", (card) => {
            if (!player.canUse(card, target)) {
              return false;
            }
            return get.name(card) == "sha" && get.effect(target, card, player, player) > 0;
          });
          var ts = target.hp;
          if (hs >= ts && ts > 1) {
            return -2;
          }
          return -1;
        }
      }
    },
    subSkill: {
      xiongluan: {
        trigger: { player: ["phaseEnd", "useCard1"] },
        charlotte: true,
        forced: true,
        popup: false,
        onremove(player, skill) {
          player.removeGaintag(skill);
          delete player.storage[skill];
        },
        filter(event, player) {
          var _a;
          if (event.name == "useCard") {
            if (event.addCount === false || !((_a = event.targets) == null ? void 0 : _a.some((target) => player.getStorage("dclvecheng_xiongluan").includes(target)))) {
              return false;
            }
            return player.hasHistory("lose", (evt) => {
              const evtx = evt.relatedEvent || evt.getParent();
              if (evtx != event) {
                return false;
              }
              return Object.values(evt.gaintag_map).flat().includes("dclvecheng_xiongluan");
            });
          }
          return player.getStorage("dclvecheng_xiongluan").some((i) => i.isIn());
        },
        async content(event, trigger, player) {
          if (trigger.name == "useCard") {
            trigger.addCount = false;
            const stat = player.getStat().card, name = trigger.card.name;
            if (typeof stat[name] == "number") {
              stat[name]--;
            }
            return;
          }
          const targets = player.getStorage(event.name).slice().sortBySeat();
          if (!targets.length) {
            return;
          }
          while (targets.length && player.isIn()) {
            const target = targets.shift();
            await target.showHandcards();
            let cards2 = target.getCards("h", (card) => {
              return get.name(card) === "sha" && target.canUse(card, player, false);
            });
            if (!cards2.length) {
              continue;
            }
            let forced = false;
            while (cards2.length && player.isIn()) {
              const prompt2 = forced ? `\u63A0\u57CE\uFF1A\u9009\u62E9\u5BF9${get.translation(player)}\u4F7F\u7528\u7684\u3010\u6740\u3011` : `\u63A0\u57CE\uFF1A\u662F\u5426\u4F9D\u6B21\u5BF9${get.translation(player)}\u4F7F\u7528\u6240\u6709\u7684\u3010\u6740\u3011\uFF1F`;
              const result = await target.chooseToUse(
                forced,
                function(card, player2, event2) {
                  if (get.itemtype(card) != "card" || get.name(card) != "sha") {
                    return false;
                  }
                  return lib.filter.filterCard.apply(this, arguments);
                },
                prompt2
              ).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("filterTarget", function(card, player2, target2) {
                if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
                  return false;
                }
                return lib.filter.targetEnabled.apply(this, arguments);
              }).set("sourcex", player).forResult();
              if (result.bool) {
                cards2 = target.getCards("h", (card) => {
                  return get.name(card) === "sha" && target.canUse(card, player, false);
                });
                forced = true;
              } else {
                break;
              }
            }
          }
        },
        intro: { content: "\u5BF9$\u4F7F\u7528\u201C\u63A0\u57CE\u201D\u3010\u6740\u3011\u65E0\u4EFB\u4F55\u6B21\u6570\u9650\u5236" },
        mod: {
          cardUsableTarget(card, player, target) {
            if (!card.cards || card.cards.length != 1) {
              return;
            }
            if (card.name == "sha" && card.cards[0].hasGaintag("dclvecheng_xiongluan") && player.getStorage("dclvecheng_xiongluan").includes(target)) {
              return true;
            }
          }
        }
      }
    }
  },
  dczhongji: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      if (player.countCards("h") >= player.maxHp) {
        return false;
      }
      var suit = get.suit(event.card);
      return !lib.suit.includes(suit) || !player.countCards("h", { suit });
    },
    check(event, player) {
      var num = Math.min(20, player.maxHp - player.countCards("h"));
      if (num <= 0) {
        return false;
      }
      var numx = player.getHistory("useSkill", (evt) => {
        return evt.skill == "dczhongji";
      }).length + 1;
      if (numx > num) {
        return false;
      }
      if (_status.currentPhase != player) {
        return true;
      }
      if (player.hasCard((card) => {
        var suit = get.suit(card);
        return player.hasValueTarget(card) && !player.hasCard((cardx) => {
          return cardx != card && get.suit(cardx) == suit;
        });
      })) {
        return false;
      }
      return true;
    },
    prompt2(event, player) {
      var num = Math.min(20, player.maxHp - player.countCards("h"));
      var str = num > 0 ? "\u6478" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u7136\u540E" : "";
      return str + "\u5F03\u7F6E" + get.cnNumber(
        1 + player.getHistory("useSkill", (evt) => {
          return evt.skill == "dczhongji";
        }).length
      ) + "\u5F20\u724C";
    },
    async content(event, trigger, player) {
      const drawNum = Math.min(20, player.maxHp - player.countCards("h"));
      if (drawNum > 0) {
        await player.draw({
          num: drawNum
        });
      }
      const discardNum = player.getHistory("useSkill", (evt) => evt.skill == "dczhongji").length;
      await player.chooseToDiscard({
        prompt: "\u87BD\u96C6\uFF1A\u8BF7\u5F03\u7F6E" + get.cnNumber(discardNum) + "\u5F20\u724C",
        position: "he",
        forced: true,
        selectCard: discardNum,
        ai: get.unuseful
      });
    },
    ai: {
      threaten: 3.2
    }
  },
  //乐周妃
  dclingkong: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return (event.name != "phase" || game.phaseNumber == 0) && player.countCards("h");
    },
    async content(event, trigger, player) {
      const cards2 = player.getCards("h");
      if (cards2.length) {
        player.addGaintag(cards2, "dclingkong_tag");
      }
    },
    mod: {
      ignoredHandcard(card, player) {
        if (card.hasGaintag("dclingkong_tag")) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && card.hasGaintag("dclingkong_tag")) {
          return false;
        }
      }
    },
    group: "dclingkong_marker",
    subSkill: {
      marker: {
        audio: "dclingkong",
        trigger: {
          player: "gainAfter",
          global: "loseAsyncAfter"
        },
        forced: true,
        filter: (event, player) => {
          var _a, _b;
          const phaseDraw = event.getParent("phaseDraw");
          if ((phaseDraw == null ? void 0 : phaseDraw.player) === player) {
            return false;
          }
          const history = player.getHistory("gain", (evt2) => {
            const phaseDraw2 = evt2.getParent("phaseDraw");
            return !phaseDraw2 || phaseDraw2.player !== player;
          });
          const evt = event.name == "loseAsync" ? (_a = event.childEvents) == null ? void 0 : _a.find((evtx) => evtx.name == "gain" && evtx.player == player) : event;
          if (history.indexOf(evt) !== 0) {
            return false;
          }
          const hs = player.getCards("h");
          if (!hs.length) {
            return false;
          }
          const cards2 = (_b = event.getg) == null ? void 0 : _b.call(event, player);
          return cards2 == null ? void 0 : cards2.some((card) => hs.includes(card));
        },
        async content(event, trigger, player) {
          let hs = player.getCards("h"), cards2 = trigger.getg(player);
          cards2 = cards2.filter((card) => hs.includes(card));
          if (cards2.length) {
            player.addGaintag(cards2, "dclingkong_tag");
          }
          await game.delayx();
        }
      }
    }
  },
  dcxianshu: {
    audio: 2,
    enable: "phaseUse",
    filter: (event, player) => {
      return game.hasPlayer((current) => current != player) && player.hasCard((card) => card.hasGaintag("dclingkong_tag"), "h");
    },
    filterCard: (card) => card.hasGaintag("dclingkong_tag"),
    filterTarget: lib.filter.notMe,
    discard: false,
    lose: false,
    delay: false,
    position: "h",
    check: (card) => {
      const player = _status.event.player, event = _status.event, color = get.color(card);
      if (color == "red") {
        return (event.getTempCache("dcxianshu", "red") || event.putTempCache(
          "dcxianshu",
          "red",
          game.hasPlayer((current) => {
            return current != player && current.hp <= player.hp && current.isDamaged() && get.recoverEffect(current, player, player) > 0;
          }).toString()
        )) == "true" ? 7 - get.value(card) : 0;
      } else if (color == "black") {
        return (event.getTempCache("dcxianshu", "black") || event.putTempCache(
          "dcxianshu",
          "black",
          game.hasPlayer((current) => {
            return current != player && current.hp >= player.hp && get.effect(current, { name: "losehp" }, player, player) > 0;
          }).toString()
        )) == "true" ? 7 - get.value(card) : 0;
      }
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      await player.give(cards2, target, true);
      const color = get.color(cards2[0], player);
      if (target.isIn()) {
        const num = Math.min(Math.abs(target.getHp() - player.getHp()), 5);
        if (num > 0) {
          await player.draw({ num });
        }
      }
      if (color == "red") {
        if (target.getHp() <= player.getHp() && target.isDamaged()) {
          await target.recover();
        }
      } else if (color == "black") {
        if (target.getHp() >= player.getHp()) {
          await target.loseHp();
        }
      }
    },
    ai: {
      combo: "dclingkong",
      order: 10,
      result: {
        player(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          let num = target.getHp() - player.getHp();
          const card = ui.selected.cards[0], color = get.color(card);
          if (color == "red" && target.getHp() <= player.getHp() && target.isDamaged()) {
            num++;
          } else if (color == "black" && target.getHp() >= player.getHp()) {
            num--;
          }
          return Math.min(Math.abs(num), 5) * 1.1;
        },
        target(player, target) {
          if (!ui.selected.cards.length) {
            return 0;
          }
          const card = ui.selected.cards[0], color = get.color(card), val = get.value(card, target);
          if (color == "red" && target.getHp() <= player.getHp() && target.isDamaged()) {
            return get.recoverEffect(target, player, target) + val / 1.4;
          } else if (color == "black" && target.getHp() >= player.getHp()) {
            return get.effect(target, { name: "losehp" }, player, target) + val / 1.4;
          }
          return val / 1.4;
        }
      }
    }
  },
  //吴班
  dcyouzhan: {
    audio: 2,
    trigger: { global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"] },
    forced: true,
    getIndex(event, player) {
      if (player != _status.currentPhase) {
        return false;
      }
      return game.filterPlayer((current) => {
        var _a;
        if (current == player) {
          return false;
        }
        const evt = event.getl(current);
        return (_a = evt == null ? void 0 : evt.cards2) == null ? void 0 : _a.length;
      }).sortBySeat();
    },
    logTarget: (event, player, triggername, target) => target,
    async content(event, trigger, player) {
      const target = event.targets[0];
      const next = player.draw();
      next.gaintag = [event.name];
      await next;
      player.addTempSkill(event.name + "_limit");
      target.addTempSkill(event.name + "_effect");
      target.addMark(event.name + "_effect", 1, false);
      target.addTempSkill(event.name + "_draw");
    },
    ai: {
      damageBonus: true,
      skillTagFilter(player, tag, arg) {
        if (!arg || !arg.target || !arg.target.hasSkill("dcyouzhan_effect")) {
          return false;
        }
      }
    },
    subSkill: {
      effect: {
        audio: "dcyouzhan",
        trigger: { player: "damageBegin3" },
        filter(event, player) {
          return player.hasMark("dcyouzhan_effect");
        },
        forced: true,
        charlotte: true,
        onremove: true,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        },
        mark: true,
        intro: { content: "\u672C\u56DE\u5408\u4E0B\u4E00\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+#" },
        ai: {
          effect: {
            target(card, player, target) {
              if (get.tag(card, "damage")) {
                return 1 + 0.5 * target.countMark("dcyouzhan_effect");
              }
            }
          }
        }
      },
      draw: {
        trigger: { global: "phaseJieshuBegin" },
        forced: true,
        charlotte: true,
        filter(event, player) {
          return !player.getHistory("damage").length;
        },
        async content(event, trigger, player) {
          await player.draw({ num: Math.min(3, player.getHistory("lose").length) });
        }
      },
      limit: {
        charlotte: true,
        onremove(player) {
          player.removeGaintag("dcyouzhan");
        },
        mod: {
          ignoredHandcard(card, player) {
            if (card.hasGaintag("dcyouzhan")) {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name == "phaseDiscard" && card.hasGaintag("dcyouzhan")) {
              return false;
            }
          }
        }
      }
    }
  },
  //乐蔡文姬
  dcshuangjia: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      const cards2 = player.getCards("h");
      player.addGaintag(cards2, "dcshuangjia_tag");
    },
    mod: {
      ignoredHandcard(card, player) {
        if (card.hasGaintag("dcshuangjia_tag")) {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && card.hasGaintag("dcshuangjia_tag")) {
          return false;
        }
      },
      globalTo(from, to, distance) {
        return distance + Math.min(
          5,
          to.countCards("h", (card) => card.hasGaintag("dcshuangjia_tag"))
        );
      }
    },
    mark: true,
    marktext: "\u7B33",
    intro: {
      name: "\u80E1\u7B33",
      content(storage, player) {
        const num = player.countCards("h", (card) => card.hasGaintag("dcshuangjia_tag"));
        return `\u5F53\u524D\u62E5\u6709${get.cnNumber(num)}\u5F20\u201C\u80E1\u7B33\u201D\u624B\u724C`;
      },
      markcount(storage, player, skill) {
        return player.countCards("h", (card) => card.hasGaintag("dcshuangjia_tag"));
      }
    }
  },
  dcbeifen: {
    audio: 2,
    trigger: {
      player: ["loseAfter"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      var _a;
      const evt = event.getl(player);
      if (!((_a = evt == null ? void 0 : evt.hs) == null ? void 0 : _a.length)) {
        return false;
      }
      if (event.name == "lose") {
        return Object.values(event.gaintag_map).flat().includes("dcshuangjia_tag");
      }
      return player.hasHistory("lose", (evt2) => {
        if (event != evt2.getParent()) {
          return false;
        }
        return Object.values(evt2.gaintag_map).flat().includes("dcshuangjia_tag");
      });
    },
    forced: true,
    async content(event, trigger, player) {
      const suits = new Set(lib.suit);
      for (const card of player.iterableGetCards("h", (card2) => card2.hasGaintag("dcshuangjia_tag"))) {
        suits.delete(get.suit(card));
      }
      const cards2 = [];
      for (const suit of suits) {
        const card = get.cardPile((cardx) => get.suit(cardx, false) == suit);
        if (card) {
          cards2.push(card);
        }
      }
      if (cards2.length) {
        await player.gain({
          cards: cards2,
          animate: "draw"
        });
      }
    },
    mod: {
      cardUsable(card, player) {
        var len = player.countCards("h");
        var cnt = player.countCards("h", (card2) => card2.hasGaintag("dcshuangjia_tag"));
        if (2 * cnt < len) {
          return Infinity;
        }
      },
      targetInRange(card, player) {
        var len = player.countCards("h");
        var cnt = player.countCards("h", (card2) => card2.hasGaintag("dcshuangjia_tag"));
        if (2 * cnt < len) {
          return true;
        }
      },
      aiOrder(player, card, num) {
        if (get.itemtype(card) == "card" && card.hasGaintag("dcshuangjia_tag")) {
          var suits = lib.suit.slice();
          player.countCards("h", (cardx) => {
            if (!cardx.hasGaintag("dcshuangjia_tag")) {
              return false;
            }
            if (card == cardx) {
              return false;
            }
            suits.remove(get.suit(cardx));
          });
          if (suits.length) {
            return num + suits.length * 2.5;
          }
        }
      }
    }
  },
  //孟优
  dcmanzhi: {
    audio: 2,
    trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
    filter(event, player) {
      if (event.name == "phaseJieshu") {
        var del = 0;
        game.getGlobalHistory("changeHp", (evt) => {
          if (evt.player != player) {
            return;
          }
          for (var phase of lib.phaseName) {
            var evtx = evt.getParent(phase);
            if (evtx && evtx.name == phase) {
              del += evt.changedHp;
              break;
            }
          }
        });
        if (del != 0) {
          return false;
        }
      }
      return game.hasPlayer((current) => {
        if (current == player) {
          return false;
        }
        return !player.hasSkill("dcmanzhi_1") && current.countCards("he") >= 1 || !player.hasSkill("dcmanzhi_2") && current.countCards("hej");
      });
    },
    async cost(event, trigger, player) {
      const result = await player.chooseButtonTarget({
        createDialog: [
          `###${get.prompt(event.skill)}###<div class='text center'>\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u2026</div>`,
          [
            [
              ["give", "\u4EE4\u5176\u4EA4\u7ED9\u4F60\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5176\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011"],
              ["gain", "\u4F60\u83B7\u5F97\u5176\u533A\u57DF\u5185\u7684\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u7B49\u91CF\u7684\u724C\u5E76\u6478\u4E00\u5F20\u724C"]
            ],
            "textbutton"
          ]
        ],
        filterButton(button) {
          const player2 = get.player();
          const trigger2 = get.event().getTrigger();
          const chosen = [player2.hasSkill("dcmanzhi_1"), player2.hasSkill("dcmanzhi_2")];
          if (button.link === "give") {
            return game.hasPlayer((current) => current != player2 && current.countCards("he") >= 2 && (!chosen[0] || trigger2.name == "phaseZhunbei"));
          }
          return game.hasPlayer((current) => current != player2 && current.hasCards("hej") && (!chosen[1] || trigger2.name == "phaseZhunbei"));
        },
        filterTarget(card, player2, target) {
          if (!ui.selected.buttons.length || player2 == target) {
            return false;
          }
          const trigger2 = get.event().getTrigger();
          const chosen = [player2.hasSkill("dcmanzhi_1"), player2.hasSkill("dcmanzhi_2")];
          const link = ui.selected.buttons[0].link;
          if (link === "give") {
            return target.countCards("he") >= 2 && (!chosen[0] || trigger2.name == "phaseZhunbei");
          }
          return target.hasCards("hej") && (!chosen[1] || trigger2.name == "phaseZhunbei");
        },
        ai1(button) {
          const player2 = get.player();
          const link = button.link;
          const trigger2 = get.event().getTrigger();
          if (link == "gain") {
            if (trigger2.name == "phaseZhunbei" && !player2.hasShan() && !game.hasPlayer((current) => current != player2 && current.countCards("he") >= 2 && get.attitude(player2, current) > 0)) {
              return 2.5;
            }
            return 1.5;
          } else {
            if (game.hasPlayer((current) => {
              const att = get.attitude(player2, current);
              return att > 0 && current.getUseValue({ name: "sha" }, false) > 5 && current.countCards("he") >= 4;
            })) {
              return 2;
            }
            if (player2.hasShan() || player2.getHp() >= 2) {
              return 1;
            }
            return 0;
          }
        },
        ai2(target) {
          const player2 = get.player();
          get.event().getTrigger();
          const link = ui.selected.buttons[0].link;
          const att = get.attitude(player2, target);
          if (link == "give") {
            if (att > 0 && target.getUseValue({ name: "sha" }, false) > 5 && target.countCards("he") >= 4) {
              return 2;
            }
            if (att < 0 && (target.getUseValue({ name: "jiu" }, false) <= 5 || player2.getHp() >= 2)) {
              return 1;
            }
          }
          return 1 - att;
        }
      }).forResult();
      event.result = {
        bool: result.bool,
        targets: result.targets,
        cost_data: result.links
      };
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (event.cost_data[0] == "give") {
        player.addTempSkill("dcmanzhi_1");
        const num = Math.min(2, target.countCards("he"));
        if (!num) {
          return;
        }
        const result = await target.chooseToGive(player, "he", true, num, `\u86EE\u667A\uFF1A\u8BF7\u4EA4\u7ED9${get.translation(player)}${get.cnNumber(num)}\u5F20\u724C`).forResult();
        if (!(result == null ? void 0 : result.bool)) {
          return;
        }
        await target.chooseUseTarget("sha", true, "nodistance");
      } else {
        player.addTempSkill("dcmanzhi_2");
        let result = await player.gainPlayerCard(target, "hej", [1, 2], true).forResult();
        if (!(result == null ? void 0 : result.bool) || !target.isIn()) {
          return;
        }
        const num = result.cards.length;
        const hs = player.getCards("he");
        if (!hs.length) {
          return;
        }
        result = await player.chooseToGive(target, "he", true, num, `\u4EA4\u7ED9${get.translation(target)}${get.cnNumber(num)}\u5F20\u724C`).forResult();
        if (result == null ? void 0 : result.bool) {
          await player.draw();
        }
      }
    },
    subSkill: {
      1: { charlotte: true },
      2: { charlotte: true }
    }
  },
  //孙綝
  dczigu: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterCard: true,
    position: "he",
    selectCard: 1,
    check(card) {
      var player = _status.event.player;
      if (!player.hasSkill("dczuowei")) {
        return 6 - get.value(card);
      }
      if (player.countCards("h") == player.countCards("e") + 1 && !player.hasCard((card2) => player.hasValueTarget(card2), "h")) {
        if (get.position(card) == "e") {
          return 0;
        }
        return 8 - get.value(card);
      }
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      let result;
      const targets = game.filterPlayer((current) => {
        return current.countGainableCards(player, "e");
      });
      if (targets.length == 0) {
        result = { bool: false };
      } else if (targets.length == 1) {
        result = { bool: true, targets };
      } else {
        result = await player.chooseTarget("\u81EA\u56FA\uFF1A\u83B7\u5F97\u4E00\u540D\u89D2\u8272\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C", true, (card, player2, target2) => {
          return target2.countGainableCards(player2, "e");
        }).set("ai", (target2) => {
          if (target2 == _status.event.player) {
            return 10;
          }
          if (get.attitude(_status.event.player, target2) < 0) {
            if (target2.hasCard((card) => {
              return get.value(card, player) >= 6;
            })) {
              return 12;
            }
            return 8;
          }
          return 0;
        }).forResult();
      }
      let target;
      if (result.bool) {
        target = result.targets[0];
        event.target = target;
        result = await player.gainPlayerCard("e", target, true).forResult();
      }
      if (!result.bool || target == player || !result.cards || !result.cards.some((i) => get.owner(i) == player)) {
        await player.draw();
      }
    },
    ai: {
      order(item, player) {
        if (!player.hasSkill("dczuowei")) {
          return 9;
        }
        if (player.countCards("h") == player.countCards("e") + 1 && !player.hasCard((card) => player.hasValueTarget(card), "h")) {
          return 9;
        }
        return 1;
      },
      result: {
        player: 1
      }
    }
  },
  dczuowei: {
    audio: 2,
    trigger: { player: "useCard" },
    frequent: true,
    filter(event, player) {
      if (_status.currentPhase != player) {
        return false;
      }
      if (!player.hasSkill("dczuowei_ban")) {
        return true;
      }
      return Math.sign(player.countCards("h") - Math.max(1, player.countCards("e"))) >= 0;
    },
    direct: true,
    locked: false,
    async content(event, trigger, player) {
      let result;
      const hs = player.countCards("h");
      const es = Math.max(1, player.countCards("e"));
      const sign = Math.sign(hs - es);
      if (sign > 0) {
        result = await player.chooseBool(get.prompt("dczuowei"), "\u4EE4" + get.translation(trigger.card) + "\u4E0D\u53EF\u88AB\u54CD\u5E94").set("frequentSkill", event.name).set("ai", () => 1).forResult();
      } else if (sign == 0) {
        result = await player.chooseTarget(get.prompt("dczuowei"), "\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", lib.filter.notMe).set("ai", (target) => {
          return get.damageEffect(target, _status.event.player, _status.event.player);
        }).forResult();
      } else {
        result = await player.chooseBool(get.prompt("dczuowei"), "\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u672C\u56DE\u5408\u4F60\u4E0D\u80FD\u518D\u89E6\u53D1\u8BE5\u5206\u652F").set("ai", () => 1).forResult();
      }
      if (!result.bool) {
        return;
      }
      if (sign <= 0 && !event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      if (sign > 0) {
        player.logSkill("dczuowei");
        trigger.directHit.addArray(game.players);
        return;
      }
      if (sign == 0) {
        const target = result.targets[0];
        player.logSkill("dczuowei", target);
        await target.damage();
        return;
      }
      player.logSkill("dczuowei");
      await player.draw(2);
      player.addTempSkill("dczuowei_ban");
    },
    subSkill: {
      ban: { charlotte: true }
    },
    mod: {
      aiValue(player, card, num) {
        if (_status.currentPhase != player) {
          return;
        }
        const event = get.event();
        if (!player.isPhaseUsing()) {
          return;
        }
        if (event.type != "phase") {
          return;
        }
        const cardsh = [], cardse = [];
        for (const cardx of ui.selected.cards) {
          const pos = get.position(cardx);
          if (pos == "h") {
            cardsh.add(cardx);
          } else if (pos == "e") {
            cardse.add(cardx);
          }
        }
        const hs = player.countCards("h") - cardsh.length, es = Math.max(1, player.countCards("e") - cardse.length);
        const delt = hs - es;
        if (delt <= 0) {
          return;
        }
        if (get.position(card) == "h" && delt == 1) {
          return num / 1.25;
        }
      },
      aiUseful() {
        return lib.skill.dczuowei.mod.aiValue.apply(this, arguments);
      },
      aiOrder(player, card, num) {
        if (player.hasSkill("dczuowei_ban") || _status.currentPhase != player) {
          return;
        }
        const cardsh = [], cardse = [];
        const pos = get.position(card);
        if (pos == "h") {
          cardsh.add(card);
        } else if (pos == "e") {
          cardse.add(card);
        }
        if (get.tag(card, "draw") || get.tag(card, "gain")) {
          const hs = player.countCards("h") - cardsh.length, es = Math.max(1, player.countCards("e") - cardse.length + (get.type(card) == "equip"));
          if (player.hasSkill("dczuowei_ban") && hs < es || hs == es) {
            return num + 10;
          }
          return num / 5;
        }
      }
    },
    ai: {
      threaten: 3,
      reverseEquip: true,
      effect: {
        player_use(card, player, target, current) {
          if (_status.currentPhase != player) {
            return;
          }
          let cha = player.countCards("h") - Math.max(1, player.countCards("e"));
          if (cha == 0 || cha < 0 && !player.hasSkill("dczuowei_ban")) {
            return [1, 2];
          }
        }
      }
    }
  },
  //刘宠骆俊
  dcminze: {
    audio: 2,
    enable: "phaseUse",
    filterTarget(card, player, target) {
      if (player.getStorage("dcminze_targeted").includes(target)) {
        return false;
      }
      return target.countCards("h") < player.countCards("h");
    },
    filterCard(card, player) {
      if (!ui.selected.cards.length) {
        return true;
      }
      return get.name(ui.selected.cards[0]) != get.name(card);
    },
    selectCard: [1, 2],
    complexCard: true,
    position: "he",
    discard: false,
    lose: false,
    delay: false,
    group: "dcminze_draw",
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      await player.give(cards2, target);
      player.addTempSkill("dcminze_targeted", "phaseUseAfter");
      player.markAuto("dcminze_targeted", [target]);
      player.addTempSkill("dcminze_given");
      player.markAuto(
        "dcminze_given",
        cards2.map((card) => get.name(card, player))
      );
    },
    ai: {
      order: 6.5,
      expose: 0.2
    },
    subSkill: {
      targeted: { onremove: true, charlotte: true },
      given: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u672C\u56DE\u5408\u4EE5\u6B64\u6CD5\u4EA4\u51FA\u7684\u724C\u540D\uFF1A$"
        }
      },
      draw: {
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return player.getStorage("dcminze_given").length;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          const num = Math.min(5, player.getStorage("dcminze_given").length) - player.countCards("h");
          if (num > 0) {
            player.draw(num);
          }
        }
      }
    }
  },
  dcjini: {
    audio: 2,
    trigger: { player: "damageEnd" },
    direct: true,
    filter(event, player) {
      return player.maxHp - player.countMark("dcjini_counted") > 0;
    },
    async content(event, trigger, player) {
      let result;
      result = await player.chooseCard(get.prompt2("dcjini"), [1, player.maxHp - player.countMark("dcjini_counted")], lib.filter.cardRecastable).set("ai", (card) => {
        return 6 - get.value(card);
      }).forResult();
      if (result.bool) {
        const cards2 = result.cards;
        player.logSkill("dcjini");
        player.addTempSkill("dcjini_counted");
        player.addMark("dcjini_counted", cards2.length, false);
        event.recast = player.recast(cards2);
        await event.recast;
      } else {
        return;
      }
      if (trigger.source && trigger.source.isIn() && player.hasHistory("gain", (evt) => evt.getParent(2) == event.recast && evt.cards.some((value) => get.name(value) == "sha"))) {
        await player.chooseToUse(
          function(card) {
            if (get.name(card) != "sha") {
              return false;
            }
            return lib.filter.filterCard.apply(this, arguments);
          },
          "\u51FB\u9006\uFF1A\u662F\u5426\u5BF9" + get.translation(trigger.source) + "\u4F7F\u7528\u4E00\u5F20\u4E0D\u53EF\u88AB\u54CD\u5E94\u7684\u6740\uFF1F"
        ).set("complexSelect", true).set("filterTarget", function(card, player2, target) {
          if (target != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
            return false;
          }
          return lib.filter.targetEnabled.apply(this, arguments);
        }).set("sourcex", trigger.source).set("oncard", () => {
          _status.event.directHit.addArray(game.players);
        });
      }
    },
    subSkill: {
      counted: {
        onremove: true,
        charlotte: true
      }
    }
  },
  //乐綝
  dcporui: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      if (player == event.player) {
        return false;
      }
      if (player.countMark("dcporui_round") >= (player.hasMark("dcgonghu_basic") ? 2 : 1) || player.countCards("h") == 0) {
        return false;
      }
      return game.hasPlayer((current) => {
        if (current == player || current == event.player) {
          return false;
        }
        return current.hasHistory("lose", (evt) => evt.cards2.length);
      }) && player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      const map = /* @__PURE__ */ new Map();
      game.countPlayer((current) => {
        if (current == player || current == trigger.player) {
          return false;
        }
        if (current.hasHistory("lose", (evt) => evt.cards2.length)) {
          map.set(
            current,
            Math.min(
              5,
              current.getHistory("lose").reduce((num, evt) => num + evt.cards2.length, 0)
            ) + 1
          );
        }
      });
      const next = player.chooseCardTarget({
        prompt: get.prompt(event.skill),
        prompt2: get.skillInfoTranslation(event.skill, player, false),
        filterCard: lib.filter.cardDiscardable,
        position: "he",
        filterTarget(card, player2, target) {
          return get.event().map.has(target);
        },
        ai1(card) {
          return 7 - get.value(card);
        },
        ai2(target) {
          let player2 = get.event().player, num = get.event().map.get(target), eff = get.effect(target, { name: "sha" }, player2, player2);
          if (num > 1 && eff !== 0) {
            eff -= 10 / target.getHp() * Math.pow(2, num);
          }
          return eff * num;
        }
      }).set("map", map);
      next.set(
        "targetprompt2",
        next.targetprompt2.concat([
          (target) => {
            if (!target.isIn() || !get.event().filterTarget(null, get.player(), target)) {
              return false;
            }
            return `\u7834\u9510${get.event().map.get(target)}`;
          }
        ])
      );
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target],
        cards: cards2
      } = event;
      player.addTempSkill(event.name + "_round", "roundStart");
      player.addMark(event.name + "_round", 1, false);
      await player.discard(cards2);
      const num = Math.min(
        5,
        target.getHistory("lose").reduce((num2, evt) => num2 + evt.cards2.length, 0)
      );
      let count = num + 1;
      const card = get.autoViewAs({ name: "sha", isCard: true, storage: { [event.name]: true } });
      while (count-- && player.canUse(card, target, false) && target.isIn()) {
        await player.useCard(card, target);
      }
      if (!player.hasMark("dcgonghu_damage") && target.isIn() && player.countCards("h") && num) {
        const numx = Math.min(num, player.countCards("h"));
        await player.chooseToGive(target, "h", numx, true, `\u7834\u9510\uFF1A\u4EA4\u7ED9${get.translation(target)}${get.cnNumber(numx)}\u5F20\u624B\u724C`);
      }
    },
    subSkill: { round: { charlotte: true, onremove: true } },
    ai: {
      expose: 0.4,
      threaten: 3.8
    }
  },
  dcgonghu: {
    audio: 2,
    trigger: {
      player: ["loseAfter", "damageEnd"],
      source: "damageSource",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    filter(event, player) {
      if (event.name == "damage") {
        if (player.hasMark("dcgonghu_damage")) {
          return false;
        }
        let num1 = 0, num2 = 0;
        player.getHistory("damage", (evt2) => num1 += evt2.num);
        player.getHistory("sourceDamage", (evt2) => num2 += evt2.num);
        return num1 > 1 || num2 > 1;
      }
      if (!_status.currentPhase || _status.currentPhase == player) {
        return false;
      }
      if (player.hasMark("dcgonghu_basic")) {
        return false;
      }
      if (_status.currentPhase && _status.currentPhase == player) {
        return false;
      }
      var evt = event.getl(player);
      if (!evt || !evt.cards2 || !evt.cards2.some((i) => get.type2(i, player) == "basic")) {
        return false;
      }
      var num = 0;
      player.getHistory("lose", function(evtx) {
        if (num < 2) {
          if (evtx && evtx.cards2) {
            num += evtx.cards2.filter((i) => get.type2(i, player) == "basic").length;
          }
        }
      });
      return num >= 2;
    },
    group: ["dcgonghu_basic", "dcgonghu_trick"],
    async content(event, trigger, player) {
      player.addMark("dcgonghu_" + (trigger.name == "damage" ? "damage" : "basic"), 1, false);
      game.log(player, "\u4FEE\u6539\u4E86\u6280\u80FD", "#g\u3010\u7834\u9510\u3011");
    },
    ai: {
      combo: "dcporui"
    },
    subSkill: {
      trick: {
        audio: "dcgonghu",
        trigger: { player: "useCard2" },
        direct: true,
        locked: true,
        filter(event, player) {
          if (!player.hasMark("dcgonghu_basic") || !player.hasMark("dcgonghu_damage")) {
            return false;
          }
          var card = event.card;
          if (get.color(card, false) != "red" || get.type(card, null, false) != "trick") {
            return false;
          }
          var info = get.info(card);
          if (info.allowMultiple == false) {
            return false;
          }
          if (event.targets && !info.multitarget) {
            if (game.hasPlayer(function(current) {
              return !event.targets.includes(current) && lib.filter.targetEnabled2(card, player, current);
            })) {
              return true;
            }
          }
          return false;
        },
        async content(event, trigger, player) {
          let result;
          const prompt2 = "\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u4E00\u4E2A\u76EE\u6807";
          result = await player.chooseTarget(get.prompt("dcgonghu_trick"), function(card, player2, target) {
            player2 = _status.event.player;
            return !_status.event.targets.includes(target) && lib.filter.targetEnabled2(_status.event.card, player2, target);
          }).set("prompt2", prompt2).set("ai", function(target) {
            const trigger2 = _status.event.getTrigger();
            const player2 = _status.event.player;
            return get.effect(target, trigger2.card, player2, player2);
          }).set("card", trigger.card).set("targets", trigger.targets).forResult();
          if (result.bool) {
            if (!event.isMine() && !event.isOnline()) {
              game.delayx();
            }
            event.targets = result.targets;
          } else {
            return;
          }
          if (event.targets) {
            player.logSkill("dcgonghu_trick", event.targets);
            trigger.targets.addArray(event.targets);
          }
        }
      },
      basic: {
        audio: "dcgonghu",
        trigger: { player: "useCard" },
        forced: true,
        filter(event, player) {
          if (!player.hasMark("dcgonghu_basic") || !player.hasMark("dcgonghu_damage")) {
            return false;
          }
          var card = event.card;
          return get.color(card, false) == "red" && get.type(card, null, false) == "basic";
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.filterPlayer());
          game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        }
      }
    }
  },
  //张闿
  dcxiangshu: {
    audio: 2,
    trigger: { global: "phaseUseBegin" },
    direct: true,
    filter(event, player) {
      return event.player != player && event.player.countCards("h") >= event.player.hp;
    },
    async content(event, trigger, player) {
      let result;
      const list = [0, 1, 2, 3, 4, 5, "cancel2"];
      result = await player.chooseControl(list).set("prompt", get.prompt2("dcxiangshu")).set("ai", () => {
        return _status.event.choice;
      }).set(
        "choice",
        (function() {
          if (get.attitude(player, trigger.player) > 0) {
            return "cancel2";
          }
          const cards2 = trigger.player.getCards("h");
          let num2 = 0;
          for (const card of cards2) {
            if (!trigger.player.hasValueTarget(card)) {
              num2++;
              if (num2 >= 5) {
                break;
              }
            }
          }
          if (cards2.length >= 3 && Math.random() < 0.5) {
            num2 = Math.max(0, num2 - 1);
          }
          return num2;
        })()
      ).forResult();
      if ((result == null ? void 0 : result.control) == "cancel2") {
        return;
      }
      player.logSkill("dcxiangshu", trigger.player);
      const num = result.index;
      player.storage.dcxiangshu_lottery = num;
      player.addTempSkill("dcxiangshu_lottery", "phaseUseAfter");
      result = await player.chooseToDiscard("\u76F8\u9F20\uFF1A\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u4E0D\u516C\u5E03\u6B64\u6570\u5B57\uFF1F", "h").set("ai", (card) => 2 - get.value(card)).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        const lotteryNum = player.storage.dcxiangshu_lottery;
        player.markSkill("dcxiangshu_lottery");
        player.popup(lotteryNum);
        game.log(player, "\u9009\u62E9\u4E86\u6570\u5B57", "#g" + lotteryNum);
      }
    },
    subSkill: {
      lottery: {
        audio: "dcxiangshu",
        trigger: { global: "phaseUseEnd" },
        charlotte: true,
        forced: true,
        onremove: true,
        logTarget: "player",
        filter(event, player) {
          return typeof player.storage.dcxiangshu_lottery == "number" && Math.abs(event.player.countCards("h") - player.storage.dcxiangshu_lottery) <= 1;
        },
        async content(event, trigger, player) {
          const delt = Math.abs(trigger.player.countCards("h") - player.storage.dcxiangshu_lottery);
          if (delt <= 1 && trigger.player.countGainableCards("he", player) > 0) {
            await player.gainPlayerCard(trigger.player, "he", true);
          }
          if (delt == 0) {
            await trigger.player.damage(player);
          }
        },
        intro: { content: "\u731C\u6D4B\u7684\u6570\u5B57\u4E3A#" }
      }
    }
  },
  //裴元绍
  dcmoyu: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.dcmoyu.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return player != target && !player.getStorage("dcmoyu_clear").includes(target) && target.countGainableCards(player, "hej");
    },
    async content(event, trigger, player) {
      const target = event.target;
      player.addTempSkill("dcmoyu_clear", "phaseUseAfter");
      player.markAuto("dcmoyu_clear", [target]);
      await player.gainPlayerCard(target, "hej", true, 1 + player.hasSkill("dcmoyu_add"));
      player.removeSkill("dcmoyu_add");
      player.getStorage("dcmoyu_clear").length;
      const result = await target.chooseToUse(
        function(card, player2, event2) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        "\u662F\u5426\u5BF9" + get.translation(player) + "\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\uFF1F"
      ).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("filterTarget", function(card, player2, target2) {
        if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.targetEnabled.apply(this, arguments);
      }).set("sourcex", player).forResult();
      if (result.bool) {
        if (player.hasHistory("damage", (evt) => {
          return evt.card && evt.card.name == "sha" && evt.getParent(4) == event;
        })) {
          player.tempBanSkill("dcmoyu");
          player.addTempSkill("dcmoyu_ban");
        } else {
          player.addTempSkill("dcmoyu_add", "phaseChange");
        }
      }
    },
    global: "dcmoyu_ai",
    subSkill: {
      clear: {
        charlotte: true,
        onremove: true
      },
      ban: {
        charlotte: true,
        mark: true,
        marktext: '<span style="text-decoration: line-through;">\u6B32</span>',
        intro: { content: "\u5077\u9A6C\u8D3C\u88AB\u53CD\u6253\u4E86\uFF01" }
      },
      add: {
        charlotte: true,
        mark: true,
        marktext: "\u6B32",
        intro: { content: "\u6B32\u671B\u52A0\u901F\uFF0C\u4E0B\u6B21\u62A2\u4E24\u5F20\uFF01" }
      },
      ai: {
        ai: {
          effect: {
            target(card, player, target, current) {
              if (get.type(card) == "delay" && current < 0) {
                var currentx = _status.currentPhase;
                if (!currentx || !currentx.isIn()) {
                  return;
                }
                var list = game.filterPlayer((current2) => {
                  if (current2 == target) {
                    return true;
                  }
                  if (!current2.hasSkill("dcmoyu")) {
                    return false;
                  }
                  if (current2.hasJudge("lebu")) {
                    return false;
                  }
                  return get.attitude(current2, target) > 0;
                });
                list.sortBySeat(currentx);
                if (list.indexOf(target) != 0) {
                  return "zerotarget";
                }
              }
            }
          }
        }
      }
    },
    ai: {
      order: 9,
      threaten: 2.4,
      result: {
        target(player, target) {
          var num = get.sgn(get.attitude(player, target));
          var eff = get.effect(target, { name: "shunshou" }, player, player) * num;
          if (eff * num > 0) {
            return eff / 10;
          }
          if (player.hasShan() && !target.hasSkillTag(
            "directHit_ai",
            true,
            {
              target: player,
              card: { name: "sha" }
            },
            true
          )) {
            return eff;
          }
          if (target.hasSha() && player.hp + player.countCards("hs", function(card) {
            var mod2 = game.checkMod(card, player, "unchanged", "cardEnabled2", player);
            if (mod2 != "unchanged") {
              return mod2;
            }
            var mod = game.checkMod(card, player, player, "unchanged", "cardSavable", player);
            if (mod != "unchanged") {
              return mod;
            }
            var savable = get.info(card).savable;
            if (typeof savable == "function") {
              savable = savable(card, player, player);
            }
            return savable;
          }) <= 1) {
            return 0;
          }
          return eff;
        }
      }
    }
  },
  oldmoyu: {
    audio: "dcmoyu",
    init: () => {
      game.addGlobalSkill("oldmoyu_ai");
    },
    onremove: () => {
      if (!game.hasPlayer((i) => i.hasSkill("oldmoyu", null, null, false), true)) {
        game.removeGlobalSkill("oldmoyu_ai");
      }
    },
    enable: "phaseUse",
    filter(event, player) {
      return !player.hasSkill("oldmoyu_ban") && game.hasPlayer((current) => lib.skill.oldmoyu.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return player != target && !player.getStorage("oldmoyu_clear").includes(target) && target.countGainableCards(player, "hej");
    },
    async content(event, trigger, player) {
      let result;
      const { target } = event;
      player.addTempSkill("oldmoyu_clear");
      player.markAuto("oldmoyu_clear", [target]);
      result = await player.gainPlayerCard(target, "hej", true).forResult();
      const num = player.getStorage("oldmoyu_clear").length;
      result = await target.chooseToUse(
        function(card, player2, event2) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        "\u662F\u5426\u5BF9" + get.translation(player) + "\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\uFF08\u4F24\u5BB3\u57FA\u6570\u4E3A" + num + "\uFF09\uFF1F"
      ).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("filterTarget", function(card, player2, target2) {
        if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.targetEnabled.apply(this, arguments);
      }).set("sourcex", player).set("num", num).set("oncard", (card) => {
        _status.event.baseDamage = _status.event.getParent().num;
      }).forResult();
      if (result.bool) {
        if (player.hasHistory("damage", (evt) => {
          return evt.card && evt.card.name == "sha" && evt.getParent(4) == event;
        })) {
          player.addTempSkill("oldmoyu_ban");
        }
      }
    },
    subSkill: {
      clear: {
        charlotte: true,
        onremove: true
      },
      ban: {
        charlotte: true,
        mark: true,
        marktext: "\u6B32",
        intro: { content: "\u5077\u9A6C\u8D3C\u88AB\u53CD\u6253\u4E86\uFF01" }
      },
      ai: {
        trigger: { player: "dieAfter" },
        filter: () => {
          return !game.hasPlayer((i) => i.hasSkill("oldmoyu", null, null, false), true);
        },
        silent: true,
        forceDie: true,
        content: () => {
          game.removeGlobalSkill("oldmoyu_ai");
        },
        ai: {
          effect: {
            target(card, player, target, current) {
              if (get.type(card) == "delay" && current < 0) {
                var currentx = _status.currentPhase;
                if (!currentx || !currentx.isIn()) {
                  return;
                }
                var list = game.filterPlayer((current2) => {
                  if (current2 == target) {
                    return true;
                  }
                  if (!current2.hasSkill("oldmoyu")) {
                    return false;
                  }
                  if (current2.hasJudge("lebu")) {
                    return false;
                  }
                  return get.attitude(current2, target) > 0;
                });
                list.sortBySeat(currentx);
                if (list.indexOf(target) != 0) {
                  return "zerotarget";
                }
              }
            }
          }
        }
      }
    },
    ai: {
      order: 9,
      threaten: 2.4,
      result: {
        target(player, target) {
          var num = get.sgn(get.attitude(player, target));
          var eff = get.effect(target, { name: "shunshou" }, player, player) * num;
          if (eff * num > 0) {
            return eff / 10;
          }
          if (player.hasShan() && !target.hasSkillTag(
            "directHit_ai",
            true,
            {
              target: player,
              card: { name: "sha" }
            },
            true
          )) {
            return eff;
          }
          if (target.hasSha() && player.hp + player.countCards("hs", function(card) {
            var mod2 = game.checkMod(card, player, "unchanged", "cardEnabled2", player);
            if (mod2 != "unchanged") {
              return mod2;
            }
            var mod = game.checkMod(card, player, player, "unchanged", "cardSavable", player);
            if (mod != "unchanged") {
              return mod;
            }
            var savable = get.info(card).savable;
            if (typeof savable == "function") {
              savable = savable(card, player, player);
            }
            return savable;
          }) <= player.getStorage("oldmoyu_clear").length + 1) {
            return 0;
          }
          return eff;
        }
      }
    }
  },
  //张楚
  dcjizhong: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    selectTarget: 1,
    async content(event, trigger, player) {
      const target = event.target;
      await target.draw(2);
      if (!target.hasMark("dcjizhong")) {
        const result = await target.chooseBool(`\u96C6\u4F17\uFF1A\u4EE4${get.translation(player)}\u83B7\u5F97\u4F60\u4E09\u5F20\u724C\uFF0C\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u83B7\u5F97\u201C\u4FE1\u4F17\u201D\u6807\u8BB0`).set("ai", () => false).forResult();
        if (!result.bool) {
          target.addMark("dcjizhong", 1);
          return;
        }
      }
      let num = Math.min(target.countCards("he"), 3);
      if (num > 0) {
        await player.gainPlayerCard(target, "he", num, true);
      }
    },
    marktext: "\u4FE1",
    intro: {
      name: "\u4FE1\u4F17",
      name2: "\u4FE1\u4F17",
      markcount: () => 0,
      content: "\u5DF2\u6210\u4E3A\u4FE1\u5F92"
    },
    ai: {
      order: 9.5,
      result: {
        target(player, target) {
          var num = target.countCards("h");
          if (num <= 1) {
            return -num;
          }
          if (get.attitude(player, target) > 0 && !target.hasMark("dcjizhong")) {
            return 1;
          }
          return -1 / (num / 2 + 1);
        }
      }
    }
  },
  dcrihui: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    usable: 1,
    filter(event, player) {
      if (!event.targets || event.targets.length != 1 || event.targets[0] == player) {
        return false;
      }
      const card = event.card;
      const target = event.targets[0];
      const marked = target.hasMark("dcjizhong");
      return (get.type(card) == "trick" || get.color(card) == "black" && get.type(card) == "basic") && (marked && target.countGainableCards(player, "hej") || !marked && game.hasPlayer((current) => current.hasMark("dcjizhong")));
    },
    logTarget: (event) => event.targets[0],
    prompt2(event, player) {
      const target = event.targets[0];
      if (target.hasMark("dcjizhong")) {
        return "\u83B7\u5F97\u8BE5\u89D2\u8272\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C";
      } else {
        const targets = game.filterPlayer((current) => current.hasMark("dcjizhong"));
        const card = { name: event.card.name, nature: event.card.nature, isCard: true };
        return `\u4EE4\u6240\u6709\u6709\u201C\u4FE1\u4F17\u201D\u7684\u89D2\u8272\uFF08${get.translation(targets)}\uFF09\u4F9D\u6B21\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20${get.translation(card)}`;
      }
    },
    check(event, player) {
      const target = event.targets[0];
      if (target.hasMark("dcjizhong")) {
        return get.effect(target, { name: "shunshou_copy" }, player, player) > 0;
      } else {
        const card = { name: event.card.name, nature: event.card.nature, isCard: true };
        let eff = 0;
        game.countPlayer((current) => {
          if (!current.hasMark("dcjizhong") || !current.canUse(card, player, false)) {
            return;
          }
          eff += get.effect(target, card, current, player);
        });
        return eff > 0;
      }
    },
    async content(event, trigger, player) {
      const target = trigger.targets[0];
      if (target.hasMark("dcjizhong")) {
        await player.gainPlayerCard(target, "hej", true);
      } else {
        const card = { name: trigger.card.name, nature: trigger.card.nature, isCard: true };
        const targets = game.filterPlayer((current) => current.hasMark("dcjizhong")).sortBySeat(_status.currentPhase);
        for (const current of targets) {
          if (target.isIn() && current.isIn() && current.canUse(card, target, false)) {
            await current.useCard(card, target, false);
          }
        }
      }
    },
    ai: { combo: "dcjizhong" }
  },
  dcguangshi: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return !game.hasPlayer((current) => current != player && !current.hasMark("dcjizhong"));
    },
    forced: true,
    async content(event, trigger, player) {
      await player.draw(game.filterPlayer().reduce((sum, current) => sum + current.countMark("dcjizhong"), 0));
      await player.loseHp();
    },
    ai: {
      combo: "dcjizhong",
      halfneg: true
    }
  },
  //董绾
  dcshengdu: {
    audio: 2,
    trigger: { player: "phaseBegin" },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt2("dcshengdu"), lib.filter.notMe).set("ai", (target) => {
        const player2 = _status.event.player;
        const att = get.attitude(player2, target);
        const eff = get.effect(
          target,
          {
            name: "sha",
            storage: { dcjieling: true }
          },
          player2,
          player2
        );
        let value = att / 5;
        if (value < 0) {
          value = -value / 1.3;
        }
        value = Math.max(value - eff / 20, 0.01);
        return value;
      }).forResult();
      if (result.bool) {
        const target = result.targets[0];
        player.logSkill("dcshengdu", target);
        target.addMark("dcshengdu", 1);
      }
    },
    intro: { content: "mark" },
    group: "dcshengdu_effect",
    subSkill: {
      effect: {
        audio: "dcshengdu",
        trigger: { global: "gainAfter" },
        filter(event, player) {
          return event.getParent(2).name == "phaseDraw" && event.player.hasMark("dcshengdu");
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          var num = trigger.player.countMark("dcshengdu");
          player.draw(num * trigger.cards.length);
          trigger.player.removeMark("dcshengdu", num);
        }
      }
    }
  },
  dcjieling: {
    audio: 2,
    enable: "phaseUse",
    position: "hs",
    viewAs: {
      name: "sha",
      storage: { dcjieling: true }
    },
    filterCard(card, player) {
      if (player.getStorage("dcjieling_count").includes(get.suit(card))) {
        return false;
      }
      if (ui.selected.cards.length) {
        return get.suit(card) != get.suit(ui.selected.cards[0]);
      }
      return true;
    },
    selectCard: 2,
    complexCard: true,
    check(card) {
      return 6 - get.value(card);
    },
    async precontent(event, trigger, player) {
      player.addTempSkill("dcjieling_after");
      event.getParent().addCount = false;
      player.addTempSkill("dcjieling_count", "phaseUseAfter");
      player.markAuto(
        "dcjieling_count",
        event.result.cards.reduce((list, card) => list.add(get.suit(card, player)), [])
      );
    },
    ai: {
      order(item, player) {
        return get.order({ name: "sha" }) + 0.1;
      }
    },
    locked: false,
    mod: {
      targetInRange(card) {
        if (card.storage && card.storage.dcjieling) {
          return true;
        }
      },
      cardUsable(card, player, num) {
        if (card.storage && card.storage.dcjieling) {
          return Infinity;
        }
      }
    },
    subSkill: {
      after: {
        charlotte: true,
        audio: "dcjieling",
        trigger: { global: "useCardAfter" },
        filter(event, player) {
          return event.card.name == "sha" && event.card.storage && event.card.storage.dcjieling;
        },
        direct: true,
        async content(event, trigger, player) {
          const damaged = game.hasPlayer2((current) => {
            return current.hasHistory("damage", (evt) => evt.card == trigger.card);
          });
          const targets = trigger.targets.filter((i) => i.isIn());
          player.logSkill("dcjieling_after", targets);
          if (damaged) {
            for (const target of targets) {
              target.loseHp();
            }
          } else {
            for (const target of targets) {
              target.addMark("dcshengdu", 1);
            }
          }
        }
      },
      count: {
        intro: {
          content(s, p) {
            let str = "\u6B64\u9636\u6BB5\u5DF2\u8F6C\u5316\u8FC7\u7684\u5361\u724C\u82B1\u8272\uFF1A";
            for (let i = 0; i < s.length; i++) {
              str += get.translation(s[i]);
            }
            return str;
          }
        },
        charlotte: true,
        onremove: true
      }
    }
  },
  //袁胤
  dcmoshou: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return get.color(event.card) == "black" && player.maxHp > player.countMark("dcmoshou");
    },
    frequent: true,
    prompt2(event, player) {
      const num = player.maxHp - player.countMark("dcmoshou");
      let info = "\u6478" + get.cnNumber(num) + "\u5F20\u724C";
      if (num === 1) {
        info += "\uFF0C\u7136\u540E\u91CD\u7F6E\u3010\u58A8\u5B88\u3011\u6478\u724C\u6570";
      } else if (num > 1) {
        info += "\uFF0C\u7136\u540E\u4EE4\u4F60\u4E0B\u6B21\u4EE5\u6B64\u6CD5\u6478\u7684\u724C\u6570-1";
      }
      return info;
    },
    async content(event, trigger, player) {
      const { name: mark } = event;
      let num = player.maxHp - player.countMark(mark);
      if (num > 0) {
        await player.draw(num);
      }
      if (num > 1) {
        player.addMark(mark, 1, false);
      } else if (num === 1) {
        player.clearMark(mark, false);
      }
    },
    ai: {
      effect: {
        target_use(card, player, target) {
          if (typeof card === "object" && get.color(card) === "black") {
            const num = target.maxHp - target.countMark("dcmoshou");
            return [1, 0.6 * num];
          }
        }
      }
    },
    onremove: true,
    mark: true,
    intro: {
      markcount: (storage, player) => player.maxHp - player.countMark("dcmoshou"),
      content: (storage, player) => `\u4E0B\u6B21\u3010\u58A8\u5B88\u3011\u6478\u724C\u6570\uFF1A${player.maxHp - player.countMark("dcmoshou")}`
    }
  },
  dcyunjiu: {
    audio: 2,
    trigger: { global: "dieAfter" },
    getCards(event, player) {
      const cards2 = [];
      const evt = player.getHistory("lose", (evtx) => evtx.getParent(2) == event)[0];
      return evt ? cards2.addArray(evt.hs).addArray(evt.es).filterInD("d") : [];
    },
    filter(event, player) {
      return get.info("dcyunjiu").getCards(event, event.player).length;
    },
    async cost(event, trigger, player) {
      const { player: target } = trigger, cards2 = get.info(event.skill).getCards(trigger, target);
      let result;
      if (cards2.length > 1) {
        result = await player.chooseCardButton("\u8FD0\u67E9\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u724C", cards2).set("ai", (button) => {
          const player2 = get.player(), { link } = button;
          if (!game.hasPlayer((current) => player2 != current && get.attitude(player2, current)) > 0) {
            return 6.5 - get.value(link);
          }
          return get.value(link);
        }).forResult();
      } else if (cards2.length === 1) {
        result = { bool: true, links: cards2.slice(0) };
      } else {
        return;
      }
      if (!result.bool) {
        return;
      }
      const toGive = result.links.slice(0);
      result = await player.chooseTarget("\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97" + get.translation(toGive), lib.filter.notMe).set("ai", (target2) => {
        const { player: player2, enemy } = get.event();
        const att = get.attitude(player2, target2);
        if (enemy) {
          return -att;
        } else if (att > 0) {
          return att / (1 + target2.countCards("h"));
        } else {
          return Math.max(0.1, att) / 100;
        }
      }).set("enemy", get.value(toGive[0], player, "raw") < 0).forResult();
      event.result = {
        bool: result.bool,
        targets: result.targets,
        cost_data: toGive
      };
    },
    async content(event, trigger, player) {
      const {
        cost_data: cards2,
        targets: [target]
      } = event;
      player.line(target, "green");
      await target.gain(cards2, "gain2").set("giver", player);
      await player.gainMaxHp();
      await player.recover();
    }
  },
  //高翔
  dcchiying: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target.hp <= player.hp;
    },
    async content(event, tirgger, player) {
      const target = event.target, targets = [player];
      while (game.hasPlayer((current) => target.inRange(current) && !targets.includes(current))) {
        const result = await target.chooseTarget("\u9A70\u5E94\uFF1A\u662F\u5426\u5F03\u7F6E\u653B\u51FB\u8303\u56F4\u5185\u4E00\u540D\u89D2\u8272\u4E00\u5F20\u724C\uFF1F", function(card, player2, target2) {
          return _status.event.player.inRange(target2) && !_status.event.targets.includes(target2);
        }).set("targets", targets).set("ai", function(target2) {
          return get.effect(target2, { name: "guohe_copy2" }, _status.event.player, _status.event.player);
        }).forResult();
        if (result.bool) {
          target.line(result.targets, "green");
          await target.discardPlayerCard(result.targets[0], true, "he");
          targets.addArray(result.targets);
        } else {
          break;
        }
      }
      if (target != player) {
        let cards2 = [];
        game.getGlobalHistory("cardMove", (evt) => {
          if (evt.getParent(3) == event) {
            cards2.addArray(evt.cards.filter((card) => get.type(card) == "basic"));
          }
        });
        cards2 = cards2.filterInD("d");
        if (cards2.length) {
          target.gain(cards2, "gain2");
        }
      }
    },
    ai: {
      order: 6,
      result: {
        target(player, target) {
          var targets = game.filterPlayer((current) => target.inRange(current) && current != player);
          var eff = 0;
          for (var targetx of targets) {
            var effx = get.effect(targetx, { name: "guohe_copy2" }, player, target);
            if (get.attitude(player, targetx) < 0) {
              effx /= 2;
            }
            eff += effx;
          }
          return (target == player ? 0.5 : 1) * eff * (get.attitude(player, target) <= 0 ? 0.75 : 1);
        }
      }
    }
  },
  //霍峻
  dcgue: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    hiddenCard(player, name) {
      if (player.hasSkill("dcgue_blocker", null, null, false)) {
        return false;
      }
      return name == "sha" || name == "shan";
    },
    filter(event, player) {
      if (event.dcgue || event.type == "wuxie" || player == _status.currentPhase) {
        return false;
      }
      if (player.hasSkill("dcgue_blocker", null, null, false)) {
        return false;
      }
      for (var name of ["sha", "shan"]) {
        if (event.filterCard({ name, isCard: true }, player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        var vcards = [];
        for (var name of ["sha", "shan"]) {
          var card = { name, isCard: true };
          if (event.filterCard(card, player, event)) {
            vcards.push(["\u57FA\u672C", "", name]);
          }
        }
        return ui.create.dialog("\u5B64\u627C", [vcards, "vcard"], "hidden");
      },
      check(button) {
        if (_status.event.player.countCards("h", { name: ["sha", "shan"] }) > 1) {
          return 0;
        }
        return 1;
      },
      backup(links, player) {
        return {
          filterCard: () => false,
          selectCard: -1,
          viewAs: {
            name: links[0][2],
            isCard: true
          },
          log: false,
          popname: true,
          async precontent(event, trigger, player2) {
            player2.logSkill("dcgue");
            player2.addTempSkill("dcgue_blocker");
            await player2.showHandcards();
            if (player2.countCards("h", { name: ["sha", "shan"] }) > 1) {
              const evt = event.getParent();
              evt.set("dcgue", true);
              evt.goto(0);
              delete evt.openskilldialog;
              return;
            }
            await game.delayx();
          }
        };
      },
      prompt(links, player) {
        return (player.countCards ? "\u5C55\u793A\u6240\u6709\u624B\u724C" : "") + (player.countCards("h", { name: ["sha", "shan"] }) <= 1 ? "\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u3010" + get.translation(links[0][2]) + "\u3011" : "");
      }
    },
    subSkill: { blocker: { charlotte: true } },
    ai: {
      order: 1,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        if (player.hasSkill("dcgue_blocker", null, null, false)) {
          return false;
        }
      },
      result: {
        player(player) {
          if (player.countCards("h", { name: ["sha", "shan"] }) > 1) {
            return 0;
          }
          return 1;
        }
      }
    }
  },
  dcsigong: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      if (event.player === player || !event.player.isIn()) {
        return false;
      }
      if (!player.canUse("sha", event.player, false)) {
        return false;
      }
      let respondEvts = [];
      for (const current of game.filterPlayer2()) {
        respondEvts.addArray(current.getHistory("useCard"));
        respondEvts.addArray(current.getHistory("respond"));
      }
      respondEvts = respondEvts.filter((i) => i.respondTo).map((evt) => evt.respondTo);
      return event.player.hasHistory("useCard", (evt) => {
        return respondEvts.some((list) => list[1] == evt.card);
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const num = 1 - player.countCards("h");
      event.num = num;
      let prompt2 = "";
      let next;
      if (num >= 0) {
        next = player.chooseBool().set("ai", () => _status.event.goon);
        prompt2 += (num > 0 ? "\u6478\u4E00\u5F20\u724C\uFF0C" : "") + "\u89C6\u4E3A\u5BF9" + get.translation(trigger.player) + "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u4F24\u5BB3\u57FA\u6570+1\uFF09";
      } else {
        next = player.chooseToDiscard(-num, "allowChooseAll").set("ai", (card) => {
          if (_status.event.goon) {
            return 5.2 - get.value(card);
          }
          return 0;
        }).set("logSkill", ["dcsigong", trigger.player]);
        prompt2 += "\u5C06\u624B\u724C\u6570\u5F03\u7F6E\u81F31\uFF0C\u89C6\u4E3A\u5BF9" + get.translation(trigger.player) + "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u4F24\u5BB3\u57FA\u6570+1\uFF09";
      }
      next.set("prompt", get.prompt("dcsigong", trigger.player));
      next.set("prompt2", prompt2);
      next.set("goon", get.effect(trigger.player, { name: "sha" }, player, player) > 0);
      const result = await next.forResult();
      if (!result.bool) {
        return;
      }
      if (num >= 0) {
        player.logSkill("dcsigong", trigger.player);
      }
      if (num > 0) {
        await player.draw(num, "nodelay");
      }
      event.num = Math.max(1, Math.abs(num));
      if (player.canUse("sha", trigger.player, false)) {
        player.addTempSkill("dcsigong_check");
        await player.useCard({ name: "sha", isCard: true }, trigger.player, false).set("shanReq", event.num).set("oncard", (card) => {
          const evt = _status.event;
          evt.baseDamage++;
          for (const target of game.filterPlayer(null, null, true)) {
            const id = target.playerid;
            const map = evt.customArgs;
            if (!map[id]) {
              map[id] = {};
            }
            map[id].shanRequired = evt.shanReq;
          }
        });
      }
    },
    subSkill: {
      check: {
        charlotte: true,
        forced: true,
        popup: false,
        trigger: { source: "damageSource" },
        filter(event, player) {
          return event.card && event.card.name == "sha" && event.getParent(3).name == "dcsigong";
        },
        async content(event, trigger, player) {
          player.tempBanSkill("dcsigong", "roundStart");
        }
      }
    }
  },
  //孙寒华
  dchuiling: {
    audio: 2,
    trigger: { player: "useCard" },
    forced: true,
    direct: true,
    filter() {
      return ui.discardPile.childNodes.length > 0;
    },
    onremove: true,
    mark: true,
    marktext: "\u7075",
    intro: {
      name2: "\u7075",
      mark(dialog, storage, player) {
        dialog.addText("\u5171\u6709" + (storage || 0) + "\u4E2A\u6807\u8BB0");
        dialog.addText("\u6CE8\uFF1A\u56FE\u6807\u7684\u989C\u8272\u4EE3\u8868\u5F03\u724C\u5806\u4E2D\u8F83\u591A\u7684\u989C\u8272");
      }
    },
    global: "dchuiling_hint",
    async content(event, trigger, player) {
      let mark = false;
      let red = 0, black = 0;
      for (let i = 0; i < ui.discardPile.childNodes.length; i++) {
        const color = get.color(ui.discardPile.childNodes[i]);
        if (color == "red") {
          red++;
        }
        if (color == "black") {
          black++;
        }
      }
      if (red == black) {
        return;
      } else if (red > black) {
        player.logSkill("dchuiling");
        await player.recover();
        if (get.color(trigger.card) == "black") {
          mark = true;
        }
        event.logged = true;
      } else {
        if (!event.isMine() && !event.isOnline()) {
          game.delayx();
        }
        if (get.color(trigger.card) == "red") {
          mark = true;
        }
        if (game.hasPlayer((current) => current != player && current.hasDiscardableCards(player, "he"))) {
          const result = await player.chooseTarget(get.prompt("dchuiling"), "\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C", (card, player2, target) => {
            return target != player2 && target.hasDiscardableCards(player2, "he");
          }).set("ai", (target) => {
            return get.effect(target, { name: "guohe_copy2" }, _status.event.player);
          }).forResult();
          if (result == null ? void 0 : result.bool) {
            const target = result.targets[0];
            if (!event.logged) {
              player.logSkill("dchuiling", target);
            } else {
              player.line(target);
            }
            await player.discardPlayerCard(target, "he", true);
          }
        }
      }
      if (mark) {
        if (!event.logged) {
          player.logSkill("dchuiling");
        }
        player.addMark("dchuiling", 1);
        event.logged = true;
      }
    },
    subSkill: {
      hint: {
        trigger: {
          global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter", "equipAfter"]
        },
        forced: true,
        popup: false,
        lastDo: true,
        forceDie: true,
        forceOut: true,
        filter(event, player) {
          if (event._dchuiling_checked) {
            return false;
          }
          event._dchuiling_checked = true;
          var cards2 = event.getd();
          if (!cards2.filterInD("d").length) {
            return false;
          }
          return true;
        },
        markColor: [
          ["rgba(241, 42, 42, 0.75)", "black"],
          ["", ""],
          ["rgba(18, 4, 4, 0.75)", "rgb(200, 200, 200)"]
        ],
        async content(event, trigger, player) {
          let red = 0, black = 0;
          for (let i = 0; i < ui.discardPile.childNodes.length; i++) {
            const color = get.color(ui.discardPile.childNodes[i]);
            if (color == "red") {
              red++;
            }
            if (color == "black") {
              black++;
            }
          }
          if (trigger.name.indexOf("lose") == 0) {
            const cards2 = trigger.getd().filterInD("d");
            for (let i = 0; i < cards2.length; i++) {
              const color = get.color(cards2[i]);
              if (color == "red") {
                red++;
              }
              if (color == "black") {
                black++;
              }
            }
          }
          game.broadcastAll(
            function(ind) {
              var bgColor = lib.skill.dchuiling_hint.markColor[ind][0], text = '<span style="color: ' + lib.skill.dchuiling_hint.markColor[ind][1] + '">\u7075</span>';
              for (var player2 of game.players) {
                if (player2.marks.dchuiling) {
                  player2.marks.dchuiling.firstChild.style.backgroundColor = bgColor;
                  player2.marks.dchuiling.firstChild.innerHTML = text;
                }
              }
            },
            Math.sign(black - red) + 1
          );
        }
      }
    },
    mod: {
      aiOrder(player, card, num) {
        if (get.itemtype(card) != "card") {
          return;
        }
        var len = ui.discardPile.childNodes.length;
        if (!len) {
          var type = get.type(card);
          if (type == "basic" || type == "trick") {
            if (player.getDamagedHp() > 0) {
              return num + (get.color(card) == "red" ? 15 : 10);
            }
            return num + 10;
          }
          return;
        }
        if (len > 40) {
          return;
        }
        var red = 0, black = 0;
        for (var i = 0; i < ui.discardPile.childNodes.length; i++) {
          var color = get.color(ui.discardPile.childNodes[i]);
          if (color == "red") {
            red++;
          }
          if (color == "black") {
            black++;
          }
        }
        if (red == black) {
          var type = get.type(card);
          if (type == "basic" || type == "trick") {
            if (player.getDamagedHp() > 0) {
              return num + (get.color(card) == "red" ? 15 : 10);
            }
            return num + 10;
          }
          return;
        } else {
          var color = get.color(card);
          if (color == "red" && red < black || color == "black" && red > black) {
            return num + 10;
          }
        }
      }
    }
  },
  dcchongxu: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "wood",
    derivation: ["dctaji", "dcqinghuang"],
    manualConfirm: true,
    prompt() {
      return "\u9650\u5B9A\u6280\u3002\u4F60\u53EF\u4EE5\u5931\u53BB\u3016\u6C47\u7075\u3017\uFF0C\u589E\u52A0" + Math.min(game.players.length, _status.event.player.countMark("dchuiling")) + "\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u83B7\u5F97\u3016\u8E0F\u5BC2\u3017\u548C\u3016\u9752\u8352\u3017\u3002";
    },
    filter(event, player) {
      return player.countMark("dchuiling") >= 4;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const num = Math.min(game.players.length, player.countMark("dchuiling"));
      await player.removeSkills("dchuiling");
      await player.gainMaxHp(num);
      await player.addSkills(["dctaji", "dcqinghuang"]);
    },
    ai: {
      combo: "dchuiling",
      order(itemp, player) {
        if (player.hasCard((card) => {
          return get.type(card) != "equip" && player.getUseValue(card) > 1;
        }, "h")) {
          return 12;
        }
        return 0.1;
      },
      result: {
        player(player) {
          var count = player.countMark("dchuiling");
          if (count >= game.countPlayer() - 1) {
            return 1;
          }
          return count >= 6 || player.hp <= 2 ? 1 : 0;
        }
      }
    }
  },
  dctaji: {
    audio: 2,
    trigger: {
      player: "loseEnd",
      global: ["equipEnd", "addJudgeEnd", "gainEnd", "loseAsyncEnd", "addToExpansionEnd"]
    },
    forced: true,
    locked: false,
    filter(event, player) {
      var evt = event.getl(player);
      return evt && evt.hs && evt.hs.length;
    },
    async content(event, trigger, player) {
      const evt = trigger.getParent();
      const effects = [
        [
          "useCard",
          async (event2, trigger2, player2) => {
            const targets = game.filterPlayer((current) => {
              return current.countDiscardableCards(player2, "he") && current != player2;
            });
            if (!targets.length) {
              return;
            }
            const result = await player2.chooseTarget("\u8E0F\u5BC2\uFF1A\u5F03\u7F6E\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C", true, (card, player3, target) => {
              return _status.event.targets.includes(target);
            }).set("targets", targets).set("ai", (target) => {
              return get.effect(target, { name: "guohe_copy2" }, _status.event.player);
            }).forResult();
            if (result == null ? void 0 : result.bool) {
              const target = result.targets[0];
              player2.line(target);
              await player2.discardPlayerCard(target, "he", true);
            }
          }
        ],
        [
          "respond",
          async (event2, trigger2, player2) => {
            await player2.draw();
          }
        ],
        [
          "discard",
          async (event2, trigger2, player2) => {
            await player2.recover();
          }
        ],
        [
          "other",
          async (event2, trigger2, player2) => {
            player2.addSkill("dctaji_damage");
            player2.addMark("dctaji_damage", 1, false);
            game.log(player2, "\u4E0B\u4E00\u6B21\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3", "#g+1");
          }
        ]
      ];
      let name = evt.name;
      if (trigger.name == "loseAsync") {
        name = evt.type;
      }
      const list = ["useCard", "respond", "discard", "other"];
      if (!list.includes(name)) {
        name = "other";
      }
      for (let i = 0; i < 1 + player.countMark("dcqinghuang_add"); i++) {
        if (!list.length) {
          break;
        }
        if (!list.includes(name)) {
          name = list.randomRemove(1)[0];
        }
        if (name == "useCard") {
          list.remove("useCard");
        }
        for (const effect of effects) {
          if (effect[0] == name) {
            list.remove(name);
            const next = game.createEvent("dctaji_" + name);
            next.player = player;
            next.setContent(effect[1]);
            await next;
            break;
          }
        }
      }
    },
    subSkill: {
      damage: {
        audio: "dctaji",
        trigger: { source: "damageBegin1" },
        forced: true,
        charlotte: true,
        onremove: true,
        filter(event, player) {
          return event.player != player;
        },
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        },
        intro: {
          content: "\u4E0B\u6B21\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+#"
        }
      }
    }
  },
  dcqinghuang: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return player.maxHp > 1;
    },
    check(event, player) {
      var num1 = player.countCards("h");
      var num2 = player.countCards("h", (card) => player.hasValueTarget(card));
      var num3 = player.getHandcardLimit();
      if (player.isDamaged()) {
        return num2 > 1 || num1 - num2 - num3 > 0;
      } else {
        return num2 > 2 + Math.max(0, 3 - player.hp) || player.hp > 2 && num1 - num2 - num3 > 2;
      }
    },
    async content(event, trigger, player) {
      player.loseMaxHp();
      player.addTempSkill("dcqinghuang_add");
      player.addMark("dcqinghuang_add", 1, false);
    },
    ai: {
      combo: "dctaji"
    },
    subSkill: {
      add: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //孟节
  dcyinlu: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    locked: false,
    derivation: ["dcyinlu_lequan", "dcyinlu_huoxi", "dcyinlu_zhangqi", "dcyinlu_yunxiang"],
    global: ["dcyinlu_lequan", "dcyinlu_huoxi", "dcyinlu_zhangqi", "dcyinlu_yunxiang"],
    group: "dcyinlu_move",
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    hasMark(target) {
      return lib.skill.dcyinlu.derivation.some((i) => target.hasMark(i));
    },
    async content(event, trigger, player) {
      var _a;
      const marks = lib.skill.dcyinlu.derivation.slice(0, 3);
      const num = Math.min(3, game.countPlayer());
      const result = await player.chooseTarget({
        prompt: `\u5F15\u8DEF\uFF1A\u4EE4${get.cnNumber(num)}\u540D\u89D2\u8272\u5206\u522B\u83B7\u5F97\u3016\u5F15\u8DEF\u3017\u6807\u8BB0`,
        forced: true,
        selectTarget: num,
        complexTarget: true,
        targetprompt: () => {
          return get.translation(lib.skill.dcyinlu.derivation[ui.selected.targets.length - 1]);
        },
        ai(target) {
          var _a2;
          const player2 = get.player();
          if (((_a2 = ui.selected.targets) == null ? void 0 : _a2.length) == 2) {
            return get.effect(target, { name: "losehp" }, player2, player2);
          }
          return get.attitude(player2, target);
        }
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
        const targets = result.targets;
        player.line(targets);
        for (let i = 0; i < targets.length; i++) {
          targets[i].addMark(marks[i]);
          if (player != targets[i] && targets[i].identityShown) {
            if (get.mode() != "identity" || player.identity != "nei") {
              player.addExpose(0.3);
            }
          }
        }
        const target = targets.randomGet();
        if (num < 3) {
          target.addMark(marks[2]);
        }
        if (num < 2) {
          target.addMark(marks[1]);
        }
      }
      player.addMark("dcyinlu_yunxiang", 1);
      player.addMark("dcyinlu_xiang", 1);
      game.log(player, "\u83B7\u5F97\u4E861\u70B9\u82B8\u9999\u503C");
    },
    subSkill: {
      move: {
        audio: "dcyinlu",
        trigger: {
          player: "phaseZhunbeiBegin",
          global: "die"
        },
        direct: true,
        filter(event, player) {
          if (event.name == "die") {
            return lib.skill.dcyinlu.hasMark(event.player);
          }
          return game.hasPlayer((current) => {
            return lib.skill.dcyinlu.hasMark(current);
          });
        },
        async content(event, trigger, player) {
          var _a;
          if (trigger.name != "die") {
            if (_status.connectMode) {
              game.broadcastAll(function() {
                _status.noclearcountdown = true;
              });
            }
            try {
              const targetResult = await player.chooseTarget(get.prompt("dcyinlu_move"), "\u79FB\u52A8\u4E00\u540D\u89D2\u8272\u7684\u3016\u5F15\u8DEF\u3017\u6807\u8BB0", 2, (card, player2, target) => {
                if (ui.selected.targets.length == 0) {
                  return lib.skill.dcyinlu.hasMark(target);
                }
                return true;
              }).set("ai", (target) => {
                const player2 = _status.event.player;
                if (ui.selected.targets.length == 0) {
                  const owned2 = lib.skill.dcyinlu.derivation.filter((i) => target.hasMark(i));
                  const att = get.attitude(player2, target);
                  if (att > 0) {
                    if (owned2.includes("dcyinlu_zhangqi")) {
                      return target.hasCard({ suit: "spade" }, "he") ? 5 : 10;
                    }
                    if (owned2.includes("dcyinlu_lequan") && target.isHealthy() && game.hasPlayer((current) => {
                      return current != target && get.recoverEffect(current, player2, player2) > 0;
                    })) {
                      return 2;
                    }
                    return 0;
                  }
                  if (att < 0) {
                    if (owned2.some((i) => i != "dcyinlu_zhangqi")) {
                      return 8;
                    }
                    return 0;
                  }
                  if (owned2.includes("dcyinlu_zhangqi") && game.hasPlayer((current) => {
                    return current != target && get.effect(current, { name: "losehp" }, player2, player2) > 0;
                  })) {
                    return 3;
                  }
                  return 1;
                } else {
                  const targetx = ui.selected.targets[0];
                  const att = get.attitude(player2, targetx), att2 = get.attitude(player2, target);
                  const owned2 = lib.skill.dcyinlu.derivation.filter((i) => targetx.hasMark(i));
                  if (att > 0) {
                    if (owned2.includes("dcyinlu_zhangqi")) {
                      return -att2;
                    }
                    if (owned2.includes("dcyinlu_lequan")) {
                      return get.recoverEffect(target, player2, player2);
                    }
                  } else if (att < 0) {
                    if (owned2.some((i) => i != "dcyinlu_zhangqi")) {
                      return att2;
                    }
                  } else {
                    if (owned2.includes("dcyinlu_zhangqi")) {
                      return get.effect(target, { name: "losehp" }, player2, player2);
                    }
                    return att2;
                  }
                }
                return Math.random();
              }).set("complexTarget", true).forResult();
              if (!(targetResult == null ? void 0 : targetResult.bool) || !((_a = targetResult.targets) == null ? void 0 : _a.length)) {
                return;
              }
              const marks = lib.skill.dcyinlu.derivation;
              const targets = targetResult.targets;
              const owned = marks.filter((mark2) => targets[0].hasMark(mark2));
              let mark;
              if (owned.length == 1) {
                mark = owned[0];
              } else {
                const controlResult = await player.chooseControl(owned).set("prompt", "\u5F15\u8DEF\uFF1A\u9009\u62E9\u8981\u79FB\u52A8" + get.translation(targets[0]) + "\u7684\u6807\u8BB0").set(
                  "choiceList",
                  owned.map((mark2) => {
                    return '<div class="skill">\u3010' + get.translation(mark2) + "\u3011</div><div>" + lib.translate[mark2 + "_info"] + "</div>";
                  })
                ).set("displayIndex", false).set("ai", () => {
                  return _status.event.choice;
                }).set(
                  "choice",
                  (function() {
                    const att = get.attitude(player, targets[0]), att2 = get.attitude(player, targets[1]);
                    if (att > 0) {
                      if (owned.includes("dcyinlu_zhangqi") && att2 < 0) {
                        return "dcyinlu_zhangqi";
                      }
                      if (owned.includes("dcyinlu_lequan") && att2 > 0) {
                        return "dcyinlu_lequan";
                      }
                    } else if (att < 0) {
                      const marksx = owned.filter((i) => i != "dcyinlu_zhangqi");
                      if (marksx.length && att2 > 0) {
                        return marksx[0];
                      }
                      return owned[0];
                    } else {
                      if (owned.includes("dcyinlu_zhangqi")) {
                        return "dcyinlu_zhangqi";
                      }
                    }
                    if (owned.length > 1) {
                      owned.remove("dcyinlu_zhangqi");
                    }
                    return owned[0];
                  })()
                ).forResult();
                mark = controlResult.control;
              }
              const count = targets[0].countMark(mark);
              player.logSkill("dcyinlu_move", targets, false);
              player.line2(targets, mark == "dcyinlu_zhangqi" ? "fire" : "green");
              targets[1].addMark(mark, count);
              if (mark == "dcyinlu_yunxiang") {
                targets[1].addMark("dcyinlu_xiang", targets[0].countMark("dcyinlu_xiang"));
              }
              targets[0].removeMark(mark, count);
              if (player != targets[1] && targets[1].identityShown) {
                if (get.mode() != "identity" || player.identity != "nei") {
                  player.addExpose(0.3);
                }
              }
              return;
            } finally {
              if (_status.connectMode) {
                game.broadcastAll(function() {
                  delete _status.noclearcountdown;
                  game.stopCountChoose();
                });
              }
            }
          }
          event.marks = lib.skill.dcyinlu.derivation.filter((mark) => trigger.player.hasMark(mark));
          while (event.marks.length) {
            const mark = event.marks[0];
            const result = await player.chooseTarget("\u5F15\u8DEF\uFF1A\u662F\u5426\u8F6C\u79FB\u201C" + get.translation(mark) + "\u201D\u6807\u8BB0\uFF1F").set("ai", (target) => {
              const player2 = _status.event.player, mark2 = _status.event.mark;
              if (mark2 == "dcyinlu_zhangqi") {
                return get.effect(target, { name: "losehp" }, player2, player2) + 0.1;
              }
              if (mark2 == "dcyinlu_lequan") {
                return get.recoverEffect(target, player2, player2) + get.attitude(player2, target) / 5;
              }
              return get.attitude(player2, target);
            }).set("mark", mark).forResult();
            if (result.bool) {
              const target = result.targets[0];
              player.logSkill("dcyinlu_move", target);
              const count = trigger.player.countMark(mark);
              target.addMark(mark, count);
              if (mark == "dcyinlu_yunxiang") {
                target.addMark("dcyinlu_xiang", trigger.player.countMark("dcyinlu_xiang"));
              }
              trigger.player.removeMark(mark, count, false);
              if (player != target && target.identityShown) {
                if (get.mode() != "identity" || player.identity != "nei") {
                  player.addExpose(0.3);
                }
              }
            }
            event.marks.shift();
          }
        }
      },
      lequan: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        charlotte: true,
        filter(event, player) {
          return player.hasMark("dcyinlu_lequan") && game.hasPlayer((current) => current.hasSkill("dcyinlu"));
        },
        marktext: "\u4E50",
        intro: {
          name: "\u4E50\u6CC9",
          name2: "\u4E50\u6CC9",
          markcount: () => 0,
          content: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u2666\u724C\uFF0C\u7136\u540E\u56DE\u590D1\u70B9\u4F53\u529B\u3002"
        },
        async content(event, trigger, player) {
          const result = await player.chooseToDiscard("\u4E50\u6CC9\uFF1A\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u2666\u724C\uFF0C\u7136\u540E\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F", { suit: "diamond" }, "he").set("ai", (card) => {
            if (_status.event.goon) {
              return 7 - get.value(card);
            }
            return 0;
          }).set("logSkill", "dcyinlu_lequan").set("goon", get.recoverEffect(player, player)).forResult();
          if (result.bool) {
            await player.recover();
          }
        }
      },
      huoxi: {
        trigger: { player: "phaseJieshuBegin" },
        direct: true,
        charlotte: true,
        filter(event, player) {
          return player.hasMark("dcyinlu_huoxi") && game.hasPlayer((current) => current.hasSkill("dcyinlu"));
        },
        marktext: "\u85FF",
        intro: {
          name: "\u85FF\u6EAA",
          name2: "\u85FF\u6EAA",
          markcount: () => 0,
          content: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u2665\u724C\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C\u3002"
        },
        async content(event, trigger, player) {
          const result = await player.chooseToDiscard("\u85FF\u6EAA\uFF1A\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u2665\u724C\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C\uFF1F", { suit: "heart" }, "he").set("ai", (card) => {
            return 6 - get.value(card);
          }).set("logSkill", "dcyinlu_huoxi").forResult();
          if (result.bool) {
            await player.draw(2);
          }
        }
      },
      zhangqi: {
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        direct: true,
        charlotte: true,
        filter(event, player) {
          return player.hasMark("dcyinlu_zhangqi") && game.hasPlayer((current) => current.hasSkill("dcyinlu"));
        },
        marktext: "\u7634",
        intro: {
          name: "\u7634\u6C14",
          name2: "\u7634\u6C14",
          markcount: () => 0,
          content: "\u9501\u5B9A\u6280\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u987B\u5F03\u7F6E\u4E00\u5F20\u2660\u724C\uFF0C\u5426\u5219\u5931\u53BB1\u70B9\u4F53\u529B\u3002"
        },
        async content(event, trigger, player) {
          const result = await player.chooseToDiscard("\u7634\u6C14\uFF1A\u5F03\u7F6E\u4E00\u5F20\u2660\u724C\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B", { suit: "spade" }, "he").set("ai", (card) => {
            if (_status.event.goon) {
              return 7 - get.value(card);
            }
            return 0;
          }).set("logSkill", "dcyinlu_zhangqi").set("goon", get.effect(player, { name: "losehp" }, player) < 0).forResult();
          if (!result.bool) {
            player.logSkill("dcyinlu_zhangqi");
            await player.loseHp();
          }
        }
      },
      yunxiang: {
        trigger: { player: ["phaseJieshuBegin", "damageBegin4"] },
        direct: true,
        charlotte: true,
        filter(event, player) {
          if (!game.hasPlayer((current) => current.hasSkill("dcyinlu"))) {
            return false;
          }
          if (event.name == "phaseJieshu") {
            return player.hasMark("dcyinlu_yunxiang");
          }
          return player.hasMark("dcyinlu_yunxiang") && player.hasMark("dcyinlu_xiang");
        },
        onremove(player) {
          delete player.storage.dcyinlu_xiang;
        },
        marktext: "\u82B8",
        intro: {
          name: "\u82B8\u9999",
          name2: "\u82B8\u9999",
          markcount(storage, player) {
            return player.countMark("dcyinlu_xiang");
          },
          content(storage, player) {
            return "\u2460\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u2663\u724C\uFF0C\u83B7\u5F971\u70B9\u201C\u82B8\u9999\u201D\u503C\u3002\u2461\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6263\u51CF\u6240\u6709\u201C\u82B8\u9999\u201D\u503C\uFF0C\u51CF\u5C11\u7B49\u91CF\u7684\u4F24\u5BB3\u3002<li>\u5F53\u524D\u82B8\u9999\u503C\uFF1A" + player.countMark("dcyinlu_xiang");
          }
        },
        async content(event, trigger, player) {
          let result;
          if (trigger.name == "phaseJieshu") {
            result = await player.chooseToDiscard("\u82B8\u9999\uFF1A\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u2663\u724C\uFF0C\u83B7\u5F971\u679A\u201C\u9999\u201D\uFF1F", { suit: "club" }, "he").set("ai", (card) => {
              return 6 - get.value(card) + 2.5 * _status.event.player.countMark("dcyinlu_xiang");
            }).set("logSkill", "dcyinlu_yunxiang").forResult();
          } else {
            result = await player.chooseBool("\u82B8\u9999\uFF1A\u662F\u5426\u79FB\u53BB\u6240\u6709\u201C\u9999\u201D\uFF0C\u4EE4\u6B64\u4F24\u5BB3-" + player.countMark("dcyinlu_xiang") + "\uFF1F").set("ai", () => {
              return _status.event.bool;
            }).set("bool", get.damageEffect(player, trigger.source, player) < 0).forResult();
          }
          if (result.bool) {
            if (trigger.name == "phaseJieshu") {
              player.addMark("dcyinlu_xiang", 1, false);
              game.log(player, "\u83B7\u5F97\u4E861\u70B9\u82B8\u9999\u503C");
            } else {
              player.logSkill("dcyinlu_yunxiang");
              var num = player.countMark("dcyinlu_xiang");
              player.removeMark("dcyinlu_xiang", num, false);
              game.log(player, "\u6263\u51CF\u4E86", num, "\u70B9\u82B8\u9999\u503C");
              trigger.num = Math.max(0, trigger.num - num);
            }
          }
        }
      }
    }
  },
  dcyouqi: {
    audio: 2,
    trigger: { global: "loseAfter" },
    filter(event, player) {
      if (event.getParent(3).name.indexOf("dcyinlu_") != 0 || player == event.player) {
        return false;
      }
      return true;
    },
    derivation: "dcyouqi_faq",
    direct: true,
    forced: true,
    async content(event, trigger, player) {
      if (Math.random() < 1.25 - 0.25 * get.distance(player, trigger.player) || get.isLuckyStar(player)) {
        player.logSkill("dcyouqi");
        player.gain(trigger.cards.filterInD("d"), "gain2");
      }
    },
    ai: {
      combo: "dcyinlu"
    }
  },
  //孙资刘放
  dcqinshen: {
    audio: 2,
    trigger: { player: "phaseDiscardEnd" },
    frequent: true,
    prompt2() {
      return "\u6478" + get.cnNumber(lib.skill.dcqinshen.getNum()) + "\u5F20\u724C";
    },
    getNum() {
      const list = lib.suit.slice();
      const suit = get.discarded().map((c) => get.suit(c, false));
      list.removeArray(suit);
      return list.length;
    },
    filter(event, player) {
      return lib.skill.dcqinshen.getNum() > 0;
    },
    async content(event, trigger, player) {
      await player.draw(lib.skill.dcqinshen.getNum());
    }
  },
  dcweidang: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    /**
     * @deprecated
     */
    getLength: (card) => get.cardNameLength(card),
    filter(event, player) {
      const num = lib.skill.dcqinshen.getNum();
      return event.player != player && (_status.connectMode ? player.countCards("he") : player.hasCard((card) => get.cardNameLength(card) == num, "he"));
    },
    async cost(event, trigger, player) {
      const num = lib.skill.dcqinshen.getNum();
      event.result = await player.chooseCard(get.prompt(event.skill), "\u5C06\u4E00\u5F20\u5B57\u6570\u4E3A" + num + "\u7684\u724C\u7F6E\u4E8E\u724C\u5806\u5E95\uFF0C\u7136\u540E\u83B7\u5F97\u4E00\u5F20\u5B57\u6570\u4E3A" + num + "\u7684\u724C\u3002\u82E5\u4F60\u80FD\u4F7F\u7528\u6B64\u724C\uFF0C\u4F60\u4F7F\u7528\u4E4B\u3002", "he", (card, player2, target) => {
        return get.cardNameLength(card) == _status.event.num;
      }).set("num", num).set("ai", (card) => {
        return 5 - get.value(card);
      }).forResult();
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      const num = lib.skill.dcqinshen.getNum();
      game.broadcastAll(function(player2) {
        const cardx = ui.create.card();
        cardx.classList.add("infohidden");
        cardx.classList.add("infoflip");
        player2.$throw(cardx, 1e3, "nobroadcast");
      }, player);
      await player.lose(cards2, ui.cardPile);
      await game.delayx();
      const card = get.cardPile((cardx) => get.cardNameLength(cardx) == num);
      if (card) {
        await player.gain(card, "gain2");
        if (player.hasUseTarget(card)) {
          await player.chooseUseTarget(card, true);
        }
      }
    }
  },
  //三袁
  dcneifa: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async content(event, trigger, player) {
      await player.draw(3);
      const result = await player.chooseToDiscard(true, "he").set("ai", function(cardx) {
        const player2 = _status.event.player;
        let num = 0;
        let hs = player2.getCards("h");
        const muniu = player2.getEquip("muniu");
        if (muniu && muniu.cards) {
          hs = hs.concat(muniu.cards);
        }
        if (get.type(cardx) == "basic") {
          const shas = hs.filter(function(card) {
            return card != cardx && get.name(card, player2) == "sha" && player2.hasValueTarget(card, false);
          });
          const numx = player2.countCards("h", function(card) {
            return get.type2(card, player2) == "trick";
          });
          num += Math.min(numx, Math.max(0, shas.length - player2.getCardUsable("sha"))) * 0.65;
          num += Math.min(
            player2.getCardUsable("sha") + numx,
            shas.filter(function(card) {
              return game.countPlayer(function(current) {
                return player2.canUse(card, current) && get.effect(current, card, player2, player2) > 0;
              }) > 1;
            }).length
          ) * 1.1;
          const taos = Math.min(
            player2.maxHp - player2.hp,
            hs.filter(function(card) {
              return cardx != card && get.name(card, player2) == "tao";
            }).length
          );
          num += taos * player2.getDamagedHp() * 1.2;
        } else if (get.type2(cardx) == "trick") {
          Math.sqrt(
            Math.min(
              5,
              player2.countCards("h", function(card) {
                return get.type(card, null, player2) == "basic";
              })
            )
          );
          num += hs.filter(function(card) {
            return card != cardx && get.type2(card) == "trick" && player2.hasValueTarget(card);
          }).length * 0.65;
        } else {
          num = 4;
        }
        return num * 1.5 - get.value(cardx);
      }).forResult();
      if (result.bool && result.cards && result.cards.length && get.type(result.cards[0]) != "equip") {
        const name = get.type(result.cards[0]) == "basic" ? "dcneifa_basic" : "dcneifa_trick";
        player.addTempSkill(name, "phaseUseAfter");
        const num = Math.min(
          5,
          player.countCards("h", function(cardx) {
            const type = get.type(cardx, null, player);
            return name == "dcneifa_basic" != (type == "basic") && type != "equip";
          })
        );
        if (num > 0) {
          player.addMark(name, num, false);
        } else {
          player.storage[name] = 0;
        }
      }
    },
    ai: {
      threaten: 2.33
    }
  },
  dcneifa_basic: {
    mark: true,
    marktext: "\u4F10",
    onremove: true,
    intro: {
      name: "\u5185\u4F10 - \u57FA\u672C\u724C",
      content: "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u9526\u56CA\u724C\uFF0C\u4F7F\u7528\u3010\u6740\u3011\u9009\u62E9\u76EE\u6807\u65F6\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\u4E14\u4F7F\u7528\u3010\u6740\u3011\u7684\u76EE\u6807\u6B21\u6570\u4E0A\u9650+#\u3002"
    },
    mod: {
      cardEnabled(card, player) {
        if (get.type(card, "trick") == "trick") {
          return false;
        }
      },
      cardSavable(card, player) {
        if (get.type(card, "trick") == "trick") {
          return false;
        }
      },
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + player.countMark("dcneifa_basic");
        }
      }
    },
    trigger: { player: "useCard2" },
    sourceSkill: "dcneifa",
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      return game.hasPlayer(function(current) {
        return !event.targets.includes(current) && player.canUse(event.card, current, false);
      });
    },
    direct: true,
    async content(event, trigger, player) {
      let result;
      result = await player.chooseTarget(get.prompt("dcneifa"), "\u4E3A" + get.translation(trigger.card) + "\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807", (card, currentPlayer, target) => {
        return !get.event().targets.includes(target) && currentPlayer.canUse(get.event().card, target, false);
      }).set("targets", trigger.targets).set("ai", (target) => get.effect(target, get.event().card, get.player(), get.player())).set("card", trigger.card).forResult();
      if (!result.bool) {
        return;
      }
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      event.targets = result.targets;
      player.logSkill("dcneifa", event.targets);
      trigger.targets.addArray(event.targets);
    }
  },
  dcneifa_trick: {
    trigger: { player: "useCard2" },
    direct: true,
    mark: true,
    marktext: "\u4F10",
    onremove: true,
    mod: {
      cardEnabled(card, player) {
        if (get.type(card) == "basic") {
          return false;
        }
      },
      cardSavable(card, player) {
        if (get.type(card) == "basic") {
          return false;
        }
      }
    },
    intro: {
      name: "\u5185\u4F10 - \u9526\u56CA\u724C",
      content: "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u57FA\u672C\u724C\uFF0C\u4E14\u4F7F\u7528\u666E\u901A\u9526\u56CA\u724C\u9009\u62E9\u76EE\u6807\u65F6\u53EF\u4EE5\u589E\u52A0\u6216\u51CF\u5C11\u4E00\u4E2A\u76EE\u6807\u3002"
    },
    sourceSkill: "dcneifa",
    filter(event, player) {
      if (get.type(event.card) != "trick") {
        return false;
      }
      if (event.targets && event.targets.length > 0) {
        return true;
      }
      var info = get.info(event.card);
      if (info.allowMultiple == false) {
        return false;
      }
      if (event.targets && !info.multitarget) {
        if (game.hasPlayer(function(current) {
          return !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current);
        })) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      const prompt2 = "\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u6216\u51CF\u5C11\u4E00\u4E2A\u76EE\u6807";
      const result = await player.chooseTarget(get.prompt("dcneifa"), function(card, player2, target) {
        player2 = _status.event.player;
        if (_status.event.targets.includes(target)) {
          return true;
        }
        return lib.filter.targetEnabled2(_status.event.card, player2, target);
      }).set("prompt2", prompt2).set("ai", function(target) {
        const trigger2 = _status.event.getTrigger();
        const player2 = _status.event.player;
        return get.effect(target, trigger2.card, player2, player2) * (_status.event.targets.includes(target) ? -1 : 1);
      }).set("targets", trigger.targets).set("card", trigger.card).forResult();
      if (!result.bool) {
        return;
      }
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      const targets = result.targets;
      player.logSkill("dcneifa", targets);
      if (trigger.targets.includes(targets[0])) {
        trigger.targets.removeArray(targets);
      } else {
        trigger.targets.addArray(targets);
      }
    }
  },
  //桥蕤
  dcaishou: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.hasCard((card) => card.hasGaintag("dcaishou_tag"), "h");
    },
    forced: true,
    locked: false,
    group: ["dcaishou_draw", "dcaishou_lose"],
    subfrequent: ["draw"],
    async content(event, trigger, player) {
      await player.discard(player.getCards("h", (card) => card.hasGaintag("dcaishou_tag")));
      let len = 0;
      for (const evt of player.getHistory("lose", (evt2) => evt2.getParent(2) === event)) {
        len += evt.cards.length;
      }
      if (len > Math.max(0, player.hp) && player.maxHp < 9) {
        await player.gainMaxHp();
      }
    },
    subSkill: {
      draw: {
        audio: "dcaishou",
        trigger: { player: "phaseJieshuBegin" },
        frequent(event, player) {
          return player.maxHp > 1;
        },
        prompt2(event, player) {
          return "\u6478" + get.cnNumber(player.maxHp) + "\u5F20\u724C\uFF0C\u79F0\u4E3A\u201C\u9698\u201D";
        },
        check(event, player) {
          return player.maxHp > 1;
        },
        async content(event, trigger, player) {
          const next = player.draw(player.maxHp);
          next.gaintag.add("dcaishou_tag");
          await next;
        }
      },
      lose: {
        audio: "dcaishou",
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        forced: true,
        locked: false,
        filter(event, player) {
          if (player == _status.currentPhase) {
            return false;
          }
          var evt = event.getl(player);
          if (!evt || !evt.hs || !evt.hs.length || player.hasCard((card) => card.hasGaintag("dcaishou_tag"), "h")) {
            return false;
          }
          if (event.name == "lose") {
            for (var i in event.gaintag_map) {
              if (event.gaintag_map[i].includes("dcaishou_tag")) {
                return true;
              }
            }
            return false;
          }
          return player.hasHistory("lose", function(evt2) {
            if (event != evt2.getParent()) {
              return false;
            }
            for (var i2 in evt2.gaintag_map) {
              if (evt2.gaintag_map[i2].includes("dcaishou_tag")) {
                return true;
              }
            }
            return false;
          });
        },
        async content(event, trigger, player) {
          player.loseMaxHp();
        }
      }
    }
  },
  dcsaowei: {
    audio: 2,
    trigger: { global: "useCardAfter" },
    filter(event, player) {
      return event.player != player && event.card.name == "sha" && event.targets.length && !event.targets.includes(player) && event.targets.every((current) => player.inRange(current) && current.isIn()) && player.hasCard((card) => card.hasGaintag("dcaishou_tag"), "h");
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      player.addTempSkill("dcsaowei_gain");
      const next = player.chooseToUse();
      next.set("openskilldialog", "\u626B\u56F4\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u201C\u9698\u201D\u5F53\u505A\u3010\u6740\u3011\u5BF9" + get.translation(trigger.targets) + "\u4F7F\u7528\uFF1F");
      next.set("norestore", true);
      next.set("_backupevent", `${event.name}_backup`);
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup(`${event.name}_backup`);
      next.set("targetRequired", true);
      next.set("complexTarget", true);
      next.set("complexSelect", true);
      next.set("filterTarget", function(card, player2, target) {
        if (!_status.event.targets.includes(target)) {
          return false;
        }
        return lib.filter.filterTarget.apply(this, arguments);
      });
      next.set("selectTarget", -1);
      next.set("targets", trigger.targets);
      next.set("addCount", false);
      next.set("logSkill", event.name);
      await next;
    },
    ai: { combo: "dcaishou" },
    subSkill: {
      backup: {
        viewAs: { name: "sha" },
        filterCard(card, player) {
          return get.itemtype(card) == "card" && card.hasGaintag("dcaishou_tag");
        },
        position: "h",
        selectCard: 1,
        ai1(card) {
          const player = get.player();
          if (player.isHealthy() && player.hasSkill("dcaishou") && player.countCards("h", (card2) => card2.hasGaintag("dcaishou_tag")) == 1) {
            return 0;
          }
          let eff = 0;
          for (const target of get.event().targets || []) {
            eff += get.effect(target, get.autoViewAs({ name: "sha" }, [card]), player, player);
          }
          if (eff > 0) {
            return 6.5 + eff / 10 - get.value(card);
          }
          return 0;
        },
        log: false,
        manualConfirm: true
      },
      gain: {
        audio: "dcsaowei",
        charlotte: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          return event.skill == "dcsaowei_backup" && player.hasHistory("sourceDamage", (evt) => evt.card == event.card);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const cards2 = trigger.cards.filterInD();
          if (cards2.length > 0) {
            await player.gain(cards2, "gain2");
          }
        }
      }
    }
  },
  //向朗
  dckanji: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      return player.countCards("h");
    },
    async content(event, trigger, player) {
      await player.showHandcards();
      const suits = /* @__PURE__ */ new Set();
      const cards2 = player.getCards("h");
      for (const card of cards2) {
        suits.add(get.suit(card));
      }
      if (suits.size === cards2.length) {
        player.draw(2);
        event.suitsLength = suits.size;
        player.addTempSkill("dckanji_check");
      }
    },
    subSkill: {
      check: {
        trigger: { player: "gainAfter" },
        filter(event, player) {
          if (event.getParent(2).name != "dckanji") {
            return false;
          }
          var len = event.getParent(2).suitsLength;
          var suits = [];
          player.getCards("h", (card) => suits.add(get.suit(card)));
          return suits.length >= 4 && len < 4;
        },
        charlotte: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.skip("phaseDiscard");
          game.log(player, "\u8DF3\u8FC7\u4E86", "#y\u5F03\u724C\u9636\u6BB5");
        }
      }
    },
    ai: {
      order: 9,
      result: {
        player(player, target) {
          var count = player.countCards("h");
          if (count > 4) {
            return false;
          }
          var suits = [];
          player.getCards("h", (card) => suits.add(get.suit(card)));
          return suits.length == count ? 1 : 0;
        }
      }
    }
  },
  dcqianzheng: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    usable: 2,
    filter(event, player) {
      return event.player != player && (get.type(event.card) == "trick" || event.card.name == "sha") && player.countCards("he") > 1;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      const str = "\uFF0C\u82E5\u91CD\u94F8\u7684\u724C\u4E2D\u6CA1\u6709" + get.translation(get.type2(trigger.card)) + "\u724C\uFF0C\u4F60\u4E8E" + get.translation(trigger.cards) + "\u8FDB\u5165\u5F03\u724C\u5806\u540E\u83B7\u5F97\u4E4B";
      event.result = await player.chooseCard(get.prompt(event.skill), "\u91CD\u94F8\u4E24\u5F20\u724C" + (trigger.cards.length ? str : "") + "\u3002", 2, "he", lib.filter.cardRecastable).set("ai", (card) => {
        var val = get.value(card);
        if (get.type2(card) == _status.event.type) {
          val += 0.5;
        }
        return 6 - val;
      }).setHiddenSkill(event.skill).set("type", get.type2(trigger.card)).forResult();
    },
    async content(event, trigger, player) {
      if (event.cards.every((card) => get.type2(card) != get.type2(trigger.card))) {
        trigger.getParent().dcqianzheng = true;
        player.addTempSkill("dcqianzheng_gain");
      }
      await player.recast(event.cards);
    },
    subSkill: {
      gain: {
        trigger: { global: "cardsDiscardAfter" },
        filter(event, player) {
          var evt = event.getParent();
          if (evt.name != "orderingDiscard") {
            return false;
          }
          return evt.relatedEvent.dcqianzheng && evt.relatedEvent.cards.filterInD("d").length;
        },
        charlotte: true,
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const evt = trigger.getParent().relatedEvent;
          player.gain(evt.cards.filterInD("d"), "gain2");
        }
      }
    }
  },
  //秦朗
  dchaochong: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    filter(event, player) {
      return player.getHandcardLimit() != player.countCards("h");
    },
    direct: true,
    locked: false,
    async content(event, trigger, player) {
      var del = player.getHandcardLimit() - player.countCards("h");
      event.delta = del;
      if (del > 0) {
        const result = await player.chooseBool(get.prompt("dchaochong"), "\u6478" + get.cnNumber(Math.min(5, del)) + "\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4F60\u7684\u624B\u724C\u4E0A\u9650-1").set("ai", () => {
          var player2 = _status.event.player;
          if (player2.isPhaseUsing() && player2.hasCard((cardx) => player2.hasUseTarget(cardx) && player2.hasValueTarget(cardx), "hs")) {
            return false;
          }
          return true;
        }).forResult();
        if (result.bool) {
          player.logSkill("dchaochong");
          player.draw(Math.min(5, event.delta));
          lib.skill.dchaochong.change(player, -1);
        }
      } else if (del < 0) {
        const result = await player.chooseToDiscard(get.prompt("dchaochong"), "\u5F03\u7F6E" + get.cnNumber(-del) + "\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4EE4\u4F60\u7684\u624B\u724C\u4E0A\u9650+1", -del, "allowChooseAll").set("ai", (card) => {
          var player2 = _status.event.player;
          if (player2.isPhaseUsing() && player2.hasCard((cardx) => player2.hasValueTarget(cardx), "hs")) {
            return 6 - player2.getUseValue(card);
          }
          return 5 - get.value(card);
        }).set("logSkill", "dchaochong").forResult();
        if (result.bool) {
          lib.skill.dchaochong.change(player, 1);
        }
      }
    },
    change(player, num) {
      if (typeof player.storage.dchaochong !== "number") {
        player.storage.dchaochong = 0;
      }
      if (!num) {
        return;
      }
      player.storage.dchaochong += num;
      player.markSkill("dchaochong");
      game.log(player, "\u7684\u624B\u724C\u4E0A\u9650", "#g" + (num > 0 ? "+" : "") + num);
    },
    markimage: "image/card/handcard.png",
    intro: {
      content(storage, player) {
        var num = player.storage.dchaochong;
        return "\u624B\u724C\u4E0A\u9650" + (num >= 0 ? "+" : "") + num;
      }
    },
    mod: {
      maxHandcard(player, num) {
        return num + player.countMark("dchaochong");
      }
    },
    ai: { threaten: 2.2 }
  },
  dcjinjin: {
    audio: 2,
    trigger: {
      source: "damageSource",
      player: "damageEnd"
    },
    usable: 2,
    logTarget: "source",
    check(event, player) {
      if (typeof player.storage.dchaochong != "number" || player.storage.dchaochong == 0) {
        return true;
      }
      var evt = event.getParent("useCard");
      if (evt && evt.player == player && event.source == player) {
        return false;
      }
      if (player.isPhaseUsing() && player.storage.dchaochong == -1) {
        return true;
      }
      return Math.abs(player.storage.dchaochong) >= 2;
    },
    prompt2(event, player) {
      var str = "";
      if (typeof player.storage.dchaochong == "number" && player.storage.dchaochong != 0) {
        str += "\u91CD\u7F6E\u56E0\u3016\u4F5E\u5BA0\u3017\u589E\u52A0\u6216\u51CF\u5C11\u7684\u624B\u724C\u4E0A\u9650\uFF0C";
      }
      var num = Math.abs(player.countMark("dchaochong")) || 1;
      if (event.source && event.source.isIn()) {
        str += "\u4EE4\u4F24\u5BB3\u6765\u6E90\u5F03\u7F6E\u81F3\u591A" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u6478" + num + "-X\u5F20\u724C\uFF08X\u4E3A\u5176\u5F03\u7F6E\u7684\u724C\u6570\uFF09";
      } else {
        str += "\u4F60\u6478" + get.cnNumber(num) + "\u5F20\u724C";
      }
      return str;
    },
    async content(event, trigger, player) {
      const del = Math.abs(player.countMark("dchaochong")) || 1;
      event.delta = del;
      player.storage.dchaochong = 0;
      if (player.hasSkill("dchaochong", null, false, false)) {
        player.markSkill("dchaochong");
      }
      game.log(player, "\u91CD\u7F6E\u4E86\u624B\u724C\u4E0A\u9650");
      let result = { bool: false };
      if (trigger.source && trigger.source.isIn()) {
        result = await trigger.source.chooseToDiscard(get.translation(player) + "\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u77DC\u8C28\u3011", "\u5F03\u7F6E\u81F3\u591A" + get.cnNumber(del) + "\u5F20\u724C\uFF0C\u7136\u540E" + get.translation(player) + "\u6478" + del + "-X\u5F20\u724C\uFF08X\u4E3A\u4F60\u5F03\u7F6E\u7684\u724C\u6570\uFF09\u3002", [1, del], "he", "allowChooseAll").set("ai", (card) => {
          if (_status.event.goon) {
            return 5.5 - get.value(card);
          }
          return 0;
        }).set("goon", get.attitude(trigger.source, player) < 0).forResult();
      }
      let num = event.delta;
      if (result.bool) {
        num -= result.cards.length;
      }
      if (num > 0) {
        await player.draw(num);
      }
    },
    ai: {
      combo: "dchaochong",
      maixie: true,
      maixie_hp: true,
      threaten: 0.85,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            if (!target.hasFriend()) {
              return;
            }
            var num = 0;
            if (typeof target.storage.dcninchong == "number") {
              num = Math.abs(target.storage.dcninchong);
            }
            if (num <= 0) {
              return;
            }
            return [1, Math.min(1, num / 3)];
          }
        }
      }
    }
  },
  //二傅
  dcxuewei: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt2("dcxuewei"), (card, player2, target2) => {
        return target2.hp <= player2.hp;
      }).set("ai", (target2) => {
        var player2 = _status.event.player;
        return get.effect(target2, { name: "tao" }, player2, player2) + 0.1;
      }).forResult();
      if (result.bool) {
        var target = result.targets[0];
        player.logSkill("dcxuewei", target);
        player.addTempSkill("dcxuewei_shelter", { player: "phaseBegin" });
        player.markAuto("dcxuewei_shelter", [target]);
      }
    },
    ai: { threaten: 1.1 },
    subSkill: {
      shelter: {
        audio: "dcxuewei",
        trigger: { global: "damageBegin4" },
        filter(event, player) {
          return player.getStorage("dcxuewei_shelter").includes(event.player);
        },
        charlotte: true,
        forced: true,
        onremove: true,
        logTarget: "player",
        marktext: "\u536B",
        intro: { content: "\u4FDD\u62A4\u5BF9\u8C61\uFF1A$" },
        async content(event, trigger, player) {
          trigger.cancel();
          await player.loseHp();
          if (trigger.player != player) {
            await game.asyncDraw([player, trigger.player]);
          } else {
            await player.draw("nodelay");
          }
          await game.delayx();
        },
        ai: {
          filterDamage: true,
          skillTagFilter(player, tag, arg) {
            if (arg && arg.player && arg.player.hasSkillTag("jueqing", false, player)) {
              return false;
            }
            return true;
          }
        }
      }
    }
  },
  dcyuguan: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      var num = player.getDamagedHp();
      if (num == 0) {
        return false;
      }
      return !game.hasPlayer((current) => {
        return current.getDamagedHp() > num;
      });
    },
    check(event, player) {
      var num = player.getDamagedHp() - 1;
      if (num <= 0) {
        return false;
      }
      return game.countPlayer((target) => {
        if (player === target) {
          return player.maxHp - player.countCards("h") - 1;
        }
        if (get.attitude(player, target) > 0) {
          return target.maxHp - target.countCards("h");
        }
        return 0;
      }) > 1;
    },
    async content(event, trigger, player) {
      await player.loseMaxHp();
      const num = player.getDamagedHp();
      if (!player.isIn() || !num) {
        return;
      }
      const result = await player.chooseTarget("\u5FA1\u5173\uFF1A\u4EE4\u81F3\u591A" + get.cnNumber(num) + "\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650", [1, Math.min(game.countPlayer(), num)], true).set("ai", (target) => {
        return get.attitude(_status.event.player, target) * Math.max(0.1, target.maxHp - target.countCards("h"));
      }).forResult();
      if (result.bool) {
        const targets = result.targets.sortBySeat(_status.currentPhase);
        player.line(targets);
        for (const target of targets) {
          target.drawTo(target.maxHp);
        }
      }
    }
  },
  //郑浑
  dcqiangzhi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      if (target == player) {
        return false;
      }
      return target.countDiscardableCards(player, "he") + player.countDiscardableCards(player, "he") >= 3;
    },
    async content(event, trigger, player) {
      const target = event.target;
      if (target.countDiscardableCards(player, "he") + player.countDiscardableCards(player, "he") < 3) {
        return;
      }
      const dialog = [];
      dialog.push("\u5F3A\u5CD9\uFF1A\u5F03\u7F6E\u4F60\u4E0E" + get.translation(target) + "\u7684\u5171\u8BA1\u4E09\u5F20\u724C");
      if (player.countCards("h")) {
        dialog.addArray(['<div class="text center">\u4F60\u7684\u624B\u724C</div>', player.getCards("h")]);
      }
      if (player.countCards("e")) {
        dialog.addArray(['<div class="text center">\u4F60\u7684\u88C5\u5907</div>', player.getCards("e")]);
      }
      if (target.countCards("h")) {
        dialog.add('<div class="text center">' + get.translation(target) + "\u7684\u624B\u724C</div>");
        if (player.hasSkillTag("viewHandcard", null, target, true)) {
          dialog.push(target.getCards("h"));
        } else {
          dialog.push([target.getCards("h"), "blank"]);
        }
      }
      if (target.countCards("e")) {
        dialog.addArray(['<div class="text center">' + get.translation(target) + "\u7684\u88C5\u5907</div>", target.getCards("e")]);
      }
      const result = await player.chooseButton(3, true).set("createDialog", dialog).set("filterButton", (button) => {
        if (!lib.filter.canBeDiscarded(button.link, _status.event.player, get.owner(button.link))) {
          return false;
        }
        return true;
      }).set("filterOk", () => {
        return ui.selected.buttons.length == 3;
      }).set("ai", (button) => {
        const player2 = _status.event.player;
        const target2 = _status.event.getParent().target;
        const card = button.link;
        if (get.owner(card) == player2) {
          if (_status.event.damage) {
            return 15 - get.value(card);
          }
          if (player2.hp >= 3 || get.damageEffect(player2, target2, player2) >= 0 || player2.hasSkill("dcpitian") && player2.getHandcardLimit() - player2.countCards("h") >= 1 && player2.hp > 1) {
            return 0;
          }
          if (ui.selected.buttons.length == 0) {
            return 10 - get.value(card);
          }
          return 0;
        } else {
          if (_status.event.damage) {
            return 0;
          }
          return -(get.sgnAttitude(player2, target2) || 1) * get.value(card);
        }
      }).set(
        "damage",
        get.damageEffect(target, player, player) > 10 && player.countCards("he", (card) => {
          return lib.filter.canBeDiscarded(card, player, player) && get.value(card) < 5;
        }) >= 3
      ).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        return;
      }
      const links = result.links;
      const list1 = [];
      const list2 = [];
      const players = [player, target];
      for (const card of links) {
        if (get.owner(card) == player) {
          list1.push(card);
        } else {
          list2.push(card);
        }
      }
      if (list1.length && list2.length) {
        await game.loseAsync({
          lose_list: [
            [player, list1],
            [target, list2]
          ],
          discarder: player
        }).setContent("discardMultiple");
      } else if (list2.length) {
        await target.discard(list2);
      } else {
        await player.discard(list1);
      }
      if (list1.length >= 3 || list2.length >= 3) {
        if (list2.length >= 3) {
          players.reverse();
        }
        players[0].line(players[1]);
        await players[1].damage(players[0]);
      }
    },
    ai: {
      expose: 0.2,
      order: 4,
      result: {
        target(player, target) {
          return get.effect(target, { name: "guohe_copy2" }, player, target) / 2 * (target.countDiscardableCards(player, "he") >= 2 ? 1.25 : 1) + get.damageEffect(target, player, target) / 3;
        }
      }
    }
  },
  dcpitian: {
    audio: 2,
    trigger: {
      player: ["loseAfter", "damageEnd"],
      global: "loseAsyncAfter"
    },
    forced: true,
    locked: false,
    group: "dcpitian_draw",
    filter(event, player) {
      if (event.name == "damage") {
        return true;
      }
      return event.type == "discard" && event.getl(player).cards2.length > 0;
    },
    async content(event, trigger, player) {
      player.addMark("dcpitian_handcard", 1, false);
      player.addSkill("dcpitian_handcard");
      game.log(player, "\u7684\u624B\u724C\u4E0A\u9650", "#y+1");
    },
    subSkill: {
      draw: {
        audio: "dcpitian",
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return player.countCards("h") < player.getHandcardLimit();
        },
        prompt2(event, player) {
          return "\u6478" + get.cnNumber(Math.min(5, player.getHandcardLimit() - player.countCards("h"))) + "\u5F20\u724C\uFF0C\u91CD\u7F6E\u56E0\u3016\u8F9F\u7530\u3017\u589E\u52A0\u7684\u624B\u724C\u4E0A\u9650";
        },
        check(event, player) {
          return player.getHandcardLimit() - player.countCards("h") > Math.min(2, player.hp - 1);
        },
        async content(event, trigger, player) {
          const num = Math.min(5, player.getHandcardLimit() - player.countCards("h"));
          if (num > 0) {
            await player.draw(num);
          }
          player.removeMark("dcpitian_handcard", player.countMark("dcpitian_handcard"), false);
          game.log(player, "\u91CD\u7F6E\u4E86", "#g\u3010\u8F9F\u7530\u3011", "\u589E\u52A0\u7684\u624B\u724C\u4E0A\u9650");
        }
      },
      handcard: {
        markimage: "image/card/handcard.png",
        intro: {
          content(storage, player) {
            return "\u624B\u724C\u4E0A\u9650+" + storage;
          }
        },
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("dcpitian_handcard");
          }
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.tag(card, "discard")) {
            return 0.9;
          }
          if (get.tag(card, "damage")) {
            return 0.95;
          }
        }
      }
    }
  },
  //新服二赵
  dcqingren: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    filter(event, player) {
      return player.hasHistory("useSkill", (evt) => ["yizan_use", "yizan_use_backup"].includes(get.sourceSkillFor(evt)));
    },
    async content(event, trigger, player) {
      player.draw(player.getHistory("useSkill", (evt) => ["yizan_use", "yizan_use_backup"].includes(get.sourceSkillFor(evt))).length);
    },
    ai: {
      combo: "yizan_use"
    }
  },
  dclongyuan: {
    audio: "xinfu_longyuan",
    forced: true,
    juexingji: true,
    trigger: { global: "phaseEnd" },
    skillAnimation: true,
    animationColor: "orange",
    filter(event, player) {
      return player.countMark("yizan_use") >= 3;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.draw(2);
      player.recover();
      player.storage.yizan = true;
    },
    derivation: "yizan_rewrite",
    ai: { combo: "yizan_use" }
  },
  //黄皓
  dcqinqing: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    direct: true,
    filter(event, player) {
      var zhu = game.filterPlayer((current) => current.getSeatNum() == 1)[0];
      if (!zhu || !zhu.isIn()) {
        return false;
      }
      return game.hasPlayer((current) => {
        return current != player && current.inRange(zhu);
      });
    },
    seatRelated: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt2("dcqinqing"), function(card, player2, target2) {
        const zhu2 = game.filterPlayer((current) => current.getSeatNum() == 1)[0];
        return target2 != player2 && target2.inRange(zhu2) && target2.countDiscardableCards(player2, "he") > 0;
      }).set("ai", function(target2) {
        const zhu2 = game.filterPlayer((current) => current.getSeatNum() == 1)[0];
        const he = target2.countCards("he");
        if (get.attitude(_status.event.player, target2) > 0) {
          if (target2.countCards("h") > zhu2.countCards("h") + 1) {
            return 0.1;
          }
        } else {
          if (he > zhu2.countCards("h") + 1) {
            return 2;
          }
          if (he > 0) {
            return 1;
          }
        }
        return 0;
      }).forResult();
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      event.target = target;
      player.logSkill("dcqinqing", target);
      if (target.countCards("he")) {
        await player.discardPlayerCard(target, "he", true);
      }
      const zhu = game.filterPlayer((current) => current.getSeatNum() == 1)[0];
      if (zhu && zhu.isIn()) {
        if (target.countCards("h") > zhu.countCards("h")) {
          await player.draw();
        }
      }
    }
  },
  dccunwei: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    forced: true,
    filter(event, player) {
      return get.type2(event.card) == "trick" && (event.targets.length == 1 || player.countCards("he") > 0);
    },
    async content(event, trigger, player) {
      if (trigger.targets.length == 1) {
        player.draw();
      } else if (player.countCards("he") > 0) {
        player.chooseToDiscard("he", true, "\u5B58\u754F\uFF1A\u8BF7\u5F03\u7F6E\u4E00\u5F20\u724C");
      }
    },
    ai: { halfneg: true }
  },
  //刘辟
  dcjuying: {
    audio: 2,
    trigger: { player: "phaseUseEnd" },
    filter(event, player) {
      return ["sha", "jiu"].some((name) => {
        return player.getCardUsable(name, true) > player.getHistory("useCard", (evt) => {
          return evt.getParent("phaseUse") == event && evt.card.name == name && evt.addCount !== false;
        }).length;
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseButton([
        get.prompt("dcjuying"),
        [
          [
            ["sha", "\u4F60\u4E8E\u4E0B\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1"],
            ["hand", "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+2"],
            ["draw", "\u6478\u4E09\u5F20\u724C"]
          ],
          "textbutton"
        ]
      ]).set("ai", function(button) {
        const player2 = _status.event.player;
        const choice = button.link;
        if (choice == "draw") {
          return 10;
        }
        if (choice == "sha") {
          return 9;
        }
        const del = 3 - player2.hp;
        if (choice == "hand") {
          if (del <= 0 || player2.needsToDiscard()) {
            return 8;
          }
        }
        return 0;
      }).set("selectButton", [1, 3]).forResult();
      if (!result.bool) {
        return;
      }
      player.logSkill("dcjuying");
      const choices = result.links;
      if (choices.includes("sha")) {
        player.addMark("dcjuying_sha", 1, false);
        player.addSkill("dcjuying_sha");
      }
      if (choices.includes("hand")) {
        player.addMark("dcjuying_hand", 1, false);
        player.addTempSkill("dcjuying_hand");
      }
      if (choices.includes("draw")) {
        await player.draw(3);
      }
      const num = choices.length - Math.max(0, player.hp);
      if (num > 0) {
        await player.chooseToDiscard(true, "he");
      }
    },
    ai: {
      effect: {
        player_use(card, player, target) {
          if (typeof card == "object" && player.isPhaseUsing() && ["sha", "jiu"].some((name) => {
            return card.name == name && player.getCardUsable(name) == 1 && !player.getCardUsable(name == "sha" ? "jiu" : "sha");
          })) {
            return "zeroplayertarget";
          }
        },
        target_use(card, player, target) {
          if (card.name == "jiu" && player.getCardUsable("sha") == 2) {
            return [1, 1];
          }
        }
      }
    },
    subSkill: {
      sha: {
        trigger: { player: "phaseBegin" },
        filter(event, player) {
          return player.countMark("dcjuying_sha") > 0;
        },
        silent: true,
        firstDo: true,
        charlotte: true,
        onremove: true,
        async content(event, trigger, player) {
          player.addMark("dcjuying_effect", player.countMark("dcjuying_sha"), false);
          player.addTempSkill("dcjuying_effect");
          player.removeSkill("dcjuying_sha");
        },
        intro: { content: "\u4E0B\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+#" }
      },
      effect: {
        onremove: true,
        charlotte: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("dcjuying_effect");
            }
          }
        },
        intro: { content: "\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+#" }
      },
      hand: {
        onremove: true,
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            return num + 2 * player.countMark("dcjuying_hand");
          }
        }
      }
    }
  },
  //新服加强魏贾诩
  dcjianshu: {
    audio: "jianshu",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h", { color: "black" }) > 0;
    },
    filterTarget(card, player, target) {
      if (target == player) {
        return false;
      }
      if (ui.selected.targets.length) {
        return ui.selected.targets[0] != target && !ui.selected.targets[0].hasSkillTag("noCompareSource") && target.countCards("h") && !target.hasSkillTag("noCompareTarget");
      }
      return true;
    },
    targetprompt: ["\u53D1\u8D77\u8005", "\u62FC\u70B9\u76EE\u6807"],
    filterCard: { color: "black" },
    discard: false,
    lose: false,
    delay: false,
    check(card) {
      if (_status.event.player.hp == 1) {
        return 8 - get.value(card);
      }
      return 6 - get.value(card);
    },
    selectTarget: 2,
    multitarget: true,
    async content(event, trigger, player) {
      const { cards: cards2, targets } = event;
      await player.give(cards2, targets[0], "give");
      if (!targets[0].canCompare(targets[1])) {
        return;
      }
      const result = await targets[0].chooseToCompare(targets[1]).forResult();
      player.addTempSkill("dcjianshu_check", "phaseUseAfter");
      if (result.bool) {
        const cards1 = targets[0].getCards("he", function(card) {
          return lib.filter.cardDiscardable(card, targets[0], "dcjianshu");
        });
        if (cards1.length > 0) {
          await targets[0].discard(cards1.randomGet());
        }
        await targets[1].loseHp();
      } else if (result.tie) {
        await targets[0].loseHp();
        await targets[1].loseHp();
      } else {
        const cards22 = targets[1].getCards("he", function(card) {
          return lib.filter.cardDiscardable(card, targets[1], "dcjianshu");
        });
        if (cards22.length > 0) {
          await targets[1].discard(cards22.randomGet());
        }
        await targets[0].loseHp();
      }
    },
    subSkill: {
      check: {
        trigger: { global: "dieAfter" },
        charlotte: true,
        forced: true,
        popup: false,
        filter(event, player) {
          return event.getParent(3).name == "dcjianshu";
        },
        async content(event, trigger, player) {
          delete player.getStat("skill").dcjianshu;
        }
      }
    },
    ai: {
      expose: 0.4,
      order: 4,
      result: {
        target(player, target) {
          if (ui.selected.targets.length) {
            return -1;
          }
          return -0.5;
        }
      }
    }
  },
  dcyongdi: {
    audio: "yongdi",
    audioname: ["xinping"],
    limited: true,
    enable: "phaseUse",
    filterTarget(card, player, target) {
      return target.hasSex("male");
    },
    animationColor: "thunder",
    skillAnimation: "legend",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const target = event.target;
      if (target.isMinMaxHp() || target.isMinHp()) {
        await target.gainMaxHp();
        await target.recover();
      }
      if (target.isMinHandcard()) {
        await target.draw(Math.min(5, target.maxHp));
      }
      await game.delayx();
    },
    ai: {
      expose: 0.3,
      order: 1,
      result: {
        target(player, target) {
          var val = 0;
          var bool1 = !game.hasPlayer((current) => current.maxHp < target.maxHp), bool2 = target.isMinHp(), bool3 = target.isMinHandcard();
          if (bool1) {
            val += 6.5;
          }
          if (bool2) {
            if (bool1) {
              target.maxHp++;
            }
            val += Math.max(0, get.recoverEffect(target, player, player));
            if (bool1) {
              target.maxHp--;
            }
          }
          if (bool3) {
            var num = Math.max(0, Math.min(5, target.maxHp + (bool1 ? 1 : 0)));
            val += 5 * num;
          }
          return val;
        }
      }
    }
  },
  //雷普
  dcsilve: {
    audio: 2,
    trigger: {
      player: "enterGame",
      global: "phaseBefore"
    },
    onremove: ["dcsilve", "dcsilve_self"],
    filter(event, player) {
      return game.hasPlayer((current) => current != player && !player.getStorage("dcsilve").includes(current)) && (event.name != "phase" || game.phaseNumber == 0);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget("\u79C1\u63A0\uFF1A\u8BF7\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272", "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF08\u6682\u65F6\u4EC5\u4F60\u53EF\u89C1\uFF09\uFF0C\u79F0\u4E3A\u201C\u79C1\u63A0\u201D\u89D2\u8272\uFF0C\u4E14\u4F60\u83B7\u5F97\u540E\u7EED\u6548\u679C", true, (card, player2, target) => {
        return target != player2 && !player2.getStorage("dcsilve").includes(target);
      }).set("ai", (target) => {
        const att = get.attitude(get.player(), target);
        if (att > 0) {
          return att + 1;
        }
        if (att == 0) {
          return Math.random();
        }
        return att;
      }).set("animate", false).forResult();
    },
    logLine: false,
    async content(event, trigger, player) {
      var _a, _b, _c;
      const [target] = event.targets;
      player.markAuto(event.name, [target]);
      player.addSkill(event.name + "_rob");
      player.addSkill(event.name + "_revenge");
      target.addSkill(event.name + "_target");
      (_c = (_a = target.storage)[_b = event.name + "_target"]) != null ? _c : _a[_b] = [];
      target.storage[event.name + "_target"].push(player);
    },
    subSkill: {
      rob: {
        audio: "dcsilve",
        trigger: { global: "damageSource" },
        filter(event, player) {
          if (!player.getStorage("dcsilve").includes(event.source)) {
            return false;
          }
          if (!event.player.isIn() || event.player == player || event.source == event.player) {
            return false;
          }
          if (player.getStorage("dcsilve_robbed").includes(event.player)) {
            return false;
          }
          return event.player.countCards("he") > 0;
        },
        charlotte: true,
        prompt2(event, player) {
          return "\u83B7\u5F97" + get.translation(event.player) + "\u4E00\u5F20\u724C";
        },
        logTarget: "player",
        async content(event, trigger, player) {
          const [target] = event.targets;
          player.addTempSkill("dcsilve_robbed");
          player.markAuto("dcsilve_self", [target]);
          if (target.countGainableCards(player, "he") > 0) {
            player.markAuto("dcsilve_robbed", [target]);
            await player.gainPlayerCard(target, "he", true);
          }
          if (trigger.source && trigger.source != player) {
            trigger.source.markSkill("dcsilve_target");
          }
        }
      },
      revenge: {
        audio: "dcsilve",
        trigger: { global: "damageEnd" },
        filter(event, player) {
          var _a;
          if (!player.getStorage("dcsilve").includes(event.player)) {
            return false;
          }
          if (!event.player.isIn() || !((_a = event.source) == null ? void 0 : _a.isIn()) || event.source == player) {
            return false;
          }
          return true;
        },
        charlotte: true,
        direct: true,
        clearTime: true,
        async content(event, trigger, player) {
          if (trigger.player && trigger.player != player) {
            trigger.player.markSkill("dcsilve_target");
          }
          player.markAuto("dcsilve_self", [trigger.player]);
          const result = await player.chooseToUse("\u79C1\u63A0\uFF1A\u5BF9" + get.translation(trigger.source) + "\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u6216\u5F03\u7F6E\u4E00\u5F20\u624B\u724C", function(card, player2, event2) {
            if (get.name(card) != "sha") {
              return false;
            }
            return lib.filter.filterCard.apply(this, arguments);
          }).set("targetRequired", true).set("complexTarget", true).set("complexSelect", true).set("filterTarget", function(card, player2, target) {
            if (target != _status.event.source && !ui.selected.targets.includes(_status.event.source)) {
              return false;
            }
            return lib.filter.targetEnabled.apply(this, arguments);
          }).set("source", trigger.source).set("logSkill", event.name).forResult();
          if (!(result == null ? void 0 : result.bool)) {
            if (player.countCards("h") > 0) {
              await player.chooseToDiscard("h", true).set("logSkill", event.name);
            }
          }
        }
      },
      self: {
        marktext: "\u79C1",
        intro: {
          name: "\u79C1\u63A0",
          content(storage, player) {
            if (!(storage == null ? void 0 : storage.length)) {
              return "\u6CA1\u6709\u6253\u52AB\u5BF9\u8C61";
            }
            if (storage[0] == player) {
              return "\u5DF2\u7ED1\u5B9A" + get.translation(player) + "\u81EA\u5DF1";
            }
            return "\u6253\u52AB\u5BF9\u8C61\uFF1A" + get.translation(storage);
          }
        }
      },
      target: {
        marktext: "\u63A0",
        intro: {
          name: "\u79C1\u63A0",
          content(storage, player) {
            return "\u88AB" + get.translation(storage) + "\u76EF\u4E0A\u4E86\uFF01";
          }
        }
      },
      robbed: { onremove: true, charlotte: true }
    }
  },
  dcshuaijie: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      var targets = player.getStorage("dcsilve").filter((i) => i.isIn());
      if (!targets.length) {
        return true;
      }
      return targets.filter((target) => {
        return player.hp > target.hp && player.countCards("e") > target.countCards("e");
      }).length == targets.length;
    },
    async content(event, trigger, player) {
      await player.awakenSkill(event.name);
      await player.loseMaxHp();
      const choices = [];
      const choiceList = ["\u83B7\u5F97\u201C\u79C1\u63A0\u201D\u89D2\u8272\u81F3\u591A\u4E09\u5F20\u724C", "\u4ECE\u724C\u5806\u968F\u673A\u83B7\u5F97\u4E09\u5F20\u7C7B\u578B\u5404\u4E0D\u76F8\u540C\u7684\u724C"];
      const targets = player.getStorage("dcsilve").filter((i) => i.isIn());
      event.targets = targets;
      if (targets.length) {
        choices.push("\u9009\u9879\u4E00");
      } else {
        choiceList[0] = '<span style="opacity:0.5; ">' + choiceList[0] + "</span>";
      }
      choices.push("\u9009\u9879\u4E8C");
      const result = await player.chooseControl(choices).set("prompt", "\u8870\u52AB\uFF1A\u9009\u62E9\u4E00\u9879").set("choiceList", choiceList).set("ai", () => _status.event.choice).set(
        "choice",
        (function() {
          let eff = 0;
          for (const target of targets) {
            eff += get.effect(target, { name: "shunshou_copy2" }, player, player) * 2;
          }
          eff -= get.effect(player, { name: "dongzhuxianji" }, player, player);
          return eff > 0 && choices.includes("\u9009\u9879\u4E00") ? "\u9009\u9879\u4E00" : "\u9009\u9879\u4E8C";
        })()
      ).forResult();
      if (result.control == "\u9009\u9879\u4E00") {
        if (targets.length) {
          for (const target of targets) {
            if (target.countGainableCards(player, "he") > 0) {
              player.line(target);
              await player.gainPlayerCard(target, "he", true, [1, 3]);
            }
          }
        }
      } else {
        const cards2 = [];
        for (let i = 0; i < 3; i++) {
          const card = get.cardPile2((cardx) => {
            return cards2.filter((cardxx) => get.type2(cardxx) == get.type2(cardx)).length == 0;
          }, "random");
          if (card) {
            cards2.push(card);
          }
        }
        if (cards2.length) {
          await player.gain(cards2, "gain2");
        }
      }
      const currentTargets = player.getStorage("dcsilve").filter((i) => i.isIn());
      for (const target of currentTargets) {
        target.unmarkAuto("dcsilve_target", [player]);
      }
      delete player.storage.dcsilve;
      delete player.storage.dcsilve_self;
      player.markAuto("dcsilve", [player]);
      player.markAuto("dcsilve_self", [player]);
    },
    ai: {
      combo: "dcsilve",
      order: 8,
      result: {
        player(player) {
          var targets = player.getStorage("dcsilve").filter((i) => i.isIn());
          if (!targets.length) {
            return 1;
          }
          var att = 0;
          targets.forEach((i) => att += get.attitude(player, i));
          if (att < 0) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  //庞会
  dcyiyong: {
    audio: 2,
    trigger: {
      source: "damageBegin1"
    },
    //usable:2,
    filter(event, player) {
      return player.countDiscardableCards(player, "he") > 0 && player != event.player;
    },
    check(event, player) {
      return get.attitude(player, event.player) < 0 && player.countCards("he", (card) => lib.filter.cardDiscardable(card, player, "dcyiyong") && get.value(card, player) < 7) > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      var _a, _b;
      const list = [player];
      if (trigger.player.countDiscardableCards(trigger.player, "he") > 0) {
        list.push(trigger.player);
      }
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      const result = await player.chooseCardOL(list, "he", true, [1, Infinity], "\u5F02\u52C7\uFF1A\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C", (card, player2, target) => {
        return lib.filter.cardDiscardable(card, player2, "dcyiyong");
      }).set("allowChooseAll", true).set("ai", (card) => {
        const evt = _status.event.getParent(2);
        const evtx = _status.event.getParent();
        const source = evt.player, player2 = _status.event.player, target = evtx.list[1];
        if (!target) {
          return get.unuseful(card);
        }
        if (player2 == source) {
          let total = 0, need = 0;
          target.countCards("he", (card2) => {
            if (lib.filter.cardDiscardable(card2, target, "dcyiyong") && get.value(card2) < 5) {
              need += get.number(card2);
            }
          });
          for (const i of ui.selected.cards) {
            total += get.number(i);
          }
          if (total >= need + 5) {
            return 0;
          }
          let val = 6;
          if (target.hp <= 2 && !target.hasSkillTag("filterDamage", null, {
            player: player2,
            card: evt.getTrigger().card
          })) {
            val += 2 + get.number(card) / 5;
          }
          if (target.countCards("he", (card2) => get.value(card2) < 5) >= 3) {
            val -= 3 + get.number(card) / 5;
          }
          return val - get.value(card);
        }
        if (ui.selected.cards.length > 1 && ui.selected.cards.length + 2 >= source.countCards("he")) {
          return 0;
        }
        if (player2.hp <= 2 && !target.hasSkillTag("filterDamage", null, {
          player: player2,
          card: evt.getTrigger().card
        })) {
          return 10 - get.value(card);
        }
        return 5 - get.value(card);
      }).forResult();
      const lose_list = [];
      for (let i = 0; i < result.length; i++) {
        const current = list[i], cards2 = result[i].cards;
        lose_list.push([current, cards2]);
      }
      await game.loseAsync({ lose_list }).setContent("discardMultiple");
      const getn = function(cards2) {
        return cards2.map((i) => get.number(i, false)).reduce((p, c) => p + c, 0);
      };
      const cards0 = ((_a = result[0]) == null ? void 0 : _a.cards) || [];
      const cards1 = ((_b = result[1]) == null ? void 0 : _b.cards) || [];
      const num0 = getn(cards0), num1 = getn(cards1);
      if (num0 <= num1) {
        await player.draw(cards1.length + 1);
      }
      if (num0 >= num1) {
        trigger.num++;
      }
    }
  },
  dcsuchou: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    forced: true,
    async content(event, trigger, player) {
      const { index } = await player.chooseControl().set("prompt", "\u5919\u4EC7\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("choiceList", ["\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u672C\u9636\u6BB5\u4F7F\u7528\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94", "\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u672C\u9636\u6BB5\u4F7F\u7528\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94", "\u5931\u53BB\u3016\u5919\u4EC7\u3017"]).set("ai", () => {
        const player2 = get.event().player;
        if (player2.isHealthy()) {
          return player2.maxHp <= 2 ? 2 : 0;
        }
        return 1;
      }).forResult();
      switch (index) {
        case 0:
          await player.loseHp();
          player.addTempSkill("dcsuchou_effect", "phaseUseAfter");
          break;
        case 1:
          await player.loseMaxHp();
          player.addTempSkill("dcsuchou_effect", "phaseUseAfter");
          break;
        case 2:
          await player.removeSkills("dcsuchou");
          break;
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        mark: true,
        marktext: "\u4EC7",
        intro: { content: "\u4F7F\u7528\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94" },
        audio: "dcsuchou",
        trigger: { player: "useCard" },
        filter(event, player) {
          return event.card.name == "sha" || get.type(event.card) == "trick";
        },
        forced: true,
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
          game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        },
        ai: { directHit_ai: true }
      }
    }
  },
  //乐就
  dccuijin: {
    audio: 2,
    trigger: { global: "useCard" },
    filter(event, player) {
      return (event.card.name == "sha" || event.card.name == "juedou") && (event.player == player || player.inRange(event.player)) && player.countCards("he") > 0;
    },
    checkx(event, player) {
      get.damageEffect(event.player, player, player);
      let damageBonus = 0, mayDamage = 0, odds = 2;
      if (event.card.name === "sha") {
        const nature = get.nature(event.card);
        for (let tar of event.targets) {
          if (event.player.hasSkillTag("jueqing", false, tar) || tar.hasSkillTag("filterDamage", null, {
            player: event.player,
            card: event.card
          })) {
            continue;
          }
          const hitOdds = 1 - tar.mayHaveShan(player, "use", true, "odds");
          if (hitOdds >= 1 || event.player.hasSkillTag(
            "directHit_ai",
            true,
            {
              target: tar,
              card: event.card
            },
            true
          )) {
            damageBonus += get.damageEffect(tar, event.player, player, nature);
          } else {
            odds = Math.min(odds, hitOdds);
            mayDamage += hitOdds * get.damageEffect(tar, event.player, player, nature);
          }
        }
      } else if (event.card.name === "juedou") {
        event.targets.sortBySeat(_status.currentPhase);
        let userSha = event.player.mayHaveSha(player, "respond", null, "count");
        for (let tar of event.targets) {
          if (event.player.hasSkillTag("jueqing", false, tar) || tar.hasSkillTag("filterDamage", null, {
            player: event.player,
            card: event.card
          })) {
            continue;
          }
          if (event.player.hasSkillTag(
            "directHit_ai",
            true,
            {
              target: tar,
              card: event.card
            },
            true
          ) || (userSha -= tar.mayHaveSha(player, "respond", null, "count")) >= 0) {
            damageBonus += get.damageEffect(tar, event.player, player);
          } else {
            damageBonus += get.damageEffect(event.player, tar, player);
          }
        }
      }
      if (damageBonus) {
        return damageBonus;
      }
      if (!mayDamage || odds > 1) {
        return get.damageEffect(event.player, player, player) + 2 * get.effect(player, "draw", player, player);
      }
      return mayDamage + (1 - odds) * (get.damageEffect(event.player, player, player) + 2 * get.effect(player, "draw", player, player));
    },
    async cost(event, trigger, player) {
      const skillName = event.name.slice(0, -5);
      event.result = await player.chooseToDiscard("he", get.prompt(skillName, trigger.player), "\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u4EE4" + get.translation(trigger.player) + "\u4F7F\u7528\u7684" + get.translation(trigger.card) + "\u4F24\u5BB3+1\uFF0C\u4F46\u82E5\u5176\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002").set("ai", function(card) {
        const goon = get.event().goon;
        if (goon) {
          return goon - get.value(card);
        }
        return 0;
      }).set(
        "goon",
        (() => {
          const num = lib.skill.dccuijin.checkx(trigger, player) * player.countCards("he") / 10;
          return num;
        })()
      ).set("chooseonly", true).set("logSkill", [skillName, trigger.player]).forResult();
      event.result.skill_popup = false;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.discard(event.cards);
      if (typeof trigger.baseDamage !== "number") {
        trigger.baseDamage = 1;
      }
      trigger.baseDamage++;
      player.addSkill("dccuijin_damage");
      player.markAuto("dccuijin_damage", [trigger.card]);
      if (!player.storage.dccuijin_map) {
        player.storage.dccuijin_map = { cards: [], targets: [] };
      }
      player.storage.dccuijin_map.cards.push(trigger.card);
      player.storage.dccuijin_map.targets.push(trigger.targets.slice());
    },
    subSkill: {
      damage: {
        trigger: {
          global: ["damage", "damageCancelled", "damageZero", "shaMiss", "useCardToExcluded", "useCardToEnd", "eventNeutralized", "useCardAfter", "shaCancelled"]
        },
        forced: true,
        silent: true,
        firstDo: true,
        charlotte: true,
        onremove: true,
        filter(event, player, name) {
          if (!event.card) {
            return false;
          }
          var cards2 = player.getStorage("dccuijin_damage");
          if (!cards2.includes(event.card)) {
            return false;
          }
          return true;
        },
        async content(event, trigger, player) {
          const card = trigger.card;
          const idx = player.storage.dccuijin_map.cards.indexOf(card);
          if (event.triggername == "useCardAfter") {
            let cards2 = player.getStorage("dccuijin_damage");
            cards2 = cards2.remove(card);
            if (!cards2.length) {
              player.removeSkill("dccuijin_damage");
              delete player.storage.dccuijin_map;
            } else if (idx !== -1) {
              player.storage.dccuijin_map.cards.splice(idx, 1);
              player.storage.dccuijin_map.targets.splice(idx, 1);
            }
            return;
          }
          if (idx !== -1) {
            let target, source;
            if (trigger.name.indexOf("damage") == 0) {
              target = trigger.player;
              source = trigger.source;
            } else {
              target = trigger.target;
              source = trigger.player;
            }
            if (player.storage.dccuijin_map.targets[idx].includes(target) && !target.hasHistory("damage", (evt) => {
              return evt.card == card;
            })) {
              player.logSkill("dccuijin_damage", source);
              player.storage.dccuijin_map.targets[idx].remove(target);
              await player.draw(2);
              if (source && source.isIn()) {
                player.line(source, "green");
                await source.damage();
              }
            }
          }
          await game.delayx();
        }
      }
    }
  },
  //陈矫
  dcxieshou: {
    audio: 2,
    trigger: {
      global: "damageEnd"
    },
    usable: 1,
    filter(event, player) {
      return get.distance(player, event.player) <= 2 && event.player.isIn();
    },
    check(event, player) {
      return get.attitude(player, event.player) > 4;
    },
    locked: false,
    logTarget: "player",
    onremove: true,
    change(player, num) {
      player.addSkill("dcxieshoux");
      if (typeof player.storage.dcxieshoux !== "number") {
        player.storage.dcxieshoux = 0;
      }
      if (!num) {
        return;
      }
      player.storage.dcxieshoux += num;
      if (player.storage.dcxieshoux != 0) {
        player.markSkill("dcxieshoux");
      } else {
        player.unmarkSkill("dcxieshoux");
      }
      game.log(player, "\u7684\u624B\u724C\u4E0A\u9650", (num > 0 ? "+" : "") + num);
    },
    async content(event, trigger, player) {
      let result;
      let target = trigger.player;
      event.target = target;
      lib.skill.dcxieshou.change(player, -1);
      const choiceList = ["\u56DE\u590D1\u70B9\u4F53\u529B", "\u590D\u539F\uFF0C\u6478\u4E24\u5F20\u724C"];
      const list = [];
      if (target.getDamagedHp() == 0) {
        choiceList[0] = '<span style="opacity:0.5; ">' + choiceList[0] + "</span>";
      } else {
        list.push("\u9009\u9879\u4E00");
      }
      list.push("\u9009\u9879\u4E8C");
      result = await target.chooseControl(list).set("choiceList", choiceList).set("prompt", get.translation(player) + "\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u534F\u5B88\u3011\uFF0C\u8BF7\u9009\u62E9\u4E00\u9879").forResult();
      if (result.control == "\u9009\u9879\u4E00") {
        target.recover();
      } else {
        target.link(false);
        await target.draw(2);
      }
    },
    ai: {
      expose: 0.3
    }
  },
  dcxieshoux: {
    markimage: "image/card/handcard.png",
    intro: {
      content(storage, player) {
        var num = player.storage.dcxieshoux;
        return "\u624B\u724C\u4E0A\u9650" + (num >= 0 ? "+" : "") + num;
      }
    },
    charlotte: true,
    mod: {
      maxHandcard(player, num) {
        return num + (player.storage.dcxieshoux || 0);
      }
    }
  },
  dcqingyan: {
    audio: 2,
    trigger: {
      target: "useCardToTargeted"
    },
    filter(event, player) {
      return event.player != player && get.color(event.card) == "black";
    },
    usable: 2,
    async cost(event, trigger, player) {
      if (player.countCards("h") < player.hp) {
        event.result = await player.chooseBool(get.prompt(event.skill), "\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF08\u6478" + get.cnNumber(player.maxHp - player.countCards("h")) + "\u5F20\u724C\uFF09").set("ai", () => 1).forResult();
      } else {
        event.result = await player.chooseToDiscard(get.prompt(event.skill), "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u4EE4\u4F60\u7684\u624B\u724C\u4E0A\u9650+1", "chooseonly").set("ai", (card) => 6 - get.value(card)).forResult();
      }
    },
    async content(event, trigger, player) {
      if (event.cards && event.cards.length) {
        await player.discard(event.cards);
        lib.skill.dcxieshou.change(player, 1);
      } else {
        player.drawTo(player.maxHp);
      }
    }
  },
  dcqizi: {
    mod: {
      cardSavable(card, player, target) {
        if (get.distance(player, target) > 2 && card.name == "tao" && target == _status.event.dying) {
          return false;
        }
      }
    },
    ai: {
      neg: true
    }
  },
  //公孙度
  dczhenze: {
    audio: 2,
    trigger: { player: "phaseDiscardBegin" },
    direct: true,
    async content(event, trigger, player) {
      const getCond = (player2) => Math.sign(player2.countCards("h") - Math.max(0, player2.hp));
      const me = getCond(player);
      const recovers = game.filterPlayer((current) => getCond(current) == me);
      const loses = game.filterPlayer().removeArray(recovers);
      const list = [];
      if (loses.length) {
        list.push("\u9009\u9879\u4E00");
      }
      if (recovers.length) {
        list.push("\u9009\u9879\u4E8C");
      }
      list.push("cancel2");
      const sign = [
        ["\u2265", "\uFF1C"],
        ["\u2260", "\uFF1D"],
        ["\u2264", "\uFF1E"]
      ];
      const choiceList = ["\u4EE4\u6240\u6709\u624B\u724C\u6570" + sign[me + 1][0] + "\u4F53\u529B\u503C\u7684\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B" + (loses.length ? "\uFF08" + get.translation(loses) + "\uFF09" : ""), "\u4EE4\u6240\u6709\u624B\u724C\u6570" + sign[me + 1][1] + "\u4F53\u529B\u503C\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B" + (recovers.length ? "\uFF08" + get.translation(recovers) + "\uFF09" : "")];
      if (!loses.length) {
        choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "</span>";
      }
      if (!recovers.length) {
        choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
      }
      const result = await player.chooseControl(list).set("choiceList", choiceList).set("prompt", get.prompt("dczhenze")).set("ai", () => _status.event.choice).set(
        "choice",
        (() => {
          let eff1 = loses.reduce((prev, i) => prev + get.effect(i, { name: "losehp" }, player, player), 0), eff2 = recovers.reduce((prev, i) => prev + get.recoverEffect(i, player, player), 0), max = Math.max(0, eff1, eff2);
          if (max === 0) {
            return "cancel2";
          }
          if (eff1 > eff2) {
            return "\u9009\u9879\u4E00";
          }
          return "\u9009\u9879\u4E8C";
        })()
      ).forResult();
      if (result.control == "cancel2") {
        return;
      }
      const lose = result.control == "\u9009\u9879\u4E00";
      const targets = lose ? loses : recovers;
      player.logSkill("dczhenze", targets);
      for (const i of targets) {
        await i[lose ? "loseHp" : "recover"]();
      }
    }
  },
  dcanliao: {
    audio: 2,
    enable: "phaseUse",
    usable(skill, player) {
      return game.countPlayer((current) => current.group == "qun");
    },
    filter(event, player) {
      return game.hasPlayer((target) => lib.skill.dcanliao.filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      return target.countCards("he");
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result = await player.choosePlayerCard(target, "he", true).set("filterButton", (button) => {
        const card = button.link;
        const owner = get.owner(card);
        return !owner || owner.canRecast(card, _status.event.player);
      }).set("ai", (card) => {
        if (get.attitude(_status.event.player, _status.event.getParent().target) >= 0) {
          return -get.buttonValue(card);
        }
        return get.buttonValue(card);
      }).forResult();
      if (result.bool) {
        target.recast(result.links);
      }
    },
    ai: {
      expose: 0.1,
      result: {
        target(player, target) {
          if (target.hasCard((card) => get.value(card) >= 6, "e") && get.attitude(player, target) < 0) {
            return -1;
          }
          return 1;
        }
      }
    }
  },
  //王烈
  dcchongwang: {
    audio: 2,
    trigger: { global: "useCard" },
    filter(event, player) {
      if (player == event.player) {
        return false;
      }
      const type = get.type(event.card);
      if (!["basic", "trick"].includes(type)) {
        return false;
      }
      const history = game.getAllGlobalHistory("useCard");
      const index = history.indexOf(event);
      if (index > 0) {
        return history[index - 1].player == player;
      }
      return false;
    },
    async cost(event, trigger, player) {
      const source = trigger.player;
      const list = [["exclude", `\u4EE4${get.translation(trigger.card)}\u65E0\u6548`]];
      const cards2 = trigger.cards.filterInD();
      if (source.isIn() && cards2.length > 0) {
        list.push(["gain", `\u4EE4${get.translation(source)}\u6536\u56DE${get.translation(cards2)}`]);
      }
      const result = await player.chooseButton([get.prompt(event.skill, source), [list, "textbutton"], "noforcebutton"]).set("ai", (button) => {
        const player2 = get.player();
        const choice = button.link;
        const evt = _status.event.getTrigger();
        if (choice == "exclude") {
          let effect = 0;
          if (!evt.targets.length && get.info(evt.card, false).notarget) {
            effect -= get.effect(evt.player, evt.card, evt.player, player2);
          }
          for (const i of evt.targets) {
            effect -= get.effect(i, evt.card, evt.player, player2);
          }
          return effect;
        } else {
          const cards3 = evt.cards.filterInD();
          return get.value(cards3, evt.player) * get.attitude(player2, evt.player);
        }
      }).forResult();
      event.result = {
        bool: result.bool,
        cost_data: result.links
      };
    },
    logTarget: "player",
    async content(event, trigger, player) {
      if (!event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      if (event.cost_data[0] == "gain") {
        player.addTempSkill("dcchongwang_gain");
        trigger._dcchongwang = true;
      } else {
        trigger.targets.length = 0;
        trigger.all_excluded = true;
        game.log(trigger.card, "\u88AB\u65E0\u6548\u4E86");
      }
    },
    ai: {
      threaten: 3.5,
      directHit_ai: true
    },
    subSkill: {
      gain: {
        trigger: { global: "useCardAfter" },
        charlotte: true,
        forced: true,
        popup: false,
        filter(event, player) {
          return event._dcchongwang;
        },
        async content(event, trigger, player) {
          trigger.player.gain(trigger.cards.filterInD(), "gain2");
        }
      }
    }
  },
  dchuagui: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      const min = Math.max.apply(
        Math,
        game.filterPlayer().map((current) => 1 + current.getFriends().length)
      );
      const max = Math.min(
        min,
        game.countPlayer((current) => current != player && current.countCards("he") > 0)
      );
      event.result = await player.chooseTarget(get.prompt(event.skill), `\u4EE4\u81F3\u591A${get.cnNumber(max)}\u540D\u89D2\u8272\u8FDB\u884C\u56DA\u5F92\u56F0\u5883\u9009\u62E9`, [1, max], (card, player2, target) => {
        return target != player2 && target.countCards("he") > 0;
      }).set("animate", false).set("ai", (target) => {
        return -get.attitude(get.player(), target);
      }).forResult();
    },
    logLine: false,
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat();
      const shown = [], given = [];
      const map = await game.chooseAnyOL(targets, get.info(event.name).chooseButton, [player]).forResult();
      for (const target of targets) {
        target.addExpose(0.05);
        const { links } = map.get(target);
        let choice;
        if (links[0] == 0) {
          choice = "\u4EC5\u5C55\u793A\u724C";
          shown.push([links[1], target, choice]);
        } else {
          choice = "\u4EA4\u7ED9\u724C";
          given.push([links[1], target, choice]);
        }
        target.popup(choice);
        game.log(target, "\u9009\u62E9\u4E86", "#y" + choice);
      }
      if (shown.length) {
        await player.showCards(
          shown.flatMap((item) => item[0]),
          get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u5316\u5F52\u3011"
        ).set("customButton", (button) => {
          const target = get.owner(button.link);
          if (target) {
            game.createButtonCardsetion(target.getName(true), button);
          }
        }).set("delay_time", 4).set("multipleShow", true);
      }
      event.videoId = lib.status.videoId++;
      game.broadcastAll(
        (name, id, results) => {
          const dialog = ui.create.dialog(name + "\u53D1\u52A8\u4E86\u3010\u5316\u5F52\u3011", "hidden", "forcebutton");
          dialog.videoId = id;
          dialog.classList.add("scroll1");
          dialog.classList.add("scroll2");
          dialog.classList.add("fullwidth");
          dialog.classList.add("fullheight");
          dialog.buttonss = [];
          const list2 = ["\u4EC5\u5C55\u793A\u724C\u7684\u73A9\u5BB6", "\u4EA4\u51FA\u724C\u7684\u73A9\u5BB6"];
          for (let i = 0; i < list2.length; i++) {
            dialog.add('<div class="text center">' + list2[i] + "</div>");
            const buttons = ui.create.div(".buttons", dialog.content);
            dialog.buttonss.push(buttons);
            buttons.classList.add("popup");
            buttons.classList.add("guanxing");
          }
          dialog.open();
          const getx = function() {
            const item = results.shift();
            const card = item[0], index = item[2] == "\u4EC5\u5C55\u793A\u724C" ? 0 : 1;
            const button = ui.create.button(card, "card", dialog.buttonss[index]);
            game.createButtonCardsetion(item[1].getName(true), button);
            if (results.length > 0) {
              setTimeout(getx, 500);
            }
          };
          setTimeout(getx, 500);
        },
        get.translation(player),
        event.videoId,
        shown.concat(given)
      );
      await game.delay(0, 2e3 + (shown.length + given.length) * 500);
      game.broadcastAll("closeDialog", event.videoId);
      const list = given.length > 0 ? given : shown;
      const cards2 = list.flatMap((item) => item[0]);
      player.line(list.map((item) => item[1]));
      await player.gain(cards2, "give");
    },
    chooseButton(player, source, eventId) {
      const str = get.translation(source);
      return player.chooseButton(
        2,
        [
          `###${str}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u5316\u5F52\u3011\uFF0C\u9009\u62E9\u5C55\u793A\u6216\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C###<div class="text center">\u82E5\u6240\u6709\u4EBA\u90FD\u9009\u62E9\u4E86\u4EC5\u5C55\u793A\uFF0C\u5219${str}\u83B7\u5F97\u8FD9\u5F20\u724C</div>`,
          player.getCards("he"),
          [
            ["\u4EC5\u5C55\u793A\u4E00\u5F20\u724C", `\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9${str}`].map((item, i) => {
              return [i, item];
            }),
            "textbutton"
          ]
        ],
        true
      ).set("filterButton", (button) => {
        const { link } = button;
        if (!ui.selected.buttons.length) {
          return typeof link == "number";
        }
        return get.itemtype(link) == "card";
      }).set("source", source).set("id", eventId).set("_global_waiting", true).set("ai", (button) => {
        const { player: player2, source: source2 } = get.event();
        const { link } = button;
        const att = get.attitude(player2, source2), hs = player2.getCards("he");
        hs.sort((b, a) => get.value(b, player2) - get.value(a, player2));
        if (!ui.selected.buttons.length) {
          if (att < -2 && Math.random() > (get.value(hs[0], player2) - 3) / 5 && link == 1) {
            return 2;
          }
          if (link == 0) {
            return 1;
          }
        } else {
          const choice = ui.selected.buttons[0].link;
          if (choice == 0) {
            return 6 - get.value(link);
          }
          return 6 + (att > 0 ? 1.5 : 0) - get.value(link);
        }
      });
    }
  },
  //陈珪
  dcyingtu: {
    audio: 2,
    trigger: {
      global: ["gainAfter", "loseAsyncAfter"]
    },
    usable: 1,
    getIndex(event, player) {
      var targets = [];
      if (lib.skill.dcyingtu.filterx(event, player, player.getNext())) {
        targets.add(player.getNext());
      }
      if (lib.skill.dcyingtu.filterx(event, player, player.getPrevious())) {
        targets.add(player.getPrevious());
      }
      return targets.sortBySeat(_status.currentPhase);
    },
    filterx(event, player, target) {
      var evt = event.getParent("phaseDraw");
      if (evt && target == evt.player) {
        return false;
      }
      return event.getg(target).length > 0 && target.hasCard(function(card) {
        return lib.filter.canBeGained(card, target, player);
      }, "he");
    },
    logTarget(event, player, triggername, target) {
      return target;
    },
    check(event, player, triggername, source) {
      var target = source == player.getNext() ? player.getPrevious() : player.getNext();
      return Math.min(0, get.attitude(player, target)) >= get.attitude(player, source);
    },
    prompt2: "\u83B7\u5F97\u8BE5\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u8BE5\u89D2\u8272\u7684\u5BF9\u4F4D\u89D2\u8272\u3002\u82E5\u4F60\u7ED9\u51FA\u7684\u662F\u88C5\u5907\u724C\uFF0C\u5219\u5176\u4F7F\u7528\u5176\u5F97\u5230\u7684\u724C\u3002",
    async content(event, trigger, player) {
      let result;
      const target0 = event.targets[0];
      event.target = target0;
      const side = target0 == player.getPrevious() ? "getNext" : "getPrevious";
      event.side = side;
      await player.gainPlayerCard(target0, true, "he");
      const he = player.getCards("he");
      if (!he.length) {
        return;
      }
      const target = player[side]();
      event.target = target;
      if (he.length == 1) {
        result = { bool: true, cards: he };
      } else {
        result = await player.chooseCard("he", true, "\u4EA4\u7ED9" + get.translation(target) + "\u4E00\u5F20\u724C").forResult();
      }
      if (!result.bool) {
        return;
      }
      const card = result.cards[0];
      event.card = card;
      player.line(target);
      await player.give(card, target);
      if (target.getCards("h").includes(card) && get.type(card, null, target) == "equip" && target.canUse(card, target)) {
        await target.chooseUseTarget(card, true, "nopopup");
      }
    }
  },
  dccongshi: {
    audio: 2,
    trigger: { global: "useCardAfter" },
    forced: true,
    filter(event, player) {
      return get.type(event.card, null, false) == "equip" && event.player.isMaxEquip();
    },
    async content(event, trigger, player) {
      player.draw();
    }
  },
  //黄权
  dcquanjian: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      return game.hasPlayer((current) => current != player);
    },
    chooseButton: {
      dialog(event, player) {
        var dialog = ui.create.dialog("\u529D\u8C0F\uFF1A\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u2026", "hidden");
        dialog.add([
          [
            ["damage", "\u5BF9\u5176\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3"],
            ["draw", "\u5C06\u5176\u624B\u724C\u6570\u8C03\u6574\u81F3\u624B\u724C\u4E0A\u9650\uFF08\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09\uFF0C\u4E14\u5176\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u624B\u724C"]
          ],
          "textbutton"
        ]);
        return dialog;
      },
      filter(button, player) {
        return !player.getStorage("dcquanjian_used").includes(button.link);
      },
      check: () => 1 + Math.random(),
      backup(links) {
        return get.copy(lib.skill["dcquanjian_" + links[0]]);
      },
      prompt(links) {
        if (links[0] == "damage") {
          return "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u7684\u53E6\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3";
        }
        return "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5C06\u624B\u724C\u6570\u8C03\u6574\u81F3\u624B\u724C\u4E0A\u9650\uFF08\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09\u4E14\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u624B\u724C";
      }
    },
    ai: {
      order: 2,
      result: { player: 1 }
    },
    subSkill: {
      backup: { audio: "dcquanjian" },
      used: {
        charlotte: true,
        onremove: true
      },
      damage: {
        audio: "dcquanjian",
        selectTarget: 2,
        filterTarget(card, player, target) {
          if (!ui.selected.targets.length) {
            return target != player;
          }
          return ui.selected.targets[0].inRange(target);
        },
        complexTarget: true,
        complexSelect: true,
        filterCard: () => false,
        selectCard: -1,
        targetprompt: ["\u9020\u6210\u4F24\u5BB3", "\u53D7\u5230\u4F24\u5BB3"],
        multitarget: true,
        async content(event, trigger, player) {
          const { target, targets } = event;
          player.addTempSkill("dcquanjian_used", "phaseUseAfter");
          player.markAuto("dcquanjian_used", "damage");
          const result = await targets[0].chooseControl().set("choiceList", ["\u5BF9" + get.translation(targets[1]) + "\u9020\u62101\u70B9\u4F24\u5BB3", "\u672C\u56DE\u5408\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+1"]).set("ai", () => _status.event.eff >= 0 ? 0 : 1).set("eff", get.damageEffect(targets[1], targets[0], targets[0])).forResult();
          if (result.index == 0) {
            await targets[1].damage(targets[0]);
          } else {
            target.addMark("dcquanjian_effect", 1, false);
            target.addTempSkill("dcquanjian_effect");
          }
        },
        ai: {
          result: {
            player(player, target) {
              if (ui.selected.targets.length == 0) {
                if (!game.hasPlayer((current) => current.inRangeOf(target) && get.damageEffect(current, target, player) > 0)) {
                  return 0;
                }
                if (get.attitude(player, target) > 0) {
                  return 2;
                }
                return 1;
              }
              return get.damageEffect(target, ui.selected.targets[0], player, player);
            }
          }
        }
      },
      draw: {
        audio: "dcquanjian",
        filterTarget: lib.filter.notMe,
        filterCard: () => false,
        selectCard: -1,
        async content(event, trigger, player) {
          const { target } = event;
          let result;
          player.addTempSkill("dcquanjian_used", "phaseUseAfter");
          player.markAuto("dcquanjian_used", "draw");
          const num1 = target.countCards("h");
          const num2 = target.getHandcardLimit();
          let num = 0;
          if (num1 > num2) {
            event.index = 0;
            num = num1 - num2;
            result = await target.chooseControl().set("choiceList", ["\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u624B\u724C\uFF0C\u4E14\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C", "\u672C\u56DE\u5408\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+1"]).set("ai", () => {
              const event2 = get.event();
              const player2 = get.player();
              if (event2.number === 1 && player2.hasCard((card) => lib.filter.cardDiscardable(card, player2, "dcquanjian_draw") && get.value(card) < 5, "h")) {
                return 0;
              }
              return 1;
            }).set("number", num).forResult();
          } else {
            event.index = 1;
            num = Math.min(num2, 5) - num1;
            result = await target.chooseControl().set("choiceList", [(num > 0 ? "\u6478" + get.cnNumber(num) + "\u5F20\u724C\u4E14" : "") + "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C", "\u672C\u56DE\u5408\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+1"]).set("ai", () => get.event().idx).set("idx", num > 0 ? 0 : get.damageEffect(target, player, target) > 20 ? 0 : 1).forResult();
          }
          event.num = num;
          if (result.index == 0) {
            if (event.index == 0) {
              await target.chooseToDiscard("h", true, num, "allowChooseAll");
            } else {
              await target.draw(num);
            }
            target.addTempSkill("dcquanjian_disable");
          } else {
            target.addMark("dcquanjian_effect", 1, false);
            target.addTempSkill("dcquanjian_effect");
          }
        },
        ai: {
          result: {
            target(player, target) {
              var num1 = target.countCards("h"), num2 = target.getHandcardLimit();
              if (num1 > num2) {
                return -1;
              }
              return Math.min(5, num2) - num1;
            }
          }
        }
      },
      effect: {
        charlotte: true,
        trigger: { player: "damageBegin3" },
        forced: true,
        onremove: true,
        marktext: "\u8C0F",
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
          player.removeSkill(event.name);
        },
        intro: { content: "\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+#" },
        ai: { threaten: 2.5 }
      },
      disable: {
        charlotte: true,
        mod: {
          cardEnabled2(card, player) {
            if (get.position(card) == "h") {
              return false;
            }
          }
        },
        mark: true,
        marktext: "\u7981",
        intro: { content: "\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C" },
        ai: { threaten: 2.5 }
      }
    }
  },
  dctujue: {
    audio: 2,
    trigger: { player: "dying" },
    limited: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(lib.filter.notMe, get.prompt2(event.skill)).set("ai", (target) => {
        const { skip, player: player2 } = get.event();
        if (skip) {
          return 0;
        }
        return 200 + get.attitude(player2, target);
      }).set("skip", player.countCards("hs", { name: ["tao", "jiu"] }) + player.hp > 0).forResult();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const {
        targets: [target]
      } = event;
      const cards2 = player.getCards("he");
      if (!cards2.length) {
        return;
      }
      const num = Math.max(5, cards2.length);
      await player.give(cards2, target);
      await player.recover(num);
      await player.draw(num);
    }
  },
  //尹夫人
  dcyingyu: {
    audio: 2,
    trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
    direct: true,
    filter(event, player) {
      if (event.name == "phaseJieshu" && !player.storage.dcyingyu) {
        return false;
      }
      return game.countPlayer(function(current) {
        return current.countCards("h") > 0;
      }) > 1;
    },
    async content(event, trigger, player) {
      const result = await player.chooseTarget(2, get.prompt("dcyingyu"), "\u5C55\u793A\u4E24\u540D\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\u3002\u82E5\u8FD9\u4E24\u5F20\u724C\u82B1\u8272\u4E0D\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u53E6\u4E00\u540D\u89D2\u8272\u7684\u5C55\u793A\u724C\u3002", function(card2, player2, target) {
        return target.countCards("h") > 0;
      }).set("ai", function(target) {
        let currentPlayer = _status.event.player;
        if (!ui.selected.targets.length) {
          return get.attitude(currentPlayer, target);
        }
        return 1 - get.attitude(currentPlayer, target);
      }).forResult();
      if (!result.bool) {
        return;
      }
      const targets = result.targets.sortBySeat();
      const cards2 = [];
      player.logSkill("dcyingyu", targets);
      let cardResult = await player.choosePlayerCard(targets[0], true, "h").forResult();
      let card = cardResult.cards[0];
      player.line(targets[0]);
      await player.showCards(card, get.translation(player) + "\u5BF9" + get.translation(targets[0]) + "\u53D1\u52A8\u4E86\u3010\u5AB5\u4E88\u3011");
      cards2.push(card);
      cardResult = await player.choosePlayerCard(targets[1], true, "h").forResult();
      card = cardResult.cards[0];
      player.line(targets[1]);
      await player.showCards(card, get.translation(player) + "\u5BF9" + get.translation(targets[1]) + "\u53D1\u52A8\u4E86\u3010\u5AB5\u4E88\u3011");
      cards2.push(card);
      if (get.suit(cards2[0], targets[0]) == get.suit(cards2[1], targets[1])) {
        return;
      }
      const str1 = get.translation(targets[0]), str2 = get.translation(targets[1]);
      const controlResult = await player.chooseControl("cancel2").set("choiceList", ["\u4EE4" + str1 + "\u83B7\u5F97" + str2 + "\u7684" + get.translation(cards2[1]), "\u4EE4" + str2 + "\u83B7\u5F97" + str1 + "\u7684" + get.translation(cards2[0])]).set("goon", get.attitude(player, targets[0]) > 0 ? 0 : 1).set("ai", () => _status.event.goon).forResult();
      if (controlResult.control != "cancel2") {
        const i = controlResult.index;
        await targets[1 - i].give(cards2[1 - i], targets[i], "give");
      }
    },
    onremove: true
  },
  dcyongbi: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("h") > 0 && game.hasPlayer((current) => lib.skill.dcyongbi.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target != player && target.hasSex("male");
    },
    selectCard: -1,
    filterCard: true,
    position: "h",
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    discard: false,
    lose: false,
    async content(event, trigger, player) {
      const cards2 = event.cards;
      const target = event.target;
      player.awakenSkill(event.name);
      await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3016${get.translation(event.name)}\u3017`);
      if (player.hasSkill("dcyingyu", null, null, false)) {
        player.storage.dcyingyu = true;
      }
      await player.give(cards2, target);
      const list = [];
      for (const card of cards2) {
        list.add(get.suit(card, player));
        if (list.length >= 3) {
          break;
        }
      }
      if (list.length >= 2) {
        player.addMark("dcyongbi_eff1", 2, false);
        player.addSkill("dcyongbi_eff1");
        target.addMark("dcyongbi_eff1", 2, false);
        target.addSkill("dcyongbi_eff1");
      }
      if (list.length >= 3) {
        player.addMark("dcyongbi_eff2", 1, false);
        player.addSkill("dcyongbi_eff2");
        target.addMark("dcyongbi_eff2", 1, false);
        target.addSkill("dcyongbi_eff2");
      }
    },
    ai: {
      order(item, player) {
        if (player.hasUnknown()) {
          return 0;
        }
        let list = [];
        for (let i of player.getCards("h")) {
          list.add(get.suit(i, player));
          if (list.length >= 3) {
            return 10;
          }
        }
        return 0;
      },
      result: {
        player: 1.8,
        target(player, target) {
          let zhu = get.zhu(player);
          if (zhu && get.attitude(player, zhu) > 0) {
            if (target == zhu) {
              return 4;
            }
          }
          return 1.8;
        }
      }
    },
    subSkill: {
      eff1: {
        mod: {
          maxHandcard: (player, num) => num + player.countMark("dcyongbi_eff1")
        },
        charlotte: true,
        onremove: true,
        marktext: "\u62E5",
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" }
      },
      eff2: {
        audio: "dcyongbi",
        trigger: { player: "damageBegin4" },
        forced: true,
        filter(event, player) {
          return event.num > 1;
        },
        async content(event, trigger, player) {
          trigger.num -= player.countMark("dcyongbi_eff2");
        },
        charlotte: true,
        onremove: true,
        marktext: "\u5B16",
        intro: { content: "\u53D7\u5230\u5927\u4E8E1\u7684\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3-#" }
      }
    }
  },
  //吕旷吕翔
  dcshuhe: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    filterCard: true,
    position: "h",
    discard: false,
    lose: false,
    delay: false,
    check(cardx) {
      var player = _status.event.player;
      var num1 = get.number(cardx), players = game.filterPlayer();
      var goon = false, effect = 0;
      for (var current of players) {
        var cards2 = current.getCards("ej", function(card2) {
          var num = get.number(card2);
          return num == num1;
        });
        if (cards2.length) {
          goon = true;
          var att = get.attitude(player, current);
          for (var card of cards2) {
            if (get.position(card) == "e") {
              var val = get.value(card, current);
              if (att <= 0) {
                effect += val;
              } else {
                effect -= val / 2;
              }
            } else {
              var eff = get.effect(current, { name: card.viewAs || card.name }, player, player);
              effect -= get.sgn(att) * eff;
            }
          }
        }
      }
      if (goon) {
        if (effect > 0) {
          return 6 + effect - get.value(cardx);
        }
        return 0;
      }
      return game.hasPlayer(function(current2) {
        return current2 != player && get.attitude(player, current2) > 0;
      }) ? 6 - get.value(cardx) : 0;
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      let result;
      await player.showCards(cards2, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u6570\u5408\u3011");
      player.addMark("dcliehou", 1);
      const cards22 = [];
      const num1 = get.number(cards2[0], player);
      const lose_list = [];
      const players = game.filterPlayer();
      for (const current of players) {
        const matched = current.getCards("ej", (card) => {
          const num = get.number(card);
          return num == num1;
        });
        if (matched.length > 0) {
          player.line(current, "thunder");
          current.$throw(matched);
          lose_list.push([current, matched]);
          cards22.addArray(matched);
        }
      }
      if (lose_list.length > 0) {
        await game.loseAsync({
          lose_list
        }).setContent("chooseToCompareLose");
        if (cards22.length > 0) {
          await game.delayx();
          await player.gain(cards22, "gain2");
        }
        return;
      }
      result = await player.chooseTarget(true, lib.filter.notMe, "\u5C06" + get.translation(cards2[0]) + "\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272").set("ai", (target) => {
        return get.attitude(_status.event.player, target);
      }).forResult();
      if (result.bool) {
        const target = result.targets[0];
        player.line(target, "green");
        await player.give(cards2, target);
      }
    },
    ai: {
      order: 2,
      result: {
        player: 1
      }
    }
  },
  dcliehou: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    forced: true,
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      var num = Math.min(6, 1 + player.countMark("dcliehou"));
      trigger.num += num;
      trigger._dcliehou = num;
    },
    group: "dcliehou_discard",
    subSkill: {
      discard: {
        audio: "dcliehou",
        trigger: { player: "phaseDrawEnd" },
        forced: true,
        filter(event, player) {
          return typeof event._dcliehou == "number";
        },
        async content(event, trigger, player) {
          const num = trigger._dcliehou;
          const result = await player.chooseToDiscard(num, "he", "\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u724C\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B").set("ai", (card) => {
            if (_status.event.goon) {
              return 6 - get.value(card);
            }
            return 26 - get.value(card);
          }).set("goon", player.hp > Math.max(1, 4 - num) || get.effect(player, { name: "losehp" }, player, player) > 0).forResult();
          if (!result.bool) {
            player.loseHp();
          }
        }
      }
    },
    marktext: "\u7235",
    intro: {
      name: "\u5217\u4FAF(\u7235)",
      name2: "\u7235",
      content: "\u3016\u5217\u4FAF\u3017\u7684\u6478\u724C\u6570+#"
    }
  },
  //管亥
  suoliang: {
    audio: 2,
    trigger: { source: "damageSource" },
    logTarget: "player",
    usable: 1,
    filter(event, player) {
      return event.player != player && event.player.maxHp > 0 && event.player.countCards("he") > 0;
    },
    check(event, player) {
      return get.attitude(player, event.player) <= 0;
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      const result = await player.choosePlayerCard(target, true, "he", [1, target.maxHp], "\u9009\u62E9" + get.translation(target) + "\u7684\u81F3\u591A" + get.cnNumber(target.maxHp) + "\u5F20\u724C").forResult();
      if (result.bool) {
        await player.showCards(result.cards, get.translation(player) + "\u5BF9" + get.translation(target) + "\u53D1\u52A8\u4E86\u3010\u7D22\u7CAE\u3011");
        const cards2 = result.cards.filter((card) => {
          const suit = get.suit(card, target);
          if (suit != "heart" && suit != "club") {
            return false;
          }
          return lib.filter.canBeGained(card, target, player);
        });
        if (cards2.length) {
          await player.gain(cards2, target, "giveAuto", "bySelf");
        } else {
          await target.modedDiscard(result.cards, player);
        }
      }
    }
  },
  qinbao: {
    audio: 2,
    trigger: { player: "useCard" },
    forced: true,
    filter(event, player) {
      return (event.card.name == "sha" || get.type(event.card, null, false) == "trick") && game.hasPlayer(function(current) {
        return current != player && current.countCards("h") >= player.countCards("h");
      });
    },
    async content(event, trigger, player) {
      var hs = player.countCards("h");
      trigger.directHit.addArray(
        game.filterPlayer(function(current) {
          return current != player && current.countCards("h") >= hs;
        })
      );
    },
    ai: {
      threaten: 1.4,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (!(arg == null ? void 0 : arg.target)) {
          return false;
        }
        return player.countCards("h", function(card) {
          return !ui.selected.cards.includes(card);
        }) <= arg.target.countCards("h");
      }
    }
  },
  //胡昭
  midu: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    chooseButton: {
      dialog(event, player) {
        var dialog = ui.create.dialog("\u5F25\u7B03\uFF1A\u9009\u62E9\u8981\u5E9F\u9664\u6216\u6062\u590D\u7684\u88C5\u5907\u680F\u6216\u5224\u5B9A\u533A", "hidden");
        dialog.classList.add("withbg");
        dialog.noforcebutton = true;
        var list1 = [], list2 = [];
        for (var i = 1; i < 6; i++) {
          for (var j = 0; j < player.countEnabledSlot(i); j++) {
            list1.push(i);
          }
          if (player.hasDisabledSlot(i)) {
            list2.push(i);
          }
        }
        (player.isDisabledJudge() ? list2 : list1).push(-1);
        var addTable = function(list, bool) {
          const adds = [];
          for (var i2 of list) {
            adds.push([[i2, bool], i2 > 0 ? get.translation("equip" + i2) + "\u680F" : "\u5224\u5B9A\u533A"]);
          }
          dialog.add([adds, "tdnodes"]);
        };
        if (list1.length) {
          dialog.addText("\u672A\u5E9F\u9664");
          addTable(list1, true);
        }
        if (list2.length) {
          dialog.addText("\u5DF2\u5E9F\u9664");
          addTable(list2, false);
        }
        return dialog;
      },
      filter(button, player) {
        if (!ui.selected.buttons.length) {
          return true;
        }
        if (!ui.selected.buttons[0].link[1]) {
          return false;
        }
        return button.link[1];
      },
      check(button) {
        var player = _status.event.player;
        if (!button.link[1]) {
          if (button.link[0] <= 0) {
            return -10;
          }
          if (player.hasCard(function(card) {
            return get.subtype(card) == "equip" + button.link[0];
          }, "hs")) {
            return 15;
          }
          return 10;
        }
        if (button.link[0] <= 0 || player.hasEmptySlot(button.link[0]) && !player.hasCard(function(card) {
          return get.subtype(card) == "equip" + button.link[0] && player.canUse(card, player) && get.effect(player, card, player, player) > 0;
        }, "hs")) {
          return 5;
        }
        return 0;
      },
      select: [1, Infinity],
      backup(links, player) {
        if (!links[0][1]) {
          return {
            audio: "midu",
            selectCard: -1,
            selectTarget: -1,
            filterCard: () => false,
            filterTarget: () => false,
            equip: links[0][0],
            async content(event, trigger, player2) {
              var pos = lib.skill.midu_backup.equip;
              if (pos <= 0) {
                player2.enableJudge();
              } else {
                player2.enableEquip(pos);
              }
              player2.addTempSkills("rehuomo", { player: "phaseBegin" });
            }
          };
        } else {
          return {
            audio: "midu",
            selectCard: -1,
            filterCard: () => false,
            filterTarget: true,
            equip: links.map((i) => i[0]).sort(),
            async content(event, trigger, player2) {
              const list = lib.skill.midu_backup.equip;
              const num = list.length;
              let bool = false;
              if (list.includes(-1)) {
                list.remove(-1);
                bool = true;
              }
              if (list.length > 0) {
                player2.disableEquip(list);
              }
              if (bool) {
                player2.disableJudge();
              }
              event.target.draw(num);
            },
            ai: {
              tag: {
                draw: 1
              },
              result: {
                target: 2
              }
            }
          };
        }
      },
      prompt(links, player) {
        if (!links[0][1]) {
          return "\u6062\u590D\u4E00\u4E2A\u88C5\u5907\u680F\u6216\u5224\u5B9A\u533A\u5E76\u83B7\u5F97\u3016\u6D3B\u58A8\u3017";
        }
        var numc = get.cnNumber(links.length);
        return "\u5E9F\u9664" + numc + "\u4E2A\u533A\u57DF\u5E76\u4EE4\u4E00\u540D\u89D2\u8272\u6478" + numc + "\u5F20\u724C";
      }
    },
    derivation: "rehuomo",
    ai: {
      order: 8,
      result: { player: 1 }
    },
    subSkill: { backup: {} }
  },
  xianwang: {
    audio: 2,
    mod: {
      globalTo(source, player, distance) {
        var num = player.countDisabledSlot();
        if (num > 0) {
          return distance + (num > 2 ? 2 : 1);
        }
      },
      globalFrom(source, player, distance) {
        var num = source.countDisabledSlot();
        if (num > 0) {
          return distance - (num > 2 ? 2 : 1);
        }
      }
    },
    ai: {
      combo: "midu"
    }
  },
  //刘巴
  dczhubi: {
    audio: 2,
    trigger: {
      global: ["loseAfter", "loseAsyncAfter"]
    },
    filter(event, player) {
      if (event.type != "discard" || event.getlx === false) {
        return false;
      }
      for (var i of event.cards) {
        if (get.suit(i, event.player) == "diamond" && get.position(i) === "d") {
          return true;
        }
      }
      return false;
    },
    prompt2: "\u68C0\u7D22\u4E00\u5F20\u3010\u65E0\u4E2D\u751F\u6709\u3011\u5E76\u7F6E\u4E8E\u724C\u5806\u9876",
    async content(event, trigger, player) {
      const card = get.cardPile(function(card2) {
        return card2.name == "wuzhong" && get.suit(card2) != "diamond";
      });
      if (card) {
        game.log(player, "\u5C06", card, "\u7F6E\u4E8E\u724C\u5806\u9876");
        await game.cardsGotoPile(card, "insert");
        await game.delayx();
      }
    }
  },
  dcliuzhuan: {
    audio: 2,
    group: ["dcliuzhuan_mark", "dcliuzhuan_gain"],
    mod: {
      targetEnabled(card) {
        if (card.cards) {
          for (var i of card.cards) {
            if (i.hasGaintag("dcliuzhuan_tag")) {
              return false;
            }
          }
        } else if (get.itemtype(card) == "card") {
          if (card.hasGaintag("dcliuzhuan_tag")) {
            return false;
          }
        }
      }
    },
    subSkill: {
      gain: {
        audio: "dcliuzhuan",
        trigger: { global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter"] },
        forced: true,
        logTarget: () => _status.currentPhase,
        filter(event, player) {
          var current = _status.currentPhase;
          if (!current) {
            return false;
          }
          if (event.name == "cardsDiscard") {
            var evtx = event.getParent();
            if (evtx.name != "orderingDiscard") {
              return false;
            }
            var evtx2 = evtx.relatedEvent || evtx.getParent();
            return current.hasHistory("lose", function(evtx3) {
              var evtx4 = evtx3.relatedEvent || evtx3.getParent();
              if (evtx2 != evtx4) {
                return false;
              }
              for (var i2 in evtx3.gaintag_map) {
                if (evtx3.gaintag_map[i2].includes("dcliuzhuan_tag")) {
                  return true;
                }
              }
            });
          } else if (event.name == "lose") {
            if (event.player != current || event.position != ui.discardPile) {
              return false;
            }
            for (var i in event.gaintag_map) {
              if (event.gaintag_map[i].includes("dcliuzhuan_tag")) {
                return true;
              }
            }
            return false;
          }
          return current.hasHistory("lose", function(evt) {
            if (evt.getParent() != event || evt.position != ui.discardPile) {
              return false;
            }
            for (var i2 in evt.gaintag_map) {
              if (evt.gaintag_map[i2].includes("dcliuzhuan_tag")) {
                return true;
              }
            }
          });
        },
        async content(event, trigger, player) {
          let cards2;
          const current = _status.currentPhase;
          if (trigger.name == "lose") {
            cards2 = trigger.hs.filter(function(i) {
              return trigger.gaintag_map[i.cardid] && trigger.gaintag_map[i.cardid].includes("dcliuzhuan_tag") && get.position(i, true) == "d";
            });
          } else if (trigger.name == "cardsDiscard") {
            const evtx = trigger.getParent();
            const evtx2 = evtx.relatedEvent || evtx.getParent();
            const history = current.getHistory("lose", function(evtx3) {
              const evtx4 = evtx3.relatedEvent || evtx3.getParent();
              if (evtx2 != evtx4) {
                return false;
              }
              for (const i in evtx3.gaintag_map) {
                if (evtx3.gaintag_map[i].includes("dcliuzhuan_tag")) {
                  return true;
                }
              }
            });
            cards2 = trigger.cards.filter(function(i) {
              for (const evt of history) {
                if (evt.gaintag_map[i.cardid] && evt.gaintag_map[i.cardid].includes("dcliuzhuan_tag") && get.position(i, true) == "d") {
                  return true;
                }
              }
              return false;
            });
          } else {
            cards2 = [];
            current.getHistory("lose", function(evt) {
              if (evt.getParent() != trigger || evt.position != ui.discardPile) {
                return false;
              }
              for (const card of evt.hs) {
                if (get.position(card, true) != "d") {
                  continue;
                }
                const i = card.cardid;
                if (evt.gaintag_map[i] && evt.gaintag_map[i].includes("dcliuzhuan_tag")) {
                  cards2.push(card);
                }
              }
            });
          }
          if (cards2 && cards2.length > 0) {
            await player.gain(cards2, "gain2");
          }
        }
      },
      mark: {
        trigger: { global: "gainBegin" },
        forced: true,
        popup: false,
        silent: true,
        lastDo: true,
        filter(event, player) {
          if (player == event.player || event.player != _status.currentPhase) {
            return false;
          }
          var evt = event.getParent("phaseDraw");
          if (evt && evt.name == "phaseDraw") {
            return false;
          }
          return true;
        },
        async content(event, trigger, player) {
          trigger.gaintag.add("dcliuzhuan_tag");
          trigger.player.addTempSkill("dcliuzhuan_tag");
        }
      },
      tag: {
        charlotte: true,
        onremove: (player, skill) => player.removeGaintag(skill)
      }
    }
  },
  //张勋
  suizheng: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4EE4\u4E00\u540D\u89D2\u8272\u4E0B\u56DE\u5408\u5185\u83B7\u5F97\u3016\u968F\u5F81\u3017\u6548\u679C").set("", (target) => {
        const player2 = get.player();
        const attitude = get.attitude(player2, target);
        if (target.hasJudge("lebu")) {
          return attitude / 2;
        }
        return attitude * get.threaten(target) * Math.sqrt(2 + (player2 === target ? player2.countCards("h", "sha") * 2 : target.countCards("h")));
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.addMark("suizheng_effect", 2, false);
      target.markAuto("suizheng_source", [player]);
      target.addTempSkill("suizheng_effect", {
        player: player === target ? "phaseJieshuBefore" : "phaseAfter"
      });
    },
    subSkill: {
      effect: {
        audio: "suizheng",
        charlotte: true,
        mod: {
          targetInRange(card) {
            if (card.name == "sha") {
              return true;
            }
          },
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("suizheng_effect");
            }
          }
        },
        trigger: { player: "phaseUseEnd" },
        forced: true,
        popup: false,
        filter(event, player) {
          const list = player.getStorage("suizheng_source");
          if (!list.some((current) => current.isIn())) {
            return false;
          }
          return player.hasHistory("sourceDamage", (evt) => {
            return evt.player.isIn() && evt.getParent("phaseUse") == event;
          });
        },
        async content(event, trigger, player) {
          const targets = player.getStorage("suizheng_source").slice(0).sortBySeat();
          event.targets = targets;
          for (const target of targets) {
            if (!target.isIn()) {
              continue;
            }
            const list = player.getHistory("sourceDamage", (evt) => {
              return evt.player.isIn() && evt.getParent("phaseUse") == trigger && target.canUse({ name: "sha", isCard: true }, evt.player, false);
            }).map((evt) => evt.player).toUniqued();
            if (!list.length) {
              continue;
            }
            const result = await target.chooseTarget("\u968F\u5F81\uFF1A\u662F\u5426\u5BF9\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\uFF1F", (card, player2, target2) => {
              return get.event().targets.includes(target2);
            }).set("targets", list).set("ai", (target2) => {
              const player2 = get.player();
              return get.effect(target2, { name: "sha" }, player2, player2);
            }).forResult();
            if (result == null ? void 0 : result.bool) {
              await target.useCard({ name: "sha", isCard: true }, result.targets[0], false);
            }
          }
        },
        onremove(player) {
          delete player.storage.suizheng_effect;
          delete player.storage.suizheng_source;
        },
        intro: { content: `\u4F7F\u7528\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u6B21\u6570\u4E0A\u9650+#` }
      }
    }
  },
  //纪灵
  dcshuangren: {
    audio: "shuangren",
    trigger: { player: "phaseUseBegin" },
    direct: true,
    preHidden: true,
    filter(event, player) {
      return player.countCards("h") > 0 && game.hasPlayer(function(current) {
        return current != player && player.canCompare(current);
      });
    },
    async content(event, trigger, player) {
      var goon;
      if (player.needsToDiscard() > 1) {
        goon = player.hasCard(function(card) {
          return card.number > 10 && get.value(card) <= 5;
        });
      } else if (player.hasSha()) {
        goon = player.hasCard(function(card) {
          return card.number >= 9 && get.value(card) <= 5 || get.value(card) <= 3;
        });
      } else {
        goon = player.hasCard(function(card) {
          return get.value(card) <= 5;
        });
      }
      const compareTargetResult = await player.chooseTarget(get.prompt2("dcshuangren"), function(card, player2, target2) {
        return player2.canCompare(target2);
      }).set("ai", function(target2) {
        var player2 = _status.event.player;
        if (_status.event.goon && get.attitude(player2, target2) < 0) {
          return get.effect(target2, { name: "sha" }, player2, player2);
        }
        return 0;
      }).set("goon", goon).setHiddenSkill(event.name).forResult();
      if (!compareTargetResult.bool) {
        return;
      }
      const target = compareTargetResult.targets[0];
      player.logSkill("dcshuangren", target);
      const compareResult = await player.chooseToCompare(target).forResult();
      if (!compareResult.bool) {
        player.addTempSkill("dcshuangren_debuff", "phaseUseAfter");
        return;
      }
      if (game.hasPlayer(function(current) {
        if (target == current || target.group != current.group) {
          return false;
        }
        return player.canUse("sha", current, false);
      })) {
        var str = "\u8BF7\u9009\u62E9\u89C6\u4E3A\u4F7F\u7528\u3010\u6740\u3011\u7684\u76EE\u6807";
        var str2 = "\u64CD\u4F5C\u63D0\u793A\uFF1A\u9009\u62E9\u4E00\u540D\u89D2\u8272B\uFF0C\u6216\u9009\u62E9\u5305\u542BA\uFF08" + get.translation(target) + "\uFF09\u5728\u5185\u7684\u4E24\u540D\u89D2\u8272A\u548CB\uFF08B\u7684\u52BF\u529B\u9700\u4E3A" + get.translation(target.group) + "\u52BF\u529B\uFF09";
        const useResult = await player.chooseTarget([1, 2], str, str2, true, function(card, player2, target2) {
          if (!player2.canUse("sha", target2, false)) {
            return false;
          }
          var current = _status.event.target;
          if (target2 == current) {
            return true;
          }
          if (target2.group != current.group) {
            return false;
          }
          if (!ui.selected.targets.length) {
            return true;
          }
          return ui.selected.targets[0] == current;
        }).set("ai", function(target2) {
          var player2 = _status.event.player;
          return get.effect(target2, { name: "sha" }, player2, player2);
        }).set("target", target).set("complexTarget", true).forResult();
        if (useResult.bool && useResult.targets && useResult.targets.length) {
          await player.useCard({ name: "sha", isCard: true }, useResult.targets, false);
        }
      } else {
        await player.useCard({ name: "sha", isCard: true }, target, false);
      }
    },
    subSkill: {
      debuff: {
        charlotte: true,
        mod: {
          cardEnabled(card) {
            if (card.name == "sha") {
              return false;
            }
          }
        }
      }
    }
  },
  //羊祜
  dcdeshao: {
    audio: 2,
    usable: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return player != event.player && get.color(event.card) == "black";
    },
    logTarget: "player",
    check(event, player) {
      var eff = get.effect(player, { name: "draw" }, player, player);
      if (player.countCards("h") + 1 <= event.player.countCards("h") && event.player.countCards("he") > 0) {
        eff += get.effect(event.player, { name: "guohe_copy2" }, player, player);
      }
      return eff;
    },
    async content(event, trigger, player) {
      await player.draw();
      var target = trigger.player;
      if (player.countCards("h") <= target.countCards("h") && target.countCards("he") > 0) {
        await player.discardPlayerCard(target, true, "he");
        player.addExpose(0.2);
      }
    }
  },
  dcmingfa: {
    audio: 2,
    trigger: { player: "useCardAfter" },
    direct: true,
    filter(event, player) {
      return player.isPhaseUsing() && (event.card.name == "sha" || get.type(event.card) == "trick") && event.cards.filterInD().length > 0 && !player.getExpansions("dcmingfa").length;
    },
    async content(event, trigger, player) {
      var str, cards2 = trigger.cards.filterInD(), card = trigger.card;
      if (cards2.length == 1 && card.name == cards2[0].name && (card.nature || false) == (cards2[0].nature || false)) {
        str = get.translation(cards2[0]);
      } else {
        str = get.translation(trigger.card) + "\uFF08" + get.translation(cards2) + "\uFF09";
      }
      var cardx = {
        name: trigger.card.name,
        nature: trigger.card.nature,
        isCard: true
      };
      const result = await player.chooseTarget(lib.filter.notMe, get.prompt("dcmingfa"), "\u5C06" + str + "\u4F5C\u4E3A\u201C\u660E\u4F10\u201D\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u4E0B\u56DE\u5408\u7ED3\u675F\u65F6\u5BF9\u5176\u6267\u884C\u3016\u660E\u4F10\u3017\u7684\u540E\u7EED\u6548\u679C\u3002").set("card", cardx).set(
        "goon",
        (function() {
          var getMax = function(card2) {
            return Math.max.apply(
              Math,
              game.filterPlayer(function(current) {
                return current != player && lib.filter.targetEnabled2(card2, player, current);
              }).map(function(i) {
                return get.effect(i, card2, player, player) * Math.sqrt(Math.min(i.getHandcardLimit(), 1 + i.countCards("h")));
              }).concat([0])
            );
          };
          var eff1 = getMax(cardx);
          if (player.hasCard(function(card2) {
            if (card2.name != "sha" && get.type(card2) != "trick" || !player.hasValueTarget(card2, null, true)) {
              return false;
            }
            return getMax({
              name: get.name(card2),
              nature: get.nature(card2),
              isCard: true
            }) >= eff1;
          }, "hs")) {
            return false;
          }
          return true;
        })()
      ).set("ai", function(target2) {
        if (!_status.event.goon) {
          return 0;
        }
        var player2 = _status.event.player, card2 = _status.event.card;
        if (!lib.filter.targetEnabled2(card2, player2, target2)) {
          return 0;
        }
        return get.effect(target2, card2, player2, player2) * Math.sqrt(Math.min(target2.getHandcardLimit(), 1 + target2.countCards("h")));
      }).forResult();
      if (result.bool) {
        var target = result.targets[0];
        player.logSkill("dcmingfa", target);
        var card = {
          name: trigger.card.name,
          nature: trigger.card.nature,
          isCard: true
        };
        player.storage.dcmingfa_info = [card, target];
        player.addToExpansion(trigger.cards.filterInD(), "gain2").gaintag.add("dcmingfa");
      }
    },
    group: "dcmingfa_use",
    ai: { expose: 0.2 },
    intro: {
      mark(dialog, storage, player) {
        var cards2 = player.getExpansions("dcmingfa");
        if (!cards2.length) {
          return "\u6CA1\u6709\u201C\u660E\u4F10\u201D\u724C";
        } else {
          dialog.add(cards2);
        }
        var info = player.storage.dcmingfa_info;
        if (info) {
          dialog.addText("\u8BB0\u5F55\u724C\uFF1A" + get.translation(info[0]) + "<br>\u8BB0\u5F55\u76EE\u6807\uFF1A" + get.translation(info[1]));
        }
      },
      content: "expansion"
    },
    onremove(player, skill) {
      var cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
      delete player.storage.dcmingfa_info;
    },
    subSkill: {
      use: {
        audio: "dcmingfa",
        trigger: { global: ["phaseEnd", "die"] },
        forced: true,
        filter(event, player) {
          if (!player.storage.dcmingfa_info || !player.getExpansions("dcmingfa").length) {
            return false;
          }
          return event.player == player.storage.dcmingfa_info[1];
        },
        async content(event, trigger, player) {
          const target = trigger.player;
          event.target = target;
          const card = player.storage.dcmingfa_info[0];
          delete player.storage.dcmingfa_info;
          event.card = card;
          const count = Math.max(1, Math.min(5, target.countCards("h")));
          if (event.player.isIn()) {
            for (let i = 0; i < count; i++) {
              if (target.isIn() && lib.filter.targetEnabled2(card, player, target)) {
                await player.useCard(get.copy(card), target);
              }
            }
          }
          const cards2 = player.getExpansions("dcmingfa");
          if (cards2.length > 0) {
            await player.loseToDiscardpile(cards2);
          }
        }
      }
    }
  },
  //蔡瑁张允
  lianzhou: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      if (!player.isLinked()) {
        return true;
      }
      return game.hasPlayer(function(current) {
        return current != player && current.hp == player.hp && !current.isLinked();
      });
    },
    async content(event, trigger, player) {
      let result;
      if (!player.isLinked()) {
        await player.link();
      }
      const num = game.countPlayer((current) => {
        return current != player && current.hp == player.hp && !current.isLinked();
      });
      if (num <= 0) {
        return;
      }
      result = await player.chooseTarget([1, num], "\u9009\u62E9\u6A2A\u7F6E\u4EFB\u610F\u540D\u4F53\u529B\u503C\u7B49\u4E8E\u4F60\u7684\u89D2\u8272", function(card, player2, current) {
        return current != player2 && current.hp == player2.hp && !current.isLinked();
      }).set("ai", function(target) {
        const player2 = _status.event.player;
        return get.effect(target, { name: "tiesuo" }, player2, player2);
      }).forResult();
      if (result.bool) {
        const targets = result.targets.sortBySeat();
        player.line(targets, "green");
        for (const i of targets) {
          i.link();
        }
      }
    },
    ai: { halfneg: true }
  },
  jinglan: {
    audio: 2,
    trigger: { source: "damageSource" },
    forced: true,
    async content(event, trigger, player) {
      var delta = player.countCards("h") - player.hp;
      if (delta > 0) {
        player.chooseToDiscard("h", 4, true);
      } else if (delta == 0) {
        player.chooseToDiscard("he", true);
        player.recover();
      } else {
        player.damage("fire", "nosource");
        player.draw(5);
      }
    },
    ai: { halfneg: true }
  },
  //滕公主
  xingchong: {
    audio: 2,
    trigger: { global: "roundStart" },
    direct: true,
    filter(event, player) {
      return player.maxHp > 0;
    },
    async content(event, trigger, player) {
      var list = [];
      for (var i = 0; i <= Math.min(5, player.maxHp); i++) {
        list.push(get.cnNumber(i) + "\u5F20");
      }
      list.push("cancel2");
      const controlResult = await player.chooseControl(list).set("prompt", get.prompt("xingchong")).set("prompt2", "\u8BF7\u9996\u5148\u9009\u62E9\u6478\u724C\u7684\u5F20\u6570").set("ai", function() {
        var player2 = _status.event.player, num1 = player2.maxHp, num22 = player2.countCards("h");
        if (num1 <= num22) {
          return 0;
        }
        return Math.ceil((num1 - num22) / 2);
      }).forResult();
      if (controlResult.control == "cancel2") {
        return;
      }
      player.logSkill("xingchong");
      const num2 = controlResult.index;
      if (num2 > 0) {
        await player.draw(num2);
      }
      const num = Math.min(5, player.maxHp) - num2;
      if (num == 0) {
        return;
      }
      if (player.countCards("h") <= 0) {
        return;
      }
      const cardResult = await player.chooseCard("h", [1, Math.min(player.countCards("h"), num)], "\u8BF7\u9009\u62E9\u8981\u5C55\u793A\u7684\u724C").set("ai", () => 1 + Math.random()).forResult();
      if (cardResult.bool) {
        var cards2 = cardResult.cards;
        player.showCards(cards2, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u5E78\u5BA0\u3011");
        player.addGaintag(cards2, "xingchong");
        player.addTempSkill("xingchong_effect", "roundStart");
      }
    },
    subSkill: {
      effect: {
        audio: "xingchong",
        trigger: {
          player: ["loseAfter"],
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          var evt = event.getl(player);
          if (!evt || !evt.cards2 || !evt.cards2.length) {
            return false;
          }
          if (event.name == "lose") {
            for (var i in event.gaintag_map) {
              if (event.gaintag_map[i].includes("xingchong")) {
                return true;
              }
            }
            return false;
          }
          return player.hasHistory("lose", function(evt2) {
            if (event != evt2.getParent()) {
              return false;
            }
            for (var i2 in evt2.gaintag_map) {
              if (evt2.gaintag_map[i2].includes("xingchong")) {
                return true;
              }
            }
            return false;
          });
        },
        forced: true,
        popup: false,
        charlotte: true,
        onremove(player) {
          player.removeGaintag("xingchong");
        },
        async content(event, trigger, player) {
          if (trigger.delay === false) {
            await game.delayx();
          }
          player.logSkill("xingchong_effect");
          let num = 0;
          if (trigger.name === "lose") {
            for (const i in trigger.gaintag_map) {
              if (trigger.gaintag_map[i].includes("xingchong")) {
                num++;
              }
            }
          } else {
            player.getHistory("lose", (evt) => {
              if (trigger !== evt.getParent()) {
                return false;
              }
              for (const i in evt.gaintag_map) {
                if (evt.gaintag_map[i].includes("xingchong")) {
                  num++;
                }
              }
            });
          }
          await player.draw(2 * num);
        }
      }
    }
  },
  liunian: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    forced: true,
    filter(event, player) {
      return game.hasGlobalHistory("cardMove", function(evt) {
        return evt.washCard && (evt.shuffleNumber == 1 || evt.shuffleNumber == 2);
      });
    },
    async content(event, trigger, player) {
      if (game.hasGlobalHistory("cardMove", function(evt) {
        return evt.washCard && evt.shuffleNumber == 1;
      })) {
        player.gainMaxHp();
        await game.delayx();
      }
      if (game.hasGlobalHistory("cardMove", function(evt) {
        return evt.washCard && evt.shuffleNumber == 2;
      })) {
        player.recover();
        await game.delayx();
      } else {
        return;
      }
      player.addSkill("liunian_effect");
      player.addMark("liunian_effect", 10, false);
    },
    subSkill: {
      effect: {
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("liunian_effect");
          }
        },
        marktext: "\u5E74",
        intro: {
          content: "\u624B\u724C\u4E0A\u9650+#"
        }
      }
    }
  },
  //黄承彦
  dcjiezhen: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player;
    },
    async content(event, trigger, player) {
      const { target } = event;
      const skills2 = target.getSkills(null, false, false).filter((skill) => {
        if (skill == "bazhen") {
          return;
        }
        var info = get.info(skill);
        return info && !get.is.locked(skill) && !info.limited && !info.juexingji && !info.zhuSkill && !info.charlotte && !info.persevereSkill;
      });
      target.addAdditionalSkills("dcjiezhen_blocker", "bazhen");
      target.addSkill("dcjiezhen_blocker");
      target.markAuto("dcjiezhen_blocker", skills2);
      player.addSkill("dcjiezhen_clear");
      player.markAuto("dcjiezhen_clear", [target]);
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          var skills2 = target.getSkills(null, false, false).filter(function(i) {
            if (i == "bazhen") {
              return;
            }
            var info = get.info(i);
            return info && !get.is.locked(i) && !info.limited && !info.juexingji && !info.zhuSkill && !info.charlotte && !info.persevereSkill;
          });
          if (!skills2.length && target.hasEmptySlot(2)) {
            return 1;
          }
          return -0.5 * skills2.length;
        }
      }
    },
    subSkill: {
      blocker: {
        init(player, skill) {
          player.addSkillBlocker(skill);
        },
        onremove(player, skill) {
          player.removeSkillBlocker(skill);
          player.removeAdditionalSkill(skill);
          delete player.storage.dcjiezhen_blocker;
        },
        charlotte: true,
        locked: true,
        skillBlocker(skill, player) {
          return skill != "bazhen" && skill != "dcjiezhen_blocker" && !lib.skill[skill].charlotte && !lib.skill[skill].persevereSkill && player.getStorage("dcjiezhen_blocker").includes(skill);
        },
        mark: true,
        marktext: "\u9635",
        intro: {
          markcount: () => 0,
          content(storage, player, skill) {
            if (storage.length) {
              return "\u5931\u6548\u6280\u80FD\uFF1A" + get.translation(storage);
            }
            return "\u65E0\u5931\u6548\u6280\u80FD";
          }
        }
      },
      clear: {
        audio: "dcjiezhen",
        charlotte: true,
        trigger: {
          global: ["judgeAfter", "die"],
          player: "phaseBegin"
        },
        forced: true,
        forceDie: true,
        onremove: true,
        filter(event, player) {
          if (event.name == "die") {
            return player == event.player || player.getStorage("dcjiezhen_clear").includes(event.player);
          } else if (event.name == "judge") {
            return event.skill == "bagua" && player.getStorage("dcjiezhen_clear").includes(event.player);
          }
          return player.getStorage("dcjiezhen_clear").length > 0;
        },
        logTarget(event, player) {
          if (event.name != "phase") {
            return event.player;
          }
          return player.getStorage("dcjiezhen_clear");
        },
        async content(event, trigger, player) {
          const targets = player.getStorage("dcjiezhen_clear");
          if (trigger.name == "die" && player == trigger.player) {
            for (const target of targets) {
              target.removeSkill("dcjiezhen_blocker");
            }
            player.removeSkill("dcjiezhen_clear");
            return;
          }
          const list = trigger.name == "phase" ? targets.slice(0).sortBySeat() : [trigger.player];
          for (const target of list) {
            const storage = player.getStorage("dcjiezhen_clear");
            if (storage.includes(target)) {
              storage.remove(target);
              target.removeSkill("dcjiezhen_blocker");
              if (target.isIn() && target.countGainableCards(player, "hej") > 0) {
                await player.gainPlayerCard(target, "hej", true);
              }
            }
          }
          player.removeSkill("dcjiezhen_clear");
        }
      }
    },
    derivation: "bazhen"
  },
  dczecai: {
    audio: 2,
    trigger: { global: "roundEnd" },
    limited: true,
    skillAnimation: true,
    animationColor: "soil",
    getMax() {
      const getNum = function(current2) {
        var history = current2.actionHistory;
        var num = 0;
        for (var i = history.length - 1; i >= 0; i--) {
          for (var j = 0; j < history[i].useCard.length; j++) {
            if (get.type2(history[i].useCard[j].card, false) == "trick") {
              num++;
            }
          }
          if (history[i].isRound) {
            break;
          }
        }
        return num;
      };
      let max = 0, current = false, targets = game.filterPlayer();
      for (const target of targets) {
        const num = getNum(target);
        if (num > max) {
          max = num;
          current = target;
        } else if (num == max) {
          current = false;
        }
      }
      return current;
    },
    async cost(event, trigger, player) {
      const target = lib.skill.dczecai.getMax();
      let str = "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u3016\u96C6\u667A\u3017\u76F4\u5230\u4E0B\u4E00\u8F6E\u7ED3\u675F";
      if (target && target != player) {
        str += "\uFF1B\u82E5\u9009\u62E9\u7684\u76EE\u6807\u4E3A" + get.translation(target) + "\uFF0C\u5219\u5176\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408";
      }
      event.result = await player.chooseTarget(lib.filter.notMe, get.prompt(event.skill), str).set("maximum", event.target).set("ai", function(target2) {
        if (target2 != _status.event.maximum) {
          return 0;
        }
        return get.attitude(_status.event.player, target2);
      }).forResult();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const target = event.targets[0];
      await target.addAdditionalSkills("dczecai_effect", "rejizhi");
      target.addTempSkill("dczecai_effect", "roundEnd");
      if (target == lib.skill.dczecai.getMax()) {
        target.insertPhase();
      }
    },
    derivation: "rejizhi",
    subSkill: {
      effect: {
        charlotte: true,
        mark: true,
        marktext: "\u624D",
        intro: { content: "\u5DF2\u62E5\u6709\u6280\u80FD\u3016\u96C6\u667A\u3017" }
      }
    }
  },
  dcyinshi: {
    audio: 2,
    trigger: { player: "damageBegin" },
    usable: 1,
    filter(event, player) {
      return !event.card || get.color(event.card) == "none";
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.cancel();
    },
    group: "dcyinshi_gain",
    subSkill: {
      gain: {
        audio: "dcyinshi",
        trigger: { global: "judgeEnd" },
        forced: true,
        filter(event, player) {
          return event.skill == "bagua" && event.result.card && get.position(event.result.card, true) == "o";
        },
        async content(event, trigger, player) {
          player.gain(trigger.result.card, "gain2");
        }
      }
    }
  },
  //高览
  xizhen: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    direct: true,
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current != player && (player.canUse("sha", current, false) || player.canUse("juedou", current, false));
      });
    },
    async content(event, trigger, player) {
      const targetResult = await player.chooseTarget(get.prompt("xizhen"), "\u89C6\u4E3A\u5BF9\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011", function(card, player2, target2) {
        return target2 != player2 && (player2.canUse("sha", target2, false) || player2.canUse("juedou", target2, false));
      }).set("ai", function(target2) {
        var player2 = _status.event.player;
        var eff1 = 0, eff2 = 0;
        if (player2.canUse("sha", target2, false)) {
          eff1 = get.effect(target2, { name: "sha" }, player2, player2);
        }
        if (player2.canUse("juedou", target2, false)) {
          eff2 = get.effect(target2, { name: "juedou" }, player2, player2);
        }
        var effx = Math.max(eff1, eff2);
        if (effx <= 0) {
          return 0;
        }
        if (target2.isHealthy()) {
          effx *= 3;
        }
        if (get.attitude(player2, target2) > 0) {
          effx *= 1.6;
        }
        return effx;
      }).forResult();
      if (!targetResult.bool) {
        return;
      }
      const target = targetResult.targets[0];
      player.logSkill("xizhen", target);
      const list = [];
      if (player.canUse("sha", target, false)) {
        list.push("sha");
      }
      if (player.canUse("juedou", target, false)) {
        list.push("juedou");
      }
      let control;
      if (list.length == 1) {
        control = list[0];
      } else {
        const controlResult = await player.chooseControl(list).set("prompt", "\u89C6\u4E3A\u5BF9" + get.translation(target) + "\u4F7F\u7528\u2026").set("target", target).set("ai", function() {
          var player2 = _status.event.player, target2 = _status.event.target;
          var eff1 = get.effect(target2, { name: "sha" }, player2, player2), eff2 = get.effect(target2, { name: "juedou" }, player2, player2);
          return eff1 > eff2 ? 0 : 1;
        }).forResult();
        control = controlResult.control;
      }
      await player.useCard({ name: control, isCard: true }, target, false);
      if (target.isIn()) {
        player.storage.xizhen_effect = target;
        player.addTempSkill("xizhen_effect", "phaseUseAfter");
      }
    },
    subSkill: {
      effect: {
        audio: "xizhen",
        charlotte: true,
        onremove: true,
        trigger: { global: ["useCard", "respond"] },
        logTarget(event, player) {
          return player.storage.xizhen_effect;
        },
        forced: true,
        filter(event, player) {
          return Array.isArray(event.respondTo) && event.respondTo[0] == player && player.storage.xizhen_effect && player.storage.xizhen_effect.isIn();
        },
        async content(event, trigger, player) {
          const target = player.storage.xizhen_effect;
          await target.recover();
          await player.draw(target.isHealthy() ? 2 : 1);
        },
        mark: "character",
        intro: { content: "\u5DF2\u6307\u5B9A$\u4E3A\u76EE\u6807" }
      }
    }
  },
  //管宁
  dunshi: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    usable: 1,
    init(player, skill) {
      if (!player.storage[skill]) {
        player.storage[skill] = [["sha", "shan", "tao", "jiu"], 0];
      }
    },
    hiddenCard(player, name) {
      if (player.storage.dunshi && player.storage.dunshi[0].includes(name) && !player.getStat("skill").dunshi) {
        return true;
      }
      return false;
    },
    marktext: "\u5E2D",
    mark: true,
    intro: {
      markcount(storage) {
        return storage[1];
      },
      content(storage, player) {
        if (!storage) {
          return;
        }
        var str = "<li>";
        if (!storage[0].length) {
          str += "\u5DF2\u65E0\u53EF\u7528\u724C";
        } else {
          str += "\u5269\u4F59\u53EF\u7528\u724C\uFF1A";
          str += get.translation(storage[0]);
        }
        str += "<br><li>\u201C\u5E2D\u201D\u6807\u8BB0\u6570\u91CF\uFF1A";
        str += storage[1];
        return str;
      }
    },
    filter(event, player) {
      if (event.type == "wuxie") {
        return false;
      }
      var storage = player.storage.dunshi;
      if (!storage || !storage[0].length) {
        return false;
      }
      for (var i of storage[0]) {
        var card = { name: i, isCard: true };
        if (event.filterCard(card, player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        var list = [];
        var storage = player.storage.dunshi;
        for (var i of storage[0]) {
          list.push(["\u57FA\u672C", "", i]);
        }
        return ui.create.dialog("\u9041\u4E16", [list, "vcard"], "hidden");
      },
      filter(button, player) {
        var evt = _status.event.getParent();
        return evt.filterCard({ name: button.link[2], isCard: true }, player, evt);
      },
      check(button) {
        var card = { name: button.link[2] }, player = _status.event.player;
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        if (card.name == "jiu") {
          return 0;
        }
        if (card.name == "sha" && player.hasSkill("jiu")) {
          return 0;
        }
        return player.getUseValue(card, null, true);
      },
      backup(links, player) {
        return {
          audio: "dunshi",
          filterCard() {
            return false;
          },
          popname: true,
          viewAs: {
            name: links[0][2],
            isCard: true
          },
          selectCard: -1,
          async precontent(event, trigger, player2) {
            player2.addTempSkill("dunshi_damage");
            player2.storage.dunshi_damage = event.result.card.name;
          }
        };
      },
      prompt(links, player) {
        return "\u9009\u62E9\u3010" + get.translation(links[0][2]) + "\u3011\u7684\u76EE\u6807";
      }
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        var storage = player.storage.dunshi;
        if (!storage || !storage[0].length) {
          return false;
        }
        if (player.getStat("skill").dunshi) {
          return false;
        }
        switch (tag) {
          case "respondSha":
            return (_status.event.type != "phase" || player == game.me || player.isUnderControl() || player.isOnline()) && storage[0].includes("sha");
          case "respondShan":
            return storage[0].includes("shan");
          case "save":
            if (arg == player && storage[0].includes("jiu")) {
              return true;
            }
            return storage[0].includes("tao");
        }
      },
      order: 2,
      result: {
        player(player) {
          if (_status.event.type == "dying") {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    initList() {
      var list, skills2 = [], banned = [], bannedInfo = ["\u6E38\u620F\u5F00\u59CB\u65F6"];
      if (get.mode() == "guozhan") {
        list = [];
        for (var i in lib.characterPack.mode_guozhan) {
          list.push(i);
        }
      } else if (_status.connectMode) {
        list = get.charactersOL();
      } else {
        list = [];
        for (var i in lib.character) {
          if (lib.filter.characterDisabled2(i) || lib.filter.characterDisabled(i)) {
            continue;
          }
          list.push(i);
        }
      }
      for (var i of list) {
        if (i.indexOf("gz_jun") == 0) {
          continue;
        }
        for (var j of lib.character[i][3]) {
          var skill = lib.skill[j];
          if (!skill || skill.zhuSkill || banned.includes(j)) {
            continue;
          }
          if (skill.ai && (skill.ai.combo || skill.ai.neg)) {
            continue;
          }
          const infox = get.skillInfoTranslation(j);
          if (bannedInfo.some((item) => infox.includes(item))) {
            continue;
          }
          const info = get.plainText(get.translation(j));
          if ("\u4EC1/\u4E49/\u793C/\u667A/\u4FE1".split("/").some((item) => info.includes(item))) {
            skills2.add(j);
          }
        }
      }
      _status.dunshi_list = skills2;
    },
    subSkill: {
      backup: { audio: "dunshi" },
      damage: {
        audio: "dunshi",
        trigger: { global: "damageBegin2" },
        forced: true,
        charlotte: true,
        filter(event, player) {
          return event.source == _status.currentPhase;
        },
        onremove: true,
        logTarget: "source",
        async content(event, trigger, player) {
          const cardname = player.storage.dunshi_damage;
          player.removeSkill("dunshi_damage");
          const target = trigger.source;
          const card = get.translation(trigger.source), card2 = get.translation(cardname), card3 = get.translation(trigger.player);
          const list = ["\u9632\u6B62\u5373\u5C06\u5BF9" + card3 + "\u9020\u6210\u7684\u4F24\u5BB3\uFF0C\u5E76\u4EE4" + card + "\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD\u540D\u4E2D\u5305\u542B\u201C\u4EC1/\u4E49/\u793C/\u667A/\u4FE1\u201D\u7684\u6280\u80FD", "\u4ECE\u3016\u9041\u4E16\u3017\u4E2D\u5220\u9664\u3010" + card2 + "\u3011\u5E76\u83B7\u5F97\u4E00\u679A\u201C\u5E2D\u201D", "\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u6478\u7B49\u540C\u4E8E\u201C\u5E2D\u201D\u6570\u7684\u724C"];
          const result = await player.chooseButton([
            "\u9041\u4E16\uFF1A\u8BF7\u9009\u62E9\u4E24\u9879",
            [
              list.map((item, i2) => {
                return [i2, item];
              }),
              "textbutton"
            ]
          ]).set("forced", true).set("selectButton", 2).set("ai", function(button) {
            var player2 = _status.event.player;
            switch (button.link) {
              case 0:
                if (get.attitude(player2, _status.currentPhase) > 0) {
                  return 3;
                }
                return 0;
              case 1:
                return 1;
              case 2:
                var num = player2.storage.dunshi[1];
                for (var i2 of ui.selected.buttons) {
                  if (i2.link == 1) {
                    num++;
                  }
                }
                if (num > 0 && player2.isDamaged()) {
                  return 2;
                }
                return 0;
            }
          }).forResult();
          const links = result.links.sort();
          for (var i of links) {
            game.log(player, "\u9009\u62E9\u4E86", "#g\u3010\u9041\u4E16\u3011", "\u7684", "#y\u9009\u9879" + get.cnNumber(i + 1, true));
          }
          if (links.includes(0)) {
            trigger.cancel();
            if (!_status.dunshi_list) {
              lib.skill.dunshi.initList();
            }
            var skills2 = _status.dunshi_list.filter(function(i2) {
              return !target.hasSkill(i2, null, null, false);
            }).randomGets(3);
            if (skills2.length) {
              const videoId = lib.status.videoId++;
              var func = function(skills3, id, target2) {
                var dialog = ui.create.dialog("forcebutton");
                dialog.videoId = id;
                dialog.add("\u4EE4" + get.translation(target2) + "\u83B7\u5F97\u4E00\u4E2A\u6280\u80FD");
                for (var i2 = 0; i2 < skills3.length; i2++) {
                  dialog.add('<div class="popup pointerdiv" style="width:80%;display:inline-block"><div class="skill">\u3010' + get.translation(skills3[i2]) + "\u3011</div><div>" + lib.translate[skills3[i2] + "_info"] + "</div></div>");
                }
                dialog.addText(" <br> ");
              };
              if (player.isOnline()) {
                player.send(func, skills2, videoId, target);
              } else if (player == game.me) {
                func(skills2, videoId, target);
              }
              const controlResult = await player.chooseControl(skills2).set("ai", function() {
                var controls = _status.event.controls;
                if (controls.includes("cslilu")) {
                  return "cslilu";
                }
                if (controls.includes("zhichi")) {
                  return "zhichi";
                }
                return controls[0];
              }).forResult();
              game.broadcastAll("closeDialog", videoId);
              target.addSkills(controlResult.control);
            }
          }
          var storage = player.storage.dunshi;
          if (links.includes(1)) {
            storage[0].remove(cardname);
            storage[1]++;
            player.markSkill("dunshi");
          }
          if (links.includes(2)) {
            player.loseMaxHp();
            if (storage[1] > 0) {
              await player.draw(storage[1]);
            }
          }
        }
      }
    }
  },
  //吉本
  xunli: {
    audio: 2,
    trigger: { global: ["loseAfter", "loseAsyncAfter"] },
    forced: true,
    filter(event, player) {
      if (event.getParent("lieyi", true)) {
        return false;
      }
      if (event.type != "discard" || event.getlx === false || player.getExpansions("xunli").length >= 9) {
        return false;
      }
      return event.cards.some((card) => {
        var _a;
        return get.position(card, true) === "d" && get.color(card, ((_a = event.cards2) == null ? void 0 : _a.includes(card)) ? event.player : false) === "black";
      });
    },
    async content(event, trigger, player) {
      const num = 9 - player.getExpansions("xunli").length;
      if (num <= 0) {
        return;
      }
      const cards2 = trigger.cards.filter((card) => {
        var _a;
        return get.position(card, true) == "d" && get.color(card, ((_a = trigger.cards2) == null ? void 0 : _a.includes(card)) ? trigger.player : false) == "black";
      }).randomGets(num);
      const next = player.addToExpansion("gain2", cards2);
      next.gaintag.add("xunli");
      await next;
    },
    marktext: "\u75A0",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    group: "xunli_exchange",
    subSkill: {
      exchange: {
        audio: "xunli",
        trigger: { player: "phaseUseBegin" },
        filter(event, player) {
          return player.hasExpansions("xunli") && player.hasCards("h", (card) => get.color(card, player) == "black");
        },
        async cost(event, trigger, player) {
          var _a;
          const cards2 = player.getExpansions("xunli");
          if (!cards2.length || !player.countCards("h")) {
            return;
          }
          const next = player.chooseToMove("\u5BFB\u75A0\uFF1A\u662F\u5426\u4EA4\u6362\u201C\u75A0\u201D\u548C\u9ED1\u8272\u624B\u724C\uFF1F");
          next.set("list", [
            [get.translation(player) + "\uFF08\u4F60\uFF09\u7684\u75A0", cards2],
            ["\u624B\u724C\u533A", player.getCards("h", (card) => get.color(card, player) == "black")]
          ]);
          next.set("filterMove", (from, to) => typeof to != "number");
          next.set("processAI", (list) => {
            const player2 = _status.event.player;
            const getv = (card) => {
              if (get.info(card).toself) {
                return 0;
              }
              return player2.getUseValue(card, false);
            };
            const cards3 = list[0][1].concat(list[1][1]).sort((a, b) => getv(b) - getv(a));
            const cards22 = cards3.splice(0, player2.getExpansions("xunli").length);
            return [cards22, cards3];
          });
          const result = await next.forResult();
          event.result = {
            bool: ((_a = result == null ? void 0 : result.moved) == null ? void 0 : _a.length) > 0,
            cost_data: result == null ? void 0 : result.moved
          };
        },
        async content(event, trigger, player) {
          const pushs = event.cost_data[0];
          const gains = event.cost_data[1];
          pushs.removeArray(player.getExpansions("xunli"));
          gains.removeArray(player.getCards("h"));
          if (!pushs.length || pushs.length != gains.length) {
            return;
          }
          const gain = player.addToExpansion(pushs, player, "giveAuto");
          gain.gaintag.add("xunli");
          await gain;
          game.log(player, "\u5C06", pushs, "\u4F5C\u4E3A\u201C\u75A0\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A");
          await player.gain(gains, "gain2");
        }
      }
    },
    ai: { notemp: true }
  },
  zhishi: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => {
        const player2 = get.player();
        let att = get.attitude(player2, target);
        if (att <= 4) {
          return 0;
        }
        if (target.hasSkillTag("nogain")) {
          att /= 10;
        }
        return att;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.addTempSkill("zhishi_mark", { player: "phaseBegin" });
      player.markAuto("zhishi_mark", [target]);
    },
    ai: {
      combo: "xunli",
      expose: 0.3
    },
    subSkill: {
      mark: {
        charlotte: true,
        onremove: true,
        mark: "characters",
        intro: { content: "\u51B3\u5B9A\u5E2E\u52A9$\uFF0C\u5177\u4F53\u5E2E\u4E0D\u5E2E\u53E6\u8BF4" },
        trigger: { global: ["dying", "useCardToTargeted"] },
        filter(event, player) {
          if (!player.hasExpansions("xunli")) {
            return false;
          }
          const storage = player.getStorage("zhishi_mark");
          if (event.name == "dying") {
            return storage.includes(event.player);
          }
          return event.card.name == "sha" && storage.includes(event.target);
        },
        async cost(event, trigger, player) {
          const target = get.info(event.skill).logTarget(trigger, player);
          const result = await player.chooseButton([get.prompt(event.skill, target), '<div class="text center">\u5F03\u7F6E\u4EFB\u610F\u5F20\u201C\u75A0\u201D\u5E76\u4EE4\u5176\u6478\u7B49\u91CF\u7684\u724C</div>', player.getExpansions("xunli")], [1, Infinity], "allowChooseAll").set("ai", (button) => {
            const { player: player2, target: target2 } = get.event();
            const att = get.attitude(player2, target2);
            const card = button.link;
            if (att <= 0) {
              return 0;
            }
            if (target2.hp < 1 && target2 != get.zhu(player2)) {
              return 0;
            }
            if (target2.hasSkillTag("nogain")) {
              return 0;
            }
            return target2.getUseValue(card, false);
          }).forResult();
          event.result = {
            bool: result.bool,
            cost_data: result.links
          };
        },
        logTarget(event, player) {
          return event.name == "dying" ? event.player : event.target;
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          const links = event.cost_data;
          await player.loseToDiscardpile(links);
          await target.draw(links.length);
        }
      }
    }
  },
  lieyi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasExpansions("xunli") && game.hasPlayer((current) => current != player);
    },
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { target } = event;
      const cards2 = player.getExpansions("xunli");
      await player.showCards(cards2, `${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u70C8\u533B\u3011`);
      let bool = false;
      while (true) {
        const cards3 = player.getExpansions("xunli");
        const cards22 = cards3.filter((card) => target.isIn() && player.canUse(card, target, false));
        if (cards22.length) {
          const result = await player.chooseButton([`\u8BF7\u9009\u62E9\u4F60\u8981\u5BF9${get.translation(target)}\u4F7F\u7528\u7684\u4E00\u5F20\u724C`, cards22]).set("ai", (button) => {
            const { player: player2, target: target2 } = get.event();
            return get.effect(target2, button.link, player2, player2);
          }).set("target", target).forResult();
          if (result == null ? void 0 : result.bool) {
            const next = player.useCard(result.links[0], target, false);
            await next;
            if (!bool && target.hasHistory("damage", (evt) => evt.getParent("lieyi") == next.getParent() && evt._dyinged)) {
              bool = true;
            }
            continue;
          }
        }
        if (cards3.length) {
          await player.loseToDiscardpile(cards3);
        }
        if (!bool) {
          await player.loseHp();
        }
        return;
      }
    },
    ai: {
      order(item, player) {
        return Math.max(get.order({ name: "sha" }), 2) - 0.2;
      },
      result: {
        target(player, target) {
          var cards2 = player.getExpansions("xunli");
          var effect = 0, damage = 0;
          for (var i of cards2) {
            if (player.canUse(i, target, false)) {
              effect += get.effect(target, i, player, target);
              damage += get.tag(i, "damage");
            }
          }
          if (damage >= target.hp) {
            return effect;
          }
          if (player.hp > 2 && cards2.length > 3) {
            return effect / 3;
          }
          return 0;
        }
      },
      combo: "xunli"
    }
  },
  //马日磾
  bingjie: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    check(event, player) {
      return player.maxHp > 3 && player.isDamaged() && player.hasCard(function(card) {
        return game.hasPlayer(function(current) {
          return current != player && get.attitude(player, current) < 0 && player.canUse(card, current, null, true) && get.effect(current, card, player, player) > 0;
        }) && player.hasValueTarget(card);
      }, "hs");
    },
    async content(event, trigger, player) {
      await player.loseMaxHp();
      player.addTempSkill("bingjie_effect");
      game.delayx();
    },
    subSkill: {
      effect: {
        audio: "bingjie",
        trigger: { player: "useCardToPlayered" },
        forced: true,
        charlotte: true,
        logTarget: "target",
        filter(event, player) {
          return event.target != player && (event.card.name == "sha" || get.type(event.card, null, false) == "trick") && event.target.countCards("he") > 0;
        },
        async content(event, trigger, player) {
          const result = await trigger.target.chooseToDiscard("he", true).forResult();
          if (result.bool && result.cards.length && get.color(result.cards[0], trigger.target) == get.color(trigger.card)) {
            game.log(trigger.target, "\u4E0D\u80FD\u54CD\u5E94", trigger.card);
            trigger.directHit.push(trigger.target);
          }
        },
        ai: {
          effect: {
            player_use(card, player, target) {
              if (player !== target && get.itemtype(target) === "player" && (card.name === "sha" || get.type(card, null, false) === "trick") && target.countCards("he") && !target.hasSkillTag("noh")) {
                return [1, 0, 1, -1];
              }
            }
          }
        }
      }
    }
  },
  zhengding: {
    audio: 2,
    trigger: { player: ["useCard", "respond"] },
    forced: true,
    filter(event, player) {
      if (player == _status.currentPhase) {
        return false;
      }
      if (!Array.isArray(event.respondTo)) {
        return false;
      }
      if (player == event.respondTo[0]) {
        return false;
      }
      var color = get.color(event.card);
      if (color == "none") {
        return false;
      }
      return color == get.color(event.respondTo[1]);
    },
    async content(event, trigger, player) {
      player.gainMaxHp();
      await player.recover();
    }
  },
  //孙茹
  xiecui: {
    audio: 2,
    trigger: { global: "damageBegin1" },
    filter(event, player) {
      var source = event.source;
      if (!source || source != _status.currentPhase || event.getParent().type != "card") {
        return false;
      }
      return !source.hasHistory("sourceDamage", function(evt) {
        return evt.getParent().type == "card";
      });
    },
    logTarget: "source",
    prompt2(event, player) {
      var str = "\u4EE4" + get.translation(event.player) + "\u5373\u5C06\u53D7\u5230\u7684";
      str += "" + event.num + "\u70B9";
      if (event.hasNature("linked")) {
        str += get.translation(event.nature) + "\u5C5E\u6027";
      }
      str += "\u4F24\u5BB3+1";
      if (event.source.group == "wu") {
        var cards2 = event.cards.filterInD();
        if (cards2.length) {
          str += "\uFF1B\u7136\u540E" + get.translation(event.source) + "\u83B7\u5F97" + get.translation(cards2) + "\uFF0C\u4E14\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+1";
        }
      }
      return str;
    },
    check(event, player) {
      var att = get.attitude(player, event.player);
      if (att < 0) {
        if (event.source.group != "wu" || !event.cards.filterInD().length) {
          return true;
        }
        return get.attitude(player, event.source) > 0;
      }
      return false;
    },
    async content(event, trigger, player) {
      trigger.num++;
      var source = trigger.source;
      if (source.group == "wu") {
        var cards2 = trigger.cards.filterInD();
        if (cards2.length > 0) {
          source.gain(cards2, "gain2");
          source.addMark("xiecui_effect", 1, false);
          source.addTempSkill("xiecui_effect");
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        mod: {
          maxHandcard: (player, num) => num + player.countMark("xiecui_effect")
        },
        marktext: "\u7FE0",
        onremove: true,
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" }
      }
    },
    ai: { threaten: 1.75 }
  },
  youxu: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    logTarget: "player",
    filter(event, player) {
      return event.player.countCards("h") > event.player.hp;
    },
    check(event, player) {
      if (get.attitude(player, event.player) <= 0) {
        return true;
      } else {
        return game.hasPlayer(function(current) {
          return current != event.player && current.isDamaged() && current.isMinHp() && get.attitude(player, current) > 0 && get.recoverEffect(current, player, player) > 0;
        });
      }
    },
    async content(event, trigger, player) {
      const cardResult = player == trigger.player ? await player.chooseCard("h", true, "\u8BF7\u5C55\u793A\u4E00\u5F20\u624B\u724C").forResult() : await player.choosePlayerCard(trigger.player, true, "h").forResult();
      if (!cardResult.bool) return;
      const card = cardResult.cards[0];
      var str = get.translation(player);
      if (player != trigger.player) {
        str += "\u5BF9" + get.translation(trigger.player);
      }
      str += "\u53D1\u52A8\u4E86\u3010\u5FE7\u6064\u3011";
      player.showCards(card, str);
      if (!game.hasPlayer((current) => current != trigger.player)) return;
      const targetResult = await player.chooseTarget("\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97" + get.translation(card), "\u82E5\u5176\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u5C11\uFF0C\u5219\u5176\u56DE\u590D1\u70B9\u4F53\u529B", true, function(card2, player2, target2) {
        return target2 != _status.event.getTrigger().player;
      }).set("ai", function(target2) {
        var player2 = _status.event.player, att = get.attitude(player2, target2);
        if (att < 0) {
          return 0;
        }
        if (target2.isDamaged() && target2.isMinHp && get.recoverEffect(target2, player2, player2) > 0) {
          return 4 * att;
        }
        return att;
      }).forResult();
      if (!targetResult.bool) return;
      const target = targetResult.targets[0];
      player.line(target, "green");
      target.gain(card, trigger.player, "give").giver = player;
      if (target.isMinHp()) {
        target.recover();
      }
    }
  },
  //夏侯令女
  fuping: {
    audio: 2,
    hiddenCard(player, name) {
      var list = player.getStorage("fuping").slice(0);
      list.removeArray(player.getStorage("fuping_round"));
      return list.includes(name) && player.hasCard((card) => get.type(card) != "basic", "ehs");
    },
    enable: "chooseToUse",
    locked: false,
    filter(event, player) {
      var list = player.getStorage("fuping").slice(0);
      list.removeArray(player.getStorage("fuping_round"));
      if (!list.length) {
        return false;
      }
      if (!player.hasCard((card) => get.type(card) != "basic", "ehs")) {
        return false;
      }
      for (var i of list) {
        var type = get.type2(i, false);
        if ((type == "basic" || type == "trick") && event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        var list = player.getStorage("fuping").slice(0);
        list.removeArray(player.getStorage("fuping_round"));
        var list2 = [];
        for (var i of list) {
          var type = get.type2(i, false);
          if ((type == "basic" || type == "trick") && event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) {
            list2.push([type, "", i]);
          }
        }
        return ui.create.dialog("\u6D6E\u840D", [list2, "vcard"]);
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        return _status.event.player.getUseValue({ name: button.link[2] }, null, true);
      },
      backup(links, player) {
        return {
          audio: "fuping",
          filterCard: (card) => get.type(card) != "basic",
          position: "he",
          popname: true,
          viewAs: {
            name: links[0][2]
          },
          check(card) {
            return 8 - get.value(card);
          },
          async precontent(event, trigger, player2) {
            player2.addTempSkill("fuping_round");
            player2.markAuto("fuping_round", [event.result.card.name]);
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u724C\u5F53\u505A\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528";
      }
    },
    ai: {
      order: 8,
      result: { player: 1 },
      respondSha: true,
      skillTagFilter(player) {
        var list = player.getStorage("fuping").slice(0);
        list.removeArray(player.getStorage("fuping_round"));
        return list.includes("sha");
      }
    },
    mod: {
      targetInRange(card, player, target) {
        if (!player.hasEnabledSlot()) {
          return true;
        }
      }
    },
    marktext: "\u840D",
    intro: { content: "\u5DF2\u8BB0\u5F55$" },
    group: "fuping_mark",
    subSkill: {
      mark: {
        audio: "fuping",
        trigger: { global: "useCardAfter" },
        filter(event, player) {
          return player != event.player && event.targets.includes(player) && player.hasEnabledSlot() && !player.getStorage("fuping").includes(event.card.name);
        },
        logTarget: "player",
        prompt2: (event) => "\u5E9F\u9664\u4E00\u4E2A\u88C5\u5907\u680F\u5E76\u8BB0\u5F55\u3010" + get.translation(event.card.name) + "\u3011",
        check(event, player) {
          var list = ["tao", "juedou", "guohe", "shunshou", "wuzhong", "xietianzi", "yuanjiao", "wanjian", "nanman", "huoshaolianying", "chuqibuyi", "zhujinqiyuan", "lebu", "bingliang"];
          if (!list.includes(event.card.name)) {
            return false;
          }
          if (["nanman", "wanjian"].includes(event.card.name) && !player.hasValueTarget({ name: event.card.name })) {
            return false;
          }
          var list = [3, 5, 4, 1, 2];
          for (var i of list) {
            if (player.hasEnabledSlot(i)) {
              var card = player.getEquip(i);
              if (!card || player.hasEmptySlot(i)) {
                return true;
              }
              if (get.value(card, player) <= 0) {
                return true;
              }
            }
          }
          return false;
        },
        async content(event, trigger, player) {
          player.markAuto("fuping", [trigger.card.name]);
          game.log(player, "\u8BB0\u5F55\u4E86", "#y" + get.translation(trigger.card.name));
          player.chooseToDisable().set("ai", function(event2, player2, list) {
            var list = [3, 5, 4, 1, 2];
            for (var i of list) {
              if (player2.hasEnabledSlot(i)) {
                var card = player2.getEquip(i);
                if (!card || player2.hasEmptySlot(i)) {
                  return "equip" + i;
                }
                if (get.value(card, player2) <= 0) {
                  return "equip" + i;
                }
              }
            }
            return list.randomGet();
          });
        }
      },
      backup: { audio: "fuping" },
      round: { charlotte: true, onremove: true }
    }
  },
  weilie: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countMark("weilie_used") <= player.getStorage("fuping").length + 1 && player.countCards("he") > 0 && game.hasPlayer((current) => current.isDamaged());
    },
    filterCard: true,
    position: "he",
    filterTarget: (card, player, target) => target.isDamaged(),
    check(card) {
      return 8 - get.value(card);
    },
    async content(event, trigger, player) {
      const { target, name } = event;
      player.addSkill(name + "_used");
      player.addMark(name + "_used", 1, false);
      await target.recover();
      if (target.isDamaged()) {
        await target.draw(2);
      }
    },
    onremove: true,
    ai: {
      order: 1,
      result: {
        player(player, target) {
          var eff = get.recoverEffect(target, player, player);
          if (target.getDamagedHp() > 1) {
            eff += get.effect(target, { name: "draw" }, player, player);
          }
          return eff;
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u5C40\u6E38\u620F\u5DF2\u53D1\u52A8#\u6B21\u3010\u709C\u70C8\u3011" }
      }
    }
  },
  //张瑶
  //Partly powered by 烟雨墨染
  yuanyu: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger, player) {
      let result;
      await player.draw(2);
      if (player.countCards("h") > 0 && game.hasPlayer((current) => current != player)) {
        const suits = lib.suit.slice(0);
        const cards2 = player.getExpansions("yuanyu");
        for (const i of cards2) {
          suits.remove(get.suit(i, false));
        }
        let str = "\u9009\u62E9\u4E00\u5F20\u624B\u724C\uFF0C\u4F5C\u4E3A\u201C\u6028\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF1B\u540C\u65F6\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u8BE5\u89D2\u8272\u83B7\u5F97\u3016\u6028\u8BED\u3017\u7684\u540E\u7EED\u6548\u679C\u3002";
        if (suits.length) {
          str += "\u76EE\u524D\u201C\u6028\u201D\u4E2D\u672A\u5305\u542B\u7684\u82B1\u8272\uFF1A";
          for (const i of suits) {
            str += get.translation(i);
          }
        }
        result = await player.chooseCardTarget({
          filterCard: true,
          filterTarget: lib.filter.notMe,
          position: "h",
          prompt: "\u6028\u8BED\uFF1A\u9009\u62E9\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u7684\u724C\u548C\u76EE\u6807",
          prompt2: str,
          suits,
          forced: true,
          ai1(card) {
            const val = get.value(card);
            const evt = _status.event;
            if (evt.suits.includes(get.suit(card, false))) {
              return 8 - val;
            }
            return 5 - val;
          },
          ai2(target2) {
            const player2 = _status.event.player;
            if (player2.storage.yuanyu_damage && player2.storage.yuanyu_damage.includes(target2)) {
              return 0;
            }
            return -get.attitude(player2, target2);
          }
        }).forResult();
      } else {
        return;
      }
      const target = result.targets[0];
      player.addSkill("yuanyu_damage");
      player.markAuto("yuanyu_damage", result.targets);
      player.line(target, "green");
      if (!target.storage.yuanyu_mark) {
        target.storage.yuanyu_mark = player;
        target.markSkillCharacter("yuanyu_mark", player, "\u6028\u8BED", "\u5DF2\u83B7\u5F97\u3016\u6028\u8BED\u3017\u6548\u679C");
        target.addSkill("yuanyu_mark");
      }
      const next = player.addToExpansion(result.cards, player, "give");
      next.gaintag.add("yuanyu");
      await next;
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      var cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
      player.removeSkill("yuanyu_damage");
    },
    ai: {
      order: 7,
      result: {
        player: 1
      }
    },
    subSkill: {
      mark: {
        mark: "character",
        charlotte: true,
        intro: {
          content: "\u5DF2\u83B7\u5F97\u3016\u6028\u8BED\u3017\u6548\u679C",
          onunmark: true
        }
      },
      damage: {
        trigger: { global: ["damageSource", "phaseDiscardBegin"] },
        forced: true,
        charlotte: true,
        onremove(player, skill) {
          if (player.storage[skill]) {
            for (var i of player.storage[skill]) {
              if (i.storage.yuanyu_mark == player) {
                i.unmarkSkill("yuanyu_mark");
              }
            }
          }
          delete player.storage[skill];
        },
        filter(event, player) {
          if (event.name == "damage") {
            var source = event.source;
            return source && player.getStorage("yuanyu_damage").includes(source) && source.countCards("h") > 0;
          } else {
            if (player == event.player) {
              return player.getStorage("yuanyu_damage").some(function(target) {
                return target.isIn() && target.countCards("h") > 0;
              });
            } else if (player.getStorage("yuanyu_damage").includes(event.player)) {
              return event.player.countCards("h") > 0;
            }
            return false;
          }
        },
        async content(event, trigger, player) {
          let targets;
          if (trigger.name == "phaseDiscard") {
            if (trigger.player == player) {
              targets = player.getStorage("yuanyu_damage").filter(function(target) {
                return target.isIn() && target.countCards("h") > 0;
              }).sortBySeat();
            } else {
              targets = [trigger.player];
            }
          } else {
            targets = [trigger.source];
          }
          while (targets.length) {
            const target = targets.shift();
            let count = trigger.name == "damage" ? trigger.num : 1;
            while (count > 0 && target.countCards("h") > 0) {
              count--;
              var suits = lib.suit.slice(0), cards2 = player.getExpansions("yuanyu");
              for (var i of cards2) {
                suits.remove(get.suit(i, false));
              }
              var next = target.chooseCard("h", true, "\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E" + get.translation(player) + "\u7684\u6B66\u5C06\u724C\u4E0A");
              next.set("suits", suits);
              next.set("ai", function(card) {
                get.value(card);
                var evt = _status.event;
                if (evt.suits.includes(get.suit(card, false))) {
                  return 5 - get.value(card);
                }
                return 8 - get.value(card);
              });
              if (suits.length) {
                var str = "\u76EE\u524D\u672A\u5305\u542B\u7684\u82B1\u8272\uFF1A";
                for (var i of suits) {
                  str += get.translation(i);
                }
                next.set("prompt2", str);
              }
              const result = await next.forResult();
              player.addToExpansion(result.cards, target, "give").gaintag.add("yuanyu");
              if (!player.hasSkill("yuanyu_damage")) {
                return;
              }
            }
          }
        }
      }
    }
  },
  xiyan: {
    audio: 2,
    trigger: { player: "addToExpansionAfter" },
    filter(event, player) {
      if (!event.gaintag.includes("yuanyu")) {
        return false;
      }
      var cards2 = player.getExpansions("yuanyu");
      if (cards2.length < lib.suit.length) {
        return false;
      }
      var suits = lib.suit.slice(0);
      for (var i of cards2) {
        suits.remove(get.suit(i));
        if (!suits.length) {
          return true;
        }
      }
      return false;
    },
    logTarget: () => _status.currentPhase,
    prompt2: "\u83B7\u5F97\u6240\u6709\u201C\u6028\u201D",
    check: () => true,
    async content(event, trigger, player) {
      let result;
      await player.removeSkill("yuanyu_damage");
      const cards2 = player.getExpansions("yuanyu");
      await player.gain(cards2, "gain2");
      const target = _status.currentPhase;
      if (player == target) {
        await player.addMark("xiyan_buff", 4, false);
        await player.addTempSkill("xiyan_buff");
        delete player.getStat("skill").yuanyu;
        return;
      }
      result = await player.chooseBool("\u5915\u989C\uFF1A\u662F\u5426\u4EE4" + get.translation(target) + "\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650-4\u4E14\u4E0D\u80FD\u4F7F\u7528\u57FA\u672C\u724C\uFF1F").set("ai", () => _status.event.bool).set("bool", get.attitude(player, target) < 0).forResult();
      if (!result.bool) {
        return;
      }
      const target2 = _status.currentPhase;
      await target2.addMark("xiyan_debuff", 4, false);
      await target2.addTempSkill("xiyan_debuff");
    },
    subSkill: {
      buff: {
        charlotte: true,
        mark: true,
        marktext: " + ",
        intro: {
          content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+#\u4E14\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236"
        },
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("xiyan_buff");
          },
          cardUsable(card, player) {
            return Infinity;
          }
        },
        sub: true
      },
      debuff: {
        charlotte: true,
        mark: true,
        marktext: " - ",
        intro: {
          content: "\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-#\u4E14\u4E0D\u80FD\u4F7F\u7528\u57FA\u672C\u724C"
        },
        mod: {
          maxHandcard(player, num) {
            return num - player.countMark("xiyan_debuff");
          },
          cardEnabled(card) {
            if (get.type(card) == "basic") {
              return false;
            }
          },
          cardSavable(card) {
            if (get.type(card) == "basic") {
              return false;
            }
          }
        },
        sub: true
      }
    },
    ai: {
      combo: "yuanyu"
    }
  },
  //滕胤
  chenjian: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    prompt2(event, player) {
      return "\u4EAE\u51FA\u724C\u5806\u9876\u7684" + get.cnNumber(3 + player.countMark("chenjian")) + "\u5F20\u724C\uFF0C\u7136\u540E\u6267\u884C\u4EE5\u4E0B\u4E00\u81F3\u4E24\u9879\uFF1A\u2488\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u4E0E\u4F60\u5F03\u7F6E\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\u3002\u2489\u4F7F\u7528\u5176\u4E2D\u5269\u4F59\u7684\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u6267\u884C\u4E86\u6240\u6709\u9009\u9879\uFF0C\u5219\u4F60\u83B7\u5F97\u4E00\u679A\u201C\u9648\u89C1\u201D\u5E76\u91CD\u94F8\u6240\u6709\u624B\u724C";
    },
    async content(event, trigger, player) {
      const cards2 = get.cards(3 + player.countMark("chenjian"));
      event.cards = cards2;
      await player.showCards(cards2, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u9648\u89C1\u3011");
      const list = [];
      if (player.countCards("he", (i) => {
        return lib.filter.cardDiscardable(i, player, "chenjian");
      })) {
        list.push("\u9009\u9879\u4E00");
      }
      if (event.cards.some((i) => {
        return player.hasUseTarget(i);
      })) {
        list.push("\u9009\u9879\u4E8C");
      }
      let control;
      if (list.length === 1) {
        control = list[0];
      } else if (list.length > 1) {
        const result = await player.chooseControl(list).set("choiceList", ["\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u4E0E\u4F60\u5F03\u7F6E\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C", "\u4F7F\u7528" + get.translation(event.cards) + "\u4E2D\u7684\u4E00\u5F20\u724C"]).set("prompt", "\u9648\u89C1\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", () => {
          let player2 = _status.event.player, cards3 = _status.event.getParent().cards;
          if (cards3.some((i) => {
            return player2.getUseValue(i) > 0;
          })) {
            return "\u9009\u9879\u4E8C";
          }
          return "\u9009\u9879\u4E00";
        }).forResult();
        control = result.control;
      } else {
        return;
      }
      let goon = 0;
      const choosed = control;
      if (choosed === "cancel2") {
        return;
      }
      let step = choosed === "\u9009\u9879\u4E8C" ? 6 : 3;
      let shouldEnd = false;
      while (true) {
        if (step === 3) {
          if (player.countCards("he", (i) => {
            return lib.filter.cardDiscardable(i, player, "chenjian");
          })) {
            const result = await player.chooseToDiscard("he", !goon).set("ai", function(card) {
              let evt = _status.event.getParent(), val = goon && evt.player.countMark("chenjian") < 2 ? 0 : -get.value(card), suit2 = get.suit(card);
              for (let i of evt.cards) {
                if (get.suit(i, false) == suit2) {
                  val += get.value(i, "raw");
                }
              }
              return val;
            }).set("prompt", "\u9648\u89C1\uFF1A" + (goon ? "\u662F\u5426" : "\u8BF7") + "\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97" + get.translation(event.cards) + "\u4E2D\u82B1\u8272\u4E0E\u4E4B\u76F8\u540C\u7684\u724C" + (goon ? "\uFF1F" : "")).forResult();
            if (!result.bool) {
              return;
            }
            goon++;
            const suit = get.suit(result.cards[0], player);
            const cards23 = event.cards.filter(function(i) {
              return get.suit(i, false) == suit;
            });
            if (cards23.length) {
              const targetResult = await player.chooseTarget(true, "\u9009\u62E9\u4E00\u540D\u89D2\u8272\u83B7\u5F97" + get.translation(cards23)).set("ai", function(target) {
                let att = get.attitude(_status.event.player, target);
                if (att > 0) {
                  return att + Math.max(0, 5 - target.countCards("h"));
                }
                return att;
              }).forResult();
              if (targetResult.bool) {
                const target = targetResult.targets[0];
                player.line(target, "green");
                await target.gain(cards23, "gain2");
                event.cards.removeArray(cards23);
              }
              if (choosed === "\u9009\u9879\u4E8C") {
                shouldEnd = true;
                break;
              }
              step = 6;
              continue;
            }
            if (choosed === "\u9009\u9879\u4E00") {
              step = 6;
              continue;
            }
            shouldEnd = true;
            break;
          }
          if (choosed === "\u9009\u9879\u4E00") {
            step = 6;
            continue;
          }
          return;
        }
        const cards22 = cards2.filter(function(i) {
          return player.hasUseTarget(i);
        });
        if (cards22.length) {
          const result = await player.chooseButton(["\u9648\u89C1\uFF1A" + (goon ? "\u662F\u5426" : "\u8BF7") + "\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u724C" + (goon ? "\uFF1F" : ""), cards22], !goon).set("ai", function(button) {
            return player.getUseValue(button.link);
          }).forResult();
          if (!result.bool) {
            return;
          }
          await player.chooseUseTarget(true, result.links[0], false);
          event.cards.removeArray(result.links);
          goon += 2;
          if (choosed === "\u9009\u9879\u4E8C") {
            step = 3;
            continue;
          }
          shouldEnd = true;
          break;
        }
        if (choosed === "\u9009\u9879\u4E8C") {
          step = 3;
          continue;
        }
        return;
      }
      if (shouldEnd && goon > 2) {
        if (player.countMark("chenjian") < 2) {
          player.addMark("chenjian", 1, false);
        }
        await player.recast(player.getCards("h", lib.filter.cardRecastable));
      }
    },
    marktext: "\u89C1",
    intro: { content: "\u5C55\u793A\u724C\u6570\u91CF+#" }
  },
  xixiu: {
    mod: {
      canBeDiscarded(card, player, target) {
        if (player != target && get.position(card) == "e" && target.countCards("e") == 1) {
          return false;
        }
      }
    },
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    forced: true,
    filter(event, player) {
      if (player == event.player || !player.countCards("e")) {
        return false;
      }
      var suit = get.suit(event.card, false);
      if (suit == "none") {
        return false;
      }
      return player.hasCard(function(card) {
        return get.suit(card, player) == suit;
      }, "e");
    },
    async content(event, trigger, player) {
      player.draw();
    },
    ai: {
      effect: {
        target_use(card, player, target) {
          if (typeof card == "object" && player != target) {
            var suit = get.suit(card);
            if (suit == "none") {
              return;
            }
            if (player.hasCard(function(card2) {
              return get.suit(card2, player) == suit;
            }, "e")) {
              return [1, 0.08];
            }
          }
        }
      }
    }
  },
  //张嫙
  tongli: {
    audio: 2,
    trigger: { player: "useCardToPlayered" },
    frequent: true,
    filter(event, player) {
      if (!event.isFirstTarget || event.card.storage && event.card.storage.tongli) {
        return false;
      }
      var type = get.type(event.card);
      if (type != "basic" && type != "trick") {
        return false;
      }
      var hs = player.getCards("h");
      if (!hs.length) {
        return false;
      }
      var evt = event.getParent("phaseUse");
      if (!evt || evt.player != player) {
        return false;
      }
      var num1 = player.getHistory("useCard", function(evtx) {
        if (evtx.getParent("phaseUse") != evt) {
          return false;
        }
        return !evtx.card.storage || !evtx.card.storage.tongli;
      }).length;
      if (hs.length < num1) {
        return false;
      }
      var list = [];
      for (var i of hs) {
        list.add(get.suit(i, player));
      }
      return list.length == num1;
    },
    prompt2(event, player) {
      var evt = event.getParent("phaseUse");
      var num = player.getHistory("useCard", function(evtx) {
        if (evtx.getParent("phaseUse") != evt) {
          return false;
        }
        return !evtx.card.storage || !evtx.card.storage.tongli;
      }).length;
      var str = "\u989D\u5916\u7ED3\u7B97" + get.cnNumber(num) + "\u6B21";
      if (event.card.name == "sha" && game.hasNature(event.card)) {
        str += get.translation(event.card.nature);
      }
      return str + "\u3010" + get.translation(event.card.name) + "\u3011";
    },
    check(event, player) {
      return !get.tag(event.card, "norepeat");
    },
    async content(event, trigger, player) {
      var evt = trigger.getParent("phaseUse");
      var num = player.getHistory("useCard", function(evtx) {
        if (evtx.getParent("phaseUse") != evt) {
          return false;
        }
        return true;
      }).length;
      trigger.getParent().effectCount += num;
    }
    /*subSkill:{
    	effect:{
    		trigger:{player:'useCardAfter'},
    		forced:true,
    		charlotte:true,
    		filter:function(event,player){
    			return event.tongli_effect!=undefined;
    		},
    		content:function(){
    			'step 0'
    			event.card=trigger.tongli_effect[0];
    			event.count=trigger.tongli_effect[1];
    			'step 1'
    			event.count--;
    			for(var i of trigger.targets){
    				if(!i.isIn()||!player.canUse(card,i,false)) return;
    			}
    			if(trigger.addedTarget&&!trigger.addedTarget.isIn()) return;
    			if(trigger.addedTargets&&trigger.addedTargets.length){
    				for(var i of trigger.addedTargets){
    					if(!i.isIn()) return;
    				}
    			}
    			var next=player.useCard(get.copy(card),trigger.targets,false);
    			if(trigger.addedTarget) next.addedTarget=trigger.addedTarget;
    			if(trigger.addedTargets&&trigger.addedTargets.length) next.addedTargets=trigger.addedTargets.slice(0);
    			if(event.count>0) event.redo();
    		},
    	},
    },*/
  },
  shezang: {
    audio: 2,
    round: 1,
    trigger: { global: "dying" },
    frequent: true,
    filter(event, player) {
      return event.player == player || player == _status.currentPhase;
    },
    async content(event, trigger, player) {
      var cards2 = [];
      for (var i of lib.suit) {
        var card = get.cardPile2(function(card2) {
          return get.suit(card2, false) == i;
        });
        if (card) {
          cards2.push(card);
        }
      }
      if (cards2.length) {
        player.gain(cards2, "gain2");
      }
    }
  },
  //王桃王悦
  huguan: {
    audio: 2,
    audioname: ["wangyue"],
    init(player) {
      game.addGlobalSkill("huguan_all");
    },
    trigger: { global: "useCard" },
    direct: true,
    filter(event, player) {
      if (get.color(event.card, false) != "red") {
        return false;
      }
      var evt = event.getParent("phaseUse");
      if (!evt || evt.player != event.player) {
        return false;
      }
      return event.player.getHistory("useCard", function(event2) {
        return event2.getParent("phaseUse") == evt;
      }).indexOf(event) === 0;
    },
    async content(event, trigger, player) {
      const result = await player.chooseControl(lib.suit, "cancel2").set("prompt", get.prompt("huguan", trigger.player)).set("prompt2", "\u4EE4\u67D0\u79CD\u82B1\u8272\u7684\u624B\u724C\u4E0D\u8BA1\u5165\u5176\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650").set("ai", function() {
        var player2 = _status.event.player, target = _status.event.getTrigger().player, att = get.attitude(player2, target);
        if (att <= 0) {
          if (!player2.hasSkill("yaopei") || target.isDamaged() || !player2.countCards("he") || target.needsToDiscard() - target.needsToDiscard(-target.countCards("h") / 4) > (att > -2 ? 1.6 : 1)) {
            return "cancel2";
          }
        }
        let list = lib.suit.slice(0);
        if (att <= 0 && target.getStorage("huguan_add")) {
          for (let i of target.getStorage("huguan_add")) {
            if (list.includes(i)) {
              return i;
            }
          }
        }
        list.removeArray(target.getStorage("huguan_add"));
        if (list.length) {
          return list.randomGet();
        }
        return "cancel2";
      }).forResult();
      if (result.control != "cancel2") {
        const target = trigger.player;
        player.logSkill("huguan", target);
        game.log(player, "\u9009\u62E9\u4E86", "#g" + get.translation(result.control), "\u82B1\u8272");
        target.addTempSkill("huguan_add");
        target.markAuto("huguan_add", [result.control]);
      }
    },
    subSkill: {
      add: {
        charlotte: true,
        onremove: true,
        mod: {
          ignoredHandcard(card, player) {
            if (player.getStorage("huguan_add").includes(get.suit(card, player))) {
              return true;
            }
          },
          cardDiscardable(card, player, name) {
            if (name == "phaseDiscard" && player.getStorage("huguan_add").includes(get.suit(card, player))) {
              return false;
            }
          }
        },
        intro: { content: "\u672C\u56DE\u5408$\u82B1\u8272\u7684\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650" }
      },
      all: {
        mod: {
          aiValue(player, card, num) {
            if (player && player.storage.huguan_all > 0 && get.itemtype(card) == "card" && get.color(card, player) == "red") {
              return num + player.storage.huguan_all;
            }
          }
        },
        trigger: {
          player: ["phaseUseBegin", "useCard"]
        },
        filter(event, player) {
          if (event.name === "useCard") {
            return player.storage.huguan_all;
          }
          return true;
        },
        silent: true,
        charlotte: true,
        async content(event, trigger, player) {
          let num = -157;
          if (trigger.name === "useCard") {
            player.storage.huguan_all = 0;
            return;
          }
          game.countPlayer((current) => {
            if (current.hasSkill("huguan")) {
              num = Math.max(num, get.attitude(_status.event.player, current));
            }
          }, true);
          if (num === -157) {
            game.removeGlobalSkill("huguan_all");
          } else if (num === 0) {
            player.storage.huguan_all = 6;
          } else if (num > 0) {
            player.storage.huguan_all = 9;
          }
        }
      }
    }
  },
  yaopei: {
    audio: 2,
    trigger: { global: "phaseDiscardEnd" },
    direct: true,
    filter(event, player) {
      if (player == event.player || !event.player.isIn() || !player.countSkill("huguan")) {
        return false;
      }
      var suits = [];
      event.player.getHistory("lose", function(evt) {
        if (evt.type == "discard" && evt.getParent("phaseDiscard") == event) {
          for (var i of evt.cards2) {
            suits.add(get.suit(i, evt.hs.includes(i) ? evt.player : false));
          }
        }
      });
      if (suits.length >= lib.suit.length) {
        return false;
      }
      if (_status.connectMode && player.countCards("h") > 0) {
        return true;
      }
      return player.hasCard(function(card) {
        return !suits.includes(get.suit(card));
      }, "he");
    },
    async content(event, trigger, player) {
      const suits = [];
      trigger.player.getHistory("lose", function(evt) {
        if (evt.type == "discard" && evt.getParent("phaseDiscard") == trigger) {
          for (var i of evt.cards2) {
            suits.add(get.suit(i, evt.hs.includes(i) ? evt.player : false));
          }
        }
      });
      const result = await player.chooseCardTarget({
        prompt: get.prompt("yaopei", trigger.player),
        prompt2: "\u64CD\u4F5C\u63D0\u793A\uFF1A\u9009\u62E9\u8981\u5F03\u7F6E\u7684\u724C\uFF0C\u5E76\u9009\u62E9\u6267\u884C\u6478\u724C\u9009\u9879\u7684\u89D2\u8272\uFF0C\u53E6\u4E00\u540D\u89D2\u8272\u6267\u884C\u56DE\u590D\u4F53\u529B\u7684\u9009\u9879\u3002",
        suits,
        position: "he",
        filterCard(card, player2) {
          return !_status.event.suits.includes(get.suit(card)) && lib.filter.cardDiscardable(card, player2, "yaopei");
        },
        filterTarget(card, player2, target) {
          return target == player2 || target == _status.event.getTrigger().player;
        },
        ai1(card) {
          let player2 = _status.event.player, source = _status.event.getTrigger().player;
          if (get.attitude(player2, source) > 0 && (get.recoverEffect(player2, player2, player2) > 0 || get.recoverEffect(source, player2, player2) > 0)) {
            return 12 - get.value(card);
          }
          return 8 - get.value(card);
        },
        ai2(target) {
          let player2 = _status.event.player, source = _status.event.getTrigger().player;
          let recoverer = player2 === target ? source : player2;
          if (recoverer.isHealthy()) {
            return get.attitude(player2, target);
          }
          let att = get.attitude(player2, recoverer), rec = get.recoverEffect(recoverer, player2, player2);
          if (rec > 0) {
            return Math.abs(att) + get.attitude(player2, target);
          }
          return 0;
        }
      }).forResult();
      if (result.bool) {
        const target = trigger.player;
        player.logSkill("yaopei", target);
        await player.discard(result.cards);
        if (player == result.targets[0]) {
          if (target.isDamaged() && target.hp < player.hp && (get.mode() != "identity" || player.identity != "nei")) {
            player.addExpose(0.15);
          }
          await target.recover();
          await player.draw(2);
        } else {
          if ((player.isHealthy() || player.hp > target.hp) && (get.mode() != "identity" || player.identity != "nei")) {
            player.addExpose(0.15);
          }
          await target.draw(2);
          await player.recover();
        }
      }
    },
    ai: {
      combo: "huguan"
    }
  },
  mingluan: {
    audio: 2,
    trigger: { global: "phaseJieshuBegin" },
    direct: true,
    filter(event, player) {
      const bool = game.getGlobalHistory("changeHp", (evt) => evt.getParent().name == "recover" && evt.changedHp > 0).length;
      return player != event.player && event.player.isIn() && bool && player.hasCards("he");
    },
    async content(event, trigger, player) {
      let he = player.getCards("he"), disval = 0, dis = 0, spare = 30, use = true;
      for (let i of he) {
        let val = get.value(i, player);
        if (val < 6 && get.position(i) == "h") {
          dis++;
          disval += val;
        } else if (val < spare) {
          spare = val;
        }
      }
      if (!dis) {
        dis = 1;
        disval = spare;
        spare = -1;
      }
      let draw = Math.min(trigger.player.countCards("h"), 5 + dis - player.countCards("h"));
      if (6 * draw < disval) {
        use = false;
      }
      const next = player.chooseToDiscard("he", get.prompt("mingluan"), "\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\uFF0C\u5E76\u6478\u7B49\u540C\u4E8E" + get.translation(trigger.player) + "\u624B\u724C\u6570\u7684\u724C\uFF08\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09", [1, Infinity], "allowChooseAll");
      next.set("ai", function(card) {
        let val = get.value(card, player);
        if (val < 0 && card.name !== "du") {
          return 30;
        }
        if (!_status.event.use) {
          return 0;
        }
        if (ui.selected.cards.length) {
          if (get.position(card) !== "h") {
            return 0;
          }
          return 6 - val;
        }
        if (_status.event.spare < 0 || get.position(card) === "h") {
          return 30 - val;
        }
        return 0;
      }).set("spare", spare).set("use", use);
      next.logSkill = ["mingluan", trigger.player];
      const result = await next.forResult();
      if (result.bool) {
        const num = trigger.player.countCards("h"), num2 = 5 - player.countCards("h");
        if (num > 0 && num2 > 0) {
          await player.draw(Math.min(num, num2));
        }
      }
    }
  },
  //赵嫣
  jinhui: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    manualConfirm: true,
    async content(event, trigger, player) {
      var _a;
      const cards2 = [];
      while (cards2.length < 3) {
        const card = get.cardPile2((card2) => {
          if (cards2.some((cardx) => cardx.name == card2.name)) {
            return false;
          }
          const info = get.info(card2, false);
          if (info.ai && info.ai.tag && info.ai.tag.damage) {
            return false;
          }
          return !info.notarget && (info.toself || info.singleCard || !info.selectTarget || info.selectTarget == 1);
        });
        if (card) {
          cards2.push(card);
        } else {
          break;
        }
      }
      if (!cards2.length) {
        return;
      }
      await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u9526\u7ED8\u3011`);
      await game.cardsGotoOrdering(cards2);
      if (!game.hasPlayer((current) => current !== player)) {
        return;
      }
      let result = await player.chooseTarget({
        prompt: "\u9009\u62E9\u3010\u9526\u7ED8\u3011\u7684\u76EE\u6807",
        filterTarget: lib.filter.notMe,
        forced: true,
        ai(target2) {
          const event2 = get.event();
          const cards3 = event2.getParent().cards.slice(0);
          let max_effect = 0;
          let max_effect_player = 0;
          for (const card of cards3) {
            const targetx = lib.skill.jinhui.getUsableTarget(card, target2, player);
            if (targetx) {
              const effect2 = get.effect(targetx, card, target2, target2);
              const effect3 = get.effect(targetx, card, target2, player);
              if (effect2 > max_effect) {
                max_effect = effect2;
                max_effect_player = effect3;
              }
            }
          }
          return max_effect_player;
        }
      }).forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const target = result.targets[0];
      player.line(target, "green");
      const targetCards = cards2.filter((card) => lib.skill.jinhui.getUsableTarget(card, target, player));
      if (targetCards.length) {
        if (targetCards.length == 1) {
          result = { bool: true, links: targetCards };
        } else {
          result = await target.chooseButton({
            createDialog: ["\u9009\u62E9\u6309\u201C\u9526\u7ED8\u201D\u89C4\u5219\u4F7F\u7528\u4E00\u5F20\u724C", targetCards],
            forced: true,
            ai(button) {
              const event2 = get.event();
              const player2 = get.player();
              const target2 = event2.getParent().player;
              const card = button.link;
              const targetx = lib.skill.jinhui.getUsableTarget(card, player2, target2);
              const effect = get.effect(targetx, card, player2, player2);
              const cards3 = event2.getParent().cards.slice(0);
              let effect2 = 0;
              let effect3 = 0;
              cards3.remove(button.link);
              for (const card2 of cards3) {
                const targetx2 = lib.skill.jinhui.getUsableTarget(card2, target2, player2);
                if (targetx2) {
                  effect2 += get.effect(targetx2, card2, target2, target2);
                  effect3 += get.effect(targetx2, card2, target2, player2);
                }
              }
              if (effect2 > 0) {
                effect += effect3;
              }
              return effect;
            }
          }).forResult();
        }
        if (result == null ? void 0 : result.bool) {
          const card = result.links[0];
          cards2.remove(card);
          const targetx = lib.skill.jinhui.getUsableTarget(card, target, player);
          await target.useCard({
            card,
            targets: [targetx],
            addCount: false,
            noai: true
          });
        }
      }
      const selfCards = cards2.filter((card) => lib.skill.jinhui.getUsableTarget(card, player, target));
      while (selfCards.length) {
        result = await player.chooseButton({
          createDialog: ["\u662F\u5426\u6309\u201C\u9526\u7ED8\u201D\u89C4\u5219\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u724C\uFF1F", selfCards],
          ai(button) {
            const { player: player2, target: target2 } = get.event();
            const card2 = button.link;
            const targetx2 = lib.skill.jinhui.getUsableTarget(card2, player2, target2);
            return get.effect(targetx2, card2, player2, player2);
          }
        }).set("target", target).forResult();
        if (!(result == null ? void 0 : result.bool)) {
          return;
        }
        const card = result.links[0];
        selfCards.remove(card);
        const targetx = lib.skill.jinhui.getUsableTarget(card, player, target);
        if (targetx) {
          await player.useCard({
            card,
            targets: [targetx],
            addCount: false,
            noai: true
          });
        }
      }
    },
    getUsableTarget(card, player, target) {
      const info = get.info(card, false);
      if (info.toself) {
        return player.canUse(card, player, false) ? player : false;
      }
      return (target == null ? void 0 : target.isIn()) && player.canUse(card, target, false) ? target : false;
    },
    ai: {
      order: 5,
      result: { player: 1 }
    }
  },
  qingman: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    forced: true,
    logTarget: "player",
    filter(event, player) {
      if (!event.player.isIn()) {
        return false;
      }
      var num = player.countCards("h");
      if (num >= 5) {
        return false;
      }
      var num2 = 0;
      for (var i = 1; i <= 5; i++) {
        num2 += event.player.countEmptySlot(i);
      }
      return num < num2;
    },
    async content(event, trigger, player) {
      var num2 = 0;
      for (var i = 1; i <= 5; i++) {
        num2 += trigger.player.countEmptySlot(i);
      }
      player.drawTo(num2);
    }
  },
  //何晏
  yachai: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return event.source && event.source.isIn();
    },
    logTarget: "source",
    check(event, player) {
      if (get.attitude(player, event.source) <= 0) {
        return true;
      }
      return event.source.countCards("h") < Math.sqrt(event.source.getHp());
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = trigger.source, str = get.translation(player);
      const th = target.countCards("h");
      const num = Math.ceil(th / 2);
      let result;
      if (th > 0) {
        const list = ["\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u624B\u724C\uFF0C\u7136\u540E" + str + "\u6478\u4E24\u5F20\u724C", "\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u5E76\u5C06\u5176\u4E2D\u4E00\u79CD\u82B1\u8272\u7684\u6240\u6709\u724C\u4EA4\u7ED9" + str, "\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u624B\u724C"];
        result = await target.chooseControl().set("choiceList", list).set("ai", () => get.event().idx).set(
          "idx",
          (function() {
            let att = get.sgn(get.attitude(target, player)), use = get.effect(player, { name: "draw" }, player, target) * 1.5, give = {}, discard = [];
            target.countCards("h", (i) => {
              var _a2;
              discard.add(i);
              let suit = get.suit(i, target), val = target.getUseValue(i, null, true);
              (_a2 = give[suit]) != null ? _a2 : give[suit] = 0;
              give[suit] += get.value(i);
              if (val > 1) {
                use -= Math.sqrt(Math.abs(val));
              }
            });
            discard.sort((a, b) => get.value(a) - get.value(b));
            discard = discard.slice(0, Math.min(num, discard.length)).reduce((sum, card) => sum + get.value(card), 0);
            give = att * Math.min(...Object.values(give));
            const res = [use, give, -discard];
            return res.indexOf(Math.max(...res));
          })()
        ).forResult();
      } else {
        result = { index: 0 };
      }
      switch (result == null ? void 0 : result.index) {
        case 0:
          target.addTempSkill("yachai_block");
          await player.draw(2);
          return;
        case 1: {
          await target.showHandcards();
          const map = {}, hs = target.getCards("h");
          for (const i of hs) {
            (_b = map[_a = get.suit(i, target)]) != null ? _b : map[_a] = [];
            map[get.suit(i, target)].push(i);
          }
          const list = Object.keys(map).filter((i) => lib.suit.includes(i));
          let result2;
          if (!list.length) {
            return;
          } else if (list.length == 1) {
            result2 = { control: list[0] };
          } else {
            result2 = await target.chooseControl({
              controls: list,
              prompt: "\u5C06\u4E00\u79CD\u82B1\u8272\u7684\u724C\u4EA4\u7ED9" + get.translation(player),
              choice: (() => {
                const suit = list.slice().sort((a, b) => {
                  return get.value(map[a], target) - get.value(map[b], target);
                })[0];
                return list.indexOf(suit);
              })()
            }).forResult();
          }
          if (result2 == null ? void 0 : result2.control) {
            const cards2 = map[result2.control].filter(function(card) {
              return lib.filter.canBeGained(card, player, target, "yachai");
            });
            if (cards2.length) {
              await target.give(cards2, player, "give");
            }
          }
          return;
        }
        case 2:
          await target.chooseToDiscard("h", true, num);
      }
    },
    subSkill: {
      block: {
        mark: true,
        intro: { content: "\u4E0D\u80FD\u4F7F\u7528\u624B\u724C" },
        charlotte: true,
        mod: {
          cardEnabled(card, player) {
            let hs = player.getCards("h"), cards2 = [card];
            if (Array.isArray(card.cards)) {
              cards2.addArray(card.cards);
            }
            for (let i of cards2) {
              if (hs.includes(i)) {
                return false;
              }
            }
          },
          cardSavable(card, player) {
            let hs = player.getCards("h"), cards2 = [card];
            if (Array.isArray(card.cards)) {
              cards2.addArray(card.cards);
            }
            for (let i of cards2) {
              if (hs.includes(i)) {
                return false;
              }
            }
          }
        }
      }
    }
  },
  qingtan: {
    audio: 2,
    enable: "phaseUse",
    usable: 2,
    filter(event, player) {
      return game.hasPlayer((current) => current.countCards("h") > 0);
    },
    filterTarget(card, player, target) {
      return target.countCards("h") > 0;
    },
    selectTarget: -1,
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      var _a;
      const { targets } = event;
      targets.sortBySeat();
      const next = player.chooseCardOL(targets, "\u8BF7\u9009\u62E9\u8981\u5C55\u793A\u7684\u724C", true).set("ai", function(card) {
        return -get.value(card);
      }).set("source", player);
      next.aiCard = function(target) {
        const hs = target.getCards("h");
        return { bool: true, cards: [hs.randomGet()] };
      };
      next._args.remove("glow_result");
      const result = await next.forResult();
      const listMap = /* @__PURE__ */ new Map();
      for (let i = 0; i < targets.length; i++) {
        listMap.set(result[i].cards[0], targets[i]);
      }
      const cards2 = Array.from(listMap.keys()).flat();
      await player.showCards(cards2, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u6E05\u8C08\u3011").set("customButton", (button) => {
        const target = get.owner(button.link);
        if (target) {
          game.createButtonCardsetion(`${target.getName(true)}`, button);
        }
      }).set("delay_time", 4).set("multipleShow", true);
      const list = [], map = {};
      for (const card of cards2) {
        const color = get.color(card);
        (_a = map[color]) != null ? _a : map[color] = [];
        map[color].push(card);
      }
      const dialog = ["\u6E05\u8C08\uFF1A\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u79CD\u989C\u8272\u7684\u6240\u6709\u724C"];
      for (const color of Object.keys(lib.color)) {
        if (map[color]) {
          dialog.push([
            map[color].map((card) => [card, listMap.get(card)]),
            (item, type, position, noclick, node) => {
              node = ui.create.buttonPresets.card(item[0], type, position, noclick);
              game.createButtonCardsetion(`${item[1].getName(true)}`, node);
              return node;
            }
          ]);
          list.push(color);
        }
      }
      if (list.length) {
        const result2 = await player.chooseControl(list, "cancel2").set("dialog", dialog).set("list", list).set("map", map).set("listMap", listMap).set("ai", () => {
          let max = 0, res = "cancel2";
          const { list: list2, map: map2, player: player2, listMap: listMap2 } = get.event();
          for (let color of list2) {
            let temp = 0;
            for (let card of map2[color]) {
              temp += get.value(card, player2) + get.sgn(get.attitude(player2, listMap2.get(card))) * (6 - get.value(card, listMap2.get(card)));
            }
            for (let colorx in map2) {
              if (colorx === color) {
                continue;
              }
              for (let cardx of map2[colorx]) {
                temp -= get.sgn(get.attitude(player2, listMap2.get(cardx))) * get.value(cardx, listMap2.get(cardx));
              }
            }
            if (temp > max) {
              res = color;
              max = temp;
            }
          }
          return res;
        }).forResult();
        if ((result2 == null ? void 0 : result2.control) != "cancel2") {
          const color = result2.control;
          player.chat(get.translation(color + 2));
          game.log(player, "\u9009\u62E9\u4E86", "#y" + get.translation(color + 2));
          const cards22 = cards2.filter((card) => get.color(card) == color);
          await player.gain(cards22, "give");
          const draws = cards22.map((card) => listMap.get(card));
          await game.asyncDraw(draws);
          for (let i = 0; i < cards2.length; i++) {
            if (!cards22.includes(cards2[i])) {
              await targets[i].modedDiscard(cards2[i], player);
            }
          }
          await game.delayx();
        }
      }
    },
    ai: {
      order: 7,
      result: {
        player: 0.3,
        target: -1
      }
    }
  },
  //邓芝
  jianliang: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      return !player.isMaxHandcard();
    },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt("jianliang"), "\u4EE4\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C", [1, 2]).set("ai", (target) => {
        return Math.sqrt(5 - Math.min(4, target.countCards("h"))) * get.attitude(_status.event.player, target);
      }).forResult();
      if (result.bool) {
        const targets = result.targets.sortBySeat();
        player.logSkill("jianliang", targets);
        if (targets.length == 1) {
          await targets[0].draw();
        } else {
          await game.asyncDraw(targets);
        }
      }
      game.delayx();
    }
  },
  weimeng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => get.info("weimeng").filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return player.hp > 0 && target != player && target.countGainableCards(player, "h") > 0;
    },
    async content(event, trigger, player) {
      const { target } = event;
      if (!target.countGainableCards(player, "h") || player.hp <= 0) {
        return;
      }
      let result = await player.gainPlayerCard(target, "h", true, [1, player.hp]).forResult();
      if ((result == null ? void 0 : result.bool) && target.isIn()) {
        const num = result.cards.length;
        const number1 = result.cards.reduce((num2, card) => num2 += get.number(card, player), 0);
        event.number1 = number1;
        result = await player.chooseToGive(target, "he", true, `\u5371\u76DF\uFF1A\u9009\u62E9\u4EA4\u7ED9${get.translation(target)}${get.cnNumber(num)}\u5F20\u724C`, `\uFF08\u5DF2\u5F97\u5230\u724C\u7684\u70B9\u6570\u548C\uFF1A${number1}\uFF09`, num).forResult();
        if (result == null ? void 0 : result.bool) {
          const number2 = result.cards.reduce((num2, card) => num2 += get.number(card, player), 0);
          event.number2 = number2;
          if (number1 < number2) {
            await player.draw();
          } else if (number1 > number2) {
            await player.discardPlayerCard(target, true, "hej");
          }
        }
      }
    },
    ai: {
      order: 6,
      tag: {
        lose: 1,
        loseCard: 1,
        gain: 1
      },
      result: {
        target(player, target) {
          return -Math.pow(Math.min(player.hp, target.countCards("h")), 2) / 4;
        }
      }
    }
  },
  //冯熙
  yusui: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return event.player != player && event.player.isIn() && get.color(event.card) == "black";
    },
    logTarget: "player",
    check(event, player) {
      var target = event.player;
      if (player.hp < 3 || get.attitude(player, target) > -3) {
        return false;
      }
      if (player.hp < target.hp) {
        return true;
      }
      if (Math.min(target.countCards("h") - player.countCards("h"), target.countCards("h")) > 3) {
        return true;
      }
      return false;
    },
    usable: 1,
    preHidden: true,
    async content(event, trigger, player) {
      let result;
      await player.loseHp();
      event.target = trigger.player;
      const target = event.target;
      let addIndex = 0;
      const list = [];
      const num = target.countCards("h") - player.countCards("h");
      if (num > 0 && target.countCards("h") > 0) {
        list.push("\u4EE4\u5176\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u624B\u724C");
      } else {
        addIndex++;
      }
      if (target.hp > player.hp) {
        list.push("\u4EE4\u5176\u5931\u53BB" + get.cnNumber(target.hp - player.hp) + "\u70B9\u4F53\u529B");
      }
      if (!list.length) {
        return;
      } else if (list.length == 1) {
        result = { index: 0 };
      } else {
        result = await player.chooseControl().set("choiceList", list).set("prompt", "\u4EE4" + get.translation(target) + "\u6267\u884C\u4E00\u9879").set("ai", function() {
          const player2 = _status.event.player;
          const target2 = _status.event.getParent().target;
          return target2.hp - player2.hp > Math.min(_status.event.getParent().num, target2.countCards("h")) / 2 ? 1 : 0;
        }).forResult();
      }
      if (result.index + addIndex == 0) {
        await target.chooseToDiscard(num, true, "h", "allowChooseAll");
      } else {
        await target.loseHp(target.hp - player.hp);
      }
    }
  },
  boyan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player;
    },
    async content(event, trigger, player) {
      const target = event.target;
      await target.drawTo(Math.min(5, target.maxHp));
      target.addTempSkill("boyan_block");
    },
    subSkill: {
      block: {
        mark: true,
        intro: { content: "\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C" },
        charlotte: true,
        mod: {
          cardEnabled2(card) {
            if (get.position(card) == "h") {
              return false;
            }
          }
        }
      }
    },
    ai: {
      order: (item, player) => {
        if (game.hasPlayer((cur) => {
          if (player === cur || get.attitude(player, cur) <= 0) {
            return false;
          }
          return Math.min(5, cur.maxHp) - cur.countCards("h") > 2;
        })) {
          return get.order({ name: "nanman" }, player) - 0.1;
        }
        return 10;
      },
      result: {
        target(player, target) {
          if (get.attitude(player, target) > 0) {
            return Math.max(0, Math.min(5, target.maxHp) - target.countCards("h"));
          }
          if (Math.max(0, Math.min(5, target.maxHp) - target.countCards("h")) <= 1 && target.countCards("h", "shan") && !target.hasSkillTag("respondShan", true, null, true) && player.countCards("h", function(card) {
            return get.tag(card, "respondShan") && player.getUseValue(card, null, true) > 0 && get.effect(target, card, player, player) > 0;
          })) {
            return -2;
          }
        }
      }
    }
  },
  //祢衡
  rekuangcai: {
    audio: 2,
    forced: true,
    trigger: { player: "phaseDiscardBegin" },
    filter(event, player) {
      return !player.getHistory("useCard").length || !player.getHistory("sourceDamage").length;
    },
    async content(event, trigger, player) {
      lib.skill.rekuangcai.change(player, player.getHistory("useCard").length ? -1 : 1);
    },
    mod: {
      targetInRange(card, player) {
        if (player == _status.currentPhase) {
          return true;
        }
      },
      cardUsable(card, player) {
        if (player == _status.currentPhase) {
          return Infinity;
        }
      }
    },
    change(player, num) {
      if (typeof player.storage.rekuangcai_change != "number") {
        player.storage.rekuangcai_change = 0;
      }
      player.storage.rekuangcai_change += num;
      player.addSkill("rekuangcai_change");
    },
    group: "rekuangcai_draw",
    subSkill: {
      draw: {
        audio: "rekuangcai",
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        filter(event, player) {
          return player.getHistory("sourceDamage").length > 0;
        },
        async content(event, trigger, player) {
          player.draw(Math.min(5, player.getStat("damage")));
        }
      },
      change: {
        mod: {
          maxHandcard(player, num) {
            if (typeof player.storage.rekuangcai_change == "number") {
              return num + player.storage.rekuangcai_change;
            }
          }
        },
        charlotte: true,
        mark: true,
        intro: {
          content: (num) => "\u624B\u724C\u4E0A\u9650" + (num < 0 ? "" : "+") + num
        }
      }
    }
  },
  reshejian: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      if (player == event.player || event.targets.length != 1) {
        return false;
      }
      return event.player.isIn() && player.countCards("h") >= 2;
    },
    usable: 2,
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard("h", [2, Infinity], get.prompt(event.skill, trigger.player), '<div class="text center">\u5F03\u7F6E\u81F3\u5C11\u4E24\u5F20\u624B\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u9879\uFF1A<br>\u2488\u5F03\u7F6E\u5176\u7B49\u91CF\u7684\u724C\u3002\u2489\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002</div>', "allowChooseAll").set("ai", function(card) {
        if (_status.event.goon && ui.selected.cards.length < 2) {
          return 5.6 - get.value(card);
        }
        return 0;
      }).set(
        "goon",
        (function() {
          var target = trigger.player;
          if (get.attitude(player, target) >= 0) {
            return false;
          }
          if (get.damageEffect(target, player, player) > 0) {
            return true;
          }
          if (target.countCards("he", function(card) {
            return get.value(card, target) > 6;
          }) >= 2) {
            return true;
          }
          return false;
        })()
      ).set("chooseonly", true).forResult();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const {
        cards: cards2,
        targets: [target]
      } = event;
      await player.discard(cards2);
      const num = cards2.length;
      let result;
      if (!target.isIn()) {
        return;
      } else if (!target.countDiscardableCards(player, "he")) {
        result = { index: 1 };
      } else {
        result = await player.chooseControl().set("choiceList", ["\u5F03\u7F6E" + get.translation(target) + "\u7684" + get.cnNumber(num) + "\u5F20\u724C", "\u5BF9" + get.translation(target) + "\u9020\u62101\u70B9\u4F24\u5BB3"]).set("ai", function() {
          const player2 = _status.event.player;
          const eff0 = get.effect(target, { name: "guohe_copy2" }, player2, player2) * Math.min(1.7, target.countCards("he"));
          const eff1 = get.damageEffect(target, player2, player2);
          return eff0 > eff1 ? 0 : 1;
        }).forResult();
      }
      if ((result == null ? void 0 : result.index) == 0) {
        await player.discardPlayerCard(target, num, true, "he", "allowChooseAll");
      } else if ((result == null ? void 0 : result.index) == 1) {
        await target.damage();
      }
    }
  },
  //陈登
  refuyuan: {
    audio: 2,
    trigger: { global: "useCardToTargeted" },
    logTarget: "target",
    filter(event, player) {
      return event.card.name == "sha" && event.target.isIn() && !game.hasPlayer2(function(current) {
        return current.hasHistory("useCard", function(evt) {
          return evt.card != event.card && get.color(evt.card, false) == "red" && evt.targets && evt.targets.includes(event.target);
        });
      });
    },
    check(event, player) {
      return get.attitude(player, event.target) > 0;
    },
    async content(event, trigger, player) {
      trigger.target.draw();
    }
  },
  reyingshui: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("he") > 0 && game.hasPlayer((current) => player.inRange(current));
    },
    position: "he",
    filterCard: true,
    filterTarget(card, player, target) {
      return player.inRange(target);
    },
    discard: false,
    lose: false,
    delay: false,
    check(card) {
      if (get.type(card) == "equip") {
        return 3 - get.value(card);
      }
      return 6.5 - get.value(card);
    },
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      await player.give(cards2, target);
      const next = target.chooseCard("he", [2, Infinity], "\u4EA4\u7ED9" + get.translation(player) + "\u81F3\u5C11\u4E24\u5F20\u88C5\u5907\u724C\uFF0C\u5426\u5219\u53D7\u52301\u70B9\u4F24\u5BB3", { type: "equip" }, "allowChooseAll");
      if (get.damageEffect(target, player, target) >= 0) {
        next.set("ai", () => -1);
      } else {
        next.set("ai", (card) => ui.selected.cards.length < 2 ? 6 - get.value(card) : 0);
      }
      const result = await next.forResult();
      if (result.bool) {
        await target.give(result.cards, player);
      } else {
        await target.damage("nocard");
      }
    },
    ai: {
      order: 5,
      tag: {
        damage: 0.5
      },
      result: {
        target: -1.5
      }
    }
  },
  rewangzu: {
    audio: 2,
    trigger: { player: "damageBegin1" },
    filter(event, player) {
      return event.source && player != event.source && player.hasCard((card) => lib.filter.cardDiscardable(card, player, "rewangzu"), "h");
    },
    usable: 1,
    async cost(event, trigger, player) {
      var num = player.getFriends().length;
      if (!game.hasPlayer(function(current) {
        return current != player && current.getFriends().length > num;
      })) {
        event.result = await player.chooseToDiscard("h", get.prompt(event.skill), "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u4EE4\u4F24\u5BB3-1", "chooseonly").set("ai", function(card) {
          return 7 - get.value(card);
        }).forResult();
      } else {
        event.result = await player.chooseBool(get.prompt(event.skill), "\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u4EE4\u4F24\u5BB3-1").forResult();
      }
    },
    async content(event, trigger, player) {
      if (!event.cards || !event.cards.length) {
        const cards2 = player.getCards("h", (card) => lib.filter.cardDiscardable(card, player, "rewangzu"));
        if (cards2.length) {
          await player.discard(cards2.randomGet());
        }
      } else {
        await player.discard(event.cards);
      }
      trigger.num--;
    }
  },
  //万年公主
  zhenge: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    direct: true,
    async content(event, trigger, player) {
      const targetResult = await player.chooseTarget(get.prompt("zhenge"), "\u4EE4\u4E00\u540D\u89D2\u8272\u7684\u653B\u51FB\u8303\u56F4+1").set("ai", function(target2) {
        var player2 = _status.event.player, att = get.attitude(player2, target2);
        if (att > 0) {
          if (!target2.hasMark("zhenge_effect")) {
            att *= 1.5;
          }
          if (!game.hasPlayer(function(current) {
            return get.distance(target2, current, "attack") > 2;
          })) {
            const usf = Math.max(
              ...game.filterPlayer().map((current) => {
                if (target2.canUse("sha", current, false)) {
                  return get.effect(current, { name: "sha" }, target2, player2);
                }
                return 0;
              })
            );
            return att + usf;
          }
          return att;
        }
        return 0;
      }).forResult();
      if (!targetResult.bool) return;
      const target = targetResult.targets[0];
      player.logSkill("zhenge", target);
      target.addSkill("zhenge_effect");
      if (target.countMark("zhenge_effect") < 5) {
        target.addMark("zhenge_effect", 1, false);
      }
      if (!game.hasPlayer((current) => {
        return current != target && !target.inRange(current);
      })) {
        const shaTargetResult = await player.chooseTarget("\u662F\u5426\u4EE4" + get.translation(target) + "\u89C6\u4E3A\u5BF9\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\uFF1F", function(card, player2, target2) {
          return _status.event.source.canUse("sha", target2);
        }).set("source", target).set("ai", function(target2) {
          var evt = _status.event;
          return get.effect(target2, { name: "sha" }, evt.source, evt.player);
        }).forResult();
        if (shaTargetResult.bool) {
          await target.useCard({ name: "sha", isCard: true }, shaTargetResult.targets[0], false);
        }
        await game.delayx();
        return;
      }
      await game.delayx();
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        mod: {
          attackRange(player, num) {
            return num + player.countMark("zhenge_effect");
          }
        },
        intro: { content: "\u653B\u51FB\u8303\u56F4+#" }
      }
    }
  },
  xinghan: {
    audio: 2,
    init(player) {
      player.addSkill("xinghan_count");
    },
    onremove(player) {
      player.removeSkill("xinghan_count");
    },
    trigger: { global: "damageSource" },
    forced: true,
    filter(event, player) {
      return event.card && event.card == player.storage.xinghan_temp && event.source && event.source.hasMark("zhenge_effect");
    },
    logTarget: "source",
    async content(event, trigger, player) {
      player.draw(player.isMaxHandcard(true) ? 1 : Math.min(5, trigger.source.getAttackRange()));
    },
    subSkill: {
      count: {
        trigger: { global: "useCard1" },
        forced: true,
        charlotte: true,
        popup: false,
        firstDo: true,
        filter(event, player) {
          return event.card.name == "sha" && !game.hasPlayer2(function(current) {
            return current.hasHistory("useCard", function(evt) {
              return evt != event && evt.card.name == "sha";
            });
          });
        },
        async content(event, trigger, player) {
          player.addTempSkill("xinghan_temp");
          player.storage.xinghan_temp = trigger.card;
        }
      },
      temp: { onremove: true }
    },
    ai: { combo: "zhenge" }
  },
  //荀谌
  refenglve: {
    audio: 2,
    enable: "phaseUse",
    usable(skill, player) {
      return 1 + player.countMark("refenglve_add");
    },
    filter(event, player) {
      return player.countCards("h") > 0 && !player.hasSkillTag("noCompareSource") && game.hasPlayer(function(current) {
        return current != player && current.countCards("h") > 0 && !current.hasSkillTag("noCompareTarget");
      });
    },
    filterTarget(card, player, target) {
      return target != player && target.countCards("h") > 0 && !target.hasSkillTag("noCompareTarget");
    },
    async content(event, trigger, player) {
      const { target } = event;
      let result;
      result = await player.chooseToCompare(target).forResult();
      if (result.bool) {
        if (!target.countCards("hej")) {
          return;
        } else {
          await player.gainPlayerCard(target, true, "hej", 2, "\u83B7\u5F97" + get.translation(target) + "\u533A\u57DF\u91CC\u7684\u4E24\u5F20\u724C");
        }
      } else if (result.tie) {
        player.addTempSkill(event.name + "_add", "phaseUseAfter");
        player.addMark(event.name + "_add", 1, false);
        if (get.position(result.player, true) == "d") {
          await player.gain(result.player, "gain2");
        }
      } else {
        if (get.position(result.player, true) == "d") {
          await target.gain(result.player, "gain2");
        }
      }
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          if (!player.hasCard(function(card) {
            if (get.position(card) != "h") {
              return false;
            }
            var val = get.value(card);
            if (val < 0) {
              return true;
            }
            if (val <= 5) {
              return card.number >= 11;
            }
            if (val <= 6) {
              return card.number >= 13;
            }
            return false;
          })) {
            return 0;
          }
          return -Math.sqrt(1 + target.countCards("he")) / (1 + target.countCards("j"));
        }
      }
    },
    subSkill: {
      add: {
        charlotte: true,
        onremove: true
      }
    }
  },
  anyong: {
    audio: 2,
    trigger: { global: "damageSource" },
    direct: true,
    filter(event, player) {
      return event.source && event.source == _status.currentPhase && event.num == 1 && // event.player != event.source &&
      event.player.isIn() && player.countCards("he") > 0 && event.source.getHistory("sourceDamage", function(evt) {
        return evt.player != event.source;
      }).indexOf(event) == 0;
    },
    async content(event, trigger, player) {
      const result = await player.chooseToDiscard("he", get.prompt("anyong", trigger.player), "\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3").set("goon", get.damageEffect(trigger.player, player, player) > 0).set("ai", function(card) {
        if (_status.event.goon) {
          return 7 - get.value(card);
        }
        return 0;
      }).set("logSkill", ["anyong", trigger.player]).forResult();
      if (result.bool) {
        await trigger.player.damage();
      }
    }
  },
  //刘永
  zhuning: {
    audio: 2,
    enable: "phaseUse",
    usable(skill, player) {
      return 1 + (player.hasSkill(skill + "_rewrite", null, null, false) ? 1 : 0);
    },
    filter(event, player) {
      return player.countCards("he") && game.hasPlayer((current) => player != current);
    },
    filterCard: true,
    position: "he",
    filterTarget: lib.filter.notMe,
    selectCard: [1, Infinity],
    delay: false,
    lose: false,
    discard: false,
    allowChooseAll: true,
    check(card) {
      if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
        return 0;
      }
      if (!ui.selected.cards.length && card.name == "du") {
        return 20;
      }
      var player = get.owner(card);
      if (ui.selected.cards.length >= Math.max(1, player.countCards("h") - player.hp)) {
        return 0;
      }
      return 10 - get.value(card);
    },
    async content(event, trigger, player) {
      var _a;
      const { cards: cards2, target } = event;
      const next = player.give(cards2, target);
      next.gaintag.add("fengxiang_tag");
      await next;
      const list = get.inpileVCardList((info) => {
        const card = { name: info[2], nature: info[3], isCard: true };
        if (!["basic", "trick"].includes(get.type(info[2])) || !get.tag(card, "damage")) {
          return false;
        }
        return player.hasUseTarget(card);
      });
      if (!list.length) {
        return;
      }
      const result = await player.chooseButton(["\u662F\u5426\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u4F24\u5BB3\u724C\uFF1F", [list, "vcard"]]).set("ai", (button) => {
        return get.player().getUseValue({ name: button.link[2], nature: button.link[3] });
      }).forResult();
      if (!((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length)) {
        return;
      }
      await player.chooseUseTarget({ name: result.links[0][2], nature: result.links[0][3], isCard: true }, true, false);
      if (!player.hasHistory("sourceDamage", (evt) => {
        if (!evt.card) {
          return false;
        }
        const evtx = evt.getParent("useCard");
        return evtx.card == evt.card && evtx.getParent(2) == event;
      })) {
        player.addTempSkill(event.name + "_rewrite", "phaseAnyAfter");
      }
    },
    subSkill: { rewrite: { charlotte: true } },
    ai: {
      fireAttack: true,
      order: 4,
      result: {
        target(player, target) {
          if (target.hasSkillTag("nogain")) {
            return 0;
          }
          if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
            if (target.hasSkillTag("nodu")) {
              return 0;
            }
            return -10;
          }
          if (target.hasJudge("lebu")) {
            return 0;
          }
          var nh = target.countCards("h");
          var np = player.countCards("h");
          if (player.hp == player.maxHp || player.countCards("h") <= 1) {
            if (nh >= np - 1 && np <= player.hp && !target.hasSkill("haoshi")) {
              return 0;
            }
          }
          return Math.max(1, 5 - nh);
        }
      }
    }
  },
  fengxiang: {
    getMax(event) {
      var max = 0, max2 = null, players = game.filterPlayer();
      for (var current of players) {
        var num = 0, cards2 = current.getCards("h", function(card) {
          return card.hasGaintag("fengxiang_tag");
        });
        if (event) {
          if (event.name == "gain" && event.gaintag.includes("fengxiang_tag")) {
            cards2.removeArray(event.cards);
          }
          var evt = event.getl(current);
          if (evt && evt.gaintag_map) {
            for (var i in evt.gaintag_map) {
              if (evt.gaintag_map[i].includes("fengxiang_tag")) {
                num++;
              }
            }
          }
        }
        num += cards2.length;
        if (num > max) {
          max = num;
          max2 = current;
        } else if (num == max) {
          max2 = null;
        }
      }
      return max2;
    },
    audio: 2,
    init(player) {
      game.addGlobalSkill("fengxiang_use");
    },
    onremove(player) {
      if (!game.hasPlayer((current) => current.hasSkill("fengxiang", null, null, false), true)) {
        game.removeGlobalSkill("fengxiang_use");
      }
    },
    trigger: { player: "damageEnd" },
    forced: true,
    filter(event, player) {
      var target = lib.skill.fengxiang.getMax();
      return !target || target.isDamaged();
    },
    logTarget(event, player) {
      return lib.skill.fengxiang.getMax() || player;
    },
    async content(event, trigger, player) {
      var target = lib.skill.fengxiang.getMax();
      if (target) {
        target.recover();
      } else {
        player.draw();
      }
    },
    group: "fengxiang_draw",
    subSkill: {
      draw: {
        audio: "fengxiang",
        trigger: {
          global: ["equipAfter", "addJudgeAfter", "loseAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        forced: true,
        filter(event, player) {
          if (event.name == "lose" && event.getlx === false) {
            return false;
          }
          return lib.skill.fengxiang.getMax() != lib.skill.fengxiang.getMax(event);
        },
        async content(event, trigger, player) {
          if (trigger.delay === false) {
            game.delayx();
          }
          player.draw();
        }
      },
      use: {
        mod: {
          aiOrder(player, card, num) {
            if (num > 0 && get.itemtype(card) === "card" && card.hasGaintag("fengxiang_tag") && game.hasPlayer((current) => {
              return current.hasSkill("fengxiang") && get.attitude(player, current) > 0;
            })) {
              return num + 10;
            }
          }
        },
        trigger: { player: "dieAfter" },
        filter(event, player) {
          return !game.hasPlayer((current) => current.hasSkill("fengxiang", null, null, false), true);
        },
        silent: true,
        forceDie: true,
        charlotte: true,
        async content(event, trigger, player) {
          game.removeGlobalSkill("fengxiang_use");
        }
      }
    }
  },
  //阚泽
  rekuanshi: {
    audio: "kuanshi",
    trigger: { player: "phaseJieshuBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => {
        let att = get.attitude(get.player(), target);
        if (target.hp < 3) {
          att /= 1.5;
        }
        return att;
      }).forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      player.addTempSkill(event.name + "_effect", { player: "phaseBegin" });
      player.markAuto(event.name + "_effect", [target]);
      await game.delayx();
    },
    subSkill: {
      effect: {
        charlotte: true,
        audio: "kuanshi",
        onremove: true,
        intro: { content: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53$\u4E8E\u4E00\u56DE\u5408\u5185\u53D7\u5230\u7B2C2\u70B9\u4F24\u5BB3\u540E\uFF0C\u5176\u56DE\u590D1\u70B9\u4F53\u529B\u3002" },
        trigger: { global: "damageEnd" },
        filter(event, player) {
          if (!player.getStorage("rekuanshi_effect").includes(event.player) || event.player.isHealthy()) {
            return false;
          }
          let history = event.player.getHistory("damage", null, event), num = 0;
          for (const evt of history) {
            if (evt.rekuanshi) {
              return false;
            }
            num += evt.num;
          }
          return num > 1 && num - event.num < 2;
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          trigger.rekuanshi = true;
          await trigger.player.recover();
        }
      }
    }
  },
  //吕玲绮
  guowu: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    frequent: true,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    preHidden: true,
    async content(event, trigger, player) {
      const hs = player.getCards("h");
      await player.showCards(hs, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u5E3C\u6B66\u3011");
      const list = [];
      for (const c of hs) {
        list.add(get.type2(c, player));
        if (list.length >= 3) {
          break;
        }
      }
      if (list.length >= 1) {
        const card = get.discardPile((i) => i.name == "sha");
        if (card) {
          await player.gain(card, "gain2");
        }
      }
      if (list.length >= 2) {
        player.addTempSkill("guowu_dist", "phaseUseAfter");
      }
      if (list.length >= 3) {
        player.addTempSkill("guowu_add", "phaseUseAfter");
      }
    },
    subSkill: {
      dist: {
        charlotte: true,
        mod: { targetInRange: () => true }
      },
      used: { charlotte: true },
      add: {
        audio: "guowu",
        charlotte: true,
        trigger: { player: "useCard1" },
        direct: true,
        filter(event, player) {
          var info = get.info(event.card, false);
          if (info.allowMultiple == false) {
            return false;
          }
          if (event.card.name != "sha" && (info.type != "trick" || get.mode() == "guozhan" || player.hasSkill("guowu_used"))) {
            return false;
          }
          if (event.targets && !info.multitarget) {
            if (game.hasPlayer(function(current) {
              return !event.targets.includes(current) && lib.filter.targetEnabled2(event.card, player, current) && lib.filter.targetInRange(event.card, player, current);
            })) {
              return true;
            }
          }
          return false;
        },
        async content(event, trigger, player) {
          let result;
          const num = game.countPlayer((current) => {
            return !trigger.targets.includes(current) && lib.filter.targetEnabled2(trigger.card, player, current) && lib.filter.targetInRange(trigger.card, player, current);
          });
          result = await player.chooseTarget("\u5E3C\u6B66\uFF1A\u662F\u5426\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0" + (num > 1 ? "\u81F3\u591A\u4E24\u4E2A" : "\u4E00\u4E2A") + "\u76EE\u6807\uFF1F", [1, Math.min(2, num)], function(card, player2, target) {
            const trigger2 = _status.event.getTrigger();
            card = trigger2.card;
            return !trigger2.targets.includes(target) && lib.filter.targetEnabled2(card, player2, target) && lib.filter.targetInRange(card, player2, target);
          }).set("ai", function(target) {
            const player2 = _status.event.player;
            const card = _status.event.getTrigger().card;
            return get.effect(target, card, player2, player2);
          }).forResult();
          if (!result.bool) {
            return;
          }
          if (player != game.me && !player.isOnline()) {
            await game.delayx();
          }
          const targets = result.targets.sortBySeat();
          player.logSkill("guowu_add", targets);
          trigger.targets.addArray(targets);
          if (get.mode() == "guozhan") {
            player.addTempSkill("guowu_used", "phaseUseAfter");
          }
        }
      }
    }
  },
  zhuangrong: {
    derivation: ["llqshenwei", "wushuang"],
    audio: 2,
    trigger: { global: "phaseEnd" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return player.hp == 1 || player.countCards("h") == 1;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      if (player.maxHp > player.hp) {
        await player.recover(player.maxHp - player.hp);
      }
      await player.drawTo(Math.min(5, player.maxHp));
      await player.addSkills(["llqshenwei", "wushuang"]);
    }
  },
  llqshenwei: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    forced: true,
    filter: (event) => !event.numFixed,
    async content(event, trigger, player) {
      trigger.num += 2;
    },
    mod: {
      maxHandcard: (player, num) => num + 2
    }
  },
  cuijian: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => lib.skill.cuijian.filterTarget(null, player, current));
    },
    filterTarget(card, player, target) {
      return target != player && target.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const { target } = event;
      let result;
      let num;
      const hs = target.getCards("h", "shan");
      if (hs.length) {
        hs.addArray(target.getCards("he", (card) => get.subtype(card) == "equip2"));
        await player.gain(hs, target, "give", "bySelf");
        if (player.hasMark("zhtongyuan_basic")) {
          return;
        } else {
          num = hs.length;
          event.num = num;
        }
      } else {
        if (player.hasMark("zhtongyuan_trick")) {
          await player.draw(2);
        }
        return;
      }
      const hs2 = player.getCards("he");
      if (!hs2.length || !target.isIn()) {
        return;
      } else if (hs2.length <= num) {
        result = { bool: true, cards: hs2 };
      } else {
        result = await player.chooseCard("he", true, "\u9009\u62E9\u4EA4\u7ED9" + get.translation(target) + get.cnNumber(num) + "\u5F20\u724C", num).forResult();
      }
      if (result.bool && result.cards && result.cards.length) {
        await player.give(result.cards, target);
      }
    },
    ai: {
      order: 4,
      result: {
        player(player, target) {
          if (!target.countCards("h", "shan")) {
            return player.hasMark("zhtongyuan_trick") ? 2 : 0;
          }
          return 0;
        },
        target(player, target) {
          if (target.countCards("h", "shan")) {
            var num = -target.countCards("h") / 2;
            var card = target.getEquip(2);
            if (card) {
              num -= get.value(card, target) / 2;
            }
            return num;
          }
          return -0.01;
        }
      }
    }
  },
  tongyuan: { audio: 2 },
  zhtongyuan: {
    audio: "tongyuan",
    trigger: { player: ["useCardAfter", "respondAfter"] },
    forced: true,
    filter(event, player) {
      var type = get.type2(event.card, false);
      return (type == "basic" || type == "trick") && get.color(event.card, false) == "red" && !player.hasMark("zhtongyuan_" + type);
    },
    async content(event, trigger, player) {
      var type = get.type2(trigger.card, false);
      if (!player.hasMark("zhtongyuan_" + type)) {
        player.addMark("zhtongyuan_" + type, 1, false);
        game.log(player, "\u4FEE\u6539\u4E86\u6280\u80FD", "#g\u3010\u6467\u575A\u3011");
      }
    },
    group: ["zhtongyuan_basic", "zhtongyuan_trick"],
    subSkill: {
      basic: {
        trigger: { player: "useCard2" },
        direct: true,
        locked: true,
        filter(event, player) {
          if (!player.hasMark("zhtongyuan_basic") || !player.hasMark("zhtongyuan_trick")) {
            return false;
          }
          var card = event.card;
          if (get.color(card, false) != "red" || get.type(card, null, false) != "basic") {
            return false;
          }
          var info = get.info(card);
          if (info.allowMultiple == false) {
            return false;
          }
          if (event.targets && !info.multitarget) {
            if (game.hasPlayer(function(current) {
              return !event.targets.includes(current) && lib.filter.targetEnabled2(card, player, current);
            })) {
              return true;
            }
          }
          return false;
        },
        async content(event, trigger, player) {
          let result;
          const prompt2 = "\u4E3A" + get.translation(trigger.card) + "\u589E\u52A0\u4E00\u4E2A\u76EE\u6807";
          result = await player.chooseTarget(get.prompt("zhtongyuan"), (card, currentPlayer, target) => {
            return !trigger.targets.includes(target) && lib.filter.targetEnabled2(trigger.card, currentPlayer, target);
          }).set("prompt2", prompt2).set("ai", (target) => get.effect(target, trigger.card, player, player)).set("card", trigger.card).set("targets", trigger.targets).forResult();
          if (!result.bool) {
            return;
          }
          if (!event.isMine() && !event.isOnline()) {
            game.delayx();
          }
          event.targets = result.targets;
          if (event.targets) {
            player.logSkill("zhtongyuan", event.targets);
            trigger.targets.addArray(event.targets);
          }
        }
      },
      trick: {
        audio: "zhtongyuan",
        trigger: { player: "useCard" },
        forced: true,
        filter(event, player) {
          if (!player.hasMark("zhtongyuan_basic") || !player.hasMark("zhtongyuan_trick")) {
            return false;
          }
          var card = event.card;
          return get.color(card, false) == "red" && get.type(card, null, false) == "trick";
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.filterPlayer());
          game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        }
      }
    },
    ai: {
      combo: "zhtongyuan"
    }
  },
  //陆郁生
  zhente: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    logTarget: "player",
    usable: 1,
    preHidden: true,
    filter(event, player) {
      var color = get.color(event.card);
      if (player == event.player || event.player.isDead() || color == "none" || get.mode() == "guozhan" && color != "black") {
        return false;
      }
      var type = get.type(event.card);
      return type == "basic" || type == "trick";
    },
    check(event, player) {
      return !event.excluded.includes(player) && get.effect(player, event.card, event.player, player) < 0;
    },
    async content(event, trigger, player) {
      const result = await trigger.player.chooseControl().set("choiceList", ["\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u4F7F\u7528" + get.translation(get.color(trigger.card)) + "\u724C", "\u4EE4" + get.translation(trigger.card) + "\u5BF9" + get.translation(player) + "\u65E0\u6548"]).set("prompt", get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u8D1E\u7279\u3011\uFF0C\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", function() {
        var player2 = _status.event.player;
        var target = _status.event.getParent().player;
        var card = _status.event.getTrigger().card, color = get.color(card);
        if (get.effect(target, card, player2, player2) <= 0) {
          return 1;
        }
        var hs = player2.countCards("h", function(card2) {
          return get.color(card2, player2) == color && player2.hasValueTarget(card2, null, true);
        });
        if (!hs.length) {
          return 0;
        }
        if (hs > 1) {
          return 1;
        }
        return Math.random() > 0.5 ? 0 : 1;
      }).forResult();
      if (result.index == 0) {
        trigger.player.addTempSkill("zhente2");
        trigger.player.storage.zhente2.add(get.color(trigger.card));
        trigger.player.markSkill("zhente2");
      } else {
        trigger.excluded.add(player);
      }
    }
  },
  zhente2: {
    mod: {
      cardEnabled(card, player) {
        const color = get.color(card);
        if (color != "unsure" && player.getStorage("zhente2").includes(color)) {
          return false;
        }
      },
      cardSavable(card, player) {
        const color = get.color(card);
        if (color != "unsure" && player.getStorage("zhente2").includes(color)) {
          return false;
        }
      }
    },
    charlotte: true,
    onremove: true,
    init(player, skill) {
      if (!player.storage[skill]) {
        player.storage[skill] = [];
      }
    },
    intro: { content: "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528$\u724C" }
  },
  zhiwei: {
    audio: 2,
    trigger: {
      player: ["enterGame", "showCharacterAfter", "phaseZhunbeiBegin"],
      global: ["phaseBefore"]
    },
    direct: true,
    filter(event, player, name) {
      if (player.hasSkill("zhiwei2")) {
        return false;
      }
      if (!game.hasPlayer((current) => current != player)) {
        return false;
      }
      if (get.mode() == "guozhan") {
        return event.name == "showCharacter" && event.toShow.some((name2) => {
          return get.character(name2, 3).includes("zhiwei");
        });
      }
      return event.name != "showCharacter" && (name != "phaseBefore" || game.phaseNumber == 0);
    },
    async content(event, trigger, player) {
      let result;
      result = await player.chooseTarget("\u8BF7\u9009\u62E9\u3010\u81F3\u5FAE\u3011\u7684\u76EE\u6807", "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u8BE5\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u3002\u4F60\u5F03\u724C\u9636\u6BB5\u5F03\u7F6E\u7684\u724C\u5747\u88AB\u8BE5\u89D2\u8272\u83B7\u5F97\u3002", true, lib.filter.notMe).set("ai", (target) => {
        const att = get.attitude(_status.event.player, target);
        if (att > 0) {
          return 1 + att;
        }
        return Math.random();
      }).forResult();
      if (result.bool) {
        const target = result.targets[0];
        player.logSkill("zhiwei", target);
        player.storage.zhiwei2 = target;
        player.addSkill("zhiwei2");
      }
    }
  },
  zhiwei2: {
    group: ["zhiwei2_draw", "zhiwei2_discard", "zhiwei2_gain", "zhiwei2_clear"],
    charlotte: true,
    onremove: true,
    mark: "character",
    sourceSkill: "zhiwei",
    intro: {
      content: "$\u9020\u6210\u4F24\u5BB3\u540E\u4F60\u6478\u4E00\u5F20\u724C\uFF1B$\u53D7\u5230\u4F24\u5BB3\u540E\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\uFF1B\u4F60\u4E8E\u5F03\u724C\u9636\u6BB5\u5F03\u7F6E\u724C\u540E\u4EA4\u7ED9$"
    },
    subSkill: {
      draw: {
        audio: "zhiwei",
        trigger: { global: "damageSource" },
        forced: true,
        filter(event, player) {
          return event.source == player.storage.zhiwei2;
        },
        logTarget: "source",
        async content(event, trigger, player) {
          player.draw();
        }
      },
      discard: {
        audio: "zhiwei",
        trigger: { global: "damageEnd" },
        forced: true,
        filter(event, player) {
          return event.player == player.storage.zhiwei2 && player.countCards("h", function(card) {
            return lib.filter.cardDiscardable(card, player, "zhiwei2_discard");
          });
        },
        logTarget: "player",
        async content(event, trigger, player) {
          player.discard(
            player.getCards("h", function(card) {
              return lib.filter.cardDiscardable(card, player, "zhiwei2_discard");
            }).randomGet()
          );
        }
      },
      gain: {
        audio: "zhiwei",
        trigger: {
          player: "loseAfter",
          global: "loseAsyncAfter"
        },
        forced: true,
        filter(event, player) {
          if (event.type != "discard" || event.getlx === false || event.getParent("phaseDiscard").player != player || !player.storage.zhiwei2 || !player.storage.zhiwei2.isIn()) {
            return false;
          }
          var evt = event.getl(player);
          return evt && evt.cards2.filterInD("d").length > 0;
        },
        logTarget(event, player) {
          return player.storage.zhiwei2;
        },
        async content(event, trigger, player) {
          if (trigger.delay === false) {
            game.delay();
          }
          player.storage.zhiwei2.gain(trigger.getl(player).cards2.filterInD("d"), "gain2");
        }
      },
      clear: {
        audio: "zhiwei",
        trigger: {
          global: "die",
          player: ["hideCharacterEnd", "removeCharacterEnd"]
        },
        forced: true,
        filter(event, player) {
          if (event.name == "die") {
            return event.player == player.storage.zhiwei2;
          }
          if (event.name == "removeCharacter") {
            return event.toRemove == "luyusheng" || event.toRemove == "gz_luyusheng";
          }
          return event.toHide == "luyusheng" || event.toHide == "gz_luyusheng";
        },
        async content(event, trigger, player) {
          player.removeSkill("zhiwei2");
          if (trigger.name !== "die" || get.mode() !== "guozhan") {
            return;
          }
          if (get.character(player.name1, 3).includes("zhiwei")) {
            player.hideCharacter(0);
          }
          if (get.character(player.name2, 3).includes("zhiwei")) {
            player.hideCharacter(1);
          }
        }
      }
    }
  },
  //华歆
  spwanggui: {
    audio: "wanggui",
    trigger: { source: "damageSource" },
    usable: 1,
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current.group != player.group;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u5BF9\u4E00\u540D\u52BF\u529B\u4E0D\u540C\u7684\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", function(card, player2, target) {
        return target.group != player2.group;
      }).set("ai", function(target) {
        var player2 = _status.event.player;
        return get.damageEffect(target, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      target.damage();
    },
    group: "spwanggui_draw",
    subSkill: {
      draw: {
        audio: "wanggui",
        trigger: { player: "damageEnd" },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget(get.prompt("spwanggui"), "\u4EE4\u81EA\u5DF1\u6478\u4E00\u5F20\u724C\uFF0C\u6216\u548C\u4E00\u540D\u52BF\u529B\u76F8\u540C\u7684\u5176\u4ED6\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C", function(card, player2, target) {
            return target.group == player2.group;
          }).set("ai", function(target) {
            var player2 = _status.event.player, att = get.attitude(player2, target);
            if (target != player2) {
              att *= 2;
            }
            if (target.hasSkillTag("nogain")) {
              att /= 1.7;
            }
            return att;
          }).forResult();
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          if (player == target) {
            await player.draw();
            return;
          }
          const list = [player, target].sortBySeat();
          await game.asyncDraw(list);
          await game.delayx();
        }
      }
    }
  },
  wanggui: {
    audio: 2,
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    filter(event, player) {
      if (player.isUnseen()) {
        return false;
      }
      if (!player.isUnseen(2)) {
        return true;
      }
      return !player.isUnseen(0) && get.character(player.name1, 3).includes("wanggui") || !player.isUnseen(1) && get.character(player.name2, 3).includes("wanggui");
    },
    usable: 1,
    preHidden: true,
    async cost(event, trigger, player) {
      if (player.isUnseen(2)) {
        event.result = await player.chooseTarget(get.prompt(event.skill), "\u671B\u5F52\uFF1A\u662F\u5426\u5BF9\u4E0E\u4F60\u52BF\u529B\u4E0D\u540C\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1F", (card, player2, target) => {
          return target.isEnemyOf(player2);
        }).set("ai", (target) => {
          let player2 = _status.event.player;
          return get.damageEffect(target, player2, player2);
        }).setHiddenSkill(event.skill).forResult();
      } else {
        event.result = await player.chooseBool("\u671B\u5F52\uFF1A\u662F\u5426\u4EE4\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\uFF1F").setHiddenSkill(event.skill).forResult();
        event.result.targets = game.filterPlayer((current) => {
          return current.isFriendOf(player);
        });
      }
    },
    async content(event, trigger, player) {
      if (player.isUnseen(2)) {
        const target = event.targets[0];
        target.damage("nocard");
      } else {
        const targets = event.targets;
        targets.sortBySeat();
        await game.asyncDraw(targets);
      }
    }
  },
  xibing: {
    audio: 2,
    trigger: { global: "useCardToPlayered" },
    filter(event, player) {
      if (player == event.player || event.targets.length != 1) {
        return false;
      }
      var bool = function(card) {
        return (card.name == "sha" || get.type(card, null, false) == "trick") && get.color(card, false) == "black";
      };
      if (!bool(event.card)) {
        return false;
      }
      var evt = event.getParent("phaseUse");
      if (evt.player != event.player) {
        return false;
      }
      return true;
    },
    usable: 1,
    logTarget: "player",
    check(event, player) {
      var target = event.player;
      var att = get.attitude(player, target);
      var num2 = Math.min(5, target.hp) - target.countCards("h");
      if (num2 <= 0) {
        return false;
      }
      var num = target.countCards("h", function(card) {
        return target.hasValueTarget(card, null, true);
      });
      if (!num) {
        return att > 0;
      }
      return (num - num2) * att < 0;
    },
    preHidden: true,
    async content(event, trigger, player) {
      const num = Math.min(5, trigger.player.hp) - trigger.player.countCards("h");
      if (num > 0) {
        trigger.player.draw(num);
        trigger.player.addTempSkill("xibing_banned");
      }
    },
    subSkill: {
      banned: {
        mod: {
          cardEnabled(card) {
            return false;
          },
          cardSavable(card) {
            return false;
          }
        }
      }
    }
  },
  //小虎
  remeibu: {
    audio: "meibu",
    trigger: {
      global: "phaseUseBegin"
    },
    filter(event, player) {
      return event.player != player && event.player.isIn() && event.player.inRange(player) && player.countCards("he") > 0;
    },
    direct: true,
    derivation: ["rezhixi"],
    checkx(event, player) {
      if (get.attitude(player, event.player) >= 0) {
        return false;
      }
      return event.player.countCards("h") > event.player.hp;
    },
    async content(event, trigger, player) {
      const check = lib.skill.new_meibu.checkx(trigger, player);
      const result = await player.chooseToDiscard(get.prompt2("remeibu", trigger.player), "he").set("ai", (card) => {
        if (_status.event.check) {
          return 6 - get.value(card);
        }
        return 0;
      }).set("check", check).set("logSkill", ["remeibu", trigger.player]).forResult();
      if (result.bool) {
        const target = trigger.player;
        const card = result.cards[0];
        player.line(target, "green");
        player.markAuto("remeibu_gain", [get.suit(card, player)]);
        player.addTempSkill("remeibu_gain");
        target.addTempSkills("rezhixi", "phaseUseEnd");
      }
    },
    ai: {
      expose: 0.2
    },
    subSkill: {
      gain: {
        trigger: { global: "loseAfter" },
        forced: true,
        charlotte: true,
        popup: false,
        onremove: true,
        filter(event, player) {
          return event.getParent(3).name == "rezhixi" && player.getStorage("remeibu_gain").includes(get.suit(event.cards[0], event.player)) && get.position(event.cards[0]) == "d";
        },
        async content(event, trigger, player) {
          player.gain(trigger.cards[0], "gain2");
        }
      }
    }
  },
  remumu: {
    audio: "mumu",
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current.countCards("e") > 0;
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return target.countCards("e") > 0;
      }).set("ai", function(target) {
        const player2 = _status.event.player;
        const att = get.attitude(player2, target);
        const es = target.getCards("e");
        let eff;
        for (const i of es) {
          eff = -(get.value(i, target) - 0.1) * att;
        }
        return eff;
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      let result;
      if (player == target) {
        result = { index: 0 };
      } else {
        const str = get.translation(target);
        result = await player.chooseControl().set("choiceList", ["\u5F03\u7F6E" + str + "\u88C5\u5907\u533A\u7684\u4E00\u5F20\u724C\u4E14\u672C\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1", "\u83B7\u5F97" + str + "\u88C5\u5907\u533A\u7684\u4E00\u5F20\u724C\u4E14\u672C\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650-1"]).set("ai", function() {
          const player2 = _status.event.player;
          if (player2.countCards("hs", function(card) {
            return get.name(card, player2) == "sha" && player2.hasValueTarget(card);
          }) < Math.max(1, player2.getCardUsable("sha"))) {
            return 1;
          }
          return 0;
        }).forResult();
      }
      if ((result == null ? void 0 : result.index) == 0) {
        player.addTempSkill(`${event.name}_effect`, "phaseUseAfter");
        await player.discardPlayerCard({ target, position: "e", forced: true });
      } else {
        player.addTempSkill(`${event.name}_debuff`, "phaseUseAfter");
        await player.gainPlayerCard({ target, position: "e", forced: true });
      }
    },
    subSkill: {
      debuff: {
        charlotte: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num - 1;
            }
          }
        },
        mark: true,
        intro: {
          markcount: () => -1,
          content: "\u51FA\u6740\u6B21\u6570-1"
        }
      },
      effect: {
        charlotte: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + 1;
            }
          }
        },
        mark: true,
        intro: {
          markcount: () => 1,
          content: "\u51FA\u6740\u6B21\u6570+1"
        }
      }
    }
  },
  rezhixi: {
    trigger: {
      player: "useCard"
    },
    forced: true,
    filter(event, player) {
      return (event.card.name == "sha" || get.type(event.card) == "trick") && player.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      player.chooseToDiscard("h", true);
    },
    ai: {
      neg: true,
      nokeep: true
    }
  },
  //董白
  relianzhu: {
    audio: "lianzhu",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    filterCard: true,
    discard: false,
    lose: false,
    delay: false,
    position: "he",
    filterTarget: lib.filter.notMe,
    check(card) {
      var num = get.value(card);
      if (get.color(card) == "black") {
        if (num >= 6) {
          return 0;
        }
        return 9 - num;
      } else {
        return 7 - num;
      }
    },
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      player.give(cards2, target, true);
      if (get.color(cards2[0], player) == "red") {
        await player.draw();
        return;
      }
      const result = await target.chooseToDiscard("he", 2, "\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u6216\u4EE4" + get.translation(player) + "\u6478\u4E24\u5F20\u724C").set("goon", get.attitude(target, player) < 0).set("ai", function(card) {
        if (!_status.event.goon) {
          return -get.value(card);
        }
        return 6 - get.value(card);
      }).forResult();
      if (!result.bool) {
        await player.draw(2);
      }
    },
    ai: {
      order: 3,
      expose: 0.2,
      result: {
        target(player, target) {
          if (ui.selected.cards.length && get.color(ui.selected.cards[0]) == "red") {
            if (target.countCards("h") < player.countCards("h")) {
              return 1;
            }
            return 0.5;
          }
          return -1;
        }
      }
    }
  },
  rexiahui: {
    audio: "xiahui",
    mod: {
      ignoredHandcard(card, player) {
        if (get.color(card, player) == "black") {
          return true;
        }
      },
      cardDiscardable(card, player, name) {
        if (name == "phaseDiscard" && get.color(card, player) == "black") {
          return false;
        }
      }
    },
    trigger: { global: "phaseEnd" },
    forced: true,
    logTarget: "player",
    filter(event, player) {
      var target = event.player;
      return target != player && target.countCards("h", function(card) {
        return card.hasGaintag("rexiahui");
      }) == 0 && target.getHistory("lose", function(evt) {
        for (var i in evt.gaintag_map) {
          if (evt.gaintag_map[i].includes("rexiahui")) {
            return true;
          }
        }
      }).length > 0;
    },
    async content(event, trigger, player) {
      trigger.player.loseHp();
    },
    group: "rexiahui_gain",
    subSkill: {
      gain: {
        trigger: { global: "gainEnd" },
        forced: true,
        popup: false,
        filter(event, player) {
          if (player == event.player) {
            return false;
          }
          var evt = event.getl(player);
          return evt && evt.cards2 && evt.cards2.filter(function(card) {
            return get.color(card, player) == "black";
          }).length > 0;
        },
        async content(event, trigger, player) {
          trigger.player.addSkill("rexiahui_block");
          var cards2 = trigger.getl(player).cards2.filter(function(card) {
            return get.color(card, player) == "black";
          });
          trigger.player.addGaintag(cards2, "rexiahui");
        }
      },
      block: {
        mod: {
          cardEnabled2(card) {
            if (get.itemtype(card) == "card" && card.hasGaintag("rexiahui")) {
              return false;
            }
          },
          cardDiscardable(card) {
            if (card.hasGaintag("rexiahui")) {
              return false;
            }
          }
        },
        charlotte: true,
        forced: true,
        popup: false,
        trigger: { player: "changeHp" },
        filter(event, player) {
          return event.changedHp < 0;
        },
        async content(event, trigger, player) {
          player.removeSkill("rexiahui_block");
        },
        onremove(player) {
          player.removeGaintag("rexiahui");
        }
      }
    }
  },
  //周善
  dcmiyun: {
    audio: 2,
    trigger: { global: ["roundStart", "roundEnd"] },
    filter(event, player, name) {
      if (name === "roundStart") {
        return game.hasPlayer((current) => current != player && current.countGainableCards(player, "he"));
      }
      return player.hasCard((card) => card.hasGaintag("dcmiyun_tag"), "h") && game.hasPlayer((current) => current != player);
    },
    forced: true,
    direct: true,
    group: "dcmiyun_lose",
    async content(event, trigger, player) {
      var _a, _b, _c;
      switch (event.triggername) {
        case "roundStart": {
          const result = await player.chooseTarget("\u5BC6\u8FD0\uFF1A\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF0C\u79F0\u4E3A\u201C\u5B89\u201D", true, (card, player2, target) => {
            return target != player2 && target.countGainableCards(player2, "he");
          }).set("ai", (target) => {
            return get.effect(target, { name: "shunshou_copy2" }, _status.event.player, _status.event.player);
          }).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
            const target = result.targets[0];
            player.logSkill("dcmiyun", target);
            const next = player.gainPlayerCard(target, true, "visibleMove");
            next.gaintag.add("dcmiyun_tag");
            await next;
          }
          break;
        }
        case "roundEnd": {
          const result2 = await player.chooseCardTarget({
            prompt: "\u5BC6\u8FD0\uFF1A\u5C06\u5305\u62EC\u201C\u5B89\u201D\u5728\u5185\u7684\u4EFB\u610F\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272",
            forced: true,
            filterTarget: lib.filter.notMe,
            selectCard: [1, Infinity],
            filterOk() {
              for (var card of ui.selected.cards) {
                if (card.hasGaintag("dcmiyun_tag")) {
                  return true;
                }
              }
              return false;
            },
            goon: game.hasPlayer((current) => player != current && get.attitude(player, current) > 0),
            allowChooseAll: true,
            ai1(card) {
              if (get.itemtype(card) != "card") {
                return 0;
              }
              if (card.hasGaintag("dcmiyun_tag")) {
                return 100;
              }
              if (_status.event.goon) {
                return 8 - get.value(card);
              }
              return -get.value(card);
            },
            ai2(target) {
              return get.attitude(_status.event.player, target);
            }
          }).forResult();
          if ((result2 == null ? void 0 : result2.bool) && ((_b = result2.cards) == null ? void 0 : _b.length) && ((_c = result2.targets) == null ? void 0 : _c.length)) {
            const {
              targets: [target],
              cards: cards2
            } = result2;
            player.logSkill("dcmiyun", target);
            await player.give(cards2, target);
            await player.drawTo(player.maxHp);
          }
          break;
        }
      }
    },
    mod: {
      aiValue(player, card, num) {
        if (get.itemtype(card) == "card" && card.hasGaintag("dcmiyun_tag")) {
          return Math.abs(num) * 10;
        }
      },
      aiUseful() {
        return lib.skill.dcmiyun.mod.aiValue.apply(this, arguments);
      },
      aiOrder(player, card, num) {
        if (get.itemtype(card) == "card" && card.hasGaintag("dcmiyun_tag")) {
          return 0;
        }
      }
    },
    subSkill: {
      lose: {
        audio: "dcmiyun",
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        forced: true,
        filter(event, player) {
          if (event.getParent().name == "dcmiyun") {
            return false;
          }
          var evt = event.getl(player);
          if (!evt || !evt.cards2 || !evt.cards2.length) {
            return false;
          }
          if (event.name == "lose") {
            for (var i in event.gaintag_map) {
              if (event.gaintag_map[i].includes("dcmiyun_tag")) {
                return true;
              }
            }
            return false;
          }
          return player.hasHistory("lose", (evt2) => {
            if (event != evt2.getParent()) {
              return false;
            }
            for (var i2 in evt2.gaintag_map) {
              if (evt2.gaintag_map[i2].includes("dcmiyun_tag")) {
                return true;
              }
            }
            return false;
          });
        },
        async content(event, trigger, player) {
          player.loseHp();
        }
      }
    }
  },
  dcdanying: {
    audio: 2,
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || card.name !== "sha" && card.name !== "shan" || !player.hasCard((i) => i.hasGaintag("dcmiyun_tag"), "h")) {
          return;
        }
        return Math.max(0.12, num / 25);
      }
    },
    locked: false,
    enable: ["chooseToUse", "chooseToRespond"],
    usable: 1,
    hiddenCard(player, name) {
      if (!_status.connectMode && !player.hasCard((card) => card.hasGaintag("dcmiyun_tag"), "h")) {
        return false;
      }
      return name == "sha" || name == "shan";
    },
    filter(event, player) {
      if (event.type == "wuxie" || !player.hasCard((card) => card.hasGaintag("dcmiyun_tag"), "h")) {
        return false;
      }
      for (var name of ["sha", "shan"]) {
        if (event.filterCard({ name, isCard: true }, player, event)) {
          return true;
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        var vcards = [];
        for (var name of ["sha", "shan"]) {
          var card = { name, isCard: true };
          if (event.filterCard(card, player, event)) {
            vcards.push(["\u57FA\u672C", "", name]);
          }
        }
        var dialog = ui.create.dialog("\u80C6\u8FCE", [vcards, "vcard"], "hidden");
        dialog.direct = true;
        return dialog;
      },
      backup(links, player) {
        return {
          filterCard: () => false,
          selectCard: -1,
          viewAs: {
            name: links[0][2],
            isCard: true
          },
          popname: true,
          async precontent(event, trigger, player2) {
            player2.logSkill("dcdanying");
            player2.showCards(
              player2.getCards("h", (card) => card.hasGaintag("dcmiyun_tag")),
              get.translation(player2) + "\u7684\u201C\u5B89\u201D"
            );
            player2.addTempSkill("dcdanying_discard");
          }
        };
      },
      prompt(links, player) {
        return "\u5C55\u793A\u201C\u5B89\u201D\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u3010" + get.translation(links[0][2]) + "\u3011";
      }
    },
    ai: {
      order(item, player) {
        var o1 = get.order({ name: "sha" }), o2 = get.order({ name: "shan" });
        if (player.countCards("h") > 3 || player == _status.currentPhase) {
          return Math.max(o1, o2) + 0.1;
        }
        return Math.min(o1, o2) - 0.1;
      },
      combo: "dcmiyun",
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (!player.hasCard((card) => card.hasGaintag("dcmiyun_tag"), "h")) {
          return false;
        }
      },
      result: {
        player: 1
      }
    },
    subSkill: {
      discard: {
        audio: "dcdanying",
        trigger: { target: "useCardToTargeted" },
        charlotte: true,
        forced: true,
        filter(event, player) {
          return player.countDiscardableCards(event.player, "he");
        },
        async content(event, trigger, player) {
          trigger.player.discardPlayerCard(player, "he", true);
          player.removeSkill("dcdanying_discard");
        },
        ai: {
          effect: {
            target_use(card, player, target) {
              if (_status._dcdanying_aiChecking) {
                return;
              }
              _status._dcdanying_aiChecking = true;
              let eff = get.effect(target, { name: "guohe_copy2" }, player, player);
              delete _status._dcdanying_aiChecking;
              return [1, get.sgn(eff)];
            }
          }
        }
      }
    }
  },
  //蔡阳
  dcxunji: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player && !player.getStorage("dcxunji_effect").includes(target);
    },
    async content(event, trigger, player) {
      const { target } = event;
      player.markAuto("dcxunji_effect", [target]);
      player.addTempSkill("dcxunji_effect", { player: "die" });
      target.addTempSkill("dcxunji_mark", { player: "phaseEnd" });
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          if (player.hp < 2) {
            return 0;
          }
          return get.effect(target, { name: "juedou" }, player, player);
        }
      }
    },
    subSkill: {
      mark: {
        mark: true,
        marktext: "\u5AC9",
        intro: { content: "\u4F60\u5DF2\u7ECF\u88AB\u76EF\u4E0A\u4E86\uFF01" }
      },
      effect: {
        audio: "dcxunji",
        charlotte: true,
        trigger: { global: "phaseJieshuBegin" },
        forced: true,
        popup: false,
        onremove: true,
        filter(event, player) {
          return player.getStorage("dcxunji_effect").includes(event.player);
        },
        async content(event, trigger, player) {
          const target = trigger.player;
          if (target.getHistory("useCard", (evt) => get.color(evt.card) == "black").length > 0 && player.canUse("juedou", target)) {
            await player.useCard({ name: "juedou", isCard: true }, target, event.name);
          }
          player.unmarkAuto(event.name, [target]);
          if (!player.getStorage(event.name).length) {
            player.removeSkill(event.name);
          }
        },
        group: "dcxunji_loseHp"
      },
      loseHp: {
        trigger: { source: "damageSource" },
        forced: true,
        popup: false,
        filter(event, player) {
          return event.card && event.card.name == "juedou" && event.getParent().skill == "dcxunji_effect" && event.player.isIn();
        },
        async content(event, trigger, player) {
          trigger.player.line(player);
          player.damage(trigger.num, trigger.player);
        }
      }
    }
  },
  dcjiaofeng: {
    audio: 2,
    trigger: { source: "damageBegin1" },
    forced: true,
    usable: 1,
    filter(event, player) {
      return player.isDamaged() && !player.getHistory("sourceDamage").length;
    },
    async content(event, trigger, player) {
      var num = player.getDamagedHp();
      if (num > 0) {
        player.draw();
      }
      if (num > 1) {
        trigger.num++;
      }
      if (num > 2) {
        player.recover();
      }
    }
  },
  //夏侯杰
  liedan: {
    audio: 2,
    trigger: { global: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player != event.player || player.countMark("liedan") > 4;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      if (player == trigger.player) {
        player.die();
        return;
      }
      var num = 0;
      if (player.hp > trigger.player.hp) {
        num++;
      }
      if (player.countCards("h") > trigger.player.countCards("h")) {
        num++;
      }
      if (player.countCards("e") > trigger.player.countCards("e")) {
        num++;
      }
      if (num) {
        player.draw(num);
        if (num == 3 && player.maxHp < 8) {
          player.gainMaxHp();
        }
      } else {
        player.addMark("liedan", 1);
        player.loseHp();
      }
    },
    intro: { content: "mark" },
    ai: {
      halfneg: true
    }
  },
  zhuangdan: {
    audio: 2,
    trigger: { global: "phaseEnd" },
    forced: true,
    filter(event, player) {
      return player != event.player && player.isMaxHandcard(true);
    },
    async content(event, trigger, player) {
      player.addTempSkill("zhuangdan_mark", { player: "phaseEnd" });
      player.tempBanSkill("liedan", { player: "phaseEnd" });
    },
    ai: { combo: "liedan" },
    subSkill: {
      mark: {
        charlotte: true,
        mark: true,
        marktext: "\u80C6",
        intro: { content: "\u6211\u8D85\u52C7\u7684" }
      }
    }
  },
  //乌巢酒仙
  recangchu: {
    audio: 2,
    trigger: { global: "phaseBefore", player: "enterGame" },
    marktext: "\u7CAE",
    forced: true,
    filter(event, player) {
      if (event.name == "phase" && game.phaseNumber != 0) {
        return false;
      }
      return player.countMark("recangchu") < game.countPlayer();
    },
    async content(event, trigger, player) {
      player.addMark("recangchu", Math.min(3, game.countPlayer() - player.countMark("recangchu")));
    },
    ai: {
      notemp: true
    },
    intro: { content: "mark", name: "\u7CAE" },
    mod: {
      maxHandcard(player, num) {
        return num + player.countMark("recangchu");
      }
    },
    group: ["recangchu2", "recangchu3"]
  },
  recangchu2: {
    audio: "recangchu",
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    forced: true,
    usable: 1,
    sourceSkill: "recangchu",
    filter(event, player) {
      return player != _status.currentPhase && player.countMark("recangchu") < game.countPlayer() && event.getg(player).length > 0;
    },
    async content(event, trigger, player) {
      player.addMark("recangchu", 1);
    }
  },
  recangchu3: {
    audio: "recangchu",
    trigger: { global: "die" },
    forced: true,
    sourceSkill: "recangchu",
    filter(event, player) {
      return player.countMark("recangchu") > game.countPlayer();
    },
    async content(event, trigger, player) {
      player.removeMark("recangchu", player.countMark("recangchu") - game.countPlayer());
    }
  },
  reliangying: {
    audio: 2,
    trigger: { player: "phaseDiscardBegin" },
    filter(event, player) {
      return player.hasMark("recangchu");
    },
    direct: true,
    async content(event, trigger, player) {
      const draws = Array.from({ length: player.countMark("recangchu") }).map((_, i) => get.cnNumber(i + 1) + "\u5F20");
      const { control } = await player.chooseControl(draws, "cancel2").set("prompt", get.prompt("reliangying")).set("prompt2", "\u6478\u81F3\u591A" + get.cnNumber(player.countMark("recangchu")) + "\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u7B49\u91CF\u7684\u89D2\u8272\u5404\u4E00\u5F20\u724C").set("ai", () => {
        const player2 = get.event().player;
        const num = Math.min(
          player2.countMark("recangchu"),
          game.countPlayer((current) => get.attitude(player2, current) > 0)
        );
        if (num > 0) {
          return get.cnNumber(num) + "\u5F20";
        }
        return "cancel2";
      }).forResult();
      if (control != "cancel2") {
        player.logSkill("reliangying");
        const num = draws.indexOf(control) + 1, max = Math.min(num, player.countCards("he"), game.countPlayer());
        await player.draw(num);
        let list = [];
        if (_status.connectMode) {
          game.broadcastAll(() => _status.noclearcountdown = true);
        }
        while (max - list.length > 0) {
          const { bool, cards: cards2, targets } = await player.chooseCardTarget({
            prompt: "\u7CAE\u8425\uFF1A\u5C06" + get.cnNumber(max - 1) + "\u81F3" + get.cnNumber(max) + "\u5F20\u724C\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272",
            position: "he",
            animate: false,
            filterCard(card, player2) {
              return !get.event().list.some((list2) => list2[1] == card);
            },
            filterTarget(card, player2, target) {
              return target != player2 && !get.event().list.some((list2) => list2[0] == target);
            },
            ai1(card) {
              if (card.name == "shan") {
                return 1;
              }
              return Math.random();
            },
            ai2(target) {
              return get.attitude(get.event().player, target);
            }
          }).set("list", list).set("forced", max - list.length > 1).forResult();
          if (bool) {
            list.push([targets[0], cards2[0]]);
            player.addGaintag(cards2, "olsujian_given");
          } else {
            break;
          }
        }
        if (_status.connectMode) {
          game.broadcastAll(() => {
            delete _status.noclearcountdown;
            game.stopCountChoose();
          });
        }
        if (list.length) {
          await game.loseAsync({
            gain_list: list,
            player,
            cards: list.slice().flatMap((list2) => list2[1]),
            giver: player,
            animate: "giveAuto"
          }).setContent("gaincardMultiple");
        }
      }
    },
    ai: {
      combo: "recangchu"
    }
  },
  reshishou: {
    audio: 2,
    trigger: { player: ["useCard", "damageEnd"] },
    forced: true,
    filter(event, player) {
      if (!player.countMark("recangchu")) {
        return false;
      }
      return event.name == "damage" ? event.hasNature("fire") : event.card && event.card.name == "jiu";
    },
    async content(event, trigger, player) {
      player.removeMark("recangchu", Math.min(player.countMark("recangchu"), trigger.num || 1));
    },
    ai: {
      combo: "recangchu",
      neg: true
    },
    group: "reshishou2"
  },
  reshishou2: {
    audio: "reshishou",
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    sourceSkill: "reshishou",
    filter(event, player) {
      return !player.countMark("recangchu");
    },
    async content(event, trigger, player) {
      player.loseHp();
    }
  },
  //曹性
  cxliushi: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("he", { suit: "heart" }) > 0;
    },
    filterCard: { suit: "heart" },
    position: "he",
    filterTarget(card, player, target) {
      return player.canUse("sha", target, false);
    },
    check(card) {
      var player = _status.event.player;
      var next = player.getNext();
      var att = get.attitude(player, next);
      if (att > 0) {
        var js = next.getCards("j");
        if (js.length) {
          return get.judge(js[0]) + 10 - get.value(card);
        }
        return 9 - get.value(card);
      }
      return 6 - get.value(card);
    },
    discard: false,
    prepare: "throw",
    loseTo: "cardPile",
    visible: true,
    insert: true,
    async content(event, trigger, player) {
      const { cards: cards2, targets } = event;
      game.log(player, "\u5C06", cards2, "\u7F6E\u4E8E\u724C\u5806\u9876");
      await player.useCard({ name: "sha", isCard: true, storage: { cxliushi: true } }, false, targets);
    },
    group: "cxliushi_damage",
    subSkill: {
      damage: {
        trigger: { source: "damageSource" },
        forced: true,
        popup: false,
        filter(event, player) {
          var _a, _b;
          return ((_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.cxliushi) == true && event.player.isIn() && event.getParent(3).name == "cxliushi";
        },
        async content(event, trigger, player) {
          trigger.player.addMark("cxliushi2", 1);
          trigger.player.addSkill("cxliushi2");
        }
      }
    },
    ai: {
      order() {
        return get.order({ name: "sha" }) - 0.4;
      },
      result: {
        target(player, target) {
          var eff = get.effect(target, { name: "sha" }, player, target);
          var damageEff = get.damageEffect(target, player, player);
          if (eff > 0) {
            return damageEff > 0 ? 0 : eff;
          }
          if (target.hasSkill("bagua_skill") || target.hasSkill("rw_bagua_skill") || target.hasSkill("bazhen")) {
            return 0;
          }
          return eff;
        }
      }
    }
  },
  cxliushi2: {
    mod: {
      maxHandcard(player, num) {
        return num - player.countMark("cxliushi2");
      }
    },
    onremove: true,
    charlotte: true,
    intro: {
      name2: "\u6D41",
      content: "\u624B\u724C\u4E0A\u9650-#"
    }
  },
  zhanwan: {
    audio: 2,
    trigger: { global: "phaseDiscardEnd" },
    forced: true,
    filter(event, player) {
      return event.player.hasSkill("cxliushi2") && event.player.getHistory("lose", function(evt) {
        if (evt.type == "discard" && evt.getParent("phaseDiscard") == event) {
          return true;
        }
      }).length > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.player.removeSkill("cxliushi2");
      let num = 0;
      trigger.player.getHistory("lose", function(evt) {
        if (evt.type == "discard" && evt.getParent("phaseDiscard") == trigger) {
          num += evt.cards2.length;
        }
      });
      await player.draw(num);
    },
    ai: {
      combo: "cxliushi"
    }
  },
  //说出吾名吓汝一跳
  xuxie: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    logTarget(event, player) {
      return game.filterPlayer(function(current) {
        return get.distance(player, current) <= 1;
      }).sortBySeat();
    },
    check(event, player) {
      if (player.isHealthy()) {
        return false;
      }
      var list = game.filterPlayer(function(current) {
        return get.distance(player, current) <= 1;
      });
      var draw = 0;
      var discard = 0;
      var num = 2 / player.getDamagedHp();
      while (list.length) {
        var target = list.shift();
        var att = get.attitude(player, target);
        if (att > 0) {
          draw++;
          if (target.countDiscardableCards(player, "he") > 0) {
            discard--;
          }
        }
        if (att == 0) {
          draw--;
          if (target.countDiscardableCards(player, "he") > 0) {
            discard--;
          }
        }
        if (att < 0) {
          draw--;
          if (target.countDiscardableCards(player, "he") > 0) {
            discard++;
          }
        }
      }
      return draw >= num || discard >= num;
    },
    async content(event, trigger, player) {
      await player.loseMaxHp();
      const targets = game.filterPlayer(function(current) {
        return get.distance(player, current) <= 1;
      }).sortBySeat();
      if (!targets.length) {
        return;
      }
      event.targets = targets;
      const result = await player.chooseControl().set("choiceList", ["\u5F03\u7F6E" + get.translation(targets) + "\u7684\u5404\u4E00\u5F20\u724C", "\u4EE4" + get.translation(targets) + "\u5404\u6478\u4E00\u5F20\u724C"]).set("ai", function() {
        let player2 = _status.event.player;
        let list = _status.event.getParent().targets.slice(0);
        let draw = 0;
        let discard = 0;
        while (list.length) {
          let target = list.shift();
          let att = get.attitude(player2, target);
          if (att > 0) {
            draw++;
            if (target.countDiscardableCards(player2, "he") > 0) {
              discard--;
            }
          }
          if (att < 0) {
            draw--;
            if (target.countDiscardableCards(player2, "he") > 0) {
              discard++;
            }
          }
        }
        if (draw > discard) {
          return 1;
        }
        return 0;
      }).forResult();
      if (result.index == 1) {
        await game.asyncDraw(targets);
        await game.delay();
        return;
      }
      while (targets.length) {
        const target = targets.shift();
        if (target.countDiscardableCards(player, "he") > 0) {
          await player.discardPlayerCard(target, "he", true);
        }
      }
    },
    group: "xuxie_add",
    subSkill: {
      add: {
        audio: "xuxie",
        trigger: { player: "phaseUseEnd" },
        forced: true,
        locked: false,
        filter(event, player) {
          return game.hasPlayer(function(current) {
            return current.maxHp > player.maxHp;
          });
        },
        async content(event, trigger, player) {
          player.gainMaxHp();
          player.chooseDrawRecover(2, true);
        }
      }
    }
  },
  // 夏侯恩
  chijian: {
    audio: 2,
    init(player, skill) {
      player.addExtraEquip(skill, "qinggang", true, (player2) => player2.hasEmptySlot(1) && lib.card.qinggang);
    },
    onremove(player, skill) {
      player.removeExtraEquip(skill);
    },
    mod: {
      cardUsable(card, player, num) {
        if (card.name === "sha" && player.isPhaseUsing()) return num + 1;
      }
    },
    group: "chijian_qinggang",
    subSkill: {
      qinggang: {
        mod: {
          attackRangeBase(player) {
            const num = lib.card.qinggang.distance.attackFrom;
            if (typeof num != "number" || !player.hasEmptySlot(1)) {
              return;
            }
            return Math.max(player.getEquipRange(player.getCards("e")), 1 - num);
          }
        },
        audio: "chijian",
        inherit: "qinggang_skill",
        filter(event, player) {
          if (!player.hasEmptySlot(1)) return false;
          return event.card.name == "sha";
        }
      }
    }
  },
  shiwu: {
    audio: 2,
    trigger: { global: "phaseBegin" },
    filter(event, player) {
      if (event.player === player) return false;
      const juedou = new lib.element.VCard({ name: "juedou", isCard: true });
      return player.canUse(juedou, event.player);
    },
    prompt2(event, player) {
      return `\u89C6\u4E3A\u5BF9${get.translation(event.player)}\u4F7F\u7528\u3010\u51B3\u6597\u3011\uFF0C\u5931\u8D25\u5219\u672C\u56DE\u5408\u62A2\u8D70\u4F60\u7684\u5251`;
    },
    check(event, player) {
      const juedou = new lib.element.VCard({ name: "juedou", isCard: true });
      const target = event.player;
      const shas = target.mayHaveSha(player, "respond", null, "count") - player.mayHaveSha(player, "respond", null, "count");
      return get.effect(target, juedou, player, player) > 0 && get.attitude(player, target) <= 0 && shas <= 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = trigger.player;
      const next = player.useCard({
        card: new lib.element.VCard({ name: "juedou", isCard: true }),
        targets: [target]
      });
      await next;
      if (player.hasHistory("sourceDamage", (evt) => evt.getParent(2) == next && evt.player === target)) {
        const card = get.cardPile((card2) => get.is.damageCard(card2), "bottom");
        if (card) await player.gain(card, "draw");
      }
      if (target.hasHistory("sourceDamage", (evt) => evt.getParent(2) == next && evt.player === player)) {
        await target.addTempSkills("chijian", { player: "phaseEnd" });
        await player.removeSkills("chijian");
        target.when({ player: "phaseEnd" }).step(async () => {
          await player.addSkills("chijian");
        });
      }
    },
    group: "shiwu_lose",
    derivation: "chijian",
    subSkill: {
      lose: {
        audio: "shiwu",
        trigger: { player: "dieAfter" },
        filter(event, player) {
          var _a;
          return (_a = event.source) == null ? void 0 : _a.isIn();
        },
        forced: true,
        locked: false,
        forceDie: true,
        async content(event, trigger, player) {
          await trigger.source.addSkills("chijian");
        }
      }
    }
  },
  //新潘凤
  xinkuangfu: {
    enable: "phaseUse",
    usable: 1,
    audio: 2,
    delay: false,
    filterTarget(card, player, target) {
      if (player == target) {
        return player.countCards("e", function(card2) {
          return lib.filter.cardDiscardable(card2, player);
        }) > 0;
      }
      return target.countDiscardableCards(player, "e") > 0;
    },
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current.countCards("e") > 0;
      });
    },
    useShaValue(player) {
      let cache = _status.event.getTempCache("xinkuangfu", "useShaValue");
      if (cache) {
        return cache;
      }
      let eff = -Infinity, odds = 0, tar = null;
      game.countPlayer((cur) => {
        if (!player.canUse("sha", cur, false)) {
          return;
        }
        let eff2 = get.effect(cur, { name: "sha" }, player, player);
        if (eff2 < eff) {
          return;
        }
        let directHit = 1 - cur.mayHaveShan(player, "use", true, "odds");
        if (get.attitude(player, cur) > 0) {
          directHit = 1;
        } else {
          eff2 *= directHit;
        }
        if (eff2 <= eff) {
          return;
        }
        tar = cur;
        eff = eff2;
        odds = directHit;
      });
      _status.event.putTempCache("xinkuangfu", "useShaValue", {
        tar,
        eff,
        odds
      });
      return { tar, eff, odds };
    },
    async content(event, trigger, player) {
      const target = event.target;
      if (player == target) {
        await player.chooseToDiscard("e", true);
      } else {
        await player.discardPlayerCard(target, "e", true);
      }
      await player.chooseUseTarget("sha", true, false, "nodistance");
      const bool = game.hasPlayer2((current) => {
        return current.getHistory("damage", (evt) => evt.getParent("xinkuangfu") == event).length > 0;
      });
      if (player == target && bool) {
        await player.draw(2);
      } else if (player != target && !bool) {
        await player.chooseToDiscard("h", 2, true);
      }
    },
    ai: {
      order() {
        return get.order({ name: "sha" }) - 0.3;
      },
      result: {
        player(player, target) {
          let cache = lib.skill.xinkuangfu.useShaValue(player), eff = cache.eff / 10;
          if (player === target) {
            return 2 * cache.odds + eff;
          }
          return Math.min(2, player.countCards("h")) * (cache.odds - 1) + eff;
        },
        target(player, target) {
          let att = get.attitude(player, target), max = 0, min = 1;
          target.countCards("e", function(card) {
            var val = get.value(card, target);
            if (val > max) {
              max = val;
            }
            if (val < min) {
              min = val;
            }
          });
          if (att <= 0) {
            if (target.hasSkillTag("noe")) {
              return 2 - max / 3;
            }
            if (min <= 0) {
              return 1;
            }
            return -max / 3;
          }
          if (target.hasSkillTag("noe")) {
            return 2 - min / 4;
          }
          if (min <= 0) {
            return 1;
          }
          if (player === target) {
            let cache = lib.skill.xinkuangfu.useShaValue(player);
            return cache.eff / 10 - 1;
          }
          return 0;
        }
      }
    }
  }
};
const translates = {
  dc_feiyi: "\u65B0\u6740\u8D39\u794E",
  dc_feiyi_prefix: "\u65B0\u6740",
  dcqiansu: "\u8C26\u7D20",
  dcqiansu_info: "\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u5176\u624B\u724C\u6570\u6BD4\u4F60\u591A\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u8BE5\u89D2\u8272\u5176\u4E2D\u4E00\u5F20\u3002",
  dcxingbang: "\u5174\u90A6",
  dcxingbang_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C\u3002\u7136\u540E\u4F60\u83B7\u5F97\u5176\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u6B64\u724C\uFF1A\u662F\u4F60\u4EA4\u7ED9\u8BE5\u89D2\u8272\u7684\u724C\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1B\u4E0D\u662F\u4F60\u4EA4\u7ED9\u8BE5\u89D2\u8272\u7684\u724C\uFF0C\u91CD\u590D\u83B7\u5F97\u724C\u7684\u6D41\u7A0B\uFF08\u81F3\u591A\u83B7\u5F97\u4E09\u5F20\uFF09\u3002",
  dcfanhuo: "\u6CDB\u7978",
  dcfanhuo_info: `\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE4${get.poptip("dcxingbang")}\u6539\u4E3A\u201C\u51FA\u724C\u9636\u6BB5\u9650\u4E09\u6B21\u201D\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF0C\u7136\u540E\u4F60\u4E8E\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\u5931\u53BB3\u70B9\u4F53\u529B\u3002`,
  re_panfeng: "\u6F58\u51E4",
  xinkuangfu: "\u72C2\u65A7",
  xinkuangfu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u9009\u62E9\uFF1A1\uFF0C\u5F03\u7F6E\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\uFF0C\u4F60\u4F7F\u7528\u65E0\u5BF9\u5E94\u5B9E\u4F53\u724C\u7684\u666E\u3010\u6740\u3011\u3002\u82E5\u6B64\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u30022\uFF0C\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\uFF0C\u4F60\u4F7F\u7528\u65E0\u5BF9\u5E94\u5B9E\u4F53\u724C\u7684\u666E\u3010\u6740\u3011\u3002\u82E5\u6B64\u3010\u6740\u3011\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\u3002\uFF08\u5747\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF09",
  xingdaorong: "\u90A2\u9053\u8363",
  xuxie: "\u865A\u7332",
  xuxie_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u9009\u62E9\u6240\u6709\u8DDD\u79BB1\u4EE5\u5185\u7684\u89D2\u8272\uFF0C\u5F03\u7F6E\u8FD9\u4E9B\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C\u6216\u4EE4\u8FD9\u4E9B\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u4E0D\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u5219\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u6478\u4E24\u5F20\u724C\u3002",
  dc_xiahouen: "\u65B0\u6740\u590F\u4FAF\u6069",
  dc_xiahouen_prefix: "\u65B0\u6740",
  chijian: "\u6301\u5251",
  chijian_info: `\u9501\u5B9A\u6280\u3002\u2460\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002\u2461\u82E5\u4F60\u7684\u6B66\u5668\u680F\u4E3A\u7A7A\uFF0C\u89C6\u4E3A\u4F60\u88C5\u5907\u7740${get.poptip("qinggang")}\u3002`,
  shiwu: "\u6043\u6B66",
  shiwu_info: `\u2460\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u3010\u51B3\u6597\u3011\uFF0C\u82E5\u4F60\u4EE5\u6B64\u6CD5\u5BF9\u5176\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u4F24\u5BB3\u724C\uFF1B\u82E5\u5176\u4EE5\u6B64\u6CD5\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\uFF0C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F\uFF0C\u5176\u83B7\u5F97${get.poptip("chijian")}\u4E14\u4F60\u5931\u53BB${get.poptip("chijian")}\u3002\u2461\u4E00\u540D\u89D2\u8272\u6740\u6B7B\u4F60\u540E\uFF0C\u5176\u83B7\u5F97${get.poptip("chijian")}\u3002`,
  caoxing: "\u66F9\u6027",
  cxliushi: "\u6D41\u77E2",
  cxliushi2: "\u6D41\u77E2",
  cxliushi_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u6843\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u89C6\u4E3A\u5BF9\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u4E0D\u8BA1\u5165\u4F7F\u7528\u6B21\u6570\uFF09\u3002\u5F53\u6B64\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u53D7\u5230\u4F24\u5BB3\u7684\u89D2\u8272\u83B7\u5F97\u4E00\u4E2A\u201C\u6D41\u201D\u3002\u6709\u201C\u6D41\u201D\u7684\u89D2\u8272\u624B\u724C\u4E0A\u9650-X\uFF08X\u4E3A\u5176\u201C\u6D41\u201D\u6570\uFF09\u3002",
  zhanwan: "\u65A9\u8155",
  zhanwan_info: "\u9501\u5B9A\u6280\uFF0C\u6709\u201C\u6D41\u201D\u7684\u89D2\u8272\u4E8E\u5F03\u724C\u9636\u6BB5\u5F03\u724C\u540E\uFF0C\u4F60\u6478\u7B49\u91CF\u7684\u724C\uFF0C\u7136\u540E\u5176\u79FB\u53BB\u6240\u6709\u7684\u201C\u6D41\u201D\u3002",
  re_chunyuqiong: "\u6DF3\u4E8E\u743C",
  recangchu: "\u4ED3\u50A8",
  recangchu2: "\u4ED3\u50A8",
  recangchu3: "\u4ED3\u50A8",
  recangchu_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F973\u4E2A\u201C\u7CAE\u201D\u3002\u4F60\u7684\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u201C\u7CAE\u201D\u6570\uFF09\u3002\u2461\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u5F97\u5230\u724C\u540E\uFF0C\u4F60\u83B7\u5F97\u4E00\u4E2A\u201C\u7CAE\u201D\u3002\uFF08\u4F60\u7684\u201C\u7CAE\u201D\u6570\u4E0D\u80FD\u8D85\u8FC7\u5B58\u6D3B\u89D2\u8272\u6570\uFF09",
  reliangying: "\u7CAE\u8425",
  reliangying_info: "\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u81F3\u591AX\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u7B49\u91CF\u7684\u89D2\u8272\u5404\u4E00\u5F20\u724C\u3002\uFF08X\u4E3A\u4F60\u7684\u201C\u7CAE\u201D\u6570\uFF09",
  reshishou: "\u5931\u5B88",
  reshishou2: "\u5931\u5B88",
  reshishou_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u3010\u9152\u3011\u65F6\u6216\u53D7\u52301\u70B9\u706B\u7130\u4F24\u5BB3\u540E\uFF0C\u4F60\u79FB\u53BB\u4E00\u4E2A\u201C\u7CAE\u201D\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u6CA1\u6709\u201C\u7CAE\u201D\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  xiahoujie: "\u590F\u4FAF\u6770",
  liedan: "\u88C2\u80C6",
  liedan_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u7684\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5X\u5927\u4E8E0\uFF0C\u5219\u4F60\u6478X\u5F20\u724C\u3002\u82E5X\u7B49\u4E8E3\uFF0C\u5219\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF08\u81F3\u591A\u52A0\u52308\uFF09\u3002\u82E5X\u4E3A0\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u83B7\u5F97\u4E00\u679A\u201C\u88C2\u201D\uFF08X\u4E3A\u4F60\u7684\u624B\u724C\u6570\uFF0C\u4F53\u529B\u503C\uFF0C\u88C5\u5907\u533A\u724C\u6570\u4E2D\u5927\u4E8E\u5176\u7684\u6570\u91CF\uFF09\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u201C\u88C2\u201D\u6570\u5927\u4E8E4\uFF0C\u5219\u4F60\u6B7B\u4EA1\u3002",
  zhuangdan: "\u58EE\u80C6",
  zhuangdan_mark: "\u58EE\u80C6",
  zhuangdan_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E3A\u5168\u573A\u552F\u4E00\u6700\u591A\uFF0C\u5219\u4F60\u4EE4\u3016\u88C2\u80C6\u3017\u5931\u6548\u76F4\u5230\u4F60\u4E0B\u56DE\u5408\u7ED3\u675F\u3002",
  dc_caiyang: "\u8521\u9633",
  dcxunji: "\u5BFB\u5AC9",
  dcxunji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u7684\u4E0B\u4E2A\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u6B64\u56DE\u5408\u4F7F\u7528\u8FC7\u9ED1\u8272\u724C\uFF0C\u5219\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\uFF0C\u4E14\u5F53\u6B64\u3010\u51B3\u6597\u3011\u5BF9\u5176\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u5176\u5BF9\u4F60\u9020\u6210\u7B49\u91CF\u7684\u4F24\u5BB3\u3002",
  dcjiaofeng: "\u4EA4\u950B",
  dcjiaofeng_info: "\u9501\u5B9A\u6280\u3002\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5185\u672A\u9020\u6210\u8FC7\u5176\u4ED6\u4F24\u5BB3\u4E14\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF1A\u5927\u4E8E0\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u5927\u4E8E1\uFF0C\u5219\u6B64\u4F24\u5BB3+1\uFF1B\u5927\u4E8E2\uFF0C\u5219\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  zhoushan: "\u5468\u5584",
  dcmiyun: "\u5BC6\u8FD0",
  dcmiyun_tag: "\u5B89",
  dcmiyun_info: "\u9501\u5B9A\u6280\u3002\u2460\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u6B63\u9762\u5411\u4E0A\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF0C\u79F0\u4E3A\u201C\u5B89\u201D\u3002\u2461\u6BCF\u8F6E\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u6709\u201C\u5B89\u201D\uFF0C\u4F60\u5C06\u5305\u62EC\u201C\u5B89\u201D\u7684\u5728\u5185\u7684\u4EFB\u610F\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u5C06\u624B\u724C\u8865\u81F3\u4F53\u529B\u4E0A\u9650\u3002\u2462\u5F53\u4F60\u4E0D\u56E0\u3016\u5BC6\u8FD0\u2461\u3017\u5931\u53BB\u201C\u5B89\u201D\u540E\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  dcdanying: "\u80C6\u8FCE",
  dcdanying_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C55\u793A\u201C\u5B89\u201D\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u3002\u7136\u540E\u5F53\u4F60\u4E8E\u672C\u56DE\u5408\u4E0B\u4E00\u6B21\u6210\u4E3A\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F7F\u7528\u8005\u5F03\u7F6E\u4F60\u7684\u4E00\u5F20\u724C\u3002",
  re_sunluyu: "\u5B59\u9C81\u80B2",
  remeibu: "\u9B45\u6B65",
  remeibu_info: "\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u5728\u5176\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724CA\uFF0C\u8BE5\u89D2\u8272\u4E8E\u672C\u9636\u6BB5\u5185\u62E5\u6709\u3016\u6B62\u606F\u3017\uFF0C\u4E14\u5F53\u5176\u56E0\u3016\u6B62\u606F\u3017\u5F03\u7F6E\u4E0E\u724CA\u82B1\u8272\u76F8\u540C\u7684\u724C\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E4B\u3002",
  rezhixi: "\u6B62\u606F",
  rezhixi_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u65F6\uFF0C\u4F60\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u3002",
  remumu: "\u7A46\u7A46",
  remumu_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u672C\u56DE\u5408\u53EF\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570+1\uFF1B2.\u83B7\u5F97\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u672C\u56DE\u5408\u53EF\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570-1\u3002",
  re_dongbai: "\u8463\u767D",
  relianzhu: "\u8FDE\u8BDB",
  relianzhu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C06\u4E00\u5F20\u724C\u6B63\u9762\u671D\u4E0A\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u82E5\u6B64\u724C\u4E3A\uFF1A\u7EA2\u8272\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u9ED1\u8272\uFF0C\u5BF9\u65B9\u5F03\u7F6E\u4E24\u5F20\u724C\u6216\u4EE4\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  rexiahui: "\u9EE0\u6167",
  rexiahui_info: "\u9501\u5B9A\u6280\uFF0C\u2460\u4F60\u7684\u9ED1\u8272\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002\u2461\u5F53\u6709\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u4F60\u7684\u9ED1\u8272\u724C\u540E\uFF0C\u5176\u4E8E\u4E0B\u6B21\u6263\u51CF\u4F53\u529B\u503C\u524D\u4E0D\u80FD\u4F7F\u7528\uFF0C\u6253\u51FA\uFF0C\u5F03\u7F6E\u8FD9\u4E9B\u724C\u3002\u2462\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u672C\u56DE\u5408\u5931\u53BB\u8FC7\u5176\u6240\u6709\u201C\u9EE0\u6167\u201D\u724C\uFF0C\u5219\u5176\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  heyan: "\u4F55\u664F",
  yachai: "\u5D16\u67F4",
  yachai_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE4\u4F24\u5BB3\u6765\u6E90\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5176\u672C\u56DE\u5408\u4E0D\u80FD\u518D\u4F7F\u7528\u624B\u724C\uFF0C\u7136\u540E\u4F60\u6478\u4E24\u5F20\u724C\uFF1B\u2461\u5176\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u5C06\u5176\u624B\u724C\u4E2D\u4E00\u79CD\u82B1\u8272\u7684\u6240\u6709\u724C\u4EA4\u7ED9\u4F60\uFF1B\u2462\u5F03\u7F6E\u4E00\u534A\u6570\u91CF\u7684\u624B\u724C\uFF08\u5411\u4E0A\u53D6\u6574\uFF09\u3002",
  qingtan: "\u6E05\u8C08",
  qingtan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\uFF0C\u4F60\u53EF\u4EE4\u6240\u6709\u6709\u624B\u724C\u7684\u89D2\u8272\u540C\u65F6\u9009\u62E9\u4E00\u5F20\u624B\u724C\u5E76\u540C\u65F6\u5C55\u793A\u3002\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176\u4E2D\u4E00\u79CD\u989C\u8272\u7684\u724C\uFF0C\u7136\u540E\u5C55\u793A\u6B64\u989C\u8272\u724C\u7684\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5F03\u7F6E\u5176\u4ED6\u7684\u724C\u3002",
  zhaoyan: "\u8D75\u5AE3",
  jinhui: "\u9526\u7ED8",
  jinhui_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u968F\u673A\u4EAE\u51FA\u724C\u5806\u4E2D\u7684\u4E09\u5F20\u4E0D\u5177\u6709\u201C\u4F24\u5BB3\u201D\u6807\u7B7E\u4E14\u4F7F\u7528\u76EE\u6807\u8303\u56F4\u4E3A\u201C\u81EA\u5DF1\u201D\u6216\u201C\u4E00\u540D\u89D2\u8272\u201D\u7684\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u9009\u62E9\u5E76\u6309\u5982\u4E0B\u201C\u9526\u7ED8\u201D\u89C4\u5219\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u6309\u5982\u4E0B\u201C\u9526\u7ED8\u201D\u89C4\u5219\u4F7F\u7528\u5269\u4F59\u7684\u4EFB\u610F\u5F20\u724C\uFF1A\u82E5\u6B64\u724C\u7684\u4F7F\u7528\u76EE\u6807\u4E3A\u201C\u81EA\u5DF1\u201D\uFF0C\u5219\u5BF9\u81EA\u5DF1\u4F7F\u7528\u8BE5\u724C\uFF0C\u5426\u5219\u5BF9\u5BF9\u65B9\u4F7F\u7528\u8BE5\u724C\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\uFF09\u3002",
  qingman: "\u8F7B\u5E54",
  qingman_info: "\u9501\u5B9A\u6280\u3002\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3X\u5F20\uFF08X\u4E3A\u5176\u88C5\u5907\u533A\u4E2D\u7A7A\u680F\u7684\u6570\u91CF\uFF09\u3002",
  wangtao: "\u738B\u6843",
  wangyue: "\u738B\u60A6",
  huguan: "\u62A4\u5173",
  huguan_info: "\u4E00\u540D\u89D2\u8272\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u7B2C\u4E00\u5F20\u724C\u65F6\uFF0C\u82E5\u6B64\u724C\u4E3A\u7EA2\u8272\uFF0C\u5219\u4F60\u53EF\u4EE5\u58F0\u660E\u4E00\u79CD\u82B1\u8272\u3002\u8BE5\u82B1\u8272\u7684\u724C\u4E0D\u8BA1\u5165\u5176\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650\u3002",
  yaopei: "\u6447\u4F69",
  yaopei_info: "\u5176\u4ED6\u89D2\u8272\u7684\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u53D1\u52A8\u8FC7\u3016\u62A4\u5173\u3017\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u4E0E\u5176\u4E8E\u6B64\u9636\u6BB5\u5F03\u7F6E\u7684\u724C\u82B1\u8272\u5747\u4E0D\u76F8\u540C\u7684\u724C\u3002\u7136\u540E\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5176\u6478\u4E24\u5F20\u724C\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u2461\u5176\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  mingluan: "\u9E23\u9E3E",
  mingluan_info: "\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u6709\u89D2\u8272\u4E8E\u672C\u56DE\u5408\u5185\u56DE\u590D\u8FC7\u4F53\u529B\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u6478X\u5F20\u724C\uFF08X\u4E3A\u5F53\u524D\u89D2\u8272\u7684\u624B\u724C\u6570\uFF0C\u4E14\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09\u3002",
  zhangxuan: "\u5F20\u5AD9",
  tongli: "\u540C\u793C",
  tongli_info: "\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u624B\u724C\u4E2D\u7684\u82B1\u8272\u6570\u548C\u4F60\u4E8E\u672C\u9636\u6BB5\u5185\u4F7F\u7528\u8FC7\u7684\u724C\u6570\u76F8\u7B49\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u6B64\u724C\u989D\u5916\u7ED3\u7B97X\u6B21\uFF08X\u4E3A\u4F60\u624B\u724C\u4E2D\u7684\u82B1\u8272\u6570\uFF09\u3002",
  shezang: "\u5962\u846C",
  shezang_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u6216\u4F60\u56DE\u5408\u5185\u7684\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u6BCF\u79CD\u82B1\u8272\u7684\u724C\u5404\u4E00\u5F20\u3002",
  tengyin: "\u6ED5\u80E4",
  chenjian: "\u9648\u89C1",
  chenjian_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EAE\u51FA\u724C\u5806\u9876\u76843+X\u5F20\u724C\uFF08X\u4E3A\u4F60\u201C\u9648\u89C1\u201D\u6807\u8BB0\u7684\u6570\u91CF\u4E14\u81F3\u591A\u4E3A2\uFF09\uFF0C\u7136\u540E\u6267\u884C\u4EE5\u4E0B\u4E00\u81F3\u4E24\u9879\uFF1A\u2488\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u4E0E\u4F60\u5F03\u7F6E\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\u3002\u2489\u4F7F\u7528\u5176\u4E2D\u5269\u4F59\u7684\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u6267\u884C\u4E86\u6240\u6709\u9009\u9879\uFF0C\u5219\u4F60\u83B7\u5F97\u4E00\u679A\u201C\u9648\u89C1\u201D\u5E76\u91CD\u94F8\u6240\u6709\u624B\u724C\u3002",
  xixiu: "\u7699\u79C0",
  xixiu_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u76EE\u6807\u65F6\uFF0C\u82E5\u4F60\u7684\u88C5\u5907\u533A\u5185\u6709\u548C\u6B64\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002\u2461\u82E5\u4F60\u88C5\u5907\u533A\u5185\u7684\u724C\u6570\u4E3A1\uFF0C\u5219\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u5F03\u7F6E\u4F60\u88C5\u5907\u533A\u5185\u7684\u724C\u3002",
  zhangyao: "\u5F20\u5AB1",
  yuanyu: "\u6028\u8BED",
  yuanyu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u5F20\u624B\u724C\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u83B7\u5F97\u5982\u4E0B\u6548\u679C\u76F4\u5230\u4F60\u53D1\u52A8\u3016\u5915\u989C\u3017\uFF1A{\u4F60\u4E0E\u8BE5\u89D2\u8272\u7684\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u6216\u5F53\u8BE5\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u540E\uFF0C\u5176\u987B\u5C06\u4E00\u5F20\u624B\u724C\u4F5C\u4E3A\u201C\u6028\u201D\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A}\u3002\u7136\u540E\u4F60\u5C06\u4F60\u9009\u62E9\u7684\u624B\u724C\u4F5C\u4E3A\u201C\u6028\u201D\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\u3002",
  xiyan: "\u5915\u989C",
  xiyan_info: "\u5F53\u6709\u724C\u4F5C\u4E3A\u201C\u6028\u201D\u79FB\u52A8\u5230\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\u540E\uFF0C\u82E5\u201C\u6028\u201D\u4E2D\u7684\u82B1\u8272\u6570\u8FBE\u52304\u79CD\uFF0C\u5219\u4F60\u53EF\u4EE5\u83B7\u5F97\u6240\u6709\u201C\u6028\u201D\u3002\u7136\u540E\u82E5\u5F53\u524D\u56DE\u5408\u89D2\u8272\uFF1A\u662F\u4F60\uFF0C\u4F60\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+4\u4E14\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236\u4E14\u91CD\u7F6E\u4F60\u7684\u3016\u6028\u8BED\u3017\u4E8E\u6B64\u9636\u6BB5\u7684\u53D1\u52A8\u6B21\u6570\uFF1B\u4E0D\u662F\u4F60\uFF0C\u4F60\u53EF\u4EE4\u5F53\u524D\u56DE\u5408\u89D2\u8272\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-4\u4E14\u4E0D\u80FD\u4F7F\u7528\u57FA\u672C\u724C\u3002",
  xiahoulingnv: "\u590F\u4FAF\u4EE4\u5973",
  fuping: "\u6D6E\u840D",
  fuping_info: "\u2460\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u4F7F\u7528\u7684\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u4F60\u672A\u56E0\u6B64\u6280\u80FD\u8BB0\u5F55\u8FC7\u6B64\u724C\u7684\u540D\u79F0\u4E14\u4F60\u6709\u672A\u5E9F\u9664\u7684\u88C5\u5907\u680F\uFF0C\u5219\u4F60\u53EF\u4EE5\u5E9F\u9664\u4E00\u4E2A\u88C5\u5907\u680F\uFF0C\u8BB0\u5F55\u6B64\u724C\u7684\u540D\u79F0\u3002\u2461\u6BCF\u56DE\u5408\u6BCF\u79CD\u724C\u540D\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u724C\u5F53\u505A\u3016\u6D6E\u840D\u2460\u3017\u8BB0\u5F55\u8FC7\u7684\u57FA\u672C\u724C\u6216\u9526\u56CA\u724C\u4F7F\u7528\u6216\u6253\u51FA\u3002\u2462\u82E5\u4F60\u7684\u6240\u6709\u88C5\u5907\u680F\u5747\u5DF2\u88AB\u5E9F\u9664\uFF0C\u5219\u4F60\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u3002",
  weilie: "\u709C\u70C8",
  weilie_info: "\u6BCF\u5C40\u6E38\u620F\u9650X\u6B21\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u9009\u62E9\u4E00\u540D\u5DF2\u53D7\u4F24\u7684\u89D2\u8272\uFF0C\u4EE4\u8BE5\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u7136\u540E\u82E5\u5176\u4F53\u529B\u503C\u5C0F\u4E8E\u4F53\u529B\u4E0A\u9650\uFF0C\u5219\u5176\u6478\u4E24\u5F20\u724C\uFF08X\u4E3A\u4F60\u3016\u6D6E\u840D\u2460\u3017\u4E2D\u7684\u8BB0\u5F55\u6570+2\uFF09\u3002",
  dc_sunru: "\u5B59\u8339",
  xiecui: "\u64B7\u7FE0",
  xiecui_info: "\u5F53\u6709\u89D2\u8272\u4E8E\u56DE\u5408\u5185\u7B2C\u4E00\u6B21\u56E0\u6267\u884C\u724C\u7684\u6548\u679C\u800C\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6B64\u4F24\u5BB3+1\u3002\u82E5\u5176\u52BF\u529B\u4E3A\u5434\uFF0C\u5219\u8BE5\u89D2\u8272\u83B7\u5F97\u6B64\u4F24\u5BB3\u724C\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\uFF0C\u4E14\u5176\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+1\u3002",
  youxu: "\u5FE7\u6064",
  youxu_info: "\u4E00\u540D\u89D2\u8272A\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u624B\u724C\u6570\u5927\u4E8E\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C55\u793AA\u7684\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u5C06\u6B64\u724C\u4EA4\u7ED9\u53E6\u4E00\u540D\u89D2\u8272B\u3002\u82E5B\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u5C11\uFF0C\u5219B\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  huaxin: "\u534E\u6B46",
  wanggui: "\u671B\u5F52",
  wanggui_info: "\u6BCF\u56DE\u5408\u9650\u89E6\u53D1\u4E00\u6B21\uFF0C\u5F53\u4F60\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\uFF1A\u4EC5\u660E\u7F6E\u4E86\u6B64\u6B66\u5C06\u724C\uFF0C\u5219\u4F60\u53EF\u5BF9\u4E0E\u4F60\u52BF\u529B\u4E0D\u540C\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u6B66\u5C06\u724C\u5747\u660E\u7F6E\uFF0C\u5219\u4F60\u53EF\u4EE4\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002",
  spwanggui: "\u671B\u5F52",
  spwanggui_info: "\u2460\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u6216\u548C\u4E00\u540D\u52BF\u529B\u76F8\u540C\u7684\u5176\u4ED6\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\uFF1B\u2461\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u4E0E\u4F60\u52BF\u529B\u4E0D\u540C\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  xibing: "\u606F\u5175",
  xibing_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u5176\u4ED6\u89D2\u8272\u4E8E\u5176\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u9ED1\u8272\u3010\u6740\u3011\u6216\u9ED1\u8272\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u552F\u4E00\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE4\u8BE5\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u5F53\u524D\u4F53\u529B\u503C\uFF08\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09\u3002\u82E5\u5176\u56E0\u6B64\u6478\u724C\uFF0C\u5176\u672C\u56DE\u5408\u4E0D\u80FD\u518D\u4F7F\u7528\u724C\u3002",
  luyusheng: "\u9646\u90C1\u751F",
  zhente: "\u8D1E\u7279",
  zhente2: "\u8D1E\u7279",
  zhente_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE4\u4F7F\u7528\u8005\u9009\u62E9\u4E00\u9879\uFF1A1.\u672C\u56DE\u5408\u4E0D\u80FD\u518D\u4F7F\u7528\u4E0E\u6B64\u724C\u989C\u8272\u76F8\u540C\u7684\u724C\uFF1B2.\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\u3002",
  zhente_info_guozhan: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u9ED1\u8272\u57FA\u672C\u724C\u6216\u9ED1\u8272\u666E\u901A\u9526\u56CA\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE4\u4F7F\u7528\u8005\u9009\u62E9\u4E00\u9879\uFF1A1.\u672C\u56DE\u5408\u4E0D\u80FD\u518D\u4F7F\u7528\u9ED1\u8272\u724C\uFF1B2.\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\u3002",
  zhiwei: "\u81F3\u5FAE",
  zhiwei2: "\u81F3\u5FAE",
  zhiwei_info: "\u6E38\u620F\u5F00\u59CB\u65F6/\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u573A\u4E0A\u6CA1\u6709\u56E0\u6B64\u6CD5\u88AB\u9009\u62E9\u8FC7\u7684\u89D2\u8272\u5B58\u6D3B\uFF0C\u5219\u4F60\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u8BE5\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u3002\u4F60\u5F03\u724C\u9636\u6BB5\u5F03\u7F6E\u7684\u724C\u5747\u88AB\u8BE5\u89D2\u8272\u83B7\u5F97\u3002",
  zhiwei_info_guozhan: "\u4F60\u660E\u7F6E\u6B64\u6B66\u5C06\u724C\u65F6\uFF0C\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u8BE5\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u3002\u4F60\u5F03\u724C\u9636\u6BB5\u5F03\u7F6E\u7684\u724C\u5747\u88AB\u8BE5\u89D2\u8272\u83B7\u5F97\u3002\u8BE5\u89D2\u8272\u6B7B\u4EA1\u65F6\uFF0C\u82E5\u4F60\u7684\u4E24\u4E2A\u6B66\u5C06\u724C\u5747\u660E\u7F6E\uFF0C\u4F60\u6697\u7F6E\u6B64\u6B66\u5C06\u724C\u3002",
  zhanghu: "\u5F20\u864E",
  cuijian: "\u6467\u575A",
  cuijian_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u3002\u82E5\u5176\u624B\u724C\u4E2D\u6709\u3010\u95EA\u3011\uFF0C\u5219\u5176\u5C06\u6240\u6709\u3010\u95EA\u3011\u548C\u9632\u5177\u724C\u4EA4\u7ED9\u4F60\uFF0C\u7136\u540E\u4F60\u4EA4\u7ED9\u5176\u7B49\u91CF\u7684\u724C\u3002",
  zhtongyuan: "\u540C\u63F4",
  zhtongyuan_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u4F7F\u7528\u7EA2\u8272\u9526\u56CA\u724C\u540E\uFF0C\u4F60\u4E8E\u3016\u6467\u575A\u3017\u540E\u589E\u52A0\u201C\u82E5\u5176\u624B\u724C\u4E2D\u6CA1\u6709\u3010\u95EA\u3011\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\u201D\uFF1B\u2461\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u7EA2\u8272\u57FA\u672C\u724C\u540E\uFF0C\u4F60\u5220\u9664\u3016\u6467\u575A\u3017\u4E2D\u7684\u201C\uFF0C\u7136\u540E\u4F60\u4EA4\u7ED9\u5176\u7B49\u91CF\u7684\u724C\u201D\u3002\u2462\u5F53\u4F60\u4F7F\u7528\u7EA2\u8272\u7684\u666E\u901A\u9526\u56CA\u724C/\u57FA\u672C\u724C\u65F6\uFF0C\u82E5\u4F60\u5DF2\u53D1\u52A8\u8FC7\u3016\u6467\u575A\u2460\u3017\u548C\u3016\u6467\u575A\u2461\u3017\uFF0C\u5219\u6B64\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94/\u53EF\u989D\u5916\u589E\u52A0\u4E00\u4E2A\u76EE\u6807\u3002",
  lvlingqi: "\u5415\u73B2\u7EEE",
  guowu: "\u5E3C\u6B66",
  guowu_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u5168\u90E8\u624B\u724C\uFF0C\u6839\u636E\u4F60\u5C55\u793A\u7684\u7C7B\u578B\u6570\uFF0C\u4F60\u83B7\u5F97\u5BF9\u5E94\u6548\u679C\uFF1A\u81F3\u5C11\u4E00\u7C7B\uFF0C\u4ECE\u5F03\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u3010\u6740\u3011\uFF1B\u81F3\u5C11\u4E24\u7C7B\uFF0C\u6B64\u9636\u6BB5\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\uFF1B\u81F3\u5C11\u4E09\u7C7B\uFF0C\u6B64\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u53EF\u4EE5\u591A\u6307\u5B9A\u81F3\u591A\u4E24\u4E2A\u76EE\u6807\u3002",
  guowu_info_guozhan: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u5168\u90E8\u624B\u724C\uFF0C\u6839\u636E\u4F60\u5C55\u793A\u7684\u7C7B\u578B\u6570\uFF0C\u4F60\u83B7\u5F97\u5BF9\u5E94\u6548\u679C\uFF1A\u81F3\u5C11\u4E00\u7C7B\uFF0C\u4ECE\u5F03\u724C\u5806\u83B7\u5F97\u4E00\u5F20\u3010\u6740\u3011\uFF1B\u81F3\u5C11\u4E24\u7C7B\uFF0C\u6B64\u9636\u6BB5\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\uFF1B\u81F3\u5C11\u4E09\u7C7B\uFF0C\u6B64\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u53EF\u4EE5\u591A\u6307\u5B9A\u81F3\u591A\u4E24\u4E2A\u76EE\u6807\uFF08\u9650\u4E00\u6B21\uFF09\u3002",
  zhuangrong: "\u5986\u620E",
  zhuangrong_info: "\u89C9\u9192\u6280\uFF0C\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u6216\u624B\u724C\u6570\u4E3A1\uFF0C\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D\u4F53\u529B\u81F3\u4E0A\u9650\uFF0C\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u83B7\u5F97\u3016\u795E\u5A01\u3017\u548C\u3016\u65E0\u53CC\u3017\u3002",
  llqshenwei: "\u795E\u5A01",
  llqshenwei_info: "\u9501\u5B9A\u6280\uFF0C\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u989D\u5B9A\u6478\u724C\u6570+2\uFF1B\u4F60\u7684\u624B\u724C\u4E0A\u9650+2\u3002",
  re_kanze: "\u961A\u6CFD",
  rekuanshi: "\u5BBD\u91CA",
  rekuanshi_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002\u4F60\u83B7\u5F97\u5982\u4E0B\u6548\u679C\u76F4\u5230\u4F60\u4E0B\u56DE\u5408\u5F00\u59CB\uFF1A\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u5176\u4E8E\u4E00\u56DE\u5408\u5185\u53D7\u5230\u7B2C2\u70B9\u4F24\u5BB3\u540E\uFF0C\u5176\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  liuyong: "\u5218\u6C38",
  zhuning: "\u8BDB\u4F5E",
  zhuning_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u5C06\u4EFB\u610F\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF08\u79F0\u4E3A\u201C\u9699\u201D\uFF09\uFF0C\u7136\u540E\u53EF\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u5177\u6709\u4F24\u5BB3\u6807\u7B7E\u7684\u57FA\u672C\u724C/\u9526\u56CA\u724C\uFF08\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\uFF09\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u7684\u724C\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u4F60\u5C06\u3016\u8BDB\u4F5E\u3017\u4E8E\u672C\u9636\u6BB5\u5185\u6539\u4E3A\u201C\u9650\u4E24\u6B21\u201D\u3002",
  fengxiang: "\u5C01\u4E61",
  fengxiang_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u573A\u4E0A\uFF1A\u5B58\u5728\u201C\u9699\u201D\u552F\u4E00\u6700\u591A\u7684\u89D2\u8272\uFF0C\u5219\u5176\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u4E0D\u5B58\u5728\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002\u2461\u5F53\u6709\u89D2\u8272\u7684\u624B\u724C\u79FB\u52A8\u540E\uFF0C\u82E5\u573A\u4E0A\u201C\u9699\u201D\u552F\u4E00\u6700\u591A\u7684\u89D2\u8272\u56E0\u6B64\u53D1\u751F\u53D8\u5316\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  fengxiang_tag: "\u9699",
  re_xunchen: "\u8340\u8C0C",
  refenglve: "\u950B\u7565",
  refenglve_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF0C\u4F60\u83B7\u5F97\u5176\u533A\u57DF\u91CC\u7684\u4E24\u5F20\u724C\uFF1B\u82E5\u5E73\u5C40\uFF0C\u5219\u4F60\u83B7\u5F97\u4F60\u7684\u62FC\u70B9\u724C\u4E14\u4EE4\u6B64\u6280\u80FD\u4E8E\u672C\u9636\u6BB5\u5185\u7684\u53D1\u52A8\u6B21\u6570\u4E0A\u9650+1\uFF1B\u82E5\u4F60\u8F93\uFF0C\u5176\u83B7\u5F97\u4F60\u7684\u62FC\u70B9\u724C\u3002",
  anyong: "\u6697\u6D8C",
  anyong_info: "\u5F53\u4E00\u540D\u89D2\u8272\u4E8E\u5176\u56DE\u5408\u5185\u7B2C\u4E00\u6B21\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F24\u5BB3\u503C\u4E3A1\uFF0C\u5219\u4F60\u53EF\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u5E76\u5BF9\u53D7\u4F24\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  wanniangongzhu: "\u4E07\u5E74\u516C\u4E3B",
  zhenge: "\u6795\u6208",
  zhenge_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u672C\u5C40\u6E38\u620F\u7684\u653B\u51FB\u8303\u56F4+1\uFF08\u81F3\u591A+5\uFF09\u3002\u7136\u540E\u82E5\u9664\u5176\u5916\u7684\u6240\u6709\u89D2\u8272\u90FD\u5728\u8BE5\u89D2\u8272\u7684\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u5176\u89C6\u4E3A\u5BF9\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  xinghan: "\u5174\u6C49",
  xinghan_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u56DE\u5408\u7684\u7B2C\u4E00\u5F20\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u6B64\u3010\u6740\u3011\u7684\u4F7F\u7528\u8005\u6210\u4E3A\u8FC7\u3016\u6795\u6208\u3017\u7684\u76EE\u6807\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E0D\u662F\u5168\u573A\u552F\u4E00\u6700\u591A\u7684\uFF0C\u5219\u6539\u4E3A\u6478X\u5F20\u724C\uFF08X\u4E3A\u8BE5\u89D2\u8272\u7684\u653B\u51FB\u8303\u56F4\u4E14\u6700\u591A\u4E3A5\uFF09\u3002",
  re_chendeng: "\u9648\u767B",
  refuyuan: "\u6276\u63F4",
  refuyuan_info: "\u4E00\u540D\u89D2\u8272\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u5176\u672C\u56DE\u5408\u5185\u6CA1\u6709\u6210\u4E3A\u8FC7\u5176\u4ED6\u7EA2\u8272\u724C\u7684\u76EE\u6807\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u5176\u6478\u4E00\u5F20\u724C\u3002",
  reyingshui: "\u8425\u8BF4",
  reyingshui_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u5176\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u4EA4\u7ED9\u4F60\u81F3\u5C11\u4E24\u5F20\u88C5\u5907\u724C\u3002\u2461\u53D7\u5230\u4F60\u5BF9\u5176\u9020\u6210\u76841\u70B9\u4F24\u5BB3\u3002",
  rewangzu: "\u671B\u65CF",
  rewangzu_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u4EE4\u6B64\u4F24\u5BB3-1\u3002\u82E5\u4F60\u6240\u5728\u9635\u8425\u7684\u5B58\u6D3B\u89D2\u8272\u6570\u662F\u5168\u573A\u6700\u591A\u7684\uFF0C\u5219\u4F60\u53EF\u4EE5\u81EA\u884C\u9009\u62E9\u5F03\u7F6E\u7684\u724C\u3002",
  re_miheng: "\u7962\u8861",
  rekuangcai: "\u72C2\u624D",
  rekuangcai_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u4E8E\u56DE\u5408\u5185\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u3002\u2461\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5185\uFF1A\u672A\u4F7F\u7528\u8FC7\u724C\uFF0C\u5219\u4F60\u672C\u5C40\u6E38\u620F\u7684\u624B\u724C\u4E0A\u9650+1\uFF1B\u4F7F\u7528\u8FC7\u724C\u4F46\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u672C\u5C40\u6E38\u620F\u7684\u624B\u724C\u4E0A\u9650-1\u3002\u2462\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u5185\u9020\u6210\u7684\u4F24\u5BB3\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
  reshejian: "\u820C\u5251",
  reshejian_info: "\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\u3002\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u81F3\u5C11\u4E24\u5F20\u624B\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u5F03\u7F6E\u5176\u7B49\u91CF\u7684\u724C\u3002\u2489\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  fengxi: "\u51AF\u7199",
  yusui: "\u7389\u788E",
  yusui_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u9ED1\u8272\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u4EE4\u5176\u5C06\u624B\u724C\u6570\u5F03\u7F6E\u81F3\u4E0E\u4F60\u76F8\u540C\uFF1B\u2489\u4EE4\u5176\u5931\u53BBY\u70B9\u4F53\u529B\uFF08Y\u4E3A\u5176\u7684\u4F53\u529B\u503C\u51CF\u53BB\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u4E0D\u4E3A\u6B63\u65F6\u4E0D\u53EF\u9009\u62E9\uFF09\u3002",
  boyan: "\u9A73\u8A00",
  boyan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u5176\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF08\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09\uFF0C\u7136\u540E\u5176\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C\u3002",
  re_dengzhi: "\u9093\u829D",
  jianliang: "\u7B80\u4EAE",
  jianliang_info: "\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u4E0D\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002",
  weimeng: "\u5371\u76DF",
  weimeng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u81F3\u591AX\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u7B49\u91CF\u7684\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u503C\uFF09\u3002\u82E5\u4F60\u7ED9\u51FA\u7684\u724C\u70B9\u6570\u4E4B\u548C\uFF1A\u5927\u4E8E\u5F97\u5230\u7684\u724C\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u5C0F\u4E8E\u5F97\u5230\u7684\u724C\uFF0C\u5F03\u7F6E\u8BE5\u89D2\u8272\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\u3002",
  mamidi: "\u9A6C\u65E5\u78FE",
  bingjie: "\u79C9\u8282",
  bingjie_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u5F53\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u5176\u5F03\u7F6E\u4E00\u5F20\u724C\u3002\u82E5\u5176\u5F03\u7F6E\u7684\u724C\u4E0E\u4F60\u4F7F\u7528\u7684\u724C\u989C\u8272\u76F8\u540C\uFF0C\u5176\u65E0\u6CD5\u54CD\u5E94\u6B64\u724C\u3002",
  zhengding: "\u6B63\u8BA2",
  zhengding_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u4F7F\u7528\u6216\u6253\u51FA\u724C\u54CD\u5E94\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u7684\u724C\u65F6\uFF0C\u82E5\u8FD9\u4E24\u5F20\u724C\u989C\u8272\u76F8\u540C\uFF0C\u5219\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  dc_jiben: "\u5409\u672C",
  xunli: "\u8BE2\u75A0",
  xunli_info: `\u9501\u5B9A\u6280\u3002\u2460\u5F53\u6709\u9ED1\u8272\u724C\u4E0D\u4E8E${get.poptip("lieyi")}\u7684\u7ED3\u7B97\u4E2D\u56E0\u5F03\u7F6E\u800C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u82E5X\u5927\u4E8E0\uFF0C\u5219\u4F60\u5C06\u5176\u4E2D\u7684\u968F\u673AX\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u4F5C\u4E3A\u201C\u75A0\u201D\uFF08X=min(\u8FD9\u4E9B\u724C\u7684\u6570\u91CF\uFF0C9-Y)\uFF0CY=\u4F60\u7684\u201C\u75A0\u201D\u6570\uFF09\u3002\u2461\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u7528\u4EFB\u610F\u5F20\u9ED1\u8272\u624B\u724C\u4EA4\u6362\u7B49\u91CF\u7684\u201C\u75A0\u201D\u3002`,
  zhishi: "\u6307\u8A93",
  zhishi_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002\u5F53\u8BE5\u89D2\u8272\u4E8E\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u524D{\u6210\u4E3A\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\u6216\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6}\uFF0C\u4F60\u53EF\u79FB\u53BB\u4EFB\u610F\u5F20\u201C\u75A0\u201D\uFF0C\u7136\u540E\u5176\u6478\u7B49\u91CF\u7684\u724C\u3002",
  lieyi: "\u70C8\u533B",
  lieyi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C55\u793A\u6240\u6709\u201C\u75A0\u201D\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5BF9\u5176\u4F7F\u7528\u5176\u4E2D\u7684\u4E00\u5F20\u53EF\u5BF9\u5176\u4F7F\u7528\u7684\u724C\uFF08\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF09\u5E76\u91CD\u590D\u6B64\u6D41\u7A0B\uFF0C\u5E76\u5C06\u5176\u4F59\u7684\u724C\u7F6E\u4E8E\u5F03\u724C\u5806\u3002\u7136\u540E\u82E5\u5176\u672A\u4E8E\u6B64\u6D41\u7A0B\u4E2D\u56E0\u53D7\u5230\u4F24\u5BB3\u800C\u8FDB\u5165\u8FC7\u6FD2\u6B7B\u72B6\u6001\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  guanning: "\u7BA1\u5B81",
  dunshi: "\u9041\u4E16",
  dunshi_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u3010\u6740\u3011/\u3010\u95EA\u3011/\u3010\u6843\u3011/\u3010\u9152\u3011\uFF0C\u7136\u540E\u5F53\u524D\u56DE\u5408\u89D2\u8272\u4E8E\u672C\u56DE\u5408\u5185\u4E0B\u4E00\u6B21\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u9009\u62E9\u4E24\u9879\uFF1A\u2488\u9632\u6B62\u6B64\u4F24\u5BB3\u3002\u7CFB\u7EDF\u4ECE\u6280\u80FD\u540D\u4E2D\u5305\u542B\u201C\u4EC1/\u4E49/\u793C/\u667A/\u4FE1\u201D\u5B57\u6837\u7684\u6280\u80FD\u4E2D\u968F\u673A\u9009\u62E9\u4E09\u4E2A\u5176\u672A\u62E5\u6709\u7684\u6280\u80FD\uFF0C\u7136\u540E\u4F60\u4EE4\u5F53\u524D\u56DE\u5408\u89D2\u8272\u83B7\u5F97\u5176\u4E2D\u4E00\u4E2A\u6280\u80FD\u3002\u2489\u4ECE\u3016\u9041\u4E16\u3017\u4E2D\u5220\u9664\u4F60\u672C\u6B21\u4F7F\u7528\u6216\u6253\u51FA\u7684\u724C\u5E76\u83B7\u5F97\u4E00\u4E2A\u201C\u5E2D\u201D\u3002\u248A\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u201C\u5E2D\u201D\u6570\uFF09\u3002",
  dc_gaolan: "\u9AD8\u89C8",
  xizhen: "\u88AD\u9635",
  xizhen_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\u3002\u7136\u540E\u5F53\u6709\u89D2\u8272\u4E8E\u672C\u9636\u6BB5\u5185\u4F7F\u7528\u6216\u6253\u51FA\u724C\u54CD\u5E94\u4F60\u65F6\uFF0C\u8BE5\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF08\u82E5\u5176\u6EE1\u4F53\u529B\uFF0C\u6539\u4E3A\u4E24\u5F20\uFF09\u3002",
  dc_huangchengyan: "\u9EC4\u627F\u5F66",
  dcjiezhen: "\u89E3\u9635",
  dcjiezhen_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u83B7\u5F97\u3016\u516B\u9635\u3017\uFF0C\u4E14\u5176\u6240\u6709\u4E0D\u4E3A{\u9501\u5B9A\u6280\u3001\u9650\u5B9A\u6280\u3001\u89C9\u9192\u6280\u3001\u4E3B\u516C\u6280\u3001\u5E26\u6709Charlotte\u6807\u7B7E}\u7684\u6280\u80FD\u5931\u6548\u3002\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u6216\u5176\u56E0\u3010\u516B\u5366\u9635\u3011\u53D1\u8D77\u7684\u5224\u5B9A\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u4EE4\u5176\u6062\u590D\u5176\u4EE5\u6B64\u6CD5\u5931\u6548\u7684\u6240\u6709\u6280\u80FD\u5E76\u5931\u53BB\u4EE5\u6B64\u6CD5\u83B7\u5F97\u7684\u3016\u516B\u9635\u3017\uFF0C\u7136\u540E\u83B7\u5F97\u5176\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\u3002",
  dczecai: "\u62E9\u624D",
  dczecai_info: "\u9650\u5B9A\u6280\u3002\u6BCF\u8F6E\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u3016\u96C6\u667A\u3017\u76F4\u5230\u4E0B\u4E00\u8F6E\u7ED3\u675F\uFF1B\u82E5\u5176\u662F\u672C\u8F6E\u5185\u4F7F\u7528\u8FC7\u9526\u56CA\u724C\u6570\u91CF\u552F\u4E00\u6700\u591A\u7684\u89D2\u8272\uFF0C\u5219\u5176\u6267\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408\u3002",
  dcyinshi: "\u9690\u4E16",
  dcyinshi_info: "\u9501\u5B9A\u6280\u3002\u2460\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u6B64\u4F24\u5BB3\u7684\u6E20\u9053\u4E0D\u4E3A\u6709\u989C\u8272\u7684\u724C\uFF0C\u5219\u4F60\u9632\u6B62\u6B64\u4F24\u5BB3\u3002\u2461\u5F53\u6709\u56E0\u3010\u516B\u5366\u9635\u3011\u53D1\u8D77\u7684\u5224\u5B9A\u7684\u5224\u5B9A\u724C\u751F\u6548\u65F6\uFF0C\u4F60\u83B7\u5F97\u6B64\u5224\u5B9A\u724C\u3002",
  tenggongzhu: "\u6ED5\u516C\u4E3B",
  xingchong: "\u5E78\u5BA0",
  xingchong_info: "\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u58F0\u660E\u4E24\u4E2A\u81EA\u7136\u6570X\u548CY\uFF0C\u4E14(X+Y)\u2264min(5, \u4F60\u7684\u4F53\u529B\u4E0A\u9650)\u3002\u4F60\u6478X\u5F20\u724C\u5E76\u5C55\u793AY\u5F20\u624B\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5F53\u4F60\u4E8E\u672C\u8F6E\u5185\u5931\u53BB\u4E00\u5F20\u4EE5\u6B64\u6CD5\u5C55\u793A\u7684\u724C\u540E\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  liunian: "\u6D41\u5E74",
  liunian_info: "\u9501\u5B9A\u6280\u3002\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u672C\u56DE\u5408\u5185\u8FDB\u884C\u4E86\u672C\u6B21\u6E38\u620F\u7684\u7B2C\u4E00\u6B21\u6D17\u724C\uFF0C\u5219\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF1B\u82E5\u672C\u56DE\u5408\u5185\u8FDB\u884C\u4E86\u672C\u6B21\u6E38\u620F\u7684\u7B2C\u4E8C\u6B21\u6D17\u724C\uFF0C\u5219\u4F60\u4E8E\u672C\u56DE\u5408\u7ED3\u675F\u65F6\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u4E14\u672C\u5C40\u6E38\u620F\u5185\u7684\u624B\u724C\u4E0A\u9650+10\u3002",
  caimaozhangyun: "\u8521\u7441\u5F20\u5141",
  lianzhou: "\u8FDE\u821F",
  lianzhou_info: "\u9501\u5B9A\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u6A2A\u7F6E\u4F60\u7684\u6B66\u5C06\u724C\u3002\u7136\u540E\u4F60\u53EF\u6A2A\u7F6E\u4EFB\u610F\u540D\u4F53\u529B\u503C\u7B49\u4E8E\u4F60\u7684\u89D2\u8272\u3002",
  jinglan: "\u60CA\u6F9C",
  jinglan_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\uFF1A\u5927\u4E8E\u4F53\u529B\u503C\uFF0C\u4F60\u5F03\u7F6E\u56DB\u5F20\u624B\u724C\uFF1B\u7B49\u4E8E\u4F53\u529B\u503C\uFF0C\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u5C0F\u4E8E\u4F53\u529B\u503C\uFF0C\u4F60\u53D7\u52301\u70B9\u65E0\u6765\u6E90\u706B\u7130\u4F24\u5BB3\u5E76\u6478\u4E94\u5F20\u724C\u3002",
  dc_yanghu: "\u7F8A\u795C",
  dcdeshao: "\u5FB7\u52AD",
  dcdeshao_info: "\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\u3002\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u7684\u9ED1\u8272\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u5176\u624B\u724C\u6570\u4E0D\u5C0F\u4E8E\u4F60\uFF0C\u5219\u4F60\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\u3002",
  dcmingfa: "\u660E\u4F10",
  dcmingfa_info: "\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\u6CA1\u6709\u201C\u660E\u4F10\u201D\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u6B64\u724C\u4F5C\u4E3A\u201C\u660E\u4F10\u201D\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u8BB0\u5F55\u8BE5\u89D2\u8272\u548C\u6B64\u724C\u7684\u540D\u79F0\u3002\u2461\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u662F\u4F60\u3016\u660E\u4F10\u2460\u3017\u8BB0\u5F55\u7684\u89D2\u8272\uFF0C\u5219\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F9D\u6B21\u4F7F\u7528X\u5F20\u3016\u660E\u4F10\u2460\u3017\u8BB0\u5F55\u7684\u724C\uFF0C\u7136\u540E\u79FB\u53BB\u201C\u660E\u4F10\u201D\u724C\uFF08X\u4E3A\u5176\u624B\u724C\u6570\u4E14\u81F3\u5C11\u4E3A1\uFF0C\u81F3\u591A\u4E3A5\uFF09\u3002\u2462\u4E00\u540D\u89D2\u8272\u6B7B\u4EA1\u65F6\uFF0C\u82E5\u5176\u662F\u4F60\u3016\u660E\u4F10\u2460\u3017\u8BB0\u5F55\u7684\u89D2\u8272\uFF0C\u5219\u4F60\u79FB\u53BB\u201C\u660E\u4F10\u201D\u724C\u3002",
  dc_jiling: "\u7EAA\u7075",
  dcshuangren: "\u53CC\u5203",
  dcshuangren_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272A\u8FDB\u884C\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF0C\u4F60\u9009\u62E9\u4E00\u540D\u89D2\u8272B\uFF0C\u6216\u9009\u62E9\u5305\u542BA\u5728\u5185\u7684\u4E24\u540D\u89D2\u8272A\u548CB\uFF08B\u7684\u52BF\u529B\u9700\u4E0EA\u76F8\u540C\uFF09\uFF0C\u7136\u540E\u89C6\u4E3A\u5BF9\u88AB\u9009\u62E9\u7684\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\uFF09\uFF1B\u82E5\u4F60\u6CA1\u8D62\uFF0C\u5219\u4F60\u672C\u9636\u6BB5\u5185\u4E0D\u80FD\u4F7F\u7528\u3010\u6740\u3011\u3002",
  zhangxun: "\u5F20\u52CB",
  suizheng: "\u968F\u5F81",
  suizheng_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF21\uFF0C\u83B7\u5F97\u5982\u4E0B\u6548\u679C\u76F4\u5230\u5176\u4E0B\u56DE\u5408\u7ED3\u675F\uFF1A\u2460\uFF21\u4E8E\u4E0B\u56DE\u5408\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+2\u4E14\u65E0\u8DDD\u79BB\u9650\u5236\uFF1B\u2461\uFF21\u4E0B\u56DE\u5408\u7684\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u6B64\u9636\u6BB5\u5185\u53D7\u5230\u8FC7\uFF21\u9020\u6210\u7684\u4F24\u5BB3\u7684\u89D2\u8272\uFF22\uFF0C\u89C6\u4E3A\u5BF9\uFF22\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  dc_liuba: "\u5218\u5DF4",
  dczhubi: "\u94F8\u5E01",
  dczhubi_info: "\u5F53\u6709\u2666\u724C\u56E0\u5F03\u7F6E\u800C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u7CFB\u7EDF\u4ECE\u724C\u5806/\u5F03\u724C\u5806\u4E2D\u68C0\u7D22\u4E00\u5F20\u3010\u65E0\u4E2D\u751F\u6709\u3011\uFF0C\u5E76\u5C06\u6B64\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u3002",
  dcliuzhuan: "\u6D41\u8F6C",
  dcliuzhuan_tag: "\u8F6C",
  dcliuzhuan_info: "\u9501\u5B9A\u6280\u3002\u2460\u5176\u4ED6\u89D2\u8272\u4E8E\u5176\u56DE\u5408\u5185\u4E0D\u4E8E\u6478\u724C\u9636\u6BB5\u800C\u5F97\u5230\u7684\u724C\u79F0\u4E3A\u201C\u8F6C\u201D\u3002\u2461\u4F60\u4E0D\u80FD\u6210\u4E3A\u5B9E\u4F53\u724C\u4E2D\u5305\u542B\u201C\u8F6C\u201D\u7684\u724C\u7684\u76EE\u6807\u3002\u2462\u5F53\u6709\u201C\u8F6C\u201D\u76F4\u63A5\u8FDB\u5165\u5F03\u724C\u5806\u6216\u7ECF\u7531\u5904\u7406\u533A\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u83B7\u5F97\u4E4B\u3002",
  huzhao: "\u80E1\u662D",
  midu: "\u5F25\u7B03",
  midu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u5E9F\u9664\u4EFB\u610F\u4E2A\u88C5\u5907\u680F\u6216\u5224\u5B9A\u533A\uFF0C\u5E76\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u7B49\u91CF\u7684\u724C\u3002\u2489\u6062\u590D\u4E00\u4E2A\u5DF2\u7ECF\u88AB\u5E9F\u9664\u7684\u88C5\u5907\u680F\u6216\u5224\u5B9A\u533A\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u3016\u6D3B\u58A8\u3017\u76F4\u5230\u4E0B\u56DE\u5408\u5F00\u59CB\u3002",
  xianwang: "\u8D24\u671B",
  xianwang_info: "\u9501\u5B9A\u6280\u3002\u82E5\u4F60\u6709\u88AB\u5E9F\u9664\u7684\u88C5\u5907\u680F\uFF0C\u5219\u5176\u4ED6\u89D2\u8272\u81F3\u4F60\u7684\u8DDD\u79BB+1\uFF0C\u4F60\u81F3\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-1\uFF1B\u82E5\u5E9F\u9664\u7684\u88C5\u5907\u680F\u6570\u5927\u4E8E2\uFF0C\u5219\u6539\u4E3A\u8DDD\u79BB+2/-2\u3002",
  guanhai: "\u7BA1\u4EA5",
  suoliang: "\u7D22\u7CAE",
  suoliang_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u5E76\u5C55\u793A\u5176\u7684\u81F3\u591AX\u5F20\u724C\uFF08X\u4E3A\u5176\u4F53\u529B\u4E0A\u9650\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002\u82E5\u8FD9\u4E9B\u724C\u4E2D\u6709\u2665\u6216\u2663\u724C\uFF0C\u5219\u4F60\u83B7\u5F97\u8FD9\u4E9B\u724C\uFF1B\u5426\u5219\u4F60\u5F03\u7F6E\u8FD9\u4E9B\u724C\u3002",
  qinbao: "\u4FB5\u66B4",
  qinbao_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u65F6\uFF0C\u4F60\u4EE4\u6240\u6709\u624B\u724C\u6570\u4E0D\u5C0F\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u54CD\u5E94\u6B64\u724C\u3002",
  dc_lvkuanglvxiang: "\u5415\u65F7\u5415\u7FD4",
  dcshuhe: "\u6570\u5408",
  dcshuhe_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u624B\u724C\u5E76\u83B7\u5F97\u4E00\u679A\u201C\u7235\u201D\u3002\u82E5\u573A\u4E0A\u6709\u4E0E\u6B64\u724C\u70B9\u6570\u76F8\u540C\u7684\u724C\uFF0C\u5219\u4F60\u83B7\u5F97\u8FD9\u4E9B\u724C\uFF1B\u5426\u5219\u4F60\u5C06\u6B64\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002",
  dcliehou: "\u5217\u4FAF",
  dcliehou_info: "\u9501\u5B9A\u6280\u3002\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u989D\u5B9A\u6478\u724C\u6570+X\uFF1B\u7136\u540E\u6B64\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u5F03\u7F6EX\u5F20\u724C\u3002\u2489\u5931\u53BB1\u70B9\u4F53\u529B\uFF08X\u4E3A\u4F60\u7684\u201C\u7235\u201D\u6570+1\u4E14\u81F3\u591A\u4E3A6\uFF09\u3002",
  yinfuren: "\u5C39\u592B\u4EBA",
  dcyingyu: "\u5AB5\u4E88",
  dcyingyu_info: "\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E24\u540D\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\u3002\u82E5\u8FD9\u4E24\u5F20\u724C\u7684\u82B1\u8272\u4E0D\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u53E6\u4E00\u540D\u89D2\u8272\u7684\u5C55\u793A\u724C\u3002",
  dcyongbi: "\u62E5\u5B16",
  dcyongbi_info: "\u9650\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u624B\u724C\u5C55\u793A\u5E76\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u7537\u6027\u89D2\u8272\u3002\u4F60\u5C06\u3016\u5AB5\u4E88\u3017\u7684\u53D1\u52A8\u65F6\u673A\u6539\u4E3A\u201C\u51C6\u5907\u9636\u6BB5\u548C\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\u201D\u3002\u7136\u540E\u82E5\u8FD9\u4E9B\u724C\u4E2D\u5305\u542B\u7684\u82B1\u8272\u6570\uFF1A\u5927\u4E8E1\uFF0C\u5219\u4F60\u4E0E\u5176\u672C\u5C40\u6E38\u620F\u7684\u624B\u724C\u4E0A\u9650+2\uFF1B\u5927\u4E8E2\uFF0C\u5219\u5F53\u4F60\u6216\u5176\u4E8E\u672C\u5C40\u6E38\u620F\u5185\u53D7\u5230\u5927\u4E8E1\u7684\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3-1\u3002",
  dc_huangquan: "\u9EC4\u6743",
  dcquanjian: "\u529D\u8C0F",
  dcquanjian_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u9879\u5404\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\u6D41\u7A0B\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272A\uFF1A\u2488\u4EE4A\u5BF9\u5176\u653B\u51FB\u8303\u56F4\u5185\u7684\u53E6\u4E00\u540D\u89D2\u8272B\u9020\u62101\u70B9\u4F24\u5BB3\u3002\u2489\u4EE4A\u5C06\u624B\u724C\u6570\u8C03\u6574\u81F3\u624B\u724C\u4E0A\u9650\uFF08\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09\uFF0C\u4E14\u5176\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u624B\u724C\u3002\u7136\u540EA\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u6267\u884C\u6B64\u6D41\u7A0B\u3002\u2489\u672C\u56DE\u5408\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+1\u3002",
  dctujue: "\u9014\u7EDD",
  dctujue_info: "\u9650\u5B9A\u6280\u3002\u5F53\u4F60\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6240\u6709\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u7136\u540E\u4F60\u56DE\u590DX\u70B9\u4F53\u529B\u5E76\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u4EE5\u6B64\u6CD5\u4EA4\u7ED9\u5176\u724C\u7684\u6570\u91CF\uFF0C\u4E14\u81F3\u5C11\u4E3A5\uFF09\u3002",
  dctujue_append: '<span style="font-family: yuanli"><li>\u6E29\u99A8\u63D0\u793A\uFF1A<br>\u65E0\u540D\u6740\u73B0\u7248\u672C\u9EC4\u6743\u4F53\u529B\u503C\u548C\u3010\u9014\u7EDD\u3011\u5747\u4E3A\u6D77\u5916\u670D\u7248</span>',
  chengui: "\u9648\u73EA",
  dcyingtu: "\u8425\u56FE",
  dcyingtu_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u7684\u4E0A\u5BB6/\u4E0B\u5BB6\u4E8E\u6478\u724C\u9636\u6BB5\u5916\u5F97\u5230\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4F60\u7684\u4E0B\u5BB6/\u4E0A\u5BB6\u3002\u82E5\u4F60\u7ED9\u51FA\u7684\u724C\u4E3A\u88C5\u5907\u724C\uFF0C\u5219\u5176\u4F7F\u7528\u4E4B\u3002",
  dccongshi: "\u4ECE\u52BF",
  dccongshi_info: "\u9501\u5B9A\u6280\u3002\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u7684\u88C5\u5907\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u5176\u88C5\u5907\u533A\u5185\u7684\u724C\u6570\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  wanglie: "\u738B\u70C8",
  dcchongwang: "\u5D07\u671B",
  dcchongwang_info: "\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u65F6\uFF0C\u82E5\u4F60\u662F\u672C\u5C40\u6E38\u620F\u5185\u4E0A\u4E00\u5F20\u88AB\u4F7F\u7528\u7684\u724C\u7684\u4F7F\u7528\u8005\uFF0C\u5219\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u4EE4\u5176\u4E8E\u6B64\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\u6536\u56DE\u6B64\u724C\u5BF9\u5E94\u7684\u6240\u6709\u5B9E\u4F53\u724C\uFF1B\u2489\u4EE4\u6B64\u724C\u65E0\u6548\u3002",
  dchuagui: "\u5316\u5F52",
  dchuagui_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u81F3\u591AX\u540D\u6709\u724C\u7684\u5176\u4ED6\u89D2\u8272\uFF08X\u4E3A\u5B58\u6D3B\u89D2\u8272\u6570\u6700\u591A\u9635\u8425\u7684\u5B58\u6D3B\u89D2\u8272\u6570\u4E14\u4F60\u9009\u62E9\u7684\u89D2\u8272\u5176\u4ED6\u89D2\u8272\u4E0D\u53EF\u89C1\uFF09\u3002\u8FD9\u4E9B\u89D2\u8272\u540C\u65F6\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u2489\u5C55\u793A\u4E00\u5F20\u724C\u3002\u82E5\u8FD9\u4E9B\u89D2\u8272\u5747\u9009\u62E9\u9009\u9879\u4E8C\uFF0C\u5219\u4F60\u83B7\u5F97\u6240\u6709\u5C55\u793A\u724C\u3002",
  gongsundu: "\u516C\u5B59\u5EA6",
  dczhenze: "\u9707\u6CFD",
  dczhenze_info: "\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EE4\u6240\u6709\u624B\u724C\u6570\u4E0E\u4F53\u529B\u503C\u5927\u5C0F\u5173\u7CFB\u4E0E\u4F60\u4E0D\u540C\u7684\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B2.\u4EE4\u6240\u6709\u624B\u724C\u6570\u548C\u4F53\u529B\u503C\u5173\u7CFB\u4E0E\u4F60\u76F8\u540C\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  dcanliao: "\u5B89\u8FBD",
  dcanliao_info: "\u51FA\u724C\u9636\u6BB5\u9650X\u6B21\uFF08X\u4E3A\u7FA4\u52BF\u529B\u89D2\u8272\u6570\uFF09\u3002\u4F60\u53EF\u4EE5\u91CD\u94F8\u4E00\u540D\u89D2\u8272\u7684\u4E00\u5F20\u724C\u3002",
  dc_yuejiu: "\u4E50\u5C31",
  dccuijin: "\u50AC\u8FDB",
  dccuijin_info: "\u5F53\u4F60\u6216\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u4EE4\u6B64\u724C\u7684\u4F24\u5BB3\u57FA\u6570+1\u3002\u7136\u540E\u5F53\u6B64\u724C\u88AB\u76EE\u6807\u89D2\u8272\u62B5\u6D88\u6216\u65E0\u6548\u6216\u9632\u6B62\u4F24\u5BB3\u540E\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u5E76\u5BF9\u4F7F\u7528\u8005\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  panghui: "\u5E9E\u4F1A",
  dcyiyong: "\u5F02\u52C7",
  dcyiyong_info: "\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u6709\u724C\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u5176\u540C\u65F6\u5F03\u7F6E\u81F3\u5C11\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u7684\u70B9\u6570\u4E4B\u548C\uFF1A\u4E0D\u5927\u4E8E\u5176\uFF0C\u4F60\u6478X+1\u5F20\u724C\uFF1B\u4E0D\u5C0F\u4E8E\u5176\uFF0C\u6B64\u4F24\u5BB3+1\uFF08X\u4E3A\u5176\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u6570\uFF09\u3002",
  dcsuchou: "\u5919\u4EC7",
  dcsuchou_info: "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5931\u53BB1\u70B9\u4F53\u529B\u6216\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u672C\u9636\u6BB5\u4F7F\u7528\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94\uFF1B\u2461\u5931\u53BB\u3016\u5919\u4EC7\u3017\u3002",
  chenjiao: "\u9648\u77EB",
  dcxieshoux: "\u534F\u5B88/\u6E05\u4E25",
  dcxieshou: "\u534F\u5B88",
  dcxieshou_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4E00\u540D\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u81F3\u5176\u7684\u8DDD\u79BB\u4E0D\u5927\u4E8E2\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4F60\u7684\u624B\u724C\u4E0A\u9650-1\uFF0C\u7136\u540E\u5176\u9009\u62E9\u4E00\u9879\uFF1A1.\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B2.\u590D\u539F\uFF0C\u6478\u4E24\u5F20\u724C\u3002",
  dcqingyan: "\u6E05\u4E25",
  dcqingyan_info: "\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\u3002\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u9ED1\u8272\u724C\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\uFF1A\u5C0F\u4E8E\u4F53\u529B\u503C\uFF0C\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u8865\u81F3\u4F53\u529B\u4E0A\u9650\uFF1B\u4E0D\u5C0F\u4E8E\u4F53\u529B\u503C\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u4EE4\u4F60\u7684\u624B\u724C\u4E0A\u9650+1\u3002",
  dcqizi: "\u5F03\u5B50",
  dcqizi_info: "\u9501\u5B9A\u6280\u3002\u4F60\u4E0D\u80FD\u5BF9\u81F3\u5176\u7684\u8DDD\u79BB\u5927\u4E8E2\u4E14\u6B63\u5728\u8FDB\u884C\u6FD2\u6B7B\u6D41\u7A0B\u7684\u89D2\u8272\u4F7F\u7528\u3010\u6843\u3011\u3002",
  leibo: "\u96F7\u8584",
  dcsilve: "\u79C1\u63A0",
  dcsilve_info: "\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF08\u5BF9\u5176\u4ED6\u89D2\u8272\u4E0D\u53EF\u89C1\uFF09\uFF0C\u79F0\u4E3A\u201C\u79C1\u63A0\u201D\u89D2\u8272\u3002\u7136\u540E\u4F60\u83B7\u5F97\u4EE5\u4E0B\u6548\u679C\uFF1A\u2460\u5F53\u201C\u79C1\u63A0\u201D\u89D2\u8272\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u672A\u56E0\u6B64\u6548\u679C\u5F97\u5230\u8FC7\u53D7\u4F24\u89D2\u8272\u7684\u724C\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u53D7\u4F24\u89D2\u8272\u4E00\u5F20\u724C\uFF1B\u2461\u5F53\u201C\u79C1\u63A0\u201D\u89D2\u8272\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F24\u5BB3\u6765\u6E90\u5B58\u6D3B\uFF0C\u4F60\u987B\u5BF9\u4F24\u5BB3\u6765\u6E90\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\uFF0C\u5426\u5219\u4F60\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u3002",
  dcshuaijie: "\u8870\u52AB",
  dcshuaijie_info: "\u9650\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E0E\u88C5\u5907\u533A\u91CC\u7684\u724C\u6570\u5747\u5927\u4E8E\u201C\u79C1\u63A0\u201D\u89D2\u8272\uFF0C\u6216\u6CA1\u6709\u89D2\u8272\u6709\u201C\u79C1\u63A0\u201D\uFF0C\u4F60\u53EF\u4EE5\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u9879\uFF1A1.\u83B7\u5F97\u201C\u79C1\u63A0\u201D\u89D2\u8272\u81F3\u591A\u4E09\u5F20\u724C\uFF1B2.\u4ECE\u724C\u5806\u968F\u673A\u83B7\u5F97\u4E09\u5F20\u7C7B\u578B\u5404\u4E0D\u540C\u7684\u724C\u3002\u6700\u540E\u5C06\u4F60\u7684\u201C\u79C1\u63A0\u201D\u89D2\u8272\u6539\u4E3A\u4F60\u3002",
  dc_sp_jiaxu: "\u65B0\u6740SP\u8D3E\u8BE9",
  dc_sp_jiaxu_prefix: "\u65B0\u6740SP",
  dcjianshu: "\u95F4\u4E66",
  dcjianshu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5E76\u9009\u62E9\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u4EE4\u524D\u8005\u4E0E\u540E\u8005\u62FC\u70B9\u3002\u8D62\u7684\u89D2\u8272\u968F\u673A\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u6CA1\u8D62\u7684\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u82E5\u6709\u89D2\u8272\u56E0\u6B64\u6B7B\u4EA1\uFF0C\u4F60\u4EE4\u4F60\u3016\u95F4\u4E66\u3017\u4E8E\u6B64\u9636\u6BB5\u53D1\u52A8\u7684\u6B21\u6570\u4E0A\u9650+1\u3002",
  dcyongdi: "\u62E5\u5AE1",
  dcyongdi_info: "\u9650\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u7537\u6027\u89D2\u8272\uFF0C\u82E5\u5176\uFF1A\u4F53\u529B\u4E0A\u9650\u6216\u4F53\u529B\u503C\u6700\u5C11\uFF0C\u5176\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u624B\u724C\u6570\u6700\u5C11\uFF0C\u5176\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u4F53\u529B\u4E0A\u9650\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
  liupi: "\u65B0\u6740\u5218\u8F9F",
  liupi_prefix: "\u65B0\u6740",
  dcjuying: "\u8E1E\u8425",
  dcjuying_info: "\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u4E8E\u6B64\u9636\u6BB5\u5185\u4F7F\u7528\u3010\u6740\u3011\u6216\u3010\u9152\u3011\u7684\u6B21\u6570\u672A\u8FBE\u5230\u4E0A\u9650\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4EFB\u610F\u9879\uFF1A1.\u4E0B\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\uFF1B2.\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+2\uFF1B3.\u6478\u4E09\u5F20\u724C\u3002\u82E5\u4F60\u9009\u62E9\u7684\u9879\u6570\u8D85\u8FC7\u4E86\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
  dc_huanghao: "\u65B0\u6740\u9EC4\u7693",
  dc_huanghao_prefix: "\u65B0\u6740",
  dcqinqing: "\u5BDD\u60C5",
  dcqinqing_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5185\u5305\u542B\u4E00\u53F7\u4F4D\u7684\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C\u3002\u7136\u540E\u82E5\u5176\u624B\u724C\u6570\u5927\u4E8E\u4E00\u53F7\u4F4D\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  dccunwei: "\u5B58\u754F",
  dccunwei_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u6210\u4E3A\u9526\u56CA\u724C\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u662F\u552F\u4E00\u76EE\u6807\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u5426\u5219\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
  dc_zhaotongzhaoguang: "\u8D75\u7EDF\u8D75\u5E7F",
  dcqingren: "\u9752\u5203",
  dcqingren_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u53D1\u52A8\u3016\u7FCA\u8D5E\u3017\u7684\u6B21\u6570\uFF09\u3002",
  dclongyuan: "\u9F99\u6E0A",
  dclongyuan_info: "\u89C9\u9192\u6280\u3002\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u5C40\u6E38\u620F\u5DF2\u53D1\u52A8\u8FC7\u81F3\u5C11\u4E09\u6B21\u3016\u7FCA\u8D5E\u3017\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u5C06\u3016\u7FCA\u8D5E\u3017\u4FEE\u6539\u4E3A\u201C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u57FA\u672C\u724C\u5F53\u4EFB\u610F\u57FA\u672C\u724C\u4F7F\u7528\u6216\u6253\u51FA\u201D\u3002",
  zhenghun: "\u90D1\u6D51",
  dcqiangzhi: "\u5F3A\u5CD9",
  dcqiangzhi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4F60\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u5171\u8BA1\u4E09\u5F20\u724C\u3002\u7136\u540E\u82E5\u4F60\u4E0E\u5176\u4E4B\u4E2D\u6709\u89D2\u8272\u56E0\u6B64\u5931\u53BB\u4E86\u4E09\u5F20\u724C\uFF0C\u8BE5\u89D2\u8272\u5BF9\u53E6\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  dcpitian: "\u8F9F\u7530",
  dcpitian_info: "\u2460\u5F53\u4F60\u7684\u724C\u88AB\u5F03\u7F6E\u540E\uFF0C\u6216\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650+1\u3002\u2461\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5C0F\u4E8E\u624B\u724C\u4E0A\u9650\uFF0C\u4F60\u53EF\u4EE5\u6478\u81F3\u624B\u724C\u4E0A\u9650\uFF08\u81F3\u591A\u6478\u4E94\u5F20\uFF09\uFF0C\u7136\u540E\u91CD\u7F6E\u56E0\u3016\u8F9F\u7530\u2460\u3017\u589E\u52A0\u7684\u624B\u724C\u4E0A\u9650\u3002",
  furongfuqian: "\u5085\u809C\u5085\u4F65",
  dcxuewei: "\u8840\u536B",
  dcxuewei_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u4F53\u529B\u503C\u4E0D\u5927\u4E8E\u4F60\u7684\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u5982\u4E0B\u6548\u679C\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u65F6\uFF1A\u5F53\u5176\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u7136\u540E\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\uFF08\u82E5\u8BE5\u89D2\u8272\u4E3A\u4F60\uFF0C\u5219\u6539\u4E3A\u4F60\u6478\u4E00\u5F20\u724C\uFF09\u3002",
  dcyuguan: "\u5FA1\u5173",
  dcyuguan_info: "\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u591A\uFF0C\u4F60\u53EF\u4EE5\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u4EE4\u81F3\u591AX\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\u3002",
  qinlang: "\u79E6\u6717",
  dchaochong: "\u660A\u5BA0",
  dchaochong_info: "\u5F53\u4F60\u4F7F\u7528\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u6478\u81F3\u6216\u5F03\u7F6E\u81F3\u4F60\u7684\u624B\u724C\u4E0A\u9650\u6570\uFF08\u81F3\u591A\u6478\u4E94\u5F20\uFF09\u3002\u7136\u540E\u82E5\u4F60\u4EE5\u6B64\u6CD5\uFF1A\u5F97\u5230\u724C\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650-1\uFF1B\u5931\u53BB\u724C\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650+1\u3002",
  dcjinjin: "\u77DC\u8C28",
  dcjinjin_info: "\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\u3002\u5F53\u4F60\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u91CD\u7F6E\u56E0\u3016\u660A\u5BA0\u3017\u589E\u52A0\u6216\u51CF\u5C11\u7684\u624B\u724C\u4E0A\u9650\uFF0C\u4EE4\u4F24\u5BB3\u6765\u6E90\u5F03\u7F6E\u81F3\u591AX\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u6478Y\u5F20\u724C\uFF08X\u4E3A\u4F60\u4EE5\u6B64\u6CD5\u53D8\u5316\u7684\u624B\u724C\u4E0A\u9650\u4E14\u81F3\u5C11\u4E3A1\uFF0CY\u4E3AX\u51CF\u5176\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u6570\uFF09\u3002",
  xianglang: "\u5411\u6717",
  dckanji: "\u52D8\u96C6",
  dckanji_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\u3002\u4F60\u53EF\u4EE5\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u82E5\u82B1\u8272\u5747\u4E0D\u540C\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\u3002\u7136\u540E\u82E5\u4F60\u7684\u624B\u724C\u56E0\u6B64\u5305\u542B\u4E86\u56DB\u79CD\u82B1\u8272\uFF0C\u4F60\u8DF3\u8FC7\u4E0B\u4E00\u4E2A\u5F03\u724C\u9636\u6BB5\u3002",
  dcqianzheng: "\u6106\u6B63",
  dcqianzheng_info: "\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\u3002\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u91CD\u94F8\u4E24\u5F20\u724C\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u91CD\u94F8\u7684\u724C\u4E2D\u6CA1\u6709\u4E0E\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u7684\u724C\u7C7B\u522B\u76F8\u540C\u7684\u724C\uFF0C\u4F60\u4E8E\u6B64\u724C\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u8FDB\u5165\u5F03\u724C\u5806\u540E\u83B7\u5F97\u6B64\u724C\u5BF9\u5E94\u7684\u6240\u6709\u5B9E\u4F53\u724C\u3002",
  qiaorui: "\u6865\u8564",
  dcaishou: "\u9698\u5B88",
  dcaishou_tag: "\u9698",
  dcaishou_info: "\u2460\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6478X\u5F20\u724C\uFF0C\u79F0\u4E3A\u201C\u9698\u201D\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09\u3002\u2461\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u5F03\u7F6E\u6240\u6709\u201C\u9698\u201D\uFF0C\u82E5\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u6570\u5927\u4E8E\u4F53\u529B\u503C\u4E14\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u5C0F\u4E8E9\uFF0C\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u3002\u2462\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u5931\u53BB\u6700\u540E\u4E00\u5F20\u201C\u9698\u201D\u540E\uFF0C\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  dcsaowei: "\u626B\u56F4",
  dcsaowei_info: "\u5F53\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u6B64\u724C\u7684\u76EE\u6807\u89D2\u8272\u4E0D\u5305\u542B\u4F60\u4E14\u5747\u5728\u4F60\u7684\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u201C\u9698\u201D\u5F53\u505A\u3010\u6740\u3011\u5BF9\u6240\u6709\u76EE\u6807\u89D2\u8272\u4F7F\u7528\u3002\u4EE5\u6B64\u6CD5\u8F6C\u5316\u7684\u3010\u6740\u3011\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u82E5\u6B64\u3010\u6740\u3011\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u83B7\u5F97\u6B64\u3010\u6740\u3011\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u3002",
  yuantanyuanxiyuanshang: "\u8881\u8C2D\u8881\u5C1A\u8881\u7199",
  dcneifa: "\u5185\u4F10",
  dcneifa_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u5F03\u7F6E\u7684\u724C\u7C7B\u578B\u4E3A\uFF1A\u57FA\u672C\u724C\uFF0C\u672C\u9636\u6BB5\u4F60\u4E0D\u80FD\u4F7F\u7528\u9526\u56CA\u724C\uFF0C\u4E14\u3010\u6740\u3011\u7684\u4F7F\u7528\u6B21\u6570\u4E0A\u9650+X\u4E14\u53EF\u4EE5\u989D\u5916\u6307\u5B9A\u4E00\u540D\u76EE\u6807\uFF1B\u9526\u56CA\u724C\uFF0C\u672C\u9636\u6BB5\u4F60\u4E0D\u80FD\u4F7F\u7528\u57FA\u672C\u724C\uFF0C\u4E14\u4F7F\u7528\u666E\u901A\u9526\u56CA\u724C\u9009\u62E9\u76EE\u6807\u65F6\u53EF\u4EE5\u589E\u52A0\u6216\u51CF\u5C11\u4E00\u4E2A\u76EE\u6807\uFF08X\u4E3A\u4F60\u53D1\u52A8\u3016\u5185\u4F10\u3017\u5F03\u724C\u540E\u624B\u724C\u4E2D\u56E0\u3016\u5185\u4F10\u3017\u800C\u4E0D\u80FD\u4F7F\u7528\u7684\u724C\u7684\u6570\u91CF\u4E14\u6700\u591A\u4E3A5\u3002\u4F60\u4EE5\u6B64\u6CD5\u9009\u62E9\u7684\u989D\u5916\u76EE\u6807\u5747\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\u3002",
  dc_sunziliufang: "\u65B0\u6740\u5B59\u8D44\u5218\u653E",
  dc_sunziliufang_prefix: "\u65B0\u6740",
  dcqinshen: "\u52E4\u614E",
  dcqinshen_info: "\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478X\u5F20\u724C\uFF08X\u4E3A\u672C\u56DE\u5408\u672A\u8FDB\u5165\u8FC7\u5F03\u724C\u5806\u7684\u82B1\u8272\u6570\uFF09\u3002",
  dcweidang: "\u4F2A\u8C20",
  dcweidang_info: "\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u5B57\u6570\u4E3AX\u7684\u724C\u7F6E\u4E8E\u724C\u5806\u5E95\uFF0C\u7136\u540E\u83B7\u5F97\u724C\u5806\u91CC\u4E00\u5F20\u5B57\u6570\u4E3AX\u7684\u724C\uFF08X\u4E3A\u672C\u56DE\u5408\u672A\u8FDB\u5165\u8FC7\u5F03\u724C\u5806\u7684\u82B1\u8272\u6570\uFF09\u3002\u82E5\u4F60\u80FD\u4F7F\u7528\u6B64\u724C\uFF0C\u4F60\u4F7F\u7528\u4E4B\u3002",
  mengjie: "\u5B5F\u8282",
  dcyinlu: "\u5F15\u8DEF",
  dcyinlu_info: `\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u4E09\u540D\u89D2\u8272\u4F9D\u6B21\u5206\u522B\u83B7\u5F97${get.poptip("dcyinlu_lequan")}\u3001${get.poptip("dcyinlu_huoxi")}\u3001${get.poptip("dcyinlu_zhangqi")}\u6807\u8BB0\uFF08\u82E5\u573A\u4E0A\u89D2\u8272\u6570\u4E3A2\u5219\u6539\u4E3A\u4EE4\u8FD9\u4E24\u540D\u89D2\u8272\u4F9D\u6B21\u83B7\u5F97\u201C\u4E50\u6CC9\u201D\u548C\u201C\u85FF\u6EAA\u201D\uFF0C\u4E4B\u540E\u968F\u673A\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u201C\u7634\u6C14\u201D\uFF09\uFF0C\u7136\u540E\u4F60\u83B7\u5F97${get.poptip("dcyinlu_yunxiang")}\u6807\u8BB0\u5E76\u83B7\u5F971\u70B9\u201C\u82B8\u9999\u201D\u503C\u3002\u2461\u51C6\u5907\u9636\u6BB5/\u6709\u3016\u5F15\u8DEF\u3017\u6807\u8BB0\u7684\u89D2\u8272\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53EF\u4EE5\u79FB\u52A8\u4E00\u540D\u89D2\u8272\u76841\u679A/\u5176\u7684\u6240\u6709\u3016\u5F15\u8DEF\u3017\u6807\u8BB0\u3002`,
  dcyinlu_lequan: "\u4E50\u6CC9",
  dcyinlu_lequan_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u2666\u724C\uFF0C\u7136\u540E\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  dcyinlu_huoxi: "\u85FF\u6EAA",
  dcyinlu_huoxi_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u2665\u724C\uFF0C\u7136\u540E\u6478\u4E24\u5F20\u724C\u3002",
  dcyinlu_zhangqi: "\u7634\u6C14",
  dcyinlu_zhangqi_info: "\u9501\u5B9A\u6280\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u987B\u5F03\u7F6E\u4E00\u5F20\u2660\u724C\uFF0C\u5426\u5219\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  dcyinlu_yunxiang: "\u82B8\u9999",
  dcyinlu_yunxiang_info: "\u2460\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u2663\u724C\uFF0C\u83B7\u5F971\u70B9\u201C\u82B8\u9999\u201D\u503C\u3002\u2461\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6263\u51CF\u6240\u6709\u201C\u82B8\u9999\u201D\u503C\uFF0C\u51CF\u5C11\u7B49\u91CF\u7684\u4F24\u5BB3\u3002",
  dcyouqi: "\u5E7D\u6816",
  dcyouqi_info: "\u9501\u5B9A\u6280\u3002\u5F53\u5176\u4ED6\u89D2\u8272\u56E0\u3016\u5F15\u8DEF\u3017\u6807\u8BB0\u5F03\u7F6E\u724C\u540E\uFF0C\u4F60\u6709\u4E00\u5B9A\u6982\u7387\u83B7\u5F97\u6B64\u724C\u3002",
  dcyouqi_faq: "\u3016\u5E7D\u6816\u3017\u6982\u7387<br>",
  dcyouqi_faq_info: "\u5F53\u6EE1\u8DB3\u3016\u5E7D\u6816\u3017\u6761\u4EF6\u65F6\uFF0C\u7CFB\u7EDF\u751F\u6210\u4E00\u4E2A\u968F\u673A\u6570X\u2208[0,1)\u3002\u82E5X\u5C0F\u4E8E(1.25-0.25Y)\uFF0C\u6216\u5E78\u8FD0\u661F\u6A21\u5F0F\u5DF2\u5F00\u542F\uFF0C\u4F60\u83B7\u5F97\u6B64\u724C\uFF08Y\u4E3A\u4F60\u81F3\u8BE5\u89D2\u8272\u7684\u8DDD\u79BB\uFF09\u3002",
  dc_sunhanhua: "\u5B59\u5BD2\u534E",
  dchuiling: "\u6C47\u7075",
  dchuiling_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u82E5\u6B64\u724C\u989C\u8272\u4E3A\u5F03\u724C\u5806\u4E2D\u6570\u91CF\u8F83\u5C11\u7684\u989C\u8272\uFF0C\u4F60\u83B7\u5F971\u679A\u201C\u7075\u201D\u6807\u8BB0\u3002\u82E5\u5F03\u724C\u5806\u4E2D\uFF1A\u7EA2\u8272\u724C\u6570\u5927\u4E8E\u9ED1\u8272\u724C\u6570\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u9ED1\u8272\u724C\u6570\u5927\u4E8E\u7EA2\u8272\u724C\u6570\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u3002",
  dcchongxu: "\u51B2\u865A",
  dcchongxu_info: `\u9650\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u82E5\u201C\u7075\u201D\u6570\u4E0D\u5C0F\u4E8E4\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB${get.poptip("dchuiling")}\uFF0C\u589E\u52A0X\u70B9\u4F53\u529B\u4E0A\u9650\uFF08X\u4E3A\u4F60\u7684\u201C\u7075\u201D\u6570\u4E14\u81F3\u591A\u4E3A\u6E38\u620F\u4EBA\u6570\uFF09\uFF0C\u7136\u540E\u83B7\u5F97${get.poptip("dctaji")}\u548C${get.poptip("dcqinghuang")}\u3002`,
  dctaji: "\u8E0F\u5BC2",
  dctaji_info: "\u5F53\u4F60\u5931\u53BB\u624B\u724C\u65F6\uFF0C\u6839\u636E\u4F60\u5931\u53BB\u724C\u7684\u539F\u56E0\u6267\u884C\u4EE5\u4E0B\u6548\u679C\uFF1A1.\u4F7F\u7528\uFF1A\u4F60\u5F03\u7F6E\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C\uFF1B2.\u6253\u51FA\uFF1A\u4F60\u6478\u4E00\u5F20\u724C\uFF1B3.\u5F03\u7F6E\uFF1A\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B4.\u5176\u4ED6\uFF1A\u4F60\u4E0B\u4E00\u6B21\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
  dcqinghuang: "\u9752\u8352",
  dcqinghuang_info: `\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u4F60\u4E8E\u672C\u56DE\u5408\u53D1\u52A8${get.poptip("dctaji")}\u65F6\u989D\u5916\u968F\u673A\u6267\u884C\u4E00\u79CD\u6548\u679C\u3002`,
  dc_huojun: "\u970D\u5CFB",
  dcgue: "\u5B64\u627C",
  dcgue_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u9700\u8981\u4E8E\u56DE\u5408\u5916\u4F7F\u7528\u6216\u6253\u51FA\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u53D1\u52A8\u6B64\u6280\u80FD\uFF1A\u4F60\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u82E5\u5176\u4E2D\u3010\u6740\u3011\u548C\u3010\u95EA\u3011\u7684\u6570\u91CF\u4E4B\u548C\u4E0D\u8D85\u8FC71\uFF0C\u4F60\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u6B64\u724C\u3002",
  dcsigong: "\u4F3A\u653B",
  dcsigong_info: "\u5176\u4ED6\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u4E8E\u672C\u56DE\u5408\u5185\u4F7F\u7528\u724C\u88AB\u54CD\u5E94\u8FC7\uFF0C\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u6478\u81F3\u6216\u5F03\u7F6E\u81F31\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u9700\u4F7F\u7528X\u5F20\u3010\u95EA\u3011\u62B5\u6D88\u7684\u3010\u6740\u3011\uFF0C\u4E14\u6B64\u3010\u6740\u3011\u7684\u4F24\u5BB3\u57FA\u6570+1\uFF08X\u4E3A\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u6570\u4E14\u81F3\u5C11\u4E3A1\uFF09\u3002\u5F53\u4F60\u4EE5\u6B64\u6CD5\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u8BE5\u6280\u80FD\u4E8E\u672C\u8F6E\u5931\u6548\u3002",
  peiyuanshao: "\u88F4\u5143\u7ECD",
  oldmoyu: "\u6CA1\u6B32",
  oldmoyu_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\uFF0C\u4E14\u6B64\u3010\u6740\u3011\u4F24\u5BB3\u57FA\u6570\u4E3AX\uFF08X\u4E3A\u4F60\u4E8E\u672C\u56DE\u5408\u53D1\u52A8\u6B64\u6280\u80FD\u7684\u6B21\u6570\uFF09\u3002\u82E5\u6B64\u3010\u6740\u3011\u5BF9\u4F60\u9020\u6210\u4E86\u4F24\u5BB3\uFF0C\u4F60\u4EE4\u6B64\u6280\u80FD\u4E8E\u672C\u56DE\u5408\u5931\u6548\u3002",
  dcmoyu: "\u6CA1\u6B32",
  dcmoyu_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\u3002\u82E5\u6B64\u3010\u6740\u3011\uFF1A\u672A\u5BF9\u4F60\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u5C06\u6B64\u6280\u80FD\u4E8E\u6B64\u9636\u6BB5\u4E0B\u6B21\u83B7\u5F97\u7684\u724C\u6570\u6539\u4E3A\u4E24\u5F20\uFF1B\u5BF9\u4F60\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u4EE4\u6B64\u6280\u80FD\u4E8E\u672C\u56DE\u5408\u5931\u6548\u3002",
  zhangchu: "\u5F20\u695A",
  dcjizhong: "\u96C6\u4F17",
  dcjizhong_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5176\u9009\u62E9\u4E00\u9879\uFF1A1.\u82E5\u5176\u6CA1\u6709\u201C\u4FE1\u4F17\u201D\u6807\u8BB0\uFF0C\u5176\u83B7\u5F97\u201C\u4FE1\u4F17\u201D\u6807\u8BB0\uFF1B2.\u4F60\u83B7\u5F97\u5176\u4E09\u5F20\u724C\u3002",
  dcrihui: "\u65E5\u5F57",
  dcrihui_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u4F7F\u7528\u666E\u901A\u9526\u56CA\u724C\u6216\u9ED1\u8272\u57FA\u672C\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u6B64\u724C\u7684\u76EE\u6807\u6570\u4E3A1\u4E14\u76EE\u6807\u4E0D\u4E3A\u4F60\uFF0C\u4E14\u5176\uFF1A\u6CA1\u6709\u201C\u4FE1\u4F17\u201D\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u6240\u6709\u6709\u201C\u4FE1\u4F17\u201D\u7684\u89D2\u8272\u4F9D\u6B21\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u4E0E\u6B64\u724C\u724C\u540D\u548C\u5C5E\u6027\u76F8\u540C\u7684\u724C\uFF1B\u6709\u201C\u4FE1\u4F17\u201D\uFF0C\u5219\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u724C\u3002",
  dcguangshi: "\u5149\u566C",
  dcguangshi_info: "\u9501\u5B9A\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u6240\u6709\u5176\u4ED6\u89D2\u8272\u5747\u6709\u201C\u4FE1\u4F17\u201D\uFF0C\u4F60\u6478X\u5F20\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B\uFF08X\u4E3A\u5168\u573A\u201C\u4FE1\u4F17\u201D\u6570\uFF09\u3002",
  dongwan: "\u8463\u7EFE",
  dcshengdu: "\u751F\u5992",
  dcshengdu_info: "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u5176\u83B7\u5F971\u679A\u201C\u751F\u5992\u201D\u6807\u8BB0\u3002\u6709\u201C\u751F\u5992\u201D\u6807\u8BB0\u7684\u89D2\u8272\u4E8E\u6478\u724C\u9636\u6BB5\u5F97\u5230\u724C\u540E\uFF0C\u4F60\u6478X\u5F20\u724C\uFF0C\u7136\u540E\u5176\u79FB\u53BB\u6240\u6709\u201C\u751F\u5992\u201D\u6807\u8BB0\uFF08X\u4E3A\u6478\u724C\u6570\u4E58\u4EE5\u5176\u62E5\u6709\u7684\u201C\u751F\u5992\u201D\u6807\u8BB0\u6570\uFF09\u3002",
  dcjieling: "\u4ECB\u7EEB",
  dcjieling_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u79CD\u82B1\u8272\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E24\u5F20\u82B1\u8272\u4E0D\u540C\u7684\u624B\u724C\u5F53\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u65E0\u4EFB\u4F55\u6B21\u6570\u9650\u5236\u7684\u3010\u6740\u3011\u4F7F\u7528\u3002\u7136\u540E\u82E5\u6B64\u3010\u6740\u3011\uFF1A\u9020\u6210\u4E86\u4F24\u5BB3\uFF0C\u6240\u6709\u76EE\u6807\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u6240\u6709\u76EE\u6807\u89D2\u8272\u4F9D\u6B21\u83B7\u5F971\u679A\u201C\u751F\u5992\u201D\u6807\u8BB0\u3002",
  yuanyin: "\u8881\u80E4",
  dcmoshou: "\u58A8\u5B88",
  dcmoshou_info: "\u5F53\u4F60\u6210\u4E3A\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u7684\u9ED1\u8272\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4F53\u529B\u4E0A\u9650\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u4F60\u4EE5\u6B64\u6CD5\u6478\u7684\u724C\u6570\uFF1A\u5927\u4E8E1\uFF0C\u4F60\u4EE4\u4E0B\u6B21\u4EE5\u6B64\u6CD5\u6478\u7684\u724C\u6570-1\uFF1B\u4E3A1\uFF0C\u5C06\u6B64\u6280\u80FD\u6478\u724C\u6570\u91CD\u7F6E\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u3002",
  dcyunjiu: "\u8FD0\u67E9",
  dcyunjiu_info: "\u4E00\u540D\u89D2\u8272\u6B7B\u4EA1\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u5176\u6B64\u6B21\u5F03\u7F6E\u7684\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u7136\u540E\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  gaoxiang: "\u9AD8\u7FD4",
  dcchiying: "\u9A70\u5E94",
  dcchiying_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u4F53\u529B\u4E0D\u5927\u4E8E\u4F60\u7684\u89D2\u8272\uFF0C\u4EE4\u5176\u53EF\u4EE5\u5F03\u7F6E\u5176\u653B\u51FB\u8303\u56F4\u5185\u7684\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u5404\u4E00\u5F20\u724C\u3002\u7136\u540E\u82E5\u8BE5\u89D2\u8272\u4E0D\u4E3A\u4F60\uFF0C\u5176\u83B7\u5F97\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u4E2D\u6240\u6709\u7684\u57FA\u672C\u724C\u3002",
  zhangkai: "\u5F20\u95FF",
  dcxiangshu: "\u76F8\u9F20",
  dcxiangshu_info: "\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u5176\u624B\u724C\u6570\u4E0D\u5C0F\u4E8E\u5176\u4F53\u529B\u503C\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u4E2A\u4E0D\u5927\u4E8E5\u7684\u975E\u8D1F\u6574\u6570\uFF0C\u7136\u540E\u4F60\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u6216\u58F0\u660E\u6B64\u6570\u5B57\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u5176\u624B\u724C\u6570\u4E0E\u4F60\u9009\u62E9\u7684\u6570\u5B57\uFF1A\u5DEE\u503C\u4E0D\u5927\u4E8E1\uFF0C\u4F60\u83B7\u5F97\u5176\u4E00\u5F20\u724C\uFF1B\u76F8\u7B49\uFF0C\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  mengyou: "\u5B5F\u4F18",
  dcmanzhi: "\u86EE\u667A",
  dcmanzhi_info: "\u2460\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EE4\u5176\u4EA4\u7ED9\u4F60\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5176\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\uFF1B2.\u83B7\u5F97\u5176\u533A\u57DF\u5185\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u7B49\u91CF\u7684\u724C\u5E76\u6478\u4E00\u5F20\u724C\u3002\u2461\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E0E\u672C\u56DE\u5408\u51C6\u5907\u9636\u6BB5\u65F6\u7684\u4F53\u529B\u503C\u76F8\u7B49\uFF0C\u4F60\u53EF\u4EE5\u6267\u884C\u4F60\u672A\u4E8E\u672C\u56DE\u5408\u6267\u884C\u8FC7\u7684\u3016\u86EE\u667A\u2460\u3017\u7684\u5206\u652F\u3002",
  dc_sunchen: "\u5B59\u7D9D",
  dczigu: "\u81EA\u56FA",
  dczigu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u573A\u4E0A\u7684\u4E00\u5F20\u88C5\u5907\u724C\u3002\u82E5\u4F60\u6CA1\u6709\u56E0\u6B64\u83B7\u5F97\u5176\u4ED6\u89D2\u8272\u7684\u724C\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  dczuowei: "\u4F5C\u5A01",
  dczuowei_info: "\u5F53\u4F60\u4E8E\u56DE\u5408\u5185\u4F7F\u7528\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6839\u636E\u4F60\u7684\u624B\u724C\u6570\u6267\u884C\u5BF9\u5E94\u6548\u679C\uFF1A\u5927\u4E8EX\uFF0C\u4EE4\u6B64\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94\uFF1B\u7B49\u4E8EX\uFF0C\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u5C0F\u4E8EX\uFF0C\u6478\u4E24\u5F20\u724C\u4E14\u4E0D\u80FD\u4E8E\u672C\u56DE\u5408\u518D\u89E6\u53D1\u8BE5\u9009\u9879\uFF08X\u4E3A\u4F60\u88C5\u5907\u533A\u91CC\u724C\u7684\u6570\u91CF\u4E14\u81F3\u5C11\u4E3A1\uFF09\u3002",
  liuchongluojun: "\u5218\u5BA0\u9A86\u4FCA",
  dcminze: "\u60AF\u6CFD",
  dcminze_info: "\u2460\u51FA\u724C\u9636\u6BB5\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u81F3\u591A\u4E24\u5F20\u724C\u540D\u4E0D\u540C\u7684\u724C\u4EA4\u7ED9\u4E00\u540D\u624B\u724C\u6570\u5C0F\u4E8E\u4F60\u7684\u89D2\u8272\u3002\u2461\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3X\u5F20\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u56E0\u3016\u60AF\u6CFD\u2460\u3017\u5931\u53BB\u8FC7\u7684\u724C\u7684\u724C\u540D\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
  dcjini: "\u51FB\u9006",
  dcjini_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u91CD\u94F8\u81F3\u591AY\u5F20\u624B\u724C\uFF08Y\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u51CF\u672C\u56DE\u5408\u4F60\u4EE5\u6B64\u6CD5\u91CD\u94F8\u8FC7\u7684\u724C\u6570\uFF09\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u83B7\u5F97\u4E86\u3010\u6740\u3011\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4F24\u5BB3\u6765\u6E90\u4F7F\u7528\u4E00\u5F20\u65E0\u89C6\u8DDD\u79BB\u4E14\u4E0D\u53EF\u88AB\u54CD\u5E94\u7684\u3010\u6740\u3011\u3002",
  yuechen: "\u4E50\u7D9D",
  dcporui: "\u7834\u9510",
  dcporui_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u9009\u62E9\u53E6\u4E00\u540D\u4E8E\u6B64\u56DE\u5408\u5185\u5931\u53BB\u8FC7\u724C\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F9D\u6B21\u4F7F\u7528X+1\u5F20\u3010\u6740\u3011\uFF0C\u7136\u540E\u4F60\u4EA4\u7ED9\u5176X\u5F20\u624B\u724C\uFF08X\u4E3A\u5176\u672C\u56DE\u5408\u5931\u53BB\u7684\u724C\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
  dcgonghu: "\u5171\u62A4",
  dcgonghu_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u5931\u53BB\u57FA\u672C\u724C\u540E\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5185\u5931\u53BB\u57FA\u672C\u724C\u7684\u6570\u91CF\u5927\u4E8E1\uFF0C\u4F60\u5C06\u3016\u7834\u9510\u3017\u6539\u4E3A\u6BCF\u8F6E\u9650\u4E24\u6B21\u3002\u2461\u5F53\u4F60\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5185\u9020\u6210\u6216\u53D7\u5230\u7684\u603B\u4F24\u5BB3\u5927\u4E8E1\uFF0C\u4F60\u5220\u9664\u3016\u7834\u9510\u3017\u4E2D\u7684\u201C\uFF0C\u7136\u540E\u4F60\u4EA4\u7ED9\u5176X\u5F20\u624B\u724C\u201D\u3002\u2462\u5F53\u4F60\u4F7F\u7528\u7EA2\u8272\u57FA\u672C\u724C/\u7EA2\u8272\u666E\u901A\u9526\u56CA\u724C\u65F6\uFF0C\u82E5\u4F60\u5DF2\u53D1\u52A8\u8FC7\u3016\u5171\u62A4\u2460\u3017\u548C\u3016\u5171\u62A4\u2461\u3017\uFF0C\u5219\u6B64\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94/\u53EF\u989D\u5916\u589E\u52A0\u4E00\u4E2A\u76EE\u6807\u3002",
  yue_caiwenji: "\u4E50\u8521\u7430",
  yue_caiwenji_prefix: "\u4E50",
  dcshuangjia: "\u971C\u7B33",
  dcshuangjia_tag: "\u80E1\u7B33",
  dcshuangjia_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\uFF0C\u4F60\u5C06\u521D\u59CB\u624B\u724C\u6807\u8BB0\u4E3A\u201C\u80E1\u7B33\u201D\u3002\u2461\u4F60\u7684\u201C\u80E1\u7B33\u201D\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002\u2462\u5176\u4ED6\u89D2\u8272\u81F3\u4F60\u7684\u8DDD\u79BB+X\uFF08X\u4E3A\u4F60\u7684\u201C\u80E1\u7B33\u201D\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
  dcbeifen: "\u60B2\u6124",
  dcbeifen_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u5931\u53BB\u724C\u540E\uFF0C\u82E5\u8FD9\u4E9B\u724C\u4E2D\u6709\u201C\u80E1\u7B33\u201D\u724C\uFF0C\u4F60\u83B7\u5F97\u4E0E\u4F60\u624B\u724C\u4E2D\u201C\u80E1\u7B33\u201D\u724C\u82B1\u8272\u5747\u4E0D\u540C\u7684\u6BCF\u79CD\u82B1\u8272\u7684\u724C\u5404\u4E00\u5F20\u3002\u2461\u82E5\u4F60\u624B\u724C\u4E2D\u201C\u80E1\u7B33\u201D\u724C\u6570\u5C0F\u4E8E\u4E0D\u4E3A\u201C\u80E1\u7B33\u201D\u724C\u7684\u724C\u6570\uFF0C\u4F60\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u3002",
  dc_wuban: "\u5434\u73ED",
  dcyouzhan: "\u8BF1\u6218",
  dcyouzhan_info: "\u9501\u5B9A\u6280\u3002\u5F53\u5176\u4ED6\u89D2\u8272\u4E8E\u4F60\u7684\u56DE\u5408\u5185\u5931\u53BB\u724C\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF08\u4E0D\u8BA1\u5165\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650\uFF09\uFF0C\u4E14\u5176\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A1.\u5176\u4E8E\u6B64\u56DE\u5408\u4E0B\u4E00\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+1\uFF1B2.\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u5176\u4E8E\u6B64\u56DE\u5408\u672A\u53D7\u5230\u8FC7\u4F24\u5BB3\uFF0C\u5176\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u6B64\u56DE\u5408\u5931\u53BB\u8FC7\u724C\u7684\u6B21\u6570\u4E14\u81F3\u591A\u4E3A3\uFF09\u3002",
  yue_zhoufei: "\u4E50\u5468\u5983",
  yue_zhoufei_prefix: "\u4E50",
  dclingkong: "\u7075\u7B9C",
  dclingkong_tag: "\u7B9C\u7BCC",
  dclingkong_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6807\u8BB0\u4E3A\u201C\u7B9C\u7BCC\u201D\u3002\u2461\u4F60\u7684\u201C\u7B9C\u7BCC\u201D\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002\u2462\u5F53\u4F60\u4E8E\u4E00\u56DE\u5408\u5185\u9996\u6B21\u4E8E\u6478\u724C\u9636\u6BB5\u5916\u5F97\u5230\u724C\u540E\uFF0C\u4F60\u5C06\u8FD9\u4E9B\u724C\u6807\u8BB0\u4E3A\u201C\u7B9C\u7BCC\u201D\u3002",
  dcxianshu: "\u8D24\u6DD1",
  dcxianshu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u201C\u7B9C\u7BCC\u201D\u6B63\u9762\u5411\u4E0A\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u4E0E\u5176\u7684\u4F53\u529B\u503C\u4E4B\u5DEE\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002\u82E5\u6B64\u724C\u4E3A\u7EA2\u8272\uFF0C\u4E14\u8BE5\u89D2\u8272\u7684\u4F53\u529B\u503C\u4E0D\u5927\u4E8E\u4F60\uFF0C\u5219\u5176\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u82E5\u6B64\u724C\u4E3A\u9ED1\u8272\uFF0C\u4E14\u8BE5\u89D2\u8272\u7684\u4F53\u529B\u503C\u4E0D\u5C0F\u4E8E\u4F60\uFF0C\u5219\u5176\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  dc_zhangmancheng: "\u5F20\u66FC\u6210",
  dclvecheng: "\u63A0\u57CE",
  dclvecheng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u4E8E\u672C\u56DE\u5408\u5BF9\u5176\u4F7F\u7528\u5F53\u524D\u624B\u724C\u4E2D\u7684\u3010\u6740\u3011\u65E0\u4EFB\u4F55\u6B21\u6570\u9650\u5236\u3002\u7136\u540E\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u5176\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u82E5\u5176\u4E2D\u6709\u3010\u6740\u3011\uFF0C\u5176\u53EF\u4EE5\u9009\u62E9\u5BF9\u4F60\u4F9D\u6B21\u4F7F\u7528\u5176\u4E2D\u6240\u6709\u7684\u3010\u6740\u3011\u3002",
  dczhongji: "\u87BD\u96C6",
  dczhongji_info: "\u5F53\u4F60\u4F7F\u7528\u724C\u65F6\uFF0C\u82E5\u6B64\u724C\u65E0\u82B1\u8272\u6216\u4F60\u624B\u724C\u533A\u91CC\u6CA1\u6709\u4E0E\u6B64\u724C\u82B1\u8272\u76F8\u540C\u7684\u624B\u724C\uFF0C\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\u5E76\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u672C\u56DE\u5408\u53D1\u52A8\u3016\u87BD\u96C6\u3017\u7684\u6B21\u6570\uFF09\u3002",
  dc_jiachong: "\u8D3E\u5145",
  dcbeini: "\u6096\u9006",
  dcbeini_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u8C03\u6574\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u89D2\u8272\u89C6\u4E3A\u5BF9\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u4E14\u8FD9\u4E9B\u89D2\u8272\u7684\u975E\u9501\u5B9A\u6280\u5931\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002",
  dcshizong: "\u6043\u7EB5",
  dcshizong_info: "\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u4E00\u5F20\u57FA\u672C\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272X\u5F20\u724C\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u5E95\uFF0C\u89C6\u4E3A\u4F60\u4F7F\u7528\u4E4B\u3002\u82E5\u5176\u4E0D\u4E3A\u5F53\u524D\u56DE\u5408\u89D2\u8272\u6216\u5176\u6B64\u6B21\u672A\u653E\u7F6E\u724C\uFF0C\u6B64\u6280\u80FD\u5931\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u53D1\u52A8\u3016\u6043\u7EB5\u3017\u7684\u6B21\u6570\uFF09\u3002",
  pangshanmin: "\u5E9E\u5C71\u6C11",
  dccaisi: "\u624D\u601D",
  dccaisi_info: "\u5F53\u4F60\u4E8E\u56DE\u5408\u5185/\u56DE\u5408\u5916\u4F7F\u7528\u57FA\u672C\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u4ECE\u724C\u5806/\u5F03\u724C\u5806\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u975E\u57FA\u672C\u724C\uFF0C\u7136\u540E\u82E5\u4F60\u672C\u56DE\u5408\u53D1\u52A8\u6B64\u6280\u80FD\u7684\u6B21\u6570\uFF1A\u5C0F\u4E8E\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF0C\u672C\u56DE\u5408\u4F60\u53D1\u52A8\u6B64\u6280\u80FD\u83B7\u5F97\u7684\u724C\u6570\u7FFB\u500D\uFF1B\u5927\u4E8E\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF0C\u672C\u56DE\u5408\u6B64\u6280\u80FD\u5931\u6548\u3002",
  dczhuoli: "\u64E2\u540F",
  dczhuoli_info: "\u9501\u5B9A\u6280\u3002\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u6216\u83B7\u5F97\u7684\u724C\u6570\u5927\u4E8E\u4F53\u529B\u503C\uFF0C\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\uFF08\u82E5\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u4E0D\u5C0F\u4E8E\u672C\u5C40\u6E38\u620F\u4EBA\u6570\uFF0C\u8DF3\u8FC7\u6B64\u6B65\uFF09\uFF0C\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  yue_caiyong: "\u4E50\u8521\u9095",
  yue_caiyong_prefix: "\u4E50",
  dcjiaowei: "\u7126\u5C3E",
  dcjiaowei_tag: "\u5F26",
  dcjiaowei_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6807\u8BB0\u4E3A\u201C\u5F26\u201D\u3002\u2461\u4F60\u7684\u201C\u5F26\u201D\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002\u2462\u5F53\u4F60\u5931\u53BB\u201C\u5F26\u201D\u540E\uFF0C\u9632\u6B62\u4F60\u672C\u56DE\u5408\u4E0B\u6B21\u53D7\u5230\u7684\u4F24\u5BB3\u3002",
  dcfeibai: "\u98DE\u767D",
  dcfeibai_info: "\u5F53\u4F60\u4F7F\u7528\u724C\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u4F60\u53EF\u4EE5\u4ECE\u968F\u673A\u4E24\u5F20\u5B57\u6570\u4E3AX\u7684\u724C\u9009\u62E9\u4E00\u5F20\u83B7\u5F97\uFF08X\u4E3A\u6B64\u724C\u4E0E\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u7684\u4E0A\u4E00\u5F20\u724C\u7684\u5B57\u6570\u4E4B\u548C\uFF09\u3002\u82E5\u724C\u5806\u548C\u5F03\u724C\u5806\u4E2D\u6CA1\u6709\u5B57\u6570\u4E3AX\u7684\u724C\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\u5E76\u6807\u8BB0\u4E3A\u201C\u5F26\u201D\uFF0C\u7136\u540E\u3016\u98DE\u767D\u3017\u4E8E\u672C\u56DE\u5408\u5931\u6548\u3002",
  kuaiqi: "\u84AF\u797A",
  dcliangxiu: "\u826F\u79C0",
  dcliangxiu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u4E0D\u540C\u7C7B\u578B\u7684\u724C\uFF0C\u7136\u540E\u5C06\u724C\u5806/\u5F03\u724C\u5806\u4E2D\u4E24\u5F20\u4E0E\u4F60\u5F03\u7F6E\u6216\u672C\u9636\u6BB5\u4EE5\u6B64\u6CD5\u5206\u914D\u7684\u724C\u7C7B\u578B\u5747\u4E0D\u540C\u7684\u724C\u5206\u914D\u7ED9\u4EFB\u610F\u89D2\u8272\u3002",
  dcxunjie: "\u6B89\u8282",
  dcxunjie_info: "\u6BCF\u8F6E\u6BCF\u9879\u9650\u4E00\u6B21\u3002\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u4E8E\u6478\u724C\u9636\u6BB5\u5916\u5F97\u5230\u8FC7\u724C\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6570\u6478\u6216\u5F03\u7F6E\u81F3\u4E0E\u5176\u4F53\u529B\u503C\u76F8\u540C\uFF1B2.\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u4F53\u529B\u56DE\u590D\u6216\u5931\u53BB\u81F3\u4E0E\u5176\u624B\u724C\u6570\u76F8\u540C\u3002",
  dc_dongzhao: "\u8463\u662D",
  dcyijia: "\u79FB\u9A7E",
  dcyijia_info: "\u4E00\u540D\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u81F3\u5176\u7684\u8DDD\u79BB\u4E0D\u5927\u4E8E1\uFF0C\u4F60\u53EF\u4EE5\u5C06\u573A\u4E0A\u4E00\u5F20\u88C5\u5907\u724C\u79FB\u52A8\u81F3\u5176\u5BF9\u5E94\u88C5\u5907\u680F\uFF08\u66FF\u6362\u539F\u88C5\u5907\uFF09\u3002\u82E5\u5176\u56E0\u6B64\u8131\u79BB\u4E86\u4E00\u540D\u89D2\u8272\u7684\u653B\u51FB\u8303\u56F4\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  dcdingji: "\u5B9A\u57FA",
  dcdingji_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u6216\u5F03\u7F6E\u81F3\u4E94\u5F20\uFF0C\u7136\u540E\u5176\u5C55\u793A\u624B\u724C\u3002\u82E5\u724C\u540D\u5747\u4E0D\u540C\uFF0C\u5219\u5176\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u57FA\u672C\u6216\u666E\u901A\u9526\u56CA\u724C\u3002",
  yue_xiaoqiao: "\u4E50\u5C0F\u4E54",
  yue_xiaoqiao_prefix: "\u4E50",
  dcqiqin: "\u7EEE\u7434",
  dcqiqin_tag: "\u7434",
  dcqiqin_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6807\u8BB0\u4E3A\u201C\u7434\u201D\u3002\u2461\u4F60\u7684\u201C\u7434\u201D\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002\u2462\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u83B7\u5F97\u4F4D\u4E8E\u5F03\u724C\u5806\u7684\u6240\u6709\u201C\u7434\u201D\u3002",
  dcweiwan: "\u5AA6\u5A49",
  dcweiwan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u201C\u7434\u201D\u5E76\u968F\u673A\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u533A\u57DF\u5185\u82B1\u8272\u4E0E\u6B64\u724C\u4E0D\u76F8\u540C\u7684\u724C\u5404\u4E00\u5F20\uFF0C\u82E5\u4F60\u83B7\u5F97\u4E86\uFF1A\u4E00\u5F20\u724C\uFF0C\u5176\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B\u4E24\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u4F60\u5BF9\u5176\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF1B\u4E09\u5F20\u724C\uFF0C\u672C\u56DE\u5408\u4F60\u4E0D\u80FD\u5BF9\u5176\u4F7F\u7528\u724C\u3002",
  dc_sp_menghuo: "\u65B0\u6740SP\u5B5F\u83B7",
  dc_sp_menghuo_prefix: "\u65B0\u6740SP",
  dcmanwang: "\u86EE\u738B",
  dcmanwang_info: `\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u3002\u7136\u540E\u4F60\u4F9D\u6B21\u6267\u884C\u4EE5\u4E0B\u9009\u9879\u4E2D\u7684\u524D\u7B49\u91CF\u9879\uFF1A\u2488\u83B7\u5F97${get.poptip("dcpanqin")}\u3002\u2489\u6478\u4E00\u5F20\u724C\u3002\u248A\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u248B\u6478\u4E24\u5F20\u724C\u5E76\u5931\u53BB${get.poptip("dcpanqin")}\u3002`,
  dcpanqin: "\u53DB\u4FB5",
  dcpanqin_info: `\u51FA\u724C\u9636\u6BB5\u6216\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u5C06\u4F60\u4E8E\u672C\u9636\u6BB5\u5185\u5F03\u7F6E\u4E14\u4F4D\u4E8E\u5F03\u724C\u5806\u7684\u6240\u6709\u724C\u5F53\u505A\u3010\u5357\u86EE\u5165\u4FB5\u3011\u4F7F\u7528\u3002\u7136\u540E\u82E5\u6B64\u724C\u88AB\u4F7F\u7528\u65F6\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u6570\u4E0D\u5927\u4E8E\u6B64\u724C\u7684\u76EE\u6807\u6570\uFF0C\u5219\u4F60\u6267\u884C\u5E76\u79FB\u9664${get.poptip("dcmanwang")}\u4E2D\u7684\u6700\u540E\u4E00\u4E2A\u9009\u9879\uFF0C\u7136\u540E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002`,
  dc_kongrong: "\u5B54\u878D",
  dckrmingshi: "\u540D\u58EB",
  dckrmingshi_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u82E5\u5176\u624B\u724C\u6570\u5927\u4E8E\u4F60\uFF0C\u5219\u5176\u9700\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u5426\u5219\u6B64\u4F24\u5BB3-1\u3002",
  yue_daqiao: "\u4E50\u5927\u4E54",
  yue_daqiao_prefix: "\u4E50",
  dczixi: "\u59CA\u5E0C",
  dczixi_info: "\u2460\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u548C\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u81F3\u591A\u4E24\u5F20\u201C\u7434\u201D\u5404\u5F53\u505A\u4E00\u5F20\u65E0\u6548\u679C\u7684\u3010\u4E50\u4E0D\u601D\u8700\u3011\u3001\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u6216\u3010\u95EA\u7535\u3011\u7F6E\u4E8E\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u533A\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u6839\u636E\u5176\u5224\u5B9A\u533A\u5185\u7684\u724C\u6570\u6267\u884C\u5BF9\u5E94\u9879\uFF1A1.\u4EE4\u6B64\u724C\u5BF9\u5176\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\uFF1B2.\u6478\u4E24\u5F20\u724C\uFF1B3.\u83B7\u5F97\u5176\u88C5\u5907\u533A\u4E0E\u5224\u5B9A\u533A\u6240\u6709\u724C\uFF0C\u5E76\u5BF9\u5176\u9020\u62103\u70B9\u4F24\u5BB3\u3002",
  jiangfei: "\u848B\u742C\u8D39\u794E",
  dcshoucheng: "\u5B88\u6210",
  dcshoucheng_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u4E00\u540D\u89D2\u8272\u4E8E\u5176\u56DE\u5408\u5916\u5931\u53BB\u624B\u724C\u540E\uFF0C\u82E5\u5176\u6CA1\u6709\u624B\u724C\uFF0C\u4F60\u53EF\u4EE4\u5176\u6478\u4E24\u5F20\u724C\u3002",
  dc_liuli: "\u5218\u7406",
  dcfuli: "\u629A\u9ECE",
  dcfuli_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u624B\u724C\u5E76\u5F03\u7F6E\u4E00\u79CD\u7C7B\u522B\u7684\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u6478X\u5F20\u724C\uFF08X\u4E3A\u8FD9\u4E9B\u724C\u7684\u724C\u540D\u5B57\u6570\u548C\u4E14X\u81F3\u591A\u4E3A\u573A\u4E0A\u624B\u724C\u6570\u6700\u591A\u7684\u89D2\u8272\u7684\u624B\u724C\u6570\uFF09\u3002\u7136\u540E\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u4EE4\u5176\u653B\u51FB\u8303\u56F4-Y\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\uFF08Y\u4E3A1\uFF0C\u82E5\u4F60\u56E0\u6B64\u5F03\u7F6E\u4E86\u4F24\u5BB3\u7C7B\u5361\u724C\uFF0C\u5219Y\u6539\u4E3A\u51CF\u5176\u653B\u51FB\u8303\u56F4\uFF09\u3002",
  dcdehua: "\u5FB7\u5316",
  dcdehua_info: "\u9501\u5B9A\u6280\u3002\u2460\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u82E5\u6709\u4F60\u53EF\u4EE5\u672A\u4EE5\u6B64\u6CD5\u9009\u62E9\u8FC7\u4E14\u53EF\u4EE5\u4F7F\u7528\u7684\u975E\u5EF6\u65F6\u7C7B\u4F24\u5BB3\u724C\u7684\u724C\u540D\uFF0C\u4F60\u9009\u62E9\u5176\u4E2D\u4E00\u4E2A\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E4B\uFF0C\u7136\u540E\u4F60\u4E0D\u80FD\u4F7F\u7528\u624B\u724C\u4E2D\u6B64\u724C\u540D\u7684\u724C\u3002\u82E5\u4F60\u5DF2\u9009\u62E9\u8FC7\u6240\u6709\u7684\u4F24\u5BB3\u724C\u724C\u540D\uFF0C\u4F60\u5931\u53BB\u3016\u5FB7\u5316\u3017\uFF0C\u672C\u5C40\u6E38\u620F\u4F60\u7684\u4F24\u5BB3\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u6570\u3002\u2461\u4F60\u7684\u624B\u724C\u4E0A\u9650+Y\uFF08Y\u4E3A\u4F60\u3016\u5FB7\u5316\u2460\u3017\u9009\u62E9\u8FC7\u7684\u724C\u540D\u6570\uFF09\u3002",
  gongsunxiu: "\u516C\u5B59\u4FEE",
  dcgangu: "\u5E72\u86CA",
  dcgangu_info: "\u9501\u5B9A\u6280\u3002\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u5176\u4ED6\u89D2\u8272\u5931\u53BB\u4F53\u529B\u540E\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u4F60\u7684\u4F53\u529B\u4E0D\u4E3A\u5168\u573A\u6700\u5C0F\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  dckuizhen: "\u6E83\u9635",
  dckuizhen_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EFB\u610F\u5F20\u624B\u724C\u5E76\u968F\u673A\u83B7\u5F97\u5176\u7B49\u91CF\u5F20\u624B\u724C\uFF0C\u4EE5\u6B64\u6CD5\u7559\u5728\u5176\u624B\u724C\u7684\u724C\u6210\u4E3A\u201C\u6E83\u9635\u201D\u724C\u3002\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u201C\u6E83\u9635\u201D\u724C\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u5176\u5931\u53BB\u5168\u90E8\u201C\u6E83\u9635\u201D\u724C\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  dcshiju: "\u52BF\u4E3E",
  dcshiju_info: "\u4E00\u540D\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u5176\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF08\u82E5\u5176\u4E3A\u4F60\u5219\u6539\u4E3A\u9009\u62E9\u4E00\u5F20\u81EA\u5DF1\u88C5\u5907\u533A\u7684\u724C\u83B7\u5F97\u4E4B\u6216\u9009\u62E9\u4E00\u5F20\u624B\u724C\uFF09\uFF0C\u4F60\u53EF\u4EE5\u4F7F\u7528\u6B64\u724C\uFF0C\u7136\u540E\u5176\u672C\u56DE\u5408\u653B\u51FB\u8303\u56F4+X\uFF08X\u4E3A\u4F60\u88C5\u5907\u533A\u91CC\u7684\u724C\u6570\uFF09\u3002\u82E5\u6B64\u724C\u4E3A\u88C5\u5907\u724C\u6216\u6B64\u724C\u9020\u6210\u4E86\u4F24\u5BB3\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E24\u5F20\u724C\u3002",
  dcyingshi: "\u5E94\u65F6",
  dcyingshi_info: "\u5F53\u4F60\u4E0D\u56E0\u3016\u5E94\u65F6\u3017\u4F7F\u7528\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE4\u5176\u4E2D\u4E00\u4E2A\u76EE\u6807\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u4EE4\u4F60\u4E8E\u6B64\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u4E0E\u6B64\u724C\u724C\u540D\u76F8\u540C\u7684\u724C\uFF1B\u2489\u5F03\u7F6EX\u5F20\u724C\uFF0C\u4F60\u672C\u56DE\u5408\u4E0D\u80FD\u518D\u53D1\u52A8\u3016\u5E94\u65F6\u3017\uFF08X\u4E3A\u4F60\u88C5\u5907\u533A\u91CC\u7684\u724C\u6570+1\uFF09\u3002",
  dcjichou: "\u96C6\u7B79",
  dcjichou_info: "\u7ED3\u675F\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u8FC7\u724C\u4E14\u8FD9\u4E9B\u724C\u7684\u724C\u540D\u5747\u4E0D\u540C\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u4F4D\u4E8E\u5F03\u724C\u5806\u4E2D\u7684\u8FD9\u4E9B\u724C\uFF0C\u9009\u62E9\u4EFB\u610F\u5F20\u724C\u5E76\u9009\u62E9\u7B49\u91CF\u89D2\u8272\uFF0C\u5C06\u8FD9\u4E9B\u724C\u4EA4\u7ED9\u8FD9\u4E9B\u89D2\u8272\u5404\u4E00\u5F20\uFF0C\u7136\u540E\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u4E2D\u6B64\u524D\u672A\u56E0\u6B64\u7ED9\u51FA\u8FC7\u7684\u724C\u540D\u6570\uFF09\u3002",
  dcmouli: "\u8C0B\u7ACB",
  dcmouli_info: `\u89C9\u9192\u6280\u3002\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u56E0${get.poptip("dcjichou")}\u7ED9\u51FA\u7684\u724C\u7684\u724C\u540D\u603B\u6570\u5927\u4E8E5\uFF0C\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F97${get.poptip("dczifu")}\u3002`,
  dczifu: "\u81EA\u7F1A",
  dczifu_info: "\u9501\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF08\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u5F97\u5230\u724C\uFF0C\u4F60\u987B\u9009\u62E9\u624B\u724C\u4E2D\u4E0D\u540C\u724C\u540D\u7684\u724C\u5404\u4E00\u5F20\uFF0C\u7136\u540E\u5F03\u7F6E\u5176\u4F59\u7684\u624B\u724C\u3002",
  dcsanshi: "\u6563\u58EB",
  dcsanshi_tag: "\u6B7B\u58EB",
  dcsanshi_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u7CFB\u7EDF\u5C06\u724C\u5806\u4E2D\u6BCF\u4E2A\u70B9\u6570\u7684\u968F\u673A\u4E00\u5F20\u724C\u6C38\u4E45\u6807\u8BB0\u4E3A\u201C\u6B7B\u58EB\u201D\uFF08\u201C\u6B7B\u58EB\u201D\u5BF9\u4F60\u53EF\u89C1\uFF09\u3002\u2461\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u672C\u56DE\u5408\u6709\u201C\u6B7B\u58EB\u201D\u4E0D\u56E0\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u800C\u8FDB\u5165\u5F03\u724C\u5806\uFF0C\u4F60\u4E8E\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u8FD9\u4E9B\u724C\u3002\u2462\u4F60\u4F7F\u7528\u201C\u6B7B\u58EB\u201D\u4E0D\u80FD\u88AB\u54CD\u5E94\u3002",
  dczhenrao: "\u9707\u6270",
  dczhenrao_info: "\u6BCF\u56DE\u5408\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u82E5\u76EE\u6807\u89D2\u8272\u5305\u542B\u5176\u4ED6\u89D2\u8272\uFF0C\u6216\u5F53\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u5176\u4E2D\u4E00\u4E2A\u76EE\u6807\u6216\u6B64\u724C\u7684\u4F7F\u7528\u8005\uFF0C\u7136\u540E\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  dcchenlve: "\u6C89\u7565",
  dcchenlve_info: "\u9650\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u724C\u5806\u3001\u5F03\u724C\u5806\u3001\u573A\u4E0A\u53CA\u5176\u4ED6\u89D2\u8272\u7684\u624B\u724C\u533A\u91CC\u7684\u6240\u6709\u201C\u6B7B\u58EB\u201D\u7F6E\u5165\u5904\u7406\u533A\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u8FD9\u4E9B\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A1.\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u5C06\u8FD9\u4E9B\u724C\u79FB\u51FA\u6E38\u620F\uFF1B2.\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u5C06\u6240\u6709\u4EE5\u6B64\u6CD5\u79FB\u51FA\u6E38\u620F\u7684\u201C\u6B7B\u58EB\u201D\u7F6E\u5165\u5F03\u724C\u5806\u3002",
  dcjianzhuan: "\u6E10\u4E13",
  dcjianzhuan_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u724C\u65F6\uFF0C\u4F60\u9009\u62E9\u6B64\u9636\u6BB5\u672A\u6267\u884C\u8FC7\u7684\u4E00\u9879\u6267\u884C\uFF1A\u2488\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5F03\u7F6EX\u5F20\u724C\uFF1B\u2489\u6478X\u5F20\u724C\uFF1B\u248A\u91CD\u94F8X\u5F20\u724C\uFF1B\u248B\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u6B64\u6280\u80FD\u4E8E\u672C\u9636\u6BB5\u7684\u53D1\u52A8\u6B21\u6570\uFF09\u3002\u2461\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u9636\u6BB5\u6267\u884C\u8FC7\u3016\u6E10\u4E13\u2460\u3017\u7684\u6240\u6709\u9009\u9879\u4E14\u3016\u6E10\u4E13\u2460\u3017\u5269\u4F59\u9009\u9879\u6570\u5927\u4E8E1\uFF0C\u5219\u4F60\u968F\u673A\u79FB\u9664\u3016\u6E10\u4E13\u2460\u3017\u7684\u4E00\u9879\u3002",
  dcjianzhuan_faq: "\u6E10\u4E13\u6982\u7387",
  dcjianzhuan_faq_info: "<br>\u5F53\u7CFB\u7EDF\u968F\u673A\u9009\u62E9\u8981\u5220\u9664\u7684\u9009\u9879\u65F6\uFF0C\u201C\u5F03\u7F6EX\u5F20\u724C\u201D\u7684\u9009\u9879\u6982\u7387\u56FA\u5B9A\u4E3A90%\uFF1B\u5269\u4F59\u9009\u9879\u5E73\u5206\u5269\u4F59\u768410%\u6982\u7387\u3002<br>\u5982\u7B2C\u4E00\u6B21\u5220\u9664\u65F6\uFF0C\u5220\u9664\u5F03\u724C\u9009\u9879\u6982\u7387\u4E3A90%\uFF0C\u5176\u4F59\u4E09\u4E2A\u9009\u9879\u88AB\u5220\u9664\u7684\u6982\u7387\u5747\u4E3A3.33%\uFF0C\u82E5\u5220\u9664\u4E86\u975E\u5F03\u724C\u9009\u9879\uFF0C\u7B2C\u4E8C\u6B21\u5220\u9664\u65F6\uFF0C\u5220\u9664\u5F03\u724C\u9009\u9879\u7684\u6982\u7387\u4F9D\u65E7\u662F90%\uFF0C\u5176\u4F59\u4E24\u4E2A\u9009\u9879\u88AB\u5220\u9664\u7684\u6982\u7387\u5747\u4E3A5%\u3002",
  dcfanshi: "\u8FD4\u52BF",
  dcfanshi_info: `\u89C9\u9192\u6280\uFF0C\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u3016\u6E10\u4E13\u2460\u3017\u5269\u4F59\u9009\u9879\u6570\u5C0F\u4E8E2\uFF0C\u5219\u4F60\u6267\u884C\u4E09\u6B21X\u89C6\u4E3A1\u7684\u5269\u4F59\u9009\u9879\uFF0C\u7136\u540E\u589E\u52A02\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D2\u70B9\u4F53\u529B\uFF0C\u5931\u53BB${get.poptip("dcjianzhuan")}\u5E76\u83B7\u5F97${get.poptip("dcfudou")}\u3002`,
  dcfudou: "\u8986\u6597",
  dcfudou_info: "\u5F53\u4F60\u4F7F\u7528\u9ED1\u8272\u724C/\u7EA2\u8272\u724C\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u82E5\u8BE5\u89D2\u8272\u4E0D\u4E3A\u4F60\uFF0C\u4E14\u5176\u4E8E\u672C\u5C40\u6E38\u620F\u5BF9\u4F60/\u672A\u5BF9\u4F60\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u53EF\u4EE5\u4E0E\u5176\u5404\u5931\u53BB1\u70B9\u4F53\u529B/\u5404\u6478\u4E00\u5F20\u724C\u3002",
  wupu: "\u5434\u666E",
  dcduanti: "\u953B\u4F53",
  dcduanti_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u6B64\u724C\u662F\u4F60\u672C\u5C40\u6E38\u620F\u4F7F\u7528\u6216\u6253\u51FA\u8FC7\u7684\u724C\u4E2D\u7684\u7B2C5X\u5F20\u724C\uFF08X\u2208N\u207A\uFF09\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u82E5\u4F60\u4EE5\u6B64\u6CD5\u589E\u52A0\u7684\u4E0A\u9650\u5C0F\u4E8E5\uFF0C\u4F60\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  dcshicao: "\u8BC6\u8349",
  dcshicao_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u58F0\u660E\u4E00\u79CD\u7C7B\u578B\uFF0C\u7136\u540E\u9009\u62E9\u4ECE\u724C\u5806\u9876\u6216\u724C\u5806\u5E95\u6478\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u7C7B\u578B\u4E0E\u4F60\u58F0\u660E\u7684\u7C7B\u578B\u4E0D\u540C\uFF0C\u4F60\u89C2\u770B\u724C\u5806\u53E6\u4E00\u7AEF\u7684\u4E24\u5F20\u724C\uFF0C\u6B64\u6280\u80FD\u672C\u56DE\u5408\u5931\u6548\u3002",
  dc_lifeng: "\u674E\u4E30",
  dctunchu: "\u56E4\u50A8",
  dctunchu_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u521D\u59CB\u624B\u724C\u6570\u4E3A\u6E38\u620F\u4EBA\u6570\u7684\u56DB\u500D\u3002\u2461\u4F60\u7684\u624B\u724C\u4E0D\u80FD\u88AB\u5F03\u7F6E\u3002\u2462\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u672C\u56DE\u5408\u81F3\u591A\u4F7F\u7528\u4E09\u5F20\u724C\u3002",
  dcshuliang: "\u8F93\u7CAE",
  dcshuliang_info: "\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u5F20\u724C\u4EA4\u7ED9\u4EFB\u610F\u540D\u6CA1\u6709\u624B\u724C\u7684\u89D2\u8272\u5404\u4E00\u5F20\uFF0C\u7136\u540E\u672C\u6B21\u83B7\u5F97\u53EF\u4EE5\u6307\u5B9A\u81EA\u5DF1\u4E3A\u76EE\u6807\u7684\u724C\u7684\u89D2\u8272\u53EF\u4EE5\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u4F7F\u7528\u672C\u6B21\u83B7\u5F97\u7684\u724C\u3002",
  yue_miheng: "\u4E50\u7962\u8861",
  yue_miheng_prefix: "\u4E50",
  dcjigu: "\u6FC0\u9F13",
  dcjigu_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6807\u8BB0\u4E3A\u201C\u6FC0\u9F13\u201D\u3002\u2461\u4F60\u7684\u201C\u6FC0\u9F13\u201D\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002\u2462\u5F53\u4F60\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u7684\u201C\u6FC0\u9F13\u201D\u724C\u6570\u7B49\u4E8E\u4F60\u7684\u88C5\u5907\u533A\u724C\u6570\uFF0C\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u7A7A\u7F3A\u88C5\u5907\u680F\u6570\uFF09\u3002\u7136\u540E\u82E5\u4F60\u672C\u8F6E\u3016\u6FC0\u9F13\u3017\u53D1\u52A8\u6B21\u6570\u4E0D\u5C0F\u4E8E\u5DF2\u8FDB\u884C\u8FC7\u56DE\u5408\u7684\u89D2\u8272\u6570\uFF0C\u6B64\u6548\u679C\u672C\u8F6E\u5931\u6548\u3002",
  dcsirui: "\u601D\u9510",
  dcsirui_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u5F53\u4F5C\u4E0E\u5176\u5B57\u6570\u76F8\u540C\u7684\u4E00\u5F20\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u7684\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\u3002",
  yue_zoushi: "\u4E50\u90B9\u6C0F",
  yue_zoushi_prefix: "\u4E50",
  dcyunzheng: "\u97F5\u7B5D",
  dcyunzheng_tag: "\u7B5D",
  dcyunzheng_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6807\u8BB0\u4E3A\u201C\u7B5D\u201D\u3002\u2461\u4F60\u7684\u201C\u7B5D\u201D\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002\u2462\u624B\u724C\u4E2D\u6709\u201C\u7B5D\u201D\u7684\u5176\u4ED6\u89D2\u8272\u7684\u975E\u9501\u5B9A\u6280\u5931\u6548\u3002",
  dchuoxin: "\u60D1\u5FC3",
  dchuoxin_info: "\u5F53\u4F60\u4F7F\u7528\u975E\u88C5\u5907\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\u5E76\u5C06\u6B64\u724C\u6807\u8BB0\u4E3A\u201C\u7B5D\u201D\u3002\u82E5\u6B64\u724C\u5DF2\u4E3A\u201C\u7B5D\u201D\u724C\u6216\u4E0E\u4F60\u4F7F\u7528\u724C\u82B1\u8272\u76F8\u540C\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E4B\u3002",
  yue_zhugeguo: "\u4E50\u8BF8\u845B\u679C",
  yue_zhugeguo_prefix: "\u4E50",
  dcxidi: "\u7FB2\u7B1B",
  dcxidi_tag: "\u7B1B",
  dcxidi_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6807\u8BB0\u4E3A\u201C\u7B1B\u201D\u3002\u2461\u4F60\u7684\u201C\u7B1B\u201D\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002\u2462\u51C6\u5907\u9636\u6BB5\u6216\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u89C2\u770B\u724C\u5806\u9876X\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u8FD9\u4E9B\u724C\u4EE5\u4EFB\u610F\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u9876\u548C\u724C\u5806\u5E95\uFF08X\u4E3A\u4F60\u624B\u724C\u4E2D\u7684\u201C\u7B1B\u201D\u6570\u4E14\u81F3\u5C11\u4E3A1\uFF09\u3002",
  dcchengyan: "\u4E58\u70DF",
  dcchengyan_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u5C55\u793A\u4E4B\uFF0C\u82E5\u5C55\u793A\u724C\u4E3A\u3010\u6740\u3011\u6216\u53EF\u6307\u5B9A\u76EE\u6807\u7684\u666E\u901A\u9526\u56CA\u724C\uFF0C\u4F60\u5C06\u4F7F\u7528\u724C\u5BF9\u5176\u7684\u7ED3\u7B97\u65B9\u5F0F\u6539\u4E3A\u5C55\u793A\u724C\u724C\u540D\u7684\u7ED3\u7B97\u65B9\u5F0F\uFF1B\u5426\u5219\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u5E76\u6807\u8BB0\u4E3A\u201C\u7B1B\u201D\u3002",
  dc_sp_zhurong: "\u65B0\u6740SP\u795D\u878D",
  dc_sp_zhurong_prefix: "\u65B0\u6740SP",
  dcremanhou: "\u86EE\u540E",
  dcremanhou_info: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6478\u81F3\u591A\u56DB\u5F20\u724C\u5E76\u6839\u636E\u6478\u724C\u6570\u4F9D\u6B21\u6267\u884C\u4EE5\u4E0B\u7B49\u91CF\u9879\uFF1A\u2460\u5931\u53BB${get.poptip("dcretanluan")}\uFF1B\u2461\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF1B\u2462\u5F03\u7F6E\u573A\u4E0A\u7684\u4E00\u5F20\u724C\uFF1B\u2463\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u83B7\u5F97${get.poptip("dcretanluan")}\u3002`,
  dcretanluan: "\u63A2\u4E71",
  dcretanluan_info: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4F7F\u7528\u672C\u56DE\u5408\u5F03\u724C\u5806\u4E2D\u56E0\u5F03\u7F6E\u8FDB\u5165\u5F03\u724C\u5806\u7684\u4E00\u5F20\u724C\uFF0C\u82E5\u4F60\u56E0\u6B64\u4F7F\u7528\u7684\u724C\u88AB\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u62B5\u6D88\u6216\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4E86\u4F24\u5BB3\uFF0C\u5219\u4F60\u91CD\u7F6E${get.poptip("dcremanhou")}\u3002`,
  dcmanhou: "\u86EE\u540E",
  dcmanhou_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6478\u81F3\u591A\u56DB\u5F20\u724C\u5E76\u6839\u636E\u6478\u724C\u6570\u4F9D\u6B21\u6267\u884C\u4EE5\u4E0B\u7B49\u91CF\u9879\uFF1A\u2460\u5931\u53BB\u3016\u63A2\u4E71\u3017\uFF1B\u2461\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF1B\u2462\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B\u2463\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u83B7\u5F97\u3016\u63A2\u4E71\u3017\u3002",
  dctanluan: "\u63A2\u4E71",
  dctanluan_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u82E5\u76EE\u6807\u89D2\u8272\u6570\u5927\u4E8E\u7B49\u4E8E\u975E\u76EE\u6807\u89D2\u8272\u6570\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u5176\u4E2D\u4E00\u4E2A\u76EE\u6807\u89D2\u8272\u573A\u4E0A\u7684\u4E00\u5F20\u724C\uFF1B\u82E5\u76EE\u6807\u89D2\u8272\u6570\u5C0F\u4E8E\u975E\u76EE\u6807\u89D2\u8272\u6570\uFF0C\u5219\u672C\u56DE\u5408\u4F60\u4F7F\u7528\u4E0B\u4E00\u5F20\u724C\u7684\u76EE\u6807\u6570+1\u3002",
  dc_mateng: "\u65B0\u6740\u9A6C\u817E",
  dc_mateng_prefix: "\u65B0\u6740",
  dcxiongyi: "\u96C4\u5F02",
  dcxiongyi_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5404\u6478\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u4F60\u4F53\u529B\u503C\u4E3A\u5168\u573A\u552F\u4E00\u6700\u5C11\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u5F53\u4F60\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u540E\uFF0C\u4F60\u590D\u539F\u6B64\u6280\u80FD\u5E76\u5220\u53BB\u56DE\u590D\u4F53\u529B\u7684\u6548\u679C\u3002",
  dc_huangwudie: "\u9EC4\u821E\u8776",
  dcshuangrui: "\u53CC\u9510",
  dcshuangrui_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1B\u82E5\u8BE5\u89D2\u8272\u4E0D\u5728\u4F60\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u4F60\u4EE4\u6B64\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u54CD\u5E94\u4E14\u672C\u56DE\u5408\u83B7\u5F97\u3016\u72E9\u661F\u3017\uFF0C\u5426\u5219\u4F60\u4EE4\u6B64\u3010\u6740\u3011\u4F24\u5BB3+1\u4E14\u672C\u56DE\u5408\u83B7\u5F97\u3016\u94E9\u96EA\u3017\u3002",
  dcfuxie: "\u4F0F\u68B0",
  dcfuxie_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u6B66\u5668\u724C\u6216\u5931\u53BB\u4E00\u4E2A\u6280\u80FD\uFF0C\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E\u4E24\u5F20\u724C\u3002",
  dcshouxing: "\u72E9\u661F",
  dcshouxing_info: "\u4F60\u53EF\u4EE5\u5C06X\u5F20\u724C\u5F53\u4F5C\u4E00\u5F20\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\u7684\u3010\u6740\u3011\u5BF9\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5916\u7684\u89D2\u8272\u4F7F\u7528\uFF08X\u4E3A\u4F60\u8BA1\u7B97\u4E0E\u5176\u7684\u8DDD\u79BB\uFF09\u3002",
  dcshaxue: "\u94E9\u96EA",
  dcshaxue_info: "\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\u5E76\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u4F60\u8BA1\u7B97\u4E0E\u5176\u7684\u8DDD\u79BB\uFF09\u3002",
  yue_diaochan: "\u4E50\u8C82\u8749",
  yue_diaochan_prefix: "\u4E50",
  dctanban: "\u6A80\u677F",
  dctanban_info: "\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6807\u8BB0\u4E3A\u201C\u6A80\u677F\u201D\u3002\u2461\u4F60\u7684\u201C\u6A80\u677F\u201D\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002\u2462\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u6362\u4E24\u79CD\u724C\u7684\u201C\u6A80\u677F\u201D\u6807\u8BB0\u3002",
  dcdiou: "\u4F4E\u8BB4",
  dcdiou_info: "\u5F53\u4F60\u4F7F\u7528\u5B9E\u4F53\u724C\u542B\u201C\u6A80\u677F\u201D\u724C\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u975E\u201C\u6A80\u677F\u201D\u624B\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E4B\uFF0C\u82E5\u6B64\u724C\u4E3A\u672C\u56DE\u5408\u9996\u6B21\u88AB\u5C55\u793A\u6216\u724C\u540D\u4E0E\u4F60\u672C\u6B21\u4F7F\u7528\u7684\u724C\u540D\u76F8\u540C\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  yue_zhouyu: "\u4E50\u5468\u745C",
  yue_zhouyu_prefix: "\u4E50",
  dcguyin: "\u987E\u97F3",
  dcguyin_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u521D\u59CB\u624B\u724C\u6570\u4E3A0\uFF0C\u5176\u4ED6\u89D2\u8272\u7684\u521D\u59CB\u624B\u724C\u6570+1\u3002\u2461\u5176\u4ED6\u89D2\u8272\u7684\u521D\u59CB\u624B\u724C\u56E0\u4F7F\u7528\u6216\u5F03\u7F6E\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  dcpinglu: "\u5E73\u864F",
  dcpinglu_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u653B\u51FB\u8303\u56F4\u5185\u6240\u6709\u5176\u4ED6\u89D2\u8272\u5404\u968F\u673A\u4E00\u5F20\u624B\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u76F4\u5230\u8FD9\u4E9B\u724C\u79BB\u5F00\u4F60\u7684\u624B\u724C\u533A\uFF0C\u672C\u6280\u80FD\u6B64\u9636\u6BB5\u5931\u6548\u3002",
  panghong: "\u5E9E\u5B8F",
  dcpingzhi: "\u8BC4\u9A98",
  dcpingzhi_info: "\u8F6C\u6362\u6280\u3002\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u89C2\u770B\u4E00\u540D\u89D2\u8272\u7684\u624B\u724C\u5E76\u5C55\u793A\u5176\u4E2D\u4E00\u5F20\u724C\uFF0C\u9633\uFF1A\u4F60\u5F03\u7F6E\u6B64\u724C\uFF0C\u7136\u540E\u5176\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u706B\u653B\u3011\uFF0C\u82E5\u5176\u672A\u56E0\u6B64\u9020\u6210\u4F24\u5BB3\u5219\u6B64\u6280\u80FD\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7\uFF1B\u9634\uFF1A\u7136\u540E\u5176\u4F7F\u7528\u6B64\u724C\uFF0C\u82E5\u6B64\u724C\u9020\u6210\u4F24\u5BB3\u5219\u6B64\u6280\u80FD\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7\u3002",
  dcgangjian: "\u521A\u7B80",
  dcgangjian_info: "\u9501\u5B9A\u6280\u3002\u6BCF\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u672A\u53D7\u5230\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u672C\u56DE\u5408\u5C55\u793A\u8FC7\u7684\u724C\u6570\u81F3\u591A\u4E3A5\uFF09\u3002",
  dc_zhangy\u00EC: "\u65B0\u6740\u5F20\u7FFC",
  dc_zhangy\u00EC_prefix: "\u65B0\u6740",
  dcmurui: "\u66AE\u9510",
  dcmurui_info: "\u4F60\u53EF\u4E8E\u4EE5\u4E0B\u65F6\u673A\u70B9\u4F7F\u7528\u4E00\u5F20\u724C\uFF1A1\u3001\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF1B2\u3001\u6709\u89D2\u8272\u6B7B\u4EA1\u7684\u56DE\u5408\u7ED3\u675F\u540E\uFF1B3\u3001\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\u3002\u82E5\u6B64\u724C\u9020\u6210\u4E86\u4F24\u5BB3\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\u5E76\u5220\u9664\u5BF9\u5E94\u9009\u9879\u3002",
  dcaoren: "\u93D6\u5203",
  dcaoren_info: "\u6BCF\u8F6E\u9650X\u6B21\uFF08X\u4E3A\u201C\u66AE\u9510\u201D\u4E2D\u5DF2\u5220\u9664\u9009\u9879\u6570\uFF09\uFF0C\u4F60\u4F7F\u7528\u7684\u57FA\u672C\u724C\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u53EF\u5C06\u4E4B\u6536\u56DE\u624B\u724C\u3002",
  houcheng: "\u4FAF\u6210",
  dcxianniang: "\u732E\u917F",
  dcxianniang_info: "\u6BCF\u8F6E\u6BCF\u9879\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u7684\u724C\u88AB\u5176\u4ED6\u89D2\u8272\u5F03\u7F6E\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u540D\u624B\u724C\u6570\u4E0D\u5C0F\u4E8E\u4F60\u7684\u89D2\u8272\u81F3\u591A\u4E24\u5F20\u724C\uFF0C\u5E76\u53EF\u4EE5\u4EA4\u7ED9\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u81F3\u591A\u7B49\u91CF\u5F20\u724C\uFF1B\u56E0\u6B64\u83B7\u5F97\u6216\u4EA4\u51FA\u7684\u57FA\u672C\u724C\u53EA\u80FD\u5F53\u3010\u9152\u3011\u4F7F\u7528\u3002\u82E5\u4F60\u672C\u8F6E\u56E0\u6B64\u6280\u80FD\u83B7\u5F97\u5176\u4ED6\u89D2\u8272\u7684\u724C\u8D85\u8FC7\u4E24\u5F20\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  dc_xiahouxuan: "\u65B0\u6740\u590F\u4FAF\u7384",
  dc_xiahouxuan_prefix: "\u65B0\u6740",
  dcboxuan: "\u535A\u7384",
  dcboxuan_info: "\u4F60\u4F7F\u7528\u624B\u724C\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u82E5\u6B64\u724C\u76EE\u6807\u5305\u542B\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u53EF\u5C55\u793A\u724C\u5806\u5E95\u7684\u4E09\u5F20\u724C\uFF0C\u82E5\u5176\u4E2D\u6709\u724C\u4E0E\u4F60\u4F7F\u7528\u7684\u724C\uFF1A1.\u724C\u540D\u5B57\u6570\u76F8\u540C\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF1B2.\u82B1\u8272\u76F8\u540C\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C\uFF1B3.\u7C7B\u578B\u76F8\u540C\uFF0C\u4F60\u53EF\u4F7F\u7528\u4E00\u5F20\u5C55\u793A\u724C\u3002",
  dcboxuan_rewrite: "\u535A\u7384\xB7\u6539",
  dcboxuan_rewrite_info: "\u4F60\u4F7F\u7528\u624B\u724C\u7ED3\u7B97\u5B8C\u6BD5\u540E\uFF0C\u82E5\u6B64\u724C\u6709\u76EE\u6807\uFF0C\u4F60\u53EF\u5C55\u793A\u724C\u5806\u5E95\u7684\u4E09\u5F20\u724C\uFF0C\u82E5\u5176\u4E2D\u6709\u724C\u4E0E\u4F60\u4F7F\u7528\u7684\u724C\uFF1A1.\u724C\u540D\u5B57\u6570\u76F8\u540C\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF1B2.\u82B1\u8272\u76F8\u540C\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C\uFF1B3.\u7C7B\u578B\u76F8\u540C\uFF0C\u4F60\u53EF\u4F7F\u7528\u4E00\u5F20\u5C55\u793A\u724C\u3002",
  dcyizheng: "\u8BAE\u653F",
  dcyizheng_info: "\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4E0E\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u5404\u5C55\u793A\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u5C55\u793A\u7684\u724C\u7C7B\u578B\u5747\u76F8\u540C\uFF0C\u4F60\u53EF\u5C06\u8FD9\u4E9B\u724C\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\uFF0C\u5426\u5219\uFF0C\u4F60\u5F03\u7F6E\u8FD9\u4E9B\u724C\u3002",
  dcguilin: "\u5F52\u6797",
  dcguilin_info: `\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u6216\u4F60\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4F53\u529B\u56DE\u590D\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u5931\u53BB${get.poptip("dcyizheng")}\u5E76\u4FEE\u6539${get.poptip("dcboxuan")}\u3002`,
  dc_xiangchong: "\u65B0\u6740\u5411\u5BA0",
  dc_xiangchong_prefix: "\u65B0\u6740",
  dcguying: "\u56FA\u8425",
  dcguying_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u5176\u83B7\u5F97\u4EE5\u4E0B\u6548\u679C\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u524D\uFF1A\u4E0B\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u6478\u4F53\u529B\u4E0A\u9650\u5F20\u724C\uFF08\u81F3\u591A\u6478\u4E94\u5F20\uFF09\uFF0C\u7136\u540E\u5C06X\u5F20\u624B\u724C\u4EA4\u7ED9\u4F60\uFF08X\u4E3A\u5176\u624B\u724C\u6570\u51CF\u4F53\u529B\u4E0A\u9650\uFF09\u3002\u82E5\u5728\u6B64\u671F\u95F4\u6B64\u6548\u679C\u672A\u89E6\u53D1\uFF0C\u4F60\u4E0B\u6B21\u53D1\u52A8\u3016\u56FA\u8425\u3017\u53EF\u4EE5\u591A\u9009\u62E9\u4E00\u540D\u89D2\u8272\u3002",
  dcmuzhen: "\u7766\u9635",
  dcmuzhen_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u79CD\u7C7B\u578B\u7684X\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272(X\u4E3A\u672C\u9636\u6BB5\u6B64\u6280\u80FD\u53D1\u52A8\u6B21\u6570\uFF0C\u6BCF\u79CD\u7C7B\u578B\u9650\u4E00\u6B21\uFF09\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u9879:1.\u4EE4\u5176\u5F03\u7F6E\u7B49\u91CF\u5176\u4ED6\u7C7B\u578B\u7684\u724C\uFF0C \u4E0D\u8DB3\u5219\u5168\u5F03\u5E76\u5C55\u793A\u624B\u724C\uFF1B2\u3001\u83B7\u5F97\u5176\u573A\u4E0A\u7B49\u91CF\u7684\u724C\uFF1B3\u3001\u4EE4\u5176\u5C55\u793A\u724C\u5806\u9876\u7B49\u91CF\u7684\u724C\uFF0C\u5E76\u83B7\u5F97\u5176\u4E2D\u7C7B\u578B\u76F8\u540C\u7684\u724C\u3002",
  dc_zhugejun: "\u65B0\u6740\u8BF8\u845B\u5747",
  dc_zhugejun_prefix: "\u65B0\u6740",
  dcgengdu: "\u8015\u8BFB",
  dcgengdu_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u56DB\u5F20\u724C\uFF0C\u5E76\u9009\u62E9\u4E00\u79CD\u989C\u8272\u7684\u6240\u6709\u724C\u83B7\u5F97\u3002\u82E5\u4F60\u9009\u62E9\u7684\u989C\u8272\u4E3A\uFF1A\u9ED1\u8272\uFF0C\u672C\u9636\u6BB5\u9650X\u6B21\uFF0C\u4F60\u4F7F\u7528\u9ED1\u8272\u724C\u540E\u6478\u4E24\u5F20\u724C\uFF0C\u8FD9\u4E9B\u724C\u672C\u56DE\u5408\u65E0\u6CD5\u4F7F\u7528\u6216\u6253\u51FA\u4E14\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\uFF1B\u7EA2\u8272\uFF0C\u672C\u9636\u6BB5\u9650X\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u4F5C\u672C\u56DE\u5408\u672A\u88AB\u4F7F\u7528\u8FC7\u7684\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\u3002\uFF08X\u4E3A\u672C\u6B21\u4F60\u672A\u83B7\u5F97\u7684\u4EAE\u51FA\u724C\u6570\uFF09",
  dcgumai: "\u5B64\u8109",
  dcgumai_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u4F60\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u6709\u624B\u724C\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u6240\u6709\u624B\u724C\u5E76\u4EE4\u6B64\u4F24\u5BB3+1/-1\u3002\u82E5\u5C55\u793A\u7684\u724C\u82B1\u8272\u5747\u76F8\u540C\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u4EE4\u6B64\u6280\u80FD\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7\u3002",
  jimiaojimu: "\u5409\u9088\u5409\u7A46",
  dczouyi: "\u8BF9\u8BAE",
  dczouyi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u6267\u884C\u81F3\u591A\u4E24\u9879\uFF1A1.\u4F60\u6478\u4E24\u5F20\u724C\u5E76\u53EF\u5F03\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u724C\uFF1B2.\u4F60\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478\u4E24\u5F20\u724C\u3002\u7ED3\u7B97\u540E\u3016\u63A9\u88AD\u3017\u4F7F\u7528\u6B21\u6570\u589E\u52A0X\uFF0C\u4F60\u56DE\u590DX\u70B9\u4F53\u529B\uFF08X\u4E3A\u624B\u724C\u6570\u4E0E\u4F60\u76F8\u540C\u7684\u89D2\u8272\u6570\uFF09\u3002",
  dcyanxi: "\u63A9\u88AD",
  dcyanxi_info: "\u6BCF\u5C40\u6E38\u620F\u9650\u96F6\u6B21\uFF0C\u5176\u4ED6\u89D2\u8272\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF08\u6B64\u6740\u9020\u6210\u7684\u4F24\u5BB3\u6539\u4E3A\u5931\u53BB\u4F53\u529B\uFF09\uFF0C\u7ED3\u7B97\u540E\u82E5\u6B64\u6280\u80FD\u53EF\u4F7F\u7528\u6B21\u6570\u4E0D\u4E3A0\uFF0C\u518D\u6B21\u53D1\u52A8\u76F4\u81F3\u6B64\u6280\u80FD\u65E0\u4F7F\u7528\u6B21\u6570\u6216\u5176\u9635\u4EA1\u3002",
  mamiao: "\u9A6C\u9088",
  dczhangguan: "\u4ED7\u5173",
  dczhangguan_info: "\u6BCF\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u5C06\u624B\u724C\u6570\u8C03\u6574\u81F3\u4F53\u529B\u503C\uFF0C\u7136\u540E\u82E5\u4F60\u7684\u624B\u724C\u6570\u6CA1\u6709\u56E0\u6B64\u53D8\u591A\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F97\u5F53\u524D\u56DE\u5408\u89D2\u8272\u4E00\u5F20\u724C\u3002",
  dccongfeng: "\u4ECE\u98CE",
  dccongfeng_info: "\u4F60/\u5176\u4ED6\u89D2\u8272\u4E0D\u56E0\u6B64\u6280\u80FD\u83B7\u5F97\u5176\u4ED6\u89D2\u8272/\u4F60\u7684\u724C\u540E\uFF0C\u53EF\u989D\u5916\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u3002",
  dc_zhangshiping: "\u65B0\u6740\u5F20\u4E16\u5E73",
  dc_zhangshiping_prefix: "\u65B0\u6740",
  dcbinji: "\u9554\u6D4E",
  dcbinji_info: "\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u81F3\u591A\u4E09\u540D\u5176\u4ED6\u89D2\u8272\u5404\u4E00\u5F20\u724C\u3002\u5F53\u8FD9\u4E9B\u89D2\u8272\u5931\u53BB\u8FD9\u4E9B\u724C\u540E\uFF0C\u5176\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u4E2D\u968F\u673A\u83B7\u5F97\u4E00\u5F20\u6B66\u5668\u724C\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  dczangmao: "\u9A75\u8D38",
  dczangmao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E09\u6B21\uFF0C\u4F60\u53EF\u4EE5\uFF1A1.\u5F03\u7F6E\u4EFB\u610F\u5F20\u65B9\u5757\u724C\uFF0C\u7136\u540E\u4ECE\u724C\u5806\u6216\u5F03\u724C\u5806\u968F\u673A\u83B7\u5F97\u7B49\u91CF\u5F20\u5750\u9A91\u724C\uFF1B2\u3001\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E00\u5F20\u65B9\u5757\u724C\uFF0C\u7136\u540E\u83B7\u5F97\u5176\u88C5\u5907\u533A\u4E00\u5F20\u5750\u9A91\u724C\uFF1B3\u3001\u5C06\u4E00\u5F20\u5750\u9A91\u724C\u7F6E\u5165\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\uFF0C \u7136\u540E\u5176\u4EA4\u7ED9\u4F60\u4E24\u5F20\u624B\u724C\u3002",
  dc_weifeng: "\u65B0\u6740\u9B4F\u8BBD",
  dc_weifeng_prefix: "\u65B0\u6740",
  dchuozhong: "\u60D1\u4F17",
  dchuozhong_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u624B\u724C\u5E76\u9009\u62E9\u653B\u51FB\u8303\u56F4\u5185\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u8FD9\u4E9B\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u4E00\u9879\uFF1A1.\u83B7\u5F97\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF1B2.\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u3002\u5168\u90E8\u7ED3\u7B97\u540E\uFF0C\u624B\u724C\u6570\u6700\u591A\u7684\u5176\u4ED6\u89D2\u8272\u5C55\u793A\u624B\u724C\u5E76\u5C06\u6240\u6709\u4E0E\u4F60\u5C55\u793A\u724C\u7C7B\u578B\u76F8\u540C\u7684\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u3002",
  dczhuguo: "\u86C0\u56FD",
  dczhuguo_info: "\u9501\u5B9A\u6280\uFF0C\u6BCF\u56DE\u5408\u9650\u4E09\u6B21\uFF0C\u724C\u5806\u724C\u6570\u91CF\u589E\u52A0\u540E\uFF0C\u4F60\u4ECE\u724C\u5806\u5E95\u6478\u4E24\u5F20\u724C\u3002",
  dc_muludawang: "\u65B0\u6740\u6728\u9E7F\u5927\u738B",
  dc_muludawang_prefix: "\u65B0\u6740",
  dczhoufa: "\u5492\u6CD5",
  dczhoufa_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u724C\u5F53\u4F24\u5BB3\u724C\u4F7F\u7528\uFF0C\u6B64\u724C\u9020\u6210\u7684\u4F24\u5BB3\u4E3A\u96F7\u7535\u4F24\u5BB3\u3002",
  dcshouqun: "\u517D\u7FA4",
  dcshouqun_info: `\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6539\u4E3A\u5C55\u793A\u724C\u5806\u9876X\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u4F53\u529B\u4E0A\u9650\uFF09\uFF0C\u5E76\u9009\u62E9\u4E00\u9879\uFF1A1.\u83B7\u5F97\u5176\u4E2D\u7684\u5750\u9A91\u724C\u3001\u9526\u56CA\u724C\u3001\u3010\u6740\u3011\u548C\u3010\u9152\u3011\uFF0C\u7136\u540E\u4F60\u4F53\u529B\u4E0A\u9650+1\uFF08\u4E0D\u80FD\u8D85\u8FC7\u521D\u59CB\u4E0A\u9650\uFF09\uFF1B2.\u83B7\u5F97\u6240\u6709\u5C55\u793A\u724C\uFF0C\u7136\u540E\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\uFF0C\u4F60\u83B7\u5F97${get.poptip("dcyuxiang")}\u4E14\u6BCF\u6B21\u53D7\u5230\u706B\u7130\u4F24\u5BB3\u540E\uFF0C\u4F53\u529B\u4E0A\u9650-1\u3002`,
  dcyuxiang: "\u9A6D\u8C61",
  dcyuxiang_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u7684\u8DDD\u79BB-2\uFF0C\u4F60\u5BF9\u8DDD\u79BB2\u4EE5\u5185\u7684\u89D2\u8272\u4F7F\u7528\u7684\u3010\u6740\u3011\u4E0D\u80FD\u88AB\u54CD\u5E94\u3002",
  yue_caozhi: "\u4E50\u66F9\u690D",
  yue_caozhi_prefix: "\u4E50",
  dcfuyue: "\u8D4B\u4E50",
  dcfuyue_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6807\u8BB0\u4E3A\u201C\u8D4B\u201D\u3002\u2461\u4F60\u7684\u201C\u8D4B\u201D\u724C\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650\u3002\u2462\u5F53\u4F60\u6807\u8BB0\u624B\u724C\u4E3A\u201C\u8D4B\u201D\u65F6\uFF0C\u4F60\u4EE4\u5176\u968F\u673A\u83B7\u5F97\u53E6\u4E00\u79CD\u975E\u88C5\u5907\u724C\u724C\u540D\u3002\u2463\u4F60\u4F7F\u7528\u201C\u8D4B\u201D\u724C\u65F6\u53EF\u9009\u62E9\u4F7F\u7528\u8BE5\u724C\u6240\u62E5\u6709\u7684\u4EFB\u610F\u4E00\u79CD\u724C\u540D\u3002",
  dcwenlan: "\u6587\u6F9C",
  dcwenlan_info: "\u5F53\u4F60\u6BCF\u4F7F\u7528\u6216\u6253\u51FA\u4E24\u5F20\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u8FD9\u4E24\u5F20\u724C\u5747\u4E3A\u201C\u8D4B\u201D\u4E14\u5305\u542B\u76F8\u540C\u724C\u540D\uFF0C\u5219\u4F60\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u8FD9\u4E24\u5F20\u201C\u8D4B\u201D\u5305\u542B\u724C\u540D\u7684\u724C\u5404\u4E00\u5F20\u5E76\u6807\u8BB0\u4E3A\u201C\u8D4B\u201D\uFF1B\u5426\u5219\u4F60\u9009\u62E9\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u968F\u673A\u53D8\u66F4\u5176\u4E2D\u7684\u201C\u8D4B\u201D\u83B7\u5F97\u7684\u724C\u540D\u5E76\u5C06\u5176\u4F59\u724C\u6807\u8BB0\u4E3A\u201C\u8D4B\u201D\u3002"
};
const characterTitles = {
  //dc_feiyi: "",
  yue_caozhi: "\u6F31\u5F8B\u7F00\u7AE0",
  dc_muludawang: "\u516B\u7EB3\u6D1E\u4E3B",
  dc_zhangshiping: "\u6177\u8D40\u6843\u56ED",
  dc_weifeng: "\u8D81\u6D6A\u9010\u6CE2",
  mamiao: "\u9000\u8DEF\u81EA\u6709",
  re_panfeng: "\u8054\u519B\u4E0A\u5C06",
  xingdaorong: "\u96F6\u9675\u4E0A\u5C06",
  dc_xiahouen: "\u4E4C\u79BE\u540C\u4ED3",
  caoxing: "\u5065\u513F",
  re_chunyuqiong: "\u897F\u56ED\u53F3\u6821\u5C09",
  xiahoujie: "\u5F53\u9633\u864E\u80C6",
  dc_caiyang: "\u4E00\u636E\u5343\u91CC",
  zhoushan: "\u8346\u5434\u5211\u5929",
  dc_xiahouxuan: "\u7384\u9690\u5C71\u6797",
  dc_kongrong: "\u51DB\u7136\u91CD\u4E49",
  re_dongbai: "\u9B54\u59EC",
  re_sunluyu: "\u820D\u8EAB\u9972\u864E",
  heyan: "\u5085\u7C89\u4F55\u90CE",
  zhaoyan: "\u971E\u851A\u9752\u6B47",
  wangtao: "\u6654\u516E\u5982\u534E",
  wangyue: "\u6E29\u4E4E\u5982\u83B9",
  zhangxuan: "\u7389\u5B87\u5AC1\u8537",
  tengyin: "\u5389\u64CD\u9075\u8E48",
  zhangyao: "\u743C\u697C\u5B64\u8482",
  xiahoulingnv: "\u5973\u4E49\u5982\u5C71",
  dc_sunru: "\u5466\u5466\u9E7F\u9E23",
  pangshanmin: "\u62B1\u7389\u5411\u665A",
  kuaiqi: "\u4F9D\u4E91\u7766\u6708",
  jimiaojimu: "\u622E\u529B\u540C\u5FC3",
  dc_huangwudie: "\u5200\u5F13\u53CC\u7EDD",
  dc_liuli: "\u5B89\u5E73\u738B",
  liuyong: "\u7518\u9675\u738B",
  wanniangongzhu: "\u8FD8\u6C49\u660E\u73E0",
  zhanghu: "\u664B\u9633\u4FAF",
  lvlingqi: "\u65E0\u53CC\u8653\u59EC",
  tenggongzhu: "\u82B3\u534E\u834F\u82D2",
  panghui: "\u4E34\u6E2D\u4EAD\u4FAF",
  dc_zhaotongzhaoguang: "\u7FCA\u8D5E\u5B63\u5174",
  yuantanyuanxiyuanshang: "\u5144\u5F1F\u960B\u5899",
  yuechen: "\u5E7F\u660C\u4EAD\u4FAF",
  panghong: "\u9488\u782D\u65F6\u5F0A",
  villain_kongyiji: "\u7981\u6B62\u76D7\u7528",
  re_kanze: "\u6167\u773C\u7684\u535A\u58EB",
  re_chendeng: "\u6E56\u6D77\u4E4B\u58EB",
  caimaozhangyun: "\u4E58\u96F7\u6F5C\u72E1",
  dc_lvkuanglvxiang: "\u6570\u5408\u65A9\u5C06",
  dc_gaolan: "\u8BFD\u6B87\u4E4B\u67F1",
  yinfuren: "\u59D4\u8EAB\u5141\u7FD5",
  chengui: "\u5F04\u864E\u5982\u5A74",
  chenjiao: "\u521A\u65AD\u9AA8\u9CA0",
  dc_sp_jiaxu: "\u6599\u4E8B\u5982\u795E",
  qinlang: "\u8DFC\u9AD8\u8E50\u539A",
  dc_dongzhao: "\u7B79\u5B9A\u9B4F\u52CB",
  houcheng: "\u7322\u5A01\u633D\u9A8A",
  mamidi: "\u5357\u51A0\u695A\u56DA",
  dc_jiling: "\u4EF2\u5BB6\u7684\u4E3B\u5C06",
  zhangxun: "\u4EF2\u5BB6\u5C06\u519B",
  dc_yuejiu: "\u4EF2\u5BB6\u519B\u7763",
  leibo: "\u80CC\u4EF2\u8C7A\u5BC7",
  qiaorui: "\u8DDB\u592B\u730E\u864E",
  dongwan: "\u871C\u8A00\u5982\u9E29",
  yuanyin: "\u8F7D\u8DEF\u7D20\u8F66",
  guanning: "\u8F9F\u5883\u5F52\u5143",
  huzhao: "\u9616\u95E8\u5B88\u9759",
  dc_huangchengyan: "\u6367\u6708\u5171\u660E",
  mengjie: "\u4E07\u5B89\u9690\u8005",
  wanglie: "\u901A\u8BC6\u8FBE\u9053",
  huaxin: "\u6E0A\u6E05\u7389\u6D01",
  luyusheng: "\u4E49\u59D1",
  re_xunchen: "\u4E09\u516C\u8C0B\u4E3B",
  re_miheng: "\u72C2\u50B2\u5947\u4EBA",
  fengxi: "\u4E1C\u5434\u82CF\u6B66",
  re_dengzhi: "\u7EDD\u5883\u7684\u5916\u4EA4\u5BB6",
  dc_yanghu: "\u5236\u7EAE\u540C\u8F68",
  zongyu: "\u4E5D\u915D\u9E3F\u80EA",
  guanhai: "\u63A0\u5730\u52AB\u5DDE",
  liupi: "\u6155\u4E49\u6E20\u5E05",
  peiyuanshao: "\u4E70\u691F\u8FD8\u73E0",
  zhangchu: "\u5927\u8D24\u540E\u88D4",
  zhangkai: "\u65E0\u990D\u72CD\u9E2E",
  dc_zhangmancheng: "\u8681\u8403\u5B9B\u6D1B",
  dc_zhugejun: "\u4E09\u73E0\u4E4B\u9690\u6839",
  dc_xiangchong: "\u9547\u519B\u4E4B\u5CB3",
  dc_lifeng: "\u7EE7\u8D23\u5C3D\u4EFB",
  dc_liuba: "\u6E05\u5C1A\u4E4B\u8282",
  dc_huangquan: "\u5FE0\u4E8B\u4E09\u671D",
  furongfuqian: "\u5955\u4E16\u5FE0\u4E49",
  xianglang: "\u6821\u4E66\u7FFE\u7FFB",
  dc_huojun: "\u575A\u78D0\u77F3\u9510",
  gaoxiang: "\u7384\u4E61\u4FAF",
  dc_wuban: "\u6FC0\u4E1C\u594B\u5317",
  jiangfei: "\u793E\u7A37\u80A1\u80B1",
  dc_zhangy\u00EC: "\u6267\u5FE0\u5B88\u4E49",
  dc_jiben: "\u767D\u8679\u8D2F\u65E5",
  zhenghun: "\u6C11\u5B89\u5BC7\u706D",
  dc_sunhanhua: "\u9752\u4E1D\u6167\u5251",
  liuchongluojun: "\u5B9A\u5883\u5B89\u6C11",
  wupu: "\u5065\u4F53\u517B\u9B44",
  dc_huanghao: "\u4FBF\u8F9F\u4F5E\u6167",
  dc_sunziliufang: "\u8C04\u9677\u8D1F\u8BA5",
  dc_sunchen: "\u51F6\u7AD6\u76C8\u6EA2",
  dc_jiachong: "\u59CB\u4F5C\u4FD1\u8005",
  gongsundu: "\u96C4\u5F20\u6D77\u4E1C",
  mengyou: "\u86EE\u6770\u9677\u8C0B",
  dc_sp_menghuo: "\u52D2\u683C\u8BD7\u60F9",
  gongsunxiu: "\u5BF8\u839B\u51FB\u949F",
  dc_sp_zhurong: "\u8BD7\u60F9\u559C\u83AB",
  dc_mateng: "\u9A70\u9A8B\u897F\u9672",
  yue_zhouyu: "\u987E\u66F2\u5468\u90CE",
  yue_diaochan: "\u6A80\u58F0\u5411\u665A",
  yue_caiwenji: "\u80E1\u7B33\u5341\u516B\u62CD",
  yue_zhoufei: "\u8299\u84C9\u6CE3\u9732",
  yue_caiyong: "\u7126\u5C3E\u8BC6\u97F3",
  yue_xiaoqiao: "\u7EFF\u7EEE\u5AD2\u5A9B",
  yue_daqiao: "\u7389\u6850\u59CA\u97F5",
  yue_miheng: "\u9E57\u7ACB\u9E37\u7FA4",
  yue_zoushi: "\u6DEF\u6C34\u541F",
  yue_zhugeguo: "\u7389\u9732\u6E05\u97F3"
};
const characterIntro = {
  weifeng: "\u9B4F\u8BBD\uFF08\uFF1F\u2014219\u5E74\uFF09\uFF0C\u5B57\u5B50\u4EAC\uFF0C\u6D4E\u9634\uFF08\u4E00\u8BF4\u6C9B\u56FD\uFF09\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u5386\u53F2\u4EBA\u7269\u3002\u9887\u6709\u667A\u8C0B\uFF0C\u53E3\u624D\u51FA\u4F17\uFF0C\u5584\u4E8E\u86CA\u60D1\u4EBA\u5FC3\u3002\u503E\u52A8\u90BA\u57CE\uFF0C\u76F8\u56FD\u949F\u7E47\u8F9F\u4E3A\u897F\u66F9\u63BE\u3002\u5EFA\u5B89\u4E8C\u5341\u56DB\u5E74\uFF0C\u9B4F\u8BBD\u8D81\u66F9\u64CD\u5927\u519B\u672A\u8FD4\uFF0C\u4E0E\u957F\u4E50\u536B\u5C09\u9648\u794E\u8C0B\u88AD\u9B4F\u90FD\u90BA\u57CE\u3002\u9648\u794E\u5FC3\u4E2D\u6050\u60E7\uFF0C\u5411\u592A\u5B50\u66F9\u4E15\u544A\u5BC6\u3002\u6700\u7EC8\u9B4F\u8BBD\u88AB\u6740\uFF0C\u8FDE\u5750\u6B7B\u8005\u6570\u5341\u4EBA\uFF08\u4E00\u4F5C\u6570\u5343\u4EBA\uFF09",
  mamiao: "\u9A6C\u9088\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u4E09\u56FD\u65F6\u8700\u6C49\u6C5F\u6CB9\u5B88\u5C06\u3002\u666F\u8000\u516D\u5E74\uFF08263\u5E74\uFF09\uFF0C\u53F8\u9A6C\u662D\u6D3E\u519B\u961F\u5927\u4E3E\u8FDB\u653B\u8700\u6C49\uFF0C\u9093\u827E\u7387\u519B\u5077\u6E21\u9634\u5E73\uFF0C\u5148\u767B\u81F3\u6C5F\u6CB9\uFF0C\u9A6C\u9088\u6295\u964D\u3002",
  jimiaojimu: "\u5409\u9088\uFF08\uFF1F~218\u5E74\uFF09\uFF0C\u5B57\u6587\u7136\uFF0C\u5409\u7A46\uFF08\uFF1F~218\u5E74\uFF09\uFF0C\u5B57\u601D\u7136\uFF0C\u4E1C\u6C49\u672B\u5E74\u592A\u533B\u4EE4\u5409\u5E73\u4E4B\u5B50\u3002\u5EFA\u5B89\u4E8C\u5341\u4E09\u5E74\u6B63\u6708\uFF0C\u4E0E\u5409\u5E73\u3001\u5C11\u5E9C\u803F\u7EAA\u3001\u4E1E\u76F8\u53F8\u76F4\u97E6\u6643\u3001\u4EAC\u5146\u4EBA\u91D1\u794E\u8D77\u5175\u8BB8\u90FD\u53CD\u6297\u66F9\u64CD\uFF0C\u4E8B\u8D25\u88AB\u6740\u3002",
  houcheng: "\u4FAF\u6210\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u4E1C\u6C49\u672B\u5E74\u5415\u5E03\u5E10\u4E0B\u5C06\u9886\u3002\u56E0\u732E\u9152\u906D\u5415\u5E03\u8D23\u9A82\u800C\u5FC3\u4E0D\u81EA\u5B89\uFF0C\u5728\u66F9\u64CD\u56F4\u4E0B\u90B3\u65F6\uFF0C\u4E0E\u5B8B\u5BAA\u3001\u9B4F\u7EED\u7F1A\u9648\u5BAB\u3001\u9AD8\u987A\uFF0C\u7387\u4F17\u964D\u66F9\u64CD\u3002",
  panghong: "\u5E9E\u5B8F\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u53C8\u4F5C\u5E9E\u53B7\u3001\u5E9E\u80B1\uFF0C\u5B57\u5DE8\u5E08\uFF0C\u8346\u5DDE\u8944\u9633\uFF08\u4ECA\u6E56\u5317\u8944\u6A0A\uFF09\u4EBA\uFF0C\u5E9E\u7EDF\u4E4B\u5B50\uFF0C\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u6DAA\u9675\u592A\u5B88\u3002\u4ED6\u521A\u6B63\u76F4\u7387\uFF0C\u6562\u4E8E\u8912\u8D2C\u4EBA\u7269\uFF0C\u56E0\u770B\u4E0D\u8D77\u5C1A\u4E66\u4EE4\u9648\u889B\uFF0C\u53D7\u5230\u9648\u889B\u538B\u5236\uFF0C\u6B7B\u5728\u6DAA\u9675\u592A\u5B88\u7684\u4EFB\u4E0A\u3002",
  liuli: "\u5218\u7406\uFF08\uFF1F\u2014244\u5E74\uFF09\uFF0C\u5B57\u5949\u5B5D\uFF0C\u6DBF\u90E1\u6DBF\u53BF\uFF08\u4ECA\u6CB3\u5317\u6DBF\u5DDE\uFF09\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u662D\u70C8\u5E1D\u5218\u5907\u4E4B\u5B50\uFF0C\u8700\u6C49\u540E\u4E3B\u5218\u7985\u3001\u7518\u9675\u738B\u5218\u6C38\u5F02\u6BCD\u5F1F\u3002\u7AE0\u6B66\u5143\u5E74\uFF08221\u5E74\uFF09\uFF0C\u5218\u5907\u79F0\u5E1D\uFF0C\u6D3E\u53F8\u5F92\u8BB8\u9756\u5C01\u5218\u7406\u4E3A\u6881\u738B\u3002\u5EFA\u5174\u516B\u5E74\uFF08230\u5E74\uFF09\uFF0C\u6539\u5C01\u4E3A\u5B89\u5E73\u738B\u3002\u5EF6\u7199\u4E03\u5E74\uFF08244\u5E74\uFF09\uFF0C\u5218\u7406\u53BB\u4E16\uFF0C\u8C25\u53F7\u60BC\u738B\u3002",
  xingdaorong: "\u90A2\u9053\u8363\u662F\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u865A\u6784\u7684\u4EBA\u7269\uFF0C\u4E3A\u96F6\u9675\u592A\u5B88\u5218\u5EA6\u624B\u4E0B\u6B66\u5C06\uFF0C\u88AB\u8BC4\u4EF7\u6709\u4E07\u592B\u4E0D\u5F53\u4E4B\u52C7\uFF0C\u4E8E\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u7B2C\u4E94\u5341\u4E8C\u56DE\u767B\u573A\uFF0C\u88AB\u8D75\u4E91\u523A\u6B7B\u3002",
  caoxing: "\u66F9\u6027\uFF0C\u4E1C\u6C49\u672B\u5E74\u5415\u5E03\u90E8\u5C06\uFF0C\u53F2\u8F7D\u4ED6\u66FE\u4E0E\u8EAB\u4E3A\u81EA\u5DF1\u4E0A\u53F8\u7684\u53CD\u53DB\u8005\u90DD\u840C\u4EA4\u6218\uFF0C\u5E76\u780D\u53BB\u90DD\u840C\u4E00\u81C2\uFF0C\u53D7\u5230\u5415\u5E03\u7684\u5609\u5956\u3002\u5728\u7F57\u8D2F\u4E2D\u6240\u8457\u53E4\u5178\u5C0F\u8BF4\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\uFF0C\u4E5F\u6709\u5173\u4E8E\u66F9\u6027\u7BAD\u5C04\u590F\u4FAF\u60C7\u5DE6\u76EE\u7684\u63CF\u8FF0\uFF0C\u800C\u66F9\u6027\u4E5F\u968F\u5373\u88AB\u66B4\u6012\u7684\u590F\u4FAF\u60C7\u6240\u6740\u3002\u5728\u7A7F\u8D8A\u5C0F\u8BF4\u300A\u4E09\u56FD\u4E4B\u94F6\u6CB3\u5C04\u624B\u300B\u4E2D\uFF0C\u4E3B\u89D2\u7A7F\u8D8A\u6210\u4E3A\u66F9\u6027\uFF0C\u7ECF\u8FC7\u4E00\u756A\u95EF\u8361\u4E4B\u540E\uFF0C\u88AB\u5C01\u4E3A\u201C\u94F6\u6CB3\u5C04\u624B\u201D\u3002",
  xiahoujie: "\u590F\u4FAF\u6770\uFF08\uFF1F\u2014208\u5E74\uFF09\uFF0C\u662F\u7F57\u8D2F\u4E2D\u7684\u5C0F\u8BF4\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u66F9\u64CD\u7684\u90E8\u5C06\uFF0C\u5F81\u6218\u65F6\u5E38\u5E38\u5E26\u5728\u8EAB\u8FB9\u3002\u5728\u7B2C42\u56DE\u957F\u5742\u5761\u4E4B\u6218\u4E2D\uFF0C\u5F20\u98DE\u5927\u543C\uFF0C\u4ECE\u9A6C\u513F\u53D7\u60CA\u8DCC\u4E0B\u9A6C\u6765\u800C\u6B7B\u3002",
  huaxin: "\u534E\u6B46\uFF08157\u5E74\uFF0D232\u5E741\u670830\u65E5\uFF09\uFF0C\u5B57\u5B50\u9C7C\uFF0C\u6C49\u65CF\u3002\u5E73\u539F\u90E1\u9AD8\u5510\u53BF\u4EBA\uFF08\u4ECA\u5C71\u4E1C\u7701\u9AD8\u5510\u53BF\uFF09\u3002\u6C49\u672B\u81F3\u4E09\u56FD\u66F9\u9B4F\u521D\u5E74\u540D\u58EB\u3001\u91CD\u81E3\u3002\u534E\u6B46\u65E9\u5E74\u62DC\u592A\u5C09\u9648\u7403\u4E3A\u5E08\uFF0C\u4E0E\u5362\u690D\u3001\u90D1\u7384\u3001\u7BA1\u5B81\u7B49\u4E3A\u540C\u95E8\uFF0C\u53C8\u4E0E\u7BA1\u5B81\u3001\u90B4\u539F\u5171\u79F0\u4E00\u9F99\uFF0C\u534E\u6B46\u4E3A\u9F99\u5934\u3002\u6C49\u7075\u5E1D\u65F6\u534E\u6B46\u88AB\u4E3E\u4E3A\u5B5D\u5EC9\uFF0C\u4EFB\u90CE\u4E2D\uFF0C\u56E0\u75C5\u53BB\u5B98\u3002\u53C8\u88AB\u5927\u5C06\u519B\u4F55\u8FDB\u5F81\u53EC\u4E3A\u5C1A\u4E66\u90CE\u3002\u540E\u4EFB\u8C6B\u7AE0\u592A\u5B88\uFF0C\u751A\u5F97\u6C11\u5FC3\u3002\u5B59\u7B56\u7387\u519B\u5357\u4E0B\uFF0C\u534E\u6B46\u4E3E\u90E1\u6295\u964D\uFF0C\u88AB\u5949\u4E3A\u4E0A\u5BBE\u3002\u5B98\u6E21\u4E4B\u6218\u65F6\uFF0C\u88AB\u5F81\u4E3A\u8BAE\u90CE\u3001\u53C2\u53F8\u7A7A\u519B\u4E8B\u3002\u5165\u4E3A\u5C1A\u4E66\u3001\u4F8D\u4E2D\uFF0C\u53C8\u4EE3\u8340\u5F67\u4E3A\u5C1A\u4E66\u4EE4\u3002\u4E1E\u76F8\u66F9\u64CD\u8BA8\u5B59\u6743\u65F6\uFF0C\u6388\u534E\u6B46\u4E3A\u519B\u5E08\u3002\u540E\u4E3A\u9B4F\u738B\u56FD\u7684\u5FA1\u53F2\u5927\u592B\u3002\u66F9\u4E15\u5373\u738B\u4F4D\uFF0C\u62DC\u534E\u6B46\u4E3A\u76F8\u56FD\uFF0C\u5C01\u5B89\u4E50\u4E61\u4FAF\u3002\u66F9\u9B4F\u5EFA\u7ACB\u540E\uFF0C\u5176\u76F8\u56FD\u804C\u540D\u6539\u79F0\u53F8\u5F92\u3002\u9B4F\u660E\u5E1D\u5373\u4F4D\uFF0C\u5347\u4EFB\u592A\u5C09\uFF0C\u664B\u5C01\u535A\u5E73\u4FAF\u3002\u592A\u548C\u4E94\u5E74\u5341\u4E8C\u6708\uFF08232\u5E741\u6708\uFF09\uFF0C\u534E\u6B46\u53BB\u4E16\uFF0C\u5E74\u4E03\u5341\u4E94\uFF0C\u8C25\u53F7\u201C\u656C\u201D\u3002\u6709\u6587\u96C6\u4E09\u5341\u5377\uFF0C\u4ECA\u4F5A\u5931\uFF0C\u5176\u4F59\u89C1\u300A\u5168\u4E09\u56FD\u6587\u300B\u3002",
  luyusheng: "\u9646\u90C1\u751F\uFF08\uFF1F\u5E74-\uFF1F\uFF09\uFF0C\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u5B98\u5458\u9646\u7EE9\u4E4B\u5973\u3002\u9646\u90C1\u751F\u7684\u7236\u4EB2\u9646\u7EE9\u662F\u5434\u90E1\u516C\u8BA4\u7684\u624D\u5B50\uFF0C\u53C8\u662F\u5F53\u65F6\u5434\u90E1\u9646\u6C0F\u7684\u9886\u8896\u3002\u9646\u7EE9\u8D74\u4EFB\u62C5\u4EFB\u90C1\u6797\u592A\u5B88\uFF0C\u9042\u53D6\u6B64\u540D\u3002\u9646\u90C1\u751F\u5E74\u5C11\u7684\u65F6\u5019\u5C31\u5B9A\u4E0B\u575A\u8D1E\u7684\u5FD7\u5411\u3002\u5EFA\u5B89\u4E8C\u5341\u56DB\u5E74\uFF08219\u5E74)\uFF0C\u9646\u7EE9\u65E9\u4EA1\uFF0C\u5979\u4E0E\u4E24\u4E2A\u5144\u5F1F\u9646\u5B8F\u3001\u9646\u777F\u5F53\u65F6\u90FD\u53EA\u6709\u51E0\u5C81\uFF0C\u4E00\u8D77\u8FD4\u56DE\u5434\u53BF\uFF0C\u88AB\u4ED6\u4EEC\u7684\u4ECE\u5144\u9646\u7441\u63A5\u56DE\u629A\u517B\u300213\u5468\u5C81\u7684\u9646\u90C1\u751F\u5AC1\u7ED9\u540C\u90E1\u51FA\u8EAB\u7684\u5F20\u767D\u4E3A\u59BB\u3002\u51FA\u5AC13\u4E2A\u6708\u540E\uFF0C\u5F20\u767D\u56E0\u4E3A\u5176\u5144\u5F20\u6E29\u4E00\u65CF\u7684\u6848\u4EF6\u906D\u5230\u8FDE\u5750\uFF0C\u88AB\u5904\u4EE5\u6D41\u5211\uFF0C\u540E\u6B7B\u4E8E\u6D41\u653E\u5730\uFF0C\u9646\u90C1\u751F\u6210\u4E3A\u4E86\u5BE1\u5987\uFF0C\u5176\u540E\u516C\u5F00\u5BA3\u8A00\u4E0D\u518D\u6539\u5AC1\uFF0C\u56F0\u96BE\u4E8E\u751F\u8BA1\u4F46\u62D2\u7EDD\u4E86\u6240\u6709\u63D0\u4EB2\uFF0C\u5728\u8270\u82E6\u4E2D\u4ECE\u672A\u505C\u6B62\u670D\u4F8D\u3001\u7167\u987E\u5F20\u767D\u7684\u59D0\u59B9\u3002\u4E8B\u60C5\u4F20\u5230\u671D\u5EF7\uFF0C\u7687\u5E1D\u8912\u5956\u9646\u90C1\u751F\uFF0C\u53F7\u5176\u4E3A\u201C\u4E49\u59D1\u201D\u3002\u5979\u7684\u8868\u4F84\u59DA\u4FE1\u5728\u6587\u96C6\u4E2D\u79F0\u8D5E\u5979\u7684\u4E49\u4E3E\u3002",
  fengxi: "\u51AF\u7199\uFF08?\u2014223\u5E74\uFF09\uFF0C\u5B57\u5B50\u67D4\uFF0C\u988D\u5DDD\u90E1\u7236\u57CE\u53BF\uFF08\u4ECA\u6CB3\u5357\u7701\u5E73\u9876\u5C71\u5E02\u5B9D\u4E30\u53BF\uFF09\u4EBA\u3002\u6C49\u672B\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u5B98\u5458\uFF0C\u4E1C\u6C49\u521D\u5E74\u540D\u5C06\u51AF\u5F02\u7684\u540E\u4EBA\u3002\u5B59\u6743\u62C5\u4EFB\u8F66\u9A91\u5C06\u519B\u65F6\uFF0C\u51AF\u7199\u62C5\u4EFB\u5176\u5E55\u5E9C\u4E1C\u66F9\u63BE\uFF0C\u540E\u8FC1\u7ACB\u4FE1\u90FD\u5C09\u3002\u5218\u5907\u53BB\u4E16\u65F6\uFF0C\u5949\u547D\u8FDB\u5165\u8700\u6C49\u540A\u4E27\uFF0C\u8FD4\u56DE\u540E\uFF0C\u4EFB\u4E2D\u5927\u592B\u3002\u540E\u5949\u547D\u51FA\u4F7F\u9B4F\u56FD\uFF0C\u53D7\u5230\u9B4F\u6587\u5E1D\u66F9\u4E15\u548C\u5C1A\u4E66\u4EE4\u9648\u7FA4\u62DB\u63FD\uFF0C\u5B81\u6B7B\u4E0D\u4ECE\uFF0C\u81EA\u5C3D\u672A\u679C\u3002\u5B59\u6743\u95FB\u4E4B\u6D41\u6CEA\uFF0C\u79F0\u5176\u201C\u4E1C\u5434\u82CF\u6B66\u201D\u3002\u6700\u7EC8\u5728\u66F9\u9B4F\u6B7B\u53BB\u3002",
  heyan: "\u4F55\u664F\uFF08\uFF1F\uFF0D249\u5E74\uFF09\uFF0C\u5B57\u5E73\u53D4\u3002\u5357\u9633\u90E1\u5B9B\u53BF\uFF08\u4ECA\u6CB3\u5357\u7701\u5357\u9633\u5E02\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u5927\u81E3\u3001\u7384\u5B66\u5BB6\uFF0C\u4E1C\u6C49\u5927\u5C06\u519B\u4F55\u8FDB\u4E4B\u5B59\uFF08\u4E00\u79F0\u4F55\u8FDB\u5F1F\u4F55\u82D7\u4E4B\u5B59\uFF09\u3002\u4F55\u664F\u4E4B\u7236\u65E9\u901D\uFF0C\u53F8\u7A7A\u66F9\u64CD\u7EB3\u5176\u6BCD\u5C39\u6C0F\u4E3A\u59BE\uFF0C\u4ED6\u56E0\u800C\u88AB\u6536\u517B\uFF0C\u4E3A\u66F9\u64CD\u6240\u5BA0\u7231\u3002\u5C11\u5E74\u65F6\u4EE5\u624D\u79C0\u77E5\u540D\uFF0C\u559C\u597D\u8001\u5E84\u4E4B\u5B66\uFF0C\u5A36\u66F9\u64CD\u4E4B\u5973\u91D1\u4E61\u516C\u4E3B\u3002\u9B4F\u6587\u5E1D\u5728\u4F4D\u65F6\uFF0C\u672A\u88AB\u6388\u4E88\u5B98\u804C\u3002\u9B4F\u660E\u5E1D\u8BA4\u4E3A\u4F55\u664F\u865A\u6D6E\u4E0D\u5B9E\uFF0C\u4E5F\u53EA\u6388\u5176\u5197\u5B98\u4E4B\u804C\u3002\u5927\u5C06\u519B\u66F9\u723D\u79C9\u653F\u65F6\uFF0C\u4F55\u664F\u4E0E\u4E4B\u5171\u4E8B\uFF0C\u5F97\u4EE5\u7D2F\u5B98\u81F3\u4F8D\u4E2D\u3001\u540F\u90E8\u5C1A\u4E66\uFF0C\u5178\u9009\u4E3E\uFF0C\u5C01\u5217\u4FAF\u3002\u9AD8\u5E73\u9675\u4E4B\u53D8\u540E\uFF0C\u4E0E\u5927\u5C06\u519B\u66F9\u723D\u540C\u4E3A\u592A\u5085\u53F8\u9A6C\u61FF\u6240\u6740\uFF0C\u88AB\u5937\u706D\u4E09\u65CF\u3002\u4F55\u664F\u6709\u6587\u96C6\u5341\u4E00\u5377\uFF0C\u5E76\u66FE\u4E0E\u90D1\u51B2\u7B49\u5171\u64B0\u300A\u8BBA\u8BED\u96C6\u89E3\u300B\uFF0C\u4ECA\u5DF2\u4F5A\u3002\u949F\u5D58\u300A\u8BD7\u54C1\u300B\u79F0\u201C\u5E73\u53D4\u9E3F\u9E44\u4E4B\u7BC7\uFF0C\u98CE\u89C4\u89C1\u77E3\u3002\u201D\u5C06\u4F55\u664F\u8BD7\u5217\u5165\u4E2D\u54C1\u3002\u8881\u5B8F\u5728\u300A\u540D\u58EB\u4F20\u300B\u4E2D\u5C06\u4F55\u664F\u7B49\u79F0\u4E3A\u6B63\u59CB\u540D\u58EB\u3002\u4ED6\u4E0E\u590F\u4FAF\u7384\u3001\u738B\u5F3C\u7B49\u5021\u5BFC\u7384\u5B66\uFF0C\u7ADE\u4E8B\u6E05\u8C08\uFF0C\u9042\u5F00\u4E00\u65F6\u98CE\u6C14\uFF0C\u4E3A\u9B4F\u664B\u7384\u5B66\u7684\u521B\u59CB\u8005\u4E4B\u4E00\u3002",
  zhaoyan: "\u8D75\u5AE3\uFF0C\u751F\u5352\u5E74\u4E0D\u8BE6\u3002\u4E1C\u5434\u65B9\u58EB\uFF08\u4E00\u8BF4\u662F\u4E1E\u76F8\uFF09\u8D75\u8FBE\u4E4B\u59B9\uFF0C\u5434\u5927\u5E1D\u5B59\u6743\u4E4B\u5983\uFF0C\u4EBA\u79F0\u8D75\u592B\u4EBA\u3002\u5979\u5FC3\u7075\u624B\u5DE7\uFF0C\u591A\u624D\u591A\u827A\uFF0C\u6709\u201C\u4E09\u7EDD\u201D\u4E4B\u79F0\u3002\u5B59\u6743\u66FE\u7ECF\u60F3\u8981\u627E\u64C5\u957F\u7ED8\u753B\u4E4B\u4EBA\u7ED8\u5236\u5C71\u5DDD\u5730\u52BF\u519B\u9635\u4E4B\u56FE\u3002\u8D75\u8FBE\u4E3E\u8350\u4E86\u81EA\u5DF1\u7684\u59B9\u59B9\u3002\u8D75\u5AE3\u8BA4\u4E3A\u6C34\u58A8\u5BB9\u6613\u892A\u8272\uFF0C\u4E0D\u65B9\u4FBF\u5728\u519B\u65C5\u4E4B\u4E2D\u4FDD\u5B58\u3002\u81EA\u5DF1\u64C5\u957F\u523A\u7EE3\uFF0C\u53EF\u4EE5\u5728\u9526\u5E1B\u4E0A\u7EE3\u51FA\u5B59\u6743\u6240\u9700\u4E4B\u56FE\u3002\u5F85\u5236\u4F5C\u5B8C\u6210\u540E\u732E\u4E8E\u5B59\u6743\uFF0C\u53EA\u89C1\u65B9\u5E1B\u9526\u7EE3\u4E4B\u4E0A\u6709\u4E94\u5CB3\u6CB3\u6D77\u57CE\u9091\u884C\u9635\u4E4B\u5F62\uFF0C\u5B59\u6743\u5927\u4E3A\u8D5E\u53F9\u3002\u65F6\u4EBA\u8C13\u4E4B\u201C\u9488\u7EDD\u201D\u3002\u9664\u523A\u7EE3\u4E4B\u5916\uFF0C\u8D75\u5AE3\u8FD8\u64C5\u957F\u7ED8\u753B\u7EC7\u9526\uFF0C\u5979\u80FD\u7528\u5F69\u4E1D\u7EC7\u6210\u4E91\u971E\u9F99\u86C7\u4E4B\u9526\uFF0C\u5927\u5219\u76C8\u5C3A\uFF0C\u5C0F\u5219\u65B9\u5BF8\uFF0C\u5BAB\u4E2D\u8C13\u4E4B\u201C\u673A\u7EDD\u201D\u3002\u5B59\u6743\u5728\u662D\u9633\u5BAB\u5C45\u4F4F\u4E4B\u65F6\uFF0C\u9971\u53D7\u6691\u6C14\u4E4B\u6270\uFF0C\u4EE5\u7D2B\u7EE1\u5236\u6210\u5E37\u5E10\u7F13\u89E3\u6691\u6C14\u3002\u8D75\u5AE3\u8BA4\u4E3A\u6B64\u7269\u4E0D\u8DB3\u4E3A\u8D35\uFF0C\u5979\u524A\u4E0B\u81EA\u5DF1\u7684\u5934\u53D1\u5256\u4E3A\u7EC6\u4E1D\uFF0C\u4EE5\u90C1\u5937\u56FD\u51FA\u4EA7\u7684\u795E\u80F6\u8FDE\u63A5\uFF0C\u82B1\u4E86\u6570\u6708\u529F\u592B\u5C06\u5176\u5236\u6210\u4E00\u9876\u5E54\u5E10\uFF0C\u6253\u5F00\u4E4B\u540E\u8584\u5982\u8749\u7FFC\uFF0C\u8F7B\u8D5B\u5BD2\u70DF\u3002\u653E\u4E0B\u5E10\u5E37\u80FD\u7B3C\u7F69\u4E00\u4E08\u4E4B\u5730\uFF0C\u5E10\u5185\u6E05\u98CE\u81EA\u751F\u6691\u610F\u987F\u6D88\u3002\u6536\u8D77\u6765\u5219\u53EF\u7EB3\u5165\u6795\u4E2D\uFF0C\u643A\u5E26\u65B9\u4FBF\u3002\u65F6\u4EBA\u8C13\u4E4B\u201C\u4E1D\u7EDD\u201D\u3002",
  wangtao: "\u738B\u6843\u662F\u5728\u300A\u82B1\u5173\u7D22\u4F20\u300B\u4E2D\u767B\u573A\u7684\u865A\u62DF\u4EBA\u7269\uFF0C\u76D7\u8D3C\u738B\u4EE4\u516C\u7684\u4E24\u4E2A\u5973\u513F\u4E4B\u4E00\uFF0C\u738B\u60A6\u7684\u59D0\u59D0\uFF0C\u4E0E\u59B9\u59B9\u90FD\u662F\u5173\u7D22\u4E4B\u59BB\u3002\u59D0\u59B9\u4FE9\u539F\u4E3A\u5362\u5858\u5BE8\u5C71\u8D3C\uFF0C\u4EE5\u6B66\u827A\u4E0E\u7F8E\u8C8C\u800C\u95FB\u540D\uFF0C\u88AB\u4F17\u591A\u7537\u6027\u6C42\u5A5A\u5374\u7686\u4E0D\u4E0E\u7406\u776C\u3002\u5979\u4EEC\u5728\u5173\u7D22\u56DE\u897F\u5DDD\u8BA4\u7236\u9014\u4E2D\u4E0E\u5173\u7D22\u4EA4\u624B\u65F6\u4E0D\u654C\uFF0C\u56E0\u610F\u6C14\u6295\u5408\u800C\u4E00\u9F50\u4E0B\u5AC1\u3002\u867D\u4E3A\u67B6\u7A7A\u4E4B\u4EBA\u7269\uFF0C\u4F46\u56DB\u5DDD\u7701\u5185\u6709\u8BB0\u8FF0\u592B\u59BB\u4E09\u4EBA\u5171\u540C\u5B88\u62A4\u846D\u840C\u5173\u4E00\u4E8B\uFF0C\u6C11\u95F4\u4EA6\u6D41\u4F20\u5982\u592B\u59BB\u4E09\u4EBA\u66FE\u5171\u540C\u53C2\u4E0E\u8BF8\u845B\u4EAE\u4E4B\u5357\u86EE\u5F81\u4F10\u7B49\u8F76\u4E8B\u3002",
  wangyue: "\u738B\u60A6\u662F\u5728\u300A\u82B1\u5173\u7D22\u4F20\u300B\u4E2D\u767B\u573A\u7684\u865A\u62DF\u4EBA\u7269\uFF0C\u76D7\u8D3C\u738B\u4EE4\u516C\u7684\u4E24\u4E2A\u5973\u513F\u4E4B\u4E00\uFF0C\u738B\u6843\u7684\u59B9\u59B9\uFF0C\u4E0E\u59D0\u59D0\u90FD\u662F\u5173\u7D22\u4E4B\u59BB\u3002\u59D0\u59B9\u4FE9\u539F\u4E3A\u5362\u5858\u5BE8\u5C71\u8D3C\uFF0C\u4EE5\u6B66\u827A\u4E0E\u7F8E\u8C8C\u800C\u95FB\u540D\uFF0C\u88AB\u4F17\u591A\u7537\u6027\u6C42\u5A5A\u5374\u7686\u4E0D\u4E0E\u7406\u776C\u3002\u5979\u4EEC\u5728\u5173\u7D22\u56DE\u897F\u5DDD\u8BA4\u7236\u9014\u4E2D\u4E0E\u5173\u7D22\u4EA4\u624B\u65F6\u4E0D\u654C\uFF0C\u56E0\u610F\u6C14\u6295\u5408\u800C\u4E00\u9F50\u4E0B\u5AC1\u3002\u867D\u4E3A\u67B6\u7A7A\u4E4B\u4EBA\u7269\uFF0C\u4F46\u56DB\u5DDD\u7701\u5185\u6709\u8BB0\u8FF0\u592B\u59BB\u4E09\u4EBA\u5171\u540C\u5B88\u62A4\u846D\u840C\u5173\u4E00\u4E8B\uFF0C\u6C11\u95F4\u4EA6\u6D41\u4F20\u5982\u592B\u59BB\u4E09\u4EBA\u66FE\u5171\u540C\u53C2\u4E0E\u8BF8\u845B\u4EAE\u4E4B\u5357\u86EE\u5F81\u4F10\u7B49\u8F76\u4E8B\u3002",
  zhangxuan: "\u5F20\u5AD9\uFF0C\u4E09\u56FD\u65F6\u671F\u5B59\u5434\u5C06\u9886\u5F20\u5E03\u4E4B\u5973\uFF0C\u5B59\u7693\u540E\u5983\u5F20\u5AB1\u7684\u59D0\u59D0\u3002\u521D\u4E3A\u536B\u5C09\u51AF\u671D\u4E4B\u5B50\u51AF\u7EAF\u7684\u59BB\u5B50\uFF0C\u540E\u4E3A\u5B59\u7693\u540E\u5983\uFF0C\u518C\u5C01\u5DE6\u592B\u4EBA\u3002\u56E0\u5B59\u7693\u8BDB\u706D\u5F20\u5E03\uFF0C\u5F20\u5AB1\u53E3\u5410\u6028\u8A00\uFF0C\u88AB\u66B4\u6012\u7684\u5B59\u7693\u4E0B\u4EE4\u68D2\u6740\u3002\u540E\u6765\u5B59\u7693\u6000\u5FF5\u5979\u7684\u5BB9\u989C\uFF0C\u4E8E\u662F\u8BE2\u95EE\u4F8D\u4ECE\uFF1A\u201C\u5F20\u5E03\u8FD8\u6709\u5973\u513F\u5417\uFF1F\u201D\u4F8D\u4ECE\u56DE\u7B54\uFF1A\u201C\u5F20\u5E03\u7684\u5927\u5973\u513F\u5AC1\u7ED9\u4E86\u5DF2\u6545\u536B\u5C09\u51AF\u671D\u7684\u513F\u5B50\u51AF\u7EAF\u3002\u201D\u4E8E\u662F\u5B59\u7693\u593A\u8D70\u4E86\u51AF\u7EAF\u7684\u59BB\u5B50\u5F20\u5AD9\uFF0C\u7EB3\u5165\u5BAB\u4E2D\u3002\u5B59\u7693\u9887\u4E3A\u5BA0\u7231\u5F20\u5AD9\uFF0C\u518C\u5C01\u5176\u4E3A\u5DE6\u592B\u4EBA\u3002\u663C\u591C\u5B09\u620F\uFF0C\u7EB8\u9189\u91D1\u8FF7\uFF0C\u4E0D\u7406\u671D\u653F\u3002\u540E\u6765\u5F20\u5AD9\u4E5F\u53BB\u4E16\u4E86\uFF0C\u5B59\u7693\u975E\u5E38\u60B2\u4F24\uFF0C\u4E0B\u4EE4\u4EE5\u6700\u9AD8\u7684\u89C4\u683C\u57CB\u846C\u5F20\u5AD9\u3002\u56E0\u4E3A\u60B2\u4F24\u8FC7\u5EA6\uFF0C\u5B59\u7693\u4E00\u5EA6\u534A\u5E74\u90FD\u4E0D\u51FA\u5BAB\u95E8\uFF0C\u751A\u81F3\u7531\u4E8E\u846C\u793C\u592A\u8FC7\u5962\u534E\u88AB\u5BAB\u5916\u4E4B\u4EBA\u8BA4\u4E3A\u5B59\u7693\u5DF2\u7ECF\u6B7B\u4E86\u3002",
  tengyin: "\u6ED5\u80E4\uFF08\uFF1F\uFF0D256\u5E74\uFF09\uFF0C\u5B57\u627F\u55E3\uFF0C\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u91CD\u81E3\uFF0C\u5317\u6D77\u90E1\u5267\u53BF\uFF08\u4ECA\u5C71\u4E1C\u7701\u660C\u4E50\u53BF\uFF09\u4EBA\u3002\u6ED5\u80E4\u4EEA\u8868\u5802\u5802\uFF0C\u5C11\u65F6\u6709\u8282\u64CD\uFF0C\u540E\u5A36\u516C\u4E3B\u4E3A\u59BB\u3002\u5B59\u6743\u79F0\u738B\u540E\uFF0C\u6ED5\u80E4\u88AB\u5C01\u90FD\u4EAD\u4FAF\u3002\u5176\u540E\u5386\u4EFB\u4E39\u6768\u592A\u5B88\u3001\u5434\u90E1\u592A\u5B88\u3001\u4F1A\u7A3D\u592A\u5B88\u3002\u5B59\u4EAE\u7EE7\u4F4D\u540E\uFF0C\u51FA\u4EFB\u592A\u5E38\u3001\u536B\u5C06\u519B\u3002\u8BF8\u845B\u606A\u88AB\u6740\u540E\uFF0C\u7FA4\u81E3\u63A8\u4E3E\u6ED5\u80E4\u4E3A\u53F8\u5F92\uFF0C\u4F46\u906D\u6743\u81E3\u5B59\u5CFB\u515A\u7FBD\u6240\u963B\u6320\uFF0C\u6ED5\u80E4\u4E5F\u6709\u610F\u907F\u5ACC\uFF0C\u6700\u7EC8\u53EA\u664B\u7235\u9AD8\u5BC6\u4FAF\u3002\u5B59\u5CFB\u6B7B\u540E\uFF0C\u7531\u5176\u5802\u5F1F\u5B59\u7D9D\u6267\u653F\u3002\u6ED5\u80E4\u7684\u8FDE\u895F\u3001\u9AA0\u9A91\u5C06\u519B\u5415\u636E\u8054\u7CFB\u5317\u4F10\u524D\u7EBF\u8BF8\u5C06\u63A8\u4E3E\u6ED5\u80E4\u4E3A\u76F8\uFF0C\u5E0C\u671B\u5206\u5272\u5B59\u7D9D\u6743\u529B\uFF0C\u4F46\u5E76\u672A\u6210\u529F\uFF0C\u6ED5\u80E4\u88AB\u6539\u4EFB\u5927\u53F8\u9A6C\uFF0C\u9547\u5B88\u6B66\u660C\u3002\u4E0D\u4E45\uFF0C\u6ED5\u80E4\u4E0E\u5415\u636E\u5BC6\u8C0B\u63A8\u7FFB\u5B59\u7D9D\uFF0C\u56E0\u8BA1\u5212\u6CC4\u9732\u800C\u88AB\u6740\uFF0C\u60E8\u906D\u706D\u65CF\u3002\u5B59\u7D9D\u88AB\u6740\u540E\uFF0C\u666F\u5E1D\u5B59\u4F11\u4E3A\u6ED5\u80E4\u5E73\u53CD\u3002",
  zhangyao: "\u5F20\u7F8E\u4EBA\uFF0C\u4E09\u56FD\u4E1C\u5434\u672B\u5E1D\u5B59\u7693\u540E\u5983\uFF0C\u5F20\u5E03\u4E4B\u5973\u3002\u53E6\u6709\u5F20\u5E03\u5973\uFF0C\u5F20\u7F8E\u4EBA\u59CA\u88AB\u5B59\u7693\u7ACB\u4E3A\u5DE6\u592B\u4EBA\u3002\u300A\u5434\u4E66\u4E94\u5983\u5AD4\u4F20\u7B2C\u4E94\u300B\uFF1A\u6C5F\u8868\u4F20\u66F0\uFF1A\u7693\u4EE5\u5F20\u5E03\u5973\u4E3A\u7F8E\u4EBA\uFF0C\u6709\u5BA0\uFF0C\u7693\u95EE\u66F0\uFF1A\u201C\u6C5D\u7236\u6240\u5728\uFF1F\u201D\u7B54\u66F0\uFF1A\u201C\u8D3C\u4EE5\u6740\u4E4B\u3002\u201D\u7693\u5927\u6012\uFF0C\u68D2\u6740\u4E4B\u3002\u540E\u601D\u5176\u989C\u8272\uFF0C\u4F7F\u5DE7\u5DE5\u523B\u6728\u4F5C\u7F8E\u4EBA\u5F62\u8C61\uFF0C\u6052\u7F6E\u5EA7\u4FA7\u3002\u95EE\u5DE6\u53F3\uFF1A\u201C\u5E03\u590D\u6709\u5973\u5426\uFF1F\u201D\u7B54\u66F0\uFF1A\u201C\u5E03\u5927\u5973\u9002\u6545\u536B\u5C09\u51AF\u671D\u5B50\u7EAF\u3002\u201D\u5373\u593A\u7EAF\u59BB\u5165\u5BAB\uFF0C\u5927\u6709\u5BA0\uFF0C\u62DC\u4E3A\u5DE6\u592B\u4EBA\uFF0C\u663C\u591C\u4E0E\u592B\u4EBA\u623F\u5BB4\uFF0C\u4E0D\u542C\u671D\u653F\uFF0C\u4F7F\u5C1A\u65B9\u4EE5\u91D1\u4F5C\u534E\u71E7\u3001\u6B65\u6447\u3001\u5047\u9AFB\u4EE5\u5343\u6570\u3002\u4EE4\u5BAB\u4EBA\u8457\u4EE5\u76F8\u6251\uFF0C\u671D\u6210\u5915\u8D25\uFF0C\u8F84\u51FA\u66F4\u4F5C\uFF0C\u5DE5\u5320\u56E0\u7F18\u5077\u76D7\uFF0C\u5E9C\u85CF\u4E3A\u7A7A\u3002\u4F1A\u592B\u4EBA\u6B7B\uFF0C\u7693\u54C0\u610D\u601D\u5FF5\uFF0C\u846C\u4E8E\u82D1\u4E2D\uFF0C\u5927\u4F5C\u51A2\uFF0C\u4F7F\u5DE5\u5320\u523B\u67CF\u4F5C\u6728\u4EBA\uFF0C\u5185\u51A2\u4E2D\u4EE5\u4E3A\u5175\u536B\uFF0C\u4EE5\u91D1\u94F6\u73CD\u73A9\u4E4B\u7269\u9001\u846C\uFF0C\u4E0D\u53EF\u79F0\u8BA1\u3002\u5DF2\u846C\u4E4B\u540E\uFF0C\u7693\u6CBB\u4E27\u65BC\u5185\uFF0C\u534A\u5E74\u4E0D\u51FA\u3002\u56FD\u4EBA\u89C1\u846C\u592A\u5962\u4E3D\uFF0C\u7686\u8C13\u7693\u5DF2\u6B7B\uFF0C\u6240\u846C\u8005\u662F\u4E5F\u3002\u7693\u8205\u5B50\u4F55\u90FD\u989C\u72B6\u4F3C\u7693\uFF0C\u4E91\u90FD\u4EE3\u7ACB\u3002\u4E34\u6D77\u592A\u5B88\u595A\u7199\u4FE1\u8BB9\u8A00\uFF0C\u4E3E\u5175\u6B32\u8FD8\u8BDB\u90FD\uFF0C\u90FD\u53D4\u7236\u690D\u65F6\u4E3A\u5907\u6D77\u7763\uFF0C\u51FB\u6740\u7199\uFF0C\u5937\u4E09\u65CF\uFF0C\u8BB9\u8A00\u4E43\u606F\uFF0C\u800C\u4EBA\u5FC3\u72B9\u7591\u3002",
  xiahoulingnv: "\u590F\u4FAF\u4EE4\u5973\uFF0C\u5B57\u4EE4\u5973\uFF0C\u540D\u4E0D\u8BE6\u3002\u751F\u5352\u5E74\u4E0D\u8BE6\uFF0C\u4E09\u56FD\u65F6\u671F\u4EBA\u7269\u3002\u590F\u4FAF\u6587\u5B81\u4E4B\u5973\uFF08\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u4E3A\u590F\u4FAF\u4EE4\u4E4B\u5973\uFF09\uFF0C\u66F9\u6587\u53D4\u4E4B\u59BB\u3002\u5176\u4E8B\u8FF9\u89C1\u4E8E\u300A\u4E09\u56FD\u5FD7\xB7\u9B4F\u4E66\xB7\u8BF8\u590F\u4FAF\u66F9\u4F20\u7B2C\u4E5D\u300B\u88F4\u677E\u4E4B\u6CE8\u5F15\u7687\u752B\u8C27\u300A\u5217\u5973\u4F20\u300B\u3002\u800C\u5728\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\uFF0C\u7531\u4E8E\u4F5C\u8005\u65AD\u53E5\u9519\u8BEF\uFF0C\u4FBF\u8BA4\u4E3A\u201C\u590F\u4FAF\u4EE4\u5973\u201D\u662F\u201C\u590F\u4FAF\u4EE4\u4E4B\u5973\u201D\u4E4B\u610F\uFF08\u89C1\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u7B2C107\u56DE\uFF1A\u201C\u4E43\u590F\u4FAF\u4EE4\u5973\u4E5F\u201D\uFF0C\u7531\u5176\u8BED\u6C14\u53EF\u63A8\u65AD\uFF09\u3002",
  lvlingqi: "\u5415\u73B2\u7EEE\uFF0C\u865A\u62DF\u4EBA\u7269\uFF0C\u6E90\u4E8E\u65E5\u672C\u5149\u8363\u682A\u5F0F\u4F1A\u793E\uFF08\u73B0\u5149\u8363\u7279\u5E93\u6469\u516C\u53F8\uFF09\u65D7\u4E0B\u6E38\u620F\u300A\u771F\xB7\u4E09\u56FD\u65E0\u53CC\u300B\u7CFB\u5217\uFF0C\u521D\u6B21\u767B\u573A\u4E8E\u300A\u771F\u4E09\u56FD\u65E0\u53CC7\uFF1A\u731B\u5C06\u4F20\u300B\u3002\u5415\u5E03\u7684\u5973\u513F\uFF0C\u5BC2\u5BE5\u800C\u5A01\u98CE\u51DB\u51DB\u7684\u6218\u59EC\uFF0C\u53D1\u6325\u7740\u4E0D\u4E9A\u4E8E\u7236\u4EB2\u7684\u6B66\u827A\uFF0C\u975E\u5E38\u52C7\u6562\u5730\u8EAB\u5148\u58EB\u5352\u7ACB\u4E8E\u524D\u7EBF\u3002\u867D\u7136\u6709\u7740\u80FD\u591F\u76F4\u9762\u56F0\u96BE\u7684\u575A\u5F3A\u610F\u5FD7\uFF0C\u5374\u7531\u4E8E\u8FC7\u53BB\u7684\u7ECF\u5386\u800C\u6709\u7740\u975E\u5E38\u5BB3\u6015\u5B64\u72EC\u7684\u4E00\u9762\u3002",
  liuyong: "\u5218\u6C38\uFF0C\u5B57\u516C\u5BFF\uFF0C\u6DBF\u90E1\u6DBF\u53BF\uFF08\u4ECA\u6CB3\u5317\u6DBF\u5DDE\uFF09\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u662D\u70C8\u5E1D\u5218\u5907\u4E4B\u5B50\uFF0C\u8700\u6C49\u540E\u4E3B\u5218\u7985\u4E4B\u5F1F\u3002\u7AE0\u6B66\u5143\u5E74\uFF08221\u5E74\uFF09\u516D\u6708\uFF0C\u5C01\u9C81\u738B\u3002\u5EFA\u5174\u516B\u5E74\uFF08230\u5E74\uFF09\uFF0C\u6539\u5C01\u7518\u9675\u738B\u3002\u54B8\u7199\u5143\u5E74\uFF08264\u5E74\uFF09\uFF0C\u8700\u6C49\u706D\u4EA1\uFF0C\u5218\u6C38\u88AB\u8FC1\u5F80\u6D1B\u9633\uFF0C\u88AB\u4EFB\u547D\u4E3A\u5949\u8F66\u90FD\u5C09\uFF0C\u5C01\u4E61\u4FAF\u3002",
  wanniangongzhu: "\u5218\u6C0F\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u6CB3\u5357\u90E1\u96D2\u9633\u53BF\uFF08\u4ECA\u6CB3\u5357\u7701\u6D1B\u9633\u5E02\uFF09\u4EBA\uFF0C\u6C49\u7075\u5E1D\u5218\u5B8F\u4E4B\u5973\uFF0C\u6C49\u5C11\u5E1D\u5218\u8FA9\u4E0E\u6C49\u732E\u5E1D\u5218\u534F\u7684\u59D0\u59B9\uFF0C\u5C01\u4E07\u5E74\u516C\u4E3B\u3002",
  mamidi: "\u9A6C\u65E5\u78FE\uFF08\uFF1F\uFF5E194\u5E74\uFF09\uFF0C\u5B57\u7FC1\u53D4\u3002\u6276\u98CE\u8302\u9675\uFF08\u4ECA\u9655\u897F\u7701\u5174\u5E73\u5E02\uFF09\u4EBA\u3002\u4E1C\u6C49\u4E2D\u540E\u671F\u5927\u81E3\uFF0C\u7ECF\u5B66\u5927\u5E08\u9A6C\u878D\u4E4B\u65CF\u5B59\uFF08\u4E00\u4F5C\u65CF\u5B50\uFF09\u3002\u9A6C\u65E5\u78FE\u5E74\u8F7B\u65F6\u5373\u7EE7\u627F\u9A6C\u878D\u5B66\u8BF4\uFF0C\u4EE5\u624D\u5B66\u5165\u4ED5\u3002\u66FE\u4EFB\u8C0F\u8BAE\u5927\u592B\uFF0C\u4E0E\u8521\u9095\u3001\u5362\u690D\u7B49\u4EBA\u4E1C\u89C2\u5178\u6821\u5B98\u85CF\u7684\u300A\u4E94\u7ECF\u300B\u8BB0\u4F20\uFF0C\u5E76\u53C2\u4E0E\u7EED\u5199\u300A\u4E1C\u89C2\u6C49\u8BB0\u300B\u3002\u540E\u5386\u4EFB\u5C04\u58F0\u6821\u5C09\u3001\u592A\u5C09\u3001\u592A\u5E38\u7B49\u804C\u3002\u521D\u5E73\u4E09\u5E74\uFF08192\u5E74\uFF09\uFF0C\u638C\u6743\u7684\u674E\u5095\u4EFB\u547D\u9A6C\u65E5\u78FE\u4E3A\u592A\u5085\u3001\u5F55\u5C1A\u4E66\u4E8B\uFF0C\u4E0E\u592A\u4EC6\u8D75\u5C90\u5171\u540C\u51FA\u4F7F\u5173\u4E1C\u3002\u4ED6\u5230\u5BFF\u6625\u8881\u672F\u5904\u540E\uFF0C\u5BF9\u5176\u591A\u6709\u6240\u6C42\uFF0C\u906D\u8881\u672F\u8F7B\u9119\uFF0C\u8881\u672F\u9042\u593A\u5176\u7B26\u8282\uFF0C\u6765\u968F\u610F\u5F81\u8F9F\u5C06\u58EB\uFF0C\u5E76\u4F01\u56FE\u5F3A\u8FEB\u9A6C\u65E5\u78FE\u4EFB\u5176\u519B\u5E08\uFF0C\u9A6C\u65E5\u78FE\u6C42\u53BB\u4E0D\u80FD\uFF0C\u5FE7\u6124\u53D1\u75C5\uFF0C\u5174\u5E73\u5143\u5E74\uFF08194\u5E74\uFF09\uFF0C\u5352\u4E8E\u5BFF\u6625\u3002",
  guanning: "\u7BA1\u5B81\uFF08158\u5E74\u2014241\u5E74\uFF09\uFF0C\u5B57\u5E7C\u5B89\u3002\u5317\u6D77\u90E1\u6731\u865A\u53BF\uFF08\u4ECA\u5C71\u4E1C\u7701\u5B89\u4E18\u3001\u4E34\u6710\u4E1C\u5357\uFF09\u4EBA\u3002\u6C49\u672B\u4E09\u56FD\u65F6\u671F\u8457\u540D\u9690\u58EB\u3002\u7BA1\u5B81\u4E0E\u534E\u6B46\u3001\u90B4\u539F\u5E76\u79F0\u4E3A\u201C\u4E00\u9F99\u201D\u3002\u6C49\u672B\u5929\u4E0B\u5927\u4E71\u65F6\uFF0C\u4E0E\u90B4\u539F\u53CA\u738B\u70C8\u7B49\u4EBA\u907F\u4E8E\u8FBD\u3002\u5728\u5F53\u5730\u53EA\u8C08\u7ECF\u5178\u800C\u4E0D\u95EE\u4E16\u4E8B\uFF0C\u505A\u8BB2\u89E3\u300A\u8BD7\u7ECF\u300B\u300A\u4E66\u7ECF\u300B\uFF0C\u8C08\u796D\u793C\u3001\u6574\u6CBB\u5A01\u4EEA\u3001\u9648\u660E\u793C\u8BA9\u7B49\u6559\u5316\u5DE5\u4F5C\uFF0C\u4EBA\u4EEC\u90FD\u5F88\u4E50\u4E8E\u63A5\u53D7\u4ED6\u7684\u6559\u5BFC\u3002\u76F4\u5230\u9B4F\u6587\u5E1D\u9EC4\u521D\u56DB\u5E74\uFF08\u516C\u5143223\u5E74\uFF09\u624D\u8FD4\u4E61\uFF0C\u8FBD\u4E1C\u592A\u5B88\u516C\u5B59\u606D\u4EB2\u81EA\u9001\u522B\u3002\u6B64\u540E\u66F9\u9B4F\u51E0\u4EE3\u5E1D\u738B\u6570\u6B21\u5F81\u53EC\u7BA1\u5B81\uFF0C\u4ED6\u90FD\u6CA1\u6709\u5E94\u547D\u3002\u6B63\u59CB\u4E8C\u5E74\uFF08\u516C\u5143241\u5E74\uFF09\uFF0C\u7BA1\u5B81\u901D\u4E16\uFF0C\u5E74\u516B\u5341\u56DB\u3002\u8457\u6709\u300A\u6C0F\u59D3\u8BBA\u300B\u3002",
  tenggongzhu: "\u6ED5\u516C\u4E3B\uFF0C\u540D\u8BB3\u4E0D\u8BE6\uFF0C\u4E09\u56FD\u4EBA\u7269\uFF0C\u5434\u5927\u5E1D\u5B59\u6743\u4E4B\u5973\u3002\u4E00\u8BF4\u4E3A\u517B\u5973\uFF0C\u751F\u7236\u4E3A\u5B59\u6743\u5802\u5F1F\u5B59\u5942\u3002\u9EC4\u6B66\u5E74\u95F4\uFF08222\u5E74\u2014228\u5E74\uFF09\uFF0C\u4EE5\u516C\u4E3B\u8EAB\u4EFD\u4E0B\u5AC1\u529F\u81E3\u6ED5\u80C4\u4E4B\u5B50\u6ED5\u80E4\uFF0C\u5F53\u65F6\u6ED5\u80E4\u5E74\u4EC520\u5C81\u3002\u6ED5\u80E4\u76AE\u80A4\u767D\u7699\uFF0C\u5BB9\u8C8C\u4FCA\u7F8E\uFF0C\u6BCF\u9022\u5165\u671D\u5927\u81E3\u4EEC\u6CA1\u6709\u4E0D\u60CA\u53F9\u79F0\u7FA1\u7684\u3002\u6ED5\u80E4\u4ED5\u5B98\u540E\uFF0C\u4E0A\u4E66\u8A00\u53CA\u65F6\u5C40\uFF0C\u53C8\u5BF9\u653F\u7B56\u591A\u6709\u5321\u5F3C\u3002\u5B59\u6743\u5BF9\u516C\u4E3B\u4E5F\u7279\u522B\u5BA0\u7231\uFF0C\u56E0\u4E3A\u6ED5\u80E4\u7684\u7F18\u6545\uFF0C\u53C8\u683C\u5916\u589E\u52A0\u5BF9\u516C\u4E3B\u7684\u8D4F\u8D50\uFF0C\u53C8\u51E0\u6B21\u63A2\u671B\u6170\u52B3\u3002\u5C11\u5E1D\u5B59\u4EAE\u65F6\u671F\uFF0C\u5B59\u7D9D\u4EE5\u5B97\u5BA4\u8EAB\u4EFD\u72EC\u63FD\u5927\u6743\u4F5C\u6076\u591A\u7AEF\uFF0C\u5F15\u53D1\u7FA4\u81E3\u4E0D\u6EE1\u3002\u4E94\u51E4\u4E09\u5E74\uFF08256\u5E74\uFF09\u6ED5\u80E4\u4E0E\u8FDE\u895F\u5415\u636E\u5BC6\u8C0B\u63A8\u7FFB\u5B59\u7D9D\uFF0C\u4E8B\u8D25\u906D\u5230\u5937\u4E09\u65CF \u3002\u516C\u4E3B\u5219\u88AB\u4EB2\u5144\u5B59\u58F9\u6551\u51FA\uFF0C\u643A\u5176\u9003\u4EA1\u66F9\u9B4F\u3002",
  caimaozhangyun: "\u8521\u7441\uFF0C\u5B57\u5FB7\u73EA\uFF0C\u751F\u5352\u5E74\u4E0D\u8BE6\u3002\u8944\u9633\u8521\u5DDE\u4EBA\uFF0C\u4E1C\u6C49\u672B\u5E74\u8346\u5DDE\u540D\u58EB\u3002\u5C11\u5E74\u65F6\u4E0E\u66F9\u64CD\u4EA4\u597D\u3002\u521D\u5E73\u5143\u5E74\uFF08\u516C\u5143190\u5E74\uFF09\uFF0C\u5218\u8868\u4E3A\u8346\u5DDE\u523A\u53F2\u3002\u65F6\u5B97\u8D3C\u7316\u7357\uFF0C\u8521\u7441\u534F\u52A9\u5218\u8868\u8BDB\u6740\u5B97\u8D3C\uFF0C\u5E73\u5B9A\u8346\u5DDE\u4E4B\u5730\uFF0C\u8521\u7441\u56E0\u6B64\u5F97\u5218\u8868\u91CD\u7528\uFF0C\u5E76\u5728\u5218\u8868\u4EFB\u9547\u5357\u5C06\u519B\u65F6\u62C5\u4EFB\u4ED6\u7684\u519B\u5E08\u3002\u5218\u8868\u75C5\u4EA1\u540E\uFF0C\u8521\u7441\u62E5\u62A4\u5218\u8868\u5E7C\u5B50\u5218\u742E\u7EE7\u4F4D\uFF0C\u5E76\u903C\u8FEB\u4ED6\u6295\u964D\u5357\u5F81\u7684\u66F9\u64CD\u3002\u8521\u7441\u5728\u66F9\u64CD\u9EBE\u4E0B\u5386\u4EFB\u4ECE\u4E8B\u4E2D\u90CE\u3001\u53F8\u9A6C\u3001\u957F\u6C34\u6821\u5C09\uFF0C\u53D7\u5C01\u6C49\u9633\u4EAD\u4FAF\u3002\u5F20\u5141\uFF0C\u751F\u5352\u5E74\u4E0D\u8BE6\uFF0C\u8346\u5DDE\u7267\u5218\u8868\u7684\u5916\u7525\uFF0C\u4E0E\u8521\u7441\u4E00\u6837\u662F\u5218\u8868\u5E7C\u5B50\u5218\u742E\u7684\u515A\u7FBD\u3002\u5218\u8868\u75C5\u91CD\u4E4B\u65F6\uFF0C\u5F20\u5141\u5BB3\u6015\u5218\u8868\u4F1A\u628A\u5DDE\u7267\u4E4B\u4F4D\u4F20\u7ED9\u957F\u5B50\u5218\u7426\uFF0C\u4E8E\u662F\u5C06\u8FDC\u8D74\u800C\u6765\u7684\u5218\u7426\u963B\u4E8E\u95E8\u5916\uFF0C\u4E0D\u51C6\u4ED6\u4E0E\u5218\u8868\u76F8\u89C1\u3002\u66F9\u64CD\u5927\u519B\u5230\u8FBE\u65B0\u91CE\u65F6\uFF0C\u5F20\u5141\u4E5F\u968F\u8521\u7441\u4E00\u540C\u6295\u964D\u66F9\u64CD\u3002\u4E4B\u540E\u4FBF\u9690\u6CA1\u4E8E\u5386\u53F2\u4E4B\u4E2D\uFF0C\u5E76\u65E0\u8BB0\u8F7D\u3002\u5728\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\uFF0C\u8521\u7441\u5F20\u5141\u64C5\u957F\u6C34\u6218\uFF0C\u662F\u4E1C\u5434\u5FC3\u8179\u5927\u60A3\u3002\u5468\u745C\u7528\u53CD\u95F4\u8BA1\u8BF1\u9A97\u66F9\u64CD\u9664\u6389\u4E8C\u4EBA\uFF0C\u4F7F\u5F97\u66F9\u519B\u518D\u65E0\u80FD\u591F\u7EDF\u9886\u6C34\u519B\u7684\u5927\u5C06\u3002",
  zhangxun: "\u5F20\u52CB\uFF0C\u4E1C\u6C49\u672B\u5E74\u519B\u9600\u8881\u672F\u5E10\u4E0B\u5927\u5C06\uFF0C\u8881\u672F\u79F0\u5E1D\u540E\u53D7\u5C01\u5927\u5C06\u519B\u3002\u521D\u5E73\u56DB\u5E74\uFF08\u516C\u5143193\u5E74\uFF09\uFF0C\u8881\u672F\u5F15\u5175\u5165\u9648\u7559\uFF0C\u88AB\u66F9\u64CD\u3001\u8881\u7ECD\u5408\u529B\u51FB\u8D25\uFF0C\u9003\u81F3\u96CD\u4E18\u3002\u540E\u5165\u4E5D\u6C5F\uFF0C\u6740\u6B7B\u626C\u5DDE\u523A\u53F2\u9648\u6E29\u800C\u81EA\u9886\u4E4B\uFF0C\u5E76\u4EFB\u547D\u5F20\u52CB\u3001\u6865\u8564\u4E3A\u5927\u5C06\u3002\u65F6\u5B59\u7B56\u4F9D\u9644\u4E8E\u8881\u672F\uFF0C\u88AB\u8868\u4E3A\u6000\u4E49\u6821\u5C09\uFF0C\u5F20\u52CB\u5BF9\u5176\u503E\u5FC3\u656C\u670D\u3002\u8881\u672F\u79F0\u5E1D\u540E\uFF0C\u4EFB\u547D\u5F20\u52CB\u4E3A\u5927\u5C06\u519B\uFF0C\u653B\u6253\u5415\u5E03\uFF0C\u5927\u8D25\u800C\u8FD8\u3002\u5176\u540E\u66F9\u64CD\u53C8\u4EE5\u8881\u672F\u79F0\u5E1D\u4E3A\u540D\u5357\u4E0B\u8FDB\u653B\uFF0C\u8881\u672F\u95FB\u4E4B\u5927\u60CA\uFF0C\u5373\u8D70\u5EA6\u6DEE\uFF0C\u7559\u5F20\u52CB\u3001\u6865\u8564\u5B88\u8572\u9633\u4EE5\u62D2\u66F9\u3002\u66F9\u64CD\u7834\u5176\u519B\uFF0C\u65A9\u6865\u8564\uFF0C\u5F20\u52CB\u9000\u8D70\u3002\u5EFA\u5B89\u56DB\u5E74\uFF08\u516C\u5143199\u5E74\uFF09\uFF0C\u8881\u672F\u75C5\u6B7B\uFF0C\u5F20\u52CB\u7387\u6B8B\u519B\u6B32\u5357\u6295\u5B59\u7B56\uFF0C\u9014\u4E2D\u88AB\u8881\u672F\u65E7\u90E8\u5218\u52CB\u4FD8\u864F\uFF0C\u5176\u540E\u4E0B\u843D\u4E0D\u660E\u3002",
  huzhao: "\u80E1\u662D\uFF08162\u5E74\uFF0D250\u5E74\uFF09\uFF0C\u5B57\u5B54\u660E\uFF0C\u988D\u5DDD\uFF08\u6CBB\u4ECA\u6CB3\u5357\u79B9\u5DDE\uFF09\u4EBA\u3002\u6C49\u672B\u4E09\u56FD\u65F6\u671F\u9690\u58EB\u3001\u4E66\u6CD5\u5BB6\u3002\u80E1\u662D\u5584\u957F\u96B6\u4E66\uFF0C\u4E0E\u949F\u7E47\u3001\u90AF\u90F8\u6DF3\u3001\u536B\u89CA\u3001\u97E6\u8BDE\u9F50\u540D\u3002\u6709\u201C\u949F\u6C0F\u5C0F\u5DE7\uFF0C\u80E1\u6C0F\u8C6A\u653E\u201D\u4E4B\u8BF4\uFF0C\u4E16\u4EBA\u5E76\u79F0\u201C\u949F\u80E1\u201D\u3002",
  guanhai: "\u7BA1\u4EA5\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u9752\u5DDE\u9EC4\u5DFE\u519B\u6E20\u5E05\uFF0C\u7387\u519B\u4FB5\u7565\u5317\u6D77\uFF0C\u56F4\u5317\u6D77\u76F8\u5B54\u878D\u4E8E\u90FD\u660C\u3002\u5B54\u878D\u6D3E\u9063\u592A\u53F2\u6148\u7A81\u56F4\u800C\u51FA\uFF0C\u524D\u5F80\u5E73\u539F\u5411\u5218\u5907\u6C42\u63F4\uFF0C\u5218\u5907\u7387\u519B\u6765\u5230\uFF0C\u51FB\u9000\u7BA1\u4EA5\u3002\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u7BA1\u4EA5\u5728\u5355\u6311\u4E2D\u4E3A\u5173\u7FBD\u65A9\u6740\u3002",
  yinfuren: "\u5C39\u592B\u4EBA\uFF0C\u539F\u6C49\u5927\u5C06\u519B\u4F55\u8FDB\u7684\u513F\u5AB3\uFF0C\u4E08\u592B\u65E9\u901D\uFF0C\u751F\u6709\u4E00\u5B50\u4F55\u664F\u3002\u66F9\u64CD\u4EFB\u53F8\u7A7A\u65F6\u5A36\u5C39\u6C0F\u4E3A\u59BE\uFF0C\u4E00\u5E76\u6536\u517B\u4F55\u664F\uFF0C\u5E76\u751F\u6709\u4E00\u5B50\u66F9\u77E9\u3002",
  chengui: "\u9648\u73EA\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u4E00\u4F5C\u572D\uFF0C\u5B57\u6C49\u745C\u3002\u5F90\u5DDE\u4E0B\u90B3\uFF08\u6CBB\u4ECA\u6C5F\u82CF\u7762\u5B81\u897F\u5317\uFF09\u4EBA\uFF0C\u5E7F\u6C49\u592A\u5B88\u9648\u4EB9\u4E4B\u5B59\uFF0C\u592A\u5C09\u9648\u7403\u4E4B\u4F84\uFF0C\u5434\u90E1\u592A\u5B88\u9648\u7440\uFF08\u4E00\u4F5C\u9648\u7483\uFF09\u3001\u6C5D\u9634\u592A\u5B88\u9648\u742E\u7684\u4ECE\u5144\uFF0C\u9648\u767B\u3001\u9648\u5E94\u4E4B\u7236\u3002\u5B98\u81F3\u6C9B\u76F8\u3002",
  wanglie: "\u738B\u70C8\uFF0C\u5B57\u5F66\u65B9\uFF08141-219\uFF09\uFF0C\u5E73\u539F\u53BF\uFF08\u4ECA\u5C71\u4E1C\u5FB7\u5DDE\u5E73\u539F\uFF09\u4EBA\u3002\u751F\u4E8E\u6C38\u548C\u516D\u5E74\uFF08\u516C\u5143141\u5E74\uFF09\uFF0C\u5352\u4E8E\u5EFA\u5B89\u4E8C\u5341\u4E09\u5E74\uFF08\u516C\u5143218\u5E74\uFF09\u3002\u738B\u70C8\u5C11\u65F6\u5E08\u4ECE\u9648\u5BD4\uFF0C\u95FB\u540D\u9050\u8FE9\u3002\u8463\u5353\u4F5C\u4E71\u65F6\u907F\u4E71\u8FBD\u4E1C\uFF0C\u5E76\u591A\u6B21\u62D2\u7EDD\u66F9\u64CD\u7684\u8058\u8BF7\u3002\u4E03\u5341\u516B\u5C81\u65F6\u75C5\u6B7B\u4E8E\u8FBD\u4E1C\u3002",
  panghui: "\u5E9E\u4F1A\uFF0C\uFF08214\u2014\uFF1F\uFF09\uFF0C\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u540D\u5C06\uFF0C\u5E9E\u5FB7\u4E4B\u5B50\u3002\u66F9\u4E15\u5373\u4F4D\u540E\uFF0C\u601D\u5E9E\u5FB7\u5FE0\u70C8\uFF0C\u9042\u8D50\u5E9E\u4F1A\u7B49\u5144\u5F1F\u56DB\u4EBA\u7235\u5173\u5185\u4FAF\uFF0C\u9091\u5404\u767E\u6237\u3002\u5E9E\u4F1A\u52C7\u70C8\uFF0C\u6709\u5148\u7236\u4E4B\u98CE\uFF0C\u5B98\u81F3\u4E2D\u5C09\u5C06\u519B\uFF0C\u5C01\u5217\u4FAF\u3002",
  chenjiao: "\u9648\u77EB\uFF08\uFF1F\uFF0D237\u5E747\u670811\u65E5\uFF09\uFF0C\u5B57\u5B63\u5F3C\uFF0C\u5E7F\u9675\u90E1\u4E1C\u9633\u53BF\uFF08\u6CBB\u4ECA\u5B89\u5FBD\u7701\u5929\u957F\u5E02\u897F\u5317\uFF0C\u4ECA\u5730\u5C5E\u6C5F\u82CF\u7701\u5982\u768B\u5E02\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u540D\u81E3\u3002\u9648\u77EB\u672C\u59D3\u5218\uFF0C\u56E0\u8FC7\u7EE7\u4E0E\u6BCD\u65CF\u800C\u6539\u59D3\u9648\u3002\u65E9\u5E74\u907F\u4E71\u6C5F\u4E1C\uFF0C\u540E\u5E7F\u9675\u592A\u5B88\u9648\u767B\u8BF7\u4E3A\u529F\u66F9\u3002\u66F9\u64CD\u8F9F\u4E3A\u4E1E\u76F8\u63BE\u5C5E\uFF0C\u8FC1\u4EFB\u76F8\u53BF\u4EE4\uFF0C\u8F6C\u4EFB\u5F81\u5357\u957F\u53F2\u3002\u53C8\u4E3A\u5F6D\u57CE\u3001\u4E50\u9675\u592A\u5B88\uFF0C\u8FC1\u4EFB\u9B4F\u90E1\u897F\u90E8\u90FD\u5C09\u3002\u66F9\u64CD\u4E1C\u5F81\uFF0C\u62DC\u4E1E\u76F8\u957F\u53F2\uFF0C\u8F6C\u897F\u66F9\u5C5E\u3001\u5C1A\u4E66\u3002\u66F9\u4E15\u79F0\u5E1D\uFF0C\u9886\u540F\u90E8\u4E8B\uFF0C\u5C01\u9AD8\u9675\u4EAD\u4FAF\uFF0C\u8FC1\u5C1A\u4E66\u4EE4\u3002\u660E\u5E1D\u7EE7\u4F4D\u540E\uFF0C\u8FDB\u7235\u4E1C\u4E61\u4FAF\uFF0C\u540E\u8F6C\u4F8D\u4E2D\uFF0C\u52A0\u5149\u7984\u5927\u592B\uFF0C\u53C8\u62DC\u53F8\u5F92\u3002\u666F\u521D\u5143\u5E74\uFF08237\u5E74\uFF09\uFF0C\u9648\u77EB\u53BB\u4E16\uFF0C\u8C25\u8D1E\u4FAF\u3002",
  gongsundu: "\u516C\u5B59\u5EA6 \uFF08\uFF1F\uFF0D204\u5E74\uFF09\uFF0C\u5B57\u5347\u6D4E\uFF0C\u8FBD\u4E1C\u8944\u5E73\uFF08\u4ECA\u8FBD\u5B81\u8FBD\u9633\uFF09\u4EBA\uFF0C\u4E1C\u6C49\u672B\u5E74\u8FBD\u4E1C\u592A\u5B88\u3002\u5C11\u968F\u7236\u8FC1\u5C45\u7384\u83DF\u90E1\u3002\u521D\u4E3A\u7384\u83DF\u5C0F\u540F\uFF0C\u5EFA\u5B81\u4E8C\u5E74\uFF08169\u5E74\uFF09\uFF0C\u7EE7\u5347\u5C1A\u4E66\u90CE\u3001\u5180\u5DDE\u523A\u53F2\uFF0C\u540E\u88AB\u514D\u5B98\u3002\u521D\u5E73\u5143\u5E74\uFF08190\u5E74\uFF09\uFF0C\u7ECF\u540C\u4E61\u5F90\u8363\u63A8\u8350\uFF0C\u88AB\u8463\u5353\u4EFB\u547D\u4E3A\u8FBD\u4E1C\u592A\u5B88\u3002\u516C\u5B59\u5EA6\u5230\u4EFB\u540E\uFF0C\u5389\u884C\u4E25\u5211\u5CFB\u6CD5\uFF0C\u6253\u51FB\u8C6A\u5F3A\u52BF\u529B\uFF0C\u4F7F\u4EE4\u884C\u653F\u901A\uFF0C\u7FBD\u7FFC\u6E10\u4E30\u3002\u4E0D\u4E45\uFF0C\u4E2D\u539F\u5730\u533A\u8463\u5353\u4E71\u8D77\uFF0C\u5404\u5730\u519B\u9600\u65E0\u6687\u4E1C\u987E\u3002\u516C\u5B59\u5EA6\u8D81\u673A\u81EA\u7ACB\u4E3A\u8FBD\u4E1C\u4FAF\u3001\u5E73\u5DDE\u7267\u3002\u7EE7\u5219\u4E1C\u4F10\u9AD8\u53E5\u4E3D\uFF0C\u897F\u51FB\u4E4C\u6853\uFF0C\u5357\u53D6\u8FBD\u4E1C\u534A\u5C9B\uFF0C\u8D8A\u6D77\u53D6\u80F6\u4E1C\u534A\u5C9B\u5317\u90E8\u4E1C\u83B1\u8BF8\u53BF\uFF0C\u5F00\u7586\u6269\u571F\uFF1B\u53C8\u62DB\u8D24\u7EB3\u58EB\uFF0C\u8BBE\u9986\u5F00\u5B66\uFF0C\u5E7F\u62DB\u6D41\u6C11\uFF0C\u5A01\u884C\u6D77\u5916\uFF0C\u4FE8\u7136\u4EE5\u8FBD\u4E1C\u738B\u81EA\u5C45\u3002\u5EFA\u5B89\u4E5D\u5E74\uFF08204\u5E74\uFF09\u75C5\u901D\uFF0C\u5B50\u516C\u5B59\u5EB7\u7EE7\u627F\u5176\u4F4D\u7531\u4E8E\u516C\u5B59\u5EA6\u7684\u9510\u610F\u8FDB\u53D6\u548C\u82E6\u5FC3\u7ECF\u8425\uFF0C\u4F7F\u8FBD\u4E1C\u5730\u533A\u5728\u6C49\u672B\u4E09\u56FD\u7684\u6218\u4E71\u5E74\u4EE3\uFF0C\u83B7\u5F97\u4E86\u6682\u65F6\u7684\u5B89\u5B81\uFF0C\u63A8\u52A8\u4E86\u5F53\u5730\u751F\u4EA7\u6280\u672F\u548C\u5C01\u5EFA\u6587\u5316\u7684\u53D1\u5C55\u3002",
  leibo: "\u96F7\u8584\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u672C\u4E3A\u4E1C\u6C49\u672B\u5E74\u8881\u672F\u9EBE\u4E0B\u90E8\u5C06\u3002\u79BB\u5F00\u79F0\u5E1D\u540E\u660F\u5EB8\u5962\u4F88\u7684\u8881\u672F\uFF0C\u4E0E\u9648\u5170\u4E00\u8D77\u5360\u636E\u5D69\u5C71\u4E3A\u5C71\u8D3C\u3002\u540E\u6765\u88AD\u51FB\u5175\u8D25\u7684\u8881\u672F\uFF0C\u62A2\u593A\u8D22\u5B9D\u3002\u540C\u65F6\u5728\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u4E5F\u6709\u51FA\u573A\u3002",
  liupi: "\u5218\u8F9F\uFF0C\u4E1C\u6C49\u672B\u5E74\u9EC4\u5DFE\u8D77\u4E49\u519B\u5C06\u9886\u3002\u9EC4\u5DFE\u519B\u5C06\u9886\u3002\u9EC4\u5DFE\u4E4B\u4E71\u540E\uFF0C\u4E0E\u9F9A\u90FD\u4E00\u8D77\u7387\u519B\u76D8\u8E1E\u5728\u6C5D\u5357\u3002\u6B32\u8FFD\u968F\u5218\u5907\uFF0C\u5C06\u6C5D\u5357\u8BA9\u7ED9\u5218\u5907\u3002\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\uFF0C\u5728\u4E0E\u66F9\u64CD\u7684\u90E8\u5C06\u9AD8\u89C8\u4EA4\u6218\u65F6\uFF0C\u4E3A\u4FDD\u62A4\u5218\u5907\u800C\u6218\u6B7B\u3002",
  zhenghun: "\u90D1\u6D51\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u5B57\u6587\u516C\u3002\u5F00\u5C01\uFF08\u4ECA\u6CB3\u5357\u7701\u5F00\u5C01\u5E02\uFF09\u4EBA\u3002\u6C49\u672B\u53CA\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u5927\u81E3\uFF0C\u4E1C\u6C49\u540D\u5112\u90D1\u4F17\u66FE\u5B59\u3001\u540D\u58EB\u90D1\u6CF0\u4E4B\u5F1F\u3002\u90D1\u6D51\u65E9\u5E74\u907F\u4E71\u6DEE\u5357\uFF0C\u540E\u8F6C\u6295\u8C6B\u7AE0\u592A\u5B88\u534E\u6B46\u3002\u53C8\u88AB\u66F9\u64CD\u8F9F\u4E3A\u63BE\u5C5E\uFF0C\u5386\u4EFB\u4E0B\u8521\u53BF\u957F\u3001\u90B5\u9675\u53BF\u4EE4\uFF0C\u4EFB\u5185\u9887\u6709\u653F\u7EE9\uFF0C\u6DF1\u5F97\u6C11\u5FC3\u3002\u4EFB\u5DE6\u51AF\u7FCA\u65F6\uFF0C\u51FB\u6740\u6270\u4E71\u90E1\u53BF\u7684\u6881\u5174\uFF0C\u53C8\u51FB\u8D25\u4F5C\u4E71\u7684\u5C71\u8D3C\u3002\u5386\u4EFB\u4E0A\u515A\u592A\u5B88\u3001\u4EAC\u5146\u5C39\u3001\u4E1E\u76F8\u63BE\u5C5E\u7B49\u804C\u3002\u66F9\u4E15\u79F0\u5E1D\u540E\uFF0C\u62DC\u4F8D\u5FA1\u53F2\uFF0C\u52A0\u9A78\u9A6C\u90FD\u5C09\u3002\u5148\u540E\u4EFB\u9633\u5E73\u3001\u6C9B\u90E1\u592A\u5B88\uFF0C\u4EFB\u5185\u5174\u4FEE\u6C34\u5229\uFF0C\u4F7F\u519C\u7530\u5E38\u5E74\u4E30\u6536\uFF0C\u88AB\u767E\u59D3\u79F0\u4E3A\u201C\u90D1\u9642\u201D\u3002\u540E\u8F6C\u4EFB\u5C71\u9633\u548C\u9B4F\u90E1\u592A\u5B88\u3002\u9B4F\u660E\u5E1D\u66F9\u53E1\u542C\u95FB\u90D1\u6D51\u7684\u4E8B\u8FF9\u4E4B\u540E\uFF0C\u4E0B\u8BCF\u5C06\u5176\u653F\u7EE9\u5E03\u544A\u5929\u4E0B\u3002\u5B98\u81F3\u5C06\u4F5C\u5927\u5320\u3002\u5352\u5E74\u4E0D\u8BE6\u3002",
  furongfuqian: "\u5085\u809C\uFF08\uFF1F\uFF0D222\u5E74\uFF09\uFF0C\u4E49\u9633\uFF08\u4ECA\u6E56\u5317\u67A3\u9633\uFF09\u4EBA\uFF0C\u4E09\u56FD\u65F6\u8700\u6C49\u5C06\u9886\u3002\u5218\u5907\u653B\u4F10\u5434\u56FD\u65F6\uFF0C\u5085\u809C\u4E3A\u522B\u7763\u3002\u540E\u5218\u5907\u88AB\u9646\u900A\u51FB\u8D25\uFF0C\u5085\u809C\u7387\u90E8\u65AD\u540E\uFF0C\u594B\u6218\u81F3\u6B7B\u3002\u6B7B\u524D\u6012\u65A5\u9053\uFF1A\u201C\u5434\u72D7\uFF01\u4F55\u6709\u6C49\u5C06\u519B\u964D\u8005\uFF01\u201D<br>\u5085\u4F65[qi\u0101n] ( ? ~263\u5E74\uFF09\uFF0C\u4E49\u9633\uFF08\u6CBB\u4ECA\u6E56\u5317\u7701\u67A3\u9633\u5E02)\u4EBA\uFF0C\u8700\u6C49\u5C06\u9886\u5085\u5F64\u4E4B\u5B50\uFF0C\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u540D\u5C06\u3002\u91D1\u957F\u4E8E\u8C0B\u7565\uFF0C\u5E76\u9887\u6709\u80C6\u52C7\uFF0C\u59DC\u7EF4\u751A\u7231\u4E4B\u3002\u5085\u4F65\u5B98\u81F3\u5173\u4E2D\u90FD\u7763\u3002\u9B4F\u56FD\u653B\u4F10\u8700\u6C49\u65F6\uFF0C\u5085\u4F65\u548C\u848B\u8212\u9632\u5B88\u9633\u5B89\u5173\uFF0C\u5175\u8D25\u6218\u6B7B\u3002",
  qinlang: "\u79E6\u6717\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u5B57\u5143\u660E\uFF0C\u5C0F\u5B57\u963F\u8607\uFF08\u4E00\u4F5C\u963F\u9CD4\uFF09\uFF0C\u65B0\u5174\uFF08\u6CBB\u4ECA\u5C71\u897F\u5FFB\u5DDE\uFF09\u4E91\u4E2D\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u5C06\u9886\uFF0C\u5B98\u81F3\u9A81\u9A91\u5C06\u519B\u3001\u7ED9\u4E8B\u4E2D\uFF0C\u66FE\u7387\u5175\u8BA8\u4F10\u9C9C\u5351\u8F72\u6BD4\u80FD\u548C\u6B65\u5EA6\u6839\u7684\u53DB\u519B\u3002",
  xianglang: "\u5411\u6717\uFF08\u7EA6167\u5E74\u2014247\u5E74\uFF09\uFF0C\u5B57\u5DE8\u8FBE\u3002\u8944\u9633\u90E1\u5B9C\u57CE\u53BF\uFF08\u4ECA\u6E56\u5317\u5B9C\u57CE\uFF09\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u5B98\u5458\u3001\u85CF\u4E66\u5BB6\u3001\u5B66\u8005\u3002\u5411\u6717\u65E9\u5E74\u5E08\u4ECE\u4E8E\u53F8\u9A6C\u5FBD\uFF0C\u5E76\u88AB\u8346\u5DDE\u7267\u5218\u8868\u4EFB\u547D\u4E3A\u4E34\u6CAE\u53BF\u957F\u3002\u540E\u968F\u5218\u5907\u5165\u8700\uFF0C\u5386\u4EFB\u5DF4\u897F\u3001\u7242\u7241\u3001\u623F\u9675\u592A\u5B88\uFF0C\u5E76\u62DC\u6B65\u5175\u6821\u5C09\uFF0C\u9886\u4E1E\u76F8\u957F\u53F2\uFF0C\u968F\u4E1E\u76F8\u8BF8\u845B\u4EAE\u5317\u4F10\u3002\u56E0\u5305\u5E87\u9A6C\u8C21\u88AB\u514D\u804C\uFF0C\u540E\u4E3A\u5149\u7984\u52CB\uFF0C\u8F6C\u5DE6\u5C06\u519B\u3001\u7279\u8FDB\uFF0C\u5C01\u663E\u660E\u4EAD\u4FAF\u3002\u66FE\u4EE3\u7406\u4E1E\u76F8\u518C\u5C01\u5F20\u7687\u540E\u53CA\u592A\u5B50\u5218\u74BF\u3002\u665A\u5E74\u4E13\u5FC3\u7814\u7A76\u5178\u7C4D\uFF0C\u8BF1\u5BFC\u9752\u5E74\u5B66\u4E60\uFF0C\u5BB6\u4E2D\u85CF\u4E66\u4E30\u5BCC\uFF0C\u53D7\u5230\u4E3E\u56FD\u5C0A\u91CD\u3002\u5EF6\u7199\u5341\u5E74\uFF08247\u5E74\uFF09\uFF0C\u5411\u6717\u53BB\u4E16\u3002\u300A\u5168\u4E09\u56FD\u6587\u300B\u6536\u5F55\u6709\u4E00\u7BC7\u300A\u9057\u8A00\u6212\u5B50\u300B",
  yuantanyuanxiyuanshang: "\u8881\u8C2D\u3001\u8881\u5C1A\u7684\u6B66\u5C06\u4ECB\u7ECD\u8BF7\u79FB\u6B65\u300C\u8881\u8C2D\u8881\u5C1A\u300D\uFF0C\u6B64\u5904\u4E3A\u8881\u7199\u7684\u4ECB\u7ECD\u3002<br>\u8881\u7199\uFF08\uFF1F\uFF0D207\u5E74\uFF09\uFF0C\u5B57\u663E\u5955\uFF08\u300A\u540E\u6C49\u4E66\u300B\u3001\u300A\u4E1C\u5149\u4E16\u7CFB\u300B\u4F5C\u663E\u96CD\uFF09\uFF0C\u6C5D\u5357\u90E1\u6C5D\u9633\u53BF\uFF08\u4ECA\u6CB3\u5357\u5546\u6C34\uFF09\u4EBA\uFF0C\u662F\u4E1C\u6C49\u672B\u5E74\u5360\u636E\u6CB3\u5317\u7684\u519B\u9600\u8881\u7ECD\u6B21\u5B50\uFF0C\u8881\u7ECD\u6253\u8D25\u516C\u5B59\u74D2\u540E\uFF0C\u4EE4\u8881\u7199\u4E3A\u5E7D\u5DDE\u523A\u53F2\u3002\u8881\u7ECD\u5B98\u6E21\u5175\u8D25\u540E\u4E0D\u4E45\u75C5\u6B7B\uFF0C\u5176\u5144\u957F\u8881\u8C2D\u3001\u5F1F\u5F1F\u8881\u5C1A\u5404\u81EA\u72EC\u7ACB\uFF0C\u4E92\u76F8\u653B\u4F10\uFF0C\u66F9\u64CD\u8D81\u673A\u8FDB\u653B\u8881\u8C2D\u3001\u8881\u5C1A\uFF0C\u5E76\u9010\u6E10\u5360\u6CB3\u5317\u3002\u8881\u7199\u63A5\u7EB3\u5175\u8D25\u7684\u8881\u5C1A\u540E\uFF0C\u56E0\u4E3A\u5C5E\u4E0B\u53DB\u53D8\u800C\u9003\u5F80\u4E4C\u6853\uFF0C\u88AB\u66F9\u64CD\u51FB\u8D25\u540E\uFF0C\u9003\u5F80\u8FBD\u4E1C\u592A\u5B88\u516C\u5B59\u5EB7\u5E10\u4E0B\uFF0C\u5374\u88AB\u516C\u5B59\u5EB7\u6740\u6B7B\uFF0C\u4E8C\u4EBA\u9996\u7EA7\u88AB\u732E\u7ED9\u66F9\u64CD\u3002",
  zhanghu: "\u5F20\u864E\uFF0C\u751F\u5352\u5E74\u4E0D\u8BE6\uFF0C\u96C1\u95E8\u9A6C\u9091(\u4ECA\u5C71\u897F\u6714\u57CE\u533A\u5927\u592B\u5E84)\u4EBA\u3002\u5F20\u8FBD\u4E4B\u5B50\uFF0C\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u6B66\u5C06\u3002\u5B98\u81F3\u504F\u5C06\u519B\uFF0C\u5C01\u664B\u9633\u4FAF\uFF0C\u6709\u4E00\u5B50\u5F20\u7EDF\u3002",
  mengjie: "\u5B5F\u8282\uFF0C\u5357\u4E2D\u86EE\u738B\u5B5F\u83B7\u4E4B\u5144\u3002\u662F\u5C0F\u8BF4\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u675C\u64B0\u7684\u4EBA\u7269\uFF0C\u53F2\u4E0A\u5E76\u65E0\u8BB0\u8F7D\u3002\u8BF8\u845B\u4EAE\u5357\u5F81\u5B5F\u83B7\u4E4B\u65F6\uFF0C\u5E10\u4E0B\u519B\u58EB\u56E0\u8BEF\u996E\u54D1\u6CC9\u4E4B\u6C34\u5931\u8BED\u3002\u5F53\u5730\u5C71\u795E\u544A\u77E5\u8BF8\u845B\u4EAE\uFF0C\u8A00\u4E07\u5B89\u6EAA\u7554\u6709\u4E00\u9AD8\u58EB\u9690\u5C45\u5F7C\u5904\uFF0C\u53F7\u201C\u4E07\u5B89\u9690\u8005\u201D\u3002\u5176\u8349\u5EB5\u540E\u6709\u4E00\u6CC9\uFF0C\u540D\u5B89\u4E50\u6CC9\uFF0C\u53EF\u89E3\u54D1\u6CC9\u4E4B\u6BD2\u3002\u5EB5\u524D\u751F\u6709\u4E00\u8349\uFF0C\u540D\u85A4\u53F6\u82B8\u9999\uFF0C\u53EF\u9632\u7634\u6C14\u4E4B\u67D3\u3002\u8BF8\u845B\u4EAE\u4E8E\u662F\u5E26\u4EBA\u8FDE\u591C\u524D\u5F80\u5176\u9690\u5C45\u4E4B\u5904\uFF0C\u6C42\u5F97\u6CC9\u6C34\u8349\u53F6\u89E3\u6BD2\u9632\u7634\uFF0C\u62DC\u6C42\u9690\u58EB\u59D3\u540D\uFF0C\u65B9\u77E5\u5176\u540D\u4E3A\u5B5F\u8282\uFF0C\u7531\u6B64\u800C\u53F9\uFF1A\u201C\u65B9\u4FE1\u76D7\u8DD6\u3001\u4E0B\u60E0\u4E4B\u4E8B\uFF0C\u4ECA\u4EA6\u6709\u4E4B\u3002\u201D\u8BF8\u845B\u4EAE\u6B32\u7533\u594F\u5218\u7985\uFF0C\u7ACB\u5176\u4E3A\u738B\uFF0C\u5B5F\u8282\u8F9E\u4E4B\u3002\u53C8\u4EE5\u91D1\u5E1B\u8D60\u4E4B\uFF0C\u5B5F\u8282\u575A\u8F9E\u4E0D\u53D7\u3002\u8BF8\u845B\u4EAE\u55DF\u53F9\u4E0D\u5DF2\uFF0C\u62DC\u522B\u800C\u56DE\u3002",
  peiyuanshao: "\u88F4\u5143\u7ECD\uFF0C\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4EBA\u7269\uFF0C\u539F\u9EC4\u5DFE\u519B\u4E4B\u6B66\u5C06\u3002\u9EC4\u5DFE\u8D77\u4E49\u5931\u8D25\u4E4B\u540E\uFF0C\u4E0E\u5468\u4ED3\u4E00\u540C\u7387\u9886\u6B8B\u90E8\u5728\u5C71\u4E2D\u843D\u8349\u5F53\u5C71\u8D3C\u3002\u516C\u5143200\u5E74\uFF0C\u5728\u5173\u7FBD\u6B32\u8FD4\u5218\u5907\u65D7\u4E0B\uFF0C\u5728\u7A81\u7834\u66F9\u64CD\u7684\u4E94\u9053\u5173\u5361\u540E\u8DEF\u8FC7\u5176\u843D\u8349\u4E4B\u5730\uFF0C\u4E0E\u5468\u4ED3\u4E00\u540C\u5411\u5173\u7FBD\u8981\u6C42\u80FD\u4EE5\u671F\u6210\u4E3A\u5173\u7FBD\u5BB6\u81E3\u3002\u4F46\u6B64\u65F6\u4EC5\u5468\u4ED3\u540C\u884C\uFF0C\u5176\u4ED6\u5F1F\u5144\u5219\u4E8E\u5C71\u4E2D\u7B49\u5F85\u3002\u4E0D\u4E45\u540E\uFF0C\u56E0\u5176\u6B32\u593A\u5076\u7136\u8DEF\u8FC7\u7684\u8D75\u4E91\u4E4B\u9A6C\uFF0C\u53CD\u906D\u8BA8\u4F10\u6218\u8D25\u8EAB\u6B7B\u3002",
  zhangchu: "\u5F20\u695A\uFF0C\u300A\u9635\u9762\u5BF9\u51B3\u300B\u7B2C\u4E5D\u5F39\u201C\u71CE\u539F\u201D\u4E2D\u767B\u573A\u7684\u4E00\u4E2A\u539F\u521B\u4EBA\u7269\u3002\u5979\u662F\u5F20\u89D2\u7684\u5973\u513F\uFF0C\u5F20\u5B81\u7684\u59D0\u59D0\uFF0C\u5728\u9003\u4EA1\u9014\u4E2D\u88AB\u5218\u5907\u6355\u83B7\u3002\u4E4B\u540E\u5728\u8BF8\u845B\u4EAE\u7684\u5EFA\u8BAE\u4E0B\uFF0C\u5F20\u695A\u88AB\u56DA\u7981\u3002\u5728\u300A\u9635\u9762\u5BF9\u51B3\u300B\u7684\u201C\u6012\u7130\u201D\u6545\u4E8B\u7EBF\u4E2D\uFF0C\u5F20\u695A\u968F\u7740\u5218\u5907\u5165\u4E86\u897F\u5DDD\uFF0C\u5E76\u88AB\u8F6F\u7981\u5728\u6210\u90FD\u3002\u5937\u9675\u4E4B\u6218\u540E\uFF0C\u5218\u5907\u5927\u8D25\uFF0C\u5168\u56FD\u4E3B\u529B\u5916\u51FA\u7528\u4EE5\u652F\u63F4\u5218\u5907\uFF0C\u671D\u5185\u7A7A\u865A\uFF0C\u5F20\u695A\u8D81\u673A\u9003\u8DD1\u3002",
  dongwan: "\u8463\u7EFE\uFF0C\u8881\u672F\u8001\u5A46\uFF0C\u5AC9\u5992\u51AF\u82B3\u5973\u7684\u7F8E\u8C8C\uFF0C\u4E0E\u51AF\u65B9\u5973\u6709\u77DB\u76FE\u3002",
  yuanyin: "\u8881\u80E4\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u4E1C\u6C49\u672B\u671F\u4EBA\u7269\uFF0C\u636E\u8BF4\u662F\u8881\u9697\u4E4B\u5B50\uFF0C\u662F\u8881\u672F\u4ECE\u5F1F\u3002\u5174\u5E73\u4E8C\u5E74\uFF08\u516C\u5143195\u5E74\uFF09\u88AB\u8881\u672F\u4EFB\u547D\u4E3A\u4E39\u6768\u592A\u5B88\uFF0C\u540E\u56E0\u5B59\u7B56\u5E73\u5B9A\u6C5F\u4E1C\u88AB\u9010\u3002\u5EFA\u5B89\u56DB\u5E74\uFF08\u516C\u5143199\u5E74\uFF09\uFF0C\u8881\u672F\u5352\uFF0C\u8881\u80E4\u56E0\u754F\u60E7\u66F9\u64CD\uFF0C\u9042\u7387\u9886\u8881\u672F\u90E8\u66F2\u5E76\u5E26\u7740\u5176\u7075\u67E9\u53CA\u59BB\u5B50\u5230\u7696\u57CE\u5E76\u6295\u5954\u5E90\u6C5F\u592A\u5B88\u5218\u52CB\u30026\u4E2A\u6708\u540E\u7696\u57CE\u88AB\u5B59\u7B56\u6240\u7834\uFF0C\u8881\u80E4\u7B49\u4EBA\u8FC1\u5C45\u5434\u90E1\uFF0C\u6B64\u540E\u4E8B\u8FF9\u4E0D\u8BE6\u3002",
  gaoxiang: "\u9AD8\u7FD4\uFF08\u53C8\u4F5C\u9AD8\u8BE6\u3001\u9AD8\u7965\uFF09\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u8346\u5DDE\u5357\u90E1\uFF08\u6CBB\u4ECA\u6E56\u5317\u7701\u516C\u5B89\u53BF\uFF09\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u5C06\u9886\u3002\u66FE\u968F\u5218\u5907\u653B\u6253\u6C49\u4E2D\uFF0C\u540E\u53C8\u968F\u8700\u6C49\u4E1E\u76F8\u8BF8\u845B\u4EAE\u53C2\u52A0\u5317\u4F10\u66F9\u9B4F\u7684\u6218\u4E89\u3002\u5EFA\u5174\u4E5D\u5E74\uFF08\u516C\u5143231\u5E74\uFF09\u7684\u5317\u4F10\u4E2D\u5927\u7834\u53F8\u9A6C\u61FF\u3002\u5B98\u81F3\u6742\u53F7\u5927\u5C06\u519B\uFF08\u5373\u67D0\u6742\u53F7\u5C06\u519B\u52A0\u5927\uFF0C\u4F46\u65E0\u8003\u4F55\u6742\u53F7\u5C06\u519B\uFF09\uFF0C\u5C01\u7384\u4E61\u4FAF\u3002\u6B64\u540E\uFF0C\u5173\u4E8E\u9AD8\u7FD4\u7684\u8BB0\u8F7D\u4E0D\u8BE6\u3002",
  zhoushan: "\u5468\u5584\uFF0C\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u4EBA\u7269\uFF0C\u4E0D\u89C1\u4E8E\u6B63\u53F2\u8BB0\u8F7D\u3002\u4E3A\u5434\u4FAF\u5B59\u6743\u7684\u5BB6\u5C06\uFF0C\u6B64\u4EBA\u6700\u6709\u80C6\u91CF\uFF0C\u81EA\u5E7C\u7A7F\u623F\u5165\u6237\uFF0C\u591A\u968F\u5B59\u7B56\u3002\u6743\u4E3A\u9A97\u5176\u59B9\u56DE\u5434\uFF0C\u9063\u5584\u5C06\u4E94\u767E\u4EBA\uFF0C\u626E\u4E3A\u5546\u4EBA\uFF0C\u5206\u4F5C\u4E94\u8239\uFF1B\u66F4\u8BC8\u4FEE\u56FD\u4E66\uFF0C\u4EE5\u5907\u76D8\u8BD8\uFF1B\u8239\u5185\u6697\u85CF\u5175\u5668\u3002\u5468\u5584\u9886\u547D\uFF0C\u5F80\u8346\u5DDE\u3002\u6B63\u9A97\u5F97\u5B59\u592B\u4EBA\u5E26\u5218\u7985\u4E0A\u8239\uFF0C\u8D75\u4E91\u524D\u6765\u62A2\u8D70\u7985\uFF0C\u5468\u5584\u5728\u540E\u68A2\u631F\u4F4F\u8235\uFF0C\u53EA\u987E\u653E\u8239\u4E0B\u6C34\u3002\u6B63\u50F5\u6301\u65F6\u5F20\u98DE\u8D76\u5230\uFF0C\u5468\u5584\u89C1\u5F20\u98DE\u4E0A\u8239\uFF0C\u63D0\u5200\u6765\u8FCE\uFF0C\u88AB\u5F20\u98DE\u624B\u8D77\u4E00\u5251\u780D\u5012\uFF0C\u63D0\u5934\u63B7\u4E8E\u5B59\u592B\u4EBA\u524D\u3002",
  zhangkai: "\u5F20\u95FF\uFF0C\u9676\u8C26\u7684\u624B\u4E0B\u90FD\u5C09\u3002\u5949\u547D\u622A\u6740\u66F9\u64CD\u4E4B\u7236\u66F9\u5D69\uFF0C\u6740\u6B7B\u66F9\u5D69\uFF0C\u593A\u53BB\u8D22\u5B9D\u9003\u5F80\u6DEE\u5357\u6295\u5954\u8881\u672F\uFF0C\u5E76\u62C5\u4EFB\u523A\u6740\u9648\u738B\u5218\u5BA0\u548C\u9648\u56FD\u76F8\u9A86\u4FCA\u7684\u4EFB\u52A1\u3002",
  mengyou: "\u5B5F\u4F18\uFF0C\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u91CC\u7684\u4EBA\u7269\uFF0C\u5357\u86EE\u738B\u5B5F\u83B7\u4E4B\u5F1F\u3002\u4E0E\u8BF8\u845B\u4EAE\u7684\u5357\u5F81\u519B\u4EA4\u6218\uFF0C\u5411\u8D25\u6218\u7684\u5144\u957F\u63A8\u8350\u6735\u601D\u5927\u738B\uFF0C\u529D\u5144\u957F\u501F\u52A9\u6735\u601D\u4E4B\u529B\u4E0E\u8700\u6C49\u519B\u5BF9\u6297\u3002\u540E\u6765\u4E0E\u5144\u957F\u4E00\u8D77\u53D1\u8A93\u5F52\u987A\u8700\u6C49\u3002",
  liuchongluojun: "\u5218\u5BA0\uFF08?~197\u5E74\uFF09\uFF0C\u6C49\u660E\u5E1D\u5218\u5E84\u7384\u5B59\uFF0C\u9648\u656C\u738B\u5218\u7FA1\u66FE\u5B59\uFF0C\u9648\u9877\u738B\u5218\u5D07\u4E4B\u5B59\uFF0C\u9648\u5B5D\u738B\u5218\u627F\u4E4B\u5B50\uFF0C\u9648\u56FD\u7B2C\u516D\u4F4D\u56FD\u541B\uFF0C\u4E5F\u662F\u4E1C\u6C49\u9648\u56FD\u7684\u6700\u540E\u4E00\u4F4D\u56FD\u541B\u3002\u9A86\u4FCA\uFF08?-197\uFF09\uFF0C\u5B57\u5B5D\u8FDC\uFF0C\u4E1C\u6C49\u672B\u5E74\u626C\u5DDE\u4F1A\u7A3D\u90E1\u4E4C\u4F24\u53BF\uFF08\u4ECA\u6D59\u6C5F\u4E49\u4E4C\uFF09\u4EBA\u3002\u5B97\u5BA4\u9648\u738B\u5218\u5BA0\u7684\u56FD\u76F8\uFF0C\u5728\u4EFB\u671F\u95F4\u52B1\u7CBE\u56FE\u6CBB\uFF0C\u6DF1\u5F97\u6C11\u4F17\u7231\u6234\u3002\u5218\u5BA0\u52C7\u731B\u8FC7\u4EBA\uFF0C\u5584\u4F7F\u5F13\u5F29\uFF0C\u7BAD\u6CD5\u9AD8\u8D85\u3002\u5728\u5176\u7236\u5218\u627F\u6B7B\u540E\uFF0C\u7EE7\u627F\u9648\u738B\u7235\u4F4D\u3002\u4E2D\u5E73\u5E74\u95F4\uFF0C\u9EC4\u5DFE\u519B\u8D77\u4E49\uFF0C\u90E1\u53BF\u5B98\u5175\u90FD\u5F03\u57CE\u9003\u8D70\uFF0C\u5218\u5BA0\u4E8E\u662F\u5F81\u5175\u81EA\u5B88\u536B\u3002\u5F53\u65F6\u5929\u4E0B\u9965\u8352\uFF0C\u8BF8\u738B\u4FAF\u90FD\u5DF2\u4E0D\u518D\u4EAB\u6709\u79DF\u8D4B\uFF0C\u53CD\u5C61\u906D\u62A2\u63A0\uFF0C\u6709\u7684\u751A\u81F3\u6D41\u79BB\u5728\u5916\uFF0C\u6B7B\u4E8E\u8352\u91CE\u3002\u53EA\u6709\u9648\u56FD\u4ECD\u5F88\u5BCC\u5F3A\uFF0C\u90BB\u90E1\u767E\u59D3\u7EB7\u7EB7\u524D\u53BB\u6295\u9760\uFF0C\u9648\u56FD\u62E5\u6709\u90E8\u4F17\u8FBE\u5341\u4F59\u4E07\u4EBA\u3002\u521D\u5E73\u5143\u5E74\uFF08190\u5E74\uFF09\uFF0C\u5404\u5DDE\u90E1\u8D77\u5175\u8BA8\u4F10\u8463\u5353\uFF0C\u5218\u5BA0\u7387\u519B\u5C6F\u9A7B\u9633\u590F\uFF0C\u81EA\u79F0\u8F85\u6C49\u5927\u5C06\u519B\u3002\u5EFA\u5B89\u4E8C\u5E74\uFF08197\u5E74\uFF09\uFF0C\u8881\u672F\u5411\u9648\u56FD\u6C42\u53D6\u7CAE\u8349\uFF0C\u906D\u9648\u56FD\u56FD\u76F8\u9A86\u4FCA\u62D2\u7EDD\uFF0C\u8881\u672F\u5927\u4E3A\u751F\u6C14\uFF0C\u4FBF\u6D3E\u523A\u5BA2\u5F20\u95FF\u5047\u88C5\u8DEF\u8FC7\u9648\u56FD\uFF0C\u4E58\u673A\u6740\u6B7B\u9A86\u4FCA\u548C\u5218\u5BA0\u3002",
  yuechen: "\u4E50\u7D9D\uFF08195~257\u5E74\uFF09\uFF0C\u5B57\u53F7\u4E0D\u8BE6\uFF0C\u9633\u5E73\u90E1\u536B\u56FD\u53BF\uFF08\u4ECA\u6CB3\u5357\u7701\u6E05\u4E30\u53BF\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u5C06\u9886\uFF0C\u53F3\u5C06\u519B\u4E50\u8FDB\u7684\u513F\u5B50\u3002\u679C\u6BC5\u575A\u6BC5\uFF0C\u88AD\u5C01\u5E7F\u660C\u4EAD\u4FAF\uFF0C\u7D2F\u8FC1\u626C\u5DDE\u523A\u53F2\u3002\u7518\u9732\u4E8C\u5E74\uFF0C\u4E3A\u53DB\u4E71\u7684\u5F81\u4E1C\u5927\u5C06\u519B\u8BF8\u845B\u8BDE\u6240\u6740\uFF0C\u8FFD\u8D60\u536B\u5C09\u3002",
  kuaiqi: "\u84AF\u797A\uFF08?~219\u5E74\uFF09\uFF0C\u5357\u90E1\u4E2D\u5362\u4EBA\uFF0C\u8346\u5DDE\u671B\u65CF\u5B50\u5F1F\uFF0C\u4E0E\u8346\u5DDE\u7267\u5218\u8868\u5E10\u4E0B\u8C0B\u58EB\u84AF\u826F\u3001\u84AF\u8D8A\u4E3A\u540C\u65CF\uFF0C\u4E1C\u6C49\u672B\u5E74\u623F\u9675\u592A\u5B88\u3002\u5EFA\u5B89\u4E8C\u5341\u56DB\u5E74\uFF08219\u5E74\uFF09\uFF0C\u6C49\u4E2D\u738B\u5218\u5907\u9063\u5B9C\u90FD\u592A\u5B88\u5B5F\u8FBE\u4ECE\u79ED\u5F52\u5317\u653B\u623F\u9675\uFF0C\u84AF\u797A\u4E8E\u6218\u6597\u4E2D\u88AB\u5B5F\u8FBE\u6240\u90E8\u58EB\u5175\u6240\u6740\u3002\u6E05\u671D\u4EFB\u5146\u9E9F\u300A\u5FC3\u658B\u5341\u79CD\u300B\u4E2D\u7684\u300A\u8944\u9633\u8BB0\u300B\u8F91\u672C\u5F15\u7528\u300A\u4E07\u5386\u8944\u9633\u5E9C\u5FD7\u300B\u201C\uFF08\u84AF\uFF09\u94A6\u4ECE\u7956\u797A\u5987\uFF0C\u5373\u8BF8\u845B\u5B54\u660E\u4E4B\u59CA\u4E5F\u201D\uFF0C\u79F0\u84AF\u797A\u5A36\u6545\u5156\u5DDE\u6CF0\u5C71\u90E1\u4E1E\u8BF8\u845B\u73EA\u957F\u5973\uFF0C\u5373\u4ED6\u662F\u77E5\u540D\u653F\u6CBB\u5BB6\u3001\u8700\u6C49\u4E1E\u76F8\u8BF8\u845B\u4EAE\u7684\u59D0\u592B\u3002\u4F46\u5728\u4EFB\u5146\u9E9F\u4E4B\u524D\u7684\u300A\u8944\u9633\u8BB0\u300B\u8F91\u672C\u4E2D\uFF0C\u5E76\u6CA1\u6709\u8FD9\u4E00\u6761\u3002",
  pangshanmin: "\u5E9E\u5C71\u6C11\uFF0C\u8346\u5DDE\u8944\u9633\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u5927\u81E3\u3002\u5E9E\u5C71\u6C11\u51FA\u8EAB\u8346\u5DDE\u5E9E\u6C0F\uFF0C\u4E3A\u9690\u58EB\u5E9E\u5FB7\u516C\u4E4B\u5B50\u3001\u51E4\u96CF\u5E9E\u7EDF\u7684\u5802\u5144\uFF0C\u5A36\u8BF8\u845B\u4EAE\u4E8C\u59D0\u8BF8\u845B\u6C0F\uFF08\u201C\u82E5\u96EA\u201D\u4E3A\u7F51\u7EDC\u5C0F\u8BF4\u865A\u6784\uFF09\u4E3A\u59BB\u3002\u540E\u51FA\u4ED5\u66F9\u9B4F\uFF0C\u5386\u4EFB\u9EC4\u95E8\u3001\u540F\u90E8\u90CE\u7B49\u804C\u3002",
  gongsunxiu: "\u516C\u5B59\u4FEE\uFF08\uFF1F\uFF0D238\uFF09\uFF0C\u4E09\u56FD\u65F6\u671F\u4EBA\u7269\uFF0C\u516C\u5B59\u6E0A\u4E4B\u5B50\u3002\u666F\u521D\u5143\u5E74\uFF08237\u5E74\uFF09\uFF0C\u9B4F\u660E\u5E1D\u66F9\u53E1\u6D3E\u51FA\u5E7D\u5DDE\u523A\u53F2\u6BCC\u4E18\u4FED\u653B\u6253\u516C\u5B59\u6E0A\uFF0C\u4E45\u6218\u4E0D\u5229\u56DE\u5E08\u3002\u516C\u5B59\u6E0A\u5373\u81EA\u7ACB\u4E3A\u71D5\u738B\uFF0C\u6539\u5143\u7ECD\u6C49\uFF0C\u5F15\u8BF1\u9C9C\u5351\u4FB5\u6270\u5317\u65B9\uFF0C\u80CC\u53DB\u66F9\u9B4F\u3002\u666F\u521D\u4E8C\u5E74\uFF08238\u5E74\uFF09\u6625\uFF0C\u66F9\u9B4F\u53C8\u6D3E\u53F8\u9A6C\u61FF\u548C\u9AD8\u53E5\u4E3D\u56FD\u738B\u9AD8\u4F4D\u5BAB\u7387\u519B\u653B\u6253\u516C\u5B59\u6E0A\uFF0C\u56F4\u57CE\u65E5\u4E45\uFF0C\u516C\u5B59\u6E0A\u7CAE\u5C3D\u4E4B\u540E\uFF0C\u4E0E\u513F\u5B50\u516C\u5B59\u4FEE\u4E00\u8D77\u51FA\u9003\u540E\u88AB\u64D2\u83B7\uFF0C\u7236\u5B50\u4E8C\u4EBA\u540C\u65F6\u88AB\u65A9\u9996\u793A\u4F17\u3002",
  wupu: "\u5434\u666E\uFF0C\u4E09\u56FD\u65F6\u671F\u533B\u836F\u5B66\u5BB6\u3002\u540D\u533B\u534E\u4F57\u5F1F\u5B50\u3002\u5E7F\u9675(\u4ECA\u626C\u5DDE)\u4EBA\u3002\u7EA6\u4E09\u4E16\u7EAA\u4E2D\u53F6\u5728\u4E16\u3002\u4ED6\u4EE5\u534E\u4F57\u6240\u521B\u4E94\u79BD\u620F\u8FDB\u884C\u517B\u751F\u953B\u70BC\uFF0C\u56E0\u83B7\u957F\u5BFF\uFF0C\u201C\u5E74\u4E5D\u5341\u4F59\uFF0C\u8033\u76EE\u806A\u660E\uFF0C\u9F7F\u7259\u5B8C\u575A\u201D\uFF0C\u4F46\u4E3B\u8981\u662F\u5728\u672C\u8349\u5B66\u4E0A\u6709\u4E00\u5B9A\u6210\u5C31\u3002\u6240\u64B0\u300A\u5434\u666E\u672C\u8349\u300B\u516D\u5377\uFF0C\u53C8\u540D\u300A\u5434\u6C0F\u672C\u8349\u300B\uFF0C\u4E3A\u300A\u795E\u519C\u672C\u8349\u7ECF\u300B\u53E4\u8F91\u6CE8\u672C\u4E4B\u4E00\u3002\u6D41\u884C\u4E8E\u4E16\u8FBE\u6570\u767E\u5E74\uFF0C\u540E\u4EE3\u6709\u4E0D\u5C11\u5B50\u4E66\u5F15\u8FF0\u5176\u5185\u5BB9\uFF0C\u5982\u5357\u5317\u671D\u8D3E\u601D\u52F0\u300A\u9F50\u6C11\u8981\u672F\u300B\u3001\u5510\u4EE3\u5B98\u4FEE\u300A\u827A\u6587\u7C7B\u805A\u300B\uFF0C\u300A\u5510\u4E66\xB7\u827A\u6587\u5FD7\u300B\u8FD8\u8F7D\u6709\u8BE5\u4E66\u516D\u5377\u4E66\u76EE\u3002\u5B8B\u521D\u6240\u4FEE\u300A\u592A\u5E73\u5FA1\u89C8\u300B\uFF0C\u4ECD\u6536\u8F7D\u5176\u8F83\u591A\u6761\u6587\u3002\u81EA\u6B64\u8BE5\u4E66\u5373\u6563\u4F5A\u4E0D\u5B58\uFF0C\u6E05\u7126\u5FAA\u6709\u8F91\u672C\u3002\u636E\u8F91\u4F5A\u53EF\u77E5\uFF0C\u6B64\u4E66\u5BF9\u672C\u8349\u836F\u6027\u7684\u53D9\u8FF0\u8F83\u4E3A\u8BE6\u660E\uFF0C\u4E66\u4E2D\u5BF9\u67D0\u4E00\u7C7B\u836F\u5E38\u5217\u8FF0\u524D\u4EE3\u8BF8\u5BB6\u5173\u4E8E\u836F\u6027\u7684\u4E0D\u540C\u53D9\u8FF0\uFF0C\u603B\u6C47\u9B4F\u664B\u4EE5\u524D\u836F\u6027\u7814\u7A76\u4E4B\u6210\u679C\uFF0C\u53C8\u8BE6\u8F7D\u836F\u7269\u4EA7\u5730\u53CA\u5176\u751F\u6001\u73AF\u5883\uFF0C\u7565\u8FF0\u836F\u7269\u5F62\u6001\u53CA\u91C7\u9020\u65F6\u6708\u3001\u52A0\u5DE5\u65B9\u6CD5\u7B49\u3002\u4F46\u5357\u671D\u9F50\u3001\u6881\u65F6\u9676\u5F18\u666F\u300A\u672C\u8349\u7ECF\u96C6\u6CE8\u300B\u5BF9\u5176\u201C\u8349\u77F3\u4E0D\u5206\uFF0C\u866B\u517D\u65E0\u8FA8\u201D\u6709\u6240\u6279\u8BC4\u3002"
};
const characterFilters = {};
const dynamicTranslates = {
  dcyanxi(player) {
    return lib.translate["dcyanxi_info"].replace(/零/, get.cnNumber(player.countMark("dcyanxi")));
  },
  dcboxuan(player) {
    if (player.storage.dcboxuan) {
      return lib.translate["dcboxuan_rewrite_info"];
    }
    return lib.translate["dcboxuan_info"];
  },
  cuijian(player) {
    return "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u3002\u82E5\u5176\u624B\u724C\u4E2D\u6709\u3010\u95EA\u3011\uFF0C\u5219\u5176\u5C06\u6240\u6709\u3010\u95EA\u3011\u548C\u9632\u5177\u724C\u4EA4\u7ED9\u4F60" + (player.hasMark("zhtongyuan_basic") ? "" : "\uFF0C\u7136\u540E\u4F60\u4EA4\u7ED9\u5176\u7B49\u91CF\u7684\u724C") + "\u3002" + (player.hasMark("zhtongyuan_trick") ? "\u82E5\u5176\u624B\u724C\u4E2D\u6CA1\u6709\u3010\u95EA\u3011\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\u3002" : "");
  },
  dunshi(player) {
    var info = player.storage.dunshi;
    var str = "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20";
    var list = ["sha", "shan", "tao", "jiu"];
    for (var i of list) {
      var strx = "\u3010" + get.translation(i) + "\u3011";
      if (info && !info[0].includes(i)) {
        strx = '<span style="text-decoration:line-through;">' + strx + "</span>";
      }
      str += strx;
      if (i != "jiu") {
        str += "/";
      }
    }
    str += "\uFF0C\u7136\u540E\u5F53\u524D\u56DE\u5408\u89D2\u8272\u4E8E\u672C\u56DE\u5408\u5185\u4E0B\u4E00\u6B21\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u9009\u62E9\u4E24\u9879\uFF1A\u2488\u9632\u6B62\u6B64\u4F24\u5BB3\u3002\u7CFB\u7EDF\u4ECE\u6280\u80FD\u540D\u4E2D\u5305\u542B\u201C\u4EC1/\u4E49/\u793C/\u667A/\u4FE1\u201D\u5B57\u6837\u7684\u6280\u80FD\u4E2D\u968F\u673A\u9009\u62E9\u4E09\u4E2A\u5176\u672A\u62E5\u6709\u7684\u6280\u80FD\uFF0C\u7136\u540E\u4F60\u4EE4\u5F53\u524D\u56DE\u5408\u89D2\u8272\u83B7\u5F97\u5176\u4E2D\u4E00\u4E2A\u6280\u80FD\u3002\u2489\u4ECE\u3016\u9041\u4E16\u3017\u4E2D\u5220\u9664\u4F60\u672C\u6B21\u4F7F\u7528\u6216\u6253\u51FA\u7684\u724C\u5E76\u83B7\u5F97\u4E00\u4E2A\u201C\u5E2D\u201D\u3002\u248A\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u201C\u5E2D\u201D\u6570\uFF09\u3002";
    return str;
  },
  dcporui(player) {
    return "\u6BCF\u8F6E\u9650" + (player.hasMark("dcgonghu_basic") ? "\u4E24" : "\u4E00") + "\u6B21\u3002\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u9009\u62E9\u53E6\u4E00\u540D\u4E8E\u6B64\u56DE\u5408\u5185\u5931\u53BB\u8FC7\u724C\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F9D\u6B21\u4F7F\u7528X+1\u5F20\u3010\u6740\u3011" + (player.hasMark("dcgonghu_damage") ? "" : "\uFF0C\u7136\u540E\u4F60\u4EA4\u7ED9\u5176X\u5F20\u624B\u724C") + "\uFF08X\u4E3A\u5176\u672C\u56DE\u5408\u5931\u53BB\u7684\u724C\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002";
  },
  dcmanwang(player) {
    var num = 4 - player.countMark("dcmanwang");
    var str = "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u3002\u7136\u540E\u4F60\u4F9D\u6B21\u6267\u884C\u4EE5\u4E0B\u9009\u9879\u4E2D\u7684\u524D\u7B49\u91CF\u9879\uFF1A";
    var list = [`\u2488\u83B7\u5F97${get.poptip("dcpanqin")}\u3002`, "\u2489\u6478\u4E00\u5F20\u724C\u3002", "\u248A\u56DE\u590D1\u70B9\u4F53\u529B\u3002", `\u248B\u6478\u4E24\u5F20\u724C\u5E76\u5931\u53BB${get.poptip("dcpanqin")}\u3002`];
    for (var i = 0; i < 4; i++) {
      if (i == num) {
        str += '<span style="text-decoration: line-through;">';
      }
      str += list[i];
    }
    if (num < 4) {
      str += "</span>";
    }
    return str;
  },
  dcjianzhuan(player) {
    let str = "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u724C\u65F6\uFF0C\u4F60\u9009\u62E9\u6B64\u9636\u6BB5\u672A\u6267\u884C\u8FC7\u7684\u4E00\u9879\u6267\u884C\uFF1A";
    const list = ["\u2488\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5F03\u7F6EX\u5F20\u724C", "\uFF1B", "\u2489\u6478X\u5F20\u724C", "\uFF1B", "\u248A\u91CD\u94F8X\u5F20\u724C", "\uFF1B", "\u248B\u5F03\u7F6EX\u5F20\u724C"], info = get.info("dcjianzhuan").choices, storage = player.getStorage("dcjianzhuan");
    let choices = [];
    for (const k in info) {
      choices.push(k);
    }
    for (let i = 0; i < list.length; i++) {
      const j = i / 2, goon = Array.from({ length: list.length }).map((_, i2) => i2).includes(j);
      if (goon && storage.includes(choices[j])) {
        str += '<span style="text-decoration: line-through;">';
      }
      str += list[i];
      if (goon && storage.includes(choices[j])) {
        str += "</span>";
      }
    }
    return str + "\uFF08X\u4E3A\u6B64\u6280\u80FD\u4E8E\u672C\u9636\u6BB5\u7684\u53D1\u52A8\u6B21\u6570\uFF09\u3002\u2461\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u9636\u6BB5\u6267\u884C\u8FC7\u3016\u6E10\u4E13\u2460\u3017\u7684\u6240\u6709\u9009\u9879\u4E14\u3016\u6E10\u4E13\u2460\u3017\u5269\u4F59\u9009\u9879\u6570\u5927\u4E8E1\uFF0C\u5219\u4F60\u968F\u673A\u79FB\u9664\u3016\u6E10\u4E13\u2460\u3017\u7684\u4E00\u9879\u3002";
  },
  dcpingzhi(player) {
    const bool = player.storage.dcpingzhi;
    let yang = "\u4F60\u5F03\u7F6E\u6B64\u724C\uFF0C\u7136\u540E\u5176\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u706B\u653B\u3011\uFF0C\u82E5\u5176\u672A\u56E0\u6B64\u9020\u6210\u4F24\u5BB3\u5219\u6B64\u6280\u80FD\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7", yin = "\u7136\u540E\u5176\u4F7F\u7528\u6B64\u724C\uFF0C\u82E5\u6B64\u724C\u9020\u6210\u4F24\u5BB3\u5219\u6B64\u6280\u80FD\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u89C2\u770B\u4E00\u540D\u89D2\u8272\u7684\u624B\u724C\u5E76\u5C55\u793A\u5176\u4E2D\u4E00\u5F20\u724C\uFF0C", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  dcmurui: (player) => {
    let filters = [
      { key: "roundStart", text: "1\u3001\u6BCF\u8F6E\u5F00\u59CB\u65F6;" },
      { key: "phaseAfter", text: "2\u3001\u6709\u89D2\u8272\u6B7B\u4EA1\u7684\u56DE\u5408\u7ED3\u675F\u540E;" },
      { key: "phaseBegin", text: "3\u3001\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\u3002" }
    ];
    let storage = player.getStorage("dcmurui_filter");
    let str = filters.filter((f) => !storage.includes(f.key)).map((f) => f.text).join("");
    return `\u4F60\u53EF\u4E8E\u4EE5\u4E0B\u65F6\u673A\u70B9\u4F7F\u7528\u4E00\u5F20\u724C:${str || "\u65E0\u65F6\u673A\u3002"}\u82E5\u6B64\u724C\u9020\u6210\u4E86\u4F24\u5BB3\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\u5E76\u5220\u9664\u5BF9\u5E94\u9009\u9879\u3002`;
  }
};
const voices = {
  "#dczhoufa1": "\u53F1\u5484\u550E\uFF0C\u543D\u56A4\u5412\uFF0C\u98CE\u4ECE\u864E\u3001\u96E8\u4ECE\u9F99\uFF01",
  "#dczhoufa2": "\u54DE\u54DE\u5412\uFF0C\u54C8\u565C\u560E\uFF0C\u98CE\u4E5F\u5927\u3001\u96E8\u4E5F\u5927\uFF01",
  "#dcshouqun1": "\u5C71\u7CBE\u91CE\u602A\u542C\u6211\u53F7\u4EE4\uFF0C\u864E\u8C79\u8C7A\u72FC\u968F\u6211\u65D7\u884C\uFF01",
  "#dcshouqun2": "\u8C61\u72EE\u864E\u8C79\u72FC\u8C7A\u9B48\uFF0C\u54C7\u5440\u5440\uFF01\u7686\u5217\u9635\u524D\u884C\uFF01",
  "#dc_muludawang:die": "\u54CE\u54CE\u54CE\uFF01\u522B\u8E29\u522B\u8E29\uFF01",
  "#dcfuyue1": "\u66F2\u7EC8\u4EBA\u4E0D\u89C1\uFF0C\u90BA\u4E0B\u98CE\u51B7\uFF0C\u843D\u6885\u5982\u575F\u3002",
  "#dcfuyue2": "\u4EBA\u8A00\u6C5F\u5357\u4E1D\u7AF9\u597D\uFF0C\u504F\u6211\u6765\u65F6\u4E0D\u9022\u6625\u3002",
  "#dcwenlan1": "\u80F8\u4E2D\u4E07\u4EDE\uFF0C\u5BE5\u843D\u7EB8\u4E0A\u6570\u8A00\u3002",
  "#dcwenlan2": "\u6B32\u5199\u5F53\u5E74\u767D\u9A6C\u7BC7\uFF0C\u7B3A\u5DF2\u7834\uFF0C\u7B14\u5DF2\u6B8B\u3002",
  "#yue_caozhi:die": "\u5FD7\u8F83\u5929\u9AD8\uFF0C\u547D\u72B9\u7EB8\u8584\u3002",
  "#chijian1": "\u560E\u8FBE\uFF01\u4ED6\u8D75\u4E91\u7B97\u4E2A\u5C41\uFF01\u51FA\u6765\u6DF7\u8981\u8BB2\u5B9E\u529B\uFF01",
  "#chijian2": "\u560E\u8FBE\uFF01\u8FD9\u53EB\u5927\u9752\u91ED\uFF01\u5BFB\u5E38\u4EBA\u53EF\u80CC\u4E0D\u8D77\uFF01",
  "#shiwu1": "\u5514\uFF01\u5251\u4F60\u80CC\u8FC7\u5417\uFF1F\u4EBA\u4F60\u6740\u8FC7\u5417\uFF1F",
  "#shiwu2": "\u5514\uFF01\u8FD9\u53EB\u5B9E\u529B\uFF01\u4F60\u61C2\u5417\uFF01",
  "#dc_xiahouen:die": "\u554A\uFF01\u6211\u7684\u5251\uFF01",
  "#dcbinji1": "\u597D\u94C1\u953B\u6210\u597D\u5175\u5668\uFF0C\u4FDD\u51C6\u80FD\u6345\u8D3C\u5C06\u4E00\u4E07\u4E2A\u7A9F\u9686\uFF01",
  "#dcbinji2": "\u8FD9\u94C1\u597D\u554A\uFF0C\u786C\u7684\u50CF\u864E\u9AA8\uFF0C\u97E7\u7684\u50CF\u9F99\u7B4B\uFF01",
  "#dczangmao1": "\u4E0D\u624D\u8D70\u5357\u95EF\u5317\uFF0C\u505A\u5F97\u4E9B\u8D29\u9A6C\u751F\u610F\u3002",
  "#dczangmao2": "\u5E7D\u5DDE\u9A79\u3001\u5180\u5DDE\u9A6C\uFF0C\u94DC\u94B1\u6362\u9A6C\uFF0C\u7AE5\u53DF\u65E0\u6B3A\uFF01",
  "#dc_zhangshiping:die": "\u4EC0\u4E48\uFF1F\u7384\u5FB7\u5954\u5357\u8D70\u4E86\uFF1F",
  "#dchuozhong1": "\u6740\u8D3C\u4E4B\u8363\u5149\uFF0C\u6211\u9B4F\u8BBD\uFF0C\u5C82\u80FD\u72EC\u4EAB\uFF01",
  "#dchuozhong2": "\u4E8B\u8D25\u624D\u53EB\u9020\u53CD\uFF0C\u529F\u6210\u5373\u662F\u52E4\u738B\uFF01",
  "#dczhuguo1": "\u8BA9\u90BA\u57CE\u71C3\u70E7\uFF01\u8BA9\u5978\u8D3C\u9668\u843D\uFF01",
  "#dczhuguo2": "\u4E00\u58F0\u9B4F\u738B\uFF0C\u6CA1\u4E86\u4E94\u5341\u4E07\u67AF\u9AA8\uFF01",
  "#dc_weifeng:die": "\u6C14\u6B7B\u6211\u4E86\uFF0C\u6C14\u6B7B\u6211\u4E86\uFF01",
  "#dczhangguan1": "\u5927\u5C06\u519B\u6218\u4E8E\u524D\uFF0C\u6211\u7B49\u4F55\u60A3\u4E4B\u6709\uFF1F",
  "#dczhangguan2": "\u7ACB\u56FD\u56DB\u5341\u5E74\uFF0C\u6C5F\u6CB9\u65E0\u6218\u4E8B\uFF01",
  "#dccongfeng1": "\u751F\u4E49\u5B70\u8F7B\u5B70\u91CD\uFF0C\u9A6C\u67D0\u8FD8\u62CE\u7684\u6E05\uFF01",
  "#dccongfeng2": "\u662F\u4ED6\u5218\u7985\u65E0\u5FB7\uFF0C\u975E\u6211\u7B49\u65E0\u4E49\uFF01",
  "#mamiao:die": "\u5A18\u5B50\uFF1F\u5A18\u5B50\uFF01\u5A18\u5B50\u5440~",
  "#dczouyi1": "\u4ECA\u591C\u6708\u9ED1\u98CE\u9AD8\uFF0C\u6B63\u4E43\u9664\u8D3C\u826F\u65F6\uFF01",
  "#dczouyi2": "\u6548\u65E5\u78FE\u8BA8\u83BD\u4F55\u7F57\uFF0C\u4F7F\u6C49\u795A\u4E0D\u79FB\uFF01",
  "#dcyanxi1": "\u6211\u7B49\u8D81\u591C\u63A9\u6740\uFF0C\u66F9\u8D3C\u5FC5\u65E0\u53EF\u9003\uFF01",
  "#dcyanxi2": "\u4ECA\u65E5\u5148\u6740\u738B\u5FC5\uFF0C\u660E\u65E5\u518D\u65A9\u66F9\u64CD\uFF01",
  "#jimiaojimu:die": "\u6740\u8D3C\u4E0D\u6210\uFF0C\u5929\u4E0D\u7950\u6C49\uFF01",
  "#dcgengdu1": "\u8377\u9504\u8F7D\u9732\u5F52\uFF0C\u53E4\u5377\u4F34\u9752\u706F\u3002",
  "#dcgengdu2": "\u9621\u964C\u6851\u9EBB\u5165\u76EE\uFF0C\u4E0D\u7FA1\u957F\u5B89\u4E07\u6237\u3002",
  "#dcgumai1": "\u677E\u67CF\u5165\u9752\u4E91\uFF0C\u91CE\u83CA\u5B88\u971C\u6668\u3002",
  "#dcgumai2": "\u5144\u522B\u4E4B\u8A00\u5728\u8033\uFF0C\u4E0D\u6562\u4F7F\u7530\u4EA9\u8352\u829C\u3002",
  "#dc_zhugejun:die": "\u8FD9\u7530\u4E2D\u79BE\u9ECD\uFF0C\u5DF2\u719F\u4E8C\u5341\u516B\u8F7D\u77E3\u3002",
  "#dcjiaowei1": "\u53E4\u6728\u4E3A\u85AA\uFF0C\u6765\u714E\u7434\u97F3\u3002",
  "#dcjiaowei2": "\u5929\u96F7\u51FB\u7126\u6728\uFF0C\u5F26\u52A8\u5982\u5929\u7C41\u4ED9\u9E23\u3002",
  "#dcfeibai1": "\u987A\u7B14\u82E5\u67AF\u4E1D\u5E73\u884C\uFF0C\u8F6C\u6298\u5982\u9752\u950B\u7A81\u8D77\u3002",
  "#dcfeibai2": "\u4EE5\u5E1A\u8638\u91D1\uFF0C\u53EF\u5986\u9E3F\u90FD\u4EE5\u98DE\u767D\u3002",
  "#yue_caiyong:die": "\u7B14\u9893\u58A8\u5C3D\uFF0C\u800C\u7ACB\u6210\u8001\u592B\u3002",
  "#dcxidi1": "\u971C\u6E05\u98DE\u9E1F\u9759\uFF0C\u6708\u660E\u665A\u7B1B\u58F0\u3002",
  "#dcxidi2": "\u7389\u58F0\u6697\u98DE\u6765\uFF0C\u9752\u57CE\u76C8\u6625\u98CE\u3002",
  "#dcchengyan1": "\u7D20\u5973\u4E58\u70DF\u53BB\uFF0C\u767D\u7389\u51E4\u51F0\u58F0\u3002",
  "#dcchengyan2": "\u9999\u9B44\u6210\u98DE\u4ED9\uFF0C\u51E4\u8427\u6708\u4E2D\u95FB\u3002",
  "#yue_zhugeguo:die": "\u4E03\u60C5\u76C8\u4E39\u6D77\uFF0C\u4E0D\u6562\u5984\u98DE\u5347\u3002",
  "#dcmanhou1": "\u65E2\u4E3A\u86EE\u738B\u4E4B\u59BB\uFF0C\u5F53\u5F70\u4E5D\u9ECE\u4E4B\u4EEA\u3002",
  "#dcmanhou2": "\u541B\u884C\u5F79\u56DB\u6D77\uFF0C\u59BE\u600E\u6562\u5C45\u540E\u3002",
  "#dctanluan1": "\u6697\u7D22\u7F1A\u96C4\u5175\uFF0C\u5C14\u7B49\u4E0D\u8FC7\u5982\u6B64\uFF01",
  "#dctanluan2": "\u98DE\u5200\u4F24\u6C49\u5C06\uFF0C\u4F55\u4EBA\u518D\u6765\u4E00\u6218\uFF1F",
  "#dc_sp_zhurong:die": "\u4E1E\u76F8\u5DF2\u6570\u91CA\uFF0C\u592B\u541B\u5FD8\u6069\u4E4E\uFF1F",
  "#dcxianniang1": "\u5C06\u519B\uFF01\u563F\u563F~\u9152\u6765\u4E86~",
  "#dcxianniang2": "\u9152\u91CC\u6CA1\u6BD2\uFF0C\u771F\u662F\u7684\uFF0C\u81EA\u5DF1\u5413\u81EA\u5DF1\uFF01",
  "#houcheng:die": "\u5C06\u519B\uFF0C\u4F60\u4E0D\u559D\u9152\u5440\uFF1F",
  "#dcmurui1": "\u80CC\u6C34\u4E00\u6218\uFF0C\u5C06\u81F3\u7EDD\u5730\u800C\u4F55\u754F\u6B7B\u3002",
  "#dcmurui2": "\u7834\u91DC\u6C89\u821F\uFF0C\u7F6E\u4E4B\u6B7B\u5730\u800C\u540E\u751F\u3002",
  "#dcaoren1": "\u4E3A\u56FD\u6548\u6B7B\uFF0C\u767E\u6218\u4E0D\u6B86\u3002",
  "#dcaoren2": "\u8840\u67D3\u6C99\u573A\uFF0C\u4E00\u5F80\u65E0\u524D\u3002",
  "#dc_zhangy\xEC:die": "\u5927\u6C49\uFF0C\u4E07\u80DC\uFF01",
  "#dcpingzhi1": "\u9648\u7957\u4F55\u8BB8\u4EBA\u4E5F\uFF1F\u6211\u7B49\u5F53\u91CD\u5176\u865A\uFF01",
  "#dcpingzhi2": "\u8FD9\u6EE1\u671D\u6731\u7D2B\uFF0C\u9C9C\u6709\u975E\u9152\u56CA\u996D\u888B\u4E4B\u5F92\u3002",
  "#dcgangjian1": "\u9053\u540C\u5219\u8C0B\uFF0C\u9053\u4E0D\u540C\u5219\u4E0D\u76F8\u4E3A\u8C0B\u3002",
  "#dcgangjian2": "\u600E\u4E48\uFF0C\u9648\u5C1A\u4E66\u8981\u6559\u6211\u51E0\u53E5\u9053\u5FB7\u4EC1\u4E49\uFF1F",
  "#panghong:die": "\u4E0D\u5B5D\u5B50\u5B8F\uFF0C\u6CC9\u4E0B\u65E0\u989C\u89C1\u7236\u7956\u3002",
  "#dcguyin1": "\u66F2\u6709\u8BEF\uFF0C\u4E0D\u53EF\u4E0D\u987E\u3002",
  "#dcguyin2": "\u5140\u97F3\u66F3\u7ED5\u6881\uFF0C\u613F\u541B\u53BB\u829C\u5B58\u83C1\u3002",
  "#dcpinglu1": "\u60CA\u6D9B\u5377\u5343\u96EA\uFF0C\u5982\u6797\u654C\u8230\u4ECA\u4F55\u5B58\uFF1F",
  "#dcpinglu2": "\u7FBD\u6247\u6467\u6A2F\u6A79\uFF0C\u7EB6\u5DFE\u66F3\u98CE\u6D41\u3002",
  "#yue_zhouyu:die": "\u9AD8\u5C71\u96BE\u89C5\u6D41\u6C34\u610F\uFF0C\u66F2\u7EC8\u4EBA\u6563\u7686\u96BE\u8FDD\u3002",
  "#dcmoshou1": "\u597D\u6218\u5FC5\u4EA1\uFF0C\u6B64\u4E98\u53E4\u4E4B\u7406\u3002",
  "#dcmoshou2": "\u5929\u4E0B\u6C79\u6C79\u4E4B\u52BF\uFF0C\u606A\u5B88\u65B9\u5F97\u81EA\u4FDD\u3002",
  "#dcyunjiu1": "\u6B64\u543E\u4E3B\u4E4B\u67E9\uFF0C\u8BF7\u8BF8\u541B\u52FF\u6270\u3002",
  "#dcyunjiu2": "\u6545\u8005\u4E3A\u5927\uFF0C\u5C14\u7B49\u6B32\u6B3A\u5927\u8005\u4E4E\uFF1F",
  "#yuanyin:die": "\u81E3\u4E0D\u8D1F\u5FE0\uFF0C\u867D\u6B7B\u5982\u662F\u3002",
  "#dctanban1": "\u5C06\u519B\uFF0C\u59BE\u8EAB\u594F\u7684\u5982\u4F55\uFF1F",
  "#dctanban2": "\u5C06\u519B\u8FD8\u60F3\u518D\u542C\u4E00\u66F2\uFF1F",
  "#dcdiou1": "\u4E00\u65E5\u4E0D\u89C1\u516E\uFF0C\u601D\u4E4B\u5982\u72C2\u3002",
  "#dcdiou2": "\u6709\u4E00\u7F8E\u4EBA\u516E\uFF0C\u89C1\u4E4B\u4E0D\u5FD8\u3002",
  "#yue_diaochan:die": "\u7EA2\u989C\u8584\u547D\uFF0C\u4E00\u66F2\u79BB\u6B4C\u7EC8\u3002",
  "#dcshuangrui1": "\u521A\u67D4\u5E76\u6D4E\uFF0C\u6B66\u5B66\u4E4B\u9053\u53EF\u4E0D\u5206\u7537\u5973\u3002",
  "#dcshuangrui2": "\u4EBA\u8A00\u5973\u5B50\u67D4\u5F31\uFF0C\u6211\u504F\u8981\u4EE5\u6B66\u8BC1\u9053\u3002",
  "#dcfuxie1": "\u7BAD\u5C04\u8F95\u89D2\uFF0C\u590F\u4FAF\u8001\u8D3C\u5FC5\u4E2D\u7591\u5175\u4E4B\u8BA1\u3002",
  "#dcfuxie2": "\u501F\u7236\u4E09\u77E2\u4EE5\u8BF1\u654C\uFF0C\u4F6F\u88C5\u9EC4\u6C49\u5347\u5728\u6B64\u3002",
  "#dcshouxing1": "\u53E4\u65F6\u540E\u7FBF\u5C04\u65E5\uFF0C\u4ECA\u6211\u4EE5\u661F\u4E3A\u72E9\u3002",
  "#dcshouxing2": "\u67D4\u8351\u633D\u96D5\u5F13\uFF0C\u7BAD\u51FA\u5927\u661F\u843D\u3002",
  "#dcshaxue1": "\u77ED\u5175\u594B\u8FDB\uFF0C\u6740\u4EBA\u4E8E\u65E0\u5F62\u3002",
  "#dcshaxue2": "\u971C\u5203\u6620\u96EA\uFF0C\u4E09\u6B65\u4E4B\u5185\uFF0C\u5FC5\u53D6\u6C5D\u6027\u547D\uFF01",
  "#dc_huangwudie:die": "\u8C01\u8BF4\uFF0C\u6218\u6B7B\u6C99\u573A\u4E13\u5C5E\u7537\u513F\uFF1F",
  "#dcyunzheng1": "\u4F73\u4EBA\u5F04\u9752\u4E1D\uFF0C\u67D4\u8351\u594F\u9E23\u7B5D\u3002",
  "#dcyunzheng2": "\u7389\u67F1\u51B7\u5BD2\u96EA\uFF0C\u6E05\u5546\u6028\u7FBD\u58F0\u3002",
  "#dchuoxin1": "\u95FB\u541B\u7CBE\u901A\u97F3\u5F8B\uFF0C\u4E0E\u6211\u5408\u594F\u4E00\u66F2\u5982\u4F55\uFF1F",
  "#dchuoxin2": "\u77E5\u541B\u6709\u5FC3\u610F\uFF0C\u6B64\u7B5D\u5BC4\u6211\u60C5\u3002",
  "#yue_zoushi:die": "\u96C1\u5F52\u8861\u9633\uFF0C\u826F\u4EBA\u5F53\u8FD8\u2026\u2026",
  "#dcduanti1": "\u6D41\u6C34\u4E0D\u8150\uFF0C\u6237\u67A2\u4E0D\u8839\u3002",
  "#dcduanti2": "\u4E94\u79BD\u953B\u4F53\uFF0C\u767E\u75C5\u4E0D\u4FB5\u3002",
  "#dcshicao1": "\u638C\u4E2D\u975E\u836F\uFF0C\u4E43\u6D3B\u4EBA\u4E4B\u6839\u672C\u3002",
  "#dcshicao2": "\u836F\u957F\u4E8E\u8349\u6728\uFF0C\u7136\u8349\u6728\u975E\u7686\u53EF\u5165\u836F\u3002",
  "#wupu:die": "\u533B\u8005\uFF0C\u4E0D\u53EF\u4F7F\u4EBA\u957F\u751F\u2026\u2026",
  "#dcjianzhuan1": "\u4ECA\u4F5C\u64CE\u5929\u4E4B\u67F1\uFF0C\u4F55\u601C\u516B\u65B9\u98CE\u96E8\uFF1F",
  "#dcjianzhuan2": "\u543E\u5BC4\u767E\u91CC\u4E4B\u547D\uFF0C\u5F53\u5C45\u4E07\u4E08\u5371\u697C\u3002",
  "#dcfanshi1": "\u5792\u5DE8\u6728\u4E3A\u5BE8\uFF0C\u53D1\u5C6F\u5175\u81EA\u5B88\u3002",
  "#dcfanshi2": "\u543E\u5C45\u4F0A\u5468\u4E4B\u4F4D\uFF0C\u600E\u53EF\u4EE5\u7F6A\u89C1\u9EDC\uFF1F",
  "#dc_caoshuang:die": "\u6211\u5EA6\u592A\u5085\u4E4B\u610F\uFF0C\u4E0D\u6B32\u4F24\u6211\u5144\u5F1F\u8033\u2026\u2026",
  "#zangba:die": "\u77ED\u5203\u6C89\u6C5F\uFF0C\u8D1F\u4E3B\u91CD\u6258\u2026\u2026",
  "#dcsanshi1": "\u6625\u96E8\u6DA6\u7269\uFF0C\u672A\u89C9\u5176\u6696\uFF0C\u5DF2\u89C1\u5176\u9752\u3002",
  "#dcsanshi2": "\u517B\u58EB\u6548\u5B5F\u5C1D\uFF0C\u7528\u65F6\u53EF\u5F97\u5343\u81C2\u4E4B\u52A9\u529B\u3002",
  "#dczhenrao1": "\u6B64\u75C5\u9700\u9759\u517B\uFF0C\u600E\u582A\u5175\u6208\u94C1\u9A6C\u4E4B\u6270\u3002",
  "#dczhenrao2": "\u5B64\u503C\u6709\u75BE\uFF0C\u7ADF\u4E3A\u6587\u5BB6\u5C0F\u513F\u6240\u6270\u3002",
  "#dcchenlve1": "\u6000\u6CF0\u5C71\u4E4B\u91CD\uFF0C\u5FC5\u7ACB\u4EE5\u5343\u4EDE\u3002",
  "#dcchenlve2": "\u4E07\u4E16\u4E4B\u52CB\u5F85\u53D6\uFF0C\u6B64\u4E43\u4EAE\u5251\u4E4B\u65F6\u3002",
  "#dc_simashi:die": "\u4E1C\u5174\u4E4B\u8D25\uFF0C\u6B64\u6211\u8FC7\u4E5F\uFF0C\u8BF8\u5C06\u4F55\u7F6A\uFF01",
  "#dcjichou1": "\u5907\u6B66\u6574\u6208\uFF0C\u5F85\u5929\u4E0B\u98CE\u8D77\u4E4B\u65F6\u3002",
  "#dcjichou2": "\u5B9A\u6DEE\u8054\u5156\uFF0C\u9080\u7FA4\u58EB\u5171\u8944\u5927\u4E49\u3002",
  "#dcmouli1": "\u541B\u4E0A\u6697\u5F31\uFF0C\u4EE5\u81F4\u53D7\u5236\u4E8E\u5F3A\u81E3\u3002",
  "#dcmouli2": "\u543E\u95FB\u695A\u738B\u5F6A\u6709\u667A\u52C7\uFF0C\u53EF\u8FCE\u4E4B\u4E8E\u8BB8\u90FD\u3002",
  "#dczifu1": "\u4ECA\u52BF\u7A77\uFF0C\u543E\u81EA\u7F1A\u4E8E\u65AF\uFF0C\u8BF7\u592A\u5085\u53D1\u843D\u3002",
  "#dczifu2": "\u51CC\u6709\u7F6A\uFF0C\u516C\u52B3\u5E08\u800C\u6765\uFF0C\u552F\u7CFB\u9996\u5F85\u65A9\u3002",
  "#dc_wangling:die": "\u66F9\u9B4F\u4E4B\u76DB\uFF0C\u518D\u96BE\u590D\u68A6\u2026\u2026",
  "#dcshiju1": "\u501F\u529B\u4E3A\u5DF1\u7528\uFF0C\u53EF\u6500\u9752\u4E91\u76F4\u4E0A\u3002",
  "#dcshiju2": "\u5E94\u52BF\u800C\u52A8\uFF0C\u4E8B\u534A\u800C\u529F\u500D\u3002",
  "#dcyingshi1": "\u4ECA\u541B\u5931\u9053\u5BE1\u52A9\uFF0C\u4F55\u4E0D\u5BA1\u65F6\u4EE5\u964D\uFF1F",
  "#dcyingshi2": "\u541B\u65E2\u63B7\u5200\u4E8E\u5730\uFF0C\u53EF\u4FDD\u5BCC\u8D35\u65E0\u865E\u3002",
  "#dc_jiangji:die": "\u5927\u9189\u89E3\u5FE7\uFF0C\u7136\u5FE7\u65E0\u89E3\uFF0C\u552F\u5FD8\u8033\u2026\u2026",
  "#dcgangu1": "\u5E72\u7236\u4E4B\u86CA\uFF0C\u5168\u8FBD\u88D4\u672A\u7ADF\u4E4B\u4E1A\u3002",
  "#dcgangu2": "\u627F\u5FD7\u5949\u7960\uFF0C\u8FBE\u4E8E\u884C\u4F0D\u4E4B\u4E8B\u3002",
  "#dckuizhen1": "\u4ECA\u4E00\u9A6C\u5F53\u5148\uFF0C\u6548\u9738\u738B\u7834\u91DC\uFF01",
  "#dckuizhen2": "\u81EA\u53E4\u5317\u9A6C\u7686\u50B2\uFF0C\u89C6\u5357\u98CE\u4E3A\u9C7C\u4FCE\u3002",
  "#gongsunxiu:die": "\u5927\u661F\u5760\u5730\uFF0C\u7236\u5B50\u4FF1\u4EA1\u2026\u2026",
  "#dcfuli1": "\u6C11\u4E3A\u8D35\uFF0C\u793E\u7A37\u6B21\u4E4B\uFF0C\u541B\u4E3A\u8F7B\u3002",
  "#dcfuli2": "\u6C11\u4E4B\u6240\u6B32\uFF0C\u5929\u5FC5\u4ECE\u4E4B\u3002",
  "#dcdehua1": "\u541B\u5B50\u6000\u5FB7\uFF0C\u53EF\u9A71\u6000\u571F\u4E4B\u5C0F\u4EBA\u3002",
  "#dcdehua2": "\u4EE5\u5FB7\u4E0E\u4EBA\uFF0C\u798F\u867D\u672A\u81F3\uFF0C\u7978\u5DF2\u8FDC\u79BB\u3002",
  "#dc_liuli:die": "\u8986\u821F\u4E4B\u6C34\uFF0C\u7686\u767E\u59D3\u4E4B\u6CEA\u2026\u2026",
  "#dcqiqin_yue_daqiao1": "\u5C71\u6708\u6816\u7476\u7434\uFF0C\u4E00\u66F2\u6E14\u6B4C\u548C\u665A\u97F3\u3002",
  "#dcqiqin_yue_daqiao2": "\u6307\u5C16\u6709\u7434\u97F3\uFF0C\u4F55\u4E0D\u4E8E\u541B\u6307\u4E0A\u542C\uFF1F",
  "#dczixi1": "\u65E5\u66AE\u98DE\u4F2F\u52B3\uFF0C\u5026\u68B3\u5934\uFF0C\u5750\u770B\u9E25\u9E6D\u4E89\u821F\u3002",
  "#dczixi2": "\u59CA\u6298\u7FE0\u67F3\u5BC4\u6C5F\u5317\uFF0C\u5FF5\u541B\u5FC3\u60A0\u60A0\u3002",
  "#yue_daqiao:die": "\u66F2\u7EC8\u4EBA\u6563\uFF0C\u518D\u4F1A\u5948\u4F55\u6865\u7554\u2026\u2026",
  "#dcqiqin1": "\u6E14\u6B4C\u5531\u665A\u843D\u5C71\u6708\uFF0C\u7D20\u7434\u8584\u66AE\u58F0\u3002",
  "#dcqiqin2": "\u6307\u4E0A\u7434\u97F3\u6D45\uFF0C\u6B32\u542C\u8FD8\u9700\u629A\u7476\u7434\u3002",
  "#dcweiwan1": "\u7E41\u82B1\u521D\u6210\uFF0C\u6240\u5E78\u672A\u665A\u4E8E\u6851\u6986\u3002",
  "#dcweiwan2": "\u7FA4\u80E5\u6CDB\u821F\uFF0C\u5171\u8F7D\u4F73\u671F\u82E5\u7476\u68A6\u3002",
  "#yue_xiaoqiao:die": "\u72EC\u5BC4\u4EBA\u95F4\u767D\u9996\uFF0C\u66F2\u8BEF\u5468\u90CE\u96BE\u987E\u2026\u2026",
  "#dcyijia1": "\u66F9\u4FAF\u5FE0\u5FC3\u53EF\u9274\uFF0C\u53EF\u6682\u5C45\u5176\u6A90\u4E0B\u3002",
  "#dcyijia2": "\u4ECA\u4E1C\u90FD\u7CDC\u8D25\uFF0C\u965B\u4E0B\u5F53\u79FB\u9A7E\u8BB8\u660C\u3002",
  "#dcdingji1": "\u4E1E\u76F8\u5B9C\u8FDB\u7235\u56FD\u516C\uFF0C\u4EE5\u5F70\u6B8A\u52CB\u3002",
  "#dcdingji2": "\u4ECA\u516C\u4E0E\u8BF8\u5C06\u5E76\u4FAF\uFF0C\u5C82\u5929\u4E0B\u6240\u671B\u54C9\uFF01",
  "#dc_dongzhao:die": "\u51E1\u6709\u5929\u4E0B\u8005\uFF0C\u65E0\u865A\u4F2A\u4E0D\u771F\u4E4B\u4EBA\u2026\u2026",
  "#dcliangxiu1": "\u541B\u5B50\u6027\u8C26\uFF0C\u4E0D\u593A\u4EBA\u4E4B\u7231\u3002",
  "#dcliangxiu2": "\u84AF\u95E8\u591A\u96BD\u79C0\uFF0C\u543E\u5C45\u5176\u672B\u3002",
  "#dcxunjie1": "\u541B\u5B50\u6709\u8282\uFF0C\u53EF\u6740\u800C\u4E0D\u53EF\u8FB1\u3002",
  "#dcxunjie2": "\u543E\u53D7\u56FD\u547D\uFF0C\u57CE\u7834\u5219\u8EAB\u6B7B\u3002",
  "#kuaiqi:die": "\u6CC9\u4E0B\u4E07\u4E8B\u4F11\uFF0C\u4EBA\u95F4\u96EA\u6EE1\u5934\u2026\u2026",
  "#dccaisi1": "\u6276\u8012\u801C\uFF0C\u690D\u6851\u964C\uFF0C\u4E60\u8BD7\u4E66\uFF0C\u4EE5\u4F20\u5BB6\u3002",
  "#dccaisi2": "\u60DF\u695A\u6709\u624D\uFF0C\u4E8E\u5E9E\u95E8\u4E3A\u76DB\u3002",
  "#dczhuoli1": "\u826F\u6893\u5343\u4E07\uFF0C\u5F53\u64E2\u624D\u800C\u7528\u3002",
  "#dczhuoli2": "\u4EFB\u4EBA\u552F\u624D\uFF0C\u4E0D\u59A8\u5BD2\u95E8\u5165\u4E0A\u54C1\u3002",
  "#pangshanmin:die": "\u4E5D\u54C1\u4E2D\u6B63\u540E\uFF0C\u5E99\u5802\u65E0\u5BD2\u95E8\u3002",
  "#dcbeini1": "\u81E3\u7B49\u5FE0\u5FC3\u803F\u803F\uFF0C\u965B\u4E0B\u4F55\u6545\u8C0B\u53CD\uFF1F",
  "#dcbeini2": "\u516C\u7B49\u517B\u6C5D\uFF0C\u6B63\u62DF\u4ECA\u65E5\uFF0C\u590D\u4F55\u7591\uFF1F",
  "#dcshizong1": "\u6210\u6D4E\u3001\u738B\u7ECF\u5DF2\u6B7B\uFF0C\u72EC\u6211\u5B89\u4EAB\u5BCC\u8D35\u3002",
  "#dcshizong2": "\u543E\u4E43\u53F8\u9A6C\u516C\u5FC3\u8179\uFF0C\u987A\u6211\u8005\u751F\uFF01",
  "#dc_jiachong:die": "\u8BF8\u516C\u52FF\u602A\uFF0C\u5145\u4E43\u5949\u547D\u884C\u4E8B\u2026\u2026",
  "#dczigu1": "\u537F\u6709\u6210\u6750\u826F\u6728\uFF0C\u53EF\u5986\u543E\u5BB6\u6C5F\u5C71\u3002",
  "#dczigu2": "\u543E\u597D\u9526\u8863\u7389\u98DF\uFF0C\u537F\u5BB6\u53EF\u613F\u5272\u7231\u5426\uFF1F",
  "#dczuowei1": "\u4E0D\u987A\u6211\u610F\u8005\uFF0C\u5F53\u586B\u5728\u91CE\u4E4B\u58D1\u3002",
  "#dczuowei2": "\u543E\u4EE4\u4E0D\u4ECE\u8005\uFF0C\u5F53\u818F\u971C\u950B\u4E4B\u9537\u3002",
  "#dc_sunchen:die": "\u81E3\u5BB6\u706B\u8D77\uFF0C\u8BF7\u79BB\u5E2D\u6551\u4E4B\u2026\u2026",
  "#dclvecheng1": "\u6211\u7B49\u4E00\u65E0\u6240\u6709\uFF0C\u666E\u5929\u53C8\u6709\u4F55\u60E7\uFF1F",
  "#dclvecheng2": "\u6211\u89C6\u767E\u57CE\u4E3A\u9975\uFF0C\u7686\u53EF\u98DF\u4E4B\u679C\u8179\u3002",
  "#dczhongji1": "\u7FB8\u6C49\u66B4\u653F\u4E0D\u606F\uFF0C\u9EC4\u5DFE\u6C38\u4E16\u4E0D\u7EDD\u3002",
  "#dczhongji2": "\u5B9B\u6D1B\u818F\u5982\u79CB\u5B9E\uFF0C\u600E\u53EF\u4E0D\u751F\u879F\u866B\uFF1F",
  "#dc_zhangmancheng:die": "\u9021\u5DE1\u4E0D\u524D\uFF0C\u5750\u4EE5\u5F85\u6BD9\u2026\u2026",
  "#dclingkong1": "\u5434\u5BAB\u7EFF\u8377\u60CA\u6D9F\u6F2A\uFF0C\u98DE\u71D5\u5544\u65B0\u6CE5\u3002",
  "#dclingkong2": "\u7B9C\u7BCC\u594F\u665A\u6B4C\uFF0C\u6E14\u6A35\u6709\u5F52\u671F\u3002",
  "#dcxianshu1": "\u5C45\u5BA0\u800C\u4E0D\u9A84\uFF0C\u79C9\u8D24\u6DD1\u4E8E\u5185\u5EAD\u3002",
  "#dcxianshu2": "\u5FC3\u6000\u73B2\u73D1\u610F\uFF0C\u5B9C\u5BB6\u56FD\u4E8E\u6625\u79CB\u3002",
  "#yue_zhoufei:die": "\u7EA2\u989C\u8584\u547D\uFF0C\u671B\u541B\u73CD\u91CD\u2026\u2026",
  "#dcyouzhan1": "\u672C\u5C06\u519B\u5728\u6B64\uFF01\u8D3C\u4EF2\u8FBE\u4F55\u5728\uFF1F",
  "#dcyouzhan2": "\u4EE5\u8EAB\u4E3A\u9975\uFF0C\u8BF1\u8001\u8D3C\u51FA\u8425\u3002",
  "#dc_wuban:die": "\u73ED\u2026\u2026\u6709\u8D1F\u4E1E\u76F8\u91CD\u671B\u2026\u2026",
  "#dcshuangjia1": "\u585E\u5916\u9752\u9E1F\u533F\uFF0C\u4E0D\u95FB\u6298\u67F3\u58F0\u3002",
  "#dcshuangjia2": "\u5411\u665A\u5439\u971C\u7B33\uFF0C\u96EA\u843D\u767D\u53D1\u751F\u3002",
  "#dcbeifen1": "\u6B64\u5FC3\u5982\u7F6E\u51B0\u58F6\uFF0C\u65E0\u7269\u53EF\u6696\u3002",
  "#dcbeifen2": "\u5E74\u5C11\u7231\u767B\u697C\uFF0C\u6B32\u8BF4\u8BED\u8FD8\u4F11\u3002",
  "#yue_caiwenji:die": "\u5929\u4F55\u8584\u6211\uFF0C\u5929\u4F55\u8584\u6211\u2026\u2026",
  "#dcminze1": "\u767E\u59D3\u5343\u8F7D\u7686\u82E6\uFF0C\u52FF\u4EE5\u82DB\u653F\u5F85\u4E4B\u3002",
  "#dcminze2": "\u9ECE\u5EB6\u5F85\u54FA\uFF0C\u4EBA\u4E3B\u5F53\u65BD\u6069\u5FB7\u6CFD\u3002",
  "#dcjini1": "\u5907\u52B2\u5F29\u5F3A\u5203\uFF0C\u5F85\u6076\u5BA2\u4E0A\u95E8\u3002",
  "#dcjini2": "\u9006\u8D3C\u72AF\u5883\uFF0C\u8BF8\u541B\u5F53\u5171\u51FB\u4E4B\u3002",
  "#liuchongluojun:die": "\u8881\u672F\u8D3C\u5B50\uFF0C\u6298\u6211\u5927\u6C49\u57FA\u4E1A\u2026\u2026",
  "#dcporui1": "\u627F\u7236\u52C7\u70C8\uFF0C\u95EE\u6B64\u95F4\u8C01\u582A\u654C\u624B\u3002",
  "#dcporui2": "\u654C\u950B\u867D\u9510\uFF0C\u543E\u4EA6\u51FB\u4E4B\u5982\u7834\u5375\u3002",
  "#dcgonghu1": "\u5927\u90FD\u7763\u4E2D\u4F0F\uFF0C\u543E\u7B49\u5F53\u820D\u547D\u6551\u4E4B\u3002",
  "#dcgonghu2": "\u888D\u6CFD\u4E34\u96BE\uFF0C\u4F46\u6709\u5171\u6B7B\u800C\u65E0\u5750\u89C6\u3002",
  "#yuechen:die": "\u5929\u4E0B\u72B9\u9B4F\uFF0C\u516C\u4F11\u4F55\u6545\u5982\u6B64\uFF1F",
  "#dcxiangshu1": "\u8981\u8D22\u8FD8\u662F\u8981\u547D\uFF0C\u9009\u4E00\u4E2A\u5427\uFF01",
  "#dcxiangshu2": "\u6709\u4EC0\u4E48\u597D\u4E1C\u897F\uFF0C\u90FD\u7ED9\u6211\u4EA4\u51FA\u6765\uFF01",
  "#zhangkai:die": "\u62A5\u5E94\u7ADF\u6765\u5F97\u8FD9\u4E48\u5FEB\u2026\u2026",
  "#dcchiying1": "\u4ECA\u8BF1\u8001\u8D3C\u6765\u6B64\uFF0C\u5FC5\u6298\u5176\u7236\u5B50\u4E8E\u4E0A\u65B9\u8C37\u3002",
  "#dcchiying2": "\u5217\u67F3\u57CE\u65E2\u5931\uFF0C\u5F53\u4E0B\u552F\u6B7B\u5B88\u9633\u5E73\u5173\u3002",
  "#gaoxiang:die": "\u8001\u8D3C\u4E0D\u6B7B\uFF0C\u5B9E\u5929\u610F\u4E5F\u2026\u2026",
  "#dcshengdu1": "\u59D0\u59D0\u6709\u7684\uFF0C\u59B9\u59B9\u4E5F\u8981\u6709\u3002",
  "#dcshengdu2": "\u4F60\u6211\u540C\u4E3A\u4F73\u4E3D\uFF0C\u51ED\u751A\u6C5D\u5F97\u72EC\u5BA0\uFF1F",
  "#dcjieling1": "\u6765\u4EBA\uFF0C\u9001\u51AF\u6C0F\u4E0A\u8DEF\uFF01",
  "#dcjieling2": "\u6211\u6709\u4E00\u6C42\uFF0C\u8BF7\u59D0\u59D0\u8D74\u4E4B\u3002",
  "#dongwan:die": "\u965B\u4E0B\u9976\u547D\uFF0C\u59BE\u5E76\u65E0\u6B79\u610F\u2026\u2026",
  "#dcjizhong1": "\u805A\u516B\u65B9\u4E4B\u4F17\uFF0C\u662D\u9EC4\u5929\u4E4B\u660E\u3002",
  "#dcjizhong2": "\u8054\u82E6\u5384\u9ECE\u5EB6\uFF0C\u4F20\u5927\u9053\u592A\u5E73\u3002",
  "#dcrihui1": "\u7532\u5B50\u53CC\u81F3\uFF0C\u9EC4\u5DFE\u518D\u8D77\u3002",
  "#dcrihui2": "\u65E5\u4E2D\u5FC5\u5F57\uFF0C\u64CD\u5200\u5FC5\u5272\u3002",
  "#dcguangshi1": "\u820D\u8EAB\u9972\u706B\uFF0C\u5149\u8000\u4EBA\u95F4\u3002",
  "#dcguangshi2": "\u613F\u4E3A\u5949\u5149\u4E4B\u85AA\u67F4\uFF0C\u7167\u592A\u5E73\u4E8E\u4EBA\u95F4\u3002",
  "#zhangchu:die": "\u82E6\u96BE\u4E0D\u5C3D\uFF0C\u9EC4\u5929\u4E0D\u6B7B\u2026\u2026",
  "#dcmoyu1": "\u4EBA\u4E4B\u6240\u6709\uFF0C\u6211\u4E4B\u6240\u6B32\u3002",
  "#dcmoyu2": "\u80F8\u6709\u6B32\u58D1\u5343\u4E08\uFF0C\u81EA\u5F53\u9965\u4E0D\u62E9\u98DF\u3002",
  "#peiyuanshao:die": "\u597D\u751F\u5389\u5BB3\u7684\u767D\u888D\u5C0F\u5C06\u2026\u2026",
  "#dcyinlu1": "\u5357\u7586\u82E6\u7634\uFF0C\u975E\u571F\u4EBA\u4E0D\u5F97\u8FC7\u3002",
  "#dcyinlu2": "\u95FB\u4E1E\u76F8\u5357\u5F81\uFF0C\u67D0\u7279\u6765\u5F15\u4E4B\u3002",
  "#dcyouqi1": "\u5BD2\u70DF\u9501\u65E7\u5C71\uFF0C\u5750\u770B\u4E91\u8D77\u51FA\u3002",
  "#dcyouqi2": "\u67D0\u9690\u5C45\u5C71\u91CE\uFF0C\u4E0D\u6155\u5BCC\u8D35\u529F\u540D\u3002",
  "#mengjie:die": "\u86EE\u4EBA\u65E0\u77E5\uFF0C\u8BF7\u4E1E\u76F8\u6559\u4E4B\u2026\u2026",
  "#dcgue1": "\u54C0\u5175\u5FC5\u80DC\uFF0C\u51B5\u543E\u4F17\u5FD7\u6210\u57CE\u3002",
  "#dcgue2": "\u627C\u5B88\u5B64\u57CE\uFF0C\u8BD5\u95EE\u4E07\u592B\u8C01\u5F00\uFF1F",
  "#dcsigong1": "\u5584\u5B88\u8005\u4EA6\u5584\u653B\uFF0C\u4E0D\u53EF\u6B7B\u5B88\u3002",
  "#dcsigong2": "\u748B\u519B\u75B2\u655D\uFF0C\u53EF\u4F3A\u673A\u800C\u653B\u3002",
  "#dc_huojun:die": "\u8499\u541B\u77E5\u6069\uFF0C\u5948\u4F55\u65E9\u85A8\u2026\u2026",
  "#dchuiling1": "\u5929\u5730\u6709\u7075\uFF0C\u6C47\u4E8E\u6211\u7738\u95F4\u3002",
  "#dchuiling2": "\u64B7\u56DB\u65F6\u949F\u7075\uFF0C\u62C8\u82B3\u5170\u6BD3\u79C0\u3002",
  "#dcchongxu1": "\u6155\u5723\u9053\u51B2\u865A\uFF0C\u6709\u6C42\u8005\u7686\u5E94\u3002",
  "#dcchongxu2": "\u517B\u5FD7\u65E0\u4E3A\uFF0C\u9057\u51B2\u865A\u4E8E\u7269\u5916\u3002",
  "#dc_sunhanhua:die": "\u957F\u751F\u4E0D\u957F\u4E50\uFF0C\u6094\u89C5\u4ED9\u9014\u2026\u2026",
  "#dcqinshen1": "\u6000\u85CF\u62D9\u4E4B\u5FC3\uFF0C\u8D5A\u4E0D\u540D\u4E4B\u5229\u3002",
  "#dcqinshen2": "\u52E4\u53EF\u8865\u62D9\uFF0C\u614E\u53EF\u907F\u7978\u3002",
  "#dcweidang1": "\u81E3\u7B49\u5FE0\u803F\u4E4B\u8A00\uFF0C\u7EDD\u65E0\u85CF\u79C1\u4E4B\u610F\u3002",
  "#dcweidang2": "\u5047\u8C20\u8A00\u4E4B\u672F\uFF0C\u884C\u5229\u5DF1\u4E4B\u5B9E\u3002",
  "#dc_sunziliufang:die": "\u81E3\u4E00\u5FC3\u4E3A\u56FD\u671D\uFF0C\u51A4\u6789\u5440\u3002",
  "#dcneifa1": "\u540C\u5BA4\u64CD\u6208\uFF0C\u80DC\u8005\u738B\u3001\u8D25\u8005\u5BC7\u3002",
  "#dcneifa2": "\u5144\u5F1F\u65E0\u80FD\uFF0C\u543E\u5F53\u7EE7\u8881\u6C0F\u5927\u7EDF\u3002",
  "#yuantanyuanxiyuanshang:die": "\u540C\u5BA4\u5185\u4F10\uFF0C\u8D3B\u7B11\u5927\u65B9\u2026\u2026",
  "#dcaishou1": "\u67D0\u5BB6\u672A\u95FB\u6709\u4E00\u5408\u800C\u7834\u5173\u4E4B\u5C06\u3002",
  "#dcaishou2": "\u51ED\u5173\u800C\u5B88\uFF0C\u654C\u5F3A\u53C8\u5948\u4F55\uFF1F",
  "#dcsaowei1": "\u4ECA\u4ECE\u738B\u5E08\u730E\u864E\uFF0C\u5FC5\u64D2\u5415\u5E03\u3002",
  "#dcsaowei2": "\u4E03\u519B\u56F4\u730E\uFF0C\u8653\u864E\u63D2\u7FC5\u96BE\u9003\u3002",
  "#qiaorui:die": "\u4ECA\u5175\u8D25\u57CE\u7834\uFF0C\u552F\u6B7B\u800C\u5DF2\u2026\u2026",
  "#dckanji1": "\u89C8\u6587\u5E93\u5168\u4E66\uFF0C\u7B51\u6587\u5FC3\u6587\u80C6\u3002",
  "#dckanji2": "\u4E16\u95F4\u5B66\u95EE\uFF0C\u7686\u8F7D\u97E6\u7F16\u4E4B\u4E0A\u3002",
  "#dcqianzheng1": "\u6094\u5F80\u6614\u4E4B\u79CD\u79CD\uFF0C\u6068\u5F7C\u65F6\u4E4B\u5207\u5207\u3002",
  "#dcqianzheng2": "\u7F6A\u81E3\u6000\u548E\u96BE\u8F9E\uFF0C\u6709\u6127\u56FD\u6069\u3002",
  "#xianglang:die": "\u8BC6\u6587\u91CD\u4E49\u800C\u5F87\u79C1\uFF0C\u6068\u4E5F\u2026\u2026",
  "#dchaochong1": "\u6717\u879F\u86C9\u4E4B\u5B50\uFF0C\u5E78\u9686\u66F9\u6C0F\u539A\u6069\u3002",
  "#dchaochong2": "\u5E78\u5F97\u4E49\u7236\u6240\u91CD\uFF0C\u5FC5\u6548\u6B7B\u5949\u66F9\u3002",
  "#dcjinjin1": "\u879F\u86C9\u7EC8\u975E\u9E92\u9E9F\uFF0C\u4E0D\u53EF\u6C14\u76DB\u81EA\u77DC\u3002",
  "#dcjinjin2": "\u6211\u59D3\u975E\u66F9\uFF0C\u53EF\u656C\u4EBA\uFF0C\u4E0D\u53EF\u6B3A\u4EBA\u3002",
  "#qinlang:die": "\u4E8C\u59D3\u4E4B\u4EBA\uFF0C\u6B7B\u65E0\u5176\u6240\u2026\u2026",
  "#dcxuewei1": "\u6177\u6168\u8D74\u56FD\u96BE\uFF0C\u9752\u5C71\u4FA0\u9AA8\u9999\u3002",
  "#dcxuewei2": "\u820D\u8EAB\u536B\u4E3B\u4E4B\u5FD7\uFF0C\u6B7B\u72B9\u672A\u6094\uFF01",
  "#dcyuguan1": "\u57CE\u540E\u5373\u4E3A\u6C49\u571F\uFF0C\u543E\u7B49\u65E0\u8DEF\u53EF\u9000\uFF01",
  "#dcyuguan2": "\u820D\u8EAB\u536B\u5173\uFF0C\u8EAB\u867D\u6B7B\u800C\u5FD7\u72B9\u5728\u3002",
  "#furongfuqian:die": "\u6B64\u95F4\uFF0C\u4F55\u6709\u6C49\u5C06\u519B\u964D\u8005\uFF01",
  "#dcqiangzhi1": "\u543E\u6C11\u5728\u540E\uFF0C\u5C82\u60E7\u5C14\u7B49\u9B4D\u9B49\u3002",
  "#dcqiangzhi2": "\u51F6\u5175\u6765\u88AD\uFF0C\u5F53\u957F\u6208\u76F8\u8FCE\u3002",
  "#dcpitian1": "\u6B64\u95F4\u8F9F\u5730\u6570\u65EC\uFF0C\u5FC5\u6210\u826F\u7530\u5343\u4EA9\u3002",
  "#dcpitian2": "\u6C11\u4EE5\u7269\u529B\u4E3A\u5929\uFF0C\u7269\u529B\u552F\u7530\u53EF\u5F97\u3002",
  "#zhenghun:die": "\u6B64\u4E16\u4E3A\u5B98\uFF0C\u672A\u8FB1\u9752\u5929\u4E4B\u540D\u2026\u2026",
  "#dcqingren1": "\u6B64\u8EAB\u5FE0\u4E49\uFF0C\u53EF\u9274\u5929\u6DAF\u660E\u6708\u3002",
  "#dcqingren2": "\u9752\u91ED\u5E76\u9F99\u80C6\uFF0C\u8BD5\u5203\u4E09\u5343\u91CC\u3002",
  "#dcqinqing1": "\u965B\u4E0B\u4ECA\u65E5\u4E0D\u7406\u671D\u653F\uFF0C\u9000\u4E0B\u5427\uFF01",
  "#dcqinqing2": "\u6B64\u4E8B\u54B1\u5BB6\u81EA\u4F1A\u4F20\u8FBE\u965B\u4E0B\u3002",
  "#huisheng_dc_huanghao1": "\u4E0D\u5C31\u662F\u60F3\u8981\u597D\u5904\u561B\uFF1F",
  "#huisheng_dc_huanghao2": "\u8FD9\u4E9B\u90FD\u62FF\u53BB\u3002",
  "#dccunwei1": "\u965B\u4E0B\u4E13\u5BA0\uFF0C\u8BF8\u4FAF\u754F\u60E7\u3002",
  "#dccunwei2": "\u541B\u4FA7\u4E4B\u4EBA\uFF0C\u4F17\u6240\u754F\u60E7\u3002",
  "#dc_huanghao:die": "\u96BE\u9053\u90FD\u662F\u6211\u4E00\u4E2A\u4EBA\u7684\u9519\u5417\uFF01",
  "#dcjuying1": "\u5792\u77F3\u4E3A\u5BE8\uFF0C\u7EB5\u4E07\u519B\u4EA6\u53EF\u963B\u3002",
  "#dcjuying2": "\u5982\u864E\u8E1E\u6C5D\u5357\uFF0C\u653B\u5B88\u81EA\u6709\u6211\u3002",
  "#liupi:die": "\u7384\u5FB7\u516C\u9AD8\u4E49\uFF0C\u8F9F\u5B81\u6B7B\u4E0D\u6094\uFF01",
  "#dcsilve1": "\u52AB\u5C14\u4E4B\u5BCC\uFF0C\u6D4E\u6211\u4E4B\u8D2B\uFF01",
  "#dcsilve2": "\u5F87\u79C1\u800C\u52A8\uFF0C\u52AB\u8D22\u63A0\u8D27\u3002",
  "#dcshuaijie1": "\u5F31\u8089\u5F3A\u98DF\uFF0C\u5B9E\u4E43\u5929\u5730\u81F3\u7406\u3002",
  "#dcshuaijie2": "\u6043\u5F3A\u51CC\u5F31\uFF0C\u65B9\u4E3A\u6211\u8F88\u672C\u8272\uFF01",
  "#leibo:die": "\u6B64\u4EBA\u4E0D\u53EF\u529B\u654C\uFF0C\u901F\u9000\uFF01",
  "#dczhenze1": "\u540D\u9707\u5343\u91CC\uFF0C\u6CFD\u88AB\u6D77\u4E1C\u3002",
  "#dczhenze2": "\u65BD\u5A01\u9664\u66B4\uFF0C\u4E0A\u4E0B\u54B8\u670D\u3002",
  "#dcanliao1": "\u5730\u9614\u5929\u9AD8\uFF0C\u5927\u6709\u53EF\u4E3A\u3002",
  "#dcanliao2": "\u6C34\u8349\u4E30\u6C9B\uFF0C\u5F53\u5C55\u5B8F\u56FE\u3002",
  "#gongsundu:die": "\u4E3A\u4F55\u90FD\u4E0D\u613F\u51FA\u4ED5\uFF01",
  "#dcyiyong1": "\u5173\u6C0F\u9F20\u8F88\uFF0C\u5E9E\u4EE4\u660E\u4E4B\u5B50\u6765\u90AA\uFF01",
  "#dcyiyong2": "\u51ED\u4E00\u8154\u52C7\u529B\uFF0C\u7236\u4EC7\u5B9A\u53EF\u62A5\u8FD8\uFF01",
  "#dcsuchou1": "\u5173\u5BB6\u4EBA\u6211\u6740\u5B9A\u4E86\uFF0C\u8C01\u4E5F\u4FDD\u4E0D\u4F4F\uFF01",
  "#dcsuchou2": "\u8EAB\u9677\u4EC7\u6D77\uFF0C\u8C01\u77E5\u9053\u6211\u662F\u600E\u4E48\u8FC7\u7684\uFF01",
  "#panghui:die": "\u5927\u4EC7\u867D\u62A5\uFF0C\u5948\u4F55\u5FC3\u6709\u4F59\u521B\u2026\u2026",
  "#dccuijin1": "\u519B\u4EE4\u5982\u5C71\uFF0C\u8BF8\u541B\u7109\u6562\u4E0D\u524D\uFF1F",
  "#dccuijin2": "\u524D\u653B\u8005\u8D4F\u4E4B\uFF0C\u540E\u9761\u65A9\u4E4B\uFF01",
  "#dc_yuejiu:die": "\u6B64\u5F79\u65E2\u8D25\uFF0C\u8BF7\u901F\u65A9\u6211\u2026\u2026",
  "#dcxieshou1": "\u6B64\u57CE\u6240\u80FD\u5B88\u8005\uFF0C\u5728\u4F60\u6211\u4E4B\u534F\u529B\u3002",
  "#dcxieshou2": "\u636E\u5730\u5229\u800C\u62E5\u4EBA\u548C\uFF0C\u5176\u5929\u65F6\u5728\u6211\u3002",
  "#dcqingyan1": "\u6E05\u98CE\u76C8\u5927\u8896\uFF0C\u4E25\u97F5\u4E45\u957F\u5B58\u3002",
  "#dcqingyan2": "\u81F3\u6E05\u4E4B\u4EBA\u65E0\u5F92\uFF0C\u552F\u4F59\u96C1\u9635\u60CA\u5BD2\u3002",
  "#chenjiao:die": "\u77EB\u65E2\u6B7B\uFF0C\u5219\u9B4F\u518D\u65E0\u76F4\u81E3\u54C9\u2026\u2026",
  "#dcchongwang1": "\u4E61\u4EBA\u6240\u5D07\u8005\uFF0C\u70C8\u4E4B\u4E49\u884C\u4E5F\u3002",
  "#dcchongwang2": "\u8BF8\u5BB6\u4E89\u8BBC\u66F2\u76F4\uFF0C\u53EF\u8D28\u4E8E\u6211\u3002",
  "#dchuagui1": "\u70C8\u4E0D\u624D\uFF0C\u96BE\u4E3A\u541B\u4E4B\u6731\u7D2B\u3002",
  "#dchuagui2": "\u4E00\u8EAB\u98CE\u96E8\uFF0C\u96BE\u5750\u9AD8\u5802\u3002",
  "#wanglie:die": "\u70C8\u5C1A\u4E0D\u80FD\u81EA\u65AD\uFF0C\u4F55\u65AD\u4EBA\u4E4E\uFF1F",
  "#dcyingtu1": "\u4E0D\u8FC7\u7565\u65BD\u5C0F\u8BA1\uFF0C\u804A\u620F\u83BD\u592B\u8033\u3002",
  "#dcyingtu2": "\u6816\u864E\u72FC\u4E4B\u4FA7\uFF0C\u5B89\u80FD\u4E0D\u56FE\u5B58\u8EAB\uFF1F",
  "#dccongshi1": "\u9601\u4E0B\u5949\u5929\u5B50\u4EE5\u4EE4\u8BF8\u4FAF\uFF0C\u73EA\u81EA\u5F53\u76F8\u4ECE\u3002",
  "#dccongshi2": "\u5C06\u519B\u7387\u516D\u5E08\u4EE5\u4F10\u4E0D\u81E3\uFF0C\u73EA\u4F55\u6562\u76F8\u6297\uFF1F",
  "#chengui:die": "\u7EC8\u65E5\u620F\u864E\uFF0C\u7ADF\u4E3A\u864E\u6240\u566C\u2026\u2026",
  "#dcquanjian1": "\u965B\u4E0B\u5B9C\u540E\u9547\uFF0C\u81E3\u8BF7\u4E3A\u5148\u950B\uFF01",
  "#dcquanjian2": "\u5434\u4EBA\u608D\u6218\uFF0C\u965B\u4E0B\u4E07\u4E0D\u53EF\u6D89\u9669\uFF01",
  "#dctujue1": "\u5F52\u8700\u65E0\u8DEF\uFF0C\u5B64\u81E3\u6CEA\u5C3D\u6C5F\u5317\u3002",
  "#dctujue2": "\u53D7\u543E\u4E3B\u6B8A\u9047\uFF0C\u5B89\u80FD\u964D\u5434\uFF01",
  "#dc_huangquan:die": "\u8D25\u519B\u4E4B\u5C06\uFF0C\u4F55\u8A00\u5FE0\u4E4E\uFF1F",
  "#dcyingyu1": "\u59BE\u8EAB\u84B2\u67F3\uFF0C\u5E78\u8499\u5C06\u519B\u4E0D\u5F03\u3002",
  "#dcyingyu2": "\u59BE\u4E4B\u6240\u6709\uFF0C\u613F\u5C3D\u4E88\u541B\u3002",
  "#dcyongbi1": "\u6D77\u8A93\u5C71\u76DF\uFF0C\u6B64\u751F\u4E0D\u6E1D\u3002",
  "#dcyongbi2": "\u4E07\u5343\u5BA0\u7231\uFF0C\u5E78\u541B\u601C\u4E4B\u3002",
  "#yinfuren:die": "\u5948\u4F55\u9047\u541B\u4F55\u5176\u665A\u4E4E\uFF1F",
  "#dcshuhe1": "\u9F50\u5FC3\u5171\u4E3E\uFF0C\u4E07\u4E8B\u4FF1\u6210\u3002",
  "#dcshuhe2": "\u624B\u8DB3\u534F\u529B\uFF0C\u5929\u4E0B\u53EF\u5F80\u3002",
  "#dcliehou1": "\u8BBA\u529F\u884C\u8D4F\uFF0C\u52A0\u5B98\u8FDB\u4FAF\u3002",
  "#dcliehou2": "\u589E\u73ED\u5217\u4FAF\uFF0C\u8D4F\u8D50\u65E0\u91CF\uFF01",
  "#dc_lvkuanglvxiang:die": "\u4E0D\u907F\u5176\u6B7B\uFF0C\u4EE5\u6210\u5176\u5FE0\u2026\u2026",
  "#suoliang1": "\u5949\u4E0A\u4E07\u77F3\u7CAE\u8349\uFF0C\u543E\u4FBF\u9000\u5175\uFF01",
  "#suoliang2": "\u542C\u95FB\u5317\u6D77\u5BCC\u5EB6\uFF0C\u7279\u6765\u501F\u7CAE\u3002",
  "#qinbao1": "\u8D64\u7B93\u62A4\u8EAB\uFF0C\u795E\u9B3C\u83AB\u5F53\u3002",
  "#qinbao2": "\u5934\u88F9\u9EC4\u5DFE\uFF0C\u4EE3\u5929\u5F81\u4F10\u3002",
  "#guanhai:die": "\u8FD9\u7EA2\u8138\u6C49\u5B50\uFF0C\u4E3A\u4F55\u5982\u6B64\u773C\u719F\u2026\u2026",
  "#midu1": "\u7693\u9996\u7A77\u7ECF\uFF0C\u5176\u5FC3\u4E0D\u79FB\u3002",
  "#midu2": "\u7AF9\u7B80\u518C\u4E66\uFF0C\u767E\u8BFB\u4E0D\u538C\u3002",
  "#xianwang1": "\u6D69\u6C14\u957F\u5B58\uFF0C\u4EE5\u6B63\u538B\u90AA\u3002",
  "#xianwang2": "\u540D\u5F70\u5343\u91CC\uFF0C\u76D7\u65E0\u6562\u4FB5\u3002",
  "#huzhao:die": "\u7EB5\u6709\u6E05\u540D\uFF0C\u65E0\u76CA\u4E8E\u4E16\u4E5F\u2026\u2026",
  "#dczhubi1": "\u94F8\u5E01\u5E73\u5E02\uFF0C\u767E\u8D27\u53EF\u5C45\u3002",
  "#dczhubi2": "\u505A\u94B1\u76F4\u767E\uFF0C\u5E9C\u5E93\u7686\u5B9E\u3002",
  "#dcliuzhuan1": "\u8EAB\u4F3C\u6D6E\u840D\uFF0C\u968F\u6CE2\u9010\u6D41\u3002",
  "#dcliuzhuan2": "\u8F97\u8F6C\u56DB\u65B9\uFF0C\u5BA6\u6E38\u516B\u5DDE\u3002",
  "#dc_liuba:die": "\u7AF9\u8574\u4E8E\u6797\uFF0C\u98CE\u5FC5\u6467\u4E4B\u2026\u2026",
  "#suizheng1": "\u5C61\u5C61\u968F\u5F81\uFF0C\u6218\u7686\u544A\u6377\u3002",
  "#suizheng2": "\u5C06\u52C7\u5175\u5F3A\uFF0C\u5927\u4E3E\u51FA\u5F81\uFF01",
  "#zhangxun:die": "\u6B64\u5F79\uFF0C\u6B7B\u4F24\u751A\u91CD\u2026\u2026",
  "#zyqiao1": "\u543E\u516D\u5341\u4F55\u4E3A\u4E0D\u53D7\u5175\u90AA\uFF1F",
  "#zyqiao2": "\u829D\u6027\u9A84\u50B2\uFF0C\u543E\u72EC\u4E0D\u4E3A\u5C48\u3002",
  "#chengshang1": "\u5609\u5176\u6297\u76F4\uFF0C\u751A\u7231\u5F85\u4E4B\u3002",
  "#chengshang2": "\u4E3A\u56FD\u97A0\u8EAC\uFF0C\u5FC5\u53D7\u5C01\u8D4F\u3002",
  "#zongyu:die": "\u543E\u5E74\u903E\u4E03\u5341\uFF0C\u552F\u5C11\u4E00\u6B7B\u8033\u2026\u2026",
  "#dcdeshao1": "\u540D\u5FB7\u8FDC\u64AD\uFF0C\u671D\u91CE\u4FF1\u77BB\u3002",
  "#dcdeshao2": "\u589E\u4FEE\u5FB7\u4FE1\uFF0C\u4EE5\u8BDA\u670D\u4EBA\u3002",
  "#dcmingfa1": "\u714C\u714C\u5927\u52BF\uFF0C\u65E0\u987B\u8BC8\u53D6\u3002",
  "#dcmingfa2": "\u5F00\u793A\u516C\u9053\uFF0C\u4E0D\u4E3A\u63A9\u88AD\u3002",
  "#dc_yanghu:die": "\u81E3\u6B7B\u4E4B\u540E\uFF0C\u675C\u5143\u51EF\u53EF\u7EE7\u4E4B\u2026\u2026",
  "#lianzhou1": "\u64CD\u7EC3\u6C34\u519B\uFF0C\u4EE5\u5E94\u4E1C\u5434\u3002",
  "#lianzhou2": "\u8FDE\u9501\u73AF\u821F\uFF0C\u65B9\u80FD\u5171\u6D4E\u3002",
  "#jinglan1": "\u6F6E\u751F\u6F6E\u843D\uFF0C\u98CE\u6D6A\u4E0D\u606F\u3002",
  "#jinglan2": "\u72C2\u98CE\u821F\u8D77\uFF0C\u5DE8\u6D6A\u6ED4\u5929\u3002",
  "#caimaozhangyun:die": "\u4E1E\u76F8\uFF0C\u51A4\u6789\uFF0C\u51A4\u6789\u554A\uFF01",
  "#xingchong1": "\u4F73\u4EBA\u6709\u8363\u5E78\uFF0C\u597D\u5973\u5929\u81EA\u601C\u3002",
  "#xingchong2": "\u4E16\u95F4\u4E07\u822C\u5BA0\u7231\uFF0C\u72EC\u805A\u6211\u4E8E\u4E00\u8EAB\u3002",
  "#liunian1": "\u4F73\u671F\u82E5\u68A6\uFF0C\u4F3C\u6C34\u6D41\u5E74\u3002",
  "#liunian2": "\u901D\u8005\u5982\u6D41\u6C34\uFF0C\u663C\u591C\u4E0D\u5C06\u606F\u3002",
  "#tenggongzhu:die": "\u5DF2\u8FC7\u6C5F\u5317\uFF0C\u518D\u65E0\u6C5F\u5357\u2026\u2026",
  "#dcjiezhen1": "\u516B\u9635\u65E0\u7834\uFF0C\u552F\u89E3\u6B7B\u800C\u5411\u751F\u3002",
  "#dcjiezhen2": "\u6B64\u9635\uFF0C\u53EF\u7531\u666F\u95E8\u5165\u3001\u751F\u95E8\u51FA\u3002",
  "#dczecai1": "\u8BF8\u845B\u826F\u624D\uFF0C\u53EF\u4E3A\u6211\u4F73\u5A7F\u3002",
  "#dczecai2": "\u68A7\u6850\u4EAD\u4EAD\uFF0C\u5FC5\u5F15\u51E4\u800C\u6816\u3002",
  "#dcyinshi1": "\u5357\u9633\u9690\u4E16\uFF0C\u8015\u8BFB\u4F20\u5BB6\u3002",
  "#dcyinshi2": "\u624B\u6276\u8012\u801C\uFF0C\u4E0D\u95FB\u98CE\u96F7\u3002",
  "#dc_huangchengyan:die": "\u5367\u9F99\u51FA\u5C71\u5929\u4F26\u901D\uFF0C\u6094\u6559\u543E\u5A7F\u79BB\u5357\u9633\u2026\u2026",
  "#xizhen1": "\u4ECA\u6211\u4E3A\u5200\u4FCE\uFF0C\u5C14\u7B49\u7686\u4E3A\u9C7C\u8089\u3002",
  "#xizhen2": "\u5148\u53D1\u53EF\u5236\u4EBA\uFF0C\u540E\u53D1\u5236\u4E8E\u4EBA\u3002",
  "#dc_gaolan:die": "\u90ED\u516C\u5219\u5BB3\u6211\uFF01",
  "#dunshi1": "\u5931\u8DEF\u9752\u5C71\u9690\uFF0C\u85CF\u540D\u767D\u6C34\u6E38\u3002",
  "#dunshi2": "\u9690\u5C45\u9752\u677E\u7554\uFF0C\u9041\u8D70\u5B64\u7AF9\u4E18\u3002",
  "#guanning:die": "\u9AD8\u8282\u59CB\u7EC8\uFF0C\u65E0\u61BE\u77E3\u2026\u2026",
  "#xunli1": "\u75C5\u60C5\u6251\u6714\uFF0C\u5BB9\u67D0\u601D\u91CF\u3002",
  "#xunli2": "\u6B64\u75BE\u96BE\u8FA8\uFF0C\u5BB9\u67D0\u7EC6\u5BDF\u3002",
  "#zhishi1": "\u56BC\u6307\u4E3A\u8A93\uFF0C\u8A93\u6740\u56FD\u8D3C\uFF01",
  "#zhishi2": "\u5FC3\u6000\u6C49\u6069\uFF0C\u65AD\u6307\u76F8\u968F\u3002",
  "#lieyi1": "\u541B\u6709\u75BE\u5728\u8EAB\uFF0C\u4E0D\u6CBB\u5C06\u6050\u6DF1\u3002",
  "#lieyi2": "\u6C5D\u8EAB\u60A3\u91CD\u75BE\uFF0C\u5F53\u4EE5\u864E\u72FC\u4E4B\u836F\u53BB\u4E4B\u3002",
  "#dc_jiben:die": "\u4ECA\u4E8B\u4E0D\u6210\uFF0C\u60DF\u6B7B\u800C\u5DF2\uFF01",
  "#bingjie1": "\u79C9\u8282\u4F20\u65CC\uFF0C\u5FC3\u5B58\u4E39\u8877\u3002",
  "#bingjie2": "\u79C9\u8282\u521A\u52B2\uFF0C\u5978\u4F5E\u52A1\u5C3D\u3002",
  "#zhengding1": "\u884C\u4E49\u4FEE\u6B63\uFF0C\u6539\u6545\u7528\u65B0\u3002",
  "#zhengding2": "\u4E49\u7EA6\u8C2C\u8BEF\uFF0C\u6709\u6240\u6B63\u8BA2\u3002",
  "#mamidi:die": "\u5931\u8282\u5C48\u8FB1\u5FE7\u605A\uFF01",
  "#jianliang1": "\u5C82\u66F0\u5C11\u8863\u98DF\uFF0C\u4E0E\u541B\u5171\u888D\u6CFD\uFF01",
  "#jianliang2": "\u4E49\u58EB\u540C\u5FC3\u529B\uFF0C\u7CAE\u79E3\u5E94\u671F\u6765\uFF01",
  "#weimeng1": "\u6B64\u793C\u732E\u4E8E\u53CB\u90A6\uFF0C\u5171\u8D74\u5174\u6C49\u5927\u4E1A\uFF01",
  "#weimeng2": "\u5434\u6709\u4E09\u6C5F\u4E4B\u5B88\uFF0C\u4F55\u6545\u59D4\u8EAB\u4F8D\u9B4F\uFF1F",
  "#re_dengzhi:die": "\u4F2F\u7EA6\u554A\uFF0C\u6211\u5E2E\u4E0D\u4E86\u4F60\u4E86\u2026\u2026",
  "#yusui1": "\u5B81\u4E3A\u7389\u788E\uFF0C\u4E0D\u4E3A\u74E6\u5168\uFF01",
  "#yusui2": "\u751F\u4E49\u76F8\u5DE6\uFF0C\u820D\u751F\u53D6\u4E49\u3002",
  "#boyan1": "\u9ED1\u767D\u98A0\u5012\uFF0C\u6C5D\u8A00\u8C2C\u77E3\uFF01",
  "#boyan2": "\u9B4F\u738B\u9AD8\u8BBA\uFF0C\u5B9E\u4E3A\u65E0\u77E5\u4E4B\u8A00\u3002",
  "#fengxi:die": "\u4E61\u97F3\u672A\u6539\u53CC\u9B13\u82CD\uFF0C\u8EAB\u9677\u5317\u56FD\u6709\u4E49\u6C42\u2026\u2026",
  "#rekuangcai1": "\u8033\u6240\u77A5\u95FB\uFF0C\u4E0D\u5FD8\u4E8E\u5FC3\u3002",
  "#rekuangcai2": "\u543E\u7109\u80FD\u4ECE\u5C60\u6CBD\u513F\u8036\uFF1F",
  "#reshejian1": "\u4F24\u4EBA\u7684\uFF0C\u53EF\u4E0D\u6B62\u5200\u5251\uFF01",
  "#reshejian2": "\u6B7B\u516C\uFF01\u4E91\u7B49\u9053\uFF1F",
  "#re_miheng:die": "\u6076\u53E3\u2026\u2026\u7EC8\u81F3\u6740\u8EAB\u2026\u2026",
  "#refuyuan1": "\u4ECA\u541B\u56F0\u987F\uFF0C\u6276\u63F4\u76F8\u52A9\u3002",
  "#refuyuan2": "\u6064\u541B\u4E4B\u60A3\uFF0C\u4EE5\u76F8\u6276\u63F4\u3002",
  "#reyingshui1": "\u9053\u4E4B\u4EE5\u5FB7\uFF0C\u9F50\u4E4B\u4EE5\u793C\u3002",
  "#reyingshui2": "\u65BD\u6069\u884C\u60E0\uFF0C\u8D61\u4E4B\u4EE5\u4E49\u3002",
  "#rewangzu1": "\u540D\u95E8\u671B\u65CF\uFF0C\u663E\u8D35\u8363\u8FBE\u3002",
  "#rewangzu2": "\u80FD\u4EBA\u8F88\u51FA\uFF0C\u4ED5\u5BA6\u663E\u8FBE\u3002",
  "#re_chendeng:die": "\u543E\u75BE\u65E0\u4EBA\u53EF\u6CBB\u2026\u2026",
  "#zhenge1": "\u5E38\u5907\u4E0D\u61C8\uFF0C\u4E25\u9635\u4EE5\u5F85\u3002",
  "#zhenge2": "\u6795\u6208\u5F85\u65E6\uFF0C\u65E5\u591C\u8B66\u60D5\u3002",
  "#xinghan1": "\u6C49\u4E4B\u5174\u65FA\uFF0C\u4E0D\u6562\u677E\u61C8\u3002",
  "#xinghan2": "\u5174\u6C49\u9664\u8D3C\uFF0C\u543E\u4E4B\u6240\u613F\u3002",
  "#wanniangongzhu:die": "\u5174\u6C49\u7684\u4F7F\u547D\uFF0C\u8FD8\u6CA1\u6709\u5B8C\u6210\u2026\u2026",
  "#refenglve1": "\u5F53\u4ECA\u6562\u79F0\u8D24\u8005\uFF0C\u552F\u8881\u6C0F\u672C\u521D\u4E00\u4EBA\uFF01",
  "#refenglve2": "\u5180\u5DDE\u5B9D\u5730\uFF0C\u672C\u5F53\u8D24\u8005\u5C45\u4E4B\u3002",
  "#anyong1": "\u6BBF\u4E0A\u592A\u5B88\u4E14\u76F8\u770B\uFF0C\u6BBF\u4E0B\u51E0\u4EBA\u8FD8\u62E5\u97E9\uFF1F",
  "#anyong2": "\u5180\u5DDE\u6697\u6F6E\u6C79\u6D8C\uFF0C\u7FA4\u4ED5\u5C45\u5371\u601D\u53D8\u3002",
  "#re_xunchen:die": "\u4E3A\u81E3\u5F53\u4E0D\u8D30\uFF0C\u8D30\u81E3\u4E0D\u5F53\u4E3A\u2026\u2026",
  "#guowu1": "\u65B9\u5929\u6620\u9EDB\u7709\uFF0C\u8D64\u5154\u7275\u7EA2\u5986\u3002",
  "#guowu2": "\u6B66\u59EC\u9752\u4E1D\u5229\uFF0C\u5DFE\u5E3C\u5973\u513F\u7EA2\u3002",
  "#zhuangrong1": "\u950B\u955D\u9E23\u624B\u4E2D\uFF0C\u9510\u621F\u6620\u79CB\u971C\u3002",
  "#zhuangrong2": "\u7EA2\u5986\u975E\u6211\u613F\uFF0C\u5B66\u6B66\u89C5\u5C01\u4FAF\u3002",
  "#lvlingqi:die": "\u7236\u4EB2\uFF0C\u5973\u513F\u597D\u7D2F\u2026\u2026",
  "#cuijian1": "\u6240\u5F53\u7686\u62AB\u9761\uFF0C\u7834\u575A\u82E5\u65E0\u4EBA\uFF01",
  "#cuijian2": "\u4E00\u67AA\u5B9A\u987D\u654C\uFF0C\u4E00\u9A91\u7834\u575A\u57CE\uFF01",
  "#tongyuan1": "\u4E50\u5C06\u519B\u4F55\u5728\uFF1F\u968F\u6211\u5171\u63F4\u4E0A\u65B9\u8C37\uFF01",
  "#tongyuan2": "\u888D\u6CFD\u6709\u96BE\uFF0C\u5C82\u6709\u5750\u89C6\u4E4B\u7406\uFF1F",
  "#zhanghu:die": "\u864E\u7236\u5A01\u72B9\u5728\uFF0C\u72AC\u5B50\u53F9\u5948\u4F55\u2026\u2026",
  "#zhente1": "\u6297\u58F0\u662D\u8282\uFF0C\u4E49\u5F62\u4E8E\u8272\u3002",
  "#zhente2": "\u5C11\u5C65\u8D1E\u7279\u4E4B\u884C\uFF0C\u4E09\u4ECE\u56DB\u5FB7\u3002",
  "#zhiwei1": "\u4F53\u4FE1\u8D2F\u4E8E\u795E\u660E\uFF0C\u9001\u7EC8\u4EE5\u793C\u3002",
  "#zhiwei2": "\u662D\u5FB7\u4EE5\u884C\uFF0C\u751F\u4E0D\u80FD\u4F8D\u5949\u4E8C\u4E3B\u3002",
  "#luyusheng:die": "\u7236\u4EB2\uFF0C\u90C1\u751F\u751A\u662F\u60F3\u5FF5\u2026\u2026",
  "#wanggui1": "\u5B58\u5FD7\u592A\u865A\uFF0C\u5B89\u5FC3\u7384\u5999\u3002",
  "#wanggui2": "\u793C\u6CD5\u6709\u5EA6\uFF0C\u826F\u5FB7\u624D\u7565\u3002",
  "#xibing1": "\u5343\u91CC\u8FD0\u7CAE\uFF0C\u975E\u7528\u5175\u4E4B\u5229\u3002",
  "#xibing2": "\u5B9C\u5F18\u4E00\u4EE3\u4E4B\u6CBB\uFF0C\u7ECD\u4E09\u738B\u4E4B\u8FF9\u3002",
  "#huaxin:die": "\u5927\u4E3E\u53D1\u5175\uFF0C\u52B3\u6C11\u4F24\u56FD\u2026\u2026",
  "#manyi_mengyou1": "\u6211\u8F88\u86EE\u5937\u4E45\u5C45\u8352\u91CE\uFF0C\u5C82\u4E3A\u517D\u866B\u6240\u4F24\u3002",
  "#manyi_mengyou2": "\u6211\u4E43\u86EE\u738B\u5B5F\u83B7\u4E4B\u5F1F\uFF0C\u8C01\u6562\u4F24\u6211\uFF01",
  "#dcmanzhi1": "\u543E\u6709\u86EE\u52C7\u53EF\u653B\uFF0C\u4EA6\u6709\u86EE\u667A\u53EF\u5FA1\u3002",
  "#dcmanzhi2": "\u8FDC\u4EA4\u8FD1\u653B\u4E4B\u6CD5\uFF0C\u600E\u53EF\u4E0D\u4E3A\u6211\u6240\u7528\u3002",
  "#mengyou:die": "\u5927\u54E5\uFF0C\u8BF8\u845B\u4EAE\u53C8\u6253\u6765\u4E86\u2026\u2026",
  "#zhuning1": "\u6B64\u5251\u534A\u4E08\uFF0C\u5F53\u65A9\u5978\u4F5E\u4EBA\u5934\uFF01",
  "#zhuning2": "\u6B64\u8EAB\u516B\u5C3A\uFF0C\u7518\u4E3A\u67F1\u56FD\u4E4B\u77F3\u3002",
  "#fengxiang1": "\u5317\u98CE\u6467\u8700\u5730\uFF0C\u738B\u7235\u6362\u4E61\u4FAF\u3002",
  "#fengxiang2": "\u6C49\u7687\u53EF\u8D1F\u6211\uFF0C\u6211\u4E0D\u8D1F\u7236\u5144\u3002",
  "#liuyong:die": "\u4ED6\u65E5\u82E5\u662F\u51DB\u98CE\u8D77\uFF0C\u4F60\u81EA\u957F\u54ED\u6211\u81EA\u7B11\u2026\u2026",
  "#xiecui1": "\u4E1C\u9685\u65E2\u5F97\uFF0C\u4EA6\u6536\u6851\u6986\u3002",
  "#xiecui2": "\u6C5F\u4E1C\u591A\u5A07\uFF0C\u9526\u82B1\u76F8\u7C07\u3002",
  "#youxu1": "\u79EF\u5BCC\u4E4B\u5BB6\uFF0C\u5F53\u6064\u4F17\u6025\u3002",
  "#youxu2": "\u5468\u5FE7\u6D4E\u96BE\uFF0C\u8BF7\u541B\u6064\u4E4B\u3002",
  "#dc_sunru:die": "\u4F2F\u8A00\uFF0C\u6297\u513F\u4FBF\u6258\u4ED8\u4E8E\u4F60\u4E86\u2026\u2026",
  "#fuping1": "\u6709\u8349\u751F\u6E05\u6C60\uFF0C\u65E0\u6839\u78A7\u6CE2\u4E0A\u3002",
  "#fuping2": "\u613F\u4E3A\u6D6E\u840D\u8349\uFF0C\u6258\u8EAB\u5BC4\u6E05\u6C60\u3002",
  "#weilie1": "\u597D\u5B66\u5C1A\u8D1E\u70C8\uFF0C\u4E49\u5F62\u5FC5\u6CBE\u5DFE\u3002",
  "#weilie2": "\u8D1E\u70C8\u8FC7\u7537\u5B50\uFF0C\u4F55\u5904\u5F31\u987B\u7709\uFF1F",
  "#xiahoulingnv:die": "\u5FC3\u5B58\u6B7B\u5FD7\uFF0C\u7EDD\u4E0D\u80AF\u4ECE\uFF01",
  "#yuanyu1": "\u6B64\u751F\u6700\u6068\u8005\uFF0C\u5434\u57A3\u5B59\u6C0F\u4EBA\u3002",
  "#yuanyu2": "\u613F\u4E3A\u5BAB\u5916\u67F3\uFF0C\u4E0D\u505A\u5EFA\u7AE0\u537F\u3002",
  "#xiyan1": "\u5915\u9633\u7EDD\u7F8E\uFF0C\u53EA\u53F9\u9EC4\u660F\u3002",
  "#xiyan2": "\u6731\u989C\u5C06\u901D\uFF0C\u77E5\u6211\u4F55\u6C42\u3002",
  "#zhangyao:die": "\u82B1\u5F00\u4EBA\u8D4F\uFF0C\u82B1\u8D25\u8C01\u601C\u2026\u2026",
  "#chenjian1": "\u56FD\u6709\u5176\u5F0A\uFF0C\u4E0A\u4E66\u5F53\u9648\u3002",
  "#chenjian2": "\u98DF\u541B\u4E4B\u7984\uFF0C\u600E\u53EF\u9ED8\u8A00\u3002",
  "#xixiu1": "\u541B\u5B50\u5982\u7389\uFF0C\u5FB7\u5F62\u7693\u767D\u3002",
  "#xixiu2": "\u6728\u79C0\u4E8E\u8EAB\uFF0C\u82AC\u82B3\u81EA\u5982\u3002",
  "#tengyin:die": "\u81E3\u597D\u6D01\uFF0C\u4E0D\u582A\u4E0E\u4E4B\u5408\u6C61\uFF01",
  "#tongli1": "\u80DE\u59B9\u6B8A\u793C\uFF0C\u59BE\u5E78\u540C\u4E4B\u3002",
  "#tongli2": "\u592B\u59BB\u4E4B\u793C\uFF0C\u4E3E\u6848\u9F50\u7709\u3002",
  "#shezang1": "\u4E16\u95F4\u5343\u767E\u7269\uFF0C\u7269\u7269\u7686\u76F8\u601D\u3002",
  "#shezang2": "\u4F0A\u4EBA\u5C06\u901D\uFF0C\u4F55\u7269\u4E3A\u846C\uFF1F",
  "#zhangxuan:die": "\u965B\u4E0B\uFF0C\u81E3\u59BE\u7EDD\u65E0\u5F02\u5FC3\uFF01",
  "#huguan1": "\u5171\u62A4\u8FB9\u5173\uFF0C\u8700\u6C49\u53EF\u5B89\u3002",
  "#huguan2": "\u62A4\u541B\u5468\u5168\uFF0C\u59BE\u8EAB\u65E0\u6094\u3002",
  "#yaopei1": "\u73AF\u4F69\u6625\u98CE\uFF0C\u6B65\u6447\u6843\u7C89\u3002",
  "#yaopei2": "\u8D60\u541B\u6447\u4F69\uFF0C\u4F51\u541B\u5B89\u597D\u3002",
  "#wangtao:die": "\u843D\u82B1\u6709\u610F\uFF0C\u4F55\u4EBA\u6765\u6458\u2026\u2026",
  "#huguan_wangyue1": "\u6B64\u6218\u867D\u9669\uFF0C\u60A6\u4EA6\u53EF\u52A9\u4E4B\u3002",
  "#huguan_wangyue2": "\u846D\u840C\u5173\u5916\uFF0C\u540C\u541B\u643A\u624B\u3002",
  "#mingluan1": "\u9E3E\u7B3A\u5BC4\u60C5\uFF0C\u7B19\u6B4C\u52A8\u5FC3\u3002",
  "#mingluan2": "\u9E3E\u9E23\u8F7B\u6B4C\uFF0C\u58F0\u58F0\u60A6\u8033\u3002",
  "#wangyue:die": "\u8FD9\u6B21\u6BD4\u8BD5\u4E0D\u7B97\uFF0C\u518D\u6765\u2026\u2026",
  "#jinhui1": "\u5927\u5219\u76C8\u5C3A\uFF0C\u5C0F\u5219\u65B9\u5BF8\u3002",
  "#jinhui2": "\u5341\u6307\u7EA4\u7EA4\uFF0C\u4E07\u5206\u673A\u5DE7\u3002",
  "#qingman1": "\u7ECF\u7EAC\u5206\u660E\uFF0C\u7247\u7247\u7F57\u7E20\u3002",
  "#qingman2": "\u7F57\u5E10\u8F7B\u5E54\uFF0C\u53EF\u6D88\u9177\u6691\u70E6\u8E81\u3002",
  "#zhaoyan:die": "\u5F69\u7ED8\u9526\u7EE3\uFF0C\u4E8C\u8005\u4E0D\u53EF\u7F3A\u5176\u4E00\u2026\u2026",
  "#yachai1": "\u624D\u79C0\u77E5\u540D\uFF0C\u65E0\u6240\u987E\u60EE\u3002",
  "#yachai2": "\u8BB2\u8BBA\u7ECF\u4E49\uFF0C\u4E3A\u4E07\u4E16\u6CD5\u3002",
  "#qingtan1": "\u4E8B\u800C\u4E3A\u4E8B\uFF0C\u7531\u65E0\u4EE5\u6210\u3002",
  "#qingtan2": "\u8F6C\u84EC\u53BB\u5176\u6839\uFF0C\u6D41\u98D8\u4ECE\u98CE\u79FB\u3002",
  "#heyan:die": "\u6043\u65E0\u4EE5\u751F\u2026\u2026",
  "#dcmiyun1": "\u4E0D\u8981\u5927\u5F20\u65D7\u9F13\uFF0C\u8981\u795E\u4E0D\u77E5\u9B3C\u4E0D\u89C9\u3002",
  "#dcmiyun2": "\u5C0F\u963F\u6597\uFF0C\u8DDF\u672C\u5C06\u519B\u8D70\u4E00\u8D9F\u5427\u3002",
  "#dcdanying1": "\u65E9\u5C31\u60F3\u4F1A\u4F1A\u4F60\u5E38\u5C71\u8D75\u5B50\u9F99\u4E86\u3002",
  "#dcdanying2": "\u8D75\u5B50\u9F99\u662F\u5427\uFF1F\u515C\u936A\u7ED9\u4F60\u6253\u6389\u3002",
  "#zhoushan:die": "\u592B\u4EBA\u6551\u6211\uFF01\u592B\u4EBA\u6551\u6211\uFF01",
  "#dcxunji1": "\u5F85\u62FF\u4E0B\u4F60\uFF0C\u518D\u627E\u4E1E\u76F8\u8C22\u7F6A\u3002",
  "#dcxunji2": "\u59D3\u5173\u7684\uFF0C\u6211\u73B0\u5728\u5C31\u6765\u6293\u4F60\uFF01",
  "#dcjiaofeng1": "\u6B64\u51FB\u900F\u9AA8\uFF0C\u4EA6\u89E3\u9AA8\u8089\u4E4B\u75DB\u3002",
  "#dcjiaofeng2": "\u5173\u7FBD\uFF1F\u54FC\uFF0C\u4E0D\u8FC7\u5982\u6B64\uFF01",
  "#dc_caiyang:die": "\u4F55\u5904\u6765\u7684\u9F13\u58F0\uFF1F",
  "#liedan1": "\u58F0\u82E5\u6D2A\u949F\uFF0C\u9707\u80C6\u53D1\u8069\uFF01",
  "#liedan2": "\u9634\u96F7\u6EDA\u6EDA\uFF0C\u809D\u80C6\u4FF1\u98A4\uFF01",
  "#zhuangdan1": "\u5047\u4E1E\u76F8\u864E\u5A01\uFF0C\u58EE\u8C6A\u5C06\u9F99\u80C6\u3002",
  "#zhuangdan2": "\u6211\u5BB6\u4E1E\u76F8\u5728\u6B64\uFF0C\u54EA\u4E2A\u6709\u80C6\u6562\u52A8\u6211\uFF1F",
  "#xiahoujie:die": "\u4F60\u543C\u90A3\u4E48\u5927\u58F0\u5E72\u561B\u2026\u2026",
  "#cxliushi1": "\u5C31\u4F60\u53EB\u590F\u4FAF\u60C7\uFF1F",
  "#cxliushi2": "\u5140\u90A3\u8D3C\u5C06\uFF0C\u4E14\u5403\u6211\u4E00\u7BAD\uFF01",
  "#zhanwan1": "\u90DD\u840C\uFF0C\u5C14\u6562\u9020\u53CD\u4E0D\u6210\uFF1F",
  "#zhanwan2": "\u5065\u513F\u62A4\u4E3B\uFF0C\u5978\u9006\u65AD\u8155\uFF01",
  "#caoxing:die": "\u590F\u4FAF\u5C06\u519B\uFF0C\u6709\u8BDD\u597D\u8BF4\u2026\u2026",
  "#recangchu1": "\u5E7F\u79EF\u7CAE\u8349\uFF0C\u6709\u5907\u65E0\u60A3\u3002",
  "#recangchu2": "\u543E\u5949\u547D\u4E8E\u6B64\u3001\u5EFA\u4ED3\u50A8\u7CAE\u3002",
  "#reliangying1": "\u9152\u6C14\u4E0A\u6D8C\uFF0C\u7CBE\u795E\u500D\u957F\u3002",
  "#reliangying2": "\u4EF2\u7B80\u5728\u6B64\uFF0C\u8C01\u6562\u6765\u72AF\uFF1F",
  "#reshishou1": "\u8179\u75DB\u9AA4\u53D1\uFF0C\u75DB\u4E0D\u53EF\u5F53\u3002",
  "#reshishou2": "\u706B\u5149\u51B2\u5929\uFF0C\u6094\u4E0D\u5F53\u521D\u3002",
  "#re_chunyuqiong:die": "\u8FD9\u9152\uFF0C\u996E\u4E0D\u5F97\u554A\u2026\u2026",
  "#xuxie1": "\u8BF4\u51FA\u543E\u540D\uFF0C\u5413\u6C5D\u4E00\u8DF3\uFF01",
  "#xuxie2": "\u6211\u4E43\u662F\u96F6\u9675\u4E0A\u5C06\u519B\uFF01",
  "#xingdaorong:die": "\u5B54\u660E\u4E4B\u8BA1\uFF0C\u6211\u96BE\u731C\u900F\u554A\u2026\u2026",
  "#xinkuangfu1": "\u5927\u65A7\u5230\u5904\uFF0C\u7247\u7532\u4E0D\u7559\uFF01",
  "#xinkuangfu2": "\u4F60\u53EF\u63A5\u5F97\u4F4F\u6211\u4E00\u65A7\uFF1F",
  "#re_panfeng:die": "\u6765\u8005\u2026\u2026\u53EF\u662F\u9B54\u5C06\uFF1F",
  "#shengxi1": "\u56FD\u4E4B\u751F\u8BA1\uFF0C\u5728\u6C11\u751F\u606F\u3002",
  "#shengxi2": "\u5B89\u6C11\u6B62\u6218\uFF0C\u5174\u6C49\u5BA4\uFF01",
  "#shoucheng1": "\u5F85\u543E\u7B49\u52A9\u5C06\u519B\u4E00\u81C2\u4E4B\u529B\uFF01",
  "#shoucheng2": "\u56FD\u5E93\u76C8\u4F59\uFF0C\u53EF\u52A9\u519B\u5A01\uFF01",
  "#jiangfei:die": "\u58A8\u5B88\u6210\u89C4\uFF0C\u7EC8\u4E3A\u5176\u5BB3\u554A\u2026\u2026",
  "#dctunchu1": "\u79CB\u6536\u51AC\u85CF\uFF0C\u6B64\u56DB\u65F6\u4E4B\u7406\uFF0C\u4E98\u53E4\u4E0D\u53D8\u3002",
  "#dctunchu2": "\u5C6F\u7CAE\u4E4B\u5BB6\uFF0C\u5FC5\u65E0\u9965\u9991\u4E4B\u865E\u3002",
  "#dcshuliang1": "\u5317\u4F10\u93D6\u6218\u6B63\u9163\uFF0C\u6B64\u6B63\u9700\u7CAE\u4E4B\u65F6\u3002",
  "#dcshuliang2": "\u7CAE\u8349\u5148\u4E8E\u5175\u9A6C\u800C\u52A8\uFF0C\u6B64\u519B\u5FC3\u4E4B\u672C\u3002",
  "#dc_lifeng:die": "\u9ECD\u7A57\u91CD\u4E30\uFF0C\u4E0D\u89C1\u4E1E\u76F8\u8FD8\u2026\u2026",
  "#dcfudou1": "\u65E2\u4F5C\u56F0\u79BD\uFF0C\u4F55\u59A8\u94E4\u9669\u4EE5\u8986\u8F66\uFF1F",
  "#dcfudou2": "\u636E\u5C06\u8986\u4E4B\u5DE2\uFF0C\u5FC5\u4F5C\u72B9\u6597\u4E4B\u56F0\u517D\u3002",
  "#dctaji1": "\u4ED9\u9014\u672C\u5BC2\u5BE5\uFF0C\u7ED3\u53D1\u53F9\u957F\u751F\u3002",
  "#dctaji2": "\u4ED9\u8005\u4E0D\u8A00\uFF0C\u624B\u6267\u6625\u98CE\u3002",
  "#dcqinghuang1": "\u4E0A\u58EB\u65E0\u4E89\uFF0C\u7109\u751F\u5984\u5FC3\u3002",
  "#dcqinghuang2": "\u5FC3\u6709\u8349\u6728\uFF0C\u4F55\u754F\u8352\u829C\uFF1F",
  "#huomo_huzhao1": "\u884C\u6587\u6325\u6BEB\uFF0C\u5F97\u5FC3\u5E94\u624B\u3002",
  "#huomo_huzhao2": "\u6CFC\u58A8\u8D70\u7B14\uFF0C\u6325\u6D12\u81EA\u5982\u3002",
  "#llqshenwei1": "\u6211\u4E43\u6E29\u4FAF\u5415\u5949\u5148\u4E4B\u5973\uFF01",
  "#llqshenwei2": "\u7EE7\u7236\u795E\u5A01\uFF0C\u65E0\u575A\u4E0D\u6467\uFF01",
  "#wushuang_lvlingqi1": "\u731B\u5C06\u7B56\u826F\u9AA5\uFF0C\u957F\u621F\u7834\u654C\u8425\u3002",
  "#wushuang_lvlingqi2": "\u6740\u6C14\u817E\u5251\u621F\uFF0C\u4E25\u98CE\u5377\u620E\u88C5\u3002",
  "#dcjigu1": "\u6211\u63A5\u7740\u594F\u4E50\uFF0C\u8BF8\u516C\u63A5\u7740\u821E\u3002",
  "#dcjigu2": "\u8FD9\u4E0D\u662F\u9F13\uFF0C\u800C\u662F\u66F9\u516C\u7684\u8138\u9762\uFF01",
  "#dcsirui1": "\u6691\u6C14\u53EF\u501F\u9152\u6C14\u6D88\uFF0C\u6B64\u95F4\u8273\u9633\u6700\u4F50\u9152\u3002",
  "#dcsirui2": "\u8BF8\u541B\u996E\u6CE5\u800C\u9189\uFF0C\u4E3E\u4E16\u552F\u6211\u72EC\u9192\uFF01",
  "#yue_miheng:die": "\u6620\u65E5\u8377\u82B1\u4ECA\u72B9\u5728\uFF0C\u4E0D\u89C1\u5F53\u5E74\u91C7\u8377\u4EBA\u2026\u2026"
};
const characterSort = {
  sp_baigei: ["re_panfeng", "xingdaorong", "caoxing", "re_chunyuqiong", "xiahoujie", "dc_caiyang", "zhoushan", "dc_xiahouen"],
  sp_caizijiaren: ["dc_xiahouxuan", "dc_kongrong", "re_dongbai", "re_sunluyu", "heyan", "zhaoyan", "wangtao", "wangyue", "zhangxuan", "tengyin", "zhangyao", "xiahoulingnv", "dc_sunru", "pangshanmin", "kuaiqi"],
  sp_zhilan: ["jimiaojimu", "dc_huangwudie", "dc_liuli", "liuyong", "wanniangongzhu", "zhanghu", "lvlingqi", "tenggongzhu", "panghui", "dc_zhaotongzhaoguang", "yuantanyuanxiyuanshang", "yuechen", "panghong"],
  sp_guixin: ["mamiao", "zangba", "re_kanze", "re_chendeng", "caimaozhangyun", "dc_lvkuanglvxiang", "dc_gaolan", "yinfuren", "chengui", "chenjiao", "dc_sp_jiaxu", "qinlang", "dc_dongzhao", "houcheng"],
  sp_daihan: ["mamidi", "dc_jiling", "zhangxun", "dc_yuejiu", "leibo", "qiaorui", "dongwan", "yuanyin"],
  sp_jianghu: ["dc_zhangshiping", "guanning", "huzhao", "dc_huangchengyan", "mengjie", "wanglie"],
  sp_zongheng: ["huaxin", "luyusheng", "re_xunchen", "re_miheng", "fengxi", "re_dengzhi", "dc_yanghu", "zongyu"],
  sp_taiping: ["guanhai", "liupi", "peiyuanshao", "zhangchu", "zhangkai", "dc_zhangmancheng"],
  sp_yanhan: ["dc_zhugejun", "dc_xiangchong", "dc_lifeng", "dc_liuba", "dc_huangquan", "furongfuqian", "xianglang", "dc_huojun", "gaoxiang", "dc_wuban", "jiangfei", "dc_zhangy\xEC", "dc_feiyi"],
  sp_jishi: ["dc_jiben", "zhenghun", "dc_sunhanhua", "liuchongluojun", "wupu"],
  sp_raoting: ["dc_weifeng", "dc_huanghao", "dc_sunziliufang", "dc_sunchen", "dc_jiachong"],
  sp_yijun: ["gongsundu", "mengyou", "dc_sp_menghuo", "gongsunxiu", "dc_sp_zhurong", "dc_mateng", "dc_muludawang"],
  sp_zhengyin: ["yue_caozhi", "yue_zhouyu", "yue_diaochan", "yue_caiwenji", "yue_zhoufei", "yue_caiyong", "yue_xiaoqiao", "yue_daqiao", "yue_miheng", "yue_zoushi", "yue_zhugeguo"],
  huicui_waitforsort: []
};
const characterSortTranslate = {
  sp_baigei: "\u65E0\u53CC\u4E0A\u5C06",
  sp_caizijiaren: "\u624D\u5B50\u4F73\u4EBA",
  sp_zhilan: "\u829D\u5170\u7389\u6811",
  sp_zongheng: "\u7EB5\u6A2A\u636D\u9616",
  sp_guixin: "\u5929\u4E0B\u5F52\u5FC3",
  sp_jianghu: "\u6C5F\u6E56\u4E4B\u8FDC",
  sp_daihan: "\u4EE3\u6C49\u6D82\u9AD8",
  sp_taiping: "\u592A\u5E73\u7532\u5B50",
  sp_yanhan: "\u5321\u9F0E\u708E\u6C49",
  sp_jishi: "\u60AC\u58F6\u6D4E\u4E16",
  sp_raoting: "\u7ED5\u5EAD\u4E4B\u9E26",
  sp_yijun: "\u5F02\u519B\u7A81\u8D77",
  sp_zhengyin: "\u6B63\u97F3\u96C5\u4E50",
  huicui_waitforsort: "\u7B49\u5F85\u5206\u5305"
};
game.import("character", function() {
  return {
    name: "huicui",
    connect: true,
    character: { ...characters },
    characterSort: {
      huicui: characterSort
    },
    characterFilter: { ...characterFilters },
    characterTitle: { ...characterTitles },
    dynamicTranslate: { ...dynamicTranslates },
    characterIntro: { ...characterIntro },
    card: { ...cards },
    skill: { ...skills },
    translate: { ...translates, ...voices, ...characterSortTranslate },
    pinyins: { ...pinyins }
  };
});
