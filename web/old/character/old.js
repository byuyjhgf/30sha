import { get, game, ui, _status, lib } from "noname";
const characters = {
  old_pot_dengai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["old_pottuntian", "old_potjixi", "old_potzaoxian"]
  },
  yj_y_xunxu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["kanlv", "yjshenwei"],
    img: "image/character/yj_x_xunxu.jpg",
    dieAudios: ["yj_x_xunxu"]
  },
  cy_lingju: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["jiechou", "ciju", "chouyuan"],
    names: "\u5415|null"
  },
  two_yj_hanbing: {
    sex: "female",
    group: "qun",
    hp: 4,
    skills: ["chegu", "jianrou"],
    names: "null|null",
    img: "image/character/yj_hanbing.jpg",
    dieAudios: ["yj_hanbing"]
  },
  two_yj_tengjia: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["renjia", "yj_yanyu"],
    names: "null|null",
    img: "image/character/yj_tengjia.jpg",
    dieAudios: ["yj_tengjia"]
  },
  two_yj_puyuan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["pyhuanling", "pyshenduan"],
    img: "image/character/yj_puyuan.jpg",
    dieAudios: ["yj_puyuan"]
  },
  x_dc_zhangqiying: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["x_dc_falu", "x_dc_zhenyi", "x_dc_dianhua"],
    dieAudios: ["zhangqiying"]
  },
  x_yao_yuanshu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["yao_yaoyi", "yao_chenwei"],
    dieAudios: ["yao_yuanshu"],
    img: "image/character/yao_yuanshu.jpg"
  },
  fx_baosanniang: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["mbfangxu", "mbzhuguan", "mblisuo"]
  },
  sy_baosanniang: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["meiyong", "rexushen", "rezhennan"],
    dieAudios: ["baosanniang"]
  },
  ol_baosanniang: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: ["olwuniang", "olxushen"],
    dieAudios: ["baosanniang"]
  },
  junk_sunquan: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["dili", "yuheng"],
    groupInGuozhan: "wu",
    dieAudios: ["shen_sunquan"]
  },
  new_simayi: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["jilin", "yingyou", "yingtian"],
    groupInGuozhan: "wei",
    names: "\u53F8\u9A6C|\u61FF"
  },
  hr_wufu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["dchuairen", "dcchizei"],
    dieAudios: ["wufu"],
    img: "image/character/wufu.jpg"
  },
  xj_peixiu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["xjzhitu", "dcxiujue"],
    names: "\u88F4|\u79C0",
    dieAudios: ["fj_peixiu"],
    img: "image/character/fj_peixiu.jpg"
  },
  cx_majun: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["chuanxie", "yjqiaosi"],
    names: "\u9A6C|\u94A7",
    dieAudios: ["yj_majun"],
    img: "image/character/yj_majun.jpg"
  },
  qq_majun: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["yuliao", "qiqiao", "yanxie"],
    names: "\u9A6C|\u94A7",
    dieAudios: ["yj_majun"],
    img: "image/character/yj_majun.jpg"
  },
  one_dc_sp_machao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["onedcspzhuiji", "onedcspshichou"]
  },
  two_dc_sp_machao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["zhuiji", "dc_olshichou"]
  },
  old_wuyi: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["benxi"],
    clans: ["\u9648\u7559\u5434\u6C0F"]
  },
  old_shixie: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["biluan", "lixia"],
    dieAudios: ["shixie"]
  },
  panfeng: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["kuangfu"]
  },
  old_guanyinping: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["xueji_old", "oldhuxiao", "oldwuji"],
    dieAudios: ["guanyinping"]
  },
  old_caocao: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["junkguixin", "feiying"],
    dieAudios: ["shen_caocao"]
  },
  old_chendao: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["drlt_wanglie"],
    dieAudios: ["chendao"]
  },
  old_liyan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["duliang", "fulin"],
    dieAudios: ["liyan"]
  },
  old_guanzhang: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["old_fuhun"],
    names: "\u5173|\u5174-\u5F20|\u82DE"
  },
  new_caoren: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["moon_jushou", "jiewei"],
    dieAudios: ["caoren"]
  },
  huangzhong: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["liegong"]
  },
  old_dingfeng: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["fenxun", "duanbing"],
    dieAudios: ["dingfeng"]
  },
  old_huanghao: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["oldqinqing", "oldhuisheng"],
    dieAudios: ["huanghao"]
  },
  oldre_liubiao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["zishou", "zongshi"],
    dieAudios: ["liubiao"]
  },
  old_liubiao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["oldzishou", "zongshi"],
    dieAudios: ["liubiao"]
  },
  old_gaoshun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["xianzhen", "jinjiu"],
    dieAudios: ["gaoshun"]
  },
  old_caorui: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["huituo", "oldmingjian", "xingshuai"],
    isZhugong: true,
    dieAudios: ["caorui"]
  },
  old_handang: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["oldgongji", "oldjiefan"],
    dieAudios: ["handang"]
  },
  old_yangzhi: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["wanyi", "maihuo"],
    clans: ["\u5F18\u519C\u6768\u6C0F"],
    dieAudios: ["yangzhi"]
  },
  old_yangyan: {
    sex: "female",
    group: "jin",
    hp: 3,
    skills: ["xuanbei", "xianwan"],
    clans: ["\u5F18\u519C\u6768\u6C0F"],
    dieAudios: ["yangyan"]
  },
  madai: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["mashu", "oldqianxi"]
  },
  xuhuang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["gzduanliang"]
  },
  junk_simayi: {
    sex: "male",
    group: "jin",
    hp: 3,
    skills: ["buchen", "smyyingshi", "xiongzhi", "quanbian"],
    hasHiddenSkill: true,
    names: "\u53F8\u9A6C|\u61FF",
    dieAudios: ["jin_simayi"]
  },
  fazheng: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["enyuan", "xuanhuo"]
  },
  ol_yuanshu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["wangzun", "tongji"],
    dieAudios: ["re_yuanshu"]
  },
  pangde: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mashu", "mengjin"]
  },
  ol_huaxiong: {
    sex: "male",
    group: "qun",
    hp: 6,
    skills: ["new_reyaowu"],
    dieAudios: ["old_huaxiong"]
  },
  old_wangyun: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["wylianji", "moucheng"],
    clans: ["\u592A\u539F\u738B\u6C0F"],
    dieAudios: ["wangyun"]
  },
  old_xiaoqiao: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["tianxiang", "hongyan"],
    names: "\u6865|null",
    dieAudios: ["xiaoqiao"]
  },
  weiyan: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["kuanggu"]
  },
  xiahouyuan: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["shensu"],
    names: "\u590F\u4FAF|\u6E0A"
  },
  old_zhangxingcai: {
    sex: "female",
    group: "shu",
    hp: 3,
    skills: ["oldshenxian", "qiangwu"],
    dieAudios: ["zhangxingcai"]
  },
  old_fuhuanghou: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["oldzhuikong", "oldqiuyuan"],
    dieAudios: ["fuhuanghou"]
  },
  old_caochong: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["oldrenxin", "oldchengxiang"],
    dieAudios: ["caochong"]
  },
  yuji: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["old_guhuo"]
  },
  zhangjiao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["leiji", "guidao", "huangtian"],
    isZhugong: true
  },
  old_zhangfei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["new_repaoxiao", "new_tishen"],
    dieAudios: ["re_zhangfei"]
  },
  old_zhaoyun: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["longdan", "new_yajiao"],
    dieAudios: ["re_zhaoyun"]
  },
  old_huatuo: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["jijiu", "chulao"],
    dieAudios: ["re_huatuo"]
  },
  old_guanyu: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["wusheng", "yijue"],
    dieAudios: ["re_guanyu"]
  },
  old_caochun: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["shanjia"],
    dieAudios: ["caochun"]
  },
  masu: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["xinzhan", "huilei"]
  },
  xushu: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["xswuyan", "jujian"],
    groupBorder: "wei"
  },
  liru: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["juece", "mieji", "fencheng"]
  },
  xin_yujin: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["jieyue"],
    dieAudios: ["yujin.mp3"]
  },
  old_zhonghui: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["zzhenggong", "zquanji", "zbaijiang"],
    clans: ["\u988D\u5DDD\u949F\u6C0F"]
  },
  old_xusheng: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["pojun"],
    dieAudios: ["xusheng"]
  },
  old_zhuran: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["olddanshou"],
    dieAudios: ["zhuran"]
  },
  old_lingtong: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["oldxuanfeng"],
    dieAudios: ["lingtong"]
  },
  old_caoxiu: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["taoxi"],
    dieAudios: ["caoxiu"]
  },
  old_caozhen: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["sidi"],
    dieAudios: ["caozhen"]
  },
  old_maliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["xiemu", "naman"]
  },
  old_chenqun: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["dingpin", "oldfaen"],
    dieAudios: ["chenqun"],
    clans: ["\u988D\u5DDD\u9648\u6C0F"]
  },
  old_zhuhuan: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["youdi"]
  },
  old_zhuzhi: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["anguo"],
    dieAudios: ["zhuzhi"]
  },
  old_zhugezhan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["old_zuilun", "old_fuyin"],
    names: "\u8BF8\u845B|\u77BB",
    dieAudios: ["zhugezhan"],
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  old_guanqiujian: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["drlt_zhenrong", "drlt_hongju"],
    names: "\u6BCC\u4E18|\u4FED",
    dieAudios: ["guanqiujian"]
  },
  old_wanglang: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["gushe", "jici"],
    dieAudios: ["wanglang"]
  },
  old_wangyi: {
    sex: "female",
    group: "wei",
    hp: 3,
    skills: ["oldzhenlie", "oldmiji"]
  },
  re_yujin: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["yizhong"],
    dieAudios: ["yujin.mp3"]
  }
};
const cards = {};
const pinyins = {};
const skills = {
  //勘律荀勖
  kanlv: {
    audio: 2,
    trigger: {
      player: "damageEnd"
    },
    frequent: true,
    check: () => true,
    async content(event, trigger, player) {
      var _a, _b;
      const top = get.cards(4, true);
      let cards2 = player.getCards("h").concat(top);
      await game.cardsGotoOrdering(top);
      await player.showCards(cards2, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u52D8\u5F8B\u3011", true).set("clearArena", false).set("noOrdering", true);
      cards2 = player.getCards("h").concat(top);
      if (game.hasPlayer((target) => target != player)) {
        let result;
        if (!cards2.map((card) => get.suit(card)).containsAll(...lib.suit.slice())) {
          result = { bool: false };
        } else {
          const fake = game.createFakeCards(top);
          player.directgains(fake, null, event.name + "_tag");
          result = await player.chooseCardTarget({
            prompt: "\u52D8\u5F8B\uFF1A\u8BF7\u5C06\u56DB\u79CD\u82B1\u8272\u7684\u724C\u5404\u4E00\u5F20\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272",
            filterCard(card) {
              if (get.position(card) == "s" && !card.hasGaintag("kanlv_tag")) {
                return false;
              }
              const suit = get.suit(card);
              return lib.suit.includes(suit) && !ui.selected.cards.some((cardx) => get.suit(cardx) == suit);
            },
            position: "hs",
            selectCard: 4,
            complexCard: true,
            forced: true,
            filterTarget: lib.filter.notMe,
            ai1(card) {
              return 1 / Math.max(0.1, get.value(card));
            },
            ai2(target) {
              const player2 = get.player();
              let att = get.attitude(player2, target);
              if (target.hasSkillTag("nogain")) {
                att /= 9;
              }
              return 4 + att;
            }
          }).set("fake", fake).set("top", top).set("custom", {
            replace: {
              window() {
              }
            },
            add: {
              confirm(bool) {
                var _a2;
                const event2 = get.event();
                const { fake: fake2, top: top2 } = event2;
                if (bool === true) {
                  const { cards: cards3 } = event2.result;
                  for (let i = 0; i < (cards3 == null ? void 0 : cards3.length); i++) {
                    const card = cards3[i];
                    if (fake2.includes(card)) {
                      const rcard = top2.find((i2) => i2.cardid == card._cardid);
                      if (rcard) {
                        event2.result.cards[i] = rcard;
                      } else {
                        (_a2 = event2.result.cards) == null ? void 0 : _a2.splice(i, 1);
                        i = Math.max(0, i - 1);
                      }
                    }
                  }
                }
              }
            }
          }).forResult();
          game.deleteFakeCards(fake);
        }
        if (result.bool && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length) && ((_b = result.targets) == null ? void 0 : _b.length)) {
          const {
            targets: [target],
            cards: cards3
          } = result;
          player.line(target);
          const noowner = cards3.filter((card) => top.includes(card));
          const owner = cards3.slice().removeArray(noowner);
          if (noowner.length) {
            target.$gain2(noowner, true);
          }
          if (owner.length) {
            player.$give(owner, target);
          }
          await target.gain({ cards: cards3 }).set("giver", player).set("visible", true);
        }
      }
      game.broadcastAll(() => ui.clear());
      await player.gain({ cards: top.filterInD(), animate: "gain2" });
    },
    subSkill: {
      tag: {
        name: "\u724C\u5806\u9876"
      }
    }
  },
  yjshenwei: {
    audio: 2,
    onChooseToUse(event) {
      var _a;
      const { player } = event;
      if (game.me == player && !event.yjshenwei_custom) {
        (_a = event.custom) != null ? _a : event.custom = {
          replace: {},
          add: {}
        };
        const addCard = event.custom.add.card;
        event.custom.add.card = function(...args) {
          var _a2, _b;
          const event2 = get.event();
          if (event2.skill == "yjshenwei") {
            const selected = ui.selected.cards;
            if (!((_a2 = event2.yjshenwei_selected) == null ? void 0 : _a2.length)) {
              (_b = event2.yjshenwei_selected) != null ? _b : event2.yjshenwei_selected = [];
              const card = selected[0];
              if (card) {
                const { player: player2 } = event2;
                const suit = get.suit(card);
                const cards2 = player2.getDiscardableCards(player2, "h", (cardx) => cardx != card && get.suit(cardx) == suit);
                ui.selected.cards.addArray(cards2);
                event2.yjshenwei_selected = ui.selected.cards.slice();
                cards2.forEach((card2) => {
                  card2.classList.add("selected");
                  card2.updateTransform(true);
                });
              }
            } else if (!event2.yjshenwei_selected.every((card, index) => selected[index])) {
              ui.selected.cards = [];
              event2.yjshenwei_selected = [];
              selected.forEach((card) => {
                card.classList.remove("selected");
                card.updateTransform(false);
              });
            }
          }
          if (typeof addCard == "function") {
            addCard.apply(this, ...args);
          }
        };
        event.set("yjshenwei_custom", true);
      }
    },
    enable: "chooseToUse",
    viewAsFilter(player) {
      return !player.hasCard((card) => player.hasUseTarget(card, void 0, true) || get.info(card).notarget && lib.filter.cardEnabled(card, player), "hs");
    },
    filterCard(card, player) {
      var _a;
      if ((_a = ui.selected.cards) == null ? void 0 : _a.length) {
        const suit = get.suit(ui.selected.cards[0]);
        if (get.suit(card) != suit) {
          return false;
        }
      }
      return lib.filter.cardDiscardable(card, player, "yjshenwei");
    },
    selectCard: [1, Infinity],
    viewAs: {
      name: "tao",
      storage: {
        yjshenwei: true
      },
      suit: "none",
      number: void 0,
      color: "none"
    },
    check(card) {
      return 6 - get.value(card);
    },
    ignoreMod: true,
    log: false,
    async precontent(event, trigger, player) {
      var _a;
      player.logSkill("yjshenwei");
      const cards2 = (_a = event.result.cards) == null ? void 0 : _a.slice(0);
      event.result.cards = [];
      await player.modedDiscard({ cards: cards2 });
      player.addTempSkill("yjshenwei_tempBan");
    },
    group: ["yjshenwei_useCard"],
    subSkill: {
      useCard: {
        audio: "yjshenwei",
        forced: true,
        locked: false,
        trigger: {
          player: "useCardAfter"
        },
        filter(event, player) {
          var _a;
          const suit = get.suit(event.card);
          return lib.suit.includes(suit) && (((_a = event.targets) == null ? void 0 : _a.some((target) => target != player)) || !player.getStorage("yjshenwei_useCard").includes(suit));
        },
        async content(event, trigger, player) {
          var _a;
          player.addTempSkill("yjshenwei_debuff");
          player.markAuto("yjshenwei_debuff", get.suit(trigger.card));
          if ((_a = trigger.targets) == null ? void 0 : _a.some((target) => target != player)) {
            await player.damage();
          }
        }
      },
      tempBan: {
        charlotte: true,
        forced: true,
        popup: false,
        trigger: {
          global: ["recoverBegin", "recoverAfter"]
        },
        filter(event, player, name) {
          var _a, _b;
          if (name == "recoverAfter") {
            if (event.player.isDying()) {
              return false;
            }
            return event.yjshenwei_tempBan;
          } else {
            if (!((_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.yjshenwei)) {
              return false;
            }
            if (!event.player.isDying()) {
              return false;
            }
            return true;
          }
        },
        async content(event, trigger, player) {
          if (event.triggername == "recoverBegin") {
            trigger.set(event.name, true);
          } else {
            player.tempBanSkill("yjshenwei", "roundStart");
          }
        }
      },
      debuff: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u4E0D\u80FD\u4F7F\u7528$\u724C"
        },
        mod: {
          cardEnabled(card, player) {
            if (player.getStorage("yjshenwei_debuff").includes(get.suit(card))) {
              return false;
            }
          },
          cardSavable(card, player) {
            if (player.getStorage("yjshenwei_debuff").includes(get.suit(card))) {
              return false;
            }
          }
        }
      }
    }
  },
  //仇渊灵雎
  jiechou: {
    audio: 4,
    logAudio(event, player, triggername, _, costResult) {
      var _a;
      if (((_a = costResult.cost_data) == null ? void 0 : _a.index) == 0) {
        return 2;
      }
      return ["jiechou3.mp3", "jiechou4.mp3"];
    },
    usable: 1,
    trigger: {
      global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    locked: false,
    mod: {
      aiOrder: (player, card, order) => {
        if (get.name(card) == "sha" && get.info("jiechou").clearMind(player)) {
          order += 9;
        }
        return order;
      }
    },
    clearMind(player) {
      if (!player.hasSkill("ciju") || !player.hasSkill("chouyuan")) return false;
      return player.countCards("h", (card) => get.is.damageCard(card)) == player.countCards("h", { name: "sha" }) && player.countCards("h") > 2;
    },
    getIndex(event, player) {
      return game.filterPlayer((current) => {
        var _a, _b;
        if (current.countCards("h", (card) => get.is.damageCard(card))) {
          return false;
        }
        const evt = (_a = event.getl) == null ? void 0 : _a.call(event, current);
        return (_b = evt == null ? void 0 : evt.hs) == null ? void 0 : _b.some((card) => get.is.damageCard(card));
      }).sortBySeat(_status.currentPhase);
    },
    filter: (event, player, name, target) => target == null ? void 0 : target.isIn(),
    logTarget: (event, player, name, target) => target,
    check: (event, player, name, target) => get.attitude(player, target) < 0 || player.hasCards("he", (card) => {
      return get.value(card, target) * get.sgnAttitude(player, target) > 4;
    }),
    async cost(event, trigger, player) {
      const target = event.indexedData;
      const choiceList = [`\u5BF9${get.translation(target)}\u9020\u62101\u70B9\u4F24\u5BB3`, `\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9${get.translation(target)}\u4E00\u5F20\u724C`];
      const controls = ["\u9009\u9879\u4E00", "\u9009\u9879\u4E8C", "cancel2"];
      const result = await player.chooseControl({
        controls: [...controls],
        choiceList,
        choice: (() => {
          const bool1 = get.damageEffect(target, player, player) > 3;
          const bool2 = player.hasCards("h", (card) => get.name(card) == "du") && get.attitude(player, target) < 0;
          if (bool2) {
            return 1;
          }
          if (bool1) {
            return 0;
          }
          if (target == player && player.hp > 1 && get.info("chouyuan").countIdentity().length > 1 && player.hasSkill("ciju") && player.hasSkill("chouyuan") && Array.from(ui.discardPile.childNodes).filter((card) => card.name == "sha") >= get.info("chouyuan").countIdentity().length) return 0;
          return 1;
        })(),
        prompt: get.prompt(event.skill)
      }).forResult();
      event.result = {
        bool: (result == null ? void 0 : result.control) != "cancel2",
        cost_data: {
          index: ["\u9009\u9879\u4E00", "\u9009\u9879\u4E8C"].indexOf(result.control)
        }
      };
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      const { index } = event.cost_data;
      if (index == 0) {
        await target.damage();
      } else {
        await player.draw({ num: 1 });
        if (target == player && !player.hasCards("e") || !player.hasCards("he")) return;
        await player.chooseToGive({
          prompt: `\u7AED\u96E0\uFF1A\u4EA4\u7ED9${get.translation(target)}\u4E00\u5F20\u724C`,
          selectCard: 1,
          forced: true,
          position: "he",
          target,
          ai(card) {
            return 6 - get.value(card);
          }
        });
      }
    }
  },
  ciju: {
    audio: 2,
    trigger: {
      player: "damageEnd"
    },
    filter(event, player) {
      const current = _status.currentPhase;
      return (current == null ? void 0 : current.isIn()) && current.getHandcardLimit() > 0;
    },
    check(event, player) {
      const current = _status.currentPhase;
      if (current == player && current.countCards("h", (card) => card.name == "sha" && current.hasUseTarget(card, true, false)) > 1) return true;
      if (get.attitude(player, current) < 0 && (player.hp > 2 || current.countCards("h") < 4)) return true;
      if (get.attitude(player, current) > 0 && current.mayHaveSha(player, "use", false, 2)) return true;
      if (event.source && event.source == player) return true;
      return false;
    },
    async content(event, trigger, player) {
      _status.currentPhase.addTempSkills(["ciju_handcard", "ciju_use"]);
    },
    subSkill: {
      handcard: {
        charlotte: true,
        mark: true,
        marktext: "\u8E3D",
        intro: {
          content: "\u819D\u76D6\u4E2D\u4E86\u4E00\u7BAD"
        },
        mod: {
          maxHandcardFinal(player, num) {
            return 0;
          }
        }
      },
      use: {
        charlotte: true,
        mark: true,
        marktext: "\u523A",
        intro: {
          content: "\u4F60\u88AB\u5F3A\u5316\u4E86"
        },
        onremove: true,
        mod: {
          cardUsable(card, player, num) {
            return Infinity;
          },
          aiOrder: (player, card, order) => {
            if (get.name(card) == "sha") {
              order += 9;
            }
            return order;
          }
        },
        trigger: {
          player: ["useCard1", "useCardAfter"]
        },
        silent: true,
        filter(event, player, name) {
          if (name == "useCard1") {
            return event.addCount != false;
          }
          return true;
        },
        async content(event, trigger, player) {
          if (trigger.name == "useCard1") {
            trigger.addCount = false;
            const stat = player.getStat().card, name = trigger.card.name;
            if (typeof stat[name] === "number") {
              stat[name]--;
            }
          } else {
            if (player.storage[event.name] && player.storage[event.name] != trigger.card.name) {
              player.removeSkill(event.name);
            } else {
              player.storage[event.name] = trigger.card.name;
            }
          }
        }
      }
    }
  },
  chouyuan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target.hasDiscardableCards(player, "he");
    },
    filter(event, player) {
      return get.info("chouyuan").countIdentity().length > 0 && game.hasPlayer((target) => target.hasDiscardableCards(player, "he"));
    },
    countIdentity() {
      return game.filterPlayer2((current) => current.identityShown).reduce((arr, pl) => {
        const index = arr.some((item) => item == pl.identity);
        if (!index) {
          arr.push(pl.identity);
        }
        return arr;
      }, []);
    },
    async content(event, trigger, player) {
      var _a;
      const target = event.targets[0];
      let num = get.info(event.name).countIdentity().length;
      if (!target.hasDiscardableCards(player, "he")) return;
      const result = await player.discardPlayerCard({ target, position: "he", selectButton: [1, num], forced: true, allowChooseAll: true }).forResult();
      const { cards: cards2 } = result;
      num = (_a = cards2 == null ? void 0 : cards2.length) != null ? _a : 0;
      if (ui["discardPile"].childNodes.length == 0) return;
      const list = [];
      for (let i = 0; i < ui["discardPile"].childNodes.length; i++) {
        const card = ui["discardPile"].childNodes[i];
        if (card.name == "sha") {
          list.push(card);
          if (list.length >= num) {
            break;
          }
        }
      }
      if (list.length) {
        await target.gain({ cards: list, animate: "gain2" });
      }
    },
    ai: {
      order(item, player) {
        player != null ? player : player = get.player();
        if (player.hasSkill("ciju") && player.hasSkill("jiechou") && get.info("jiechou").clearMind(player)) return get.order({ name: "sha" }, player) - 0.1;
        return get.order({ name: "sha" }, player) + 0.1;
      },
      result: {
        target(player, target) {
          if (player.hasSkill("ciju_use")) return target == player;
          return get.effect(target, { name: "guohe_copy" }, player, player);
        }
      }
    }
  },
  //寒冰剑
  chegu: {
    audio: 2,
    onremove(player, skill) {
      player.removeSkill("chegu_effect");
    },
    trigger: {
      player: "useCardToPlayer"
    },
    filter(event, player) {
      var _a;
      if (player !== _status.currentPhase || get.type(event.card) == "equip") {
        return false;
      }
      return ((_a = event.targets) == null ? void 0 : _a.length) && event.isFirstTarget;
    },
    check(event, player) {
      const getV = (current) => get.effect(current, { name: "guohe_copy2" }, player, player), targets = game.filterPlayer((current) => current.countDiscardableCards(player, "he") > 0).sort((a, b) => getV(b) - getV(a));
      const getAllV = (num, numx) => {
        let index = 0, eff = 0;
        while (index < num) {
          const target = targets[index];
          if (!target) {
            break;
          }
          index++;
          const count = Math.min(numx, target.countDiscardableCards(player, "he"));
          eff += count * getV(target);
        }
        return eff;
      };
      const list = [1, 2 + player.countMark("chegu_effect")];
      let val = Math.max(getAllV(...list), getAllV(...list.reverse()));
      return event.targets.reduce((val2, current) => {
        return val2 - get.effect(current, event.card, player, player);
      }, val) > 0;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const evt = trigger.getParent();
      if (evt) {
        evt.targets.length = 0;
        evt.all_excluded = true;
      }
      const getPrompt = (list) => {
        const [num, numx] = list;
        return `\u5F03\u7F6E${num > 1 ? "\u81F3\u591A" : ""}${get.cnNumber(num)}\u540D\u89D2\u8272${num > 1 ? "\u5404" : ""}${numx > 1 ? "\u81F3\u591A" : ""}${get.cnNumber(numx)}\u5F20\u724C`;
      }, list1 = [1, 2 + player.countMark("chegu_effect")], list2 = [2 + player.countMark("chegu_effect"), 1];
      const result = await player.chooseButton(
        [
          "\u5F7B\u9AA8\uFF1A\u9009\u62E9\u4E00\u9879",
          [
            [
              [list1, getPrompt(list1)],
              [list2, getPrompt(list2)]
            ],
            "textbutton"
          ]
        ],
        true
      ).set("ai", (button) => {
        const list = button.link, player2 = get.player();
        const getV = (current) => get.effect(current, { name: "guohe_copy2" }, player2, player2), targets = game.filterPlayer((current) => current.countDiscardableCards(player2, "he") > 0).sort((a, b) => getV(b) - getV(a));
        const getAllV = (num, numx) => {
          let index = 0, eff = 0;
          while (index < num) {
            const target = targets[index];
            if (!target) {
              break;
            }
            index++;
            const count = Math.min(numx, target.countDiscardableCards(player2, "he"));
            eff += count * getV(target);
          }
          return eff;
        };
        return getAllV(...list);
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        const [num, numx] = result.links[0], targets = game.filterPlayer((current) => current.countDiscardableCards(player, "he") > 0);
        if (!(targets == null ? void 0 : targets.length)) {
          return;
        }
        const result2 = targets.length === 1 ? {
          bool: true,
          targets
        } : await player.chooseTarget("\u5F7B\u9AA8\uFF1A\u9009\u62E9\u8981\u5F03\u724C\u7684\u76EE\u6807\u89D2\u8272", [1, num], true, (card, player2, target) => {
          return target.countDiscardableCards(player2, "he");
        }).set("maxNum", numx).set("ai", (target) => {
          const { player: player2, maxNum } = get.event();
          return get.effect(target, { name: "guohe_copy2" }, player2, player2) * Math.min(maxNum, target.countDiscardableCards(player2, "he"));
        }).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_b = result2.targets) == null ? void 0 : _b.length)) {
          const func = async (target) => {
            const discard = Math.min(numx, target.countDiscardableCards(player, "he"));
            if (discard > 0) {
              await player.discardPlayerCard(target, [1, discard], true, "he");
            }
          };
          player.line(result2.targets, "green");
          await game.doAsyncInOrder(result2.targets, func);
          const colors = [], types = [];
          game.getGlobalHistory("everything", (evt2) => {
            var _a2;
            if (evt2.name != "lose" || evt2.type != "discard") {
              return false;
            }
            if (evt2.getParent(3) === event && ((_a2 = evt2.cards) == null ? void 0 : _a2.length)) {
              evt2.cards.forEach((card) => {
                colors.add(get.color(card, false));
                types.add(get.type2(card, false));
              });
            }
          });
          if (colors.length === 1 || types.length === 1) {
            player.addTempSkill("chegu_effect");
            player.addMark("chegu_effect", 1, false);
          }
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        intro: {
          content: "\u672C\u56DE\u5408\u3010\u5F7B\u9AA8\u3011\u6570\u503C+#"
        }
      }
    }
  },
  jianrou: {
    audio: 2,
    round: 1,
    trigger: {
      player: "damageBegin3"
    },
    filter(event, player) {
      return player.countDiscardableCards(player, "he") >= 2;
    },
    async cost(event, trigger, player) {
      var _a;
      event.result = await player.chooseToDiscard(get.prompt2(event.skill), 2, "he").set("eff", get.damageEffect(player, (_a = trigger.source) != null ? _a : player, player)).set("ai", (card) => {
        const { player: player2, eff } = get.event();
        if (eff >= 0) {
          return 0;
        }
        if (ui.selected.cards.length) {
          const cardx = ui.selected.cards[0];
          if (get.color(cardx, false) == get.color(card, false) || get.type2(cardx, false) == get.type2(card, false)) {
            return 16 - get.value(card);
          }
          return 4 - get.value(card);
        }
        return 7 - get.value(card);
      }).set("chooseonly", true).forResult();
    },
    async content(event, trigger, player) {
      const { cards: cards2, name } = event;
      await player.modedDiscard(cards2);
      trigger.cancel();
      const check = (key) => cards2.map((card) => get[key](card, false)).toUniqued().length === 1;
      if (check("color") || check("type2")) {
        await player.draw();
        const limit = `${name}_roundcount`;
        if (player.storage[limit]) {
          delete player.storage[limit];
          player.unmarkSkill(limit);
          game.log(player, "\u4EE4", "#g\u3010\u5251\u67D4\u3011", "\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7");
        }
      }
    }
  },
  //爻袁术
  yao_yaoyi: {
    audio: 2,
    init(player, skill) {
      game.broadcastAll(
        (player2, skill2) => {
          var _a, _b, _c, _d, _e;
          const observer = new MutationObserver((mutationsList) => {
            var _a2;
            for (const mutation of mutationsList) {
              if (mutation.type === "childList") {
                const cards2 = (_a2 = player2._start_cards) != null ? _a2 : [];
                if (player2.node.handcards1.cardMod[skill2] && !_status.gameDrawed) {
                  for (const card2 of mutation.addedNodes) {
                    if (cards2.includes(card2)) {
                      game.broadcastAll(
                        (card3, player3, skill3) => {
                          card3.addGaintag(`${skill3}_tag`);
                          game.addVideo("addGaintag", player3, [[get.cardInfo(card3)], `${skill3}_tag`]);
                          card3.classList.add(skill3);
                          game.addVideo("skill", player3, [skill3, [true, [get.cardInfo(card3)]]]);
                        },
                        card2,
                        player2,
                        skill2
                      );
                    }
                  }
                }
                for (const card2 of mutation.removedNodes) {
                  if (cards2.includes(card2) && !card2.hasGaintag(`${skill2}_tag`)) {
                    game.broadcastAll(
                      (card3, player3, skill3) => {
                        card3.classList.remove(skill3);
                        game.addVideo("skill", player3, [skill3, [false, [get.cardInfo(card3)]]]);
                      },
                      card2,
                      player2,
                      skill2
                    );
                  }
                }
              }
            }
          });
          const config = { childList: true };
          observer.observe(player2.node.handcards1, config);
          observer.observe(player2.node.handcards2, config);
          (_b = (_a = player2.node.handcards1).cardMod) != null ? _b : _a.cardMod = {};
          (_d = (_c = player2.node.handcards2).cardMod) != null ? _d : _c.cardMod = {};
          const cardMod = (card2) => {
            if (card2.classList.contains(skill2)) {
              return ["\u723B\u7591", "\u6B64\u724C\u5BF9\u4F60\u4E0D\u53EF\u89C1"];
            }
          };
          player2.node.handcards1.cardMod[skill2] = cardMod;
          player2.node.handcards2.cardMod[skill2] = cardMod;
          player2.node.handcards1.classList.add(skill2);
          player2.node.handcards2.classList.add(skill2);
          if (_status.gameDrawed) {
            const cards2 = (_e = player2._start_cards) != null ? _e : [];
            player2.getCards("h").forEach((card2) => {
              if (cards2.includes(card2)) {
                game.broadcastAll(
                  (card3, player3, skill3) => {
                    card3.addGaintag(`${skill3}_tag`);
                    game.addVideo("addGaintag", player3, [[get.cardInfo(card3)], `${skill3}_tag`]);
                    card3.classList.add(skill3);
                    game.addVideo("skill", player3, [skill3, [true, [get.cardInfo(card3)]]]);
                  },
                  card2,
                  player2,
                  skill2
                );
              }
            });
          }
          const { card, blank, ...others } = ui.create.buttonPresets;
          ui.create.buttonPresets = {
            ...others,
            card(item, ...args) {
              if (item.classList.contains(skill2) && args[args.length - 1] !== skill2) {
                return blank(item, ...args, skill2);
              }
              return card(item, ...args);
            },
            blank(item, ...args) {
              if (item.classList.contains(skill2) && args[args.length - 1] !== skill2) {
                return card(item, ...args, skill2);
              }
              return blank(item, ...args);
            }
          };
        },
        player,
        skill
      );
    },
    onremove(player, skill) {
      player.removeGaintag(`${skill}_tag`);
      game.broadcastAll(
        (player2, skill2) => {
          player2.node.handcards1.classList.remove(skill2);
          player2.node.handcards2.classList.remove(skill2);
          delete player2.node.handcards1.cardMod[skill2];
          delete player2.node.handcards2.cardMod[skill2];
          player2.getCards("h").forEach((card) => {
            if (card.classList.contains(skill2)) {
              card.classList.remove(skill2);
              game.addVideo("skill", player2, [skill2, [false, [get.cardInfo(card)]]]);
            }
          });
        },
        player,
        skill
      );
    },
    video(player, info) {
      for (const cardid of info[1]) {
        for (const card of player.getCards("h")) {
          if (card.cardid === cardid[4]) {
            card.classList[info[0] ? "add" : "remove"]("yao_yaoyi");
          }
        }
      }
    },
    enable: "chooseToUse",
    filter(event, player) {
      return get.inpileVCardList((info) => lib.skill.yao_yaoyi.hiddenCard(player, info[2])).some((info) => {
        const card = { name: info[2], nature: info[3] };
        return player.hasCard((cardx) => cardx.classList.contains("yao_yaoyi") && event.filterCard({ ...card, cards: [cardx] }, player, event), "h");
      });
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => lib.skill.yao_yaoyi.hiddenCard(player, info[2])).filter((info) => {
          const card = { name: info[2], nature: info[3] };
          return player.hasCard((cardx) => cardx.classList.contains("yao_yaoyi") && event.filterCard({ ...card, cards: [cardx] }, player, event), "h");
        });
        return ui.create.dialog("\u723B\u7591", [list, "vcard"]);
      },
      filter(button, player) {
        const event = get.event().getParent(), info = button.link, card = { name: info[2], nature: info[3] };
        return player.hasCard((cardx) => cardx.classList.contains("yao_yaoyi") && event.filterCard({ ...card, cards: [cardx] }, player, event), "h");
      },
      check(button) {
        const event = get.event().getParent();
        if (event.type !== "phase") {
          return 1;
        }
        return get.player().getUseValue({ name: button.link[2], nature: button.link[3] });
      },
      prompt(links) {
        const event = get.event().getParent();
        return "\u5C06\u4E00\u5F20\u80CC\u7F6E\u724C\u5F53\u4F5C" + (get.translation(links[0][3]) || "") + "\u3010" + get.translation(links[0][2]) + "\u3011" + (event.name === "chooseToRespond" ? "\u6253\u51FA" : "\u4F7F\u7528");
      },
      backup(links, player) {
        return {
          audio: "yao_yaoyi",
          filterCard(card) {
            return get.itemtype(card) == "card" && card.classList.contains("yao_yaoyi");
          },
          popname: true,
          check(card) {
            return 1 + Math.random();
          },
          position: "hse",
          viewAs: { name: links[0][2], nature: links[0][3] },
          async precontent(event, trigger, player2) {
            var _a;
            player2.addTempSkill("yao_yaoyi_used");
            player2.markAuto("yao_yaoyi_used", [(_a = event.result.card) == null ? void 0 : _a.name]);
          }
        };
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name) || player.getStorage("yao_yaoyi_used").includes(name)) {
        return false;
      }
      return ["basic", "trick"].includes(get.type(name)) && player.hasCard((card) => _status.connectMode || card.classList.contains("yao_yaoyi"), "h");
    },
    locked: false,
    mod: {
      cardEnabled(card, player) {
        var _a;
        if (!card || get.is.convertedCard(card)) {
          return;
        }
        if ((_a = card == null ? void 0 : card.cards) == null ? void 0 : _a.some((cardx) => cardx.classList.contains("yao_yaoyi"))) {
          return false;
        }
      },
      cardRespondable(card, player) {
        return get.info("yao_yaoyi").mod.cardEnabled.apply(this, arguments);
      },
      cardSavable(card, player) {
        return get.info("yao_yaoyi").mod.cardEnabled.apply(this, arguments);
      }
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        if (!player.hasCard((card) => _status.connectMode || card.classList.contains("yao_yaoyi"), "h")) {
          return false;
        }
      },
      order(item, player) {
        if (player && _status.event.type == "phase") {
          const list = get.inpileVCardList((info) => lib.skill.yao_yaoyi.hiddenCard(player, info[2]));
          let max = 0;
          list.forEach((info) => {
            const card = { name: info[2], nature: info[3] };
            if (player.getUseValue(card) > 0) {
              const temp = get.order(card);
              if (temp > max) {
                max = temp;
              }
            }
          });
          if (max > 0) {
            max += 1;
          }
          return max;
        }
        return 1;
      },
      result: {
        player(player) {
          return get.event().dying ? get.attitude(player, get.event().dying) : 1;
        }
      }
    },
    subSkill: {
      backup: {},
      tag: {},
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  yao_chenwei: {
    audio: 2,
    trigger: { player: "useCard" },
    filter(event, player) {
      if (!player.hasHistory("lose", (evt) => {
        if (evt.getParent() !== event) {
          return false;
        }
        return Object.values(evt.gaintag_map).flat().includes("yao_yaoyi_tag");
      })) {
        return false;
      }
      if (!player.storage.yao_chenwei) {
        return player.countCards("h") > 0;
      }
      return game.hasPlayer((target) => target !== player && target.countGainableCards(player, "he"));
    },
    async cost(event, trigger, player) {
      const next = player.chooseTarget(get.prompt(event.skill));
      if (player.storage[event.skill]) {
        next.prompt2 = "\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u5E76\u5C06\u6B64\u724C\u80CC\u7F6E";
        next.filterTarget = function(card, player2, target) {
          return target !== player2 && target.countGainableCards(player2, "he");
        };
        next.ai = function(target) {
          const player2 = get.player();
          return get.effect(target, { name: "shunshou_copy2" }, player2, player2);
        };
      } else {
        next.prompt2 = "\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u4F60\u7684\u4E00\u5F20\u624B\u724C\u7FFB\u9762";
        next.ai = function(target) {
          const player2 = get.player();
          return 1 + Math.sign(get.attitude(player2, target)) + Math.random();
        };
      }
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      const storage = player.storage[event.name], target = event.targets[0];
      player.changeZhuanhuanji(event.name);
      if (storage) {
        const result = await player.gainPlayerCard(target, "he", true).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.some((i) => get.position(i) === "h" && get.owner(i) === player && !i.classList.contains("yao_yaoyi")))) {
          game.broadcastAll(
            (cards2) => {
              for (const card of cards2) {
                card.classList.add("yao_yaoyi");
                card.addGaintag("yao_yaoyi_tag");
              }
            },
            result.cards.filter((i) => get.position(i) === "h" && get.owner(i) === player && !i.classList.contains("yao_yaoyi"))
          );
        }
      } else {
        const result = await target.choosePlayerCard(player, "h", true).set("prompt2", `\u5C06${get.translation(player)}\u7684\u4E00\u5F20\u624B\u724C\u7FFB\u9762`).forResult();
        if ((result == null ? void 0 : result.bool) && ((_b = result.cards) == null ? void 0 : _b.some((i) => get.position(i) === "h" && get.owner(i) === player))) {
          game.broadcastAll(
            (cards2) => {
              for (const card of cards2) {
                if (card.hasGaintag("yao_yaoyi_tag")) {
                  card.removeGaintag("yao_yaoyi_tag");
                  game.addVideo("removeGaintag", player, ["yao_yaoyi_tag", [get.cardInfo(card)]]);
                  card.classList.remove("yao_yaoyi");
                  game.addVideo("skill", player, ["yao_yaoyi", [false, [get.cardInfo(card)]]]);
                } else {
                  card.addGaintag("yao_yaoyi_tag");
                  game.addVideo("addGaintag", player, [[get.cardsInfo(card)], "yao_yaoyi_tag"]);
                  card.classList.add("yao_yaoyi");
                  game.addVideo("skill", player, ["yao_yaoyi", [true, [get.cardInfo(card)]]]);
                }
              }
            },
            result.cards.filter((i) => get.position(i) === "h" && get.owner(i) === player)
          );
        }
      }
    },
    zhuanhuanji: true,
    marktext: "\u262F",
    mark: true,
    intro: {
      content(storage) {
        return `\u5F53\u4F60\u4F7F\u7528\u80CC\u7F6E\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5${["\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u5E76\u5C06\u6B64\u724C\u80CC\u7F6E", "\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u4F60\u7684\u4E00\u5F20\u624B\u724C\u7FFB\u9762"][1 - storage]}`;
      }
    },
    ai: {
      combo: "yao_yaoyi"
    }
  },
  //魏武帝
  junkguixin: {
    audio: "guixin",
    forbid: ["guozhan"],
    init() {
      if (!_status.junkguixin) {
        _status.junkguixin = [];
        if (!_status.characterlist) {
          game.initCharacterList();
        }
        for (const name of _status.characterlist) {
          _status.junkguixin.addArray(
            get.character(name, 3).filter((skill) => {
              const info = get.info(skill);
              return info && info.zhuSkill && (!info.ai || !info.ai.combo);
            })
          );
        }
      }
    },
    trigger: { player: "phaseEnd" },
    filter(event, player) {
      return !_status.junkguixin.some((skill) => !player.hasSkill(skill, null, false, false)) || game.hasPlayer((current) => current != player);
    },
    direct: true,
    async content(event, trigger, player) {
      const controls = ["\u83B7\u5F97\u6280\u80FD", "\u4FEE\u6539\u52BF\u529B"];
      if (!_status.junkguixin.some((skill) => !player.hasSkill(skill, null, false, false))) {
        controls.shift();
      }
      if (!game.hasPlayer((current) => current != player)) {
        controls.shift();
      }
      if (!controls.length) {
        return;
      }
      controls.push("cancel2");
      const result = await player.chooseControl({
        controls,
        prompt: get.prompt2(event.name),
        ai() {
          return _status.event.controls.length === 3 ? "\u83B7\u5F97\u6280\u80FD" : "cancel2";
        }
      }).forResult();
      if ((result == null ? void 0 : result.control) === "cancel2") {
        return;
      }
      const control = result.control;
      if (control === "\u83B7\u5F97\u6280\u80FD") {
        const skills2 = _status.junkguixin.filter((skill) => !player.hasSkill(skill, null, false, false));
        if (skills2.length) {
          const list = skills2.map((skill) => [
            skill,
            '<div class="popup text" style="width:calc(100% - 10px);display:inline-block"><div class="skill">' + (() => {
              var _a;
              let str = get.translation(skill);
              if (!((_a = lib.skill[skill]) == null ? void 0 : _a.nobracket)) {
                str = "\u3010" + str + "\u3011";
              }
              return str;
            })() + "</div><div>" + lib.translate[skill + "_info"] + "</div></div>"
          ]);
          const result2 = await player.chooseButton({
            createDialog: ["\u5F52\u5FC3\uFF1A\u9009\u62E9\u83B7\u5F97\u4E00\u4E2A\u4E3B\u516C\u6280", [list, "textbutton"]],
            forced: true,
            ai() {
              return 1 + Math.random();
            }
          }).forResult();
          if (result2 == null ? void 0 : result2.bool) {
            player.logSkill(event.name);
            await player.addSkill(result2.links);
          }
        }
      } else if (control === "\u4FEE\u6539\u52BF\u529B" && game.hasPlayer((current) => current != player)) {
        const result2 = await player.chooseTarget({
          prompt: "\u8BF7\u9009\u62E9\u3010\u5F52\u5FC3\u3011\u7684\u76EE\u6807",
          prompt2: "\u66F4\u6539\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u52BF\u529B",
          filterTarget: lib.filter.notMe,
          forced: true,
          ai() {
            return 1 + Math.random();
          }
        }).forResult();
        if (result2 == null ? void 0 : result2.bool) {
          const target = result2.targets[0];
          player.logSkill(event.name, target);
          const groups = lib.group.filter((group) => group !== "shen" && group !== target.group);
          if (groups.length) {
            const result3 = await player.chooseControl({
              prompt: `\u8BF7\u9009\u62E9${get.translation(target)}\u8981\u53D8\u66F4\u7684\u52BF\u529B`,
              controls: groups,
              ai() {
                return get.event().controls.randomGet();
              }
            }).forResult();
            if (result3 == null ? void 0 : result3.control) {
              player.popup(get.translation(result3.control + "2"));
              await target.changeGroup(result3.control);
            }
          }
        }
      }
    }
  },
  oldqinqing: {
    audio: "qinqing",
    mode: ["identity", "versus"],
    available(mode) {
      if (mode == "versus" && _status.mode != "four") {
        return false;
      }
      if (mode == "identity" && _status.mode == "purple") {
        return false;
      }
      return true;
    },
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      var zhu = get.zhu(player);
      if (!zhu || !zhu.isZhu) {
        return false;
      }
      return game.hasPlayer(function(current) {
        return current != zhu && current != player && current.inRange(zhu);
      });
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt2("dcqinqing"),
        filterTarget(card, player2, target) {
          const zhu = get.zhu(player2);
          return target !== player2 && target.inRange(zhu);
        },
        ai(target) {
          const zhu = get.zhu(player);
          const he = target.countCards("he");
          if (get.attitude(_status.event.player, target) > 0) {
            if (target.countCards("h") > zhu.countCards("h") + 1) {
              return 0.1;
            }
          } else {
            if (he > zhu.countCards("h") + 1) {
              return 2;
            }
            if (he > 0) {
              return 1;
            }
          }
          return 0;
        }
      }).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      const target = event.targets[0];
      if (target.countDiscardableCards(player, "he")) {
        await player.discardPlayerCard({
          target,
          position: "he",
          forced: true
        });
      }
      await target.draw();
      const zhu = get.zhu(player);
      if (zhu && zhu.isIn()) {
        if (target.countCards("h") > zhu.countCards("h")) {
          await player.draw();
        }
      }
    }
  },
  oldhuisheng: {
    audio: "huisheng",
    trigger: { player: "damageBegin4" },
    direct: true,
    filter(event, player) {
      if (!player.countCards("he")) {
        return false;
      }
      if (!event.source || event.source == player || !event.source.isIn()) {
        return false;
      }
      if (player.storage.oldhuisheng && player.storage.oldhuisheng.includes(event.source)) {
        return false;
      }
      return true;
    },
    init(player) {
      if (player.storage.oldhuisheng) {
        player.storage.oldhuisheng = [];
      }
    },
    async content(event, trigger, player) {
      var _a, _b, _c;
      if (!player.storage.oldhuisheng) {
        player.storage.oldhuisheng = [];
      }
      player.storage.oldhuisheng.push(trigger.source);
      const att = get.attitude(player, trigger.source) > 0;
      let goon = false;
      if (player.hp === 1) {
        goon = true;
      } else {
        const he = player.getCards("he");
        let num2 = 0;
        for (const card of he) {
          if (get.value(card) < 8) {
            num2++;
            if (num2 >= 2) {
              goon = true;
              break;
            }
          }
        }
      }
      const result = await player.chooseCard({
        prompt: get.prompt2("oldhuisheng", trigger.source),
        position: "he",
        selectCard: [1, player.countCards("he")],
        ai(card) {
          if (_status.event.att) {
            return 10 - get.value(card);
          }
          if (_status.event.goon) {
            return 8 - get.value(card);
          }
          if (!ui.selected.cards.length) {
            return 7 - get.value(card);
          }
          return 0;
        }
      }).set("goon", goon).set("att", att).forResult();
      if (!result.bool) {
        return;
      }
      player.logSkill("oldhuisheng", trigger.source);
      await game.delay();
      const num = (_b = (_a = result.cards) == null ? void 0 : _a.length) != null ? _b : 0;
      const sourceGoon = num > 2 || get.attitude(trigger.source, player) >= 0;
      let forced = false;
      let str = "\u83B7\u5F97\u5176\u4E2D\u4E00\u5F20\u724C\u5E76\u9632\u6B62\u4F24\u5BB3";
      if (trigger.source.countCards("he") < num) {
        forced = true;
      } else {
        str += "\uFF0C\u6216\u53D6\u6D88\u5E76\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u724C";
      }
      const result2 = await trigger.source.chooseButton({
        forced,
        createDialog: [str, result.cards],
        ai(button) {
          if (_status.event.goon) {
            return get.value(button.link);
          }
          return get.value(button.link) - 8;
        }
      }).set("goon", sourceGoon).forResult();
      if (result2.bool) {
        const card = (_c = result2.links) == null ? void 0 : _c[0];
        await trigger.source.gain({
          cards: [card],
          source: player,
          animate: "giveAuto",
          bySelf: true
        });
        trigger.cancel();
      } else {
        await trigger.source.chooseToDiscard({
          selectCard: num,
          position: "he",
          forced: true
        });
      }
    }
  },
  oldzishou: {
    audio: "zishou",
    audioname: ["re_liubiao"],
    trigger: { player: "phaseDrawBegin2" },
    check(event, player) {
      return player.countCards("h") <= 2 && player.getDamagedHp() >= 2 || player.skipList.includes("phaseUse");
    },
    filter(event, player) {
      return !event.numFixed && player.isDamaged();
    },
    async content(event, trigger, player) {
      trigger.num += player.getDamagedHp();
      player.skip("phaseUse");
    },
    ai: {
      threaten: 1.5
    }
  },
  oldgongji: {
    audio: "gongji",
    enable: ["chooseToUse", "chooseToRespond"],
    locked: false,
    filterCard: { type: "equip" },
    position: "hes",
    viewAs: {
      name: "sha",
      storage: { oldgongji: true }
    },
    viewAsFilter(player) {
      if (!player.countCards("hes", { type: "equip" })) {
        return false;
      }
    },
    prompt: "\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA",
    check(card) {
      var val = get.value(card);
      if (_status.event.name == "chooseToRespond") {
        return 1 / Math.max(0.1, val);
      }
      return 5 - val;
    },
    mod: {
      targetInRange(card) {
        if (card.storage && card.storage.oldgongji) {
          return true;
        }
      }
    },
    ai: {
      respondSha: true,
      skillTagFilter(player) {
        if (!player.countCards("hes", { type: "equip" })) {
          return false;
        }
      }
    }
  },
  oldjiefan: {
    audio: "jiefan",
    trigger: { player: "chooseToUseBegin" },
    filter(event, player) {
      return event.type == "dying" && _status.currentPhase !== player;
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      const list = [event.name, trigger.dying];
      await player.chooseToUse({
        filterCard(card, player2, event2) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        prompt: get.prompt2(...list)
      }).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card, player2, target) {
        if (target != _status.currentPhase && !ui.selected.targets.includes(_status.currentPhase)) {
          return false;
        }
        return lib.filter.filterTarget.apply(this, arguments);
      }).set("logSkill", list).set("oncard", function() {
        _status.event.player.addTempSkill("oldjiefan_recover");
      }).set("custom", {
        add: {},
        replace: {
          window: () => {
            ui.click.cancel();
          }
        }
      });
    },
    ai: {
      save: true,
      order: 3,
      result: { player: 1 }
    },
    subSkill: {
      recover: {
        // audio:'jiefan',
        trigger: { source: "damageBegin2" },
        filter(event, player) {
          return event.getParent(4).name == "oldjiefan";
        },
        forced: true,
        popup: false,
        charlotte: true,
        async content(event, trigger, player) {
          trigger.cancel();
          const evt = event.getParent("_save");
          const card = { name: "tao", isCard: true };
          if (evt && evt.dying && player.canUse(card, evt.dying)) {
            await player.useCard({
              card: get.autoViewAs(card),
              targets: [evt.dying],
              skill: "oldjiefan_recover"
            });
          }
        }
      }
    }
  },
  oldmingjian: {
    audio: "mingjian",
    trigger: { player: "phaseUseBefore" },
    filter(event, player) {
      return player.countCards("h");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u5E76\u5C06\u6240\u6709\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u7ED3\u675F\u6B64\u56DE\u5408\uFF0C\u7136\u540E\u5176\u4E8E\u6B64\u56DE\u5408\u540E\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\u51FA\u724C\u9636\u6BB5", lib.filter.notMe).set("ai", (target) => {
        var player2 = _status.event.player, att = get.attitude(player2, target);
        if (target.hasSkillTag("nogain")) {
          return 0.01 * att;
        }
        if (player2.countCards("h") == player2.countCards("h", "du")) {
          return -att;
        }
        if (target.hasJudge("lebu")) {
          att *= 1.25;
        }
        if (get.attitude(player2, target) > 3) {
          var basis = get.threaten(target) * att;
          if (player2 == get.zhu(player2) && player2.hp <= 2 && player2.countCards("h", "shan") && !game.hasPlayer(function(current) {
            return get.attitude(current, player2) > 3 && current.countCards("h", "tao") > 0;
          })) {
            return 0;
          }
          if (target.countCards("h") + player2.countCards("h") > target.hp + 2) {
            return basis * 0.8;
          }
          return basis;
        }
        return 0;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.give(player.getCards("h"), target);
      trigger.cancel();
      const evt = trigger.getParent("phase", true);
      if (evt) {
        game.log(player, "\u7ED3\u675F\u4E86\u56DE\u5408");
        evt.num = evt.phaseList.length;
        evt.goto(11);
      }
      const next = target.insertPhase();
      next._noTurnOver = true;
      next.phaseList = ["phaseUse"];
    },
    async phase(event, trigger, player) {
      await player.phaseUse();
      game.broadcastAll(function() {
        if (ui.tempnowuxie) {
          ui.tempnowuxie.close();
          delete ui.tempnowuxie;
        }
      });
    }
  },
  oldshenxian: {
    audio: "shenxian",
    inherit: "shenxian"
  },
  old_guhuo: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    hiddenCard(player, name) {
      return lib.inpile.includes(name) && player.countCards("hs") > 0;
    },
    filter(event, player) {
      if (!player.countCards("hs")) {
        return false;
      }
      for (const i of lib.inpile) {
        const type = get.type(i);
        if ((type == "basic" || type == "trick") && event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) {
          return true;
        }
        if (i == "sha") {
          for (const j of lib.inpile_nature) {
            if (event.filterCard(get.autoViewAs({ name: i, nature: j }, "unsure"), player, event)) {
              return true;
            }
          }
        }
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        const list = [];
        for (const i of lib.inpile) {
          if (event.type != "phase") {
            if (!event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) {
              continue;
            }
          }
          const type = get.type(i);
          if (type == "basic" || type == "trick") {
            list.push([type, "", i]);
          }
          if (i == "sha") {
            for (const j of lib.inpile_nature) {
              if (event.type != "phase") {
                if (!event.filterCard(get.autoViewAs({ name: i, nature: j }, "unsure"), player, event)) {
                  continue;
                }
              }
              list.push(["\u57FA\u672C", "", "sha", j]);
            }
          }
        }
        return ui.create.dialog("\u86CA\u60D1", [list, "vcard"]);
      },
      filter(button, player) {
        const evt = _status.event.getParent();
        return evt.filterCard({ name: button.link[2], nature: button.link[3] }, player, evt);
      },
      check(button) {
        const player = _status.event.player;
        const enemyNum = game.countPlayer(function(current) {
          return current != player && current.hp != 0 && (get.realAttitude || get.attitude)(current, player) < 0;
        });
        const card = { name: button.link[2], nature: button.link[3] };
        const val = _status.event.getParent().type == "phase" ? player.getUseValue(card) : 1;
        if (val <= 0) {
          return 0;
        }
        if (enemyNum) {
          if (!player.hasCard(function(cardx) {
            if (card.name == cardx.name) {
              if (card.name != "sha") {
                return true;
              }
              return get.is.sameNature(card, cardx);
            }
            return false;
          }, "hs")) {
            if (get.value(card, player, "raw") < 6) {
              return Math.sqrt(val) * (0.25 + Math.random() / 1.5);
            }
            if (enemyNum <= 2) {
              return Math.sqrt(val) / 1.5;
            }
            return 0;
          }
          return 3 * val;
        }
        return val;
      },
      backup(links, player) {
        return {
          filterCard(card, player2, target) {
            let result = true;
            const suit = card.suit, number = card.number;
            card.suit = "none";
            card.number = null;
            const mod = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
            if (mod != "unchanged") {
              result = mod;
            }
            card.suit = suit;
            card.number = number;
            return result;
          },
          selectCard: 1,
          position: "hs",
          ignoreMod: true,
          aiUse: Math.random(),
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            suit: "none",
            number: null
          },
          ai1(card) {
            const player2 = _status.event.player;
            const enemyNum = game.countPlayer(function(current) {
              return current != player2 && current.hp != 0 && (get.realAttitude || get.attitude)(current, player2) < 0;
            });
            const cardx = lib.skill.old_guhuo_backup.viewAs;
            if (enemyNum) {
              if (card.name == cardx.name && (card.name != "sha" || get.is.sameNature(card, cardx))) {
                return 2 + Math.random() * 3;
              } else if (lib.skill.old_guhuo_backup.aiUse < 0.5 && !player2.isDying()) {
                return 0;
              }
            }
            return 6 - get.value(card);
          },
          async precontent(event, trigger, player2) {
            player2.logSkill("old_guhuo");
            player2.addTempSkill("old_guhuo_guess");
            const [card] = event.result.cards;
            event.result.card.suit = get.suit(card);
            event.result.card.number = get.number(card);
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u505A" + get.translation(links[0][2]) + (_status.event.name == "chooseToRespond" ? "\u6253\u51FA" : "\u4F7F\u7528");
      }
    },
    ai: {
      save: true,
      respondSha: true,
      respondShan: true,
      fireAttack: true,
      skillTagFilter(player) {
        if (!player.countCards("hs")) {
          return false;
        }
      },
      threaten: 1.2,
      order: 8.1,
      result: {
        player: 1
      }
    },
    subSkill: {
      guess: {
        trigger: {
          player: ["useCardBefore", "respondBefore"]
        },
        forced: true,
        silent: true,
        popup: false,
        firstDo: true,
        charlotte: true,
        filter(event, player) {
          return event.skill && event.skill.indexOf("old_guhuo_") == 0;
        },
        async content(event, trigger, player) {
          event.fake = false;
          event.betrayer = [];
          const [card] = trigger.cards;
          if (card.name != trigger.card.name || card.name == "sha" && !get.is.sameNature(trigger.card, card)) {
            event.fake = true;
          }
          player.popup(trigger.card.name, "metal");
          const next = player.lose(card, ui.ordering);
          next.relatedEvent = trigger;
          await next;
          trigger.throw = false;
          trigger.skill = "old_guhuo_backup";
          game.log(player, "\u58F0\u660E", trigger.targets && trigger.targets.length ? "\u5BF9" : "", trigger.targets || "", trigger.name == "useCard" ? "\u4F7F\u7528" : "\u6253\u51FA", trigger.card);
          event.prompt = get.translation(player) + "\u58F0\u660E" + (trigger.targets && trigger.targets.length ? "\u5BF9" + get.translation(trigger.targets) : "") + (trigger.name == "useCard" ? "\u4F7F\u7528" : "\u6253\u51FA") + (get.translation(trigger.card.nature) || "") + get.translation(trigger.card.name) + "\uFF0C\u662F\u5426\u8D28\u7591\uFF1F";
          event.targets = game.filterPlayer(function(current) {
            return current != player && current.hp != 0;
          }).sortBySeat(_status.currentPhase);
          game.broadcastAll(
            function(card2, player2) {
              _status.old_guhuoNode = card2.copy("thrown");
              if (lib.config.cardback_style != "default") {
                _status.old_guhuoNode.style.transitionProperty = "none";
                ui.refresh(_status.old_guhuoNode);
                _status.old_guhuoNode.classList.add("infohidden");
                ui.refresh(_status.old_guhuoNode);
                _status.old_guhuoNode.style.transitionProperty = "";
              } else {
                _status.old_guhuoNode.classList.add("infohidden");
              }
              _status.old_guhuoNode.style.transform = "perspective(600px) rotateY(180deg) translateX(0)";
              player2.$throwordered2(_status.old_guhuoNode);
            },
            trigger.cards[0],
            player
          );
          event.onEnd01 = function() {
            _status.old_guhuoNode.removeEventListener("webkitTransitionEnd", _status.event.onEnd01);
            setTimeout(function() {
              _status.old_guhuoNode.style.transition = "all ease-in 0.3s";
              _status.old_guhuoNode.style.transform = "perspective(600px) rotateY(270deg)";
              const onEnd = function() {
                _status.old_guhuoNode.classList.remove("infohidden");
                _status.old_guhuoNode.style.transition = "all 0s";
                ui.refresh(_status.old_guhuoNode);
                _status.old_guhuoNode.style.transform = "perspective(600px) rotateY(-90deg)";
                ui.refresh(_status.old_guhuoNode);
                _status.old_guhuoNode.style.transition = "";
                ui.refresh(_status.old_guhuoNode);
                _status.old_guhuoNode.style.transform = "";
                _status.old_guhuoNode.removeEventListener("webkitTransitionEnd", onEnd);
              };
              _status.old_guhuoNode.listenTransition(onEnd);
            }, 300);
          };
          for (const target of event.targets) {
            const { links } = await target.chooseButton([event.prompt, [["reguhuo_ally", "reguhuo_betray"], "vcard"]], true).set("ai", function(button) {
              const player2 = _status.event.player;
              const evt = _status.event.getParent("old_guhuo_guess"), evtx = evt.getTrigger();
              if (!evt) {
                return Math.random();
              }
              const card2 = { name: evtx.card.name, nature: evtx.card.nature, isCard: true };
              const ally = button.link[2] == "reguhuo_ally";
              if (ally && (player2.hp <= 1 || get.attitude(player2, evt.player) >= 0)) {
                return 1.1;
              }
              if (!ally && get.attitude(player2, evt.player) < 0 && evtx.name == "useCard") {
                let eff = 0;
                const targetsx = evtx.targets || [];
                for (const target2 of targetsx) {
                  const isMe = target2 == evt.player;
                  eff += get.effect(target2, card2, evt.player, player2) / (isMe ? 1.5 : 1);
                }
                eff /= 1.5 * targetsx.length || 1;
                if (eff > 0) {
                  return 0;
                }
                if (eff < -7) {
                  return Math.random() + Math.pow(-(eff + 7) / 8, 2);
                }
                return Math.pow((get.value(card2, evt.player, "raw") - 4) / (eff == 0 ? 5 : 10), 2);
              }
              return Math.random();
            }).forResult();
            if (links[0][2] == "reguhuo_betray") {
              target.addExpose(0.2);
              game.log(target, "#y\u8D28\u7591");
              target.popup("\u8D28\u7591\uFF01", "fire");
              event.betrayer.add(target);
            } else {
              game.log(target, "#g\u4E0D\u8D28\u7591");
              target.popup("\u4E0D\u8D28\u7591", "wood");
            }
          }
          await game.delayx();
          game.broadcastAll(function(onEnd) {
            _status.event.onEnd01 = onEnd;
            if (_status.old_guhuoNode) {
              _status.old_guhuoNode.listenTransition(onEnd, 300);
            }
          }, event.onEnd01);
          await game.delay(2);
          if (!event.betrayer.length) {
            return;
          }
          if (event.fake) {
            event.betrayer.forEach((target) => target.popup("\u8D28\u7591\u6B63\u786E", "wood"));
            await game.asyncDraw(event.betrayer);
            game.log(player, "\u58F0\u660E\u7684", trigger.card, "\u4F5C\u5E9F\u4E86");
            trigger.cancel();
            trigger.getParent().goto(0);
            trigger.line = false;
            event.clearUI = true;
          } else {
            event.betrayer.forEach((target) => target.popup("\u8D28\u7591\u9519\u8BEF", "fire"));
            for (let target of event.betrayer) {
              await target.loseHp();
            }
            if (get.suit(card) != "heart") {
              game.log(player, "\u58F0\u660E\u7684", trigger.card, "\u4F5C\u5E9F\u4E86");
              trigger.cancel();
              trigger.getParent().goto(0);
              trigger.line = false;
              event.clearUI = true;
            }
          }
          await game.delay(2);
          if (event.clearUI) {
            game.broadcastAll(() => ui.clear());
          }
        }
      },
      cheated: {
        trigger: {
          player: "gainAfter",
          global: "loseAsyncAfter"
        },
        charlotte: true,
        forced: true,
        silent: true,
        popup: false,
        firstDo: true,
        onremove: true,
        filter(event, player) {
          if (event.getParent().name == "draw") {
            return true;
          }
          var cards2 = event.getg(player);
          if (!cards2.length) {
            return false;
          }
          return game.hasPlayer((current) => {
            if (current == player) {
              return false;
            }
            var evt = event.getl(current);
            if (evt && evt.cards && evt.cards.length) {
              return true;
            }
            return false;
          });
        },
        async content(event, trigger, player) {
          player.removeSkill("old_guhuo_cheated");
        }
      }
    }
  },
  old_zuilun: {
    audio: "xinfu_zuilun",
    subSkill: {
      e: {},
      h: {}
    },
    enable: "phaseUse",
    usable: 2,
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      var pos = "he";
      if (player.hasSkill("old_zuilun_h")) {
        pos = "e";
      }
      if (player.hasSkill("old_zuilun_e")) {
        pos = "h";
      }
      return target.countGainableCards(player, pos) > 0;
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = (_b = event.target) != null ? _b : (_a = event.targets) == null ? void 0 : _a[0];
      if (!target) {
        return;
      }
      let pos = "he";
      if (player.hasSkill("old_zuilun_h")) {
        pos = "e";
      }
      if (player.hasSkill("old_zuilun_e")) {
        pos = "h";
      }
      const result = await player.gainPlayerCard({
        target,
        position: pos,
        forced: true
      }).forResult();
      if (result.bool && result.cards && result.cards.length) {
        await target.draw();
        const originalPos = result.cards[0].original;
        if (originalPos === "h" || originalPos === "e") {
          player.addTempSkill("old_zuilun_" + originalPos, "phaseUseAfter");
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target: -1
      }
    }
  },
  old_fuyin: {
    audio: "xinfu_fuyin",
    mod: {
      targetEnabled(card, player, target) {
        if ((card.name == "juedou" || card.name == "sha" || card.name == "huogong") && player != target && player.countCards("h") >= target.countCards("h") && target.hasEmptySlot(2)) {
          return false;
        }
      }
    }
  },
  old_jijun: {
    marktext: "\u65B9",
    audio: "xinfu_jijun",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      var cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
    },
    enable: "phaseUse",
    filterCard: true,
    selectCard: [1, Infinity],
    allowChooseAll: true,
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    check(card) {
      var player = _status.event.player;
      if (36 - player.getExpansions("old_jijun").length <= player.countCards("h")) {
        return 1;
      }
      return 5 - get.value(card);
    },
    discard: false,
    lose: false,
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      await player.addToExpansion({
        cards: cards2,
        source: player,
        animate: "give",
        gaintag: ["old_jijun"]
      });
    },
    ai: {
      order: 1,
      result: {
        player: 1
      },
      combo: "old_fangtong"
    }
  },
  old_fangtong: {
    trigger: {
      player: "phaseJieshuBegin"
    },
    audio: "xinfu_fangtong",
    forced: true,
    skillAnimation: true,
    animationColor: "metal",
    filter(event, player) {
      return player.getExpansions("old_jijun").length > 35;
    },
    async content(event, trigger, player) {
      const winners = player.getFriends();
      game.over(player == game.me || winners.includes(game.me));
    },
    ai: {
      combo: "oldjijun"
    }
  },
  oldanxu: {
    enable: "phaseUse",
    usable: 1,
    multitarget: true,
    audio: 2,
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      var num = target.countCards("h");
      if (ui.selected.targets.length) {
        return num < ui.selected.targets[0].countCards("h");
      }
      var players = game.filterPlayer();
      for (var i = 0; i < players.length; i++) {
        if (num > players[i].countCards("h")) {
          return true;
        }
      }
      return false;
    },
    selectTarget: 2,
    async content(event, trigger, player) {
      var _a;
      const { targets } = event;
      let result;
      let gainner;
      let giver;
      if (targets[0].countCards("h") < targets[1].countCards("h")) {
        gainner = targets[0];
        giver = targets[1];
      } else {
        gainner = targets[1];
        giver = targets[0];
      }
      result = await gainner.gainPlayerCard({
        target: giver,
        position: "h",
        visible: true,
        forced: true
      }).forResult();
      if (result.bool && ((_a = result.links) == null ? void 0 : _a.length) && get.suit(result.links[0]) !== "spade") {
        await player.draw();
      }
    },
    ai: {
      order: 10.5,
      threaten: 2,
      result: {
        target(player, target) {
          var num = target.countCards("h");
          var att = get.attitude(player, target);
          if (ui.selected.targets.length == 0) {
            if (att > 0) {
              return -1;
            }
            var players = game.filterPlayer();
            for (var i = 0; i < players.length; i++) {
              var num2 = players[i].countCards("h");
              var att2 = get.attitude(player, players[i]);
              if (att2 >= 0 && num2 < num) {
                return -1;
              }
            }
            return 0;
          } else {
            return 1;
          }
        },
        player: 0.1
      }
    }
  },
  oldfaen: {
    audio: "faen",
    trigger: { global: ["turnOverAfter", "linkAfter"] },
    filter(event, player) {
      if (event.name == "link") {
        return event.player.isLinked();
      }
      return true;
    },
    check(event, player) {
      return get.attitude(player, event.player) > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await trigger.player.draw();
    },
    ai: {
      expose: 0.2
    },
    global: "faen_global"
  },
  oldxuanfeng: {
    audio: "xuanfeng",
    trigger: {
      player: ["loseAfter"],
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    filter(event, player) {
      var evt = event.getl(player);
      return evt && evt.es && evt.es.length > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt("oldxuanfeng"),
        filterTarget(card, player2, target) {
          if (target == player2) {
            return false;
          }
          return get.distance(player2, target) <= 1 || player2.canUse("sha", target, false);
        },
        ai(target) {
          if (get.distance(player, target) <= 1) {
            return get.damageEffect(target, player, player) * 2;
          } else {
            return get.effect(target, { name: "sha" }, player, player);
          }
        }
      }).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      const target = event.targets[0];
      const distance = get.distance(player, target);
      if (distance <= 1 && player.canUse("sha", target, false)) {
        const result = await player.chooseControl({
          controls: ["\u51FA\u6740", "\u9020\u6210\u4F24\u5BB3"],
          ai() {
            return "\u9020\u6210\u4F24\u5BB3";
          }
        }).forResult();
        if (result.control === "\u51FA\u6740") {
          await player.useCard({
            card: get.autoViewAs({ name: "sha", isCard: true }),
            targets: [target],
            addCount: false
          }).set("animate", false);
          await game.delay();
        } else {
          await target.damage();
        }
      } else if (distance <= 1) {
        await target.damage();
      } else {
        await player.useCard({
          card: get.autoViewAs({ name: "sha", isCard: true }),
          targets: [target],
          addCount: false
        }).set("animate", false);
        await game.delay();
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (get.type(card) == "equip") {
            return [1, 3];
          }
        }
      },
      reverseEquip: true,
      noe: true
    }
  }
};
const translates = {
  old_pot_dengai: "\u7262\u52BF\u9093\u827E",
  old_pot_dengai_prefix: "\u7262|\u52BF",
  old_zhangxingcai: "\u65E7\u5F20\u661F\u5F69",
  old_zhangxingcai_prefix: "\u65E7",
  old_xusheng: "\u65E7\u5F90\u76DB",
  old_xusheng_prefix: "\u65E7",
  old_lingtong: "\u65E7\u51CC\u7EDF",
  old_lingtong_prefix: "\u65E7",
  old_zhuran: "\u65E7\u6731\u7136",
  old_zhuran_prefix: "\u65E7",
  old_caoxiu: "\u65E7\u66F9\u4F11",
  old_caoxiu_prefix: "\u65E7",
  old_caozhen: "\u65E7\u66F9\u771F",
  old_caozhen_prefix: "\u65E7",
  old_maliang: "\u65E7\u9A6C\u826F",
  old_maliang_prefix: "\u65E7",
  old_chenqun: "\u65E7\u9648\u7FA4",
  old_chenqun_prefix: "\u65E7",
  old_zhuhuan: "\u65E7\u6731\u6853",
  old_zhuhuan_prefix: "\u65E7",
  old_zhuzhi: "\u65E7\u6731\u6CBB",
  old_zhuzhi_prefix: "\u65E7",
  old_zhugezhan: "\u65E7\u8BF8\u845B\u77BB",
  old_zhugezhan_prefix: "\u65E7",
  yuji: "\u65E7\u4E8E\u5409",
  yuji_prefix: "\u65E7",
  old_zhangfei: "\u65B0\u6740\u5F20\u98DE",
  old_zhangfei_prefix: "\u65B0\u6740",
  old_huatuo: "OL\u534E\u4F57",
  old_huatuo_prefix: "OL",
  old_guanyu: "\u65E7\u5173\u7FBD",
  old_guanyu_prefix: "\u65E7",
  ol_zhuran: "OL\u6731\u7136",
  ol_zhuran_prefix: "OL",
  old_fuhuanghou: "\u65E7\u4F0F\u5BFF",
  old_fuhuanghou_prefix: "\u65E7",
  old_caochong: "\u65E7\u66F9\u51B2",
  old_caochong_prefix: "\u65E7",
  old_guanqiujian: "\u65E7\u6BCC\u4E18\u4FED",
  old_guanqiujian_prefix: "\u65E7",
  old_wangyun: "\u65E7\u738B\u5141",
  old_wangyun_prefix: "\u65E7",
  old_zhaoyun: "\u65B0\u6740\u8D75\u4E91",
  old_zhaoyun_prefix: "\u65B0\u6740",
  ol_huaxiong: "\u65E7\u534E\u96C4",
  ol_huaxiong_prefix: "\u65E7",
  old_xiaoqiao: "\u65E7\u5C0F\u4E54",
  old_xiaoqiao_prefix: "\u65E7",
  old_wanglang: "\u65E7\u738B\u6717",
  old_wanglang_prefix: "\u65E7",
  old_wangyi: "\u65E7\u738B\u5F02",
  old_wangyi_prefix: "\u65E7",
  xin_yujin: "\u8282\u94BA\u4E8E\u7981",
  xin_yujin_prefix: "\u8282\u94BA",
  re_yujin: "\u6BC5\u91CD\u4E8E\u7981",
  re_yujin_prefix: "\u6BC5\u91CD",
  old_guhuo: "\u86CA\u60D1",
  old_guhuo_info: "\u4F60\u53EF\u4EE5\u6263\u7F6E\u4E00\u5F20\u624B\u724C\u5F53\u505A\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\u6216\u6253\u51FA\uFF0C\u4F53\u529B\u503C\u4E0D\u4E3A0\u7684\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u8D28\u7591\u3002\u7136\u540E\uFF0C\u82E5\u6709\u8D28\u7591\u7684\u89D2\u8272\uFF0C\u4F60\u5C55\u793A\u6B64\u724C\uFF1A\u82E5\u4E3A\u5047\uFF0C\u6B64\u724C\u4F5C\u5E9F\uFF0C\u8FD9\u4E9B\u89D2\u8272\u6478\u4E00\u5F20\u724C\uFF1B\u82E5\u4E3A\u771F\uFF0C\u8FD9\u4E9B\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u4E14\u82E5\u6B64\u724C\u4E0D\u4E3A\u2665\uFF0C\u6B64\u724C\u4F5C\u5E9F\u3002",
  old_guhuo_guess: "\u86CA\u60D1",
  old_jijun: "\u96C6\u519B",
  old_jijun_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u65B9\u201D\u3002",
  old_fangtong: "\u65B9\u7EDF",
  old_fangtong_info: "\u9501\u5B9A\u6280\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u201C\u65B9\u201D\u6570\u76EE\u4E0D\u5C0F\u4E8E36\uFF0C\u5219\u4EE5\u4F60\u7684\u9635\u8425\u80DC\u5229\u7ED3\u675F\u672C\u5C40\u6E38\u620F\u3002",
  old_zuilun: "\u7F6A\u8BBA",
  old_zuilun_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF08\u624B\u724C\u3001\u88C5\u5907\u533A\u5404\u4E00\u6B21\uFF09\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002",
  old_fuyin: "\u7236\u836B",
  old_fuyin_info: "\u9501\u5B9A\u6280\u3002\u82E5\u4F60\u7684\u88C5\u5907\u533A\u91CC\u6CA1\u6709\u9632\u5177\u724C\uFF0C\u4F60\u4E0D\u80FD\u6210\u4E3A\u624B\u724C\u6570\u4E0D\u5C0F\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u3001\u3010\u51B3\u6597\u3011\u6216\u3010\u706B\u653B\u3011\u7684\u76EE\u6807\u3002",
  oldanxu: "\u5B89\u6064",
  oldanxu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u624B\u724C\u6570\u4E0D\u76F8\u7B49\u7684\u4E24\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5176\u4E2D\u624B\u724C\u5C11\u7684\u89D2\u8272\u83B7\u5F97\u624B\u724C\u591A\u7684\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\u5E76\u5C55\u793A\u4E4B\uFF0C\u7136\u540E\u82E5\u6B64\u724C\u4E0D\u4E3A\u9ED1\u6843\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  oldfaen: "\u6CD5\u6069",
  oldfaen_info: "\u5F53\u4E00\u540D\u89D2\u8272\u7FFB\u9762\u6216\u6A2A\u7F6E\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u6478\u4E00\u5F20\u724C\u3002",
  oldxuanfeng: "\u65CB\u98CE",
  oldxuanfeng_info: "\u5F53\u4F60\u5931\u53BB\u88C5\u5907\u533A\u91CC\u7684\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1.\u89C6\u4E3A\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1B2.\u5BF9\u4E00\u540D\u8DDD\u79BB\u4E3A1\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  ol_yuanshu: "\u65E7\u8881\u672F",
  ol_yuanshu_prefix: "\u65E7",
  fazheng: "\u65E7\u6CD5\u6B63",
  fazheng_prefix: "\u65E7",
  junk_simayi: "\u65E7\u664B\u53F8\u9A6C\u61FF",
  junk_simayi_prefix: "\u65E7\u664B",
  madai: "\u65E7\u9A6C\u5CB1",
  madai_prefix: "\u65E7",
  old_yangzhi: "\u65E7\u6768\u82B7",
  old_yangzhi_prefix: "\u65E7",
  old_yangyan: "\u65E7\u6768\u8273",
  old_yangyan_prefix: "\u65E7",
  old_caorui: "\u65E7\u66F9\u53E1",
  old_caorui_prefix: "\u65E7",
  oldmingjian: "\u660E\u9274",
  oldmingjian_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u524D\uFF0C\u4F60\u53EF\u4EE5\u8DF3\u8FC7\u6B64\u9636\u6BB5\u5E76\u5C06\u6240\u6709\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u7ED3\u675F\u5F53\u524D\u56DE\u5408\uFF0C\u7136\u540E\u5176\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408\uFF08\u4EC5\u5305\u542B\u51FA\u724C\u9636\u6BB5\uFF09\u3002",
  old_handang: "\u65E7\u97E9\u5F53",
  old_handang_prefix: "\u65E7",
  oldgongji: "\u5F13\u9A91",
  oldgongji_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u505A\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA\u3002",
  oldjiefan: "\u89E3\u70E6",
  oldjiefan_info: "\u5F53\u4E00\u540D\u89D2\u8272A\u4E8E\u4F60\u7684\u56DE\u5408\u5916\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u5F53\u524D\u56DE\u5408\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002\u5F53\u6B64\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u89C6\u4E3A\u5BF9A\u4F7F\u7528\u4E00\u5F20\u3010\u6843\u3011\u3002",
  old_gaoshun: "\u65E7\u9AD8\u987A",
  old_gaoshun_prefix: "\u65E7",
  old_liubiao: "\u65E7\u5218\u8868",
  old_liubiao_prefix: "\u65E7",
  oldre_liubiao: "RE\u5218\u8868",
  oldre_liubiao_prefix: "RE",
  oldzishou: "\u81EA\u5B88",
  oldzishou_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u4F60\u53EF\u4EE4\u989D\u5B9A\u6478\u724C\u6570+X\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\uFF0C\u7136\u540E\u8DF3\u8FC7\u4E0B\u4E00\u4E2A\u51FA\u724C\u9636\u6BB5\u3002",
  old_huanghao: "\u65E7\u9EC4\u7693",
  old_huanghao_prefix: "\u65E7",
  oldqinqing: "\u5BDD\u60C5",
  oldqinqing_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5185\u542B\u6709\u4E3B\u516C\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u5F03\u7F6E\u8BE5\u89D2\u8272\u7684\u4E00\u5F20\u724C\uFF08\u65E0\u724C\u5219\u4E0D\u5F03\uFF09\uFF0C\u5E76\u4EE4\u5176\u6478\u4E00\u5F20\u724C\u3002\u82E5\u8BE5\u89D2\u8272\u7684\u624B\u724C\u6570\u5927\u4E8E\u4E3B\u516C\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  oldhuisheng: "\u8D3F\u751F",
  oldhuisheng_info: "\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u53D7\u5230\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u9020\u6210\u7684\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u89C2\u770B\u4F60\u4EFB\u610F\u6570\u91CF\u7684\u724C\u5E76\u4EE4\u5176\u9009\u62E9\u4E00\u9879\uFF1A1.\u83B7\u5F97\u8FD9\u4E9B\u724C\u4E2D\u7684\u4E00\u5F20\u5E76\u9632\u6B62\u6B64\u4F24\u5BB3\uFF1B2.\u5F03\u7F6E\u7B49\u91CF\u7684\u724C\u3002",
  old_dingfeng: "\u65E7\u4E01\u5949",
  old_dingfeng_prefix: "\u65E7",
  new_caoren: "\u65E7\u66F9\u4EC1",
  new_caoren_prefix: "\u65E7",
  old_liyan: "\u65E7\u674E\u4E25",
  old_liyan_prefix: "\u65E7",
  old_chendao: "\u65E7\u9648\u5230",
  old_chendao_prefix: "\u65E7",
  old_caocao: "\u65E7\u795E\u66F9\u64CD",
  old_caocao_prefix: "\u65E7\u795E",
  junkguixin: "\u5F52\u5FC3",
  junkguixin_info: "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u83B7\u5F97\u5269\u4F59\u6B66\u5C06\u724C\u5806\u7684\u6240\u6709\u4E3B\u516C\u6280\u7684\u5176\u4E2D\u4E00\u4E2A\u6280\u80FD\uFF1B\u2461\u66F4\u6539\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u52BF\u529B\u3002",
  old_caochun: "\u65E7\u66F9\u7EAF",
  old_caochun_prefix: "\u65E7",
  old_guanyinping: "\u65E7\u5173\u94F6\u5C4F",
  old_guanyinping_prefix: "\u65E7",
  panfeng: "\u65E7\u6F58\u51E4",
  panfeng_prefix: "\u65E7",
  old_shixie: "\u65E7\u58EB\u71EE",
  old_shixie_prefix: "\u65E7",
  old_wuyi: "\u65E7\u5434\u61FF",
  old_wuyi_prefix: "\u65E7",
  one_dc_sp_machao: "\u7262SP\u9A6C\u8D85",
  one_dc_sp_machao_prefix: "\u7262|SP",
  two_dc_sp_machao: "\u7262SP\u9A6C\u8D85",
  two_dc_sp_machao_prefix: "\u7262|SP",
  cx_majun: "\u4F20\u68B0\u9A6C\u94A7",
  cx_majun_ab: "\u7262\u9A6C\u94A7",
  cx_majun_prefix: "\u7262",
  qq_majun: "\u5947\u5DE7\u9A6C\u94A7",
  qq_majun_ab: "\u7262\u9A6C\u94A7",
  qq_majun_prefix: "\u7262",
  xj_peixiu: "\u7262\u88F4\u79C0",
  xj_peixiu_prefix: "\u7262",
  hr_wufu: "\u7262\u4F0D\u5B5A",
  hr_wufu_prefix: "\u7262",
  new_simayi: "\u7262\u795E\u53F8\u9A6C\u61FF",
  new_simayi_prefix: "\u7262|\u795E",
  junk_sunquan: "\u7262\u795E\u5B59\u6743",
  junk_sunquan_prefix: "\u7262|\u795E",
  ol_baosanniang: "\u7262\u9C8D\u4E09\u5A18",
  ol_baosanniang_prefix: "\u7262",
  x_yao_yuanshu: "\u7262\u723B\u8881\u672F",
  x_yao_yuanshu_prefix: "\u7262|\u723B",
  yao_yaoyi: "\u723B\u7591",
  yao_yaoyi_tag: "invisible",
  yao_yaoyi_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u8D77\u59CB\u624B\u724C\u80CC\u7F6E\u3002\u2461\u6BCF\u56DE\u5408\u6BCF\u79CD\u724C\u540D\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u80CC\u7F6E\u7684\u724C\u5F53\u4F5C\u4EFB\u610F\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\u6216\u6253\u51FA\u3002",
  yao_chenwei: "\u8C36\u7EAC",
  yao_chenwei_info: "\u8F6C\u6362\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u80CC\u7F6E\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\uFF0C\u9633\uFF1A\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u4F60\u7684\u4E00\u5F20\u624B\u724C\u7FFB\u9762\uFF1B\u9634\uFF1A\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u5E76\u5C06\u6B64\u724C\u80CC\u7F6E\u3002",
  sy_baosanniang: "\u624B\u6740\u7262\u9C8D\u4E09\u5A18",
  sy_baosanniang_prefix: "\u624B\u6740|\u7262",
  fx_baosanniang: "\u82B3\u8BB8\u9C8D\u4E09\u5A18",
  fx_baosanniang_ab: "\u624B\u6740\u7262\u9C8D\u4E09\u5A18",
  fx_baosanniang_prefix: "\u624B\u6740|\u7262",
  x_dc_zhangqiying: "\u65B0\u6740\u7262\u5F20\u742A\u745B",
  x_dc_zhangqiying_prefix: "\u65B0\u6740|\u7262",
  two_yj_puyuan: "\u7262SP\u84B2\u5143",
  two_yj_puyuan_prefix: "\u7262|SP",
  two_yj_tengjia: "\u7262\u85E4\u7532\u7537\u5B69",
  two_yj_tengjia_prefix: "\u7262",
  two_yj_hanbing: "\u7262\u5BD2\u51B0\u5251\u5C11\u5973",
  two_yj_hanbing_prefix: "\u7262",
  chegu: "\u5F7B\u9AA8",
  chegu_info: "\u4F60\u4E8E\u56DE\u5408\u5185\u4F7F\u7528\u975E\u88C5\u5907\u724C\u6307\u5B9A\u76EE\u6807\u65F6\uFF0C\u53EF\u4EE5\u53D6\u6D88\u6B64\u724C\u7684\u5168\u90E8\u76EE\u6807\u5E76\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u81F3\u591A[2]\u5F20\u724C\uFF1B2.\u5F03\u7F6E\u81F3\u591A[2]\u540D\u89D2\u8272\u5404\u4E00\u5F20\u724C\u3002\u7136\u540E\u82E5\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u989C\u8272\u6216\u7C7B\u578B\u5747\u76F8\u540C\uFF0C\u672C\u56DE\u5408\u6B64\u6280\u80FD[]\u4E2D\u7684\u6570\u503C\u5747+1\u3002",
  jianrou: "\u5251\u67D4",
  jianrou_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\uFF0C\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u724C\u5E76\u9632\u6B62\u6B64\u4F24\u5BB3\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u989C\u8272\u6216\u7C7B\u578B\u76F8\u540C\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u5E76\u4EE4\u6B64\u6280\u80FD\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7\u3002",
  cy_lingju: "\u4EC7\u6E0A\u7075\u96CE",
  cy_lingju_ab: "\u624B\u6740\u7262\u7075\u96CE",
  cy_lingju_prefix: "\u624B\u6740|\u7262",
  jiechou: "\u7AED\u96E0",
  jiechou_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u6709\u89D2\u8272\u5931\u53BB\u624B\u724C\u4E2D\u6700\u540E\u4E00\u5F20\u4F24\u5BB3\u724C\u540E\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3&nbsp\u2461\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\u3002",
  ciju: "\u523A\u8E3D",
  ciju_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE4\u5F53\u524D\u56DE\u5408\u89D2\u8272\u5C06\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650\u8C03\u6574\u4E3A0\uFF0C\u7136\u540E\u5176\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236\u76F4\u81F3\u5176\u4F7F\u7528\u4E86\u4E0D\u540C\u724C\u540D\u7684\u724C\u3002",
  chouyuan: "\u4EC7\u6E0A",
  chouyuan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u81F3\u591AX\u5F20\u724C\uFF08X\u4E3A\u6B63\u9762\u671D\u4E0A\u7684\u8EAB\u4EFD\u724C\u7C7B\u522B\u6570\uFF09\uFF0C\u7136\u540E\u5176\u4ECE\u5F03\u724C\u5806\u4E2D\u83B7\u5F97\u7B49\u91CF\u7684\u3010\u6740\u3011\u3002",
  yj_y_xunxu: "\u52D8\u5F8B\u8340\u52D6",
  yj_y_xunxu_prefix: "\u52D8\u5F8B",
  kanlv: "\u52D8\u5F8B",
  kanlv_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EAE\u51FA\u724C\u5806\u9876\u7684\u56DB\u5F20\u724C\u548C\u4F60\u7684\u624B\u724C\uFF0C\u7136\u540E\u4F60\u4F9D\u6B21\u6267\u884C\u4EE5\u4E0B\u4E24\u9879\uFF1A1.\u5C06\u5176\u4E2D\u56DB\u79CD\u82B1\u8272\u5404\u4E00\u5F20\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF1B2.\u4F60\u83B7\u5F97\u5176\u4F59\u724C\u3002",
  kanlv_append: `<span style="font-family: yuanli">\u5F53\u524D\u52D8\u5F8B\u4E3A\u8BBE\u8BA1\u5E08\u672C\u610F\u7248\u672C\uFF0C\u51D1\u4E0D\u9F50\u56DB\u8272\u76F4\u63A5\u62FF\u724C</span>`,
  yjshenwei: "\u614E\u5FAE",
  yjshenwei_info: "\u5F53\u4F60\u4F7F\u7528\u724C\u540E\uFF0C\u672C\u56DE\u5408\u4E0D\u80FD\u518D\u4F7F\u7528\u8BE5\u82B1\u8272\u7684\u724C\uFF0C\u82E5\u6B64\u724C\u6307\u5B9A\u4E86\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\uFF0C\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\uFF1B\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u3010\u6843\u3011\u65F6\uFF0C\u82E5\u6B64\u65F6\u4F60\u6CA1\u6709\u53EF\u4F7F\u7528\u7684\u724C\uFF0C\u4F60\u53EF\u5F03\u7F6E\u4E00\u79CD\u82B1\u8272\u7684\u624B\u724C\u89C6\u4E3A\u4F7F\u7528\u4E4B\uFF0C\u82E5\u6709\u89D2\u8272\u56E0\u6B64\u8131\u79BB\u6FD2\u6B7B\uFF0C\u6B64\u6280\u80FD\u672C\u8F6E\u5931\u6548\u3002"
};
const characterTitles = {
  //two_yj_hanbing: "",
  //two_yj_tengjia: "",
  old_pot_dengai: "\u52C7\u6C14\u9675\u4E91",
  yj_y_xunxu: "\u535A\u5F8B\u660E\u8BC6",
  cy_lingju: "\u60C5\u968F\u68A6\u901D",
  old_zhangxingcai: "\u5C06\u95E8\u7EA2\u5986",
  old_xusheng: "\u594B\u8EAB\u5FA1\u524D",
  old_lingtong: "\u8C6A\u60C5\u70C8\u80C6",
  old_zhuran: "\u7307\u4EAD\u4E4B\u6218",
  old_caoxiu: "\u4E0B\u8FA8\u626C\u5A01",
  old_caozhen: "\u971C\u96F7\u4E4B\u5A01",
  old_maliang: "\u767D\u7709\u667A\u58EB",
  old_chenqun: "\u52A8\u4ED7\u540D\u4E49",
  old_zhuhuan: "\u98DE\u5200\u5236\u654C",
  old_zhuzhi: "\u5B89\u56FD\u5C06\u519B",
  old_zhugezhan: "\u51B3\u6218\u9093\u827E",
  yuji: "\u592A\u5E73\u9053\u4EBA",
  old_zhangfei: "\u667A\u64D2\u4E25\u989C",
  old_huatuo: "\u836F\u575B\u5723\u624B",
  old_guanyu: "\u519B\u795E\u5C01\u4FAF",
  old_fuhuanghou: "\u5B64\u6CE8\u4E00\u63B7",
  old_caochong: "\u8D44\u4F18\u795E\u7AE5",
  old_guanqiujian: "\u653B\u7834\u4E1C\u5DDD",
  old_wangyun: "\u8FDE\u8BA1\u5C06\u6210",
  old_zhaoyun: "\u6B66\u52A8\u4E7E\u5764",
  ol_huaxiong: "\u9B54\u5C06",
  old_xiaoqiao: "\u82B1\u597D\u6708\u5706",
  old_wanglang: "\u9AA7\u9F99\u5FA1\u5B87",
  old_wangyi: "\u51B3\u610F\u7684\u5DFE\u5E3C",
  xin_yujin: "\u8BA8\u66B4\u575A\u5792",
  re_yujin: "\u575A\u6BC5\u679C\u6562",
  ol_yuanshu: "\u89C1\u73BA\u5FC3\u60A6",
  fazheng: "\u8700\u6C49\u7684\u8F85\u7FFC",
  junk_simayi: "\u4E09\u72FC\u541E\u9B4F",
  //这个其实是神司马懿的皮肤
  madai: "\u5E73\u5317\u5C06\u519B",
  old_yangzhi: "\u598D\u82B7\u8273\u8D28",
  old_yangyan: "\u598D\u82B7\u8273\u8D28",
  old_caorui: "\u52E4\u4E8E\u671D\u653F",
  old_handang: "\u51A0\u519B\u592A\u5B88",
  old_gaoshun: "\u653B\u65E0\u4E0D\u514B",
  old_liubiao: "\u8DE8\u8E48\u6C49\u5357",
  oldre_liubiao: "\u5916\u5BBD\u5185\u5FCC",
  old_huanghao: "\u6043\u6743\u8D2A\u8D3F",
  old_dingfeng: "\u6E05\u4FA7\u91CD\u81E3",
  new_caoren: "\u795E\u52C7\u53EF\u64BC",
  old_liyan: "\u7763\u8FD0\u7CAE\u8349",
  old_chendao: "\u767D\u6BE6\u7EDF\u9886",
  old_caocao: "\u631F\u6C49\u4E34\u8BF8\u590F",
  old_caochun: "\u957F\u5742\u8D25\u5907",
  old_guanyinping: "\u5C06\u95E8\u864E\u5973",
  panfeng: "\u8054\u519B\u4E0A\u5C06",
  old_shixie: "\u96C4\u957F\u4E00\u5DDE",
  old_wuyi: "\u9AD8\u6602\u679C\u52B2",
  one_dc_sp_machao: "\u6775\u67AA\u6467\u654C",
  two_dc_sp_machao: "\u54AC\u7259\u5207\u9F7F",
  cx_majun: "\u540D\u5DE7\u5929\u4E0B",
  qq_majun: "\u540D\u5DE7\u5929\u4E0B",
  xj_peixiu: "\u7384\u9759\u5B88\u771F",
  hr_wufu: "\u5FE0\u8679\u8D2F\u65E5",
  new_simayi: "\u6743\u63A7\u4E09\u52BF",
  junk_sunquan: "\u5386\u6218\u5E74\u517D",
  //这个是标孙权的皮肤
  ol_baosanniang: "\u7FE9\u82E5\u6E38\u51E4",
  old_manchong: "\u4E25\u5211\u5CFB\u6CD5",
  old_yj_jushou: "\u732E\u7B56\u4E0D\u7EDD"
};
const characterIntro = {};
const characterFilters = {};
const dynamicTranslates = {
  chegu(player, skill) {
    const info = lib.translate[`${skill}_info`], num = 2 + player.countMark(`${skill}_effect`);
    return info.replaceAll("[2]", `[${num}]`);
  },
  yao_chenwei(player, skill) {
    const bool = player.storage[skill];
    let str1 = "\u9633\uFF1A\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u4F60\u7684\u4E00\u5F20\u624B\u724C\u7FFB\u9762";
    let str2 = "\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u5E76\u5C06\u6B64\u724C\u80CC\u7F6E";
    if (bool) {
      str2 = `<span class="bluetext">${str2}</span>`;
    } else {
      str1 = `<span class="firetext">${str1}</span>`;
    }
    return `\u8F6C\u6362\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u80CC\u7F6E\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\uFF0C${str1}\uFF1B\u9634\uFF1A${str2}\u3002`;
  }
};
const voices = {
  "#jiechou1": "\u6740\u4E86\u4F60\uFF0C\u5C31\u662F\u6211\u6B64\u751F\u7684\u4EF7\u503C\u3002",
  "#jiechou2": "\u8840\u6D77\u4E4B\u6DF1\uFF0C\u65E0\u8FB9\u4E4B\u75DB\u3002",
  "#jiechou3": "\u6211\u7684\u8FC7\u5F80\uFF0C\u65E9\u5DF2\u6C89\u5165\u8840\u6D77\u3002",
  "#jiechou4": "\u5FC3\u5DF2\u7AED\uFF0C\u8EAB\u5F92\u4F5C\u56F0\u517D\u4E4B\u4E89\u3002",
  "#chouyuan1": "\u6B64\u751F\u6EBA\u4E8E\u4EC7\u6D77\uFF0C\u4E07\u822C\u518D\u96BE\u7531\u6211\u3002",
  "#chouyuan2": "\u4ECE\u6211\u51FA\u751F\u4E4B\u65F6\uFF0C\u8FD9\u4E00\u5207\u4FBF\u5DF2\u7136\u5B9A\u4E0B\u3002",
  "#ciju1": "\u4ECA\u65E5\u4E4B\u540E\uFF0C\u4F60\u6211\u5919\u6028\u4E24\u6E05\u3002",
  "#ciju2": "\u6614\u65E5\u4E4B\u4EC7\uFF0C\u5F53\u6709\u4ECA\u65E5\u4E4B\u679C\u3002",
  "#cy_lingju:die": "\u65E9\u95FB\u51A4\u51A4\u76F8\u62A5\uFF0C\u65B9\u77E5\u6094\u6068\u96BE\u6D88\u3002",
  "#kuangfu1": "\u8FD9\u5BB6\u4F19\u8FD8\u662F\u7ED9\u6211\u7528\u5427\uFF01",
  "#kuangfu2": "\u543E\u4E43\u4E0A\u5C06\u6F58\u51E4\uFF0C\u53EF\u65A9\u534E\u96C4\uFF01",
  "#panfeng:die": "\u6F58\u51E4\u53C8\u88AB\u534E\u96C4\u65A9\u5566\u2026\u2026",
  "#new_reyaowu_ol_huaxiong1": "\u522B\u5F97\u610F\u7684\u592A\u65E9\u3002",
  "#new_reyaowu_ol_huaxiong2": "\u9EC4\u6BDB\u5C0F\u513F\uFF0C\u5C31\u8FD9\u4E24\u4E0B\u5B50\u5417\uFF1F",
  "#chulao1": "\u75C5\u5165\u818F\u8093\uFF0C\u9700\u4E0B\u731B\u836F\u3002",
  "#chulao2": "\u75C5\u53BB\uFF0C\u5982\u62BD\u4E1D\u3002",
  "#leiji1": "\u96F7\u516C\u52A9\u6211\uFF01",
  "#leiji2": "\u4EE5\u6211\u4E4B\u771F\u6C14\uFF0C\u5408\u5929\u5730\u4E4B\u9020\u5316\uFF01",
  "#guidao1": "\u54FC\u54FC\u54FC\u54FC~",
  "#guidao2": "\u5929\u4E0B\u5927\u52BF\uFF0C\u4E3A\u6211\u6240\u63A7\u3002",
  "#kuanggu1": "\u6211\u4F1A\u6015\u4F60\u5417\uFF01",
  "#kuanggu2": "\u771F\u662F\u7F8E\u5473\u554A\uFF01",
  "#duanliang11": "\u622A\u5176\u6E90\uFF0C\u65AD\u5176\u7CAE\uFF0C\u8D3C\u53EF\u64D2\u4E5F\u3002",
  "#duanliang12": "\u4EBA\u662F\u94C1\uFF0C\u996D\u662F\u94A2\u3002",
  "#liegong1": "\u767E\u6B65\u7A7F\u6768\uFF01",
  "#liegong2": "\u4E2D\uFF01",
  "#xiemu1": "\u66B4\u623E\u4E4B\u6C14\uFF0C\u4F24\u4EBA\u5BB3\u5DF1\u3002",
  "#xiemu2": "\u4F11\u8981\u518D\u8D77\u6218\u4E8B\uFF01",
  "#naman1": "\u6162\u7740\uFF0C\u8BA9\u6211\u6765\uFF01",
  "#naman2": "\u5F03\u6697\u6295\u660E\uFF0C\u5149\u8000\u95E8\u6963\u3002",
  "#old_maliang:die": "\u7687\u53D4\u4E3A\u4F55\u4E0D\u542C\u6211\u4E4B\u8A00\uFF1F",
  "#youdi1": "\u65E0\u540D\u5C0F\u5352\uFF0C\u53EF\u6562\u518D\u524D\u8FDB\u4E00\u6B65\uFF01",
  "#youdi2": "\u4E88\u4EE5\u5C0F\u5229\uFF0C\u5FC5\u6709\u5927\u83B7\u3002",
  "#old_zhuhuan:die": "\u8FD9\u5DCD\u5DCD\u5DE8\u57CE\uFF0C\u543E\u7ADF\u65E0\u529B\u64BC\u52A8\u2026\u2026",
  "#xinzhan1": "\u543E\u901A\u6653\u5175\u6CD5\uFF0C\u4E16\u4EBA\u7686\u77E5\u3002",
  "#xinzhan2": "\u7528\u5175\u4E4B\u9053\uFF0C\u653B\u5FC3\u4E3A\u4E0A\u3002",
  "#huilei1": "\u4E1E\u76F8\u89C6\u67D0\u5982\u5B50\uFF0C\u67D0\u4EE5\u4E1E\u76F8\u4E3A\u7236\u3002",
  "#huilei2": "\u8C21\u613F\u4EE5\u6B7B\u5B89\u5927\u5C40\u3002",
  "#oldzhenlie1": "\u6211\uFF0C\u7EDD\u4E0D\u5C48\u670D\uFF01",
  "#oldzhenlie2": "\u4F11\u8981\u5C0F\u770B\u5987\u4EBA\u5FD7\u6C14\uFF01",
  "#oldmiji1": "\u6211\u5C06\u5C3D\u6211\u6240\u80FD\uFF01",
  "#oldmiji2": "\u5947\u8C0B\uFF0C\u53EA\u5728\u7EDD\u5883\u4E2D\u8BDE\u751F\uFF01",
  "#old_wangyi:die": "\u5FE0\u4E49\u5DF2\u5C3D\uFF0C\u6B7B\u53C8\u4F55\u59A8\uFF1F",
  "#oldqianxi1": "\u4F24\u5176\u5341\u6307\uFF0C\u4E0D\u5982\u65AD\u5176\u4E00\u6307\uFF01",
  "#oldqianxi2": "\u65A9\u8349\u9664\u6839\uFF0C\u9664\u6076\u52A1\u5C3D\uFF01",
  "#madai:die": "\u53CD\u9AA8\u8D3C\u5DF2\u9664\uFF0C\u4E1E\u76F8\u653E\u5FC3\u2026\u2026",
  "#mengjin1": "\u4F60\uFF0C\u53EF\u6562\u6321\u6211\uFF1F",
  "#mengjin2": "\u6211\u8981\u6740\u4F60\u4EEC\u4E2A\u7247\u7532\u4E0D\u7559\uFF01",
  "#pangde:die": "\u56DB\u9762\u90FD\u662F\u6C34\uFF0C\u6211\u547D\u4F11\u77E3\u2026\u2026",
  "#enyuan1": "\u6EF4\u6C34\u4E4B\u6069\uFF0C\u6D8C\u6CC9\u4EE5\u62A5\u3002",
  "#enyuan2": "\u5F97\u4EBA\u6069\u679C\u5343\u5E74\u8BB0\u3002",
  "#enyuan3": "\u775A\u7726\u4E4B\u6028\uFF0C\u65E0\u4E0D\u62A5\u590D\u3002",
  "#enyuan4": "\u8C01\u6562\u5F97\u7F6A\u6211\uFF1F",
  "#xuanhuo1": "\u7ED9\u4F60\u7684\uFF0C\u5341\u500D\u5949\u8FD8\u7ED9\u6211\u3002",
  "#xuanhuo2": "\u91CD\u7528\u8BB8\u9756\uFF0C\u4EE5\u7729\u8FDC\u8FD1\u3002",
  "#fazheng:die": "\u8700\u7FFC\u65E2\u6298\uFF0C\u8700\u6C49\u54C0\u77E3\u2026\u2026",
  "#yizhong1": "\u4E0D\u5148\u4E3A\u5907\uFF0C\u4F55\u4EE5\u5F85\u654C\uFF1F",
  "#yizhong2": "\u7A33\u91CD\u884C\u519B\uFF0C\u767E\u6218\u4E0D\u6B86\uFF01",
  "#xin_yujin:die": "\u5443\uFF0C\u665A\u8282\u4E0D\u4FDD\u2026\u2026",
  "#xiahouyuan:die": "\u7ADF\u7136\u2026\u2026\u6BD4\u6211\u8FD8\u2026\u2026\u5FEB\u2026\u2026",
  "#weiyan:die": "\u8C01\u6562\u6740\u6211\uFF1F\uFF01\u5443\u554A\u2026\u2026",
  "#xuhuang:die": "\u4E00\u987F\u4E0D\u5403\uFF0C\u997F\u5F97\u614C\u2026\u2026",
  "#huangtian2_zhangjiao1": "\u5C81\u5728\u7532\u5B50\uFF0C\u5929\u4E0B\u5927\u5409\uFF01",
  "#huangtian2_zhangjiao2": "\u82CD\u5929\u5DF2\u6B7B\uFF0C\u9EC4\u5929\u5F53\u7ACB\uFF01",
  "#zhangjiao:die": "\u9EC4\u5929\uFF0C\u4E5F\u6B7B\u4E86\u2026\u2026",
  "#wuyan1": "\u5509\uFF0C\u4E00\u5207\u5C3D\u5728\u4E0D\u8A00\u4E2D\u3002",
  "#wuyan2": "\u5618\uFF0C\u8A00\u591A\u5FC5\u5931\u554A\u3002",
  "#jujian1": "\u5C06\u519B\u5C82\u613F\u6293\u724C\u4E4E\uFF1F",
  "#jujian2": "\u6211\u770B\u597D\u4F60\uFF01",
  "#xushu:die": "\u5A18\u2026\u2026\u5B69\u513F\u4E0D\u5B5D\u2026\u2026\u5411\u60A8\u2026\u2026\u8BF7\u7F6A\u2026\u2026",
  "#old_guhuo1": "\u4F60\u4FE1\u5417\uFF1F",
  "#old_guhuo2": "\u731C\u731C\u770B\u54EA~",
  "#yuji:die": "\u7ADF\u7136\u2026\u2026\u88AB\u731C\u5230\u4E86\u2026\u2026",
  "#old_fuhun1": "\u5450\u558A\u7834\u654C\uFF0C\u9510\u4E0D\u53EF\u6321\uFF01",
  "#old_fuhun2": "\u5339\u592B\u4E4B\u52C7\uFF0C\u63D2\u6807\u5356\u9996\uFF01",
  "#wusheng_old_guanzhang": "\u6B66\u5723\u4E4B\u540D\uFF0C\u5A01\u9707\u534E\u590F\uFF01",
  "#paoxiao_old_guanzhang": "\u6740\u5440\uFF01",
  "#old_guanzhang:die": "\u7236\u4EB2\uFF0C\u6211\u6765\u4E86\u2026\u2026",
  "#huangzhong:die": "\u4E0D\u5F97\u4E0D\u670D\u8001\u5566~"
};
const characterSort = {
  old_standard: ["ol_yuanshu"],
  old_shenhua: ["old_caocao", "yuji", "zhangjiao", "old_zhugezhan", "old_guanqiujian", "xiahouyuan", "weiyan", "old_xiaoqiao", "pangde", "xuhuang", "huangzhong", "new_caoren", "old_chendao"],
  old_refresh: ["old_zhangfei", "old_huatuo", "old_zhaoyun", "ol_huaxiong", "old_guanyu"],
  old_yijiang1: ["masu", "xushu", "xin_yujin", "old_xusheng", "old_lingtong", "fazheng", "old_gaoshun", "re_yujin"],
  old_yijiang2: ["old_zhonghui", "madai", "old_handang", "old_liubiao", "oldre_liubiao", "old_guanzhang", "old_wangyi"],
  old_yijiang3: ["liru", "old_zhuran", "old_fuhuanghou", "old_caochong"],
  old_yijiang4: ["old_caozhen", "old_chenqun", "old_zhuhuan", "old_caorui", "old_wuyi"],
  old_yijiang5: ["old_caoxiu", "old_zhuzhi"],
  old_yijiang67: ["old_huanghao", "old_liyan"],
  old_sp: ["old_shixie", "panfeng", "old_wanglang", "old_maliang", "old_zhangxingcai", "old_wangyun", "old_dingfeng", "old_guanyinping"],
  old_online: ["junk_simayi", "old_yangyan", "old_yangzhi", "junk_sunquan", "ol_baosanniang"],
  old_decade: ["two_yj_hanbing", "two_yj_tengjia", "x_yao_yuanshu", "hr_wufu", "xj_peixiu", "qq_majun", "cx_majun", "one_dc_sp_machao", "two_dc_sp_machao", "x_dc_zhangqiying", "two_yj_puyuan", "yj_y_xunxu"],
  old_mobile: ["old_caochun", "new_simayi", "fx_baosanniang", "sy_baosanniang", "cy_lingju", "old_pot_dengai"]
};
const characterSortTranslate = {
  old_standard: "\u6807\u51C6\u5305",
  old_shenhua: "\u795E\u8BDD\u518D\u4E34",
  old_refresh: "\u754C\u9650\u7A81\u7834",
  old_yijiang1: "\u4E00\u5C06\u6210\u540D2011",
  old_yijiang2: "\u4E00\u5C06\u6210\u540D2012",
  old_yijiang3: "\u4E00\u5C06\u6210\u540D2013",
  old_yijiang4: "\u4E00\u5C06\u6210\u540D2014",
  old_yijiang5: "\u4E00\u5C06\u6210\u540D2015",
  old_yijiang67: "\u539F\u521B\u8BBE\u8BA1",
  old_sp: "SP",
  old_online: "Online",
  old_decade: "\u5341\u5468\u5E74",
  old_mobile: "\u79FB\u52A8\u7248"
};
game.import("character", function() {
  return {
    name: "old",
    connect: true,
    character: { ...characters },
    characterSort: {
      old: characterSort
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
