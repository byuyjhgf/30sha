import { game, get, lib, _status, ui } from "noname";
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
const cards = {
  xumou_jsrg: {
    type: "special_delay",
    allowDuplicate: true,
    blankCard: true,
    fullimage: true,
    wuxieable: false,
    async effect(event, trigger, player) {
      const card = get.autoViewAs(event.cards[0]);
      card.storage.xumou_jsrg = true;
      const result = await player.chooseUseTarget(card, event.cards, `\u84C4\u8C0B:\u662F\u5426\u4F7F\u7528${get.translation(card)}\uFF1F`, `\u8BF7\u9009\u62E9\u8981\u4F7F\u7528\u7684\u76EE\u6807\u3002\u82E5\u4E0D\u4F7F\u7528\u6B64\u724C\uFF0C\u5219\u5224\u5B9A\u533A\u5185\u7684\u6240\u6709"\u84C4\u8C0B"\u724C\u90FD\u5C06\u88AB\u7F6E\u5165\u5F03\u724C\u5806\u3002`).forResult();
      if (!result.bool) {
        const cards2 = player.getCards("j", (card2) => (card2.viewAs || card2.name) == "xumou_jsrg");
        if (cards2.length > 0) {
          await player.loseToDiscardpile(cards2);
        }
      } else {
        player.addTempSkill("xumou_jsrg_temp", "phaseChange");
        player.markAuto("xumou_jsrg_temp", [event.cards[0].name]);
      }
    }
  },
  ying: {
    audio: true,
    fullskin: true,
    type: "basic",
    cardcolor: "spade",
    enable: false,
    destroy: "discardPile",
    getYing(count) {
      var cards2 = [];
      if (typeof count != "number") {
        count = 1;
      }
      while (count--) {
        let card = game.createCard("ying", "spade", 1);
        cards2.push(card);
      }
      return cards2;
    },
    ai: {
      basic: {
        useful: 0,
        value: 0
      }
    }
  }
};
const pinyins = {};
const skills = {
  //江山如故·衰
  //张举
  jsrgqiluan: {
    usable: 2,
    enable: "chooseToUse",
    hiddenCard(player, name) {
      return (name === "sha" || name === "shan") && (player.getStat("skill").jsrgqiluan || 0) < 2 && player.countCards("he") > 0;
    },
    filter(event, player) {
      return (event.filterCard({ name: "sha", isCard: true }, player, event) || event.filterCard({ name: "shan", isCard: true }, player, event)) && player.hasCard((card) => lib.filter.cardDiscardable(card, player, "jsrgqiluan"));
    },
    chooseButton: {
      dialog(event, player) {
        const vcards = [];
        if (event.filterCard({ name: "sha", isCard: true }, player, event)) {
          vcards.push("sha");
        }
        if (event.filterCard({ name: "shan", isCard: true }, player, event)) {
          vcards.push("shan");
        }
        return ui.create.dialog("\u8D77\u4E71", [vcards, "vcard"], "hidden");
      },
      backup(links, player) {
        return {
          viewAs: { name: links[0][2], isCard: true },
          filterCard: () => false,
          selectCard: -1,
          popname: true,
          log: false,
          async precontent(event, trigger, player2) {
            const stat = player2.getStat("skill");
            if (!stat.jsrgqiluan) {
              stat.jsrgqiluan = 0;
            }
            stat.jsrgqiluan++;
            const evt = event.getParent();
            player2.logSkill("jsrgqiluan");
            const { cards: cards2, targets } = await player2.chooseCardTarget({
              prompt: "\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u5E76\u9009\u62E9\u7B49\u91CF\u89D2\u8272",
              position: "he",
              filterCard: (card) => lib.filter.cardDiscardable(card, get.player(), "jsrgqiluan"),
              filterTarget: lib.filter.notMe,
              selectCard: [1, Infinity],
              selectTarget: [1, Infinity],
              filterOk() {
                return ui.selected.cards.length === ui.selected.targets.length;
              },
              forced: true
            }).forResult();
            player2.line(targets);
            targets.sortBySeat();
            const cardsNum = cards2.length;
            await player2.discard(cards2);
            let hasSomeoneUsed = false;
            for (const target of targets) {
              const cardName = event.result.card.name;
              const chooseToRespondEvent = target.chooseToRespond("\u662F\u5426\u66FF" + get.translation(player2) + "\u6253\u51FA\u4E00\u5F20" + get.translation(cardName) + "\uFF1F", { name: cardName });
              chooseToRespondEvent.set("ai", () => {
                const event2 = _status.event;
                return get.attitude(event2.player, event2.source) - 2;
              });
              chooseToRespondEvent.set("source", player2);
              chooseToRespondEvent.set("skillwarn", "\u66FF" + get.translation(player2) + "\u6253\u51FA\u4E00\u5F20" + get.translation(cardName));
              chooseToRespondEvent.noOrdering = true;
              chooseToRespondEvent.autochoose = cardName === "sha" ? lib.filter.autoRespondSha : lib.filter.autoRespondShan;
              const { bool, card, cards: cards3 } = await chooseToRespondEvent.forResult();
              if (bool) {
                hasSomeoneUsed = true;
                event.result.card = card;
                event.result.cards = cards3;
                event.result._apply_args = {
                  throw: false,
                  addSkillCount: false
                };
                target.addExpose(0.2);
                await player2.draw(cardsNum);
                break;
              }
            }
            if (!hasSomeoneUsed) {
              evt.goto(0);
            }
          }
        };
      },
      prompt(links, player) {
        return `\u8BF7\u9009\u62E9\u3010${get.translation(links[0][2])}\u3011\u7684\u76EE\u6807`;
      }
    }
    //技能收益太低，不写AI了
  },
  jsrgxiangjia: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.getEquips(1).length > 0;
    },
    viewAs: {
      name: "jiedao",
      isCard: true
    },
    filterCard: () => false,
    selectCard: -1,
    onuse(result, player) {
      player.addTempSkill("jsrgxiangjia_effect");
    },
    //技能收益太低，先不写AI了
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          const card = get.autoViewAs({ name: "jiedao", isCard: true });
          return event.skill === "jsrgxiangjia" && event.targets.some((current) => {
            return current.isIn() && current.canUse(card, player);
          });
        },
        popup: false,
        async content(event, trigger, player) {
          const card = get.autoViewAs({ name: "jiedao", isCard: true });
          for (const target of trigger.targets) {
            if (target.isIn() && target.canUse(card, player)) {
              const result = await target.chooseTarget(`\u662F\u5426\u5BF9${get.translation(player)}\u4F7F\u7528\u3010\u501F\u5200\u6740\u4EBA\u3011\uFF1F`, `\u64CD\u4F5C\u63D0\u793A\uFF1A\u76F4\u63A5\u9009\u62E9${get.translation(player)}\u4F7F\u7528\u3010\u6740\u3011\u7684\u76EE\u6807\u89D2\u8272`, (card2, player2, target2) => {
                const source = get.event().source;
                return lib.card.jiedao.filterAddedTarget(card2, player2, target2, source);
              }).set("source", player).set("ai", (target2) => {
                const player2 = get.player(), card2 = get.autoViewAs({ name: "jiedao", isCard: true });
                const source = get.event().source;
                let eff = get.effect(source, card2, player2, player2);
                _status.event.preTarget = source;
                eff += get.effect(target2, card2, player2, player2);
                delete _status.event.preTarget;
                return eff;
              }).forResult();
              if (result.bool) {
                await target.useCard(get.autoViewAs({ name: "jiedao", isCard: true }), [player, result.targets[0]]);
              }
            }
          }
        }
      }
    }
  },
  //陈蕃
  jsrggangfen: {
    trigger: { global: "useCardToPlayer" },
    filter(event, player) {
      if (event.card.name !== "sha") {
        return false;
      }
      if (event.player === player || event.player.countCards("h") <= player.countCards("h")) {
        return false;
      }
      return !event.targets.includes(player) && lib.filter.targetEnabled(event.card, event.player, player);
    },
    logTarget: "player",
    prompt2(event, player) {
      return `\u4F60\u53EF\u4EE5\u6210\u4E3A\u8BE5\u89D2\u8272\u4F7F\u7528\u7684${get.translation(event.card)}\u7684\u989D\u5916\u76EE\u6807\uFF0C\u5E76\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u4E5F\u9009\u62E9\u662F\u5426\u6210\u4E3A\u6B64\u724C\u7684\u76EE\u6807\u3002\u7136\u540E\u8BE5\u89D2\u8272\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u82E5\u5176\u4E2D\u7684\u9ED1\u8272\u724C\u6570\u91CF\u5C0F\u4E8E\u6B64\u724C\u76EE\u6807\u6570\uFF0C\u5219\u6B64\u724C\u65E0\u6548\u3002`;
    },
    check(event, player) {
      if (event.targets.reduce((p, c) => {
        return p + get.effect(c, event.card, event.player, player);
      }, 0) >= 0) {
        return false;
      }
      return game.countPlayer((current) => event.targets.includes(current) || get.attitude(current, player) > 0) > event.player.countCards("h");
    },
    async content(event, trigger, player) {
      trigger.targets.add(player);
      const source = trigger.player;
      const targets = game.filterPlayer((current) => {
        return current !== player && current !== source && !trigger.targets.includes(current) && lib.filter.targetEnabled(trigger.card, source, current);
      }).sortBySeat();
      for (const target of targets) {
        const { bool } = await target.chooseBool(`\u662F\u5426\u4E5F\u6210\u4E3A${get.translation(trigger.card)}\u7684\u76EE\u6807\uFF1F`, `\u82E5\u6700\u7EC8\u76EE\u6807\u6570\u5927\u4E8E${get.translation(source)}\u624B\u724C\u4E2D\u7684\u9ED1\u8272\u724C\u6570\uFF0C\u5219\u6B64\u724C\u65E0\u6548\u3002`).set("ai", () => get.event().choice).set(
          "choice",
          (() => {
            if (get.attitude(target, player) < 0) {
              return false;
            }
            return game.countPlayer((current) => trigger.targets.includes(current) || get.attitude(current, player) > 0) > trigger.player.countCards("h");
          })()
        ).forResult();
        if (bool) {
          target.addExpose(0.15);
          target.chat("\u6211\u4E5F\u4E0A\uFF01");
          target.line(source);
          trigger.targets.add(target);
          game.log(target, "\u4E5F\u6210\u4E3A\u4E86", trigger.card, "\u7684\u76EE\u6807");
          await game.delayx();
        }
      }
      await source.showHandcards();
      const blackNum = source.countCards("h", (card) => get.color(card, source) === "black");
      if (blackNum < trigger.targets.length) {
        trigger.getParent().all_excluded = true;
        trigger.targets.length = 0;
        trigger.untrigger();
      }
    },
    ai: {
      expose: 0.2,
      threaten: 4.5
    }
  },
  jsrgdangren: {
    zhuanhuanji: true,
    enable: "chooseToUse",
    filter(event, player) {
      if (player.storage.jsrgdangren) {
        return false;
      }
      const card = get.autoViewAs({ name: "tao", isCard: true });
      return event.filterCard(card, player, event) && event.filterTarget(card, player, player);
    },
    viewAs: { name: "tao", isCard: true },
    filterTarget(card, player, target) {
      return target === player;
    },
    selectTarget: -1,
    filterCard() {
      return false;
    },
    selectCard: -1,
    check() {
      const player = get.player();
      if (player.isDying()) {
        return true;
      }
      return game.countPlayer((current) => {
        return current.hp <= 2 && get.attitude(player, current) > 0;
      }) > game.countPlayer((current) => {
        return current.hp <= 2 && get.attitude(player, current) <= 0;
      });
    },
    log: false,
    prompt: "\u89C6\u4E3A\u5BF9\u81EA\u5DF1\u4F7F\u7528\u3010\u6843\u3011",
    async precontent(event, trigger, player) {
      player.logSkill("jsrgdangren");
      player.changeZhuanhuanji("jsrgdangren");
    },
    hiddenCard(player, name) {
      return name === "tao";
    },
    mark: true,
    marktext: "\u262F",
    intro: {
      content(storage) {
        if (storage) {
          return "\u5F53\u4F60\u53EF\u4EE5\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6843\u3011\u65F6\uFF0C\u4F60\u987B\u89C6\u4E3A\u4F7F\u7528\u4E4B\u3002";
        }
        return "\u5F53\u4F60\u9700\u8981\u5BF9\u81EA\u5DF1\u4F7F\u7528\u3010\u6843\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E4B";
      }
    },
    ai: {
      //仅能对自己使用桃
      save: true,
      skillTagFilter(player, arg, target) {
        return player == target != player.storage.jsrgdangren;
      }
    },
    group: "jsrgdangren_save",
    subSkill: {
      save: {
        trigger: { player: "chooseToUseBegin" },
        filter(event, player) {
          if (event.responded || !player.storage.jsrgdangren) {
            return false;
          }
          const card = get.autoViewAs({ name: "tao", isCard: true });
          if (!event.filterCard(card, player, event)) {
            return false;
          }
          const backup = _status.event;
          _status.event = event;
          const hasTarget = game.hasPlayer((current) => {
            return current !== player && event.filterTarget(card, player, current);
          });
          _status.event = backup;
          return hasTarget;
        },
        async cost(event, trigger, player) {
          const card = get.autoViewAs({ name: "tao", isCard: true });
          const backup = _status.event;
          _status.event = trigger;
          const targets = game.filterPlayer((current) => {
            return current !== player && trigger.filterTarget(card, player, current);
          });
          _status.event = backup;
          if (targets.length === 1) {
            event.result = { bool: true, targets };
          } else {
            event.result = await player.chooseTarget(true, "\u5F53\u4EC1\uFF1A\u8BF7\u9009\u62E9\u3010\u6843\u3011\u7684\u76EE\u6807", (card2, player2, target) => {
              return get.event().targets.includes(target);
            }).set("targets", targets).forResult();
          }
        },
        async content(event, trigger, player) {
          trigger.result = {
            bool: true,
            card: { name: "tao", isCard: true },
            targets: event.targets
          };
          trigger.untrigger();
          trigger.set("responded", true);
          player.changeZhuanhuanji("jsrgdangren");
        }
      }
    }
  },
  //卢植
  jsrgruzong: {
    trigger: { player: "phaseEnd" },
    filter(event, player) {
      const target = lib.skill.jsrgruzong.getTarget(player);
      if (!target) {
        return false;
      }
      const hs = player.countCards("h");
      if (target !== player) {
        return target.countCards("h") > hs;
      }
      return game.hasPlayer((current) => current !== player && current.countCards("h") < hs);
    },
    getTarget(player) {
      const targets = [];
      player.checkHistory("useCard", (evt) => targets.addArray(evt.targets));
      return targets.length === 1 ? targets[0] : null;
    },
    frequent: true,
    async cost(event, trigger, player) {
      const target = lib.skill.jsrgruzong.getTarget(player);
      if (target !== player) {
        const bool = await player.chooseBool(get.prompt(event.skill, target), "\u5C06\u624B\u724C\u6570\u6478\u81F3\u4E0E\u8BE5\u89D2\u8272\u76F8\u540C").set("frequentSkill", event.skill);
        if (bool) {
          event.result = {
            bool,
            targets: [target],
            cost_data: "drawToOthers"
          };
        }
      } else {
        event.result = await player.chooseTarget(
          get.prompt(event.skill),
          "\u4EE4\u4EFB\u610F\u540D\u89D2\u8272\u5C06\u624B\u724C\u6570\u6478\u81F3\u4E0E\u4F60\u76F8\u540C",
          (card, player2, target2) => {
            return target2.countCards("h") < player2.countCards("h");
          },
          [1, Infinity]
        ).set("ai", (target2) => {
          const player2 = get.player();
          return get.attitude(player2, target2) * Math.sqrt(player2.countCards("h") - target2.countCards("h")) / (target2.hasSkillTag("nogain") ? 1 : 10);
        }).forResult();
      }
    },
    async content(event, trigger, player) {
      if (event.cost_data === "drawToOthers") {
        const num = Math.min(5, event.targets[0].countCards("h") - player.countCards("h"));
        if (num > 0) {
          await player.draw(num);
        }
      } else {
        const num = player.countCards("h");
        await game.asyncDraw(event.targets.sortBySeat(), (target) => {
          return Math.min(5, num - target.countCards("h"));
        });
      }
    }
  },
  jsrgdaoren: {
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
    filterTarget: lib.filter.notMe,
    check(card) {
      return 6 - get.value(card);
    },
    async content(event, trigger, player) {
      const target = event.target;
      await player.give(event.cards, target);
      const targets = game.filterPlayer((current) => {
        return player.inRange(current) && target.inRange(current);
      }).sortBySeat();
      for (const current of targets) {
        player.line(current);
        await current.damage("nocard");
        await game.delayx();
      }
    },
    ai: {
      order: 2,
      result: {
        player(player, target) {
          const targets = game.filterPlayer((current) => {
            return player.inRange(current) && target.inRange(current);
          });
          if (targets.length === 0) {
            return false;
          }
          return targets.reduce((p, c) => {
            let eff = get.damageEffect(c, player, player);
            if (eff < 0 && c.hp <= 2) {
              const att = get.attitude(player, c);
              if (att > 0) {
                eff *= Math.sqrt(att);
              }
            }
            return p + eff;
          }, 0);
        }
      }
    }
  },
  //刘表
  jsrgyansha: {
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4F60\u53EF\u4EE5\u9009\u62E9\u4EFB\u610F\u540D\u89D2\u8272\uFF0C\u89C6\u4E3A\u5BF9\u8FD9\u4E9B\u89D2\u8272\u4F7F\u7528\u3010\u4E94\u8C37\u4E30\u767B\u3011\uFF0C\u7136\u540E\u672A\u88AB\u9009\u62E9\u7684\u89D2\u8272\u4F9D\u6B21\u53EF\u4EE5\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u4F5C\u3010\u6740\u3011\u5BF9\u76EE\u6807\u89D2\u8272\u4F7F\u7528\u3002", [1, Infinity], (card, player2, target) => {
        return player2.canUse({ name: "wugu", isCard: true }, target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const targets = event.targets.slice(0).sortBySeat();
      await player.useCard({ name: "wugu", isCard: true }, targets);
      const players = game.filterPlayer((current) => !targets.includes(current)).sortBySeat();
      for (const current of players) {
        const aliveTargets = targets.filter((current2) => current2.isIn());
        if (!aliveTargets.length) {
          break;
        }
        const result = await current.chooseCardTarget({
          prompt: `\u662F\u5426\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u4F5C\u3010\u6740\u3011\u5BF9${get.translation(targets)}${targets.length > 1 ? "\u4E2D\u7684\u4E00\u540D\u89D2\u8272" : ""}\u4F7F\u7528\uFF1F`,
          position: "hes",
          filterCard(card) {
            return get.type(card) === "equip";
          },
          filterTarget(card, player2, target) {
            if (!get.event().targets.includes(target)) {
              return false;
            }
            card = get.autoViewAs({ name: "sha" }, ui.selected.cards);
            return player2.canUse(card, target, false);
          },
          ai1(card) {
            return 7 - get.value(card);
          },
          ai2(target) {
            const player2 = get.player(), card = get.autoViewAs({ name: "sha" }, ui.selected.cards);
            return get.effect(target, card, player2, player2);
          },
          targets: aliveTargets
        }).forResult();
        if (result.bool) {
          await current.useCard(get.autoViewAs({ name: "sha" }, result.cards), result.cards, result.targets);
        }
      }
    }
  },
  jsrgqingping: {
    trigger: { player: "phaseJieshuBegin" },
    frequent: true,
    filter(event, player) {
      const targets = game.filterPlayer((current) => player.inRange(current)), hs = player.countCards("h");
      return targets.length > 0 && targets.every((current) => current.countCards("h") <= hs);
    },
    async content(event, trigger, player) {
      await player.draw(game.countPlayer((current) => player.inRange(current)));
    }
  },
  //张奂
  jsrgzhushou: {
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      if (!player.getHistory("lose").length) {
        return false;
      }
      const card = lib.skill.jsrgzhushou.getMaxCard();
      if (!card) {
        return false;
      }
      return game.hasPlayer((current) => {
        return current.hasHistory("lose", (evt) => {
          return evt.cards2 && evt.cards2.includes(card);
        });
      });
    },
    async cost(event, trigger, player) {
      const card = lib.skill.jsrgzhushou.getMaxCard();
      const targets = game.filterPlayer((current) => {
        return current.hasHistory("lose", (evt) => {
          return evt.cards2 && evt.cards2.includes(card);
        });
      });
      const result = await player.chooseTarget(get.prompt(event.skill), `\u9009\u62E9\u4E00\u540D\u672C\u56DE\u5408\u5185\u5931\u53BB\u8FC7${get.translation(card)}\u7684\u89D2\u8272\uFF0C\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002`, (card2, player2, target) => {
        return get.event().targets.includes(target);
      }).set("targets", targets).set("ai", (target) => {
        const player2 = get.player();
        return get.damageEffect(target, player2, player2);
      }).forResult();
      if (result.bool) {
        event.result = {
          bool: true,
          targets: result.targets,
          cards: [card]
        };
      }
    },
    async content(event, trigger, player) {
      await player.showCards(event.cards, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u8BDB\u9996\u3011`);
      await event.targets[0].damage("nocard");
    },
    getMaxCard() {
      let cardsLost = [];
      game.getGlobalHistory("cardMove", (evt) => {
        if (evt.name === "cardsDiscard" || evt.name === "lose" && evt.position === ui.discardPile) {
          cardsLost.addArray(evt.cards);
        }
      });
      cardsLost = cardsLost.filterInD("d");
      let max = 0;
      return cardsLost.reduce(
        (maxCard, card) => {
          const num = get.number(card, false);
          if (num > max) {
            max = num;
            return card;
          } else if (num === max) {
            return void 0;
          }
          return maxCard;
        },
        void 0
      );
    }
  },
  jsrgyangge: {
    global: "jsrgyangge_mizhao",
    derivation: "mizhao",
    subSkill: {
      used: {
        mark: true,
        marktext: "\u6208",
        intro: {
          content: "\u672C\u8F6E\u5DF2\u88AB\u53D1\u52A8\u8FC7\u3016\u5BC6\u8BCF\u3017"
        },
        charlotte: true,
        onremove: ["jsrgyangge"]
      },
      mizhao: {
        //直接继承mizhao
        inherit: "mizhao",
        usable: void 0,
        filter(event, player) {
          return player.countCards("h") > 0 && player.isMinHp() && game.hasPlayer((current) => lib.skill.jsrgyangge_mizhao.filterTarget(void 0, player, current));
        },
        filterTarget(card, player, target) {
          if (player === target) {
            return false;
          }
          return target.hasSkill("jsrgyangge") && !target.hasMark("jsrgyangge");
        },
        async contentBefore(event, trigger, player) {
          event.targets[0].addTempSkill("jsrgyangge_used", "roundStart");
          event.targets[0].addMark("jsrgyangge");
        },
        prompt() {
          const player = get.player();
          const targets = game.filterPlayer((current) => lib.skill.jsrgyangge_mizhao.filterTarget(void 0, player, current));
          return `\u5BF9${get.translation(targets)}${targets.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""}\u53D1\u52A8\u3010\u5BC6\u8BCF\u3011`;
        }
      }
    }
  },
  //董卓
  jsrgguanshi: {
    enable: "phaseUse",
    usable: 1,
    viewAs: { name: "huogong" },
    viewAsFilter(player) {
      return player.hasCard((card) => get.name(card) === "sha", "hs");
    },
    filterCard(card) {
      return get.name(card) === "sha";
    },
    selectTarget: [1, Infinity],
    onuse(result, player) {
      player.addTempSkill("jsrgguanshi_effect");
    },
    position: "hs",
    selectTargetAi(card) {
      let cache = _status.event.getTempCache("jsrgguanshi", "targets");
      if (Array.isArray(cache)) {
        return cache.length;
      }
      let player = _status.event.player, targets = [], shas = player.mayHaveSha(
        player,
        "respond",
        player.getCards("h", (i) => {
          return card === i;
        })
      );
      game.countPlayer((tar) => {
        if (player === tar) {
          return;
        }
        let eff = get.effect(tar, get.autoViewAs({ name: "juedou" }, [card]), player, player);
        if (eff <= 0) {
          return;
        }
        if (get.attitude(player, tar) > 0) {
          targets.push([tar, eff, 0]);
        } else {
          targets.push([tar, eff, tar.mayHaveSha(player, "respond", null, "count")]);
        }
      });
      targets.sort((a, b) => {
        if (!a[2]) {
          return -1;
        }
        if (!b[2]) {
          return 1;
        }
        return b[1] / b[2] - a[1] / a[2];
      });
      for (let i = 0; i < targets.length; i++) {
        if (targets[i][2] > shas) {
          targets = targets.slice(0, i);
          break;
        } else {
          shas -= targets[i][2];
        }
      }
      _status.event.putTempCache("jsrgguanshi", "targets", targets);
      return targets.length;
    },
    check(card) {
      let num = lib.skill.jsrgguanshi.selectTargetAi(card);
      if (!num) {
        return -1;
      }
      if (num === 1) {
        return 4 - get.value(card);
      }
      return num + 5 - get.value(card);
    },
    ai: {
      order: 9,
      result: {
        player(player, target) {
          let tars = _status.event.getTempCache("jsrgguanshi", "targets");
          if (!tars) {
            return lib.card.juedou.ai.result.player(player, target);
          }
          return 0;
        },
        target(player, target) {
          let tars = _status.event.getTempCache("jsrgguanshi", "targets");
          if (!tars) {
            return lib.card.juedou.ai.result.target(player, target);
          }
          for (let tar of tars) {
            if (tar[0] === target) {
              return tar[1] / get.attitude(player, target);
            }
          }
          return 0;
        }
      }
    },
    subSkill: {
      effect: {
        trigger: { player: ["useCardToBefore", "useCardToAfter", "useCardToExcluded", "useCardToOmitted", "useCardToCancelled", "eventNeutralized"] },
        forced: true,
        charlotte: true,
        popup: false,
        firstDo: true,
        priority: 100,
        filter(event, player, name) {
          var _a;
          if (event.type !== "card" || event.skill !== "jsrgguanshi") {
            return false;
          }
          const isUnhurted = (_a = event.card.storage) == null ? void 0 : _a.jsrgguanshi;
          if (name === "useCardToBefore") {
            return isUnhurted;
          }
          return !isUnhurted && event.target && !player.hasHistory("sourceDamage", (evt) => {
            return evt.card === event.card && evt.getParent() === event;
          });
        },
        async content(event, trigger, player) {
          if (event.triggername === "useCardToBefore") {
            trigger.setContent(lib.card.juedou.content);
          } else {
            const card = trigger.card;
            if (!card.storage) {
              card.storage = {};
            }
            card.storage.jsrgguanshi = true;
          }
        }
      }
    }
  },
  jsrgcangxiong: {
    trigger: {
      player: "loseAfter",
      global: ["gainAfter", "loseAsyncAfter"]
    },
    getIndex(event, player, triggername) {
      if (event.type === "discard") {
        return event.getl(player).cards2 || [];
      } else if (event.name === "gain") {
        if (event.player === player) {
          return;
        }
        const cardsGained = event.getg(event.player), cardsLost = event.getl(player).cards2;
        return cardsLost.filter((card) => cardsGained.includes(card));
      } else if (event.name === "loseAsync" && event.type === "gain") {
        const cardsLost = event.getl(player).cards2;
        if (!cardsLost.length) {
          return [];
        }
        const cardsGained = [];
        game.countPlayer2(
          (current) => {
            if (current !== player) {
              cardsGained.addArray(event.getg(current));
            }
          },
          null,
          true
        );
        return cardsLost.filter((card) => cardsGained.includes(card));
      }
      return [];
    },
    filter(event, player, name, card) {
      if (player.isDisabledJudge()) {
        return false;
      }
      if (event.type === "discard") {
        return get.position(card, true) === "d";
      } else {
        const owner = game.findPlayer2(
          (current) => {
            return current !== player && event.getg(current).includes(card);
          },
          null,
          true
        );
        return owner.getCards("h").includes(card);
      }
    },
    prompt2(event, player, name, card) {
      return `\u5C06${get.translation(card)}\u4F5C\u4E3A\u84C4\u8C0B\u724C\u7F6E\u5165\u5224\u5B9A\u533A${player.isPhaseUsing() ? "\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002" : ""}`;
    },
    async content(event, trigger, player) {
      const card = event.indexedData;
      if (get.position(card) === "d") {
        player.$gain2(card, false);
        game.log(player, "\u4F7F\u7528", card, "\u8FDB\u884C\u4E86\u660E\u76EE\u5F20\u80C6\u7684\u84C4\u8C0B");
      } else {
        get.owner(card).$giveAuto(card, player, false);
      }
      await game.delayx();
      await player.addJudge({ name: "xumou_jsrg" }, [card]);
      if (player.isPhaseUsing()) {
        await player.draw();
      }
    }
  },
  jsrgjiebing: {
    derivation: "jsrgbaowei",
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    seatRelated: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      const target = lib.skill.jsrgjiebing.getZhugong(player);
      return target && player.countCards("j", (card) => {
        return (card.viewAs || card.name) == "xumou_jsrg";
      }) > target.getHp();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp(2);
      await player.recover(2);
      await player.addSkills("jsrgbaowei");
    },
    ai: {
      combo: "jsrgcangxiong"
    },
    getZhugong(player) {
      const mode = get.mode();
      if (mode === "identity") {
        if (_status.mode === "purple") {
          return game.findPlayer2((current) => {
            return current.isZhu2() && current.identity.slice(0, 1) === player.identity.slice(0, 1);
          });
        }
        return game.findPlayer2((current) => current.isZhu2());
      } else {
        return game.findPlayer2((current) => current.getSeatNum() === 1);
      }
    }
  },
  jsrgbaowei: {
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    filter(event, player) {
      return game.hasPlayer((current) => {
        return current !== player && (current.getHistory("useCard").length > 0 || current.getHistory("respond").length > 0);
      });
    },
    async content(event, trigger, player) {
      const targets = game.filterPlayer((current) => current !== player && (current.getHistory("useCard").length > 0 || current.getHistory("respond").length > 0));
      if (targets.length > 2) {
        await player.loseHp(2);
      } else {
        let target;
        if (targets.length === 1) {
          target = targets[0];
        } else {
          target = (await player.chooseTarget(true, "\u66B4\u5A01\uFF1A\u5BF9\u4E00\u540D\u76EE\u6807\u89D2\u8272\u9020\u62102\u70B9\u4F24\u5BB3", (card, player2, target2) => {
            return get.event().targets.includes(target2);
          }).set("targets", targets).set("ai", (target2) => {
            const player2 = get.player();
            return get.damageEffect(target2, player2, player2) * (1.1 - get.sgn(get.attitude(player2, target2)));
          }).forResult()).targets[0];
        }
        player.line(target, "green");
        await target.damage(2);
      }
    },
    ai: {
      //这里应该写一个强命AI，但是比较麻烦，可能还要写全局AI技能，先摆了
    }
  },
  //阳球
  jsrgsaojian: {
    audio: 3,
    enable: "phaseUse",
    usable: 1,
    logAudio: (index) => typeof index === "number" ? "jsrgsaojian" + index + ".mp3" : 2,
    filter(event, player) {
      return game.hasPlayer((current) => current != player && current.countCards("h") > 0);
    },
    filterTarget(card, player, target) {
      return target != player && target.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const target = event.target;
      if (target.countCards("h") > 0) {
        const {
          cards: [card]
        } = await player.choosePlayerCard(target, true, "h", "visible").set("ai", (button) => {
          return get.event().getRand(button.link.cardid);
        }).forResult();
        const videoId = lib.status.videoId++;
        game.addVideo("showCards", player, [`${get.translation(player)}\u5BF9${get.translation(target)}\u53D1\u52A8\u4E86\u3010\u626B\u5978\u3011`, get.cardsInfo([card])]);
        game.broadcastAll(
          (card2, id, player2, target2) => {
            if (target2 === game.me) {
              return;
            }
            const dialog = ui.create.dialog(`${get.translation(player2)}\u5BF9${get.translation(target2)}\u53D1\u52A8\u4E86\u3010\u626B\u5978\u3011`, [card2]);
            dialog.forcebutton = true;
            dialog.videoId = id;
          },
          card,
          videoId,
          player,
          target
        );
        await game.delay(3);
        game.broadcastAll("closeDialog", videoId);
        for (let i = 0; i < 5; i++) {
          const { cards: discarded } = await target.chooseToDiscard("h", true).set("ai", (card2) => {
            return get.event().getRand(card2.cardid);
          }).forResult();
          if (!discarded || !discarded.length || discarded[0] === card) {
            break;
          }
        }
        if (target.countCards("h") > player.countCards("h")) {
          player.logSkill("jsrgsaojian", null, null, null, [3]);
          await player.loseHp();
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          if (target.countCards("h") <= player.countCards("h") - 1) {
            return -3;
          }
          if (player.hp === 1 && get.effect(player, { name: "losehp" }, player, player) < 0) {
            return 0;
          }
          return -1;
        }
      },
      tag: {
        loseCard: 1,
        discard: 1
      }
    }
  },
  mbsaojian: {
    audio: "jsrgsaojian",
    inherit: "jsrgsaojian",
    logAudio: (index) => typeof index === "number" ? "jsrgsaojian" + index + ".mp3" : "jsrgsaojian" + get.rand(1, 2) + ".mp3",
    async content(event, trigger, player) {
      var _a, _b, _c;
      const target = event.target, targets = [player].concat(
        /* @__PURE__ */ (() => {
          return [];
        })()
      );
      const videoId = event.videoId = lib.status.videoId++, eventId = get.id();
      game.broadcastAll(
        (id, player2, target2, targets2, event2) => {
          const dialog = ui.create.dialog("\u626B\u5978\uFF1A" + (game.me === player2 ? "\u8BF7\u9009\u62E9" : "\u4E3A" + get.translation(player2) + "\u63A8\u8350") + "\u5176\u4E2D\u4E00\u5F20\u724C");
          dialog.videoId = id;
          dialog.add('<div class="text center">' + get.translation(target2) + "\u7684\u624B\u724C</div>");
          dialog.add(target2.getCards("h"));
        },
        videoId,
        player,
        target,
        targets,
        event
      );
      let humans = targets.filter((current) => current === game.me || current.isOnline());
      let locals = targets.slice(), card;
      locals.removeArray(humans);
      const send = (current, eventId2, videoId2, player2) => {
        lib.skill.mbsaojian.chooseCard(current, eventId2, videoId2, player2);
        game.resume();
      };
      let time = 1e4;
      if (lib.configOL && lib.configOL.choose_timeout) {
        time = parseInt(lib.configOL.choose_timeout) * 1e3;
      }
      targets.forEach((current) => current.showTimer(time));
      event._global_waiting = true;
      if (locals.some((current) => current !== player)) {
        for (const current of locals) {
          if (current === player) {
            continue;
          }
          const result = await lib.skill.mbsaojian.chooseCard(current, eventId, videoId, player).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
            game.broadcastAll(
              (player2, videoId2, card2) => {
                const dialog = get.idDialog(videoId2);
                if (!dialog) {
                  return;
                }
                const link = Array.from(dialog.content.childNodes[2].childNodes).find((but) => but.link === card2);
                const choice = Array.from(dialog.content.childNodes[2].childNodes).find((but) => {
                  var _a2;
                  return (_a2 = but._mbsaojian_choose) == null ? void 0 : _a2.includes(player2);
                });
                if (choice) {
                  choice._mbsaojian_choose.remove(player2);
                  choice.querySelector(".info").innerHTML = choice._mbsaojian_choose.map((i) => get.translation(i) + "\u63A8\u8350").join("<br>");
                  if (!choice._mbsaojian_choose.length) {
                    delete choice._mbsaojian_choose;
                    choice.classList.remove("glow2");
                  }
                }
                if (choice !== link) {
                  if (!link._mbsaojian_choose) {
                    link._mbsaojian_choose = [];
                  }
                  link._mbsaojian_choose.add(player2);
                  link.querySelector(".info").innerHTML = link._mbsaojian_choose.map((i) => get.translation(i) + "\u63A8\u8350").join("<br>");
                  if (!link.classList.contains("glow2")) {
                    link.classList.add("glow2");
                  }
                }
              },
              current,
              videoId,
              result.links[0]
            );
          }
        }
      }
      if (humans.length) {
        const solve = function(resolve, reject) {
          return function(result, current) {
            var _a2;
            if ((result == null ? void 0 : result.bool) && ((_a2 = result.links) == null ? void 0 : _a2.length)) {
              if (current === player) {
                card = result.links[0];
              } else {
                game.broadcastAll(
                  (player2, videoId2, card2) => {
                    const dialog = get.idDialog(videoId2);
                    if (!dialog) {
                      return;
                    }
                    const link = Array.from(dialog.content.childNodes[2].childNodes).find((but) => but.link === card2);
                    const choice = Array.from(dialog.content.childNodes[2].childNodes).find((but) => {
                      var _a3;
                      return (_a3 = but._mbsaojian_choose) == null ? void 0 : _a3.includes(player2);
                    });
                    if (choice) {
                      choice._mbsaojian_choose.remove(player2);
                      choice.querySelector(".info").innerHTML = choice._mbsaojian_choose.map((i) => get.translation(i) + "\u63A8\u8350").join("<br>");
                      if (!choice._mbsaojian_choose.length) {
                        delete choice._mbsaojian_choose;
                        choice.classList.remove("glow2");
                      }
                    }
                    if (choice !== link) {
                      if (!link._mbsaojian_choose) {
                        link._mbsaojian_choose = [];
                      }
                      link._mbsaojian_choose.add(player2);
                      link.querySelector(".info").innerHTML = link._mbsaojian_choose.map((i) => get.translation(i) + "\u63A8\u8350").join("<br>");
                      if (!link.classList.contains("glow2")) {
                        link.classList.add("glow2");
                      }
                    }
                  },
                  current,
                  videoId,
                  result.links[0]
                );
              }
              resolve();
            } else {
              reject();
            }
          };
        };
        await Promise.any(
          humans.map((current) => {
            return new Promise((resolve, reject) => {
              if (current.isOnline()) {
                current.send(send, current, eventId, videoId, player);
                current.wait(solve(resolve, reject));
              } else {
                const next = lib.skill.mbsaojian.chooseCard(current, eventId, videoId, player);
                const solver = solve(resolve, reject);
                if (_status.connectMode) {
                  game.me.wait(solver);
                }
                return next.forResult().then((result) => {
                  if (_status.connectMode) {
                    game.me.unwait(result, current);
                  } else {
                    solver(result, current);
                  }
                });
              }
            });
          })
        ).catch(() => {
        });
        game.broadcastAll("cancel", eventId);
      }
      if (locals.includes(player)) {
        const result = await lib.skill.mbsaojian.chooseCard(player, eventId, videoId, player).forResult();
        if ((result == null ? void 0 : result.bool) && ((_b = result.links) == null ? void 0 : _b.length)) {
          card = result.links[0];
        }
      }
      game.broadcastAll("closeDialog", videoId);
      delete event._global_waiting;
      for (const current of targets) {
        current.hideTimer();
      }
      for (let i = 0; i < 5; i++) {
        const result = await target.chooseToDiscard("h", true).set("ai", (card2) => {
          return 1 + Math.random();
        }).forResult();
        if (!((_c = result == null ? void 0 : result.cards) == null ? void 0 : _c.length) || result.cards[0] === card) {
          player.logSkill("mbsaojian", null, null, null, [3]);
          break;
        }
      }
    },
    chooseCard(player, eventId, videoId, source) {
      const dialog = get.idDialog(videoId), forced = player === source;
      return player.chooseButton([1, 2]).set("dialog", dialog).set("ai", (button) => {
        var _a;
        if (!get.event().forced) {
          return 1 + Math.random();
        }
        return 1 + Math.random() + ((_a = button._mbsaojian_choose) == null ? void 0 : _a.length);
      }).set("forced", forced).set("filterButton", () => !ui.selected.buttons.length).set("id", eventId).set("_global_waiting", true);
    }
  },
  //张角
  jsrgxiangru: {
    trigger: { global: "damageBegin2" },
    filter(event, player) {
      if (event.player.hp + event.player.hujia > event.num) {
        return false;
      }
      const source = event.source;
      if (!source || !source.isIn()) {
        return false;
      }
      if (player !== event.player) {
        return event.player.isDamaged() && player !== source && player.countCards("he") > 1;
      }
      return game.hasPlayer((current) => {
        return current !== source && current !== player && current.isDamaged() && current.countCards("he") >= 1;
      });
    },
    async cost(event, trigger, player) {
      const target = trigger.player, source = trigger.source;
      const targets = (target === player ? game.filterPlayer((current) => {
        return current !== source && current !== player && current.isDamaged() && current.countCards("he") >= 1;
      }) : [player]).filter((current) => current !== source && current !== target && current.countCards("he") >= 1);
      targets.sortBySeat();
      let cards2 = null, giver = null;
      const eventId = get.id(), send = (target2, source2, current, eventId2, eventNum) => {
        lib.skill.jsrgxiangru.chooseTarget(target2, source2, current, eventId2, eventNum);
        game.resume();
      }, humans = targets.filter((current) => current === game.me || current.isOnline()), locals = targets.slice(0);
      locals.removeArray(humans);
      event._global_waiting = true;
      let time = 1e4;
      if (lib.configOL && lib.configOL.choose_timeout) {
        time = parseInt(lib.configOL.choose_timeout) * 1e3;
      }
      targets.forEach((current) => current.showTimer(time));
      if (humans.length > 0) {
        const solve = function(resolve, reject) {
          return function(result, player2) {
            if (result && result.bool && !cards2) {
              resolve();
              giver = player2;
              cards2 = result.cards;
            } else {
              reject();
            }
          };
        };
        await Promise.any(
          humans.map((current) => {
            return new Promise((resolve, reject) => {
              if (current.isOnline()) {
                current.send(send, target, source, current, eventId, trigger.num);
                current.wait(solve(resolve, reject));
              } else {
                const next = lib.skill.jsrgxiangru.chooseTarget(target, source, current, eventId, trigger.num);
                const solver = solve(resolve, reject);
                if (_status.connectMode) {
                  game.me.wait(solver);
                }
                return next.forResult().then((result) => {
                  if (_status.connectMode && !cards2) {
                    game.me.unwait(result, current);
                  } else {
                    solver(result, current);
                  }
                });
              }
            });
          })
        ).catch(() => {
        });
        game.broadcastAll("cancel", eventId);
      }
      if (!cards2 && locals.length > 0) {
        for (let current of locals) {
          if (cards2) {
            continue;
          }
          const result = await lib.skill.jsrgxiangru.chooseTarget(target, source, current).forResult();
          if (result.bool) {
            giver = current;
            cards2 = result.cards;
          }
        }
      }
      delete event._global_waiting;
      for (let i of targets) {
        i.hideTimer();
      }
      if (cards2) {
        event.result = {
          bool: true,
          targets: [player === target ? giver : target],
          cost_data: { cards: cards2, giver }
        };
        game.broadcastAll((result) => console.log(result), event.result);
      }
    },
    async content(event, trigger, player) {
      const { giver, cards: cards2 } = event.cost_data;
      await giver.give(cards2, trigger.source);
      trigger.cancel();
    },
    chooseTarget(target, source, current, eventId, eventNum) {
      const goon = (() => {
        if (get.attitude(current, target) < 4) {
          return false;
        }
        if (current.countCards("hs", (card) => current.canSaveCard(card, target)) >= 1 - (target.hp + target.hujia - eventNum)) {
          return false;
        }
        if (target == get.zhu(current) || get.attitude(current, source) > 0) {
          return "\u957F\u5D0E\u7D20\u4E16\u4E00\u822C\u7684\u6073\u6C42";
        }
        return "\u7ED9\u70B9\u5E9F\u724C\u7B97\u4E86";
      })();
      const next = current.chooseCard("he", 2);
      next.set("prompt", `\u662F\u5426\u5BF9${get.translation(target)}\u53D1\u52A8\u3010\u76F8\u6FE1\u3011\uFF1F`);
      next.set("prompt2", `\u9009\u62E9\u4EA4\u7ED9${get.translation(source)}\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u9632\u6B62${get.translation(target)}\u5373\u5C06\u53D7\u5230\u7684\u81F4\u547D\u4F24\u5BB3\u3002`);
      next.set("id", eventId);
      next.set("_global_waiting", true);
      next.set("ai", (card) => {
        if (goon) {
          if (goon.includes("\u957F\u5D0E\u7D20\u4E16")) {
            return 20 - get.value(card);
          }
          return 5 - get.value(card);
        }
        return 0;
      });
      return next;
    }
  },
  jsrgwudao: {
    derivation: "jsrgjinglei",
    trigger: { global: "dying" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return player.countCards("h") === 0;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp();
      await player.recover();
      await player.addSkills("jsrgjinglei");
    }
  },
  jsrgjinglei: {
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => !current.isMinHandcard() && current != player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u4EFB\u610F\u540D\u624B\u724C\u6570\u4E4B\u548C\u5C0F\u4E8E\u5176\u7684\u89D2\u8272\u5404\u5BF9\u5176\u9020\u62101\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3", (card, player2, target) => !target.isMinHandcard() && target != player2).set("ai", (target) => {
        const player2 = get.player();
        if (get.attitude(player2, target) >= 0) {
          return false;
        }
        return get.damageEffect(target, player2, player2, "thunder") * Math.sqrt(target.countCards("h"));
      }).forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      const maxmium = target.countCards("h");
      const next = player.chooseTarget(true, `\u9009\u62E9\u4EFB\u610F\u540D\u624B\u724C\u6570\u4E4B\u548C\u5C0F\u4E8E${maxmium}\u7684\u89D2\u8272`, [1, Infinity]);
      next.set("promptbar", "none");
      next.set("maxmium", maxmium);
      next.set("complexTarget", true);
      next.set("filterTarget", (card, player2, targetx) => {
        const selected = ui.selected.targets, maxmium2 = get.event().maxmium;
        return selected.reduce((p, c) => {
          return p + c.countCards("h");
        }, targetx.countCards("h")) < maxmium2;
      });
      next.set("ai", (target2) => {
        return 1 / (1 + target2.countCards("h"));
      });
      const { targets: sources } = await next.forResult();
      sources.sortBySeat();
      player.line(sources, "thunder");
      for (let source of sources) {
        if (!source.isIn() || !target.isIn()) {
          continue;
        }
        await target.damage(source, "thunder");
      }
    }
  },
  //宋皇后
  jsrgzhongzen: {
    trigger: { player: "phaseDiscardBegin" },
    forced: true,
    filter(event, player) {
      const hs = player.countCards("h");
      return game.hasPlayer((current) => {
        if (current === player) {
          return false;
        }
        const hs2 = current.countCards("h");
        return hs2 > 0 && hs2 < hs;
      });
    },
    logTarget(event, player) {
      const hs = player.countCards("h");
      return game.filterPlayer((current) => {
        if (current === player) {
          return false;
        }
        const hs2 = current.countCards("h");
        return hs2 > 0 && hs2 < hs;
      });
    },
    async content(event, trigger, player) {
      const targets = event.targets.slice(0);
      await game.doAsyncInOrder(targets, async (target, index) => {
        if (player.isIn() && target.countCards("h") > 0) {
          return target.chooseToGive(player, "h", true);
        }
      });
    },
    group: "jsrgzhongzen_discard",
    subSkill: {
      discard: {
        trigger: { player: "phaseDiscardEnd" },
        forced: true,
        filter(event, player) {
          if (player.countCards("he") === 0) {
            return false;
          }
          const cards2 = [];
          player.getHistory("lose", (evt) => {
            if (evt.type === "discard" && evt.getParent("phaseDiscard") === event) {
              cards2.addArray(evt.cards);
            }
          });
          return cards2.length > player.hp && cards2.reduce((num, card) => {
            if (num <= player.hp && get.suit(card, false) === "spade") {
              num++;
            }
            return num;
          }, 0) > player.hp;
        },
        async content(event, trigger, player) {
          await player.chooseToDiscard(true, "he", player.countCards("he"));
        }
      }
    }
  },
  jsrgxuchong: {
    trigger: { target: "useCardToTargeted" },
    async cost(event, trigger, player) {
      const current = _status.currentPhase;
      const choices = ["\u6478\u4E00\u5F20\u724C"];
      if (current) {
        choices.push(`\u4EE4${get.translation(current)}\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+2`);
      }
      const { control } = await player.chooseControl("cancel2").set("choiceList", choices).forResult();
      if (control !== "cancel2") {
        event.result = {
          bool: true,
          targets: control === "\u9009\u9879\u4E8C" ? [current] : []
        };
      }
    },
    async content(event, trigger, player) {
      if (event.targets && event.targets.length) {
        const [target] = event.targets;
        target.addTempSkill("jsrgxuchong_effect");
        target.addMark("jsrgxuchong_effect", 2, false);
      } else {
        await player.draw("nodelay");
      }
      await player.gain(lib.card.ying.getYing(1), "gain2");
    },
    subSkill: {
      effect: {
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("jsrgxuchong_effect");
          }
        },
        onremove: true,
        charlotte: true,
        intro: {
          content: "\u624B\u724C\u4E0A\u9650+#"
        }
      }
    }
  },
  //曹节王甫
  jsrgzonghai: {
    trigger: { global: "dying" },
    logTarget: "player",
    round: 1,
    filter(event, player) {
      return event.player !== player && event.player.hp <= 0;
    },
    check(event, player) {
      return get.attitude(player, event.player) < 0;
    },
    async content(event, trigger, player) {
      const target = trigger.player;
      const { targets } = await target.chooseTarget([1, 2], true, "\u8BF7\u9009\u62E9\u81F3\u591A\u4E24\u540D\u89D2\u8272", `${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u7EB5\u5BB3\u3011\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u81F3\u591A\u4E24\u540D\u89D2\u8272\uFF0C\u53EA\u6709\u4ED6\uFF08\u4EEC\uFF09\u53EF\u4EE5\u4F7F\u7528\u724C\u62EF\u6551\u4F60\uFF0C\u4E14\u5F53\u6B64\u6B21\u6FD2\u6B7B\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4ED6\uFF08\u4EEC\u5747\uFF09\u4F1A\u53D7\u5230\u6765\u81EA${get.translation(player)}\u76841\u70B9\u4F24\u5BB3\u3002`).set("ai", (target2) => {
        const evt = get.event(), player2 = evt.player, source = evt.getParent().player;
        return get.damageEffect(target2, source, player2);
      }).set("forceDie", true).forResult();
      target.line(targets);
      game.log(target, "\u9009\u62E9\u4E86", targets);
      targets.sortBySeat(_status.currentPhase || player);
      const allPlayers = game.filterPlayer().sortBySeat();
      if (!trigger._jsrgzonghai_id) {
        trigger._jsrgzonghai_id = get.id();
      }
      const id = trigger._jsrgzonghai_id;
      allPlayers.forEach((target2) => {
        if (!targets.includes(target2)) {
          target2.addTempSkill("jsrgzonghai_blocker");
          target2.markAuto("jsrgzonghai_blocker", [id]);
        }
      });
      target.addSkill("jsrgzonghai_damage");
      if (!target.storage.jsrgzonghai_damage) {
        target.storage.jsrgzonghai_damage = [];
      }
      target.storage.jsrgzonghai_damage.push({
        id,
        targets,
        source: player
      });
    },
    subSkill: {
      blocker: {
        charlotte: true,
        onremove: true,
        mod: {
          cardSavable: (card, player) => {
            if (player.getStorage("jsrgzonghai_blocker").includes(get.event().getParent()._jsrgzonghai_id)) {
              return false;
            }
          },
          cardEnabled: (card, player) => {
            if (player.getStorage("jsrgzonghai_blocker").includes(get.event().getParent()._jsrgzonghai_id)) {
              return false;
            }
          }
        }
      },
      damage: {
        trigger: {
          player: "dyingAfter"
        },
        filter(event, player) {
          let storage = player.getStorage("jsrgzonghai_damage");
          for (let i of storage) {
            if (i.id == event._jsrgzonghai_id) {
              return true;
            }
          }
          return false;
        },
        silent: true,
        forceDie: true,
        charlotte: true,
        async content(event, trigger, player) {
          let storage;
          for (let i = 0; i < player.storage.jsrgzonghai_damage.length; i++) {
            if (player.storage.jsrgzonghai_damage[i].id == trigger._jsrgzonghai_id) {
              storage = player.storage.jsrgzonghai_damage[i];
              player.storage.jsrgzonghai_damage.splice(i, 1);
              break;
            }
          }
          if (!storage) {
            return;
          }
          game.countPlayer((target) => {
            target.unmarkAuto("jsrgzonghai_blocker", [storage.id]);
            if (!target.getStorage("jsrgzonghai_blocker").length) {
              target.removeSkill("jsrgzonghai_blocker");
            }
          });
          if (storage.source.isIn()) {
            while (storage.targets.length) {
              let target = storage.targets.shift();
              if (target.isIn()) {
                await target.damage(storage.source);
              }
            }
          }
          if (!player.storage.jsrgzonghai_damage.length) {
            player.removeSkill("jsrgzonghai_damage");
          }
        }
      }
    }
  },
  jsrgjueyin: {
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return player.getHistory("damage")[0] === event;
    },
    async content(event, trigger, player) {
      await player.draw(3);
      const targets = game.filterPlayer().sortBySeat();
      targets.forEach((current) => {
        current.addTempSkill("jsrgjueyin_damage");
        current.addMark("jsrgjueyin_damage", 1, false);
      });
    },
    subSkill: {
      damage: {
        onremove: true,
        charlotte: true,
        trigger: { player: "damageBegin1" },
        forced: true,
        async content(event, trigger, player) {
          trigger.num += player.countMark(event.name);
        },
        intro: {
          content: "\u672C\u56DE\u5408\u53D7\u5230\u7684\u4F24\u5BB3+#"
        }
      }
    }
  },
  //梦袁绍
  jsrgzhimeng: {
    trigger: { player: "phaseZhunbeiBegin" },
    logTarget() {
      return game.filterPlayer((current) => current.countCards("h") > 0).sortBySeat();
    },
    prompt: "\u662F\u5426\u53D1\u52A8\u3010\u6267\u76DF\u3011\uFF1F",
    async content(event, trigger, player) {
      const cards2 = get.cards(game.countPlayer());
      await game.cardsGotoOrdering(cards2);
      await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u6267\u76DF\u3011`);
      const targets = game.filterPlayer((current) => current.countCards("h") > 0).sortBySeat();
      const showCardEvent = player.chooseCardOL(targets, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u6267\u76DF\u3011\uFF0C\u8BF7\u5C55\u793A\u4E00\u5F20\u624B\u724C`, true);
      showCardEvent.set("ai", (card) => {
        if (get.event()._suits.includes(get.suit(card))) {
          return 1 + Math.random();
        }
        return (1 - get.value(card)) * Math.random();
      });
      showCardEvent.set(
        "_suits",
        cards2.map((card) => get.suit(card, false))
      );
      showCardEvent.set("source", player);
      showCardEvent.set("aiCard", (target) => {
        const hs = target.getCards("h");
        return { bool: true, cards: [hs.randomGet()] };
      });
      showCardEvent._args.remove("glow_result");
      const result = await showCardEvent.forResult();
      const cardsToShown = [];
      for (let i = 0; i < targets.length; i++) {
        cardsToShown.push(result[i].cards[0]);
      }
      await player.showCards(cardsToShown, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u6267\u76DF\u3011").set("customButton", (button) => {
        const target = get.owner(button.link);
        if (target) {
          game.createButtonCardsetion(`${target.getName(true)}`, button);
        }
      }).set("delay_time", 4).set("multipleShow", true);
      const suitsMap = {};
      for (let i = 0; i < targets.length; i++) {
        const target = targets[i], card = cardsToShown[i], suit = get.suit(card, target);
        if (!(suit in suitsMap)) {
          suitsMap[suit] = target;
        } else {
          suitsMap[suit] = null;
        }
      }
      const gain_list = [];
      for (const data of Object.entries(suitsMap)) {
        const [suit, target] = data;
        if (target) {
          const cardsToGain = cards2.filter((card) => get.suit(card, false) === suit);
          if (cardsToGain.length) {
            gain_list.push([target, cardsToGain]);
          }
        }
      }
      if (gain_list.length) {
        await game.loseAsync({
          gain_list,
          animate: "gain2"
        }).setContent("gaincardMultiple");
      }
    }
  },
  jsrgtianyu: {
    trigger: { global: ["loseAsyncAfter", "cardsDiscardAfter"] },
    // frequent: true,
    getIndex(event) {
      return lib.skill.jsrgtianyu.getCards(event);
    },
    filter(event, player, triggername, card) {
      return get.position(card, true) === "d";
    },
    frequent(event, player, triggername, card) {
      return get.value(card, player) > 0;
    },
    getCards(event) {
      const cards2 = event.getd().filter((card) => {
        return get.type(card, null, false) === "equip" || get.tag(card, "damage", null, false) > 0;
      });
      if (!cards2.length) {
        return [];
      }
      game.checkGlobalHistory("cardMove", (evt) => {
        if (evt.name === "lose") {
          cards2.removeArray(evt.cards);
        }
      });
      return cards2;
    },
    prompt2(event, player, triggername, card) {
      return `\u83B7\u5F97\u5373\u5C06\u8FDB\u5165\u5F03\u724C\u5806\u7684${get.translation(card)}`;
    },
    async content(event, trigger, player) {
      const cards2 = event.indexedData;
      await player.gain(cards2, "gain2");
    }
  },
  jsrgzhuni: {
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    selectTarget: -1,
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      let targets = event.targets.slice(0), results = [], forceTargets = [];
      if (player.hasSkill("jsrghezhi")) {
        forceTargets = targets.filter((current) => current !== player && current.group === "qun");
        targets.removeArray(forceTargets);
      }
      const map = await game.chooseAnyOL(targets, get.info(event.name).chooseTarget, [player]).forResult();
      for (const chooser of targets) {
        const result = map.get(chooser);
        let target2;
        if (!(result == null ? void 0 : result.targets) || result === "ai") {
          target2 = game.filterPlayer((current) => current !== player).randomGet();
        } else {
          target2 = result.targets[0];
        }
        results.push([chooser, target2]);
        if (chooser === player) {
          forceTargets.forEach((current) => results.push([current, target2]));
        }
      }
      const ticketsMap = /* @__PURE__ */ new Map();
      results.forEach((data) => {
        const [source, current] = data;
        source.line(current);
        game.log(source, forceTargets.includes(source) ? "\u81EA\u613F\u9009\u62E9" : "\u9009\u62E9\u4E86", current, "\u4F5C\u4E3A\u8BA8\u4F10\u76EE\u6807");
        ticketsMap.set(current, (ticketsMap.get(current) || 0) + 1);
      });
      let maxTicket = 0;
      const target = ticketsMap.entries().reduce((target2, data) => {
        const [current, ticket] = data;
        if (ticket > maxTicket) {
          maxTicket = ticket;
          return current;
        } else if (ticket === maxTicket) {
          return false;
        } else {
          return target2;
        }
      }, false);
      if (target) {
        game.log(target, "\u6210\u4E3A\u4E86", "#g\u3010\u8BDB\u9006\u3011", "\u7684\u8BA8\u4F10\u76EE\u6807");
        player.addTempSkill("jsrgzhuni_effect");
        player.markAuto("jsrgzhuni_effect", [target]);
      }
      event.getParent().maxTicket = maxTicket;
    },
    ai: {
      order: 10,
      result: { player: 1 },
      threaten: 1.8
    },
    chooseTarget(player, source) {
      const next = player.chooseTarget(`${get.translation(source)}\u53D1\u52A8\u4E86\u3010\u8BDB\u9006\u3011\uFF0C\u8BF7\u9009\u62E9\u4E00\u540D\u8BA8\u4F10\u76EE\u6807`, (card, player2, target) => target !== source, true);
      next.set("ai", (target) => -get.attitude(get.player(), target));
      next.set("animate", false);
      next.set("_global_waiting", true);
      return next;
    },
    subSkill: {
      effect: {
        onremove: true,
        mod: {
          targetInRange(card, player, target) {
            if (player.getStorage("jsrgzhuni_effect").includes(target)) {
              return true;
            }
          },
          cardUsableTarget(card, player, target) {
            if (player.getStorage("jsrgzhuni_effect").includes(target)) {
              return true;
            }
          }
        },
        charlotte: true,
        intro: {
          content: "\u5BF9$\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236"
        }
      }
    }
  },
  jsrghezhi: {
    zhuSkill: true,
    locked: true
  },
  //江山如故·合
  //蓄谋临时禁用
  xumou_jsrg_temp: {
    charlotte: true,
    onremove: true,
    mod: {
      cardEnabled(card, player) {
        if (!card.storage || !card.storage.xumou_jsrg) {
          return;
        }
        if (player.getStorage("xumou_jsrg_temp").includes(get.name(card, false))) {
          return false;
        }
      }
    }
  },
  //404诸葛亮
  jsrgwentian: {
    trigger: { player: ["phaseZhunbeiBegin", "phaseJudgeBegin", "phaseDrawBegin", "phaseUseBegin", "phaseDiscardBegin", "phaseJieshuBegin"] },
    usable: 1,
    prompt2: "\u89C2\u770B\u724C\u5806\u9876\u7684\u4E94\u5F20\u724C\uFF0C\u5C06\u5176\u4E2D\u4E00\u5F20\u4EA4\u7ED9\u5176\u4ED6\u89D2\u8272\uFF0C\u5E76\u5C06\u5176\u4F59\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u6216\u724C\u5806\u5E95",
    group: "jsrgwentian_viewas",
    async content(event, trigger, player) {
      const cards2 = get.cards(5);
      await game.cardsGotoOrdering(cards2);
      if (game.hasPlayer((current) => current != player)) {
        const result = await player.chooseButton(["\u95EE\u5929\uFF1A\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272", cards2], true).forResult();
        if (result.bool) {
          const result2 = await player.chooseTarget(`\u5C06${get.translation(result.links)}\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272`, lib.filter.notMe, true).set("ai", (target) => {
            return get.attitude(get.player(), target);
          }).forResult();
          if (result2.bool) {
            cards2.removeArray(result.links);
            const target = result2.targets[0];
            player.line(target, "green");
            await target.gain(result.links, "gain2").set("giver", player);
          }
        }
      }
      const next = player.chooseToMove("allowChooseAll");
      next.set("list", [["\u724C\u5806\u9876", cards2.filterInD()], ["\u724C\u5806\u5E95"]]);
      next.set("prompt", "\u95EE\u5929\uFF1A\u70B9\u51FB\u6216\u62D6\u52A8\u5C06\u724C\u79FB\u52A8\u5230\u724C\u5806\u9876\u6216\u724C\u5806\u5E95");
      next.processAI = (list) => {
        const cards3 = list[0][1], player2 = _status.event.player;
        const top2 = [];
        const judges = player2.getCards("j");
        let stopped = false;
        if (!player2.hasWuxie()) {
          for (let i = 0; i < judges.length; i++) {
            const judge = get.judge(judges[i]);
            cards3.sort((a, b) => judge(b) - judge(a));
            if (judge(cards3[0]) < 0) {
              stopped = true;
              break;
            } else {
              top2.unshift(cards3.shift());
            }
          }
        }
        let bottom2;
        if (!stopped) {
          cards3.sort((a, b) => get.value(b, player2) - get.value(a, player2));
          while (cards3.length) {
            if (get.value(cards3[0], player2) <= 5) {
              break;
            }
            top2.unshift(cards3.shift());
          }
        }
        bottom2 = cards3;
        return [top2, bottom2];
      };
      const { moved } = await next.forResult();
      const top = moved[0];
      const bottom = moved[1];
      top.reverse();
      game.cardsGotoPile(top.concat(bottom), ["top_cards", top], (event2, card) => {
        if (event2.top_cards.includes(card)) {
          return ui.cardPile.firstChild;
        }
        return null;
      });
      player.popup(get.cnNumber(top.length) + "\u4E0A" + get.cnNumber(bottom.length) + "\u4E0B");
      game.log(player, "\u5C06" + get.cnNumber(top.length) + "\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876");
      await game.delayx();
    },
    subSkill: {
      viewas: {
        audio: "jsrgwentian",
        enable: "chooseToUse",
        filter(event, player) {
          for (const name of ["wuxie", "huogong"]) {
            if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
              return true;
            }
          }
          return false;
        },
        hiddenCard(player, name) {
          if (player.isTempBanned("jsrgwentian")) {
            return false;
          }
          return name == "wuxie";
        },
        viewAs(cards2, player) {
          const event = get.event(), filter = event._backup.filterCard;
          for (const name of ["wuxie", "huogong"]) {
            if (filter(get.autoViewAs({ name }, "unsure"), player, event)) {
              return { name };
            }
          }
          return null;
        },
        filterCard: () => false,
        selectCard: -1,
        prompt() {
          const player = get.player();
          const event = get.event(), filter = event._backup.filterCard;
          let str = "\u5C06\u724C\u5806\u9876\u7684\u724C\u5F53\u3010";
          for (const name of ["wuxie", "huogong"]) {
            if (filter({ name }, player, event)) {
              str += get.translation(name);
              break;
            }
          }
          str += "\u3011\u4F7F\u7528";
          return str;
        },
        log: false,
        async precontent(event, trigger, player) {
          var _a;
          player.logSkill("jsrgwentian");
          const cards2 = get.cards();
          const name = (_a = event.result.card) == null ? void 0 : _a.name;
          event.result.card = get.autoViewAs({ name }, cards2);
          event.result.cards = cards2;
          game.cardsGotoOrdering(cards2);
          const color = name == "wuxie" ? "black" : "red";
          if (get.color(cards2, false) != color) {
            player.tempBanSkill("jsrgwentian", "roundStart");
          }
        }
      }
    }
  },
  jsrgchushi: {
    available(mode) {
      return mode == "identity" || mode == "versus" && (_status.mode == "four" || _status.mode == "guandu");
    },
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      const zhu = get.zhu(player);
      if (!zhu || !zhu.isZhu2() || !zhu.isIn() || !zhu.countCards("h")) {
        return false;
      }
      return !player.isZhu2() && player.countCards("h");
    },
    async content(event, trigger, player) {
      const next = player.chooseToDebate(
        game.filterPlayer((current) => {
          return (current == player || current.isZhu2()) && current.countCards("h");
        })
      ).set("callback", async (event2) => {
        const result = event2.debateResult;
        if (result.bool && result.opinion) {
          const { opinion, targets } = result;
          if (!["red", "black"].includes(opinion)) {
            return;
          }
          targets.sortBySeat();
          if (opinion == "red") {
            do {
              for (const current of targets) {
                await current.draw();
              }
            } while (targets.map((current) => {
              return current.countCards("h");
            }).reduce((p, c) => {
              return p + c;
            }, 0) < 7);
          } else {
            player.addMark("jsrgchushi_add", 1, false);
            player.addTempSkill("jsrgchushi_add", "roundStart");
          }
        }
      });
      if (get.attitude(get.zhu(player), player) > 0) {
        next.set("ai", (card) => {
          const target = get.zhu(player), history = target.getHistory("gain", (evt) => {
            var _a;
            return ((_a = evt.getParent("jsrgwentian", true)) == null ? void 0 : _a.player) == player;
          });
          if (history.length && get.color(card) == get.color(history[0].cards[0])) {
            return 2 + Math.random();
          }
          return Math.random();
        });
      }
      await next;
    },
    ai: {
      order(item, player) {
        if (!player) {
          player = get.player();
        }
        const target = get.zhu(player);
        if (!target) {
          return 0.1;
        }
        if (get.attitude(player, target) <= 0) {
          return 0.1;
        }
        const history = target.getHistory("gain", (evt) => {
          var _a;
          return ((_a = evt.getParent("jsrgwentian", true)) == null ? void 0 : _a.player) == player;
        });
        if (!history.length) {
          return 5;
        }
        if (get.color(history[0].cards[0]) == "red") {
          return 1;
        }
        return 11;
      },
      result: {
        player(player) {
          const target = get.zhu(player);
          if (!target) {
            return 0;
          }
          return get.attitude(player, target);
        }
      }
    },
    subSkill: {
      add: {
        audio: "jsrgchushi",
        trigger: { source: "damageBegin1" },
        filter(event) {
          return event.hasNature("linked");
        },
        forced: true,
        charlotte: true,
        onremove: true,
        async content(_, trigger, player) {
          trigger.num += player.countMark("jsrgchushi_add");
        },
        ai: {
          damageBonus: true,
          skillTagFilter(player, tag, arg) {
            if (tag === "damageBonus") {
              return arg && arg.card && game.hasNature(arg.card, "linked");
            }
          }
        },
        intro: {
          content: "\u9020\u6210\u7684\u5C5E\u6027\u4F24\u5BB3+#"
        }
      }
    }
  },
  jsrgyinlve: {
    trigger: {
      global: "damageBegin4"
    },
    filter(event, player) {
      return event.player.isIn() && ["fire", "thunder"].some((n) => !player.getStorage("jsrgyinlve_used").includes(n) && event.hasNature(n));
    },
    check(event, player) {
      if (get.damageEffect(event.player, event.source, player, get.natureList(event.nature)) < -5) {
        return true;
      }
      return false;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.cancel();
      const natures = ["fire", "thunder"];
      let index;
      if (natures.every((n) => !player.getStorage("jsrgyinlve_used").includes(n) && trigger.hasNature(n))) {
        const result = await player.chooseControl(["\u6478\u724C\u9636\u6BB5", "\u5F03\u724C\u9636\u6BB5"]).set("prompt", "\u8BF7\u9009\u62E9\u8981\u65B0\u56DE\u5408\u5185\u4EC5\u6709\u7684\u9636\u6BB5").forResult();
        index = result.index;
      } else {
        index = [0, 1].find((i) => !player.getStorage("jsrgyinlve_used").includes(natures[i]) && trigger.hasNature(natures[i]));
      }
      player.addTempSkill("jsrgyinlve_used", "roundStart");
      player.markAuto("jsrgyinlve_used", natures[index]);
      player.insertPhase().set("phaseList", [["phaseDraw", "phaseDiscard"][index]]);
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //姜维
  jsrgjinfa: {
    enable: "phaseUse",
    usable: 1,
    filterCard: true,
    position: "h",
    discard: false,
    lose: false,
    delay: false,
    check() {
      return 1 + Math.random();
    },
    async content(event, trigger, player) {
      await player.showCards(event.cards);
      player.chooseToDebate(
        game.filterPlayer((current) => {
          return current.maxHp <= player.maxHp;
        })
      ).set("callback", async (event2) => {
        const result = event2.debateResult;
        if (result.bool && result.opinion) {
          const { cards: fixedCards } = event2.getParent("jsrgjinfa");
          const color = get.color(fixedCards);
          const { opinion, targets } = result;
          if (opinion == color) {
            const result2 = await player.chooseTarget("\u662F\u5426\u4EE4\u81F3\u591A\u4E24\u540D\u53C2\u4E0E\u8BAE\u4E8B\u7684\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF1F", [1, 2], (card, player2, target) => {
              return get.event().targets.includes(target);
            }).set("targets", targets).set("ai", (target) => {
              const player2 = get.player();
              const att = get.attitude(player2, target);
              if (att <= 0) {
                return -1;
              }
              return att * Math.sqrt(Math.max(0.1, target.maxHp - target.countCards("h")));
            }).forResult();
            if (result2.bool) {
              const targets2 = result2.targets;
              targets2.sortBySeat();
              player.line(targets2, "green");
              for (const current of targets2) {
                if (current.countCards("h") < current.maxHp) {
                  await current.drawTo(current.maxHp);
                }
              }
            }
          } else {
            await player.gain(lib.card.ying.getYing(2), "gain2");
          }
        }
        if (result.opinions.some((idea) => idea != "others" && result[idea].length == 1 && result[idea][0][0] == player)) {
          const list = lib.group.slice();
          list.remove(player.group);
          list.push("cancel2");
          const { control } = await player.chooseControl(list).set("prompt", "\u662F\u5426\u53D8\u66F4\u52BF\u529B\uFF1F").set("ai", () => {
            if (!get.event().change) {
              return "cancel2";
            }
            const controls = get.event().controls;
            const groups = ["wei", "shu"].filter((g) => controls.includes(g));
            if (groups.length) {
              return groups.randomGet();
            }
            return controls.randomGet();
          }).set("change", ["wei", "shu"].includes(player.group) ? Math.random() < 0.5 : true).forResult();
          if (control != "cancel2") {
            player.popup(control + "2", get.groupnature(control, "raw"));
            player.changeGroup(control);
          }
        }
      });
    },
    ai: {
      order(item, player) {
        if (player.countCards("h") == 1) {
          return 10;
        }
        return 1;
      },
      result: {
        player: 1
      }
    }
  },
  jsrgfumou: {
    trigger: { global: "chooseToDebateAfter" },
    groupSkill: "wei",
    forced: true,
    locked: false,
    filter(event, player) {
      if (player.group != "wei") {
        return false;
      }
      if (!event.targets.includes(player)) {
        return false;
      }
      if (event.red.some((i) => i[0] == player)) {
        return event.black.length;
      }
      if (event.black.some((i) => i[0] == player)) {
        return event.red.length;
      }
      return false;
    },
    async content(event, trigger, player) {
      const targets = [];
      if (trigger.red.some((i) => i[0] == player)) {
        targets.addArray(trigger.black.map((i) => i[0]));
      }
      if (trigger.black.some((i) => i[0] == player)) {
        targets.addArray(trigger.red.map((i) => i[0]));
      }
      player.line(targets, "thunder");
      targets.forEach((target) => {
        target.addTempSkill("jsrgfumou_forbid");
        target.markAuto(
          "jsrgfumou_forbid",
          ["red", "black"].filter((color) => {
            return trigger[color].some((i) => i[0] == target);
          })
        );
      });
      game.broadcastAll((targets2) => {
        lib.skill.jsrgfumou_backup.targets = targets2;
      }, targets);
      const next = player.chooseToUse();
      next.set("openskilldialog", `\u662F\u5426\u5C06\u4E00\u5F20\u3010\u5F71\u3011\u5F53\u3010\u51FA\u5176\u4E0D\u610F\u3011\u5BF9\u4E00\u540D\u4E0E\u4F60\u610F\u89C1\u4E0D\u540C\u7684\u89D2\u8272\u4F7F\u7528\uFF1F`);
      next.set("norestore", true);
      next.set("_backupevent", "jsrgfumou_backup");
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup("jsrgfumou_backup");
    },
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) == "card" && get.name(card) == "ying";
        },
        viewAs: { name: "chuqibuyi" },
        selectCard: 1,
        position: "hs",
        log: false,
        filterTarget(card, player, target) {
          const targets = lib.skill.jsrgfumou_backup.targets;
          if (!targets.includes(target) || ui.selected.targets.containsSome(targets)) {
            return false;
          }
          return lib.filter.targetEnabled.apply(this, arguments);
        },
        ai1(card) {
          return 6 - get.value(card);
        }
      },
      forbid: {
        charlotte: true,
        onremove: true,
        mod: {
          cardEnabled(card, player) {
            const color = get.color(card);
            if (color != "unsure" && player.getStorage("jsrgfumou_forbid").includes(color)) {
              return false;
            }
          },
          cardRespondable(card, player) {
            const color = get.color(card);
            if (color != "unsure" && player.getStorage("jsrgfumou_forbid").includes(color)) {
              return false;
            }
          },
          cardSavable(card, player) {
            const color = get.color(card);
            if (color != "unsure" && player.getStorage("jsrgfumou_forbid").includes(color)) {
              return false;
            }
          }
        },
        mark: true,
        intro: {
          content: "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA$\u724C"
        }
      }
    }
  },
  jsrgxuanfeng: {
    enable: "chooseToUse",
    filterCard: { name: "ying" },
    position: "hs",
    groupSkill: "shu",
    locked: false,
    viewAs: {
      name: "sha",
      nature: "stab",
      storage: { jsrgxuanfeng: true }
    },
    viewAsFilter(player) {
      if (player.group != "shu") {
        return false;
      }
      if (!player.countCards("hs", "ying")) {
        return false;
      }
    },
    prompt: "\u5C06\u4E00\u5F20\u3010\u5F71\u3011\u5F53\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u7684\u523A\u3010\u6740\u3011\u4F7F\u7528",
    check(card) {
      const val = get.value(card);
      return 5 - val;
    },
    mod: {
      targetInRange(card, player, target) {
        if (card.storage && card.storage.jsrgxuanfeng) {
          return true;
        }
      },
      cardUsable(card) {
        if (card.storage && card.storage.jsrgxuanfeng) {
          return Infinity;
        }
      }
    },
    ai: {
      order: 2,
      combo: "jsrgjinfa"
    }
  },
  //陆逊
  jsrgyoujin: {
    trigger: { player: "phaseUseBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => {
        return player.canCompare(current);
      });
    },
    direct: true,
    async content(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt2("jsrgyoujin"), (card, player2, target2) => {
        return player2.canCompare(target2);
      }).set("ai", (target2) => {
        if (!get.event().goon) {
          return 0;
        }
        return -get.attitude(get.player(), target2);
      }).set("goon", player.countCards("hs", ["shan", "caochuan"]) || player.getHp() >= 3).forResult();
      if (!result.bool) {
        return;
      }
      const { targets } = result, target = targets[0];
      player.logSkill("jsrgyoujin", target);
      const result2 = await player.chooseToCompare(target).set("small", true).forResult();
      player.addTempSkill("jsrgyoujin_forbid");
      player.markAuto("jsrgyoujin_forbid", [result2.num1]);
      target.addTempSkill("jsrgyoujin_forbid");
      target.markAuto("jsrgyoujin_forbid", [result2.num2]);
      if (!result2.tie) {
        const targets2 = [target, player];
        if (result2.bool) {
          targets2.reverse();
        }
        const sha = new lib.element.VCard({ name: "sha", isCard: true });
        if (targets2[0].canUse(sha, targets2[1], false)) {
          targets2[0].useCard(sha, targets2[1], false);
        }
      }
    },
    subSkill: {
      forbid: {
        charlotte: true,
        onremove: true,
        mod: {
          cardEnabled2(card, player) {
            if (get.itemtype(card) == "card" && player.getStorage("jsrgyoujin_forbid").some((num) => num > get.number(card))) {
              return false;
            }
          }
        },
        mark: true,
        intro: {
          content: "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u70B9\u6570\u5C0F\u4E8E$\u7684\u624B\u724C"
        }
      }
    }
  },
  jsrgdailao: {
    enable: "phaseUse",
    filter(event, player) {
      return !player.hasCard((card) => {
        return player.hasUseTarget(card, true, true);
      });
    },
    async content(event, trigger, player) {
      await player.showHandcards();
      await player.draw(2);
      const evt = event.getParent("phase", true);
      if (evt) {
        game.log(player, "\u7ED3\u675F\u4E86\u56DE\u5408");
        evt.num = evt.phaseList.length;
        evt.goto(11);
      }
      const evtx = event.getParent("phaseUse", true);
      if (evtx) {
        evtx.skipped = true;
      }
    },
    ai: {
      order: 1e-4,
      result: { player: 1 }
    }
  },
  jsrgzhubei: {
    trigger: { source: "damageBegin1" },
    forced: true,
    init(player) {
      player.addSkill("jsrgzhubei_record");
    },
    filter(event, player) {
      return event.player.hasHistory("damage", (evt) => {
        return evt.source == player;
      });
    },
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.num++;
    },
    subSkill: {
      record: {
        trigger: {
          global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        charlotte: true,
        silent: true,
        filter(event, player) {
          return game.hasPlayer((current) => {
            if (current.countCards("h")) {
              return false;
            }
            const evt = event.getl(current);
            return evt && evt.hs && evt.hs.length;
          });
        },
        async content(event, trigger, player) {
          game.countPlayer((current) => {
            if (current.countCards("h")) {
              return false;
            }
            const evt = trigger.getl(current);
            if (evt && evt.hs && evt.hs.length) {
              current.addTempSkill("jsrgzhubei_lost");
            }
          });
        }
      },
      lost: { charlotte: true }
    },
    mod: {
      cardUsableTarget(card, player, target) {
        if (target.hasSkill("jsrgzhubei_lost")) {
          return true;
        }
      }
    }
  },
  //赵云
  jsrglonglin: {
    audio: 2,
    trigger: {
      global: "useCardToPlayered"
    },
    usable: 1,
    filter(event, player) {
      if (event.player == player) {
        return false;
      }
      if (event.card.name != "sha") {
        return false;
      }
      return event.isFirstTarget && event.player.isPhaseUsing();
    },
    direct: true,
    async content(event, trigger, player) {
      const juedou = new lib.element.VCard({ name: "juedou", storage: { jsrglonglin: true }, isCard: true });
      const result = await player.chooseToDiscard(get.prompt2("jsrglonglin"), "he").set("ai", (card) => {
        if (get.event().goon) {
          return 5 - get.value(card);
        }
        return 0;
      }).set(
        "goon",
        (trigger.player.canUse(juedou, player) ? Math.max(0, get.effect(player, juedou, trigger.player, trigger.player)) : 0) + trigger.targets.map((target) => {
          return get.effect(target, trigger.card, trigger.player, player);
        }).reduce((p, c) => {
          return p + c;
        }, 0) < -4
      ).set("logSkill", ["jsrglonglin", trigger.player]).forResult();
      if (result.bool) {
        trigger.excluded.addArray(trigger.targets);
        await game.delayx();
        if (trigger.player.canUse(juedou, player)) {
          const result2 = await trigger.player.chooseBool(`\u662F\u5426\u89C6\u4E3A\u5BF9${get.translation(player)}\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\uFF1F`).set("choice", get.effect(player, juedou, trigger.player, trigger.player) >= 0).forResult();
          if (result2.bool) {
            player.addTempSkill("jsrglonglin_source");
            trigger.player.useCard(juedou, player);
          }
        }
      }
    },
    subSkill: {
      source: {
        trigger: { source: "damageSource" },
        charlotte: true,
        forced: true,
        popup: false,
        filter(event, player) {
          return event.card && event.card.storage && event.card.storage.jsrglonglin;
        },
        async content(event, trigger, player) {
          player.line(trigger.player);
          trigger.player.addTempSkill("jsrglonglin_forbid", "phaseUseAfter");
        }
      },
      forbid: {
        mod: {
          cardEnabled(card, player) {
            if (!card.cards) {
              return;
            }
            if (card.cards.some((cardx) => get.position(cardx) == "h")) {
              return false;
            }
          },
          cardSavable(card, player) {
            if (!card.cards) {
              return;
            }
            if (card.cards.some((cardx) => get.position(cardx) == "h")) {
              return false;
            }
          }
        },
        charlotte: true,
        mark: true,
        intro: {
          content: "\u4E0D\u80FD\u4F7F\u7528\u624B\u724C"
        }
      }
    }
  },
  jsrgzhendan: {
    audio: 2,
    enable: ["chooseToUse", "chooseToRespond"],
    filter(event, player) {
      if (event.type == "wuxie") {
        return false;
      }
      if (!_status.connectMode && !player.countCards("hs", (card) => {
        return get.type2(card) != "basic";
      })) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (info[0] != "basic") {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const vcards = get.inpileVCardList((info) => {
          if (info[0] != "basic") {
            return false;
          }
          return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
        });
        return ui.create.dialog("\u9547\u80C6", [vcards, "vcard"]);
      },
      check(button) {
        if (get.event().getParent().type != "phase") {
          return 1;
        }
        return get.player().getUseValue({ name: button.link[2], nature: button.link[3] });
      },
      backup(links, player) {
        return {
          audio: "jsrgzhendan",
          popname: true,
          viewAs: { name: links[0][2], nature: links[0][3] },
          filterCard(card, player2) {
            return get.type2(card) != "basic";
          },
          selectCard: 1,
          position: "hs"
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u624B\u724C\u5F53" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528\u6216\u6253\u51FA";
      }
    },
    hiddenCard(player, name) {
      return get.type(name) == "basic" && player.countCards("hs") > 0;
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        return player.countCards("hs") > 0;
      },
      order: 0.5,
      result: {
        player(player) {
          if (get.event().dying) {
            return get.attitude(player, get.event().dying);
          }
          return 1;
        }
      }
    },
    group: "jsrgzhendan_damage",
    subSkill: {
      backup: {},
      damage: {
        audio: "jsrgzhendan",
        trigger: {
          player: "damageEnd",
          global: "roundEnd"
        },
        filter(event, player) {
          if (event.name === "damage" && !player.isTempBanned("olzhendan")) {
            return true;
          }
          const history = _status.globalHistory;
          if (event.name !== "damage" || !history[history.length - 1].isRound) {
            for (let i = history.length - (event.name === "damage" ? 2 : 1); i >= 0; i--) {
              if (game.hasPlayer2((current) => {
                const actionHistory = current.actionHistory[i];
                return actionHistory.isMe && !actionHistory.isSkipped;
              })) {
                return true;
              }
              if (history[i].isRound) {
                break;
              }
            }
          }
          return false;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          const history = _status.globalHistory;
          let num = 0;
          if (trigger.name !== "damage" || !history[history.length - 1].isRound) {
            for (let i = history.length - (trigger.name === "damage" ? 2 : 1); i >= 0; i--) {
              game.hasPlayer2((current) => {
                const actionHistory = current.actionHistory[i];
                return actionHistory.isMe && !actionHistory.isSkipped;
              }) && num++;
              if (num === 5 || history[i].isRound) {
                break;
              }
            }
          }
          num > 0 && await player.draw(num);
          trigger.name === "damage" && player.tempBanSkill("jsrgzhendan", "roundStart");
        }
      }
    }
  },
  //司马懿
  jsrgyingshi: {
    trigger: { player: "turnOverAfter" },
    async content(event, trigger, player) {
      const number = game.dead.length > 2 ? 5 : 3;
      const cards2 = get.bottomCards(number);
      game.cardsGotoOrdering(cards2);
      const next = player.chooseToMove("allowChooseAll");
      next.set("list", [["\u724C\u5806\u9876"], ["\u724C\u5806\u5E95", cards2.reverse()]]);
      next.set("prompt", "\u9E70\u770E\uFF1A\u70B9\u51FB\u6216\u62D6\u52A8\u5C06\u724C\u79FB\u52A8\u5230\u724C\u5806\u9876\u6216\u724C\u5806\u5E95");
      next.processAI = (list) => {
        const cards3 = list[1][1], player2 = _status.event.player;
        const top2 = [];
        const judges = player2.getCards("j");
        let stopped = false;
        if (!player2.hasWuxie()) {
          for (let i = 0; i < judges.length; i++) {
            const judge = get.judge(judges[i]);
            cards3.sort((a, b) => judge(b) - judge(a));
            if (judge(cards3[0]) < 0) {
              stopped = true;
              break;
            } else {
              top2.unshift(cards3.shift());
            }
          }
        }
        let bottom2;
        if (!stopped) {
          cards3.sort((a, b) => get.value(b, player2) - get.value(a, player2));
          while (cards3.length) {
            if (get.value(cards3[0], player2) <= 5) {
              break;
            }
            top2.unshift(cards3.shift());
          }
        }
        bottom2 = cards3;
        return [top2, bottom2];
      };
      const { moved } = await next.forResult();
      const top = moved[0];
      const bottom = moved[1];
      top.reverse();
      game.cardsGotoPile(top.concat(bottom), ["top_cards", top], (event2, card) => {
        if (event2.top_cards.includes(card)) {
          return ui.cardPile.firstChild;
        }
        return null;
      });
      player.popup(get.cnNumber(top.length) + "\u4E0A" + get.cnNumber(bottom.length) + "\u4E0B");
      game.log(player, "\u5C06" + get.cnNumber(top.length) + "\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876");
      await game.delayx();
    },
    ai: {
      combo: "jsrgtuigu"
    }
  },
  jsrgtuigu: {
    trigger: { player: "phaseBegin" },
    prompt2(event, player) {
      const num = Math.floor(game.countPlayer() / 2);
      return `\u4F60\u7FFB\u9762\uFF0C\u4EE4\u4F60\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+${num}\uFF0C\u6478${get.cnNumber(num)}\u5F20\u724C\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u89E3\u7532\u5F52\u7530\u3011\uFF08\u76EE\u6807\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u8FD9\u4E9B\u724C\u76F4\u5230\u5176\u4E0B\u56DE\u5408\u7ED3\u675F\uFF09\u3002`;
    },
    group: ["jsrgtuigu_insert", "jsrgtuigu_recover"],
    async content(event, trigger, player) {
      await player.turnOver();
      const num = Math.floor(game.countPlayer() / 2);
      player.addTempSkill("jsrgtuigu_handcard");
      player.addMark("jsrgtuigu_handcard", num, false);
      await player.draw(num);
      const jiejia = new lib.element.VCard({ name: "jiejia", storage: { jsrgtuigu: true }, isCard: true });
      if (player.hasUseTarget(jiejia)) {
        player.addTempSkill("jsrgtuigu_block");
        await player.chooseUseTarget(jiejia, true);
      }
    },
    subSkill: {
      insert: {
        audio: "jsrgtuigu",
        trigger: { global: "roundEnd" },
        filter(event, player) {
          const curLen = player.actionHistory.length;
          for (let i = curLen - 1; i >= 0; i--) {
            const history = player.actionHistory[i];
            if (history.isMe && !history.isSkipped) {
              return false;
            }
            if (history.isRound) {
              break;
            }
          }
          return true;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          player.insertPhase();
        }
      },
      recover: {
        audio: "jsrgtuigu",
        trigger: {
          player: "loseAfter",
          global: ["gainAfter", "equipAfter", "addJudgeAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          if (player.isHealthy()) {
            return false;
          }
          const evt = event.getl(player);
          return evt && evt.es && evt.es.length > 0;
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          await player.recover();
        }
      },
      handcard: {
        markimage: "image/card/handcard.png",
        intro: {
          content(storage, player) {
            return "\u624B\u724C\u4E0A\u9650+" + storage;
          }
        },
        onremove: true,
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("jsrgtuigu_handcard");
          }
        }
      },
      block: {
        trigger: { global: "gainAfter" },
        filter(event, player) {
          if (event.getParent().name != "jiejia") {
            return false;
          }
          const card = event.getParent(2).card;
          if (card && card.storage && card.storage.jsrgtuigu) {
            return true;
          }
          return false;
        },
        charlotte: true,
        forced: true,
        silent: true,
        async content(event, trigger, player) {
          trigger.player.addGaintag(trigger.cards, "jsrgtuigu");
          trigger.player.addTempSkill("jsrgtuigu_blocked", { player: "phaseAfter" });
        }
      },
      blocked: {
        mod: {
          cardEnabled2(card) {
            if (get.itemtype(card) == "card" && card.hasGaintag("jsrgtuigu")) {
              return false;
            }
          }
        },
        charlotte: true,
        forced: true,
        popup: false,
        onremove(player) {
          player.removeGaintag("jsrgtuigu");
        }
      }
    }
  },
  //郭循
  jsrgeqian: {
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      if (!event.isFirstTarget || event.targets.length != 1 || event.target == player) {
        return false;
      }
      if (event.card.name == "sha") {
        return true;
      }
      return event.getParent(3).name == "xumou_jsrg";
    },
    prompt2(event, player) {
      return `\u4EE4${get.translation(event.card)}\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\uFF0C\u4E14\u4F60\u83B7\u5F97${get.translation(event.target)}\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u4EE4\u4F60\u672C\u56DE\u5408\u81F3\u5176\u7684\u8DDD\u79BB+2`;
    },
    group: "jsrgeqian_prepare",
    logTarget: "target",
    async content(event, trigger, player) {
      if (trigger.addCount !== false) {
        trigger.addCount = false;
        let stat = player.getStat().card, name = trigger.card.name;
        if (typeof stat[name] == "number") {
          stat[name]--;
        }
      }
      await player.gainPlayerCard(trigger.target, "he", true);
      const result = await trigger.target.chooseBool(`\u662F\u5426\u4EE4${get.translation(player)}\u81F3\u4F60\u7684\u8DDD\u79BB\u4E8E\u672C\u56DE\u5408\u5185+2\uFF1F`).set("ai", () => true).forResult();
      if (result == null ? void 0 : result.bool) {
        player.addTempSkill("jsrgeqian_distance");
        if (!player.storage.jsrgeqian_distance) {
          player.storage.jsrgeqian_distance = {};
        }
        const id = trigger.target.playerid;
        if (typeof player.storage.jsrgeqian_distance[id] != "number") {
          player.storage.jsrgeqian_distance[id] = 0;
        }
        player.storage.jsrgeqian_distance[id] += 2;
        player.markSkill("jsrgeqian_distance");
      }
    },
    subSkill: {
      prepare: {
        audio: "jsrgeqian",
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return player.countCards("h") && !player.isDisabledJudge();
        },
        direct: true,
        async content(event, trigger, player) {
          var _a;
          while (player.countCards("h") && !player.isDisabledJudge()) {
            const result = await player.chooseCard(get.prompt("jsrgeqian"), "\u4F60\u53EF\u4EE5\u84C4\u8C0B\u4EFB\u610F\u6B21").set("ai", (card) => {
              const player2 = get.player();
              if (player2.hasValueTarget(card)) {
                return player2.getUseValue(card);
              }
              return 0;
            }).forResult();
            if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
              await player.addJudge({ name: "xumou_jsrg" }, result.cards);
            } else {
              break;
            }
          }
        }
      },
      distance: {
        onremove: true,
        charlotte: true,
        mod: {
          globalFrom(player, target, distance) {
            if (!player.storage.jsrgeqian_distance) {
              return;
            }
            const dis = player.storage.jsrgeqian_distance[target.playerid];
            if (typeof dis == "number") {
              return distance + dis;
            }
          }
        },
        intro: {
          content(storage, player) {
            if (!storage) {
              return;
            }
            const map = _status.connectMode ? lib.playerOL : game.playerMap;
            let str = `\u4F60\u672C\u56DE\u5408\uFF1A`;
            for (const id in storage) {
              str += "<li>\u81F3" + get.translation(map[id]) + "\u7684\u8DDD\u79BB+" + storage[id];
            }
            return str;
          }
        }
      }
    }
  },
  jsrgfusha: {
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    filter(event, player) {
      return game.countPlayer((current) => {
        return player.inRange(current);
      }) == 1;
    },
    filterTarget(card, player, target) {
      return player.inRange(target);
    },
    selectTarget: -1,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      event.target.damage(Math.min(game.countPlayer2(), player.getAttackRange()));
    },
    ai: {
      order: 1,
      result: {
        target: -2
      }
    }
  },
  //大小虎
  jsrgdaimou: {
    trigger: {
      global: "useCardToPlayer"
    },
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      const list = player.getStorage("jsrgdaimou_used");
      if (event.target != player) {
        return !list.includes("other") && !player.isDisabledJudge();
      }
      return !list.includes("me") && player.hasCard((card) => {
        return (card.viewAs || card.name) == "xumou_jsrg" && lib.filter.cardDiscardable(card, player, "jsrgdaimou");
      }, "j");
    },
    async cost(event, trigger, player) {
      if (trigger.target == player) {
        event.result = { bool: true };
      } else {
        event.result = await player.chooseBool(get.prompt(event.skill), "\u4F60\u53EF\u4EE5\u7528\u724C\u5806\u9876\u7684\u724C\u84C4\u8C0B").set("ai", () => true).forResult();
      }
    },
    async content(event, trigger, player) {
      player.addTempSkill("jsrgdaimou_used");
      player.markAuto("jsrgdaimou_used", trigger.target == player ? "me" : "other");
      if (trigger.target == player) {
        const { bool, links } = await player.chooseButton(
          [
            "\u6B86\u8C0B\uFF1A\u8BF7\u5F03\u7F6E\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u84C4\u8C0B\u724C",
            player.getCards("j", (card) => {
              return (card.viewAs || card.name) == "xumou_jsrg";
            })
          ],
          true
        ).set("filterButton", (button) => {
          return lib.filter.cardDiscardable(button.link, get.player(), "jsrgdaimou");
        }).set("ai", ({ link }) => {
          var _a;
          const player2 = get.player(), card = (_a = link.cards) == null ? void 0 : _a[0];
          if (!card) {
            return 0;
          }
          if (!player2.hasValueTarget(card)) {
            return 200;
          }
          if (player2.countCards(
            "j",
            (cardx) => {
              var _a2;
              return (_a2 = cardx == null ? void 0 : cardx.cards) == null ? void 0 : _a2.some((cardxx) => {
                return cardxx.name == card.name;
              });
            }
          ) > 1) {
            return 101;
          }
          return 1 / Math.max(0.01, player2.getUseValue(link));
        }).forResult();
        if (bool) {
          await player.discard(links);
        }
      } else {
        await player.addJudge({ name: "xumou_jsrg" }, get.cards());
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  jsrgfangjie: {
    trigger: { player: "phaseZhunbeiBegin" },
    direct: true,
    async content(event, trigger, player) {
      if (!player.hasCard((card) => {
        return (card.viewAs || card.name) == "xumou_jsrg";
      }, "j")) {
        player.logSkill("jsrgfangjie");
        await player.recover();
        await player.draw();
      } else {
        const { bool, links } = await player.chooseButton(
          [
            "\u662F\u5426\u5F03\u7F6E\u533A\u57DF\u91CC\u7684\u4EFB\u610F\u5F20\u84C4\u8C0B\u724C\u5E76\u5931\u53BB\u3016\u82B3\u6D01\u3017\uFF1F",
            player.getCards("j", (card) => {
              return (card.viewAs || card.name) == "xumou_jsrg";
            })
          ],
          [1, Infinity],
          "allowChooseAll"
        ).set("filterButton", (button) => {
          return lib.filter.cardDiscardable(button.link, get.player(), "jsrgdaimou");
        }).set("ai", () => 0).forResult();
        if (bool) {
          player.logSkill("jsrgfangjie");
          await player.discard(links);
          player.removeSkills("jsrgfangjie");
        }
      }
    }
  },
  //曹芳
  jsrgzhaotu: {
    enable: "chooseToUse",
    viewAs: { name: "lebu" },
    position: "hes",
    round: 1,
    viewAsFilter(player) {
      return player.countCards("hes");
    },
    filterCard(card, player) {
      return get.color(card) == "red" && get.type2(card) != "trick";
    },
    onuse(result, player) {
      player.tempBanSkill("jsrgzhaotu", null, false);
      const next = result.targets[0].insertPhase();
      next.skill = "jsrgzhaotu";
      result.targets[0].when({
        player: "phaseBegin"
      }).filter((evt) => evt.skill == "jsrgzhaotu").step(async (event, trigger, player2) => {
        player2.addTempSkill("jsrgzhaotu_handcard");
        player2.addMark("jsrgzhaotu_handcard", 2, false);
      });
    },
    subSkill: {
      handcard: {
        intro: {
          content(storage, player) {
            return "\u624B\u724C\u4E0A\u9650-" + storage;
          }
        },
        charlotte: true,
        onremove: true,
        mod: {
          maxHandcard(player, num) {
            return num - player.countMark("jsrgzhaotu_handcard");
          }
        }
      }
    },
    ai: {
      order: 5,
      result: {
        target(player, target) {
          let dis = 0.5 - 0.75 * target.needsToDiscard(2, null, true);
          if (dis > 0) {
            return dis;
          }
          if (player.hasSkill("jsrgjingju") && player.hasZhuSkill("jsrgweizhui") && get.attitude(player, target) > 0) {
            return game.countPlayer((current) => {
              if (current === player || current === target || current.group !== "wei") {
                return false;
              }
              return player.hasZhuSkill("jsrgweizhui", current) && get.attitude(player, current) > 0;
            });
          }
          return dis;
        }
      }
    }
  },
  jsrgjingju: {
    enable: "chooseToUse",
    filter(event, player) {
      if (event.type == "wuxie" || event.jsrgjingju) {
        return false;
      }
      if (!player.canMoveCard(
        null,
        false,
        game.filterPlayer((i) => i != player),
        player,
        (card) => {
          if (card.cards) {
            return get.position(card.cards[0]) == "j";
          }
          return get.position(card) == "j";
        }
      )) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (info[0] != "basic") {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const vcards = get.inpileVCardList((info) => {
          if (info[0] != "basic") {
            return false;
          }
          return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
        });
        return ui.create.dialog("\u60CA\u60E7", [vcards, "vcard"], "hidden");
      },
      check(button) {
        let player = _status.event.player;
        if (get.event().getParent().type != "phase") {
          return 1;
        }
        return get.player().getUseValue({ name: button.link[2], nature: button.link[3] }) + game.countPlayer((current) => {
          if (current === player || current.group !== "wei") {
            return false;
          }
          return player.hasZhuSkill("jsrgweizhui", current) && get.attitude(player, current) > 0;
        });
      },
      backup(links, player) {
        return {
          filterCard: () => false,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            isCard: true
          },
          log: false,
          selectCard: -1,
          async precontent(event, trigger, player2) {
            const result = await player2.moveCard({
              prompt: "\u60CA\u60E7\uFF1A\u5C06\u5176\u4ED6\u89D2\u8272\u5224\u5B9A\u533A\u91CC\u7684\u724C\u79FB\u52A8\u81F3\u4F60\u7684\u5224\u5B9A\u533A",
              sourceTargets: game.filterPlayer((current) => current !== player2),
              aimTargets: [player2],
              filter(card) {
                if ("cards" in card) {
                  return get.position(card.cards[0]) === "j";
                }
                return get.position(card) === "j";
              }
            }).set("logSkill", "jsrgjingju").forResult();
            if (!result.bool) {
              const parent = event.getParent();
              if (parent != null) {
                parent.jsrgjingju = true;
                parent.goto(0);
                delete parent.openskilldialog;
              }
              return;
            }
            await game.delayx();
          }
        };
      },
      prompt(links, player) {
        return "\u9009\u62E9" + get.translation(links[0][3] || "") + "\u3010" + get.translation(links[0][2]) + "\u3011\u7684\u76EE\u6807";
      }
    },
    ai: {
      order() {
        const player = get.player(), event = _status.event;
        if (player.canMoveCard(null, false, game.filterPlayer(), player, (card) => {
          return get.position(card) == "j";
        })) {
          if (event.type == "dying") {
            if (event.filterCard({ name: "tao" }, player, event)) {
              return 0.5;
            }
          } else {
            if (event.filterCard({ name: "tao" }, player, event) || event.filterCard({ name: "shan" }, player, event)) {
              return 4;
            }
            if (event.filterCard({ name: "sha" }, player, event)) {
              return 2.9;
            }
          }
        }
        return 0;
      },
      save: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        return player.canMoveCard(null, false, game.filterPlayer(), player, (card) => {
          return get.position(card) == "j";
        });
      },
      result: {
        player(player) {
          if (get.event().type == "dying") {
            return get.attitude(player, get.event().dying);
          }
          return 1;
        }
      }
    }
  },
  jsrgweizhui: {
    trigger: { global: "phaseJieshuBegin" },
    zhuSkill: true,
    direct: true,
    filter(event, player) {
      return player != event.player && event.player.group == "wei" && event.player.isIn() && player.hasZhuSkill("jsrgweizhui", event.player);
    },
    async content(event, trigger, player) {
      const { bool, cards: cards2 } = await trigger.player.chooseCard(`\u662F\u5426\u54CD\u5E94${get.translation(player)}\u7684\u4E3B\u516C\u6280\u3010\u5371\u5760\u3011\uFF1F`, "\u5C06\u4E00\u5F20\u9ED1\u8272\u624B\u724C\u5F53\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u5BF9\u5176\u4F7F\u7528", (card, player2) => {
        if (get.color(card) != "black") {
          return false;
        }
        return player2.canUse(get.autoViewAs({ name: "guohe" }, [card]), get.event().target);
      }).set("target", player).set("ai", (card) => {
        if (get.effect(get.event().target, get.autoViewAs({ name: "guohe" }, [card]), player) <= 0) {
          return 0;
        }
        return 7 - get.value(card);
      }).forResult();
      if (bool) {
        trigger.player.logSkill("jsrgweizhui", player);
        trigger.player.useCard(get.autoViewAs({ name: "guohe" }, cards2), cards2, player);
      }
    }
  },
  //孙峻
  jsrgyaoyan: {
    trigger: { player: "phaseZhunbeiBegin" },
    multiline: true,
    multitarget: true,
    logTarget: () => game.filterPlayer().sortBySeat(),
    async content(event, trigger, player) {
      const { targets } = event;
      const toDebateList = [];
      while (targets.length) {
        const current = targets.shift();
        if (!current.isIn()) {
          continue;
        }
        const { bool } = await current.chooseBool(`\u662F\u5426\u54CD\u5E94${get.translation(player)}\u7684\u3010\u9080\u5BB4\u3011\uFF0C\u4E8E\u56DE\u5408\u7ED3\u675F\u53C2\u4E0E\u8BAE\u4E8B\uFF1F`).set(
          "choice",
          (() => {
            if (current === player) {
              return true;
            }
            const att = get.attitude(current, player);
            if (att > 0) {
              if (!toDebateList.includes(player)) {
                return false;
              }
              return true;
            } else {
              if (!player.hasCards("h")) {
                return false;
              }
              if (Math.ceil([...toDebateList, current].length / 2) <= [...toDebateList, current].filter((currentx) => get.attitude(currentx, player) < 0).length) {
                return true;
              }
              if (!player.hasCards("h", { color: "red" })) {
                return false;
              }
              const num1 = game.countPlayer((currentx) => get.attitude(current, currentx) < 0 && currentx.hasCards("h") && toDebateList.includes(currentx));
              const num2 = game.countPlayer((currentx) => get.attitude(currentx, player) > 0 && currentx.hasCards("h") && toDebateList.includes(currentx));
              if (num1 >= num2 + 2) {
                return true;
              }
              if (num1 >= num2) {
                return Math.random() < 0.5;
              }
              return Math.random() < 0.2;
            }
          })()
        ).forResult();
        if (bool) {
          toDebateList.add(current);
          if (current == player) {
            current.chat(["\u611F\u8C22\u8BF8\u4F4D\u524D\u6765\u4F1A\u76DF\uFF01", "\u5217\u4F4D\u8BF8\u516C\uFF01\u5BF9\u9152\uFF01\u5F53\u6B4C\uFF01"].randomGet());
          } else {
            const list = ["\u6211\u662F\u4E0D\u4F1A\u5BA2\u6C14\u7684\uFF01", "\u6765\u554A\uFF01\u6362\u5927\u76CF", "\u662F\u554A\uFF0C\u5403\u4EC0\u4E48"];
            if (toDebateList.length > 1) {
              list.add("\u90A3\u597D\u554A\uFF01\u4ED6\u53C2\u4F1A\u6211\u4E5F\u53C2\u4F1A\uFF01");
            }
            current.chat(list.randomGet());
          }
          game.log(current, "#g\u540C\u610F", "\u53C2\u52A0", player, "\u7684\u8BAE\u4E8B");
          await game.delay();
        } else {
          if (!toDebateList.includes(player)) {
            if (current == player) {
              current.chat(["\u6211\u548C\u4F60\u4EEC\u5F00\u73A9\u7B11\u5462\uFF1F\uFF01", "\u5BB9\u6211\u544A\u8001\u8FD8\u4E61", "\u6211\u5C31\u4E0D\u80FD\u6B47\u4F1A\u513F\u5417\uFF1F\uFF01"].randomGet());
            } else {
              current.chat(["\u4F60\u8D70\u4E86\uFF0C\u6211\u4EEC\u5403\u4EC0\u4E48\uFF1F", "\u63A5\u7740\u594F\u4E50\u63A5\u7740\u821E\uFF01"].randomGet());
            }
          } else {
            current.addExpose(0.3);
            current.chat(["\u5B59\u4EC0\u4E48\uFF1F\u5CFB\u4EC0\u4E48\uFF1F\u6CA1\u542C\u8BF4\u8FC7", "\u4ED6\u8BF7\u6211\u4EEC\u4E86\u5417\uFF1F"].randomGet());
          }
          game.log(current, "#r\u62D2\u7EDD", "\u53C2\u52A0", player, "\u7684\u8BAE\u4E8B");
          await game.delay();
        }
      }
      if (toDebateList.length) {
        player.addTempSkill("jsrgyaoyan_hold");
        player.markAuto("jsrgyaoyan_hold", toDebateList);
      }
    },
    subSkill: {
      hold: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u5DF2\u9080\u8BF7$\u4E8E\u56DE\u5408\u7ED3\u675F\u65F6\u8BAE\u4E8B" },
        trigger: { player: "phaseEnd" },
        filter(event, player) {
          return player.getStorage("jsrgyaoyan_hold").some((current) => current.isIn());
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const list = player.getStorage(event.name).filter((current) => current.isIn());
          player.removeSkill(event.name);
          const others = game.filterPlayer().removeArray(list).filter((current) => current != player && current.hasGainableCards(player, "h"));
          await player.chooseToDebate(list).set("others", others).set("ai", (card) => {
            const evt = get.event();
            const { player: player2, source } = evt;
            const { targets, others: others2 } = evt.getParent(2);
            const att = get.attitude(player2, source);
            if (!others2.length) {
              const color = att > 0 ? "black" : "red";
              if (get.color(card) == color) {
                return 10;
              }
              return Math.random();
            } else {
              if (get.color(card) == "red") {
                return 10;
              }
              return Math.random();
            }
          }).set("aiCard", (target) => {
            const evt = get.event();
            const { player: player2, source } = evt;
            const { targets, others: others2 } = evt.getParent(2);
            const att = get.attitude(target, source);
            if (!others2.length) {
              const color = att > 0 ? "black" : "red";
              let hs = target.getCards("h", { color });
              if (!hs.length) {
                hs = target.getCards("h");
              }
              return { bool: true, cards: [hs.randomGet()] };
            } else {
              let hs = target.getCards("h", { color: "red" });
              if (!hs.length) {
                hs = target.getCards("h");
              }
              return { bool: true, cards: [hs.randomGet()] };
            }
          }).set("callback", async (event2) => {
            const { bool, opinion, targets } = event2.debateResult;
            if (bool && opinion && ["red", "black"].includes(opinion)) {
              if (opinion == "red") {
                const notDebated = game.filterPlayer().removeArray(targets).filter((current) => current != player && current.hasGainableCards(player, "h"));
                if (notDebated.length) {
                  const result = await player.chooseTarget("\u9080\u5BB4\uFF1A\u83B7\u5F97\u4EFB\u610F\u540D\u672A\u8BAE\u4E8B\u7684\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C", [1, Infinity], true, (card, player2, target) => {
                    var _a;
                    return (_a = get.event().targets) == null ? void 0 : _a.includes(target);
                  }).set("targets", notDebated).set("ai", (target) => {
                    const player2 = get.player();
                    const att = get.attitude(player2, target);
                    return -att;
                  }).forResult();
                  if (result == null ? void 0 : result.bool) {
                    const targets2 = result.targets.sortBySeat();
                    player.line(targets2, "green");
                    await player.gainMultiple(targets2);
                  }
                }
              } else {
                const result = await player.chooseTarget("\u9080\u5BB4\uFF1A\u4F60\u53EF\u4EE5\u5BF9\u672C\u6B21\u53C2\u4E0E\u8BAE\u4E8B\u7684\u4E00\u540D\u89D2\u8272\u9020\u62102\u70B9\u4F24\u5BB3", (card, player2, target) => {
                  return get.event().targets.includes(target);
                }).set("targets", targets).set("ai", (target) => {
                  const player2 = get.player();
                  return get.damageEffect(target, player2, player2);
                }).forResult();
                if (result == null ? void 0 : result.bool) {
                  player.line(result.targets[0]);
                  await result.targets[0].damage(2);
                }
              }
            }
          });
        }
      }
    }
  },
  jsrgbazheng: {
    trigger: { global: "debateShowOpinion" },
    filter(event, player) {
      if (!event.targets.includes(player)) {
        return false;
      }
      const damagedPlayers = player.getHistory("sourceDamage").map((evt) => evt.player).toUniqued();
      let dissent;
      const colors = ["red", "black"];
      for (const color of colors) {
        if (event[color].some((i) => i[0] == player)) {
          dissent = colors.find((i) => i != color);
          break;
        }
      }
      return event[dissent].some((i) => damagedPlayers.includes(i[0]));
    },
    forced: true,
    locked: false,
    direct: true,
    async content(event, trigger, player) {
      let myOpinion, dissent;
      const colors = ["red", "black"];
      for (const color of colors) {
        if (trigger[color].some((i) => i[0] == player)) {
          myOpinion = color;
          dissent = colors.find((i) => i != color);
          break;
        }
      }
      const damagedPlayers = player.getHistory("sourceDamage").map((evt) => evt.player).toUniqued();
      let dissident = [];
      for (let i = 0; i < trigger[dissent].length; i++) {
        const pair = trigger[dissent][i];
        if (damagedPlayers.includes(pair[0])) {
          dissident.push(pair[0]);
          trigger[myOpinion].push(pair);
          trigger[dissent].splice(i--, 1);
        }
      }
      player.logSkill("jsrgbazheng", dissident);
    },
    ai: {
      combo: "jsrgyaoyan"
    }
  },
  //刘永
  jsrgdanxin: {
    enable: "chooseToUse",
    onChooseToUse(event) {
      if (game.online) {
        return;
      }
      const count = event.player.getHistory("useSkill", (evt) => evt.skill == "jsrgdanxin").length + 1;
      event.set("jsrgdanxin_count", count);
    },
    viewAs: {
      name: "tuixinzhifu",
      storage: { jsrgdanxin: true }
    },
    filterCard: true,
    selectCard() {
      const count = get.event().jsrgdanxin_count;
      return count;
    },
    check(card) {
      let val = get.value(card);
      if (get.suit(card) == "heart") {
        return 1 / Math.max(0.1, val);
      }
      return 6 - val;
    },
    position: "hes",
    async precontent(event, trigger, player) {
      player.addTempSkill("jsrgdanxin_effect");
    },
    ai: {
      order(item, player) {
        if (game.hasPlayer((current) => player != current && player.canUse({ name: "tuixinzhifu" }, current) && get.effect(current, "jsrgdanxin", player, player) > 0)) {
          return 10;
        }
        return 5;
      },
      result: {
        target(player, target) {
          if (player.isDamaged() || get.attitude(player, target) > 0 && target.isDamaged()) {
            const bool = player.hasSkillTag("viewHandcard", null, target, true) && target.hasCard({ suit: "heart" }, "h") || target.hasCard((card) => {
              if (["e", "j"].includes(get.position(card))) {
                return get.suit(card) == "heart";
              }
              return get.suit(card) == "heart" && card.isKnownBy(player);
            }, "hej");
            return 1 + get.recoverEffect(player, player, player) + get.recoverEffect(target, player, player) + bool ? 2 : 0;
          }
          return lib.card.tuixinzhifu.ai.result.target(player, target);
        }
      }
    },
    subSkill: {
      effect: {
        trigger: {
          player: ["gainPlayerCardBefore", "chooseToGiveBefore"],
          global: "gainAfter"
        },
        filter(event, player, name) {
          var _a, _b;
          const level = name != "gainAfter" ? 1 : 2;
          return (_b = (_a = event.getParent(level).card) == null ? void 0 : _a.storage) == null ? void 0 : _b.jsrgdanxin;
        },
        forced: true,
        popup: false,
        charlotte: true,
        async content(event, trigger, player) {
          if (event.triggername == "gainAfter") {
            const { targets } = trigger.getParent(2);
            await player.showCards(trigger.cards);
            if (trigger.cards.some((card) => get.suit(card) == "heart")) {
              const owners = trigger.cards.filter((card) => get.suit(card) == "heart").map((card) => get.owner(card)).toUniqued();
              for (const owner of owners) {
                if (owner && owner.isIn()) {
                  await owner.recover();
                  await owner.draw();
                }
              }
            }
            if (trigger.player == player) {
              return;
            }
            player.addTempSkill("jsrgdanxin_distance");
            if (!player.storage.jsrgdanxin_distance) {
              player.storage.jsrgdanxin_distance = {};
            }
            const id = targets[0].playerid;
            if (typeof player.storage.jsrgdanxin_distance[id] != "number") {
              player.storage.jsrgdanxin_distance[id] = 0;
            }
            player.storage.jsrgdanxin_distance[id]++;
            player.markSkill("jsrgdanxin_distance");
          } else if (event.triggername == "gainPlayerCardBefore") {
            trigger.ai = (button) => {
              const { player: player2, target } = get.event();
              const { link: card } = button;
              if (get.recoverEffect(player2, player2, player2) > 0 && get.suit(card) == "heart") {
                return 10;
              }
              if (get.attitude(player2, target) > 0) {
                if (get.position(card) == "j") {
                  const cardj = card.viewAs ? { name: card.viewAs } : card;
                  return get.effect(target, cardj, target, player2) < 0 ? 11 : 0;
                } else if (get.position(card) == "e") {
                  return get.value(card, target) <= 0 ? 5 : 0;
                } else {
                  return 6 - get.value(card);
                }
              }
              return get.value(card);
            };
          } else {
            trigger.ai = (card) => {
              const { player: player2, target } = get.event();
              const recover = get.suit(card) == "heart" ? get.recoverEffect(target, player2, player2) : 0;
              if (get.attitude(player2, target) > 0) {
                return recover + get.value(card);
              }
              return recover + 6 - get.value(card);
            };
          }
        }
      },
      distance: {
        onremove: true,
        charlotte: true,
        mod: {
          globalFrom(player, target, distance) {
            if (!player.storage.jsrgdanxin_distance) {
              return;
            }
            const dis = player.storage.jsrgdanxin_distance[target.playerid];
            if (typeof dis == "number") {
              return distance + dis;
            }
          }
        },
        intro: {
          content(storage, player) {
            if (!storage) {
              return;
            }
            const map = _status.connectMode ? lib.playerOL : game.playerMap;
            let str = `\u4F60\u672C\u56DE\u5408\uFF1A`;
            for (const id in storage) {
              str += "<li>\u81F3" + get.translation(map[id]) + "\u7684\u8DDD\u79BB+" + storage[id];
            }
            return str;
          }
        }
      }
    }
  },
  jsrgfengxiang: {
    audio: "fengxiang",
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    forced: true,
    direct: true,
    filter(event, player, name) {
      const key = name == "damageEnd" ? "damage" : "sourceDamage";
      if (player.getHistory(key).indexOf(event) !== 0) {
        return false;
      }
      return game.hasPlayer((current) => {
        return current.countCards("e");
      });
    },
    async content(event, trigger, player) {
      const { bool, targets } = await player.chooseTarget(
        "\u5C01\u4E61\uFF1A\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u6362\u88C5\u5907\u533A\u91CC\u7684\u6240\u6709\u724C",
        (card, player2, target) => {
          return target.countCards("e") + player2.countCards("e") > 0 && player2 != target;
        },
        true
      ).set("ai", (target) => {
        const player2 = get.player();
        const att = get.attitude(player2, target);
        let delta = get.value(target.getCards("e"), player2) - get.value(player2.getCards("e"), player2);
        if (att > 0) {
          if (delta < 0) {
            delta += att / 3;
          }
        } else {
          if (delta < 0) {
            delta -= att / 3;
          }
        }
        return delta;
      }).forResult();
      if (bool) {
        player.logSkill("jsrgfengxiang", targets[0]);
        const num = player.countCards("e");
        await player.swapEquip(targets[0]);
        const delta = num - player.countCards("e");
        if (delta > 0) {
          await player.draw(delta);
        }
      }
    }
  },
  jsrgfuhai: {
    audio: "xinfu_fuhai",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => {
        return current.countCards("h") && current != player;
      });
    },
    filterTarget(card, player, target) {
      return target.countCards("h") && target != player;
    },
    selectTarget: -1,
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat();
      const next = player.chooseCardOL(targets, "\u8BF7\u5C55\u793A\u4E00\u5F20\u624B\u724C", true).set("ai", (card) => {
        return -get.value(card);
      }).set("aiCard", (target) => {
        const hs = target.getCards("h");
        return { bool: true, cards: [hs.randomGet()] };
      });
      next._args.remove("glow_result");
      let result = await next.forResult();
      const cards2 = [];
      for (let i = 0; i < targets.length; i++) {
        cards2.push(result[i].cards[0]);
      }
      await player.showCards(cards2, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u6D6E\u6D77\u3011").set("customButton", (button) => {
        const target = get.owner(button.link);
        if (target) {
          game.createButtonCardsetion(`${target.getName(true)}`, button);
        }
      }).set("delay_time", 4).set("multipleShow", true);
      let clock = -1, anticlock = -1;
      for (let j = 0; j < 2; j++) {
        let increase = -Infinity, decrease = Infinity, count = 0;
        for (let i = 0; i < targets.length; i++) {
          const number = get.number(cards2[i], false);
          let flag = false;
          if (number > increase) {
            increase = number;
            flag = true;
          } else {
            increase = Infinity;
          }
          if (number < decrease) {
            decrease = number;
            flag = true;
          } else {
            decrease = -Infinity;
          }
          if (flag) {
            count++;
          } else {
            break;
          }
        }
        targets.reverse();
        cards2.reverse();
        if (j == 0) {
          anticlock = Math.max(1, count);
        } else {
          clock = Math.max(1, count);
        }
      }
      result = await player.chooseControl(`\u2196\u987A\u65F6\u9488(${clock})`, `\u9006\u65F6\u9488(${anticlock})\u2197`).set("prompt", "\u8BF7\u9009\u62E9\u4E00\u4E2A\u65B9\u5411\uFF0C\u6478\u5BF9\u5E94\u6570\u91CF\u7684\u724C").set("ai", () => get.event().choice).set("choice", clock > anticlock ? 0 : 1).forResult();
      if (typeof (result == null ? void 0 : result.index) !== "number") {
        return;
      }
      await player.draw(result.index == 0 ? clock : anticlock);
    },
    ai: {
      order: 8,
      result: { player: 1 }
    }
  },
  //张嫙
  jsrgtongli: {
    audio: "tongli",
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      if (!event.isFirstTarget) {
        return false;
      }
      const type = get.type(event.card);
      if (type != "basic" && type != "trick") {
        return false;
      }
      const hs = player.getCards("h");
      if (!hs.length) {
        return false;
      }
      const evt = event.getParent("phaseUse");
      if (!evt || evt.player != player) {
        return false;
      }
      const num1 = player.getHistory("useCard", (evtx) => {
        return evtx.getParent("phaseUse") == evt;
      }).length;
      if (hs.length < num1) {
        return false;
      }
      const list = [];
      for (const i of hs) {
        list.add(get.suit(i, player));
      }
      return list.length == num1;
    },
    prompt2(event, player) {
      let str = "\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21";
      if (event.card.name == "sha" && game.hasNature(event.card)) {
        str += get.translation(event.card.nature);
      }
      return str + "\u3010" + get.translation(event.card.name) + "\u3011";
    },
    check(event, player) {
      return !get.tag(event.card, "norepeat");
    },
    async content(event, trigger, player) {
      await player.showHandcards();
      trigger.getParent().effectCount++;
    }
  },
  jsrgshezang: {
    audio: "shezang",
    round: 1,
    trigger: { global: "dying" },
    frequent: true,
    filter(event, player) {
      return event.player == player || player == _status.currentPhase;
    },
    async content(event, trigger, player) {
      var _a;
      const cards2 = get.cards(4);
      game.cardsGotoOrdering(cards2);
      const videoId = lib.status.videoId++;
      game.broadcastAll(
        (player2, id, cards3) => {
          let str = "\u5962\u846C";
          if (player2 == game.me && !_status.auto) {
            str += "\uFF1A\u83B7\u5F97\u4EFB\u610F\u5F20\u82B1\u8272\u5404\u4E0D\u76F8\u540C\u7684\u724C";
          }
          const dialog = ui.create.dialog(str, cards3);
          dialog.videoId = id;
        },
        player,
        videoId,
        cards2
      );
      const time = get.utc();
      game.addVideo("showCards", player, ["\u5962\u846C", get.cardsInfo(cards2)]);
      game.addVideo("delay", null, 2);
      const list = [];
      for (const i of cards2) {
        list.add(get.suit(i, false));
      }
      const next = player.chooseButton([1, list.length]);
      next.set("dialog", event.videoId);
      next.set("filterButton", function(button) {
        for (let i = 0; i < ui.selected.buttons.length; i++) {
          if (get.suit(ui.selected.buttons[i].link) == get.suit(button.link)) {
            return false;
          }
        }
        return true;
      });
      next.set("ai", function(button) {
        return get.value(button.link, _status.event.player);
      });
      const result = await next.forResult();
      if (result.bool && ((_a = result.links) == null ? void 0 : _a.length)) {
        const time2 = 1e3 - (get.utc() - time);
        if (time2 > 0) {
          await game.delay(0, time2);
        }
        game.broadcastAll("closeDialog", videoId);
        await player.gain(result.links, "gain2");
      }
    }
  },
  jsrgchiying: {
    audio: "dcchiying",
    enable: "phaseUse",
    usable: 1,
    filterTarget: true,
    async content(event, trigger, player) {
      const target = event.target;
      const targets = game.filterPlayer((current) => target.inRange(current) && current != player).sortBySeat(player);
      if (!targets.length) {
        return;
      }
      while (targets.length) {
        const current = targets.shift();
        if (current.countCards("he")) {
          await current.chooseToDiscard("\u9A70\u5E94\uFF1A\u8BF7\u5F03\u7F6E\u4E00\u5F20\u724C", "he", true);
        }
      }
      let cards2 = [];
      game.getGlobalHistory("cardMove", (evt) => {
        if (evt.getParent(3) == event) {
          cards2.addArray(evt.cards.filter((card) => get.type(card) == "basic"));
        }
      });
      if (cards2.length <= target.getHp()) {
        cards2 = cards2.filterInD("d");
        if (cards2.length) {
          await target.gain(cards2, "gain2");
        }
      }
    },
    ai: {
      order: 6,
      result: {
        player(player, target) {
          const targets = game.filterPlayer((current) => target.inRange(current) && current != player);
          let eff = 0;
          for (const targetx of targets) {
            let effx = get.effect(targetx, { name: "guohe_copy2" }, targetx, player);
            eff += effx;
          }
          return eff;
        },
        target(player, target) {
          return game.countPlayer((current) => {
            return current !== player && target.inRange(current) && current.countCards("h");
          }) / 2 * get.effect(target, { name: "draw" }, target, target);
        }
      }
    }
  },
  //郭照
  jsrgpianchong: {
    audio: "pianchong",
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return player.getHistory("lose").length;
    },
    frequent: true,
    async content(event, trigger, player) {
      const result = await player.judge().forResult();
      let num = 0;
      game.getGlobalHistory("cardMove", (evt) => {
        if (evt.name != "cardsDiscard") {
          if (evt.name != "lose" || evt.position != ui.discardPile) {
            return false;
          }
        }
        num += evt.cards.filter((i) => get.color(i, false) == result.color).length;
      });
      if (num > 0) {
        await player.draw(num);
      }
    }
  },
  jsrgzunwei: {
    audio: "zunwei",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      const storage = player.getStorage("jsrgzunwei");
      return storage.length < 3 && game.hasPlayer((current) => {
        return player.isDamaged() && current.getHp() > player.getHp() && !storage.includes(2) || current.countCards("h") > player.countCards("h") && !storage.includes(0) || current.countCards("e") > player.countCards("e") && !storage.includes(1);
      });
    },
    chooseButton: {
      dialog(event, player) {
        const list = ["\u9009\u62E9\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u4E00\u540D\u89D2\u8272", "\u9009\u62E9\u88C5\u5907\u6570\u5927\u4E8E\u4F60\u7684\u4E00\u540D\u89D2\u8272", "\u9009\u62E9\u4F53\u529B\u503C\u5927\u4E8E\u4F60\u7684\u4E00\u540D\u89D2\u8272"];
        const choiceList = ui.create.dialog("\u5C0A\u4F4D\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879", "forcebutton", "hidden");
        choiceList.add([
          list.map((item, i) => {
            if (player.getStorage("jsrgzunwei").includes(i)) {
              item = `<span style="text-decoration: line-through;">${item}</span>`;
            }
            return [i, item];
          }),
          "textbutton"
        ]);
        return choiceList;
      },
      filter(button) {
        const player = get.player();
        if (player.getStorage("jsrgzunwei").includes(button.link)) {
          return false;
        }
        if (button.link == 2) {
          if (!player.isDamaged()) {
            return false;
          }
          return game.hasPlayer((current) => {
            return current.getHp() > player.getHp();
          });
        }
        if (button.link == 0) {
          return game.hasPlayer((current) => {
            return current.countCards("h") > player.countCards("h");
          });
        }
        if (button.link == 1) {
          return game.hasPlayer((current) => {
            return current.countCards("e") > player.countCards("e");
          });
        }
      },
      backup(links) {
        const next = get.copy(lib.skill.jsrgzunwei.backups[links[0]]);
        next.audio = "zunwei";
        next.filterCard = function() {
          return false;
        };
        next.selectCard = -1;
        return next;
      },
      check(button) {
        const player = get.player();
        switch (button.link) {
          case 2: {
            const target = game.findPlayer(function(current) {
              return current.isMaxHp();
            });
            return (Math.min(target.hp, player.maxHp) - player.hp) * 2;
          }
          case 0: {
            const target = game.findPlayer(function(current) {
              return current.isMaxHandcard();
            });
            return Math.min(5, target.countCards("h") - player.countCards("h")) * 0.8;
          }
          case 1: {
            const target = game.findPlayer(function(current) {
              return current.isMaxEquip();
            });
            return (target.countCards("e") - player.countCards("e")) * 1.4;
          }
        }
      },
      prompt(links) {
        return ["\u9009\u62E9\u4E00\u540D\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u5C06\u624B\u724C\u6570\u6478\u81F3\u4E0E\u5176\u76F8\u540C\uFF08\u81F3\u591A\u6478\u4E94\u5F20\uFF09", "\u9009\u62E9\u4E00\u540D\u88C5\u5907\u533A\u5185\u724C\u6570\u5927\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u5C06\u5176\u88C5\u5907\u533A\u91CC\u7684\u724C\u79FB\u81F3\u4F60\u7684\u88C5\u5907\u533A\uFF0C\u76F4\u5230\u4F60\u88C5\u5907\u6570\u4E0D\u5C0F\u4E8E\u5176", "\u9009\u62E9\u4E00\u540D\u4F53\u529B\u503C\u5927\u4E8E\u4F60\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u5C06\u4F53\u529B\u503C\u56DE\u590D\u81F3\u4E0E\u5176\u76F8\u540C"][links[0]];
      }
    },
    backups: [
      {
        filterTarget(card, player, target) {
          return target.countCards("h") > player.countCards("h");
        },
        async content(event, trigger, player) {
          await player.draw(Math.min(5, event.target.countCards("h") - player.countCards("h")));
          if (!player.storage.jsrgzunwei) {
            player.storage.jsrgzunwei = [];
          }
          player.storage.jsrgzunwei.add(0);
        },
        ai: {
          order: 10,
          result: {
            player(player, target) {
              return Math.min(5, target.countCards("h") - player.countCards("h"));
            }
          }
        }
      },
      {
        filterTarget(card, player, target) {
          return target.countCards("e") > player.countCards("e");
        },
        async content(event, trigger, player) {
          if (!player.storage.jsrgzunwei) {
            player.storage.jsrgzunwei = [];
          }
          player.storage.jsrgzunwei.add(1);
          const target = event.target;
          do {
            if (!target.countCards("e", (card) => {
              return player.canEquip(card);
            })) {
              break;
            }
            const { bool, links } = await player.chooseButton([`\u5C0A\u4F4D\uFF1A\u5C06${get.translation(target)}\u7684\u4E00\u5F20\u88C5\u5907\u724C\u79FB\u81F3\u4F60\u7684\u533A\u57DF\u5185`, target.getCards("e")], true).set("filterButton", (button) => {
              return get.player().canEquip(button.link);
            }).set("ai", get.buttonValue).forResult();
            if (bool) {
              target.$give(links[0], player, false);
              await player.equip(links[0]);
            }
          } while (player.countCards("e") < target.countCards("e"));
        },
        ai: {
          order: 10,
          result: {
            target(player, target) {
              return player.countCards("e") - target.countCards("e");
            }
          }
        }
      },
      {
        filterTarget(card, player, target) {
          if (player.isHealthy()) {
            return false;
          }
          return target.hp > player.hp;
        },
        async content(event, trigger, player) {
          await player.recover(event.target.hp - player.hp);
          if (!player.storage.jsrgzunwei) {
            player.storage.jsrgzunwei = [];
          }
          player.storage.jsrgzunwei.add(2);
        },
        ai: {
          order: 10,
          result: {
            player(player, target) {
              return Math.min(target.hp, player.maxHp) - player.hp;
            }
          }
        }
      }
    ],
    ai: {
      order: 10,
      result: {
        player: 1
      }
    },
    subSkill: {
      backup: {}
    }
  },
  //江山如故·转
  //404郭嘉
  jsrgqingzi: {
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => {
        if (current == player) {
          return false;
        }
        return current.hasCard((card) => {
          return lib.filter.canBeDiscarded(card, player, current);
        }, "e");
      });
    },
    derivation: "xinshensu",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt("jsrgqingzi"),
        prompt2: "\u5F03\u7F6E\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u8FD9\u4E9B\u89D2\u8272\u83B7\u5F97\u3016\u795E\u901F\u3017\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB",
        filterTarget(card, player2, target) {
          return target !== player2 && target.hasCard((card2) => lib.filter.canBeDiscarded(card2, player2, target), "e");
        },
        selectTarget: [1, Infinity],
        ai(target) {
          const currentPlayer = get.player();
          return target.hasCard((card) => lib.filter.canBeDiscarded(card, currentPlayer, target) && get.value(card, target) > 3 || target.hp == 1 && get.value(card, target) > 0) ? 1 : 0;
        }
      }).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      const { targets } = event;
      targets.sortBySeat();
      player.addSkill("jsrgqingzi_clear");
      for (const target of targets) {
        if (target.hasCard((card) => lib.filter.canBeDiscarded(card, player, target), "e")) {
          await player.discardPlayerCard({
            target,
            position: "e",
            forced: true
          });
          await target.addAdditionalSkills(`jsrgqingzi_${player.playerid}`, "xinshensu");
          player.markAuto("jsrgqingzi_clear", [target]);
        }
      }
    },
    subSkill: {
      clear: {
        audio: "jsrgqingzi",
        charlotte: true,
        trigger: {
          global: "die",
          player: "phaseBegin"
        },
        forced: true,
        popup: false,
        forceDie: true,
        onremove: true,
        filter(event, player) {
          if (event.name == "die") {
            return player == event.player || player.getStorage("jsrgqingzi_clear").includes(event.player);
          }
          return player.getStorage("jsrgqingzi_clear").length > 0;
        },
        async content(event, trigger, player) {
          const targets = player.getStorage("jsrgqingzi_clear");
          if (trigger.name === "die" && player === trigger.player) {
            for (const target of targets) {
              target.removeAdditionalSkill(`jsrgqingzi_${player.playerid}`);
            }
            player.removeSkill("jsrgqingzi_clear");
            return;
          }
          if (trigger.name == "phase") {
            event.targets = targets.slice(0).sortBySeat();
          } else {
            event.targets = [trigger.player];
          }
          const storage = player.getStorage("jsrgqingzi_clear");
          for (const target of event.targets) {
            if (storage.includes(target)) {
              storage.remove(target);
              target.removeAdditionalSkill(`jsrgqingzi_${player.playerid}`);
            }
          }
          if (!storage.length) {
            player.removeSkill("jsrgqingzi_clear");
          }
        }
      }
    }
  },
  jsrgdingce: {
    trigger: { player: "damageEnd" },
    filter(event, player) {
      var _a;
      if (!((_a = event.source) == null ? void 0 : _a.isIn())) {
        return false;
      }
      return player.hasCard((card) => {
        return lib.filter.cardDiscardable(card, player, "jsrgdingce");
      });
    },
    async cost(event, trigger, player) {
      const { source: target } = trigger;
      event.result = await player.chooseToDiscard({
        prompt: get.prompt(event.skill, target),
        prompt2: "\u5F03\u7F6E\u4F60\u4E0E\u5176\u7684\u5404\u4E00\u5F20\u624B\u724C\u3002\u82E5\u8FD9\u4E24\u5F20\u724C\u989C\u8272\u76F8\u540C\uFF0C\u4F60\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6D1E\u70DB\u5148\u673A\u3011\u3002",
        ai(card) {
          return _status.event.goon ? 6 - get.value(card) : 0;
        }
      }).set("chooseonly", true).set(
        "goon",
        get.attitude(player, target) < 0 || player.getCards("h").concat(target.getCards("h")).filter((card) => get.value(card) < 5.5).length >= 2
      ).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const { source: target } = trigger;
      await player.discard(event.cards);
      const card = event.cards[0];
      if (!target.hasDiscardableCards(player, "h")) {
        return;
      }
      const next = player.discardPlayerCard({
        target,
        position: "h",
        forced: true
      });
      if (target === player) {
        next.set("ai", (button) => {
          const card2 = button.link;
          return (get.color(card2, false) === get.event().color ? 7.5 : 5) - get.value(card2);
        });
        next.set("color", get.color(card, false));
      }
      const result = await next.forResult();
      if (!(result == null ? void 0 : result.bool) || !((_a = result.cards) == null ? void 0 : _a.length)) {
        return;
      }
      const discardedCard = result.cards[0];
      if (get.color(card, false) === get.color(discardedCard, false)) {
        await game.delayex();
        await player.chooseUseTarget({
          card: get.autoViewAs({ name: "dongzhuxianji", isCard: true }),
          forced: true
        });
      }
    }
  },
  jsrgzhenfeng: {
    enable: "phaseUse",
    locked: false,
    filter(event, player) {
      if (!event.jsrgzhenfeng) {
        return false;
      }
      return event.jsrgzhenfeng.some(
        (info) => event.filterCard(
          {
            name: info[2],
            nature: info[3],
            storage: { jsrgzhenfeng: true },
            isCard: true
          },
          player,
          event
        )
      );
    },
    onChooseToUse(event) {
      if (!event.jsrgzhenfeng && !game.online) {
        let str = "";
        game.countPlayer((current) => {
          current.getSkills(null, false, false).forEach((skill) => {
            let info = get.info(skill);
            if (!info || info.charlotte) {
              return;
            }
            let translation = get.skillInfoTranslation(skill, current);
            str += translation;
          });
        });
        event.set("jsrgzhenfeng", lib.skill.jsrgzhenfeng.getInclusion(str, null, event.player));
      }
    },
    getInclusion(str, checkCard, player) {
      let list = [];
      const names = Object.keys(lib.card);
      for (const name of names) {
        let type = get.type(name);
        if (!["basic", "trick"].includes(type)) {
          continue;
        }
        if (player && player.getStorage("jsrgzhenfeng_used").includes(type)) {
          continue;
        }
        const reg = `\u3010${get.translation(name)}\u3011`;
        if (name == "sha") {
          if (str.includes(reg)) {
            if (checkCard && checkCard.name == name) {
              return true;
            }
            list.push([type, "", name]);
          }
          for (let nature of lib.inpile_nature) {
            const reg1 = `\u3010${get.translation(nature) + get.translation(name)}\u3011`, reg2 = `${get.translation(nature)}\u3010${get.translation(name)}\u3011`;
            if (str.includes(reg1) || str.includes(reg2)) {
              if (checkCard && checkCard.name == name && checkCard.nature == nature) {
                return true;
              }
              list.push([type, "", name, nature]);
            }
          }
        } else {
          if (!str.includes(reg)) {
            continue;
          }
          if (checkCard && checkCard.name == name) {
            return true;
          }
          list.push([type, "", name]);
        }
      }
      if (checkCard) {
        return false;
      }
      return list;
    },
    chooseButton: {
      dialog(event, player) {
        let list = event.jsrgzhenfeng.filter((info) => {
          return event.filterCard(
            {
              name: info[2],
              nature: info[3],
              storage: { jsrgzhenfeng: true },
              isCard: true
            },
            player,
            event
          );
        });
        return ui.create.dialog("\u9488\u950B", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard(
          {
            name: button.link[2],
            nature: button.link[3],
            storage: { jsrgzhenfeng: true },
            isCard: true
          },
          player,
          _status.event.getParent()
        );
      },
      check(button) {
        let player = _status.event.player;
        let card = {
          name: button.link[2],
          nature: button.link[3],
          storage: { jsrgzhenfeng: true },
          isCard: true
        };
        let eff = player.getUseValue(card);
        if (["wugu", "zhulu_card", "yiyi", "lulitongxin", "lianjunshengyan", "diaohulishan"].includes(button.link[2])) {
          eff /= 5;
        }
        let info = get.info(card);
        if (info.toself) {
          let str = player.getSkills(null, false, false).map((skill) => {
            let info2 = get.info(skill);
            if (!info2 || info2.charlotte) {
              return;
            }
            return get.skillInfoTranslation(skill, player);
          }).join("\n");
          if (lib.skill.jsrgzhenfeng.getInclusion(str, card)) {
            let num = 1;
            if (player.getHp() + player.hujia <= 1) {
              num++;
            }
            eff += get.damageEffect(player, player, player) * num;
          }
        }
        return eff;
      },
      backup(links, player) {
        return {
          audio: "jsrgzhenfeng",
          filterCard: () => false,
          selectCard: -1,
          popname: true,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: { jsrgzhenfeng: true },
            isCard: true
          },
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("jsrgzhenfeng");
            const evt = event.getParent();
            if (evt != null) {
              evt.addCount = false;
            }
            player2.addTempSkill("jsrgzhenfeng_used", "phaseUseAfter");
            player2.markAuto("jsrgzhenfeng_used", [get.type(event.result.card)]);
          }
        };
      },
      prompt(links, player) {
        return "\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]);
      }
    },
    mod: {
      cardUsable(card) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.jsrgzhenfeng) {
          return Infinity;
        }
      },
      targetInRange(card) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.jsrgzhenfeng) {
          return true;
        }
      }
    },
    ai: {
      order: 1,
      result: {
        player: 1
      }
    },
    group: "jsrgzhenfeng_effect",
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      effect: {
        audio: "jsrgzhenfeng",
        trigger: { global: "useCardToBegin" },
        charlotte: true,
        forced: true,
        onremove: true,
        filter(event, player) {
          var _a;
          if (!((_a = event.card.storage) == null ? void 0 : _a.jsrgzhenfeng)) {
            return false;
          }
          let str = event.target.getSkills(null, false, false).map((skill) => {
            let info = get.info(skill);
            if (!info || info.charlotte) {
              return;
            }
            return get.skillInfoTranslation(skill, event.target);
          }).join("\n");
          return lib.skill.jsrgzhenfeng.getInclusion(str, event.card);
        },
        logTarget: "target",
        async content(event, trigger, player) {
          await trigger.target.damage();
        }
      }
    }
  },
  //张飞
  jsrgbaohe: {
    trigger: { global: "phaseUseEnd" },
    filter(event, player) {
      return player.countCards("he") >= 2 && game.hasPlayer((current) => {
        return current.inRange(event.player) && player.canUse("sha", current, false);
      });
    },
    async cost(event, trigger, player) {
      const val = game.filterPlayer((current) => current.inRange(trigger.player) && player.canUse("sha", current, false)).map((current) => get.effect(current, { name: "sha" }, player, player)).reduce((a, b) => a + b, 0);
      event.result = await player.chooseToDiscard({
        prompt: get.prompt2("jsrgbaohe"),
        selectCard: 2,
        position: "he",
        ai(card) {
          const val2 = get.event().val;
          if (val2 > 20) {
            return 6 - get.value(card);
          }
          if (val2 > 0) {
            return 4 - get.value(card);
          }
          return 0;
        }
      }).set("val", val).forResult();
    },
    async content(event, trigger, player) {
      const targets = game.filterPlayer((current) => current.inRange(trigger.player) && player.canUse("sha", current, false));
      if (targets.length) {
        player.addTempSkill("jsrgbaohe_add");
        await game.delayex();
        await player.useCard({
          card: get.autoViewAs({ name: "sha", isCard: true, storage: { jsrgbaohe: true } }),
          targets,
          addCount: false
        });
      }
    },
    subSkill: {
      add: {
        audio: "jsrgbaohe",
        trigger: {
          global: "useCard"
        },
        charlotte: true,
        forced: true,
        filter(event, player) {
          const evt = event == null ? void 0 : event.getParent(3);
          const respondTo = event == null ? void 0 : event.respondTo;
          if ((evt == null ? void 0 : evt.name) != "useCard" || !Array.isArray(respondTo) || !respondTo[1].storage || !respondTo[1].storage.jsrgbaohe) {
            return false;
          }
          return evt.targets.length > evt.num + 1;
        },
        logTarget(event) {
          const evt = event == null ? void 0 : event.getParent(3);
          return evt == null ? void 0 : evt.targets.slice(evt.num + 1);
        },
        async content(event, trigger, player) {
          const evt = trigger.getParent(3);
          if (evt == null) {
            return;
          }
          const targets = evt.targets.slice(evt.num + 1);
          const map = evt.customArgs;
          for (let target of targets) {
            const id = target.playerid;
            if (id == null) {
              continue;
            }
            if (!map[id]) {
              map[id] = {};
            }
            if (typeof map[id].extraDamage !== "number") {
              map[id].extraDamage = 0;
            }
            map[id].extraDamage++;
          }
          await game.delayx();
        }
      }
    }
  },
  jsrgxushi: {
    enable: "phaseUse",
    usable: 1,
    filterCard: true,
    filterTarget: lib.filter.notMe,
    selectCard: [1, Infinity],
    selectTarget: [1, Infinity],
    position: "he",
    filterOk() {
      return ui.selected.cards.length == ui.selected.targets.length;
    },
    check(card) {
      let player = get.player();
      if (ui.selected.cards.length >= game.countPlayer((current) => {
        return current != player && get.attitude(player, current) > 0;
      })) {
        return 0;
      }
      return 5 - get.value(card);
    },
    prompt: "\u6309\u987A\u5E8F\u9009\u62E9\u5361\u724C\u548C\u89D2\u8272\uFF0C\u5E76\u5C06\u5361\u724C\u4EA4\u7ED9\u5BF9\u5E94\u987A\u5E8F\u7684\u89D2\u8272\u3002\u7136\u540E\u4F60\u83B7\u5F97\u4E24\u500D\u6570\u91CF\u7684\u3010\u5F71\u3011\u3002",
    complexSelect: true,
    multitarget: true,
    multiline: true,
    discard: false,
    lose: false,
    delay: false,
    async contentBefore(event) {
      const evt = event.getParent();
      if (evt == null) {
        return;
      }
      evt._jsrgxushi_targets = event.targets.slice();
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      const evt = event.getParent();
      if (evt == null) {
        return;
      }
      const targets = evt._jsrgxushi_targets;
      const list = [];
      for (const [i, target] of targets.entries()) {
        const card = cards2[i];
        list.push([target, card]);
        player.line(target);
      }
      await game.loseAsync({
        gain_list: list,
        player,
        cards: cards2,
        giver: player,
        animate: "giveAuto"
      }).setContent("gaincardMultiple");
      await player.gain({
        cards: lib.card.ying.getYing(2 * cards2.length),
        animate: "gain2"
      });
    },
    ai: {
      order: 2.5,
      result: {
        target(player, target) {
          let card = ui.selected.cards[ui.selected.targets.length];
          if (!card) {
            return 0;
          }
          if (get.value(card) < 0) {
            return -1;
          }
          if (get.value(card) < 1.5 && player.hasSkill("jsrgbaohe")) {
            return (get.sgnAttitude(player, target) + 0.01) / 5;
          }
          return Math.sqrt(5 - Math.min(4, target.countCards("h")));
        }
      }
    }
  },
  jsrgzhuiming: {
    trigger: {
      player: "useCardToPlayered"
    },
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      return event.isFirstTarget && event.targets.length == 1 && event.target.isIn();
    },
    direct: true,
    async content(event, trigger, player) {
      let target = trigger.target;
      let colors = Object.keys(lib.color).remove("none");
      let result = await player.chooseControl(colors, "cancel2").set("prompt", get.prompt("jsrgzhuiming")).set("prompt2", `\u58F0\u660E\u4E00\u79CD\u989C\u8272\u5E76\u4EE4${get.translation(trigger.target)}\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C`).set("ai", () => {
        let player2 = get.player(), target2 = get.event().target, att = get.attitude(player2, target2) > 0 ? 1 : -1, colors2 = get.event().controls, known = target2.getCards("e");
        if (att > 0) {
          return "cancel2";
        }
        known.addArray(target2.getKnownCards(player2));
        if (colors2.includes("red") && !known.some((i) => get.color(i) != "red")) {
          return "red";
        }
        known = 2 * known.filter((i) => get.color(i) == colors2[0]).length - known.length;
        if (Math.abs(known) > 1) {
          if (known > 1) {
            return colors2[0];
          }
          return colors2[1];
        }
        let list = get.event().controls.map((i) => [
          i,
          target2.getCards("he").map(get.value).reduce((p, c) => p + c, 0)
        ]).sort((a, b) => {
          return att * (a[1] - b[1]);
        });
        return list[0][0];
      }).set("target", target).forResult();
      let color = result.control;
      if (color == "cancel2") {
        event.finish();
        return;
      }
      player.logSkill("jsrgzhuiming", target);
      player.popup(color, color == "red" ? "fire" : "thunder");
      game.log(player, "\u58F0\u660E\u4E86", color);
      let prompt = `\u8FFD\u547D\uFF1A${get.translation(player)}\u58F0\u660E\u4E86${get.translation(color)}`, prompt2 = `\u8BF7\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u5176\u5C55\u793A\u4F60\u4E00\u5F20\u724C\uFF0C\u82E5\u6B64\u724C\u989C\u8272\u4E3A${get.translation(color)}\uFF0C\u6B64\u3010\u6740\u3011\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\u3001\u4E0D\u53EF\u88AB\u54CD\u5E94\u4E14\u4F24\u5BB3+1`;
      await target.chooseToDiscard(prompt, prompt2, [1, Infinity], "he", true, "allowChooseAll").set("ai", (card2) => {
        let color2 = get.event().color, player2 = get.player();
        if (get.position(card2) == "e" && get.color(card2) == color2) {
          return 2;
        }
        if (player2.getHp() <= 2 && get.color(card2) == color2) {
          return Math.random() < 0.5;
        }
        return 0;
      }).set("color", color);
      if (target.countCards("he")) {
        result = await player.choosePlayerCard(target, "he", true).set("ai", (button) => {
          let color2 = get.event().color, att = get.event().att;
          if (get.position(button.link) == "e" && get.color(button.link) == color2) {
            return 100 * att;
          }
          return 1 + Math.random();
        }).set("color", color).set("att", get.attitude(player, target) > 0 ? 1 : -1).forResult();
      } else {
        event.finish();
        return;
      }
      let card = result.cards[0];
      player.showCards(card, `${get.translation(target)}\u56E0\u3010\u8FFD\u547D\u3011\u88AB\u5C55\u793A`);
      if (get.color(card) == color) {
        trigger.directHit.addArray(game.players);
        let evt = trigger.getParent();
        if (evt.addCount !== false) {
          evt.addCount = false;
          const stat = player.getStat().card, name = trigger.card.name;
          if (typeof stat[name] == "number") {
            stat[name]--;
          }
        }
        let map = trigger.getParent().customArgs;
        let id = target.playerid;
        if (!map[id]) {
          map[id] = {};
        }
        if (typeof map[id].extraDamage != "number") {
          map[id].extraDamage = 0;
        }
        map[id].extraDamage++;
        game.log(trigger.card, "\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\u3001\u4E0D\u53EF\u88AB\u54CD\u5E94\u3001\u4F24\u5BB3+1");
      }
    }
  },
  //娄圭
  jsrgshacheng: {
    trigger: { global: "useCardAfter" },
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      return event.targets.some((i) => i.isIn() && i.hasHistory("lose", (evt) => evt.cards2.length)) && player.getExpansions("jsrgshacheng").length;
    },
    group: "jsrgshacheng_build",
    async cost(event, trigger, player) {
      var _a, _b;
      const cards2 = player.getExpansions("jsrgshacheng");
      const targets = trigger.targets.filter((i) => i.isIn() && i.hasHistory("lose", (evt) => evt.cards2.length));
      const map = /* @__PURE__ */ new Map();
      trigger.targets.forEach((target) => {
        if (target.isIn()) {
          const num = Math.min(
            5,
            target.getHistory("lose").map((evt) => evt.cards2.length).reduce((p, c) => p + c, 0)
          );
          if (num > 0) {
            map.set(target, num);
          }
        }
      });
      const next = player.chooseButtonTarget({
        createDialog: [`###${get.prompt(event.skill)}###\u79FB\u53BB\u4E00\u5F20\u201C\u57CE\u201D\uFF0C\u4EE4\u4E00\u540D\u76EE\u6807\u89D2\u8272\u6478X\u5F20\u724C\uFF08X\u4E3A\u8BE5\u89D2\u8272\u672C\u56DE\u5408\u5931\u53BB\u8FC7\u7684\u724C\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09`, cards2],
        targets,
        drawMap: map,
        filterButton: true,
        filterTarget(card, player2, target) {
          return get.event().targets.includes(target);
        },
        ai2(target) {
          return target == get.event().targetx ? 1 : 0;
        },
        targetx: (() => {
          let info = [];
          targets.filter((target) => {
            let att = get.attitude(player, target);
            if (att <= 0) {
              return false;
            }
            if (Math.abs(att) > 1) {
              att = Math.sign(att) * Math.sqrt(Math.abs(att));
            }
            info.push([
              target,
              att * target.getHistory("lose").map((evt) => evt.cards2.length).reduce((p, c) => p + c, 0)
            ]);
            return false;
          });
          if (!info.length) {
            return null;
          }
          info = info.sort((a, b) => {
            return b[1] - a[1];
          })[0];
          if (info[1] <= 0) {
            return null;
          }
          return info[0];
        })()
      });
      next.set(
        "targetprompt2",
        next.targetprompt2.concat([
          (target) => {
            if (!target.isIn() || !get.event().filterTarget(null, get.player(), target)) {
              return false;
            }
            return `${get.cnNumber(get.event().drawMap.get(target))}\u5F20`;
          }
        ])
      );
      const result = await next.forResult();
      if (((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) && ((_b = result.targets) == null ? void 0 : _b.length)) {
        event.result = {
          bool: true,
          targets: result.targets,
          cost_data: result.links
        };
      }
    },
    async content(event, trigger, player) {
      const cards2 = event.cost_data, [target] = event.targets;
      await player.loseToDiscardpile(cards2);
      await target.draw(
        Math.min(
          5,
          target.getHistory("lose").map((evt) => evt.cards2.length).reduce((p, c) => p + c, 0)
        )
      );
    },
    marktext: "\u57CE",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      let cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
    },
    subSkill: {
      build: {
        audio: "jsrgshacheng",
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        forced: true,
        locked: false,
        filter(event, player) {
          return event.name != "phase" || game.phaseNumber == 0;
        },
        async content(event, trigger, player) {
          const next = player.addToExpansion(get.cards(2), "gain2");
          next.gaintag.add("jsrgshacheng");
          await next;
        }
      }
    }
  },
  jsrgninghan: {
    trigger: { global: "damageEnd" },
    filter(event, player) {
      var _a;
      return event.hasNature("ice") && ((_a = event.cards) == null ? void 0 : _a.someInD());
    },
    forced: true,
    async content(event, trigger, player) {
      const cards2 = trigger.cards.filterInD();
      const next = player.addToExpansion(cards2, "gain2");
      next.gaintag.add("jsrgshacheng");
      await next;
    },
    global: "jsrgninghan_frozen",
    subSkill: {
      frozen: {
        mod: {
          cardnature(card, player) {
            if (!game.hasPlayer((current) => current.hasSkill("jsrgninghan"))) {
              return;
            }
            if (card.name === "sha" && get.suit(card) === "club") {
              return "ice";
            }
          },
          aiOrder(player, card, num) {
            if (!game.hasPlayer((current) => current.hasSkill("jsrgninghan"))) {
              return;
            }
            if (num && card.name === "sha" && game.hasNature(card, "ice")) {
              return num + 0.15 * Math.sign(
                game.countPlayer((current) => {
                  if (!current.hasSkill("jsrgninghan")) {
                    return 0;
                  }
                  return Math.sign(get.attitude(player, current));
                })
              );
            }
          }
        }
      }
    },
    ai: {
      combo: "jsrgshacheng"
    }
  },
  //张任
  jsrgfuni: {
    trigger: { global: "roundStart" },
    group: ["jsrgfuni_unlimit", "jsrgfuni_zero"],
    forced: true,
    direct: true,
    async content(event, trigger, player) {
      const count = Math.ceil(game.countPlayer() / 2);
      let result = await player.chooseTarget(`\u4F0F\u533F\uFF1A\u8BF7\u9009\u62E9\u81F3\u591A${get.cnNumber(count)}\u540D\u89D2\u8272`, `\u4EE4\u8FD9\u4E9B\u89D2\u8272\u83B7\u5F97\u5171\u8BA1${get.cnNumber(count)}\u5F20\u3010\u5F71\u3011`, true, [1, count]).set("ai", (target) => {
        return get.attitude(get.player(), target) + get.event().getRand(target.playerid);
      }).forResult();
      if (result == null ? void 0 : result.bool) {
        const targets = result.targets.slice().sortBySeat(_status.currentPhase);
        player.logSkill("jsrgfuni", targets);
        const num = count / targets.length;
        if (num == 1 || num == count) {
          result = {
            bool: true,
            links: targets.map((current) => {
              return `${num}|${current.playerid}`;
            })
          };
        } else {
          let dialog = ["\u4F0F\u533F\uFF1A\u9009\u62E9\u6BCF\u540D\u89D2\u8272\u8981\u83B7\u5F97\u7684\u3010\u5F71\u3011\u6570"];
          let len = count - targets.length + 1;
          for (let target of targets) {
            dialog.addArray([
              `<div class="text center">${get.translation(target)}</div>`,
              [
                Array.from({ length: len }).map((_, i) => {
                  return [`${i + 1}|${target.playerid}`, get.cnNumber(i + 1, true)];
                }),
                "tdnodes"
              ]
            ]);
          }
          result = await player.chooseButton(dialog, true).set("filterButton", (button) => {
            let total = 0, info = button.link.split("|");
            let numFix = 0;
            for (let buttonx of ui.selected.buttons) {
              let infox = buttonx.link.split("|");
              let num2 = parseInt(infox[0]);
              total += num2;
              if (infox[1] == info[1]) {
                numFix = num2;
              }
            }
            return total + parseInt(info[0]) - numFix <= get.event().count;
          }).set("count", count).set("filterOk", () => {
            let total = 0;
            for (let buttonx of ui.selected.buttons) {
              total += parseInt(buttonx.link.split("|")[0]);
            }
            return total == get.event().count;
          }).set("selectButton", () => {
            return [get.event().len, Math.max(get.event().len, ui.selected.buttons.length) + 1];
          }).set("len", targets.length).set("custom", {
            add: {},
            replace: {
              button(button) {
                if (!_status.event.isMine()) {
                  return;
                }
                if (button.classList.contains("selectable") == false) {
                  return;
                }
                if (button.classList.contains("selected")) {
                  ui.selected.buttons.remove(button);
                  button.classList.remove("selected");
                  if (_status.multitarget || _status.event.complexSelect) {
                    game.uncheck();
                    game.check();
                  }
                } else {
                  let current = button.parentNode.querySelector(".selected");
                  if (current) {
                    ui.selected.buttons.remove(current);
                    current.classList.remove("selected");
                  }
                  button.classList.add("selected");
                  ui.selected.buttons.add(button);
                }
                game.check();
              }
            }
          }).set("processAI", () => {
            return get.event().aiResult;
          }).set(
            "aiResult",
            (() => {
              let result2 = targets.map((i) => {
                return [i == player ? 2 : 1, i.playerid];
              });
              let rest = count - targets.length - 1;
              while (rest--) {
                result2[Math.floor(Math.random() * result2.length)][0]++;
              }
              return {
                bool: true,
                links: result2.map((i) => `${i[0]}|${i[1]}`)
              };
            })()
          ).forResult();
        }
        if (result == null ? void 0 : result.bool) {
          let links = result.links;
          let list = [];
          for (let link of links) {
            let info = link.split("|");
            let id = info[1];
            let target = (_status.connectMode ? lib.playerOL : game.playerMap)[id];
            player.line(target);
            let yings = lib.card.ying.getYing(parseInt(info[0]));
            list.push([target, yings]);
            game.log(target, "\u83B7\u5F97\u4E86", yings);
          }
          await game.loseAsync({
            gain_list: list,
            animate: "gain2"
          }).setContent("gaincardMultiple");
        }
      }
    },
    subSkill: {
      zero: {
        priority: Infinity,
        mod: {
          attackRange: () => 0
        }
      },
      unlimit: {
        audio: "jsrgfuni",
        trigger: {
          global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter"]
        },
        filter(event, player) {
          return event.getd().some((i) => get.name(i, false) == "ying");
        },
        forced: true,
        async content(event, trigger, player) {
          player.addTempSkill("jsrgfuni_buff");
        }
      },
      buff: {
        charlotte: true,
        trigger: { player: "useCard1" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.players);
          game.log(trigger.card, "\u4E0D\u53EF\u88AB\u54CD\u5E94");
        },
        mark: true,
        intro: {
          content: "\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u4E0D\u80FD\u88AB\u54CD\u5E94"
        },
        mod: {
          targetInRange: () => true
        }
      }
    },
    ai: {
      expose: 0.15,
      halfneg: true
    }
  },
  jsrgchuanxin: {
    trigger: { global: "phaseJieshuBegin" },
    filter(event, player) {
      return player.countCards("hes") && game.hasPlayer(
        (current) => player.canUse(
          {
            name: "sha",
            storage: { jsrgchuanxin: true }
          },
          current
        )
      );
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      const next = player.chooseToUse();
      next.set("openskilldialog", `###${get.prompt("jsrgchuanxin")}###\u5C06\u4E00\u5F20\u724C\u5F53\u3010\u6740\u3011\u4F7F\u7528\uFF0C\u4E14\u5F53\u4E00\u540D\u89D2\u8272\u53D7\u5230\u6B64\u3010\u6740\u3011\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+X\uFF08X\u4E3A\u5176\u672C\u56DE\u5408\u56DE\u590D\u8FC7\u7684\u4F53\u529B\u503C\uFF09\u3002`);
      next.set("norestore", true);
      next.set("_backupevent", "jsrgchuanxin_backup");
      next.set("addCount", false);
      next.set("logSkill", "jsrgchuanxin");
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup("jsrgchuanxin_backup");
      await next;
    },
    subSkill: {
      backup: {
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        viewAs: {
          name: "sha",
          storage: { jsrgchuanxin: true }
        },
        selectCard: 1,
        position: "hes",
        ai1(card) {
          let player = get.player();
          let maxVal = 5.5;
          if (get.name(card, false) == "ying" && player.hasSkill("jsrgchuanxin")) {
            maxVal -= 3;
          }
          return maxVal - get.value(card);
        },
        log: false,
        async precontent(event, trigger, player) {
          player.addTempSkill("jsrgchuanxin_add");
        }
      },
      add: {
        trigger: { global: "damageBegin3" },
        filter(event, player) {
          if (!event.card || !event.card.storage || !event.card.storage.jsrgchuanxin) {
            return false;
          }
          if (event.getParent().type != "card") {
            return false;
          }
          return game.hasGlobalHistory("changeHp", (evt) => {
            return evt.getParent().name == "recover" && evt.player == event.player;
          });
        },
        forced: true,
        charlotte: true,
        async content(event, trigger, player) {
          const num = game.getGlobalHistory("changeHp", (evt) => evt.getParent().name == "recover" && evt.player == trigger.player).map((evt) => evt.num).reduce((p, c) => p + c, 0);
          trigger.num += num;
          game.log(trigger.card, "\u7684\u4F24\u5BB3+" + num);
        }
      }
    }
  },
  //黄忠
  jsrgcuifeng: {
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "orange",
    locked: false,
    chooseButton: {
      dialog(event, player) {
        let list = [];
        for (let name of lib.inpile) {
          let info = lib.card[name];
          if (!info || info.notarget || info.selectTarget && info.selectTarget != 1 || !get.tag({ name }, "damage")) {
            continue;
          }
          if (name == "sha") {
            list.push(["\u57FA\u672C", "", "sha"]);
            for (let nature of lib.inpile_nature) {
              list.push(["\u57FA\u672C", "", name, nature]);
            }
          } else if (get.type(name) == "trick") {
            list.push(["\u9526\u56CA", "", name]);
          } else if (get.type(name) == "basic") {
            list.push(["\u57FA\u672C", "", name]);
          }
        }
        return ui.create.dialog("\u6467\u950B", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard(
          {
            name: button.link[2],
            nature: button.link[3],
            isCard: true,
            storage: { jsrgcuifeng: true }
          },
          player,
          _status.event.getParent()
        );
      },
      check(button) {
        let player = _status.event.player;
        let effect = player.getUseValue({
          name: button.link[2],
          nature: button.link[3],
          storage: { jsrgcuifeng: true }
        });
        if (effect > 0) {
          return effect;
        }
        return 0;
      },
      backup(links, player) {
        return {
          audio: "jsrgcuifeng",
          selectCard: -1,
          filterCard: () => false,
          popname: true,
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            isCard: true,
            storage: { jsrgcuifeng: true }
          },
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("jsrgcuifeng");
            player2.awakenSkill("jsrgcuifeng");
            const targets = event.result.targets;
            if (!player2.storage.jsrgcuifeng_check) {
              player2.when("phaseEnd").step(async (event2, trigger2, player3) => {
                let num = 0;
                targets.forEach((target) => {
                  target.checkHistory("damage", (evt) => num += evt.num);
                });
                if (num !== 1) {
                  player3.refreshSkill();
                }
                delete player3.storage.jsrgcuifeng_check;
              });
            }
            player2.setStorage("jsrgcuifeng_check", true);
          }
        };
      },
      prompt(links, player) {
        return "\u8BF7\u9009\u62E9" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u7684\u76EE\u6807";
      }
    },
    mod: {
      targetInRange: (card) => {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.jsrgcuifeng) {
          return true;
        }
      }
    },
    ai: {
      order: 1.9,
      result: { player: 1 }
    }
  },
  jsrgdengnan: {
    enable: "phaseUse",
    limited: true,
    skillAnimation: true,
    animationColor: "orange",
    chooseButton: {
      dialog(event, player) {
        let list = [];
        for (let name of lib.inpile) {
          let info = lib.card[name];
          if (!info || info.type != "trick" || info.notarget || get.tag({ name }, "damage")) {
            continue;
          }
          list.push(["\u9526\u56CA", "", name]);
        }
        return ui.create.dialog("\u767B\u96BE", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard({ name: button.link[2], isCard: true }, player, _status.event.getParent());
      },
      check(button) {
        let player = _status.event.player;
        return player.getUseValue(button.link[2]);
      },
      backup(links, player) {
        return {
          audio: "jsrgdengnan",
          selectCard: -1,
          filterCard: () => false,
          popname: true,
          viewAs: {
            name: links[0][2],
            isCard: true,
            storage: { jsrgdengnan: true }
          },
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("jsrgdengnan");
            player2.awakenSkill("jsrgdengnan");
            if (!player2.storage.jsrgdengnan_check) {
              player2.when("phaseEnd").step(async () => {
                const targets = player2.getHistory("useCard", (evt) => {
                  var _a, _b;
                  return ((_a = evt.card.storage) == null ? void 0 : _a.jsrgdengnan) && ((_b = evt.targets) == null ? void 0 : _b.length);
                }).flatMap((evt) => evt.targets);
                if (targets.every((current) => current.hasHistory("damage"))) {
                  player2.refreshSkill();
                }
                delete player2.storage.jsrgdengnan_check;
              });
            }
            player2.setStorage("jsrgdengnan_check", true);
          }
        };
      },
      prompt(links, player) {
        return "\u8BF7\u9009\u62E9" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u7684\u76EE\u6807";
      }
    },
    ai: {
      order: 2,
      result: { player: 1 }
    }
  },
  //夏侯荣
  jsrgfenjian: {
    enable: "chooseToUse",
    locked: false,
    filter(event, player) {
      return ["juedou", "tao"].some((name) => {
        return !player.getStorage("jsrgfenjian_used").includes(name) && event.filterCard(
          {
            name,
            isCard: true,
            storage: { jsrgfenjian: true }
          },
          player,
          event
        );
      });
    },
    hiddenCard(player, name) {
      if (["juedou", "tao"].some((i) => i == name && !player.getStorage("jsrgfenjian_used").includes(name))) {
        return true;
      }
      return false;
    },
    chooseButton: {
      dialog(event, player) {
        let dialog = ui.create.dialog("\u594B\u5251", [["juedou", "tao"].filter((name) => !player.getStorage("jsrgfenjian_used").includes(name)), "vcard"]);
        dialog.direct = true;
        return dialog;
      },
      filter(button, player) {
        let evt = _status.event.getParent();
        return evt.filterCard(
          {
            name: button.link[2],
            isCard: true,
            storage: { jsrgfenjian: true }
          },
          player,
          evt
        );
      },
      check(button) {
        if (button.link[2] === "tao") {
          let dying = _status.event.getParent(2).dying;
          if (dying) {
            return get.effect(
              dying,
              {
                name: "tao",
                isCard: true,
                storage: { jsrgfenjian: true }
              },
              _status.event.player
            );
          }
        }
        return _status.event.player.getUseValue({
          name: button.link[2],
          isCard: true,
          storage: { jsrgfenjian: true }
        });
      },
      backup(links) {
        return {
          audio: "jsrgfenjian",
          viewAs: {
            name: links[0][2],
            isCard: true,
            storage: { jsrgfenjian: true }
          },
          filterCard: () => false,
          selectCard: -1,
          log: false,
          async precontent(event, trigger, player) {
            player.logSkill("jsrgfenjian");
            player.addTempSkill("jsrgfenjian_effect");
            player.addMark("jsrgfenjian_effect", 1, false);
            player.addTempSkill("jsrgfenjian_used");
            player.markAuto("jsrgfenjian_used", [event.result.card.name]);
          }
        };
      },
      prompt(links) {
        return "\u594B\u5251\uFF1A\u4EE4\u4F60\u672C\u56DE\u5408\u53D7\u5230\u7684\u4F24\u5BB3+1\uFF0C\u89C6\u4E3A\u4F7F\u7528" + get.translation(links[0][2]);
      }
    },
    mod: {
      targetEnabled(card, player, target) {
        var _a;
        if (player == target && ((_a = card.storage) == null ? void 0 : _a.jsrgfenjian)) {
          return false;
        }
      }
    },
    ai: {
      order(item, player) {
        return Math.max(get.order({ name: "juedou" }), get.order({ name: "tao" })) + 0.2;
      },
      result: {
        player: (player) => {
          if (_status.event.dying) {
            return 2 * get.sgnAttitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      effect: {
        audio: "jsrgfenjian",
        charlotte: true,
        trigger: { player: "damageBegin3" },
        forced: true,
        onremove: true,
        async content(event, trigger, player) {
          trigger.num += player.countMark("jsrgfenjian_effect");
        },
        intro: { content: "\u672C\u56DE\u5408\u53D7\u5230\u7684\u4F24\u5BB3+#" }
      }
    }
  },
  //孙尚香
  jsrgguiji: {
    enable: "phaseUse",
    filter(event, player) {
      if (player.hasSkill("jsrgguiji_used")) {
        return false;
      }
      return game.hasPlayer((current) => lib.skill.jsrgguiji.filterTarget("keiki", player, current));
    },
    filterTarget(card, player, target) {
      return target.countCards("h") < player.countCards("h") && target.hasSex("male");
    },
    async content(event, trigger, player) {
      const { target } = event;
      player.addSkill("jsrgguiji_swapback");
      player.markAuto("jsrgguiji_swapback", target);
      player.addTempSkill("jsrgguiji_used");
      await player.swapHandcards(target);
    },
    ai: {
      order: 6,
      result: {
        target(player, target) {
          const val = player.getCards("h").map((card) => get.value(card)).reduce((a, b) => a + b, 0);
          const val2 = target.getCards("h").map((card) => get.value(card)).reduce((a, b) => a + b, 0);
          return val - val2;
        }
      }
    },
    subSkill: {
      used: { charlotte: true },
      swapback: {
        audio: "jsrgguiji",
        trigger: {
          global: ["phaseUseEnd", "dieAfter"]
        },
        filter(event, player) {
          return player.getStorage("jsrgguiji_swapback").includes(event.player);
        },
        charlotte: true,
        check(event, player) {
          return player.getCards("h").map((i) => get.value(i)).reduce((p, c) => p + c, 0) < event.player.getCards("h").map((i) => get.value(i)).reduce((p, c) => p + c, 0) + 4 * Math.random();
        },
        async cost(event, trigger, player) {
          player.unmarkAuto("jsrgguiji_swapback", [trigger.player]);
          if (trigger.name !== "phaseUse") {
            event.result = { bool: false };
            return;
          }
          const result = await player.chooseBool({
            prompt: get.prompt("jsrgguiji_swapback", trigger.player),
            prompt2: "\u4E0E\u5176\u4EA4\u6362\u624B\u724C\u3002",
            ai() {
              return get.event().bool;
            }
          }).set("bool", lib.skill.jsrgguiji_swapback.check(trigger, player) > 0).forResult();
          event.result = {
            bool: result.bool,
            targets: [trigger.player]
          };
        },
        logTarget: "targets",
        async content(event, trigger, player) {
          await player.swapHandcards(trigger.player);
        },
        intro: {
          content: "$\u7684\u4E0B\u4E2A\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u5176\u4EA4\u6362\u624B\u724C"
        }
      }
    }
  },
  jsrgjiaohao: {
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return [1, 2, 3, 4, 5].some((i) => player.countEmptySlot(i));
    },
    forced: true,
    locked: false,
    global: "jsrgjiaohao_g",
    async content(event, trigger, player) {
      const count = Math.ceil([1, 2, 3, 4, 5].map((i) => player.countEmptySlot(i)).reduce((p, c) => p + c, 0) / 2);
      await player.gain({
        cards: lib.card.ying.getYing(count),
        animate: "gain2"
      });
    },
    subSkill: {
      g: {
        audio: "jsrgjiaohao",
        enable: "phaseUse",
        usable: 1,
        filter(event, player) {
          return game.hasPlayer((current) => {
            if (current == player || !current.hasSkill("jsrgjiaohao")) {
              return false;
            }
            return player.hasCard((card) => {
              return get.type(card) == "equip" && current.canEquip(card);
            });
          });
        },
        filterTarget(card, player, target) {
          if (target.isMin()) {
            return false;
          }
          return target != player && target.hasSkill("jsrgjiaohao") && target.canEquip(card);
        },
        selectTarget() {
          let num = game.countPlayer((current) => {
            return current.hasSkill("jsrgjiaohao");
          });
          return num > 1 ? 1 : -1;
        },
        chessForceAll: true,
        filterCard(card) {
          return get.type(card) == "equip";
        },
        check(card) {
          let player = get.player();
          if (player.countCards("he", { subtype: get.subtype(card) }) > 1) {
            return 11 - get.equipValue(card);
          }
          return 6 - get.value(card);
        },
        prompt() {
          let list = game.filterPlayer((current) => {
            return current.hasSkill("jsrgjiaohao");
          });
          return `\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E${get.translation(list)}${list.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""}\u7684\u88C5\u5907\u533A`;
        },
        discard: false,
        lose: false,
        prepare(cards2, player, targets) {
          player.$give(cards2, targets[0], false);
        },
        async content(event, trigger, player) {
          await event.target.equip(event.cards[0]);
        },
        ai: {
          order: 10,
          result: {
            target(player, target) {
              let card = ui.selected.cards[0];
              if (card) {
                return get.effect(target, card, target, target);
              }
              return 0;
            }
          }
        }
      }
    }
  },
  //庞统
  jsrgmanjuan: {
    trigger: {
      player: "loseEnd",
      global: ["equipEnd", "addJudgeEnd", "gainEnd", "loseAsyncEnd", "addToExpansionEnd"]
    },
    filter(event, player) {
      return player.countCards("h") == 0 ^ player.hasSkill("jsrgmanjuan_in");
    },
    forced: true,
    locked: false,
    firstDo: true,
    silent: true,
    async content(event, trigger, player) {
      if (!player.countCards("h")) {
        const cards2 = game.getGlobalHistory("cardMove", (evt) => evt.name == "lose" && evt.position == ui.discardPile || evt.name == "cardsDiscard").flatMap((evt) => evt.cards.filterInD("d"));
        const cardsx = cards2.map((card) => {
          const cardx = ui.create.card();
          cardx.init(get.cardInfo(card));
          cardx._cardid = card.cardid;
          return cardx;
        });
        player.directgains(cardsx, null, "jsrgmanjuan");
        player.addSkill("jsrgmanjuan_in");
      } else {
        player.removeSkill("jsrgmanjuan_in");
      }
    },
    onremove(player) {
      player.removeSkill("jsrgmanjuan_in");
    },
    subSkill: {
      in: {
        audio: "jsrgmanjuan",
        trigger: {
          global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter", "equipAfter"]
        },
        charlotte: true,
        forced: true,
        locked: false,
        silent: true,
        filter(event, player) {
          let cards2 = event.getd();
          return cards2.length;
        },
        onremove(player) {
          let cards2 = player.getCards("s", (card) => {
            return card.hasGaintag("jsrgmanjuan");
          });
          if (player.isOnline2()) {
            player.send(
              function(cards3, player2) {
                cards3.forEach((i) => i.delete());
                if (player2 == game.me) {
                  ui.updatehl();
                }
              },
              cards2,
              player
            );
          }
          cards2.forEach((i) => i.delete());
          if (player == game.me) {
            ui.updatehl();
          }
        },
        group: ["jsrgmanjuan_use", "jsrgmanjuan_lose"],
        async content(event, trigger, player) {
          const idList = player.getCards("s", (card) => card.hasGaintag("jsrgmanjuan")).map((i) => i._cardid);
          const cards2 = game.getGlobalHistory("cardMove", (evt) => evt.name == "lose" && evt.position == ui.discardPile || evt.name == "cardsDiscard").flatMap((evt) => evt.cards).filter((card) => get.position(card, true) == "d" && !idList.includes(card.cardid));
          const cards22 = cards2.map((card) => {
            const cardx = ui.create.card();
            cardx.init(get.cardInfo(card));
            cardx._cardid = card.cardid;
            return cardx;
          });
          player.directgains(cards22, null, "jsrgmanjuan");
        },
        mod: {
          cardEnabled2(card, player) {
            if (get.itemtype(card) == "card" && card.hasGaintag("jsrgmanjuan")) {
              if (!player.hasSkill("jsrgmanjuan")) {
                return false;
              }
              if (player.getStorage("jsrgmanjuan_used").includes(get.number(card, false))) {
                return false;
              }
            }
          }
        }
      },
      use: {
        trigger: {
          player: ["useCardBefore", "respondBefore"]
        },
        charlotte: true,
        forced: true,
        popup: false,
        firstDo: true,
        filter(event, player) {
          let cards2 = player.getCards("s", (card) => card.hasGaintag("jsrgmanjuan") && card._cardid);
          return event.cards && event.cards.some((card) => {
            return cards2.includes(card);
          });
        },
        async content(event, trigger, player) {
          const idList = player.getCards("s", (card) => card.hasGaintag("jsrgmanjuan")).map((i) => i._cardid);
          const cards2 = game.getGlobalHistory("cardMove", (evt) => evt.name == "lose" && evt.position == ui.discardPile || evt.name == "cardsDiscard").flatMap((evt) => evt.cards).filter((card) => idList.includes(card.cardid));
          const cards22 = [];
          for (let card of trigger.cards) {
            let cardx = cards2.find((cardx2) => cardx2.cardid == card._cardid);
            if (cardx) {
              cards22.push(cardx);
            } else {
              cards22.push(card);
            }
          }
          const cards3 = trigger.cards.filter((card) => card.hasGaintag("jsrgmanjuan"));
          trigger.cards = cards22;
          trigger.card.cards = cards22;
          if (player.isOnline2()) {
            player.send(
              (cards4, player2) => {
                cards4.forEach((card) => card.delete());
                if (player2 == game.me) {
                  ui.updatehl();
                }
              },
              cards3,
              player
            );
          }
          cards3.forEach((card) => card.delete());
          if (player == game.me) {
            ui.updatehl();
          }
          player.addTempSkill("jsrgmanjuan_used");
          player.markAuto(
            "jsrgmanjuan_used",
            cards3.map((card) => get.number(card, false))
          );
        }
      },
      lose: {
        trigger: {
          global: ["loseEnd", "equipEnd", "addJudgeEnd", "gainEnd", "loseAsyncEnd", "addToExpansionEnd", "cardsGotoOrderingBegin", "phaseAfter"]
        },
        charlotte: true,
        forced: true,
        popup: false,
        firstDo: true,
        filter(event, player) {
          if (event.name == "phase") {
            return true;
          }
          const idList = player.getCards("s", (card) => card.hasGaintag("jsrgmanjuan")).map((i) => i._cardid);
          return event.cards && event.cards.some((card) => {
            return idList.includes(card.cardid);
          });
        },
        async content(event, trigger, player) {
          let cards2;
          if (trigger.name == "phase") {
            cards2 = player.getCards("s", (card) => {
              return card.hasGaintag("jsrgmanjuan");
            });
          } else {
            let idList = [];
            game.checkGlobalHistory("cardMove", (evt) => {
              if (evt.name == "lose" && evt.position == ui.discardPile || evt.name == "cardsDiscard") {
                idList.addArray(evt.cards.filter((i) => get.position(i, true) == "d").map((i) => i.cardid));
              }
            });
            cards2 = player.getCards("s", (card) => {
              return card.hasGaintag("jsrgmanjuan") && !idList.includes(card._cardid);
            });
          }
          if (player.isOnline2()) {
            player.send(
              function(cards3, player2) {
                cards3.forEach((i) => i.delete());
                if (player2 == game.me) {
                  ui.updatehl();
                }
              },
              cards2,
              player
            );
          }
          cards2.forEach((i) => i.delete());
          if (player == game.me) {
            ui.updatehl();
          }
        }
      },
      used: {
        onremove: true,
        charlotte: true
      }
    }
  },
  jsrgyangming: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => {
        return player.canCompare(current);
      });
    },
    filterTarget(card, player, current) {
      return player.canCompare(current);
    },
    async content(event, trigger, player) {
      const { target } = event;
      target.addTempSkill("jsrgyangming_lose", "phaseUseAfter");
      while (true) {
        const isFriend = get.attitude(player, target) > 0;
        const selfNoEnough = player.countCards("h", (card) => get.value(card) < 6) <= 1;
        const otherNoEnough = target.countCards("h", (card) => get.value(card) < 6) <= 1;
        const small = isFriend && (selfNoEnough || otherNoEnough);
        let result = await player.chooseToCompare(target).set("small", small).forResult();
        if (result.winner === target) {
          if (target.storage.jsrgyangming_lose) {
            await target.draw(target.storage.jsrgyangming_lose);
          }
          await player.recover();
          return;
        }
        if (!player.canCompare(target)) {
          result = { bool: false };
        } else {
          result = await player.chooseBool({
            prompt: "\u662F\u5426\u4E0E\u5176\u91CD\u590D\u6B64\u62FC\u70B9\u6D41\u7A0B\uFF1F",
            ai() {
              return get.event().bool;
            }
          }).set("bool", get.effect(target, "jsrgyangming", player, player) > 0).forResult();
        }
        game.broadcastAll((target2) => {
          target2.storage.jsrgyangming_lose++;
        }, target);
        if (!result.bool) {
          return;
        }
      }
    },
    ai: {
      order: 1,
      expose: 0.15,
      result: {
        target(player, target) {
          let maxnum = 0;
          let cards2 = target.getCards("h");
          for (let i = 0; i < cards2.length; i++) {
            if (get.number(cards2[i]) > maxnum) {
              maxnum = get.number(cards2[i]);
            }
          }
          if (maxnum > 10) {
            maxnum = 10;
          }
          if (maxnum < 5 && cards2.length > 1) {
            maxnum = 5;
          }
          let cards3 = player.getCards("h");
          for (let i = 0; i < cards3.length; i++) {
            if (get.number(cards3[i]) < maxnum) {
              return 1;
            }
          }
          return 0;
        }
      }
    },
    subSkill: {
      lose: {
        init(player, skill) {
          player.storage[skill] = 0;
        },
        onremove: true,
        charlotte: true
      }
    }
  },
  //韩遂
  jsrgniluan: {
    audio: "niluan",
    trigger: { player: "phaseZhunbeiBegin" },
    async cost(event, trigger, player) {
      var _a;
      const damaged = game.filterPlayer((current) => {
        return current.hasAllHistory("sourceDamage", (evt) => evt.player == player);
      }), undamaged = game.filterPlayer().removeArray(damaged);
      const result = await player.chooseButton(
        [
          `###${get.prompt(event.skill)}###\u9009\u62E9\u81F3\u591A\u4E24\u9879\u6267\u884C`,
          [
            [
              ["damage", "\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u5BF9\u4E00\u540D\u672A\u5BF9\u4F60\u9020\u6210\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3"],
              ["draw", "\u4EE4\u4E00\u540D\u5BF9\u4F60\u9020\u6210\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u6478\u4E24\u5F20\u724C"]
            ],
            "textbutton"
          ]
        ],
        [1, 2]
      ).set("filterButton", (button) => {
        const { player: player2, damaged: damaged2, undamaged: undamaged2 } = get.event();
        if (button.link == "damage") {
          return player2.countDiscardableCards(player2, "he") && undamaged2.length;
        }
        return damaged2.length;
      }).set("ai", (button) => {
        const { player: player2, damaged: damaged2, undamaged: undamaged2 } = get.event();
        if (button.link == "damage") {
          if (undamaged2.some((current) => get.damageEffect(current, player2, player2) > 0)) {
            return 1;
          }
          return 0;
        }
        if (damaged2.some((current) => get.effect(current, { name: "draw" }, player2, player2) > 0)) {
          return 1;
        }
        return 0;
      }).set("damaged", damaged).set("undamaged", undamaged).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        event.result = {
          bool: true,
          cost_data: result.links
        };
      }
    },
    async content(event, trigger, player) {
      const damaged = game.filterPlayer((current) => {
        return current.hasAllHistory("sourceDamage", (evt) => evt.player == player);
      }), undamaged = game.filterPlayer().removeArray(damaged), list = event.cost_data;
      if (list.includes("damage") && undamaged.length) {
        const result = await player.chooseCardTarget({
          prompt: "\u9006\u4E71\uFF1A\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u9009\u62E9\u4E00\u540D\u672A\u5BF9\u4F60\u9020\u6210\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\uFF0C\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3",
          forced: true,
          filterCard: lib.filter.cardDiscardable,
          filterTarget(card, player2, target) {
            const targets = get.event().undamaged;
            return targets.includes(target);
          },
          undamaged,
          ai1(card) {
            return 6 - get.value(card);
          },
          ai2(target) {
            const player2 = get.player();
            return get.damageEffect(target, player2, player2);
          }
        }).forResult();
        if (result == null ? void 0 : result.bool) {
          const {
            cards: cards2,
            targets: [target]
          } = result;
          player.line(target);
          await player.modedDiscard(cards2);
          await target.damage();
        }
      }
      if (list.includes("draw") && damaged.length) {
        const result = await player.chooseTarget("\u9006\u4E71\uFF1A\u4EE4\u4E00\u540D\u5BF9\u4F60\u9020\u6210\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u6478\u4E24\u5F20\u724C", true, (card, player2, target) => {
          return get.event().damaged.includes(target);
        }).set("damaged", damaged).set("ai", (target) => {
          const player2 = get.player();
          return get.effect(target, { name: "draw" }, player2, player2);
        }).forResult();
        if (result == null ? void 0 : result.bool) {
          const {
            targets: [target]
          } = result;
          player.line(target);
          await target.draw(2);
        }
      }
    }
  },
  jsrghuchou: {
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      const history = _status.globalHistory;
      for (let i = history.length - 1; i >= 0; i--) {
        let evts = history[i]["useCard"];
        for (let j = evts.length - 1; j >= 0; j--) {
          let evt = evts[j];
          let card = evt.card, targets = evt.targets;
          if (!get.is.damageCard(card) || !targets.includes(player)) {
            continue;
          }
          return event.player == evt.player;
        }
      }
      return false;
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.num++;
    },
    init(player) {
      player.addSkill("jsrghuchou_tip");
    },
    onremove(player) {
      player.removeSkill("jsrghuchou_tip");
    },
    subSkill: {
      tip: {
        trigger: { target: "useCardToTarget" },
        charlotte: true,
        init(player, skill) {
          const history = _status.globalHistory || [];
          round: for (let i = history.length - 1; i >= 0; i--) {
            let evts = history[i]["useCard"];
            for (let j = evts.length - 1; j >= 0; j--) {
              let evt = evts[j];
              let card = evt.card, targets = evt.targets;
              if (!get.is.damageCard(card) || !targets.includes(player)) {
                continue;
              }
              player.addTip(skill, `\u4E92\u96E0 ${get.translation(evt.player)}`);
              break round;
            }
          }
        },
        onremove(player, skill) {
          player.removeTip(skill);
        },
        filter(event, player) {
          if (get.tag(event.card, "damage")) {
            lib.skill.jsrghuchou_tip.init(player, "jsrghuchou_tip");
          }
          return false;
        },
        async content(event, trigger, player) {
        }
      }
    },
    ai: {
      damageBonus: true,
      skillTagFilter: (player, tag, arg) => {
        if (tag === "damageBonus" && arg && arg.target) {
          const history = _status.globalHistory;
          for (let i = history.length - 1; i >= 0; i--) {
            let evts = history[i]["useCard"];
            for (let j = evts.length - 1; j >= 0; j--) {
              let evt = evts[j];
              let card = evt.card, targets = evt.targets;
              if (!get.tag(card, "damage") || !targets.includes(player)) {
                continue;
              }
              return arg.target === evt.player;
            }
          }
          return false;
        }
      },
      effect: {
        player: (card, player, target) => {
          if (get.tag(card, "damage") && target && lib.skill.jsrghuchou.ai.skillTagFilter(player, "damageBonus", {
            card,
            target
          }) && !target.hasSkillTag("filterDamage", null, {
            player,
            card
          })) {
            return [1, 0, 2, 0];
          }
        }
      }
    }
  },
  jsrgjiemeng: {
    zhuSkill: true,
    locked: true,
    init: () => {
      game.addGlobalSkill("jsrgjiemeng_effect");
    },
    onremove: () => {
      if (!game.hasPlayer((i) => i.hasSkill("jsrgjiemeng", null, null, false), true)) {
        game.removeGlobalSkill("jsrgjiemeng_effect");
      }
    },
    subSkill: {
      effect: {
        mod: {
          globalFrom(from, to, distance) {
            if (from.group != "qun") {
              return;
            }
            if (to.hasZhuSkill("jsrgjiemeng")) {
              return;
            }
            return distance - game.countPlayer((current) => current.group == "qun");
          }
        },
        trigger: { player: "dieAfter" },
        filter: () => {
          return !game.hasPlayer((i) => i.hasSkill("jsrgjiemeng", null, null, false), true);
        },
        silent: true,
        forceDie: true,
        content: () => {
          game.removeGlobalSkill("jsrgjiemeng_effect");
        }
      }
    }
  },
  //张楚
  jsrghuozhong: {
    audio: "dcjizhong",
    global: "jsrghuozhong_g",
    subSkill: {
      g: {
        audio: "dcjizhong",
        enable: "phaseUse",
        usable: 1,
        filter(event, player) {
          if (player.hasJudge("bingliang")) {
            return false;
          }
          if (!game.hasPlayer((current) => current.hasSkill("jsrghuozhong"))) {
            return false;
          }
          return player.countCards("hes", (card) => get.color(card) == "black" && get.type2(card) != "trick") > 0;
        },
        position: "hes",
        prompt() {
          let list = game.filterPlayer((target) => {
            return target.hasSkill("jsrghuozhong");
          });
          return `\u5C06\u4E00\u5F20\u9ED1\u8272\u975E\u9526\u56CA\u724C\u5F53\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u7F6E\u4E8E\u81EA\u5DF1\u7684\u5224\u5B9A\u533A\uFF0C\u7136\u540E\u4EE4${get.translation(list)}${list.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""}\u6478\u4E24\u5F20\u724C\u3002`;
        },
        filterCard(card, player, event) {
          return get.color(card) == "black" && get.type2(card) != "trick" && player.canAddJudge({ name: "bingliang", cards: [card] });
        },
        selectTarget() {
          const targets = game.filterPlayer((target) => {
            return target.hasSkill("jsrghuozhong");
          });
          if (targets.length > 1) {
            return 1;
          }
          return -1;
        },
        filterTarget(card, player, target) {
          return target.hasSkill("jsrghuozhong");
        },
        check(card) {
          return 6 - get.value(card);
        },
        discard: false,
        lose: false,
        prepare: "throw",
        async content(event, trigger, player) {
          await player.addJudge({ name: "bingliang" }, event.cards);
          await event.target.draw(2);
        },
        ai: {
          result: {
            player(player) {
              if (game.hasPlayer((current) => get.attitude(player, current) > 2 && current.hasSkill("jsrghuozhong"))) {
                return 1;
              }
              return 0;
            }
          },
          order: 9
        }
      }
    }
  },
  jsrgrihui: {
    audio: "dcrihui",
    locked: false,
    trigger: { source: "damageSource" },
    filter(event, player) {
      return event.getParent().type == "card" && event.card && event.card.name == "sha" && game.hasPlayer((current) => {
        return current != player && current.countCards("j");
      });
    },
    prompt: "\u662F\u5426\u53D1\u52A8\u3010\u65E5\u5F57\u3011\uFF1F",
    prompt2(event, player) {
      let list = game.filterPlayer((current) => {
        return current != player && current.countCards("j");
      });
      return `\u4EE4${get.translation(list)}${list.length > 1 ? "\u5404" : ""}\u6478\u4E00\u5F20\u724C\u3002`;
    },
    logTarget(event, player) {
      return game.filterPlayer((current) => {
        return current != player && current.countCards("j");
      });
    },
    group: "jsrgrihui_sha",
    async content(event, trigger, player) {
      game.asyncDraw(lib.skill.jsrgrihui.logTarget(trigger, player));
    },
    mod: {
      cardUsableTarget(card, player, target) {
        if (card.name == "sha" && !player.getStorage("jsrgrihui_targeted").includes(target)) {
          return true;
        }
      }
    },
    subSkill: {
      sha: {
        trigger: { player: "useCardToPlayered" },
        forced: true,
        silent: true,
        firstDo: true,
        async content(event, trigger, player) {
          player.addTempSkill("jsrgrihui_targeted");
          player.markAuto("jsrgrihui_targeted", trigger.target);
        }
      },
      targeted: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //夏侯恩
  jsrghujian: {
    audio: "twfujian",
    trigger: {
      global: "phaseEnd"
    },
    filter(event, player) {
      if (!Array.from(ui.discardPile.childNodes).some((i) => i.name == "chixueqingfeng")) {
        return false;
      }
      return game.hasGlobalHistory("everything", (evt) => ["useCard", "respond"].includes(evt.name) && evt.player.isIn());
    },
    popup: false,
    forced: true,
    locked: false,
    group: "jsrghujian_begin",
    async content(event, trigger, player) {
      const cards2 = Array.from(ui.discardPile.childNodes).filter((i) => i.name == "chixueqingfeng");
      if (!cards2.length) {
        return;
      }
      const history = _status.globalHistory;
      let target = null;
      for (let i = history.length - 1; i >= 0 && !target; i--) {
        const evts = history[i]["everything"];
        for (let j = evts.length - 1; j >= 0; j--) {
          const evt = evts[j];
          if (!["useCard", "respond"].includes(evt.name)) {
            continue;
          }
          target = evt.player;
          break;
        }
      }
      if (!target || !target.isIn()) {
        return;
      }
      const result = await target.chooseBool({
        prompt: `\u662F\u5426\u54CD\u5E94${get.translation(player)}\u7684\u3010\u62A4\u5251\u3011\uFF1F`,
        prompt2: "\u83B7\u5F97\u5F03\u724C\u5806\u91CC\u7684\u3010\u8D64\u8840\u9752\u950B\u3011\u3002"
      }).forResult();
      if (result.bool) {
        player.logSkill("jsrghujian");
        player.line(target);
        await target.gain({
          cards: cards2,
          animate: "gain2"
        });
      }
    },
    subSkill: {
      begin: {
        audio: "twfujian",
        trigger: {
          global: "phaseBefore",
          player: "enterGame"
        },
        forced: true,
        locked: false,
        filter(event, player) {
          return event.name != "phase" || game.phaseNumber == 0;
        },
        async content(event, trigger, player) {
          await player.gain({
            cards: [game.createCard2("chixueqingfeng", "spade", 6)],
            animate: "gain2"
          });
        }
      }
    }
  },
  jsrgshili: {
    audio: "twjianwei",
    enable: "phaseUse",
    usable: 1,
    viewAs: {
      name: "juedou"
    },
    filterCard: { type: "equip" },
    position: "hs",
    viewAsFilter(player) {
      return player.hasCard({ type: "equip" }, "hs");
    },
    check(card) {
      return (get.name(card, false) == "chixueqingfeng" ? 20 : 12) - _status.event.player.getUseValue(card);
    },
    ai: {
      order: 1e-3
    }
  },
  //范疆张达
  jsrgfushan: {
    trigger: { player: "phaseUseBegin" },
    forced: true,
    locked: false,
    filter(event, player) {
      return game.hasPlayer((i) => i != player);
    },
    async content(event, trigger, player) {
      const { target } = event;
      let targets = game.filterPlayer((i) => i != player);
      let shas = player.mayHaveSha(target, "use", null, "count") - player.getCardUsable("sha", true);
      for (let target2 of targets) {
        let att = get.attitude(target2, player);
        let result = await target2.chooseCard("he", `\u8D1F\u5C71\uFF1A\u662F\u5426\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u724C\uFF1F`, `\u82E5\u5982\u6B64\u505A\uFF0C\u5176\u6B64\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1`).set("att", att).set("ai", (card) => {
          if (!get.event().goon) {
            return -get.value(card);
          }
          let isSha = get.name(card, get.event().target) == "sha";
          if (get.event().att < 0) {
            return (isSha ? 0 : 5) - get.value(card);
          }
          return (isSha ? 10 : 0) - get.value(card);
        }).set("goon", att > 0 && shas >= 0 || att < 0 && target2.hp > player.getCardUsable("sha", true) && shas < -1 / Math.max(1, player.hp)).set("target", player).forResult();
        if (result.bool) {
          target2.give(result.cards, player);
          target2.line(player);
          player.addTempSkill("jsrgfushan_sha", "phaseAfter");
          player.addMark("jsrgfushan_sha", 1, false);
          player.markAuto("jsrgfushan_given", target2);
        }
      }
      player.when("phaseUseAfter").filter((evt) => evt == trigger).step(async (event2, trigger2, player2) => {
        player2.logSkill("jsrgfushan");
        if (player2.getCardUsable("sha", true) > player2.getHistory("useCard", (evt) => {
          return evt.getParent("phaseUse") == trigger2 && evt.card.name == "sha" && evt.addCount !== false;
        }).length && player2.storage.jsrgfushan_given && player2.storage.jsrgfushan_given.every((i) => i.isIn())) {
          await player2.loseHp(2);
        } else {
          await player2.drawTo(player2.maxHp);
        }
        delete player2.storage.jsrgfushan_given;
      });
    },
    subSkill: {
      sha: {
        charlotte: true,
        onremove: true,
        marktext: "\u8D1F",
        intro: { content: "\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+#" },
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("jsrgfushan_sha");
            }
          }
        }
      }
    }
  },
  //江山如故·承
  //404孙策
  jsrgduxing: {
    enable: "phaseUse",
    viewAs: {
      name: "juedou",
      storage: { jsrgduxing: true },
      isCard: true
    },
    viewAsFilter(player) {
      if (player.hasSkill("jsrgduxing_used")) {
        return false;
      }
    },
    filterCard: () => false,
    selectCard: -1,
    selectTarget: [1, Infinity],
    log: false,
    async precontent(event, trigger, player) {
      var _a;
      player.logSkill("jsrgduxing");
      const targets = (_a = event.result.targets) != null ? _a : [];
      for (let target of [player, ...targets]) {
        target.addTempSkill("jsrgduxing_allsha");
      }
      player.addTempSkill("jsrgduxing_restore");
      player.addTempSkill("jsrgduxing_used", "phaseUseAfter");
    },
    ai: {
      order: 5,
      result: {
        player(player, target) {
          Math.sign(get.effect(target, { name: "juedou" }, player, player));
          if (player.hasSkillTag(
            "directHit_ai",
            true,
            {
              target,
              card: { name: "juedou" }
            },
            true
          ) || ui.selected.targets.concat(target).reduce((p, c) => {
            return p + c.countCards("h");
          }, 0) < player.countCards("h", "sha")) {
            return 0;
          }
          return -114514;
        },
        target: -1.5
      }
    },
    subSkill: {
      allsha: {
        charlotte: true,
        mod: {
          cardname(card, player, name) {
            if (get.color(card) == "red") {
              return "sha";
            }
          }
        }
      },
      used: { charlotte: true },
      restore: {
        charlotte: true,
        trigger: { global: "useCardAfter" },
        forced: true,
        popup: false,
        forceDie: true,
        forceOut: true,
        filter(event, player) {
          var _a;
          return event.card.name == "juedou" && ((_a = event.card.storage) == null ? void 0 : _a.jsrgduxing);
        },
        async content(event, trigger, player) {
          for (const current of game.filterPlayer(lib.filter.all, [], true)) {
            current.removeSkill("jsrgduxing_allsha");
          }
        }
      }
    }
  },
  jsrgzhiheng: {
    trigger: {
      source: "damageBegin1"
    },
    forced: true,
    filter(event, player) {
      if (event.getParent().type != "card") {
        return false;
      }
      let respondEvts = [];
      respondEvts.addArray(event.player.getHistory("useCard")).addArray(event.player.getHistory("respond"));
      respondEvts = respondEvts.filter((i) => i.respondTo).map((evt) => evt.respondTo);
      return respondEvts.some((list) => {
        return list[0] == player;
      });
    },
    async content(event, trigger, player) {
      trigger.num++;
    }
  },
  jsrgzhasi: {
    trigger: {
      player: "damageBegin4"
    },
    limited: true,
    skillAnimation: true,
    animationColor: "wood",
    filter(event, player) {
      return event.num >= player.getHp();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      trigger.cancel();
      player.changeSkills(["rezhiheng"], ["jsrgzhiheng"]);
      player.addSkill("jsrgzhasi_undist");
    },
    derivation: "rezhiheng",
    subSkill: {
      undist: {
        group: "undist",
        trigger: {
          player: ["useCardAfter", "damageEnd"]
        },
        filter(event, player) {
          if (event.name == "useCard") {
            return event.targets.some((target) => {
              return target != player;
            });
          }
          return true;
        },
        forced: true,
        popup: false,
        charlotte: true,
        async content(event, trigger, player) {
          player.removeSkill("jsrgzhasi_undist");
        },
        mark: true,
        intro: {
          content: "\u8BC8\u6B7B\u4E2D\uFF0C\u4E0D\u8BA1\u5165\u8DDD\u79BB\u548C\u5EA7\u6B21\u7684\u8BA1\u7B97"
        }
      }
    }
  },
  jsrgbashi: {
    trigger: { player: "chooseToRespondBefore" },
    zhuSkill: true,
    usable: 4,
    filter(event, player) {
      if (event.responded) {
        return false;
      }
      if (player.storage.jsrgbashiing) {
        return false;
      }
      if (!player.hasZhuSkill("jsrgbashi")) {
        return false;
      }
      if (!event.filterCard({ name: "sha" }, player, event) && !event.filterCard({ name: "shan" }, player, event)) {
        return false;
      }
      return game.hasPlayer(function(current) {
        return current != player && current.group == "wu";
      });
    },
    check(event, player) {
      if (get.damageEffect(player, event.player, player) >= 0) {
        return false;
      }
      return true;
    },
    async content(event, trigger, player) {
      const targets = game.filterPlayer((target) => target.isIn() && target !== player && target.group === "wu");
      for (const target of targets) {
        if (!(target == game.me && !_status.auto || get.attitude(target, player) > 2 || target.isOnline())) {
          continue;
        }
        player.storage.jsrgbashiing = true;
        const list = ["sha", "shan"].filter((name2) => trigger.filterCard({ name: name2 }, player, trigger));
        const names = list.map((i) => "\u3010" + get.translation(i) + "\u3011").join("\u6216");
        const next = target.chooseToRespond({
          prompt: "\u662F\u5426\u66FF" + get.translation(player) + "\u6253\u51FA\u4E00\u5F20" + names + "\uFF1F",
          filterCard: function(card, player2) {
            if (!get.event().namex.includes(get.name(card))) {
              return false;
            }
            return lib.filter.cardRespondable(card, player2);
          },
          namex: list
        });
        next.set("ai", () => {
          const event2 = _status.event;
          return get.attitude(event2.player, event2.source) - 2;
        });
        next.set("skillwarn", "\u66FF" + get.translation(player) + "\u6253\u51FA\u4E00\u5F20" + names);
        next.autochoose = (...args) => {
          if (!lib.filter.autoRespondSha.apply(next, args)) {
            return false;
          }
          return lib.filter.autoRespondShan.apply(next, args);
        };
        next.set("source", player);
        const result = await next.forResult();
        delete player.storage.jsrgbashiing;
        if (!result.bool) {
          continue;
        }
        const name = result.card.name;
        trigger.result = { bool: true, card: { name, isCard: true } };
        trigger.responded = true;
        trigger.animate = false;
        if (typeof target.ai.shown == "number" && target.ai.shown < 0.95) {
          target.ai.shown += 0.3;
          if (target.ai.shown > 0.95) {
            target.ai.shown = 0.95;
          }
        }
        return;
      }
      delete player.storage.jsrgbashiing;
    },
    ai: {
      respondSha: true,
      respondShan: true,
      skillTagFilter(player, tag, arg) {
        if (arg == "use") {
          return false;
        }
        if (player.storage.jsrgbashiing) {
          return false;
        }
        if (!player.hasZhuSkill("jsrgbashi")) {
          return false;
        }
        return game.hasPlayer(function(current) {
          return current != player && current.group == "wu";
        });
      }
    }
  },
  //许攸
  jsrglipan: {
    forbid: ["guozhan"],
    trigger: {
      player: "phaseEnd"
    },
    async cost(event, trigger, player) {
      let list = lib.group.slice();
      list.remove(player.group);
      let getV = function(group) {
        let val = 1;
        if (group == "wei" || group == "qun") {
          val++;
        }
        game.countPlayer((current) => {
          if (current.group != group) {
            return false;
          }
          let att = get.attitude(player, current);
          if (att > 0) {
            val++;
          } else if (att == 0) {
            val += 0.5;
          } else {
            val--;
          }
        });
        return val;
      };
      let maxGroup = list.slice().sort((a, b) => {
        return getV(b) - getV(a);
      })[0];
      list.push("cancel2");
      const result = await player.chooseControl(list).set("prompt", get.prompt(event.skill)).set("prompt2", "\u53D8\u66F4\u4E3A\u53E6\u4E00\u4E2A\u52BF\u529B").set("ai", () => {
        return _status.event.choice;
      }).set("choice", maxGroup).forResult();
      event.result = {
        bool: result.control != "cancel2",
        cost_data: result.control
      };
    },
    async content(event, trigger, player) {
      const group = event.cost_data;
      player.popup(group + "2", get.groupnature(group, "raw"));
      await player.changeGroup(group);
      let num = game.countPlayer((current) => {
        return current.group == group && current != player;
      });
      if (num > 0) {
        await player.draw(num);
      }
      trigger.phaseList.splice(trigger.num, 0, `phaseUse|${event.name}`);
      player.addTempSkill("jsrglipan_backfire");
    },
    subSkill: {
      backfire: {
        trigger: {
          player: "phaseUseEnd"
        },
        charlotte: true,
        forced: true,
        popup: false,
        filter(event, player) {
          return event._extraPhaseReason == "jsrglipan";
        },
        async content(event, trigger, player) {
          const targets = game.filterPlayer((current) => {
            return current.group == player.group;
          });
          const func = async (target) => {
            if (!(target == null ? void 0 : target.isIn())) {
              return;
            }
            const card = get.autoViewAs({ name: "juedou" }, "unsure");
            if (!target.canUse(card, player, false)) {
              return;
            }
            const next = target.chooseToUse();
            next.set("openskilldialog", `\u79BB\u53DB\uFF1A\u662F\u5426\u5C06\u4E00\u5F20\u724C\u5F53\u505A\u51B3\u6597\u5BF9${get.translation(player)}\u4F7F\u7528\uFF1F`);
            next.set("norestore", true);
            next.set("_backupevent", "jsrglipan_backup");
            next.set("targetRequired", true);
            next.set("complexTarget", true);
            next.set("sourcex", player);
            next.set("custom", {
              add: {},
              replace: { window() {
              } }
            });
            next.set("filterTarget", function(card2, player2, target2) {
              const { sourcex } = get.event();
              if (target2 != sourcex && !ui.selected.targets.includes(sourcex)) {
                return false;
              }
              return lib.filter.targetEnabled.apply(this, arguments);
            });
            next.backup("jsrglipan_backup");
            await next;
          };
          await game.doAsyncInOrder(targets, func);
        }
      },
      backup: {
        filterCard(card) {
          return get.itemtype(card) == "card";
        },
        viewAs: {
          name: "juedou"
        },
        selectCard: 1,
        position: "hes",
        ai1(card) {
          return 7 - get.value(card);
        },
        log: false
      }
    }
  },
  jsrgqingxi: {
    enable: "phaseUse",
    filter(event, player) {
      if (player.group != "qun") {
        return false;
      }
      return game.hasPlayer((current) => lib.skill.jsrgqingxi.filterTarget("", player, current));
    },
    groupSkill: "qun",
    filterTarget(card, player, target) {
      if (target.countCards("h") >= player.countCards("h")) {
        return false;
      }
      return !player.getStorage("jsrgqingxi_used").includes(target);
    },
    async content(event, trigger, player) {
      const { target } = event;
      player.addTempSkill("jsrgqingxi_used", "phaseUseAfter");
      player.markAuto("jsrgqingxi_used", [target]);
      const num = player.countCards("h") - target.countCards("h");
      if (num <= 0) {
        return;
      }
      await player.chooseToDiscard({
        prompt: "\u8F7B\u88AD\uFF1A\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u624B\u724C",
        selectCard: num,
        allowChooseAll: true,
        forced: true
      });
      const card = get.autoViewAs({
        name: "sha",
        nature: "stab",
        isCard: true
      });
      if (player.canUse(card, target, false)) {
        await player.useCard({
          card,
          targets: [target],
          addCount: false
        });
      }
    },
    ai: {
      order: 8,
      result: {
        target: (player, target) => {
          let num = player.countCards("h") - target.countCards("h"), eff = get.effect(target, { name: "sha", nature: "stab" }, player, target), val = 0, ph = _status.event.getTempCache("jsrgqingxi_result", "ph");
          if (!ph) {
            ph = player.getCards("h").sort((a, b) => {
              return get.value(a) - get.value(b);
            });
            _status.event.putTempCache("jsrgqingxi_result", "ph", ph);
          }
          ph.slice(0, num).forEach((i) => {
            val += get.value(i, player);
          });
          eff = Math.sign(eff) * Math.sqrt(Math.abs(eff));
          if (val > 2 * Math.abs(eff)) {
            return 0;
          }
          return eff / num;
        }
      }
    },
    subSkill: {
      used: {
        onremove: true,
        charlotte: true
      }
    }
  },
  jsrgjinmie: {
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      if (player.group != "wei") {
        return false;
      }
      return game.hasPlayer((current) => current.countCards("h") > player.countCards("h"));
    },
    groupSkill: "wei",
    filterTarget(card, player, target) {
      return target.countCards("h") > player.countCards("h");
    },
    async content(event, trigger, player) {
      const { target } = event;
      const card = get.autoViewAs({
        name: "sha",
        nature: "fire",
        storage: { jsrgjinmie: target },
        isCard: true
      });
      if (player.canUse(card, target, false)) {
        player.useCard({
          card,
          targets: [target],
          addCount: false
        });
        player.addTempSkill("jsrgjinmie_effect");
      }
    },
    ai: {
      order: 0.5,
      result: {
        target(player, target) {
          let eff = get.effect(target, { name: "sha", nature: "fire" }, player, target) / 30;
          if (!target.mayHaveShan(player, "use")) {
            eff *= 2;
          }
          let del = target.countCards("h") - player.countCards("h") + 1.5;
          eff *= Math.sqrt(del);
          return eff;
        }
      }
    },
    subSkill: {
      effect: {
        trigger: {
          source: "damageSource"
        },
        filter(event, player) {
          return event.card && event.card.storage && event.card.storage.jsrgjinmie && event.card.storage.jsrgjinmie.isIn();
        },
        forced: true,
        popup: false,
        charlotte: true,
        async content(event, trigger, player) {
          const target = trigger.card.storage.jsrgjinmie;
          const del = target.countCards("h") - player.countCards("h");
          if (del > 0) {
            player.line(target);
            await player.discardPlayerCard({
              target,
              position: "h",
              forced: true,
              selectButton: del,
              allowChooseAll: true
            });
          }
        }
      }
    }
  },
  //吕布
  jsrgwuchang: {
    forbid: ["guozhan"],
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    forced: true,
    filter(event, player) {
      let cards2 = event.getg(player);
      if (!cards2.length) {
        return false;
      }
      return game.hasPlayer((current) => {
        if (current == player) {
          return false;
        }
        return event.getl(current).cards2.length;
      });
    },
    group: "jsrgwuchang_add",
    async content(event, trigger, player) {
      const targets = game.filterPlayer((current) => current !== player && trigger.getl(current).cards2.length > 0);
      const target = targets[0];
      await player.changeGroup(target.group);
      player.popup(target.group + "2", get.groupnature(target.group, "raw"));
    },
    subSkill: {
      add: {
        trigger: {
          source: "damageBegin1"
        },
        filter(event, player) {
          if (!event.card || !["sha", "juedou"].includes(event.card.name) || event.getParent().type != "card") {
            return false;
          }
          return event.player.group == player.group;
        },
        forced: true,
        async content(event, trigger, player) {
          trigger.num++;
          const group = "qun";
          await player.changeGroup(group);
          player.popup(group + "2", get.groupnature(group, "raw"));
        }
      }
    }
  },
  jsrgqingjiao: {
    enable: "phaseUse",
    filter(event, player) {
      if (player.group != "qun") {
        return false;
      }
      if (!player.countCards("hes")) {
        return false;
      }
      const list = player.getStorage("jsrgqingjiao_used");
      return !list.includes("tuixinzhifu") && game.hasPlayer((current) => {
        return current.countCards("h") > player.countCards("h");
      }) || !list.includes("chenghuodajie") && game.hasPlayer((current) => {
        return current.countCards("h") < player.countCards("h");
      });
    },
    groupSkill: "qun",
    position: "hes",
    filterCard: true,
    selectCard: 1,
    discard: false,
    lose: false,
    delay: false,
    filterTarget(card, player, target) {
      let mod = game.checkMod(ui.selected.cards[0], player, "unchanged", "cardEnabled2", player);
      if (!mod) {
        return false;
      }
      let del = target.countCards("h") - player.countCards("h");
      if (del == 0) {
        return false;
      }
      let name = del > 0 ? "tuixinzhifu" : "chenghuodajie";
      if (player.getStorage("jsrgqingjiao_used").includes(name)) {
        return false;
      }
      return player.canUse({ name, cards: ui.selected.cards }, target);
    },
    async content(event, trigger, player) {
      const { target, cards: cards2 } = event;
      const del = target.countCards("h") - player.countCards("h");
      const name = del > 0 ? "tuixinzhifu" : "chenghuodajie";
      player.addTempSkill("jsrgqingjiao_used", "phaseUseAfter");
      player.markAuto("jsrgqingjiao_used", name);
      await player.useCard({
        card: get.autoViewAs({ name }),
        cards: cards2,
        targets: [target]
      });
    },
    ai: {
      order: 7,
      result: {
        player(player, target) {
          let name = target.countCards("h") > player.countCards("h") ? "tuixinzhifu" : "chenghuodajie";
          let list = [];
          if (ui.selected.cards.length) {
            list.addArray(ui.selected.cards);
          }
          let card = get.autoViewAs({ name }, list);
          return get.effect(target, card, player, player);
        }
      }
    },
    subSkill: {
      used: {
        onremove: true,
        charlotte: true
      }
    }
  },
  jsrgchengxu: {
    trigger: { player: "useCard" },
    forced: true,
    locked: false,
    filter(event, player) {
      if (player.group != "shu") {
        return false;
      }
      return game.hasPlayer((current) => {
        return current != player && current.group == player.group;
      });
    },
    groupSkill: "shu",
    async content(event, trigger, player) {
      trigger.directHit.addArray(game.filterPlayer((current) => current != player && current.group == player.group));
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        return player.group == "shu" && player.group == arg.target.group;
      }
    }
  },
  //张郃
  jsrgqiongtu: {
    audio: 2,
    enable: "chooseToUse",
    groupSkill: "qun",
    viewAs: {
      name: "wuxie",
      suit: "none",
      number: void 0,
      isCard: true
    },
    filter(event, player) {
      if (!player.countCards("he", (card) => _status.connectMode || get.type(card) != "basic")) {
        return false;
      }
      return player.group == "qun" && !player.hasSkill("jsrgqiongtu_check");
    },
    viewAsFilter(player) {
      if (!player.countCards("he", (card) => _status.connectMode || get.type(card) != "basic")) {
        return false;
      }
      return player.group == "qun" && !player.hasSkill("jsrgqiongtu_check");
    },
    filterCard(card) {
      return get.type(card) != "basic";
    },
    position: "he",
    popname: true,
    ignoreMod: true,
    log: false,
    async precontent(event, trigger, player) {
      var _a, _b;
      player.logSkill("jsrgqiongtu");
      const card = (_a = event.result.cards) == null ? void 0 : _a[0];
      if (card == null) {
        return;
      }
      event.card = card;
      event.result.card = {
        name: (_b = event.result.card) == null ? void 0 : _b.name,
        storage: { jsrgqiongtu: true },
        isCard: true
      };
      event.result.cards = [];
      player.addTempSkill("jsrgqiongtu_check");
      await player.addToExpansion({
        cards: [card],
        source: player,
        animate: "give",
        gaintag: ["jsrgqiongtu"]
      });
    },
    marktext: "\u9014",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      let cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
      delete player.storage[skill];
    },
    subSkill: {
      check: {
        trigger: { global: "useCardAfter" },
        filter(event, player) {
          var _a;
          return event.card.name == "wuxie" && ((_a = event.card.storage) == null ? void 0 : _a.jsrgqiongtu);
        },
        forced: true,
        popup: false,
        charlotte: true,
        async content(event, trigger, player) {
          await game.delayx();
          const evt = trigger.getParent(4);
          if (evt == null) {
            return;
          }
          let state;
          if (evt.name == "phaseJudge") {
            state = evt.cancelled;
          } else {
            state = evt._neutralized;
          }
          if (state) {
            await player.draw();
          } else {
            await player.changeGroup("wei");
            const cards2 = player.getExpansions("jsrgqiongtu");
            if (cards2.length) {
              await player.gain({
                cards: cards2,
                animate: "gain2"
              });
            }
          }
        }
      }
    }
  },
  jsrgxianzhu: {
    audio: 2,
    enable: "chooseToUse",
    filter(event, player) {
      return player.group == "wei" && player.hasCard((card) => {
        return _status.connectMode || get.type(card) == "trick";
      }, "hs");
    },
    groupSkill: "wei",
    locked: false,
    viewAs: {
      name: "sha",
      storage: { jsrgxianzhu: true }
    },
    position: "hs",
    filterCard(card) {
      return get.type(card) == "trick";
    },
    check(card) {
      let player = _status.event.player;
      let cardx = {
        name: "sha",
        storage: { jsrgxianzhu: true },
        cards: [card]
      };
      if (game.hasPlayer((current) => {
        return player.canUse(cardx, current) && get.effect(current, card, player, player) > 0 && get.effect(current, cardx, player, player) > 0;
      })) {
        return 15 - get.value(card);
      }
      return 0;
    },
    onuse(links, player) {
      player.addTempSkill("jsrgxianzhu_after");
    },
    mod: {
      cardUsable(card) {
        if (card.storage && card.storage.jsrgxianzhu) {
          return Infinity;
        }
      }
    },
    subSkill: {
      after: {
        audio: "jsrgxianzhu",
        trigger: {
          global: "damageSource"
        },
        filter(event, player) {
          let targets = event.getParent(2).targets;
          if (!targets || targets.length != 1) {
            return false;
          }
          if (!event.card || !event.card.storage || !event.card.storage.jsrgxianzhu) {
            return false;
          }
          let target = event.player, card = event.cards[0];
          if (!target.isIn()) {
            return false;
          }
          if (get.type(card) != "trick") {
            return false;
          }
          if (!player.canUse(card, target, false)) {
            return false;
          }
          return true;
        },
        forced: true,
        charlotte: true,
        group: "jsrgxianzhu_inf",
        async content(event, trigger, player) {
          const card = get.autoViewAs({
            name: trigger.cards[0].name,
            isCard: true
          });
          await player.useCard({
            card,
            targets: [trigger.player],
            addCount: false
          });
          await game.delayx();
        }
      },
      inf: {
        trigger: { player: "useCard1" },
        forced: true,
        popup: false,
        firstDo: true,
        filter(event, player) {
          if (event.card.storage && event.card.storage.jsrgxianzhu && event.addCount !== false) {
            return true;
          }
          return false;
        },
        async content(event, trigger, player) {
          trigger.addCount = false;
          const stat = player.getStat().card;
          const name = trigger.card.name;
          if (typeof stat[name] == "number") {
            stat[name]--;
          }
        }
      }
    }
  },
  //邹氏
  jsrgguyin: {
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    check(event, player) {
      return player.isTurnedOver() || game.countPlayer2((current) => current.hasSex("male")) >= 2;
    },
    async content(event, trigger, player) {
      await player.turnOver();
      const targets = game.filterPlayer((current) => current != player && current.hasSex("male")).sortBySeat();
      player.line(targets);
      await game.delayx();
      for (const target of targets) {
        const result = await target.chooseBool("\u662F\u5426\u54CD\u5E94" + get.translation(player) + "\u7684\u3010\u5B64\u541F\u3011\uFF1F", "\u4F60\u53EF\u4EE5\u7FFB\u9762\u3002").set("ai", () => {
          return _status.event.bool;
        }).set(
          "bool",
          (function() {
            return target.isTurnedOver() || get.attitude(target, player) > 0 && (game.countPlayer2((current) => current.hasSex("male")) >= 3 || target.getHp() <= 1 && player.hasSkill("jsrgzhangdeng"));
          })()
        ).forResult();
        if (result.bool) {
          await target.turnOver();
        }
      }
      const drawer = game.filterPlayer((current) => {
        return current == player || current.isTurnedOver();
      }).sortBySeat();
      let index = 0;
      let count = 0;
      while (++index) {
        const target = drawer[index - 1];
        if (target.isIn()) {
          await target.draw();
          count++;
        }
        if (count >= game.countPlayer2((current) => current.hasSex("male"))) {
          break;
        }
        if (index >= drawer.length) {
          index = 0;
        }
      }
    }
  },
  jsrgzhangdeng: {
    trigger: {
      global: "logSkill"
    },
    filter(event, player) {
      return event.player.getHistory("useSkill", (evt) => {
        return evt.skill == "jsrgzhangdeng_jiu";
      }).map((evt) => evt.event).indexOf(event.log_event) == 1;
    },
    global: "jsrgzhangdeng_jiu",
    forced: true,
    locked: false,
    async content(event, trigger, player) {
      await player.turnOver(false);
    },
    ai: { combo: "jsrgguyin" },
    subSkill: {
      jiu: {
        audio: "jsrgzhangdeng",
        enable: "chooseToUse",
        filter(event, player) {
          return player.isTurnedOver() && game.hasPlayer((current) => {
            return current.hasSkill("jsrgzhangdeng") && current.isTurnedOver();
          });
        },
        viewAs: { name: "jiu", isCard: true },
        viewAsFilter(player) {
          return player.isTurnedOver() && game.hasPlayer((current) => {
            return current.hasSkill("jsrgzhangdeng") && current.isTurnedOver();
          });
        },
        filterCard: () => false,
        log: false,
        selectCard: -1,
        async precontent(event, trigger, player) {
          player.logSkill("jsrgzhangdeng_jiu");
          const targets = game.filterPlayer((current) => current.hasSkill("jsrgzhangdeng") && current.isTurnedOver());
          player.line(targets[0]);
        }
      }
    }
  },
  //关羽
  jsrgguanjue: {
    trigger: {
      player: ["useCard", "respond"]
    },
    filter(event, player) {
      return lib.suit.includes(get.suit(event.card));
    },
    forced: true,
    async content(event, trigger, player) {
      const targets = game.filterPlayer((current) => current != player);
      const suit = get.suit(trigger.card);
      for (const target of targets) {
        target.addTempSkill("jsrgguanjue_ban");
        target.markAuto("jsrgguanjue_ban", [suit]);
      }
    },
    subSkill: {
      ban: {
        onremove: true,
        charlotte: true,
        mod: {
          cardEnabled(card, player) {
            if (player.getStorage("jsrgguanjue_ban").includes(get.suit(card))) {
              return false;
            }
          },
          cardRespondable(card, player) {
            if (player.getStorage("jsrgguanjue_ban").includes(get.suit(card))) {
              return false;
            }
          },
          cardSavable(card, player) {
            if (player.getStorage("jsrgguanjue_ban").includes(get.suit(card))) {
              return false;
            }
          }
        },
        mark: true,
        marktext: "\u7EDD",
        intro: {
          content: "\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA$\u7684\u724C"
        }
      }
    }
  },
  jsrgnianen: {
    enable: ["chooseToUse", "chooseToRespond"],
    filter(event, player) {
      if (!player.countCards("hes")) {
        return false;
      }
      for (let name of lib.inpile) {
        if (get.type2(name) != "basic") {
          continue;
        }
        let card = { name };
        if (event.filterCard(get.autoViewAs(card, "unsure"), player, event)) {
          return true;
        }
        if (name == "sha") {
          for (let nature of lib.inpile_nature) {
            card.nature = nature;
            if (event.filterCard(get.autoViewAs(card, "unsure"), player, event)) {
              return true;
            }
          }
        }
      }
      return false;
    },
    derivation: "mashu",
    chooseButton: {
      dialog(event, player) {
        let list = [];
        for (let name of lib.inpile) {
          if (name == "sha") {
            if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
              list.push(["\u57FA\u672C", "", "sha"]);
            }
            for (let nature of lib.inpile_nature) {
              if (event.filterCard(get.autoViewAs({ name, nature }, "unsure"), player, event)) {
                list.push(["\u57FA\u672C", "", "sha", nature]);
              }
            }
          } else if (get.type(name) == "basic" && event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
            list.push(["\u57FA\u672C", "", name]);
          }
        }
        let dialog = ui.create.dialog("\u5FF5\u6069", [list, "vcard"]);
        dialog.direct = true;
        return dialog;
      },
      filter(button, player) {
        return _status.event.getParent().filterCard(get.autoViewAs({ name: button.link[2], nature: button.link[3] }, "unsure"), player, _status.event.getParent());
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        let player = _status.event.player;
        if (["wugu", "zhulu_card", "yiyi", "lulitongxin", "lianjunshengyan", "diaohulishan"].includes(button.link[2])) {
          return 0;
        }
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          audio: "jsrgnianen",
          filterCard: true,
          popname: true,
          check(card) {
            return 8 - get.value(card);
          },
          position: "hes",
          viewAs: { name: links[0][2], nature: links[0][3] },
          log: false,
          async precontent(event, trigger, player2) {
            player2.logSkill("jsrgnianen");
            const card = event.result.card;
            if (card != null && get.color(card, player2) != "red" || get.name(card) != "sha" || get.natureList(card).length) {
              player2.tempBanSkill("jsrgnianen");
              player2.addTempSkill("jsrgnianen_blocker");
              player2.addAdditionalSkill("jsrgnianen_blocker", "mashu");
            }
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u724C\u5F53\u505A" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u4F7F\u7528";
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name)) {
        return false;
      }
      let type = get.type2(name);
      return type == "basic" && player.countCards("hes") > 0 && !player.isTempBanned("jsrgnianen");
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        if (!player.countCards("hes") || player.isTempBanned("jsrgnianen")) {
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
    subSkill: {
      blocker: {
        charlotte: true,
        mark: true,
        marktext: "\u6069",
        intro: { content: "\u89C6\u4E3A\u62E5\u6709\u3016\u9A6C\u672F\u3017" }
      }
    }
  },
  //生鱼片
  jsrglunshi: {
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return game.hasPlayer((current) => {
        return current.inRangeOf(target);
      });
    },
    async content(event, trigger, player) {
      const { target } = event;
      let num = game.countPlayer((current) => current.inRangeOf(target));
      const len = target.countCards("h");
      num = Math.max(0, Math.min(len + num, 5) - len);
      if (num > 0) {
        await target.draw(num);
      }
      num = game.countPlayer((current) => current.inRange(target));
      if (num > 0) {
        await target.chooseToDiscard({
          selectCard: num,
          position: "he",
          forced: true,
          prompt: get.translation(player) + "\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u8BBA\u52BF\u3011",
          prompt2: "\u8BF7\u5F03\u7F6E" + get.cnNumber(num) + "\u5F20\u724C"
        });
      }
    },
    ai: {
      order: 6,
      result: {
        target(player, target) {
          let num1 = game.countPlayer((current) => {
            return current.inRangeOf(target);
          }), num2 = game.countPlayer((current) => {
            return current.inRange(target);
          });
          let len = target.countCards("h");
          num1 = Math.max(0, Math.min(len + num1, 5) - len);
          return (num1 - num2 + 1) / 2;
        }
      }
    }
  },
  jsrgguitu: {
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return game.countPlayer((current) => {
        return current.getEquips(1).length;
      }) >= 2;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        filterTarget(card, player2, target) {
          return target.getEquips(1).length;
        },
        selectTarget: [1, 2],
        prompt: get.prompt2("jsrgguitu"),
        ai(target) {
          let sign = -1;
          let val = 0;
          if (ui.selected.targets.length) {
            sign = 1;
            const targetx = ui.selected.targets[0];
            const cards3 = targetx.getEquips(1);
            const list2 = cards3.map((card) => {
              return [card, get.value(card, targetx)];
            });
            list2.sort((a, b) => b[1] - a[1]);
            val = get.attitude(_status.event.player, targetx) * list2[0][1];
          }
          const cards2 = target.getEquips(1);
          const list = cards2.map((card) => {
            return [card, get.value(card, target)];
          });
          list.sort((a, b) => b[1] - a[1]);
          return get.attitude(_status.event.player, target) * list[0][1] * sign - val;
        }
      }).set("filterOk", () => {
        let num = 0;
        for (const target of ui.selected.targets) {
          num += target.getEquips(1).length;
        }
        return num >= 2;
      }).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      const { targets } = event;
      targets.sortBySeat();
      const rangeList = targets.map((target) => target.getAttackRange());
      const weapons = [];
      for (const target of targets) {
        weapons.addArray(target.getEquips(1));
      }
      let result;
      if (weapons.length > 2) {
        const list2 = ["\u8BE1\u56FE\uFF1A\u9009\u62E9\u8981\u4EA4\u6362\u7684\u6B66\u5668\u724C"];
        for (const target of targets) {
          list2.addArray(['<div class="text center">' + get.translation(target) + "\u7684\u6B66\u5668\u724C</div>", target.getEquips(1)]);
        }
        result = await player.chooseButton({
          createDialog: list2,
          filterButton(button) {
            const count = _status.event.count;
            if (count == 1) {
              return true;
            }
            for (const selectedButton of ui.selected.buttons) {
              if (get.owner(button.link) == get.owner(selectedButton.link)) {
                return false;
              }
            }
            return true;
          },
          selectButton: 2,
          forced: true,
          ai(button) {
            const currentPlayer = _status.event.player;
            const card = button.link;
            const owner = get.owner(card);
            const att = get.attitude(currentPlayer, owner);
            return -get.value(card) * att;
          }
        }).set("count", targets.length).forResult();
      } else {
        result = { bool: true, links: weapons };
      }
      if (!result.bool) {
        return;
      }
      const links = result.links;
      const list = [];
      for (const target of targets) {
        const targetWeapons = target.getEquips(1).filter((i) => links.includes(i));
        if (targetWeapons.length) {
          list.push([target, targetWeapons]);
        }
      }
      let players;
      let cards2;
      if (list.length == 2) {
        players = list.map((i) => i[0]);
        cards2 = list.map((i) => i[1]);
      } else {
        players = [list[0][0], list[0][0]];
        cards2 = list[0][1];
      }
      await game.loseAsync({
        player: players[0],
        target: players[1],
        cards1: cards2[0],
        cards2: cards2[1]
      }).setContent("swapHandcardsx");
      if (Array.isArray(cards2[1])) {
        for (const card of cards2[1]) {
          if (get.position(card, true) == "o") {
            players[0].equip(card);
          }
        }
      }
      if (Array.isArray(cards2[0])) {
        for (const card of cards2[0]) {
          if (get.position(card, true) == "o") {
            players[1].equip(card);
          }
        }
      }
      const newRangeList = targets.map((target) => target.getAttackRange());
      for (const [index, target] of targets.entries()) {
        if (newRangeList[index] < rangeList[index]) {
          await target.recover();
        }
      }
    }
  },
  //甄宓
  jsrgjixiang: {
    trigger: {
      global: ["chooseToUseBegin", "chooseToRespondBegin"]
    },
    filter(event, player) {
      if (player != _status.currentPhase) {
        return false;
      }
      if (player == event.player) {
        return false;
      }
      if (!player.countCards("he")) {
        return false;
      }
      return get.inpileVCardList((info) => {
        const name = info[2];
        info[3];
        if (info[0] != "basic") {
          return false;
        }
        const card = { name, isCard: true };
        if (player.getStorage("jsrgjixiang_record").includes(name)) {
          return false;
        }
        return event.filterCard(card, event.player, event);
      }).length;
    },
    global: "jsrgjixiang_save",
    async cost(event, trigger, player) {
      const list = get.inpileVCardList((info) => {
        const name2 = info[2];
        info[3];
        if (info[0] != "basic") {
          return false;
        }
        const card2 = { name: name2 };
        if (player.getStorage("jsrgjixiang_record").includes(name2)) {
          return false;
        }
        return trigger.filterCard(card2, trigger.player, trigger);
      });
      if (!list.length) {
        return;
      }
      const evt = trigger.getParent();
      const listx = list.map((i) => i[2]).toUniqued();
      let names = "";
      for (let i = 0; i < listx.length; i++) {
        names += "\u3010" + get.translation(listx[i]) + "\u3011";
        names += i < listx.length - 2 ? "\u3001" : "\u6216";
      }
      names = names.slice(0, names.length - 1);
      const reason = trigger.name == "chooseToUse" ? "\u4F7F\u7528" : "\u6253\u51FA";
      const used = player.getStorage("jsrgjixiang_record").filter((name2) => listx.includes(name2));
      let str = get.translation(trigger.player) + (evt.card ? "\u56E0" + get.translation(evt.card) : "") + "\u9700\u8981" + reason + "\u4E00\u5F20" + names + "\uFF0C\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u724C\u89C6\u4E3A\u5176" + reason + "\u4E4B" + (used.length ? "\uFF08\u4F60\u4E0D\u80FD\u4EE5\u6B64\u6CD5\u4EE4\u5176" + reason + get.translation(used) + "\uFF09" : "") + "\uFF1F\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u5E76\u4EE4\u3016\u79F0\u8D24\u3017\u6B64\u9636\u6BB5\u53EF\u53D1\u52A8\u6B21\u6570\u4E0A\u9650+1\u3002";
      event.str = str;
      let result;
      if (list.length == 1) {
        result = { bool: true, links: list };
      } else {
        event.asked = true;
        result = await player.chooseButton(["###" + get.prompt(event.skill, trigger.player) + '###<div class="text center">' + str + "</div>", [list, "vcard"]]).set("ai", () => Math.random() + 1).forResult();
      }
      if (!result.bool) {
        return;
      }
      event.list = list;
      const name = result.links[0][2], nature = result.links[0][3];
      const card = { name, nature, isCard: true }, prompt = event.asked ? "\u6D4E\u4E61\uFF1A\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u724C" + (trigger.filterTarget ? "\u5E76\u9009\u62E9\u76EE\u6807\u89D2\u8272" : "") + "\uFF1F" : get.prompt("jsrgjixiang", trigger.player);
      str = event.asked ? "\u82E5\u5982\u6B64\u505A\uFF0C\u89C6\u4E3A" + get.translation(trigger.player) + reason + get.translation(card) + "\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C\u5E76\u4EE4\u3016\u79F0\u8D24\u3017\u6B64\u9636\u6BB5\u53EF\u53D1\u52A8\u6B21\u6570\u4E0A\u9650+1\u3002" : event.str;
      const next = player.chooseCardTarget({
        prompt,
        prompt2: str,
        filterCard: lib.filter.cardDiscardable,
        position: "he",
        goon: get.attitude(player, trigger.player) > 1 && (evt.card ? get.effect(trigger.player, evt.card, evt.player, player) < 0 : get.effect(trigger.player, { name: event.list[0][2] }, trigger.player, player) > 0),
        ai1(card2) {
          if (_status.event.goon) {
            return 6 - get.value(card2);
          }
          return 0;
        },
        _get_card: card
      });
      let keys = ["filterTarget", "selectTarget", "ai2"];
      for (let key of keys) {
        delete next[key];
      }
      for (let i in trigger) {
        if (!(i in next)) {
          next[i] = trigger[i];
        }
      }
      next.filterTargetx = trigger.filterTarget || (() => false);
      next.filterTarget = function(card2, player2, target) {
        this.filterTargetx;
        card2 = _status.event._get_card;
        player2 = _status.event.getTrigger().player;
        return this.filterTargetx.apply(this, arguments);
      };
      if (typeof next.selectTarget != "number" && typeof next.selectTarget != "function" && get.itemtype(next.selectTarget) != "select") {
        next.selectTarget = -1;
      }
      const result2 = await next.forResult();
      event.result = {
        bool: result2.bool,
        cards: result2.cards,
        targets: result2.targets,
        cost_data: card
      };
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const card = event.cost_data, cardx = event.cards[0];
      const targets = event.targets || [];
      event.targets = targets;
      player.addTempSkill("jsrgjixiang_record");
      player.markAuto("jsrgjixiang_record", [card.name]);
      await player.discard(cardx);
      trigger.untrigger();
      trigger.set("responded", true);
      const result = {
        bool: true,
        card
      };
      if (targets.length) {
        result.targets = targets;
      }
      trigger.result = result;
      await player.draw();
      let phaseName;
      for (const name of lib.phaseName) {
        const evt = trigger.getParent(name);
        if (!evt || evt.name != name) {
          continue;
        }
        phaseName = name;
        break;
      }
      if (phaseName) {
        player.addTempSkill("jsrgjixiang_add", phaseName + "After");
        player.addMark("jsrgjixiang_add", 1, false);
      }
    },
    subSkill: {
      record: {
        charlotte: true,
        onremove: true,
        mark: true,
        marktext: "\u4E61",
        intro: {
          content: "\u5DF2\u89E6\u53D1\u8FC7\u724C\u540D\uFF1A$"
        }
      },
      add: {
        charlotte: true,
        onremove: true,
        mark: true,
        intro: {
          markcount: (storage, player) => storage || 0,
          content: (storage, player) => "\u3016\u79F0\u8D24\u3017\u53EF\u53D1\u52A8\u6B21\u6570+" + (storage || 0)
        }
      },
      save: {
        charlotte: true,
        ai: {
          save: true,
          skillTagFilter(player, arg, target) {
            return _status.currentPhase && _status.currentPhase != player && _status.currentPhase.hasSkill("jsrgjixiang") && _status.currentPhase.countCards("he");
          }
        }
      }
    }
  },
  jsrgchengxian: {
    getVCards(event, player) {
      return get.inpileVCardList((info) => {
        if (info[0] != "trick") {
          return false;
        }
        const name = info[2], nature = info[3], infox = get.info({ name });
        if (!infox || infox.notarget || !infox.selectTarget) {
          return false;
        }
        if (player.getStorage("jsrgchengxian").includes(name)) {
          return false;
        }
        if (!player.hasCard((card) => {
          const num = game.countPlayer((current) => {
            return player.canUse(card, current);
          });
          if (!num) {
            return false;
          }
          const cardx = { name, nature };
          cardx.cards = [card];
          const num2 = game.countPlayer((current) => {
            return player.canUse(cardx, current);
          });
          return num == num2;
        }, "hs")) {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name, nature }, "unsure"), player, event);
      });
    },
    enable: "phaseUse",
    usable(skill, player) {
      return 2 + player.countMark("jsrgjixiang_add");
    },
    filter(event, player) {
      if (!player.countCards("hs")) {
        return false;
      }
      return get.info("jsrgchengxian").getVCards(event, player).length;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.info("jsrgchengxian").getVCards(event, player);
        return ui.create.dialog("\u79F0\u8D24", [list, "vcard"]);
      },
      filter(button, player) {
        return _status.event.getParent().filterCard({ name: button.link[2], nature: button.link[3] }, player, _status.event.getParent());
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        const player = _status.event.player;
        if (["wugu", "zhulu_card", "yiyi", "lulitongxin", "lianjunshengyan"].includes(button.link[2])) {
          return 0;
        }
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          audio: "jsrgchengxian",
          filterCard(card, player2) {
            const num = game.countPlayer((current) => {
              return player2.canUse(card, current);
            });
            if (!num) {
              return false;
            }
            const cardx = get.copy(lib.skill.jsrgchengxian_backup.viewAs);
            cardx.cards = [card];
            const num2 = game.countPlayer((current) => {
              return player2.canUse(cardx, current);
            });
            return num == num2;
          },
          popname: true,
          check(card) {
            return 8 - get.value(card);
          },
          position: "hs",
          viewAs: { name: links[0][2], nature: links[0][3] },
          async precontent(event, trigger, player2) {
            var _a;
            player2.logSkill("jsrgchengxian");
            if (!player2.storage.jsrgchengxian) {
              player2.when({ global: "phaseAfter" }).step(async () => {
                player2.unmarkSkill("jsrgchengxian");
              });
            }
            player2.markAuto("jsrgchengxian", (_a = event.result.card) == null ? void 0 : _a.name);
          }
        };
      },
      prompt(links, player) {
        return "\u5C06\u4E00\u5F20\u5408\u6CD5\u76EE\u6807\u6570\u4E0E" + (get.translation(links[0][3]) || "") + get.translation(links[0][2]) + "\u76F8\u540C\u7684\u624B\u724C\u5F53\u6B64\u724C\u4F7F\u7528";
      }
    },
    marktext: "\u8D24",
    intro: {
      content: "\u672C\u56DE\u5408\u5DF2\u56E0\u3016\u79F0\u8D24\u3017\u4F7F\u7528\u8FC7$",
      onunmark: true
    },
    ai: {
      order: 6,
      result: {
        player: 1
      }
    }
  },
  //张辽
  jsrgzhengbing: {
    audio: 2,
    enable: "phaseUse",
    usable: 3,
    filter(event, player) {
      return player.group == "qun";
    },
    filterCard: lib.filter.cardRecastable,
    check(card) {
      let player = _status.event.player, val = 5 + ["shan", "tao"].includes(get.name(card)) * 1.5;
      if (player.needsToDiscard() > 2 && get.name(card) == "sha" && player.countCards("hs", "sha") > 1) {
        val += 0.5;
      }
      return val - get.value(card);
    },
    position: "he",
    groupSkill: "qun",
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      await player.recast(cards2);
      switch (get.name(cards2[0])) {
        case "sha":
          player.addTempSkill("jsrgzhengbing_sha");
          player.addMark("jsrgzhengbing_sha", 2, false);
          break;
        case "shan":
          await player.draw();
          break;
        case "tao":
          await player.changeGroup("wei");
      }
    },
    ai: {
      order: 7,
      result: { player: 1 }
    },
    subSkill: {
      sha: {
        charlotte: true,
        onremove: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("jsrgzhengbing_sha");
          }
        },
        intro: {
          content: "\u624B\u724C\u4E0A\u9650+#"
        }
      }
    }
  },
  jsrgtuwei: {
    audio: 2,
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      return player.group == "wei" && game.hasPlayer((current) => {
        return player.inRange(current) && current.countGainableCards(player, "he") > 0;
      });
    },
    groupSkill: "wei",
    direct: true,
    async content(event, trigger, player) {
      let result;
      result = await player.chooseTarget(
        get.prompt("jsrgtuwei"),
        "\u83B7\u5F97\u653B\u51FB\u8303\u56F4\u5185\u4EFB\u610F\u540D\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C\u3002\u7136\u540E\u56DE\u5408\u7ED3\u675F\u65F6\u8FD9\u4E9B\u89D2\u8272\u4E2D\u672A\u53D7\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u4F9D\u6B21\u83B7\u5F97\u4F60\u7684\u4E00\u5F20\u724C\u3002",
        (card, player2, target) => {
          return player2.inRange(target) && target.countGainableCards(player2, "he") > 0;
        },
        [1, Infinity]
      ).set("ai", (target) => {
        let player2 = _status.event.player;
        return get.effect(target, { name: "shunshou_copy2" }, player2, player2);
      }).forResult();
      if (result.bool) {
        let targets = result.targets.slice();
        targets.sortBySeat();
        player.logSkill("jsrgtuwei", targets);
        player.gainMultiple(result.targets, "he");
        player.addTempSkill("jsrgtuwei_backfire");
        player.markAuto("jsrgtuwei_backfire", targets);
      }
    },
    subSkill: {
      backfire: {
        audio: "jsrgtuwei",
        trigger: {
          player: "phaseEnd"
        },
        charlotte: true,
        onremove: true,
        forced: true,
        filter(event, player) {
          return player.getStorage("jsrgtuwei_backfire").some((target) => {
            return !target.getHistory("damage").length && target.isIn();
          });
        },
        async content(event, trigger, player) {
          const targets = player.getStorage("jsrgtuwei_backfire").filter((target) => !target.getHistory("damage").length && target.isIn());
          targets.sortBySeat();
          for (const target of targets) {
            if (target.isIn() && player.countGainableCards(target, "he")) {
              target.line(player);
              await target.gainPlayerCard(player, true, "he");
            }
            if (!player.countCards("he")) {
              break;
            }
          }
        },
        ai: {
          effect: {
            player(card, player, target) {
              if (player != target && get.tag(card, "damage") && target && player.getStorage("jsrgtuwei_backfire").includes(target) && !target.getHistory("damage").length) {
                return [1, 1, 1, 0];
              }
            }
          }
        }
      }
    }
  },
  //许贡
  jsrgbiaozhao: {
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return game.countPlayer((current) => current != player) >= 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), lib.filter.notMe, 1).set("ai", (target) => {
        const player2 = get.player(), att = get.attitude(player2, target), hs = target.countCards("hs");
        return -att / Math.sqrt(hs + 0.1);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0], skill = `${event.name}_syujin`;
      player.addTempSkill(skill, { player: ["phaseBegin", "dying"] });
      player.markAuto(skill, target);
      target.addTip(`${skill}_${player.playerid}`, `\u8868\u53EC ${get.translation(player)}`);
    },
    global: "jsrgbiaozhao_global",
    subSkill: {
      global: {
        mod: {
          cardUsableTarget(card, player, target) {
            if (player == target) {
              return;
            }
            if (game.hasPlayer((current) => {
              return current.getStorage("jsrgbiaozhao_syujin").includes(target);
            })) {
              return true;
            }
          }
        }
      },
      syujin: {
        charlotte: true,
        onremove(player, skill) {
          player.getStorage(skill).forEach((current) => {
            current.removeTip(`${skill}_${player.playerid}`);
          });
          player.setStorage(skill, null, true);
        },
        intro: {
          content: "\u4F60\u5DF2\u8868\u53EC$<br>\u5176\u4EE5\u5916\u7684\u89D2\u8272\u5BF9\u5176\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236\uFF0C\u8FD9\u4E9B\u89D2\u8272\u4F7F\u7528\u7684\u724C\u5BF9\u4F60\u9020\u6210\u7684\u4F24\u5BB3+1"
        },
        trigger: {
          global: "useCard"
        },
        filter(event, player) {
          return player.getStorage("jsrgbiaozhao_syujin").includes(event.player);
        },
        async cost(event, trigger, player) {
          var _a;
          const id = player.playerid, map = trigger.customArgs;
          (_a = map[id]) != null ? _a : map[id] = {};
          if (typeof map[id].extraDamage != "number") {
            map[id].extraDamage = 0;
          }
          map[id].extraDamage++;
        }
      }
    }
  },
  jsrgyechou: {
    trigger: { player: "die" },
    forceDie: true,
    direct: true,
    skillAnimation: true,
    animationColor: "wood",
    async content(event, trigger, player) {
      let result;
      result = await player.chooseTarget(get.prompt2("jsrgyechou"), lib.filter.notMe).set("ai", (target) => {
        let player2 = _status.event.player;
        return -get.attitude(player2, target);
      }).forResult();
      if (result.bool) {
        let target = result.targets[0];
        player.logSkill("jsrgyechou", target);
        target.addSkill("jsrgyechou_effect");
        target.addMark("jsrgyechou_effect", 1, false);
      }
    },
    subSkill: {
      effect: {
        trigger: {
          player: "damageBegin3"
        },
        filter(event, player) {
          return event.num >= player.getHp();
        },
        forced: true,
        charlotte: true,
        onremove: true,
        async content(event, trigger, player) {
          trigger.num *= 2 * player.countMark("jsrgyechou_effect");
        },
        mark: true,
        marktext: "\u4EC7",
        intro: {
          content: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u503C\u4E0D\u5C0F\u4E8E\u4F53\u529B\u503C\u7684\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3\u7FFB&\u500D"
        },
        ai: {
          effect: {
            target(card, player, target) {
              if (get.tag(card, "damage")) {
                if (player.hasSkillTag("jueqing", false, target)) {
                  return [1, -2];
                }
                if (target.hp == 1) {
                  return 2;
                }
              }
            }
          }
        }
      }
    }
  },
  //淳于琼
  jsrgcangchu: {
    audio: "recangchu",
    trigger: {
      global: "phaseJieshuBegin"
    },
    filter(event, player) {
      return player.getHistory("gain").length;
    },
    direct: true,
    async content(event, trigger, player) {
      let result;
      let num = 0;
      player.checkHistory("gain", (evt) => {
        num += evt.cards.length;
      });
      event.num = num;
      result = await player.chooseTarget(get.prompt("jsrgcangchu"), "\u4EE4\u81F3\u591A" + get.cnNumber(num) + "\u540D\u89D2\u8272\u5404\u6478" + get.cnNumber(num > game.countPlayer() ? 2 : 1) + "\u5F20\u724C", [1, num]).set("ai", (target) => {
        let player2 = _status.event.player;
        return get.attitude(player2, target) / Math.sqrt(target.countCards("hs") + 1);
      }).forResult();
      if (result.bool) {
        let targets = result.targets.slice();
        targets.sortBySeat();
        player.logSkill("jsrgcangchu", targets);
        game.asyncDraw(targets, num > game.countPlayer() ? 2 : 1);
        game.delayex();
      }
    }
  },
  jsrgshishou: {
    audio: "reshishou",
    trigger: {
      player: "useCard"
    },
    forced: true,
    filter(event, player) {
      return event.card.name == "jiu";
    },
    group: "jsrgshishou_burn",
    async content(event, trigger, player) {
      await player.draw(3);
      player.addTempSkill("jsrgshishou_nouse");
    },
    mod: {
      aiOrder(player, card, num) {
        if (card.name == "jiu") {
          return 0.01;
        }
      }
    },
    ai: {
      halfneg: true,
      effect: {
        player_use(card, player, target) {
          if (card.name == "jiu") {
            return [1, 1];
          }
        }
      }
    },
    subSkill: {
      nouse: {
        charlotte: true,
        mod: {
          cardEnabled(card, player) {
            return false;
          },
          cardUsable(card, player) {
            return false;
          },
          cardSavable(card, player) {
            return false;
          }
        },
        mark: true,
        marktext: "\u5931",
        intro: {
          content: "\u559D\u9189\u4E86\uFF0C\u4E0D\u80FD\u518D\u4F7F\u7528\u724C"
        }
      },
      burn: {
        audio: "reshishou",
        trigger: {
          player: "damageEnd"
        },
        forced: true,
        filter(event, player) {
          return event.hasNature("fire");
        },
        async content(event, trigger, player) {
          player.tempBanSkill("jsrgcangchu", { player: "phaseEnd" });
          player.addTempSkill("jsrgshishou_blocker", { player: "phaseEnd" });
        }
      },
      blocker: {
        charlotte: true,
        mark: true,
        marktext: "\u5B88",
        intro: {
          content: "\u3016\u4ED3\u50A8\u3017\u5931\u6548\u76F4\u5230\u4E0B\u56DE\u5408\u7ED3\u675F"
        }
      }
    }
  },
  //江山如故·起
  sbyingmen: {
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async content(event, trigger, player) {
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      let characters2 = _status.characterlist.randomRemove(4);
      lib.skill.sbyingmen.addVisitors(characters2, player);
      game.delayx();
    },
    ai: {
      combo: "sbpingjian"
    },
    group: "sbyingmen_reload",
    subSkill: {
      reload: {
        trigger: { player: "phaseBegin" },
        forced: true,
        async content(event, trigger, player) {
          var _a;
          if (!_status.characterlist) {
            game.initCharacterList();
          }
          const num = player.getStorage("sbyingmen").length;
          if (num > 0) {
            const result = await player.chooseButton(["\u76C8\u95E8\uFF1A\u662F\u5426\u79FB\u53BB\u4EFB\u610F\u540D\u8BBF\u5BA2\uFF1F", [player.getStorage("sbyingmen"), "character"]], [1, num]).set("ai", (button) => {
              return Math.random() > 0.8;
            }).forResult();
            if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
              lib.skill.sbyingmen.removeVisitors(result.links, player);
              game.log(player, "\u79FB\u53BB\u4E86", "#y" + get.translation(result.links));
            }
          }
          const characters2 = _status.characterlist.randomRemove(4 - player.getStorage("sbyingmen").length);
          if (characters2.length) {
            lib.skill.sbyingmen.addVisitors(characters2, player);
          }
          await game.delayx();
        }
      }
    },
    getSkills(characters2, player) {
      let skills2 = [];
      for (let name of characters2) {
        if (Array.isArray(get.character(name).skills)) {
          for (let skill of get.character(name).skills) {
            let list = get.skillCategoriesOf(skill, player);
            list.remove("\u9501\u5B9A\u6280");
            if (list.length > 0) {
              continue;
            }
            let info = get.info(skill);
            if (info && (!info.unique || info.gainable)) {
              skills2.add(skill);
            }
          }
        }
      }
      return skills2;
    },
    addVisitors(characters2, player) {
      player.addSkillBlocker("sbyingmen");
      game.log(player, "\u5C06", "#y" + get.translation(characters2), "\u52A0\u5165\u4E86", "#g\u201C\u8BBF\u5BA2\u201D");
      game.broadcastAll(
        function(player2, characters3) {
          player2.tempname.addArray(characters3);
          player2.$draw(
            characters3.map(function(name) {
              let cardname = "huashen_card_" + name;
              lib.card[cardname] = {
                fullimage: true,
                image: "character:" + name
              };
              lib.translate[cardname] = get.rawName2(name);
              return game.createCard(cardname, " ", " ");
            }),
            "nobroadcast"
          );
        },
        player,
        characters2
      );
      player.markAuto("sbyingmen", characters2);
      let storage = player.getStorage("sbyingmen");
      let skills2 = lib.skill.sbyingmen.getSkills(storage, player);
      player.addInvisibleSkill(skills2);
    },
    removeVisitors(characters2, player) {
      let skills2 = lib.skill.sbyingmen.getSkills(characters2, player);
      let characters22 = player.getStorage("sbyingmen").slice(0);
      characters22.removeArray(characters2);
      skills2.removeArray(lib.skill.sbyingmen.getSkills(characters22, player));
      if (Array.isArray(player.tempname)) {
        game.broadcastAll((player2, characters3) => player2.tempname.removeArray(characters3), player, characters2);
      }
      player.unmarkAuto("sbyingmen", characters2);
      _status.characterlist.addArray(characters2);
      player.removeInvisibleSkill(skills2);
    },
    onremove(player, skill) {
      lib.skill.sbyingmen.removeVisitors(player.getStorage("sbyingmen"), player);
      player.removeSkillBlocker("sbyingmen");
    },
    skillBlocker(skill, player) {
      if (!player.invisibleSkills.includes(skill) || skill == "sbpingjian" || skill == "sbyingmen") {
        return false;
      }
      player.removeSkillBlocker("sbyingmen");
      const bool = !player.hasSkill("sbpingjian");
      player.addSkillBlocker("sbyingmen");
      return bool;
    },
    marktext: "\u5BA2",
    intro: {
      name: "\u8BBF\u5BA2",
      mark(dialog, storage, player) {
        if (!storage || !storage.length) {
          return "\u5F53\u524D\u6CA1\u6709\u201C\u8BBF\u5BA2\u201D";
        }
        dialog.addSmall([storage, "character"]);
        let skills2 = lib.skill.sbyingmen.getSkills(storage, player);
        if (skills2.length) {
          dialog.addText("<li>\u5F53\u524D\u53EF\u7528\u6280\u80FD\uFF1A" + get.translation(skills2), false);
        }
      }
    }
  },
  sbpingjian: {
    trigger: { player: ["useSkill", "logSkillBegin"] },
    forced: true,
    locked: false,
    filter(event, player) {
      let skill = get.sourceSkillFor(event);
      return player.invisibleSkills.includes(skill) && lib.skill.sbyingmen.getSkills(player.getStorage("sbyingmen"), player).includes(skill);
    },
    async content(event, trigger, player) {
      const visitors = player.getStorage("sbyingmen").slice(0);
      const drawers = visitors.filter(function(name) {
        var _a;
        return (_a = get.character(name).skills) == null ? void 0 : _a.includes(get.sourceSkillFor(trigger));
      });
      event.drawers = drawers;
      const dialog = ["\u8BC4\u9274\uFF1A\u8BF7\u9009\u62E9\u79FB\u53BB\u4E00\u5F20\u201C\u8BBF\u5BA2\u201D"];
      if (drawers.length) {
        dialog.push('<div class="text center">\u5982\u679C\u79FB\u53BB' + get.translation(drawers) + "\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C</div>");
      }
      dialog.push([visitors, "character"]);
      const result = await player.chooseButton(dialog, true).set("direct", true).forResult();
      if (result == null ? void 0 : result.bool) {
        lib.skill.sbyingmen.removeVisitors(result.links, player);
        game.log(player, "\u79FB\u53BB\u4E86", "#y" + get.translation(result.links[0]));
        if (event.drawers.includes(result.links[0])) {
          player.addTempSkill("sbpingjian_draw");
          player.markAuto("sbpingjian_draw", [trigger.skill]);
        }
      }
    },
    group: "sbpingjian_trigger",
    subSkill: {
      draw: {
        charlotte: true,
        onremove: true,
        trigger: { player: ["useSkillAfter", "logSkill"] },
        forced: true,
        popup: false,
        filter(event, player) {
          return player.getStorage("sbpingjian_draw").includes(event.skill);
        },
        async content(event, trigger, player) {
          player.unmarkAuto(event.name, [trigger.skill]);
          await player.draw();
          if (!player.getStorage(event.name).length) {
            player.removeSkill(event.name);
          }
        }
      },
      trigger: {
        trigger: { player: "triggerInvisible" },
        forced: true,
        forceDie: true,
        popup: false,
        charlotte: true,
        priority: 10,
        filter(event, player) {
          if (event.revealed) {
            return false;
          }
          let info = get.info(event.skill);
          if (info.charlotte) {
            return false;
          }
          let skills2 = lib.skill.sbyingmen.getSkills(player.getStorage("sbyingmen"), player);
          game.expandSkills(skills2);
          return skills2.includes(event.skill);
        },
        async content(event, trigger, player) {
          var _a;
          let result;
          if (get.info(trigger.skill).silent) {
            return;
          } else {
            const info = get.info(trigger.skill);
            const evt = trigger, evtTrigger = evt._trigger;
            let str;
            info.check;
            if (info.prompt) {
              str = info.prompt;
            } else {
              if (typeof info.logTarget == "string") {
                str = get.prompt(evt.skill, evtTrigger[info.logTarget], player);
              } else if (typeof info.logTarget == "function") {
                const logTarget = info.logTarget(evtTrigger, player, evt.triggername, evt.indexedData);
                if (((_a = get.itemtype(logTarget)) == null ? void 0 : _a.indexOf("player")) == 0) {
                  str = get.prompt(evt.skill, logTarget, player);
                }
              } else {
                str = get.prompt(evt.skill, null, player);
              }
            }
            if (typeof str == "function") {
              str = str(evtTrigger, player, evt.triggername, evt.indexedData);
            }
            let next = player.chooseBool("\u8BC4\u9274\uFF1A" + str);
            next.set("yes", !info.check || info.check(evtTrigger, player, evt.triggername, evt.indexedData));
            next.set("hsskill", evt.skill);
            next.set("forceDie", true);
            next.set("ai", function() {
              return _status.event.yes;
            });
            if (typeof info.prompt2 == "function") {
              next.set("prompt2", info.prompt2(evtTrigger, player, evt.triggername, evt.indexedData));
            } else if (typeof info.prompt2 == "string") {
              next.set("prompt2", info.prompt2);
            } else if (info.prompt2 != false) {
              if (lib.dynamicTranslate[evt.skill]) {
                next.set("prompt2", lib.dynamicTranslate[evt.skill](player, evt.skill));
              } else if (lib.translate[evt.skill + "_info"]) {
                next.set("prompt2", lib.translate[evt.skill + "_info"]);
              }
            }
            if (trigger.skillwarn) {
              if (next.prompt2) {
                next.set("prompt2", '<span class="thundertext">' + trigger.skillwarn + "\u3002</span>" + next.prompt2);
              } else {
                next.set("prompt2", trigger.skillwarn);
              }
            }
            result = await next.forResult();
          }
          if (result == null ? void 0 : result.bool) {
            if (!get.info(trigger.skill).cost) {
              trigger.revealed = true;
            }
          } else {
            trigger.untrigger();
            trigger.cancelled = true;
          }
        }
      }
    },
    ai: { combo: "sbyingmen" }
  },
  jsrgchaozheng: {
    audio: 4,
    trigger: { player: "phaseZhunbeiBegin" },
    logTarget(event, player) {
      return game.filterPlayer((i) => i != player);
    },
    prompt: "\u662F\u5426\u53D1\u52A8\u3010\u671D\u4E89\u3011\uFF1F",
    logAudio: (index) => typeof index === "number" ? "jsrgchaozheng" + index + ".mp3" : 2,
    async content(event, trigger, player) {
      await player.chooseToDebate(game.filterPlayer((current) => current != player)).set("callback", async (event2) => {
        const result = event2.debateResult;
        const { bool, opinion, targets, opinions } = result;
        if (bool && opinion) {
          if (opinion && ["red", "black"].includes(opinion)) {
            player.logSkill("jsrgchaozheng", targets, null, null, [opinion == "red" ? 3 : 4]);
            for (const target of result.red.map((i) => i[0]).sortBySeat()) {
              await target[opinion == "red" ? "recover" : "loseHp"]();
            }
          }
        }
        if (opinions.some(
          (idea) => targets.every(
            (target) => result[idea].slice().map((i) => i[0]).includes(target)
          )
        )) {
          await player.draw(targets.length);
        }
      });
    }
  },
  jsrgshenchong: {
    audio: 2,
    enable: "phaseUse",
    limited: true,
    filterTarget: lib.filter.notMe,
    derivation: ["jsrgfeiyang", "jsrgbahu"],
    skillAnimation: true,
    animationColor: "soil",
    async content(event, trigger, player) {
      const { target, name: skillName } = event;
      player.awakenSkill(skillName);
      await target.addSkills(["jsrgfeiyang", "jsrgbahu"]);
      player.addSkill(skillName + "_die");
      player.markAuto(skillName + "_die", [target]);
    },
    ai: {
      order: 1,
      result: { target: 1 }
    },
    subSkill: {
      die: {
        audio: "jsrgshenchong",
        trigger: { player: "die" },
        charlotte: true,
        forced: true,
        forceDie: true,
        filter(event, player) {
          return player.getStorage("jsrgshenchong_die").length;
        },
        async content(event, trigger, player) {
          const targets = player.getStorage("jsrgshenchong_die");
          player.line(targets);
          targets.sortBySeat().forEach((current) => {
            current.clearSkills();
            current.chooseToDiscard(current.countCards("h"), "h", true);
          });
        }
      }
    }
  },
  jsrgfeiyang: {
    trigger: { player: "phaseJudgeBegin" },
    direct: true,
    filter(event, player) {
      return player.countCards("j") && player.countCards("h") > 1;
    },
    async content(event, trigger, player) {
      let result;
      result = await player.chooseToDiscard("h", 2, get.prompt("jsrgfeiyang"), "\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\u5E76\u5F03\u7F6E\u5224\u5B9A\u533A\u91CC\u7684\u4E00\u5F20\u724C").set("logSkill", "jsrgfeiyang").set("ai", function(card) {
        if (_status.event.goon) {
          return 9 - get.value(card);
        }
        return 0;
      }).set(
        "goon",
        (() => {
          if (player.hasSkillTag("rejudge") && player.countCards("j") < 2) {
            return false;
          }
          if (player.hasSkill("dckanyu", null, false, false) && !player.hasCards("j", (card) => card.name == "lebu")) {
            return false;
          }
          return player.hasCard(function(card) {
            if (get.tag(card, "damage") && get.damageEffect(player, player, _status.event.player, get.natureList(card)) >= 0) {
              return false;
            }
            return get.effect(
              player,
              {
                name: card.viewAs || card.name,
                cards: [card]
              },
              player,
              player
            ) < 0;
          }, "j");
        })()
      ).forResult();
      if (result.bool) {
        player.discardPlayerCard(player, "j", true);
      }
    }
  },
  jsrgbahu: {
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    async content(event, trigger, player) {
      await player.draw();
    },
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + 1;
        }
      }
    }
  },
  jsrgjulian: {
    audio: 4,
    logAudio: () => ["jsrgjulian1.mp3", "jsrgjulian2.mp3"],
    trigger: { global: "gainAfter" },
    filter(event, player) {
      const { player: source } = event;
      const skill = "jsrgjulian";
      if (source == player || source.group != "qun" || source.countMark(`${skill}_count`) >= lib.skill[skill].maxNum) {
        return false;
      }
      const evt = event.getParent("phaseDraw");
      return (!evt || evt.player != source) && event.getParent().name == "draw" && event.getParent(2).name != skill && player.hasZhuSkill(skill, event.player);
    },
    popup: false,
    async cost(event, trigger, player) {
      event.result = await trigger.player.chooseBool(`\u662F\u5426\u54CD\u5E94${get.translation(player)}\u7684\u3010\u805A\u655B\u3011\u6478\u4E00\u5F20\u724C\uFF1F`).forResult();
    },
    async content(event, trigger, player) {
      const { player: source } = trigger;
      source.logSkill(event.name, player);
      source.addTempSkill(`${event.name}_count`);
      source.addMark(`${event.name}_count`, 1, false);
      await source.draw();
    },
    maxNum: 2,
    group: "jsrgjulian_gain",
    zhuSkill: true,
    subSkill: {
      gain: {
        audio: ["jsrgjulian3.mp3", "jsrgjulian4.mp3"],
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return lib.skill["jsrgjulian_gain"].logTarget(null, player).length;
        },
        prompt: "\u662F\u5426\u53D1\u52A8\u3010\u805A\u655B\u3011\uFF1F",
        prompt2: "\u83B7\u5F97\u5176\u4ED6\u6240\u6709\u7FA4\u52BF\u529B\u89D2\u8272\u7684\u5404\u4E00\u5F20\u724C",
        logTarget(event, player) {
          return game.filterPlayer((current) => {
            return current.group == "qun" && current.countGainableCards(player, "he") > 0 && current != player;
          }).sortBySeat();
        },
        async content(event, trigger, player) {
          for (const target of event.targets) {
            await player.gainPlayerCard(target, "he", true);
          }
        }
      },
      count: {
        charlotte: true,
        onremove: true
      }
    }
  },
  //何进
  jsrgzhaobing: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      const hs = player.getCards("h");
      if (!hs.length) {
        return false;
      }
      return hs.every((card) => lib.filter.cardDiscardable(card, player, "jsrgzhaobing"));
    },
    async cost(event, trigger, player) {
      const cards2 = player.getCards("h");
      const num = cards2.length;
      event.result = await player.chooseTarget(get.prompt(event.skill), `\u5F03\u7F6E\u6240\u6709\u624B\u724C\uFF0C\u4EE4\u81F3\u591A${get.cnNumber(num)}\u540D\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u4E00\u9879\uFF1A1.\u6B63\u9762\u5411\u4E0A\u4EA4\u7ED9\u4F60\u4E00\u5F20\u3010\u6740\u3011\uFF1B2.\u5931\u53BB1\u70B9\u4F53\u529B`, [1, num], lib.filter.notMe).set("ai", (target) => {
        const { player: player2, goon } = get.event();
        if (!goon) {
          return 0;
        }
        return 2 - get.attitude(player2, target);
      }).set(
        "goon",
        num / 2 < game.countPlayer((current) => {
          return 2 - get.attitude(player, current) > 0;
        })
      ).forResult();
    },
    async content(event, trigger, player) {
      const { targets } = event;
      if (player.countCards("h")) {
        await player.discard(player.getCards("h"));
      }
      for (const target of targets.sortBySeat()) {
        if (!target.isIn()) {
          continue;
        }
        const { bool } = await target.chooseToGive(player, `\u8BCF\u5175\uFF1A\u4EA4\u7ED9${get.translation(player)}\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u6216\u5931\u53BB1\u70B9\u4F53\u529B`, (card) => get.name(card) == "sha").set("ai", (card) => {
          if (get.event().goon) {
            return 0;
          }
          return 6 - get.value(card);
        }).set("goon", get.effect(target, { name: "losehp" }, target, target) >= 0).forResult();
        if (!bool) {
          await target.loseHp();
        }
      }
    },
    ai: { expose: 0.2 }
  },
  jsrgzhuhuan: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      if (!player.countCards("h")) {
        return false;
      }
      const hs = player.getCards("h", "sha");
      if (!hs.length) {
        return false;
      }
      return hs.every((card) => lib.filter.cardDiscardable(card, player, "jsrgzhuhuan"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), lib.filter.notMe).set("ai", (target) => {
        const player2 = get.player();
        return get.damageEffect(target, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const {
        targets: [target]
      } = event;
      await player.showHandcards();
      const hs = player.getCards("h", "sha");
      await player.discard(hs);
      const num = hs.length;
      if (!num) {
        return;
      }
      const result = target.countCards("he") < num ? { bool: false } : await target.chooseToDiscard(`${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u8BDB\u5BA6\u3011`, `\u5F03\u7F6E${get.cnNumber(num)}\u5F20\u724C\u5E76\u53D7\u52301\u70B9\u4F24\u5BB3\uFF1B\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u4EE4\u5176\u56DE\u590D1\u70B9\u4F53\u529B\u4E14\u5176\u6478${get.cnNumber(num)}\u5F20\u724C`, num, "he").set("ai", (card) => {
        if (get.event().goon) {
          return 0;
        }
        return 5.5 - get.value(card);
      }).set("goon", target.hp <= 2 || get.attitude(target, player) >= 0 || player.isHealthy()).forResult();
      if (result == null ? void 0 : result.bool) {
        await target.damage();
      } else {
        await player.draw(num);
        await player.recover();
      }
    },
    ai: { expose: 0.2 }
  },
  jsrgyanhuo: {
    inherit: "spyanhuo",
    audio: 2,
    forced: true
  },
  //孙坚
  jsrgpingtao: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget: lib.filter.notMe,
    async content(event, trigger, player) {
      const { target } = event;
      const att = get.attitude(target, player);
      const { bool } = await target.chooseToGive(player, `${get.translation(player)}\u5BF9\u4F60\u53D1\u52A8\u4E86\u3010\u5E73\u8BA8\u3011`, "\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\u5E76\u4EE4\u5176\u6B64\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\uFF1B\u6216\u70B9\u51FB\u201C\u53D6\u6D88\u201D\u4EE4\u5176\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011", "he").set("ai", (card) => {
        const { give, att: att2 } = get.event();
        if (give) {
          if (card.name == "sha" || card.name == "tao" || card.name == "jiu") {
            return 0;
          }
          return 8 - get.value(card);
        }
        if (att2 < 0 && card.name == "sha") {
          return -1;
        }
        return 4 - get.value(card);
      }).set("give", (att >= 0 || target.hp == 1 && target.countCards("hs", "shan") <= 1) && get.effect(target, { name: "sha" }, player, target) < 0).set("att", att).forResult();
      if (bool) {
        player.addTempSkill(event.name + "_sha");
        player.addMark(event.name + "_sha", 1, false);
      } else if (player.canUse({ name: "sha", isCard: true }, target, false)) {
        await player.useCard({ name: "sha", isCard: true }, target, false);
      }
    },
    ai: {
      expose: 0.15,
      order: 5,
      result: { target: -1 }
    },
    subSkill: {
      sha: {
        charlotte: true,
        onremove: true,
        marktext: "\u8BA8",
        intro: { content: "\u672C\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+#" },
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("jsrgpingtao_sha");
            }
          }
        }
      }
    }
  },
  jsrgjuelie: {
    audio: 4,
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return player.countCards("he") && event.card.name == "sha";
    },
    logTarget: "target",
    logAudio: () => ["jsrgjuelie3.mp3", "jsrgjuelie4.mp3"],
    async cost(event, trigger, player) {
      event.result = await player.chooseToDiscard(get.prompt(event.skill, trigger.target), "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u5176\u7B49\u91CF\u7684\u724C", [1, Infinity], "he").set("allowChooseAll", true).set("ai", (card) => {
        if (ui.selected.cards.length >= _status.event.max) {
          return 0;
        }
        if (_status.event.goon) {
          return 4.5 - get.value(card);
        }
        return 0;
      }).set("max", trigger.target.countDiscardableCards(player, "he")).set("goon", get.attitude(player, trigger.target) < 0).set("chooseonly", true).forResult();
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      await player.discard(cards2);
      const num = cards2.length;
      if (trigger.target.countDiscardableCards(player, "he")) {
        await player.discardPlayerCard("\u5E73\u8BA8\uFF1A\u5F03\u7F6E" + get.translation(trigger.target) + get.cnNumber(num) + "\u5F20\u724C", num, "he", trigger.target, true);
      }
    },
    ai: {
      unequip_ai: true,
      skillTagFilter(player, tag, arg) {
        if (!arg || !arg.name || arg.name != "sha") {
          return false;
        }
        if (!arg.target) {
          return false;
        }
        let card = arg.target.getEquip(2);
        return card && get.value(card) > 0 && player.hasCard((cardx) => {
          return lib.filter.cardDiscardable(cardx, player, "jsrgjuelie_discard") && get.value(cardx) < 5;
        });
      }
    },
    group: "jsrgjuelie_pojun",
    subSkill: {
      pojun: {
        audio: ["jsrgjuelie1.mp3", "jsrgjuelie2.mp3"],
        trigger: { source: "damageBegin1" },
        filter(event, player) {
          if (!player.isMinHandcard() && !player.isMinHp()) {
            return false;
          }
          return event.getParent().name == "sha";
        },
        forced: true,
        locked: false,
        logTarget: "player",
        async content(event, trigger, player) {
          trigger.num++;
        }
      }
    }
  },
  //皇甫嵩
  jsrgguanhuo: {
    audio: 2,
    enable: "phaseUse",
    viewAs: {
      name: "huogong",
      isCard: true,
      storage: { jsrgguanhuo: true }
    },
    async precontent(event, trigger, player) {
      player.addTempSkill("jsrgguanhuo_effect");
    },
    filterCard: () => false,
    selectCard: -1,
    prompt: "\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u706B\u653B\u3011",
    ai: {
      order(item, player) {
        return get.order({ name: "huogong" }) + 0.01;
      },
      effect: {
        player(card, player) {
          if (_status.event.getParent().skill == "jsrgguanhuo" && player.getHistory("useSkill", (evt) => {
            return evt.skill == "jsrgguanhuo" && evt.event.getParent("phaseUse") === _status.event.getParent("phaseUse");
          }).length == 1) {
            return "zeroplayertarget";
          }
          if (_status.event.type == "phase" && _status.event.skill == "jsrgguanhuo" && player.getHistory("useSkill", (evt) => {
            return evt.skill == "jsrgguanhuo" && evt.event.getParent("phaseUse") === _status.event.getParent("phaseUse");
          }).length > 1 && player.countCards("h") <= 3) {
            return [0, 0];
          }
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          var _a, _b;
          return ((_b = (_a = event.card) == null ? void 0 : _a.storage) == null ? void 0 : _b.jsrgguanhuo) && !game.hasPlayer2((current) => current.hasHistory("damage", (evt) => evt.card == event.card));
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const count = player.getHistory("useSkill", (evt) => {
            return evt.skill == "jsrgguanhuo" && evt.event.getParent("phaseUse") === trigger.getParent("phaseUse");
          }).length;
          if (count == 1) {
            player.addTempSkill("jsrgguanhuo_ex", "phaseUseAfter");
            player.addMark("jsrgguanhuo_ex", 1, false);
            trigger.targets.forEach((i) => i.removeSkill("huogong2"));
          } else {
            await player.removeSkills("jsrgguanhuo");
          }
        }
      },
      ex: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u4F60\u4F7F\u7528\u3010\u706B\u653B\u3011\u9020\u6210\u7684\u4F24\u5BB3+#" },
        trigger: { source: "damageBegin1" },
        filter(event, player) {
          var _a;
          return ((_a = event.card) == null ? void 0 : _a.name) == "huogong" && event.getParent().type == "card";
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          trigger.num += player.countMark("jsrgguanhuo_ex");
        }
      }
    }
  },
  jsrgjuxia: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    usable: 1,
    countSkill(player) {
      return player.getSkills(null, false, false).filter((skill) => {
        const info = get.info(skill);
        if (!info || info.charlotte) {
          return false;
        }
        return true;
      }).length;
    },
    filter(event, player) {
      return event.player != player && lib.skill.jsrgjuxia.countSkill(event.player) > lib.skill.jsrgjuxia.countSkill(player);
    },
    async cost(event, trigger, player) {
      const goon = get.effect(player, trigger.card, trigger.player, trigger.player) < 2 * get.effect(player, { name: "draw" }, player, trigger.player);
      if (goon && !event.isMine() && !event.isOnline()) {
        await game.delayx();
      }
      event.result = await trigger.player.chooseBool(`\u662F\u5426\u5BF9${get.translation(player)}\u53D1\u52A8\u3010\u5C45\u4E0B\u3011\uFF1F`, `\u4EE4${get.translation(trigger.card)}\u5BF9\u5176\u65E0\u6548\uFF0C\u7136\u540E\u5176\u6478\u4E24\u5F20\u724C`).set("ai", () => {
        return _status.event.goon;
      }).set("goon", goon).forResult();
    },
    popup: false,
    async content(event, trigger, player) {
      trigger.player.logSkill(event.name, player);
      trigger.excluded.add(player);
      await player.draw(2);
    },
    ai: {
      effect: {
        target_use(card, player, target) {
          if (lib.skill.jsrgjuxia.countSkill(target) >= lib.skill.jsrgjuxia.countSkill(player)) {
            return;
          }
          if (card && (card.cards || card.isCard) && get.attitude(target, player) > 0 && (!target.storage.counttrigger || !target.storage.counttrigger.jsrgjuxia)) {
            return [0, 0.5, 0, 0.5];
          }
        }
      }
    }
  },
  jsrg_new_juxia: {
    audio: "jsrgjuxia",
    trigger: { target: "useCardToTargeted" },
    usable: 1,
    filter(event, player) {
      return event.player != player && lib.skill.jsrgjuxia.countSkill(event.player) > lib.skill.jsrgjuxia.countSkill(player);
    },
    logTarget: "player",
    async content(event, trigger, player) {
      await player.draw(2);
    },
    ai: {
      effect: {
        target_use(card, player, target) {
          if (lib.skill.jsrgjuxia.countSkill(target) >= lib.skill.jsrgjuxia.countSkill(player)) {
            return;
          }
          if (card && (card.cards || card.isCard) && (!target.storage.counttrigger || !target.storage.counttrigger.jsrg_new_juxia)) {
            return [1, 1];
          }
        }
      }
    }
  },
  //许劭
  jsrgyingmen: {
    trigger: {
      global: "phaseBefore",
      player: ["enterGame", "phaseBegin"]
    },
    forced: true,
    filter(event, player, name) {
      if (player.getStorage("jsrgyingmen").length >= 4) {
        return false;
      }
      if (name == "phaseBefore") {
        return game.phaseNumber == 0;
      }
      return event.name != "phase" || event.player == player;
    },
    update(player) {
      let id = player.playerid;
      let characters2 = player.getStorage("jsrgyingmen");
      let skillName = "jsrgpingjian_" + id;
      let skillsx = [], skillsx2 = [];
      let map = {};
      let skillsy = lib.skill[skillName] ? lib.skill[skillName].group : [];
      for (let name of characters2) {
        let skills2 = lib.character[name][3].slice();
        skills2 = skills2.filter((skill) => {
          let list = get.skillCategoriesOf(skill, player);
          list.removeArray(["\u9501\u5B9A\u6280", "Charlotte"]);
          if (list.length) {
            return false;
          }
          let info = get.info(skill);
          return info && (!info.unique || info.gainable);
        });
        game.expandSkills(skills2);
        for (let i = 0; i < skills2.length; i++) {
          let skill = skills2[i];
          let info = get.info(skill);
          if (info.silent || info.charlotte) {
            continue;
          }
          if (!info.forced && !info.frequent && (!info.mod || info.charlotte && info.mod)) {
            continue;
          }
          let infox = get.copy(info);
          let newname = skill + "_" + id;
          map[newname] = infox;
          if (info.audio) {
            infox.audio = typeof info.audio != "number" ? info.audio : skill;
          }
          if (infox.frequent) {
            delete infox.frequent;
          }
          if (infox.forceDie) {
            delete infox.forceDie;
          }
          let popup = infox.popup;
          if (infox.forced && infox.direct) {
            delete infox.direct;
            infox.popup = false;
          }
          if (infox.forced && !infox.prompt2) {
            let skillx = skill;
            while (true) {
              let prompt2 = lib.translate[skillx + "_info"];
              if (prompt2 && prompt2.length) {
                infox.prompt2 = prompt2;
                break;
              }
              let ind = skillx.lastIndexOf("_");
              if (ind == -1) {
                break;
              }
              skillx = skillx.slice(0, ind);
            }
          }
          if (popup != false && !infox.silent) {
            infox.forced = false;
          }
          if (!infox.charlotte && infox.mod) {
            delete infox.mod;
          }
          skillsx2.add(skill);
          skills2[i] = newname;
        }
        if (skills2.length) {
          skillsx.addArray(skills2);
        }
      }
      let skillsRemoving = skillsy.removeArray(skillsx);
      player.removeSkill(skillsRemoving);
      game.broadcastAll(
        function(name, skillsx3, skillsx22, id2, map2) {
          for (let i in map2) {
            lib.skill[i] = map2[i];
          }
          lib.skill[name] = {
            unique: true,
            group: skillsx3
          };
          lib.translate[name] = "\u8BC4\u9274";
          for (let i of skillsx22) {
            lib.translate[i + "_" + id2] = lib.translate[i];
            lib.translate[i + "_" + id2 + "_info"] = lib.translate[i + "_info"];
          }
        },
        skillName,
        skillsx,
        skillsx2,
        id,
        map
      );
      player.addSkill(skillName);
      player.addSkill("jsrgpingjian_blocker");
      player.addSkillTrigger(skillName);
    },
    bannedList: ["zishu", "weishu", "xinfu_zhanji", "kyouko_rongzhu"],
    async content(event, trigger, player) {
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      let num = player.getStorage("jsrgyingmen").length;
      let list = [];
      _status.characterlist.randomSort();
      for (let i = 0; i < _status.characterlist.length; i++) {
        let name = _status.characterlist[i];
        let skills2 = lib.character[name][3].slice();
        if (skills2.some((skill) => {
          return lib.skill.jsrgyingmen.bannedList.includes(skill);
        })) {
          continue;
        }
        list.push(name);
        _status.characterlist.remove(name);
        if (list.length >= 4 - num) {
          break;
        }
      }
      if (list.length) {
        player.markAuto("jsrgyingmen", list);
        if (player.hasSkill("jsrgpingjian", null, false, false)) {
          lib.skill.jsrgyingmen.update(player);
        }
        game.log(player, "\u5C06", "#g" + get.translation(list), "\u7F6E\u4E3A", "#y\u8BBF\u5BA2");
        game.broadcastAll(
          function(player2, list2) {
            let cards2 = [];
            for (let i = 0; i < list2.length; i++) {
              let cardname = "huashen_card_" + list2[i];
              lib.card[cardname] = {
                fullimage: true,
                image: "character:" + list2[i]
              };
              lib.translate[cardname] = get.rawName2(list2[i]);
              cards2.push(game.createCard(cardname, "", ""));
            }
            player2.$draw(cards2, "nobroadcast");
          },
          player,
          list
        );
      }
    },
    ai: {
      combo: "jsrgpingjian"
    },
    marktext: "\u5BA2",
    intro: {
      name: "\u8BBF\u5BA2(\u76C8\u95E8/\u8BC4\u9274)",
      mark(dialog, storage, player) {
        dialog.addText("\u5269\u4F59\u201C\u8BBF\u5BA2\u201D");
        if (storage) {
          dialog.addSmall([storage, "character"]);
        } else {
          dialog.addText("\u65E0");
        }
      }
    }
  },
  jsrgpingjian: {
    trigger: { player: ["logSkill", "useSkillAfter"] },
    forced: true,
    locked: false,
    onremove(player) {
      player.removeSkill("jsrgpingjian_" + player.playerid);
    },
    filter(event, player) {
      let skill = event.skill, name = event.event ? event.event.name : "";
      let visitors = player.getStorage("jsrgyingmen");
      for (let visitor of visitors) {
        let skills2 = lib.character[visitor][3].slice();
        game.expandSkills(skills2);
        let info = get.info(skill);
        if (info && (info.charlotte || info.silent)) {
          continue;
        }
        if (skills2.some((skillx) => {
          return skill.indexOf(skillx) == 0 || name.indexOf(skillx + "_" + player.playerid) == 0;
        })) {
          return true;
        }
      }
      return false;
    },
    async content(event, trigger, player) {
      let result;
      let current;
      let skill = trigger.skill, name = trigger.event ? trigger.event.name : "";
      let visitors = player.getStorage("jsrgyingmen");
      for (let visitor of visitors) {
        let skills2 = lib.character[visitor][3].slice();
        game.expandSkills(skills2);
        let info = get.info(skill);
        if (info && info.charlotte) {
          continue;
        }
        if (skills2.some((skillx) => {
          return skill.indexOf(skillx) == 0 || name.indexOf(skillx + "_" + player.playerid) == 0;
        })) {
          current = visitor;
          break;
        }
      }
      event.current = current;
      result = await player.chooseButton(['###\u8BC4\u9274\uFF1A\u79FB\u53BB\u4E00\u540D\u8BBF\u5BA2###<div class="text center">\u82E5\u79FB\u53BB\u7684\u8BBF\u5BA2\u4E3A' + get.translation(current) + "\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C</div>", [player.getStorage("jsrgyingmen"), "character"]], true).set("ai", (button) => {
        if (button.link == _status.event.toremove) {
          return 1;
        }
        return Math.random();
      }).set(
        "toremove",
        (function() {
          let list = player.getStorage("jsrgyingmen");
          let rand = Math.random();
          if (rand < 0.33) {
            return list[0];
          }
          if (rand < 0.66) {
            return current;
          }
          return list.randomGet();
        })()
      ).forResult();
      if (result.bool) {
        let visitor = result.links[0];
        game.log(player, "\u4ECE", "#y\u8BBF\u5BA2", "\u4E2D\u79FB\u53BB\u4E86", "#g" + get.translation(visitor));
        player.popup(visitor);
        player.unmarkAuto("jsrgyingmen", [visitor]);
        _status.characterlist.add(visitor);
        if (visitor == event.current) {
          await player.draw();
        }
        lib.skill.jsrgyingmen.update(player);
      }
    },
    subSkill: {
      blocker: {
        init(player, skill) {
          player.addSkillBlocker(skill);
        },
        onremove(player, skill) {
          player.removeSkillBlocker(skill);
        },
        charlotte: true,
        locked: true,
        skillBlocker(skill, player) {
          if (skill != "jsrgpingjian_" + player.playerid) {
            return false;
          }
          if (player._jsrgpingjian_blockerChecking) {
            return;
          }
          player._jsrgpingjian_blockerChecking = true;
          let own = player.hasSkill("jsrgpingjian");
          delete player._jsrgpingjian_blockerChecking;
          return !own;
        }
      }
    }
  },
  //董白
  jsrgshichong: {
    zhuanhuanji: true,
    trigger: { player: "useCardToPlayered" },
    direct: true,
    filter(event, player) {
      return event.target != player && event.targets.length == 1 && event.target.isIn() && event.target.countCards("h");
    },
    mark: true,
    marktext: "\u262F",
    intro: {
      content(storage, player) {
        let str = "\u8F6C\u6362\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u552F\u4E00\u76EE\u6807\u540E\uFF0C";
        if (storage) {
          return str + "\u76EE\u6807\u89D2\u8272\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\u3002";
        }
        return str + "\u4F60\u53EF\u4EE5\u83B7\u5F97\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u624B\u724C\u3002";
      }
    },
    async content(event, trigger, player) {
      let result;
      if (!player.storage.jsrgshichong) {
        result = await player.chooseBool(get.prompt("jsrgshichong", trigger.target), "\u4F60\u53EF\u4EE5\u83B7\u5F97\u8BE5\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C").set("ai", () => {
          return _status.event.bool;
        }).set("bool", get.attitude(player, trigger.target) <= 0).forResult();
      } else {
        result = await trigger.target.chooseCard("\u662F\u5426\u53D1\u52A8" + get.translation(player) + "\u7684\u3010\u6043\u5BA0\u3011\uFF1F", "\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u5F20\u624B\u724C\uFF0C\u5E76\u4EA4\u7ED9\u8BE5\u89D2\u8272").set("ai", (card) => {
          if (_status.event.goon) {
            return 5 - get.value(card);
          }
          return 0 - get.value(card);
        }).set("goon", get.attitude(trigger.target, player) > 2).forResult();
      }
      if (result.bool) {
        if (!player.storage.jsrgshichong) {
          player.logSkill("jsrgshichong", trigger.target);
          player.gainPlayerCard(trigger.target, "h", true);
        } else {
          trigger.target.logSkill("jsrgshichong", player);
          trigger.target.give(result.cards, player);
        }
        player.changeZhuanhuanji("jsrgshichong");
      }
    }
  },
  jsrglianzhu: {
    enable: "phaseUse",
    usable: 1,
    filterCard: { color: "black" },
    position: "h",
    filterTarget: lib.filter.notMe,
    lose: false,
    discard: false,
    delay: false,
    async content(event, trigger, player) {
      const { cards: cards2, target } = event;
      await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u8FDE\u8BDB\u3011`);
      await player.give(cards2, target, true);
      const targets = game.filterPlayer((current) => current.group === target.group && current !== player && player.canUse("guohe", current));
      await game.delayx();
      await game.doAsyncInOrder(
        targets,
        (current) => player.useCard({
          card: {
            name: "guohe",
            isCard: true
          },
          targets: [current]
        })
      );
    },
    ai: {
      order: 4,
      result: {
        target(player, target) {
          let targets = game.filterPlayer((current) => {
            return current.group == target.group && current != player;
          });
          let eff = targets.reduce((p, c) => {
            return p + get.effect(c, { name: "guohe" }, player, player);
          }, 0);
          if (ui.selected.cards.length) {
            eff += get.value(ui.selected.cards[0], target);
          }
          return eff;
        }
      }
    }
  },
  jsrg_new_lianzhu: {
    trigger: {
      player: "phaseJieshuBegin"
    },
    async cost(event, trigger, player) {
      const card = new lib.element.VCard({ name: "guohe", isCard: true });
      const targets = game.filterPlayer((current) => player.canUse(card, current));
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card2, player2, target) => {
        return get.event().targetx.includes(target);
      }).set("targetx", targets).set("ai", (target) => {
        const card2 = new lib.element.VCard({ name: "guohe", isCard: true }), player2 = get.player();
        return get.effect(target, card2, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const { targets, name } = event;
      const result = {
        targets,
        card: new lib.element.VCard({ name: "guohe", isCard: true })
      };
      const next = player.useResult(result, event);
      player.when("useCardAfter").filter((evt) => evt == next).step(async (event2, trigger2, player2) => {
        var _a;
        if (((_a = trigger2.targets) == null ? void 0 : _a.length) > 1) {
          return;
        }
        const target = trigger2.targets[0];
        if (!(target == null ? void 0 : target.isIn())) {
          return;
        }
        player2.line(target, "green");
        let current = target.getNext();
        while (current != target) {
          if (current == null ? void 0 : current.isIn()) {
            break;
          }
          current = current.getNext();
        }
        const bool = target == current || player2 == current, prompt = bool ? "\u7ED3\u675F\u6B64\u6D41\u7A0B" : `\u4EE4${get.translation(player2)}\u5BF9${get.translation(current)}\u53D1\u52A8\u3016\u8FDE\u8BDB\u3017`;
        const result2 = await target.chooseControl().set("choiceList", ["\u5931\u53BB1\u70B9\u4F53\u529B", prompt]).set("prompt", "\u8FDE\u8BDB\uFF1A\u8BF7\u9009\u62E9\u4E00\u9879").set("ai", () => get.event().resultx).set(
          "resultx",
          (() => {
            if (bool) {
              return 1;
            }
            const eff1 = get.effect(target, { name: "losehp" }, target, target), eff2 = get.effect(current, { name: "guohe" }, player2, target);
            return eff1 > eff2 ? 0 : 1;
          })()
        ).forResult();
        if (result2.index == 0) {
          await target.loseHp();
        } else {
          if (bool) {
            return;
          }
          const card = new lib.element.VCard({ name: "guohe", isCard: true });
          if (!player2.canUse(card, current, false)) {
            return;
          }
          const resultx = {
            skill: name,
            targets: [current]
          };
          await player2.useResult(resultx, event2);
        }
      });
      await next;
    },
    subSkill: {
      backup: {
        filterCard: () => false,
        selectCard: -1,
        position: "h",
        viewAs: {
          name: "guohe",
          isCard: true
        },
        prompt: "\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u8FC7\u6CB3\u62C6\u6865\u3011",
        check(card) {
          return 7 - get.value(card);
        },
        log: false
      }
    }
  },
  //桥玄
  jsrgjuezhi: {
    trigger: { source: "damageBegin1" },
    filter(event, player) {
      if (_status.currentPhase != player || player.hasSkill("jsrgjuezhi_used", null, null, false)) {
        return false;
      }
      return event.card && event.getParent().type == "card" && lib.skill.jsrgjuezhi.getNum(event.player, player) > 0;
    },
    forced: true,
    locked: false,
    getNum(target, player) {
      return target.countCards("e", (card) => {
        let subtype = get.subtypes(card);
        for (let i of subtype) {
          if (player.hasDisabledSlot(i)) {
            return true;
          }
        }
        return false;
      });
    },
    group: "jsrgjuezhi_disable",
    async content(event, trigger, player) {
      player.addTempSkill("jsrgjuezhi_used", ["phaseZhunbeiAfter", "phaseJudgeAfter", "phaseDrawAfter", "phaseUseAfter", "phaseDiscardAfter", "phaseJieshuAfter"]);
      trigger.num += lib.skill.jsrgjuezhi.getNum(trigger.player, player);
    },
    subSkill: {
      disable: {
        audio: "jsrgjuezhi",
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        direct: true,
        filter(event, player) {
          const evt = event.getl(player);
          return evt && evt.es && evt.es.length > 0;
        },
        async content(event, trigger, player) {
          const cards2 = trigger.getl(player).es;
          for (const card of cards2) {
            const subtypes = get.subtypes(card).filter((slot) => player.hasEnabledSlot(slot));
            if (subtypes.length <= 0) {
              continue;
            }
            const result = await player.chooseBool({
              prompt: get.prompt("jsrgjuezhi_disable"),
              prompt2: `\u5E9F\u9664\u4F60\u7684${get.translation(subtypes)}\u680F`,
              ai() {
                return 1;
              }
            }).forResult();
            if (result.bool) {
              player.logSkill("jsrgjuezhi_disable");
              await player.disableEquip({
                slots: subtypes
              });
            }
          }
        }
      },
      used: { charlotte: true }
    }
  },
  jsrg_new_juezhi: {
    audio: "jsrgjuezhi",
    trigger: { global: "damageBegin3" },
    filter(event, player) {
      if (_status.currentPhase != player) {
        return false;
      }
      return lib.skill.jsrgjuezhi.getNum(event.player, player) > 0;
    },
    logTarget: "player",
    group: "jsrg_new_juezhi_disable",
    async content(event, trigger, player) {
      trigger.num++;
    },
    subSkill: {
      disable: {
        audio: "jsrg_new_juezhi",
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        getIndex(event, player) {
          var _a, _b;
          return (_b = (_a = event.getl(player)) == null ? void 0 : _a.es) != null ? _b : [];
        },
        filter(event, player, name, card) {
          return get.subtypes(card).some((slot) => player.hasEnabledSlot(slot));
        },
        prompt2(event, player, name, card) {
          const slots = get.subtypes(card).filter((slot) => player.hasEnabledSlot(slot));
          return `\u5E9F\u9664\u4F60\u7684${get.translation(slots)}\u680F`;
        },
        async content(event, trigger, player) {
          const card = event.indexedData;
          const slots = get.subtypes(card).filter((slot) => player.hasEnabledSlot(slot));
          await player.disableEquip(slots);
          await player.draw(2);
        }
      }
    }
  },
  jsrgjizhao: {
    trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => {
        const player2 = get.player(), att = get.attitude(player2, target);
        if (target.countCards("ej", (card) => get.effect(target, card, target, player2) <= 0)) {
          return 4 + att;
        }
        if (target.countCards("ej") && !target.countCards("h")) {
          return 6 - att;
        }
        return target.countCards("h") * get.sgn(att);
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const {
        targets: [target]
      } = event;
      const result = await target.chooseToUse({
        filterCard(card, player2, event2) {
          if (get.itemtype(card) != "card" || get.position(card) != "h" && get.position(card) != "s") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        prompt: "\u6025\u53EC\uFF1A\u4F7F\u7528\u4E00\u5F20\u624B\u724C\uFF0C\u5426\u5219" + get.translation(player) + "\u53EF\u4EE5\u79FB\u52A8\u4F60\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u724C",
        addCount: false,
        goon: !target.countCards("ej", (card) => get.effect(target, card, target, player)) && get.attitude(target, player) > 0,
        ai1(card) {
          if (_status.event.goon) {
            return get.order(card);
          }
          return 0;
        }
      }).forResult();
      if (result.bool) {
        return;
      }
      const result2 = await player.chooseTarget(`\u6025\u53EC\uFF1A\u662F\u5426\u79FB\u52A8${get.translation(target)}\u7684\u4E00\u5F20\u724C\uFF1F`, (cardx, player2, target2) => {
        const { from } = get.event();
        if (from == target2) {
          return false;
        }
        if (from.countCards("h")) {
          return true;
        }
        if (from.countCards("e", (card) => target2.canEquip(card))) {
          return true;
        }
        return from.countCards("j", (card) => target2.canAddJudge(card));
      }).set("from", target).set("ai", (target2) => {
        const { player: player2, from } = get.event(), att = get.attitude(player2, target2), att2 = get.attitude(player2, from), getE = (card2) => get.effect(target2, card2, player2, player2) - get.effect(from, card2, player2, player2), getEffect = (card2) => {
          const pos = get.position(card2);
          switch (pos) {
            case "h": {
              return att2 > 0 ? 0 : get.sgn(att);
            }
            case "e": {
              return target2.canEquip(card2) ? getE(card2) : 0;
            }
            case "j": {
              return target2.canAddJudge(card2) ? getE(card2) : 0;
            }
          }
          return 0;
        };
        const card = from.getCards("hej").maxBy(getEffect);
        return card ? getEffect(card) : 0;
      }).set("targetprompt", "\u79FB\u52A8\u76EE\u6807").forResult();
      if (!result2.bool || !((_a = result2.targets) == null ? void 0 : _a.length)) {
        return;
      }
      const targetx = result2.targets[0];
      await game.delay();
      const result3 = await player.choosePlayerCard("hej", true, target, (button) => {
        const { player: player2, from, to } = get.event(), card = button.link, eff1 = get.effect(from, card, from, player2), eff2 = get.effect(to, card, to, player2);
        if (get.position(card) != "h") {
          return eff2 - eff1;
        }
        return 2 + get.value(card) * get.sgnAttitude(player2, to);
      }).set("from", target).set("to", targetx).set("filterButton", function(button) {
        const { player: player2, from, to } = get.event(), card = button.link;
        if (get.position(card) == "h") {
          return true;
        } else if (get.position(card) == "j") {
          return to.canAddJudge(card);
        } else {
          return to.canEquip(card);
        }
      }).forResult();
      if (result3.bool && result3.links.length) {
        const link = result3.links[0];
        if (get.position(link) == "h") {
          await targetx.gain(link, target, "giveAuto");
        } else {
          target.$give(link, targetx, false);
          if (get.position(link) == "e") {
            await targetx.equip(link);
          } else if (link.viewAs) {
            await targetx.addJudge({ name: link.viewAs }, [link]);
          } else {
            await targetx.addJudge(link);
          }
        }
        game.log(target, "\u7684", get.position(link) == "h" ? "\u4E00\u5F20\u624B\u724C" : link, "\u88AB\u79FB\u52A8\u7ED9\u4E86", targetx);
        await game.delay();
      }
    },
    ai: {
      effect: {
        target_use(card, player, target, current) {
          if (get.type(card) == "delay" && current < 0) {
            if (target.countCards("j")) {
              return;
            }
            return "zerotarget";
          }
        }
      }
    }
  },
  //杨彪
  jsrgzhaohan: {
    audio: "zhaohan",
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    //locked:false,
    filter(event, player) {
      if (game.shuffleNumber == 0) {
        return player.isDamaged();
      }
      return true;
    },
    async content(event, trigger, player) {
      await player[game.shuffleNumber > 0 ? "loseHp" : "recover"]();
    }
  },
  jsrgrangjie: {
    audio: "rangjie",
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return player.canMoveCard() && event.num > 0;
    },
    check(event, player) {
      return player.canMoveCard(true);
    },
    getIndex: (event) => event.num,
    async content(event, trigger, player) {
      var _a;
      if (!player.canMoveCard()) {
        return;
      }
      const result = await player.moveCard(true).forResult();
      if (!(result == null ? void 0 : result.card)) {
        return;
      }
      const suit = get.suit(result.card, false);
      const cards2 = Array.from(ui.discardPile.childNodes);
      const gains = [];
      const history = game.getGlobalHistory("cardMove", (evt) => {
        if (evt.name == "lose") {
          return evt.position == ui.discardPile;
        }
        return evt.name == "cardsDiscard";
      });
      for (let i = history.length - 1; i >= 0; i--) {
        let evt = history[i];
        let cards22 = evt.cards.filter((card) => {
          return cards2.includes(card) && get.suit(card, false) == suit;
        });
        if (cards22.length) {
          gains.addArray(cards22);
          cards2.removeArray(cards22);
        }
        if (!cards2.length) {
          break;
        }
      }
      if (gains.length) {
        const result2 = await player.chooseButton(["\u8BA9\u8282\uFF1A\u662F\u5426\u83B7\u5F97\u4E00\u5F20" + get.translation(suit) + "\u724C\uFF1F", gains]).set("ai", get.buttonValue).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_a = result2 == null ? void 0 : result2.links) == null ? void 0 : _a.length)) {
          await player.gain(result2.links, "gain2");
        }
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage")) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            if (target._jsrgrangjie_aiChecking) {
              return;
            }
            target._jsrgrangjie_aiChecking = true;
            let moveCard = target.canMoveCard(true);
            delete target._jsrgrangjie_aiChecking;
            if (!moveCard || !target.hasFriend()) {
              return;
            }
            let num = 1;
            if (get.attitude(player, target) > 0) {
              if (player.needsToDiscard()) {
                num = 0.5;
              } else {
                num = 0.3;
              }
            }
            if (target.hp >= 4) {
              return [1, num * 2];
            }
            if (target.hp == 3) {
              return [1, num * 1.5];
            }
            if (target.hp == 2) {
              return [1, num * 0.5];
            }
          }
        }
      }
    }
  },
  jsrgyizheng: {
    audio: "yizheng",
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current.countCards("h") > player.countCards("h") && player.canCompare(current);
      });
    },
    filterTarget(card, player, current) {
      return current.countCards("h") > player.countCards("h") && player.canCompare(current);
    },
    async content(event, trigger, player) {
      const { target } = event;
      let result = await player.chooseToCompare(target).forResult();
      if (result.bool) {
        target.skip("phaseDraw");
        target.addTempSkill("yizheng2", { player: "phaseDrawSkipped" });
        return;
      }
      result = await target.chooseControl({
        prompt: `\u662F\u5426\u5BF9${get.translation(player)}\u9020\u6210\u81F3\u591A2\u70B9\u4F24\u5BB3\uFF1F`,
        controls: ["1", "2", "cancel"],
        ai() {
          return get.event().choice;
        }
      }).set("choice", get.damageEffect(player, target, target) > 0 ? get.attitude(target, player) > 0 ? 0 : 1 : "cancel2").forResult();
      if (result.control != "cancel2") {
        const num = result.index + 1;
        target.line(player);
        await player.damage({
          num,
          source: target
        });
      }
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          if (target.skipList.includes("phaseDraw") || target.hasSkill("pingkou")) {
            return 0;
          }
          let hs = player.getCards("h").sort(function(a, b) {
            return b.number - a.number;
          });
          let ts = target.getCards("h").sort(function(a, b) {
            return b.number - a.number;
          });
          if (!hs.length || !ts.length) {
            return 0;
          }
          if (hs[0].number > ts[0].number) {
            return -1;
          }
          return 0;
        }
      }
    }
  },
  //孔融
  jsrglirang: {
    audio: "splirang",
    trigger: { global: "phaseDrawBegin" },
    filter(event, player) {
      return event.player != player && player.countCards("he") > 1;
    },
    async cost(event, trigger, player) {
      const { player: target } = trigger;
      event.result = await player.chooseCard(get.prompt(event.name.slice(0, -5), target), "\u4F60\u53EF\u4EE5\u9009\u62E9\u4E24\u5F20\u724C\uFF0C\u5C06\u8FD9\u4E9B\u724C\u4EA4\u7ED9\u8BE5\u89D2\u8272\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u4F60\u83B7\u5F97\u5176\u672C\u56DE\u5408\u5F03\u724C\u9636\u6BB5\u5F03\u7F6E\u7684\u6240\u6709\u724C\u3002", 2, "he").set("ai", (card) => {
        const { player: player2, target: target2, give } = get.event();
        if (!give) {
          return 0;
        }
        return target2.getUseValue(card) - player2.getUseValue(card) + 0.5;
      }).set("give", get.attitude(player, target) > 0).set("target", target).forResult();
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const { player: target } = trigger, { cards: cards2, name } = event;
      player.tempBanSkill(name, "roundStart");
      await player.give(cards2, target);
      player.addTempSkill("jsrglirang_record", "roundStart");
      player.addTempSkill("jsrglirang_given");
      player.markAuto("jsrglirang_record", [target]);
    },
    subSkill: {
      record: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u672C\u8F6E\u3016\u793C\u8BA9\u3017\u76EE\u6807\uFF1A$" }
      },
      given: {
        audio: "splirang",
        getCards(event, player) {
          const cards2 = [];
          event.player.getHistory("lose", (evt) => {
            if (evt.type == "discard" && evt.getParent("phaseDiscard") == event) {
              cards2.addArray(evt.cards2.filterInD("d"));
            }
          });
          return cards2;
        },
        trigger: { global: "phaseDiscardEnd" },
        filter(event, player) {
          return get.info("jsrglirang_given").getCards(event, player).length;
        },
        charlotte: true,
        prompt2(event, player) {
          const cards2 = get.info("jsrglirang_given").getCards(event, player);
          return "\u83B7\u5F97" + get.translation(cards2);
        },
        async content(event, trigger, player) {
          await player.gain({
            cards: get.info(event.name).getCards(trigger, player),
            animate: "gain2"
          });
        }
      }
    }
  },
  jsrgzhengyi: {
    trigger: { player: "damageBegin4" },
    filter(event, player) {
      const list = player.getStorage("jsrglirang_record");
      if (!list.length) {
        return false;
      }
      return game.getGlobalHistory(
        "everything",
        (evt) => {
          return evt.name == "damage" && evt.player == player;
        },
        event
      ).indexOf(event) == 0 && list.some((i) => i.isIn());
    },
    direct: true,
    async content(event, trigger, player) {
      const targets = player.getStorage("jsrglirang_record").filter((i) => i.isIn());
      let target2;
      while (targets.length) {
        const target = targets.shift();
        const { bool } = await target.chooseBool("\u662F\u5426\u5BF9" + get.translation(player) + "\u53D1\u52A8\u3010\u4E89\u4E49\u3011\uFF1F", "\u5C06\u6B64" + (trigger.source ? "\u6765\u6E90\u4E3A" + get.translation(trigger.source) : "\u65E0\u6765\u6E90") + "\u7684" + trigger.num + "\u70B9\u4F24\u5BB3\u8F6C\u79FB\u7ED9\u4F60").set("ai", () => {
          return _status.event.bool;
        }).set("bool", get.damageEffect(player, trigger.source, target) > get.damageEffect(target, trigger.source, target)).forResult();
        if (bool) {
          target2 = target;
          break;
        }
      }
      if (!(target2 == null ? void 0 : target2.isIn())) {
        return;
      }
      target2.logSkill("jsrgzhengyi", player);
      trigger.cancel();
      await target2.damage(trigger.source, trigger.nature, trigger.num).set("card", trigger.card).set("cards", trigger.cards);
    },
    ai: { combo: "jsrglirang" }
  },
  jsrg_new_lirang: {
    audio: "jsrglirang",
    trigger: {
      global: "roundStart"
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), [1, 2], lib.filter.notMe).set("ai", (target) => {
        return get.attitude(get.player(), target);
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      const { targets, name } = event;
      const cards2 = get.cards(4);
      await game.cardsGotoOrdering(cards2);
      await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010\u793C\u8BA9\u3011`, true);
      for (const target of targets) {
        const gains2 = cards2.filterInD();
        if (!gains2.length) {
          continue;
        }
        const result = await target.chooseButton(["\u793C\u8BA9\uFF1A\u83B7\u5F97\u4EFB\u610F\u5F20\u724C", gains2], [1, Infinity]).set("ai", (button) => {
          if (!ui.selected.buttons.length) {
            return get.value(button.link);
          }
          const { player: player2, gains: gains3 } = get.event();
          if (gains3.length <= ui.selected.buttons.length + 1) {
            return 0;
          }
          return get.value(button.link);
        }).set("complexSelect", true).set("gains", gains2).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
          await target.gain(result.links, "gain2");
        }
      }
      const gains = cards2.filterInD();
      if (gains == null ? void 0 : gains.length) {
        await player.gain(gains, "gain2");
      }
      game.countPlayer2((current) => current.removeTip(name), true);
      const [minChar, maxChar] = get.info("jsrg_new_zhengyi").getLirangList();
      if (minChar == null ? void 0 : minChar.isIn()) {
        minChar.addTip(name, `${get.translation(name)} \u552F\u4E00\u6700\u5C11`);
        minChar.when({ global: "roundEnd" }).step(async (event2, trigger2, player2) => {
          player2.removeTip(name);
        });
      }
      if (maxChar == null ? void 0 : maxChar.isIn()) {
        maxChar.addTip(name, `${get.translation(name)} \u552F\u4E00\u6700\u591A`);
        maxChar.when({ global: "roundEnd" }).step(async (event2, trigger2, player2) => {
          player2.removeTip(name);
        });
      }
    }
  },
  jsrg_new_zhengyi: {
    audio: "zhengyi",
    getLirangList() {
      let min = 114514, max = 0, minChar, maxChar;
      game.countPlayer2((current) => {
        let num = 0;
        game.getRoundHistory("everything", (evt) => {
          var _a;
          if (evt.name != "gain" || evt.player != current || evt.getParent().name != "jsrg_new_lirang" || !((_a = evt == null ? void 0 : evt.cards) == null ? void 0 : _a.length)) {
            return false;
          }
          num += evt.cards.length;
        });
        if (num === 0) {
          return false;
        }
        if (num == max) {
          maxChar = null;
        }
        if (num > max) {
          maxChar = current;
          max = num;
        }
        if (num == min) {
          minChar = null;
        }
        if (num < min) {
          minChar = current;
          min = num;
        }
      }, true);
      return [minChar, maxChar];
    },
    global: "jsrg_new_zhengyi_global",
    subSkill: {
      global: {
        trigger: {
          global: "damageBegin3"
        },
        filter(event, player) {
          const [minChar, maxChar] = get.info("jsrg_new_zhengyi").getLirangList();
          if (event.player != minChar || player != maxChar) {
            return false;
          }
          return game.getGlobalHistory(
            "everything",
            (evt) => {
              return evt.name == "damage" && evt.player == event.player;
            },
            event
          ).indexOf(event) == 0;
        },
        check(event, player) {
          return get.damageEffect(player, event.source, player, event.nature) > get.damageEffect(event.player, event.source, player, event.nature);
        },
        prompt2(event) {
          return `\u4EE3\u66FF\u5176\u627F\u53D7\u5373\u5C06\u53D7\u5230\u7684${event.num}\u70B9\u4F24\u5BB3`;
        },
        logTarget: "player",
        async content(event, trigger, player) {
          trigger.cancel();
          const next = player.damage(trigger.source, trigger.nature, trigger.num);
          next.set("card", trigger.card);
          next.set("cards", trigger.cards);
          await next;
        }
      }
    },
    ai: { combo: "jsrglirang" }
  },
  //朱儁
  jsrgfendi: {
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.targets.length == 1 && event.card.name == "sha" && event.targets[0].countCards("h") > 0;
    },
    usable: 1,
    logTarget: "target",
    async cost(event, trigger, player) {
      const { target } = trigger;
      event.result = await player.choosePlayerCard(target, "h", [1, Infinity], `\u5206\u654C\uFF1A\u5C55\u793A${get.translation(target)}\u7684\u4EFB\u610F\u5F20\u624B\u724C`, "allowChooseAll").set("ai", (button) => {
        if (_status.event.all) {
          return 1;
        }
        if (ui.selected.buttons.length) {
          return 0;
        }
        return Math.random();
      }).set("all", !target.mayHaveShan(player, "use") && Math.random() < 0.75).set("forceAuto", true).forResult();
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event, { target } = trigger;
      await target.showCards(cards2, get.translation(player) + "\u5BF9" + get.translation(target) + "\u53D1\u52A8\u4E86\u3010\u5206\u654C\u3011");
      target.addTempSkill("jsrgfendi_tag");
      target.addGaintag(cards2, "jsrgfendi_tag");
      target.markAuto("jsrgfendi_tag", [trigger.getParent()]);
      player.addTempSkill("jsrgfendi_gain");
      if (!trigger.card.storage) {
        trigger.card.storage = {};
      }
      trigger.card.storage.jsrgfendi = cards2.slice();
      player.storage.jsrgfendi_gain = target;
    },
    subSkill: {
      tag: {
        charlotte: true,
        onremove(player, skill) {
          player.removeGaintag(skill);
          delete player.storage[skill];
        },
        trigger: { global: "useCardAfter" },
        filter(event, player) {
          return player.getStorage("jsrgfendi_tag").includes(event);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.unmarkAuto(event.name, [trigger]);
          if (!player.getStorage(event.name).length) {
            player.removeSkill(event.name);
          }
        },
        mod: {
          cardEnabled(card, player) {
            var _a;
            if ((_a = card.cards) == null ? void 0 : _a.some((i) => !i.hasGaintag("jsrgfendi_tag"))) {
              return false;
            } else if (get.itemtype(card) == "card") {
              if (!card.hasGaintag("jsrgfendi_tag")) {
                return false;
              }
            }
          },
          cardRespondable(card, player) {
            return lib.skill.jsrgfendi_tag.mod.cardEnabled.apply(this, arguments);
          },
          cardSavable(card, player) {
            return lib.skill.jsrgfendi_tag.mod.cardEnabled.apply(this, arguments);
          }
        }
      },
      gain: {
        charlotte: true,
        onremove: true,
        trigger: { global: "damageSource" },
        filter(event, player) {
          var _a;
          if (!((_a = event.card) == null ? void 0 : _a.storage)) {
            return false;
          }
          const cards2 = event.card.storage.jsrgfendi;
          const target = player.storage.jsrgfendi_gain;
          if (!cards2 || !(target == null ? void 0 : target.isIn())) {
            return false;
          }
          const cardsx = target.getCards("h");
          cardsx.addArray(Array.from(ui.discardPile));
          return cards2.some((i) => cardsx.includes(i));
        },
        forced: true,
        popup: false,
        logTarget: (event, player) => player.storage.jsrgfendi_gain,
        async content(event, trigger, player) {
          const target = player.storage.jsrgfendi_gain;
          const cardsx = target.getCards("h");
          cardsx.addArray(Array.from(ui.discardPile));
          const cards2 = trigger.card.storage.jsrgfendi.filter((i) => cardsx.includes(i));
          await player.gain({
            cards: cards2,
            animate: "give"
          });
        }
      }
    }
  },
  jsrgjuxiang: {
    trigger: {
      player: "gainAfter",
      global: "loseAsyncAfter"
    },
    filter(event, player) {
      let evt = event.getParent("phaseDraw");
      if (evt && evt.name == "phaseDraw") {
        return false;
      }
      let hs = player.getCards("h");
      let cards2 = event.getg(player).filter((i) => hs.includes(i));
      if (!cards2.length) {
        return false;
      }
      for (let card of cards2) {
        if (!lib.filter.cardDiscardable(card, player, "jsrgjuxiang")) {
          return false;
        }
      }
      return true;
    },
    check(event, player) {
      let target = _status.currentPhase;
      if (!target || get.attitude(player, target) <= 0) {
        return false;
      }
      let evt = event.getParent("phaseDiscard"), evt2 = event.getParent("phaseJieshu");
      if (evt && evt.name == "phaseDiscard" || evt2 && evt.name == "phaseJieshu") {
        return false;
      }
      if (target.getCardUsable({ name: "sha" }) >= target.countCards("hs", "sha")) {
        return false;
      }
      if (!target.hasValueTarget({ name: "sha" })) {
        return false;
      }
      let hs = player.getCards("h");
      let cards2 = event.getg(player).filter((i) => hs.includes(i));
      let val = 0;
      for (let i of cards2) {
        val += get.value(i);
      }
      if (val < 10) {
        return true;
      }
      return false;
    },
    prompt2(event, player) {
      let hs = player.getCards("h");
      let cards2 = event.getg(player).filter((i) => hs.includes(i));
      let target = _status.currentPhase;
      let str = "\u5F03\u7F6E" + get.translation(cards2);
      if (target && target.isIn()) {
        let list = [];
        for (let card of cards2) {
          list.add(get.suit(card, player));
        }
        let num = list.length;
        str += "\uFF0C\u7136\u540E\u4EE4" + get.translation(target) + "\u4E8E\u6B64\u56DE\u5408\u989D\u5B9A\u7684\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+" + num;
      }
      return str;
    },
    async content(event, trigger, player) {
      let hs = player.getCards("h");
      let cards2 = trigger.getg(player).filter((i) => hs.includes(i));
      let list = [];
      for (let card of cards2) {
        list.add(get.suit(card, player));
      }
      const num = list.length;
      await player.discard(cards2);
      let target = _status.currentPhase;
      if (target && target.isIn()) {
        target.addTempSkill("jsrgjuxiang_sha");
        target.addMark("jsrgjuxiang_sha", num, false);
        let evt = trigger.getParent("phaseUse");
        if (evt && evt.name == "phaseUse" && !evt.skill) {
          evt.player.addTempSkill("jsrgjuxiang_buff", "phaseUseAfter");
          evt.player.addMark("jsrgjuxiang_buff", num, false);
        }
      }
    },
    subSkill: {
      sha: {
        trigger: { global: "phaseUseBegin" },
        filter(event, player) {
          return !event.skill;
        },
        silent: true,
        charlotte: true,
        forced: true,
        onremove: true,
        async content(event, trigger, player) {
          trigger.player.addTempSkill("jsrgjuxiang_buff", "phaseUseAfter");
          trigger.player.addMark("jsrgjuxiang_buff", player.countMark("jsrgjuxiang_sha"), false);
        }
      },
      buff: {
        charlotte: true,
        intro: { content: "\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+#" },
        onremove: true,
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + player.countMark("jsrgjuxiang_buff");
            }
          }
        }
      }
    }
  },
  //刘备
  jsrgjishan: {
    audio: 4,
    trigger: {
      source: "damageSource",
      global: "damageBegin4"
    },
    filter(event, player, name) {
      if (player.getStorage("jsrgjishan_used").includes(name)) {
        return false;
      }
      if (name == "damageBegin4") {
        return player.hp > 0;
      }
      return game.hasPlayer((current) => current.isMinHp() && player.getStorage("jsrgjishan").includes(current) && current.isDamaged());
    },
    async cost(event, trigger, player) {
      const { triggername, skill } = event, { player: target } = trigger;
      if (triggername == "damageBegin4") {
        const result = await player.chooseBool(get.prompt(skill, target), "\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u7136\u540E\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C").set("choice", get.info(skill).check(trigger, player)).forResult();
        event.result = {
          bool: result == null ? void 0 : result.bool,
          targets: [target]
        };
      } else {
        event.result = await player.chooseTarget(get.prompt(skill), "\u4EE4\u4E00\u540D\u4F53\u529B\u503C\u6700\u5C0F\u4E14\u4F60\u5BF9\u5176\u53D1\u52A8\u8FC7\u3016\u79EF\u5584\u2460\u3017\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B", (card, player2, target2) => {
          return target2.isMinHp() && player2.getStorage("jsrgjishan").includes(target2) && target2.isDamaged();
        }).set("ai", (target2) => {
          const player2 = get.player();
          return get.recoverEffect(target2, player2, player2);
        }).forResult();
      }
    },
    async content(event, trigger, player) {
      const {
        triggername,
        name,
        targets: [target]
      } = event;
      player.addTempSkill(name + "_used");
      player.markAuto(name + "_used", [triggername]);
      if (triggername == "damageBegin4") {
        player.markAuto(name, [target]);
        trigger.cancel();
        await player.loseHp();
        await game.asyncDraw([player, target].sortBySeat(_status.currentPhase));
      } else {
        await target.recover();
      }
    },
    onremove: true,
    check(event, player) {
      return get.damageEffect(event.player, event.source, _status.event.player, event.nature) * event.num < get.effect(player, { name: "losehp" }, player, _status.event.player) + get.effect(player, { name: "draw" }, player, _status.event.player) + get.effect(event.player, { name: "draw" }, player, _status.event.player) / 2;
    },
    logAudio(event, player, name) {
      if (name == "damageBegin4") {
        return ["jsrgjishan1.mp3", "jsrgjishan2.mp3"];
      }
      return ["jsrgjishan3.mp3", "jsrgjishan4.mp3"];
    },
    intro: { content: "\u5DF2\u5E2E\u52A9$\u62B5\u6321\u8FC7\u4F24\u5BB3" },
    ai: { expose: 0.2 },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  jsrgzhenqiao: {
    audio: 2,
    trigger: { player: "useCardToTargeted" },
    forced: true,
    filter(event, player) {
      return event.isFirstTarget && event.card.name == "sha" && player.hasEmptySlot(1);
    },
    async content(event, trigger, player) {
      trigger.getParent().effectCount++;
    },
    mod: {
      attackRange(player, num) {
        return num + 1;
      },
      aiOrder: (player, card, num) => {
        if (num > 0 && get.itemtype(card) === "card" && get.subtype(card) === "equip1" && !player.getEquip(1)) {
          if (card.name !== "zhuge" || player.getCardUsable("sha") || !player.needsToDiscard() || player.countCards("hs", (i) => {
            return get.name(i) === "sha" && lib.filter.cardEnabled(i, player);
          }) < 2) {
            return 0;
          }
        }
      },
      aiValue: (player, card, num) => {
        if (num > 0 && get.itemtype(card) === "card" && card.name !== "zhuge" && get.subtype(card) === "equip1" && !player.getEquip(1)) {
          return 0.01 * num;
        }
      },
      aiUseful() {
        return lib.skill.jsrgzhenqiao.mod.aiValue.apply(this, arguments);
      }
    }
  },
  //王允
  jsrgshelun: {
    audio: 4,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.countCards("h") && game.hasPlayer((current) => current != player);
    },
    filterTarget(card, player, target) {
      return player != target;
    },
    logAudio: (index) => typeof index === "number" ? "jsrgshelun" + index + ".mp3" : 2,
    async content(event, trigger, player) {
      const num = player.countCards("h"), target = event.targets[0], targets = game.filterPlayer((current) => {
        return current.countCards("h") <= num && current != target;
      });
      if (!(targets == null ? void 0 : targets.length)) {
        return;
      }
      await player.chooseToDebate(targets).set("callback", async (event2, trigger2, player2) => {
        let result = event2.debateResult;
        if (result.bool && result.opinion) {
          let opinion = result.opinion;
          let target2 = event2.getParent(2).target;
          if (opinion && ["red", "black"].includes(opinion)) {
            player2.logSkill("jsrgshelun", target2, null, null, [opinion == "red" ? 3 : 4]);
            if (opinion == "red") {
              player2.discardPlayerCard(target2, "he", true, 2);
            } else {
              await target2.damage(2);
            }
          }
        }
      }).set("ai", (card) => {
        let player2 = _status.event.player;
        let color = player2 == _status.event.source || get.damageEffect(_status.event.getParent(2).target, player2, player2) > 0 ? "black" : "red";
        let val = 5 - get.value(card);
        if (get.color(card) == color) {
          val += 10;
        }
        return val;
      }).set("aiCard", (target2) => {
        let color = target2 == _status.event.source || get.damageEffect(_status.event.getParent(2).target, target2, target2) > 0 ? "black" : "red";
        let hs = target2.getCards("h", { color });
        if (!hs.length) {
          hs = target2.getCards("h");
        }
        return { bool: true, cards: [hs.randomGet()] };
      }).set("target", target);
    },
    ai: {
      order: 8,
      expose: 0.2,
      result: { target: -1 }
    }
  },
  jsrgfayi: {
    audio: 2,
    trigger: { global: "chooseToDebateAfter" },
    filter(event, player) {
      if (!event.targets.includes(player)) {
        return false;
      }
      if (event.red.map((i) => i[0]).includes(player)) {
        return event.black.length;
      }
      if (event.black.map((i) => i[0]).includes(player)) {
        return event.red.length;
      }
      return false;
    },
    async cost(event, trigger, player) {
      let targets = [];
      if (trigger.red.map((i) => i[0]).includes(player)) {
        targets = trigger.black;
      }
      if (trigger.black.map((i) => i[0]).includes(player)) {
        targets = trigger.red;
      }
      event.result = await player.chooseTarget(get.prompt2(event.skill), [1, Infinity], (card, player2, target) => {
        return _status.event.targets.includes(target);
      }).set(
        "targets",
        targets.map((i) => i[0])
      ).set("ai", (target) => {
        const player2 = _status.event.player;
        return get.damageEffect(target, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const func = async (target) => await target.damage();
      await game.doAsyncInOrder(event.targets, func);
    },
    ai: {
      combo: "jsrgshelun"
    }
  },
  jsrgtushe: {
    audio: "xinfu_tushe",
    mod: {
      aiOrder(player, card, num) {
        if (get.tag(card, "multitarget")) {
          if (player.countCards("h", { type: "basic" })) {
            return num / 10;
          }
          return num * 10;
        }
        if (get.type(card) === "basic") {
          return num + 10;
        }
      },
      aiValue(player, card, num) {
        if (card.name === "zhangba") {
          return 114514;
        }
        if (["shan", "tao", "jiu"].includes(card.name)) {
          if (player.getEquip("zhangba") && player.countCards("hs") > 1) {
            return 0.01;
          }
          return num / 2;
        }
        if (get.tag(card, "multitarget")) {
          return num + game.players.length;
        }
      },
      aiUseful(player, card, num) {
        if (card.name === "zhangba") {
          return 114514;
        }
        if (get.name(card, player) === "shan") {
          if (player.countCards("hs", (i) => {
            if (card === i || card.cards && card.cards.includes(i)) {
              return false;
            }
            return get.name(i, player) === "shan";
          })) {
            return -1;
          }
          return num / Math.pow(Math.max(1, player.hp), 2);
        }
      }
    },
    trigger: {
      player: "useCardToPlayered"
    },
    filter(event, player) {
      if (get.type(event.card) == "equip") {
        return false;
      }
      if (event.getParent().triggeredTargets3.length > 1) {
        return false;
      }
      return event.targets.length > 0;
    },
    check(event, player) {
      return !player.countCards("h", { type: "basic" });
    },
    locked: false,
    frequent: true,
    async content(event, trigger, player) {
      await player.showHandcards();
      if (player.countCards("h", { type: "basic" })) {
        return;
      }
      const result = await player.chooseBool({
        prompt: `\u56FE\u5C04\uFF1A\u662F\u5426\u6478${get.cnNumber(trigger.targets.length)}\u5F20\u724C\uFF1F`,
        ai() {
          return 1;
        }
      }).forResult();
      if (result.bool) {
        await player.draw(trigger.targets.length);
      }
    },
    ai: {
      presha: true,
      pretao: true,
      threaten: 1.8,
      effect: {
        player_use(card, player, target) {
          if (typeof card === "object" && card.name !== "shan" && get.type(card) !== "equip" && !player.countCards("h", (i) => {
            if (card === i || card.cards && card.cards.includes(i)) {
              return false;
            }
            return get.type(i) === "basic";
          })) {
            let targets = [], evt = _status.event.getParent("useCard");
            targets.addArray(ui.selected.targets);
            if (evt && evt.card == card) {
              targets.addArray(evt.targets);
            }
            if (targets.length) {
              return [1, targets.length];
            }
            if (get.tag(card, "multitarget")) {
              return [1, game.players.length - 1];
            }
            return [1, 1];
          }
        }
      }
    }
  },
  jsrgtongjue: {
    enable: "phaseUse",
    usable: 1,
    zhuSkill: true,
    filter(event, player) {
      return player.hasZhuSkill("jsrgtongjue") && game.hasPlayer((current) => current != player && current.group == "qun");
    },
    filterCard: true,
    selectCard: [1, Infinity],
    filterTarget(card, player, target) {
      return target != player && target.group == "qun";
    },
    selectTarget: [1, Infinity],
    filterOk() {
      return ui.selected.cards.length == ui.selected.targets.length;
    },
    check(card) {
      let player = _status.event.player;
      if (player.hasCard((card2) => {
        return player.hasValueTarget(card2);
      }, "hs")) {
        return 3 - player.getUseValue(card);
      }
      return 3 - get.value(card);
    },
    multiline: true,
    multitarget: true,
    delay: false,
    discard: false,
    lose: false,
    async content(event, trigger, player) {
      const { cards: cards2, targets } = event;
      let list = [];
      for (let i = 0; i < targets.length; i++) {
        let target = targets[i];
        let card = cards2[i];
        list.push([target, card]);
      }
      await game.loseAsync({
        gain_list: list,
        player,
        cards: cards2,
        giver: player,
        animate: "giveAuto"
      }).setContent("gaincardMultiple");
      player.addTempSkill("jsrgtongjue_blocker");
      player.markAuto("jsrgtongjue_blocker", targets);
    },
    ai: {
      order: 5,
      result: {
        target: 1
      }
    },
    subSkill: {
      blocker: {
        charlotte: true,
        onremove: true,
        mod: {
          playerEnabled(card, player, target) {
            if (player.getStorage("jsrgtongjue_blocker").includes(target)) {
              return false;
            }
          }
        },
        mark: true,
        intro: { content: "$\u5DF2\u7ECF\u7ACB\u7267\u81EA\u5C45\uFF0C\u4E0D\u53EF\u63A5\u8FD1" }
      }
    }
  },
  //404曹操
  jsrgzhenglve: {
    audio: 4,
    trigger: { global: "phaseEnd" },
    isFirst(player) {
      let bool = function(target) {
        if (game.hasPlayer((current) => current.getSeatNum() > 0)) {
          return target.getSeatNum() == 1;
        }
        return target == _status.roundStart;
      };
      return game.filterPlayer((target) => {
        switch (get.mode()) {
          case "identity":
            return target.isZhu;
          case "guozhan":
            return get.is.jun(target);
          case "versus": {
            if (["three", "four", "guandu"].includes(_status.mode)) {
              return target.identity == "zhu";
            }
            return bool(target);
          }
          case "doudizhu":
          case "boss":
            return target.identity == "zhu";
          default:
            return bool(target);
        }
      }).includes(player);
    },
    filter(event, player) {
      return get.info("jsrgzhenglve").isFirst(event.player);
    },
    locked: false,
    group: "jsrgzhenglve_damage",
    prompt2(event, player) {
      const num = Math.min(
        event.player.hasHistory("sourceDamage") ? 1 : 2,
        game.countPlayer((current) => !current.hasMark("jsrgzhenglve_mark"))
      );
      let str = `\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C`;
      if (num) {
        str += `\u5E76\u4EE4${get.cnNumber(num)}\u540D\u89D2\u8272\u83B7\u5F97\u201C\u730E\u201D\u6807\u8BB0`;
      }
      return str;
    },
    drawNum: 1,
    logAudio: () => 2,
    async content(event, trigger, player) {
      await player.draw(lib.skill[event.name].drawNum);
      const damaged = trigger.player.hasHistory("sourceDamage");
      const num = damaged ? 1 : 2;
      const targets = game.filterPlayer((current) => !current.hasMark("jsrgzhenglve_mark"));
      if (!targets.length) {
        return;
      }
      const result = targets.length <= num ? { bool: true, targets } : await player.chooseTarget("\u4EE4" + (num > 1 ? "\u81F3\u591A" : "") + get.cnNumber(num) + "\u540D\u89D2\u8272\u83B7\u5F97\u201C\u730E\u201D\u6807\u8BB0", true, [1, num], (card, player2, target) => {
        return !target.hasMark("jsrgzhenglve_mark");
      }).set("ai", (target) => {
        const att = get.attitude(get.player(), target);
        return 100 - att;
      }).forResult();
      if (result.bool) {
        const { targets: targets2 } = result;
        player.line(targets2);
        targets2.forEach((target) => target.addMark("jsrgzhenglve_mark", 1));
      }
    },
    mod: {
      cardUsableTarget(card, player, target) {
        if (target.hasMark("jsrgzhenglve_mark")) {
          return true;
        }
      },
      targetInRange(card, player, target) {
        if (target.hasMark("jsrgzhenglve_mark")) {
          return true;
        }
      }
    },
    subSkill: {
      damage: {
        audio: ["jsrgzhenglve3.mp3", "jsrgzhenglve4.mp3"],
        trigger: { source: "damageSource" },
        usable: 1,
        filter(event, player) {
          return event.player.hasMark("jsrgzhenglve_mark");
        },
        prompt2(event, player) {
          let cards2 = event.cards || [];
          return "\u6478\u4E00\u5F20\u724C" + (cards2.filterInD().length ? "\u5E76\u83B7\u5F97" + get.translation(event.cards.filterInD()) : "");
        },
        async content(event, trigger, player) {
          var _a;
          await player.draw();
          if ((_a = trigger.cards) == null ? void 0 : _a.someInD()) {
            await player.gain(trigger.cards.filterInD(), "gain2");
          }
        }
      },
      mark: {
        marktext: "\u730E",
        intro: {
          name: "\u730E(\u653F\u7565)",
          name2: "\u730E",
          markcount: () => 0,
          content: "\u5DF2\u62E5\u6709\u201C\u730E\u201D\u6807\u8BB0"
        }
      }
    }
  },
  jsrghuilie: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    juexingji: true,
    forced: true,
    skillAnimation: true,
    animationColor: "thunder",
    derivation: ["jsrgpingrong", "feiying"],
    filter(event, player) {
      return game.countPlayer((current) => current.hasMark("jsrgzhenglve_mark")) > 2;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      await player.addSkills(["jsrgpingrong", "feiying"]);
    },
    ai: {
      combo: ["jsrgzhenglve", "twzhenglve"]
    }
  },
  jsrgpingrong: {
    audio: 3,
    trigger: { global: "phaseEnd" },
    filter(event, player) {
      return !player.hasSkill("jsrgpingrong_used") && game.hasPlayer((current) => current.hasMark("jsrgzhenglve_mark"));
    },
    logAudio: () => 2,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u79FB\u53BB\u4E00\u540D\u89D2\u8272\u7684\u201C\u730E\u201D\uFF0C\u7136\u540E\u4F60\u6267\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408\u3002\u82E5\u4F60\u5728\u6B64\u989D\u5916\u56DE\u5408\u5185\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002", (card, player2, target) => {
        return target.hasMark("jsrgzhenglve_mark");
      }).set("ai", (target) => {
        return get.attitude(_status.event.player, target);
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.addTempSkill("jsrgpingrong_used", "roundStart");
      target.removeMark("jsrgzhenglve_mark", target.countMark("jsrgzhenglve_mark"));
      player.insertPhase();
      player.addSkill("jsrgpingrong_check");
    },
    subSkill: {
      used: { charlotte: true },
      check: {
        charlotte: true,
        audio: "jsrgpingrong3.mp3",
        trigger: { player: "phaseAfter" },
        filter(event, player) {
          return event.skill == "jsrgpingrong" && !player.getHistory("sourceDamage").length;
        },
        forced: true,
        async content(event, trigger, player) {
          await player.loseHp();
        }
      }
    },
    ai: {
      combo: "jsrgzhenglve"
    }
  },
  //南华老仙
  jsrgshoushu: {
    locked: true,
    trigger: {
      //player:'enterGame',
      //global:'phaseBefore',
      global: "roundStart"
    },
    filter(event, player) {
      if (game.hasPlayer(function(current) {
        return current.countCards("hej", "taipingyaoshu");
      })) {
        return false;
      }
      return true;
    },
    group: "jsrgshoushu_destroy",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget({
        prompt: get.prompt("jsrgshoushu"),
        prompt2: "\u5C06\u3010\u592A\u5E73\u8981\u672F\u3011\u7F6E\u5165\u4E00\u540D\u89D2\u8272\u7684\u88C5\u5907\u533A",
        filterTarget(card, player2, target) {
          return target.canEquip(get.event().cardx, true);
        },
        ai(target) {
          return target.getUseValue(get.event().cardx) * get.attitude(get.player(), target);
        }
      }).set("cardx", get.autoViewAs({ name: "taipingyaoshu" })).forResult();
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      if (!lib.inpile.includes("taipingyaoshu")) {
        lib.inpile.push("taipingyaoshu");
      }
      const card = game.createCard2("taipingyaoshu", "heart", 3);
      if (card) {
        await event.targets[0].equip(card);
      }
    },
    subSkill: {
      destroy: {
        audio: "jsrgshoushu",
        trigger: {
          global: ["loseEnd", "equipEnd", "addJudgeEnd", "gainEnd", "loseAsyncEnd", "addToExpansionEnd"]
        },
        forced: true,
        filter(event, player) {
          return game.hasPlayer((current) => {
            let evt = event.getl(current);
            if (evt && evt.es) {
              return evt.es.some((i) => i.name == "taipingyaoshu");
            }
            return false;
          });
        },
        async content(event, trigger, player) {
          const cards2 = game.filterPlayer().map((current) => trigger.getl(current)).filter((evt) => Array.isArray(evt == null ? void 0 : evt.es)).flatMap((evt) => evt.es.filter((card) => card.name === "taipingyaoshu"));
          await game.cardsGotoSpecial(cards2);
          game.log(cards2, "\u88AB\u9500\u6BC1\u4E86");
        }
      }
    }
  },
  jsrgxundao: {
    trigger: { player: "judge" },
    filter(event, player) {
      return game.hasPlayer((current) => current.countCards("he"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), `${get.translation(player)}\uFF08\u4F60\uFF09\u7684${trigger.judgestr || ""}\u5224\u5B9A\u4E3A${get.translation(player.judging[0])}\uFF0C\u662F\u5426\u4EE4\u81F3\u591A\u4E24\u540D\u89D2\u8272\u4F9D\u6B21\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u9009\u62E9\u5176\u4E2D\u4E00\u5F20\u4F5C\u4E3A\u65B0\u5224\u5B9A\u724C\uFF1F`, [1, 2], (card, player2, target) => {
        return target.countCards("he");
      }).set("ai", (target) => {
        const { player: player2, todiscard } = get.event();
        if (!todiscard) {
          return 0;
        }
        if (todiscard != "all") {
          if (target == todiscard) {
            return 100;
          }
        }
        return get.effect(target, { name: "guohe_copy2" }, player2, player2) / 2;
      }).set(
        "todiscard",
        (() => {
          if (trigger.judgestr == "\u95EA\u7535" && get.damageEffect(player, null, player, "thunder") >= 0) {
            return "all";
          }
          let friends = game.filterPlayer((i) => get.attitude(i, player) > 0);
          for (let friend of friends) {
            let cardsx = friend.getCards("he", (card) => trigger.judge(card) > 0);
            cardsx.sort((a, b) => {
              return get.value(a) - get.value(b);
            });
            if (cardsx.length) {
              let card = cardsx[0];
              if (trigger.judge(player.judging[0]) >= 0) {
                if (get.value(card) > 4) {
                  return false;
                }
              }
              return get.owner(card);
            }
          }
          return "all";
        })()
      ).forResult();
    },
    async content(event, trigger, player) {
      var _a, _b;
      let cards2 = [];
      for (const target of event.targets.sortBySeat(_status.currentPhase)) {
        if (!target.countDiscardableCards(target, "he")) {
          continue;
        }
        const result2 = await target.chooseToDiscard(`\u5BFB\u9053\uFF1A\u8BF7\u5F03\u7F6E\u4E00\u5F20\u724C${target == player ? "" : "\uFF0C\u53EF\u80FD\u88AB\u4F5C\u4E3A\u65B0\u5224\u5B9A\u724C"}`, "he", true).set("ai", (card2) => {
          const trigger2 = get.event().getTrigger();
          const { player: player2, judging } = get.event();
          const result3 = trigger2.judge(card2) - trigger2.judge(judging);
          const attitude = get.attitude(player2, trigger2.player);
          if (attitude == 0 || result3 == 0) {
            return 0.1;
          }
          if (attitude > 0) {
            return result3 + 0.01;
          } else {
            return 0.01 - result3;
          }
        }).set("judging", player.judging[0]).forResult();
        if ((_a = result2 == null ? void 0 : result2.cards) == null ? void 0 : _a.length) {
          cards2.addArray(result2.cards);
        }
      }
      cards2 = cards2.filterInD("d");
      if (!cards2.length) {
        return;
      }
      const result = cards2.length == 1 ? { links: cards2 } : await player.chooseButton(["\u5BFB\u9053\uFF1A\u9009\u62E9\u4E00\u5F20\u4F5C\u4E3A\u65B0\u5224\u5B9A\u724C", cards2], true).set("ai", (button) => {
        return get.event().getTrigger().judge(button.link);
      }).forResult();
      if (!((_b = result == null ? void 0 : result.links) == null ? void 0 : _b.length)) {
        return;
      }
      const [card] = result.links;
      await game.cardsGotoOrdering(card).set("relatedEvent", trigger);
      if (player.judging[0].clone) {
        game.broadcastAll(
          function(card2, card22, player2) {
            if (card2.clone) {
              card2.clone.classList.remove("thrownhighlight");
            }
            let node = player2.$throwordered(card22.copy(), true);
            node.classList.add("thrownhighlight");
            ui.arena.classList.add("thrownhighlight");
          },
          player.judging[0],
          card,
          player
        );
        game.addVideo("deletenode", player, get.cardsInfo([player.judging[0].clone]));
      }
      await game.cardsDiscard(player.judging[0]);
      player.judging[0] = card;
      trigger.orderingCards.add(card);
      game.log(player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", card);
      await game.delay(2);
    },
    ai: {
      rejudge: true,
      tag: { rejudge: 1 }
    }
  },
  jsrglinghua: {
    trigger: {
      player: ["phaseZhunbeiBegin", "phaseJieshuBegin"]
    },
    prompt2(event, player) {
      let zhunbei = event.name == "phaseZhunbei";
      return "\u8FDB\u884C\u76EE\u6807\u4E3A\u4F60" + (zhunbei ? "" : "\u4E14\u6548\u679C\u53CD\u8F6C") + "\u7684\u3010\u95EA\u7535\u3011\u5224\u5B9A\u3002\u82E5\u4F60\u672A\u56E0\u6B64\u53D7\u5230\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5" + (zhunbei ? "\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B" : "\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3");
    },
    check(event, player) {
      let e2 = player.getEquip(2);
      if (e2 && e2.name == "taipingyaoshu") {
        return true;
      }
      if (event.name == "phaseZhunbei" && game.hasPlayer((current) => {
        return get.recoverEffect(current, player, player) >= 0;
      })) {
        return true;
      }
      if (event.name == "phaseJieshu" && game.hasPlayer((current) => {
        return get.damageEffect(current, player, player, "thunder") >= 0;
      }) && player.hasSkillTag("rejudge") && player.hasCard((card) => {
        return lib.card.shandian.judge(card) < 0;
      }, "he")) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      var _a;
      const next = player.executeDelayCardEffect("shandian");
      if (trigger.name == "phaseJieshu") {
        next.judge = (card) => -lib.card.shandian.judge(card) - 4;
        next.judge2 = (result) => !lib.card.shandian.judge2(result);
      }
      await next;
      if (!player.hasHistory("damage", (evt) => evt.getParent(2) == next)) {
        let result;
        if (trigger.name == "phaseJieshu") {
          result = await player.chooseTarget("\u7075\u5316\uFF1A\u662F\u5426\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3\uFF1F").set("ai", (target) => {
            const player2 = get.player();
            return get.damageEffect(target, player2, player2, "thunder");
          }).forResult();
        } else if (game.hasPlayer((current) => current.isDamaged())) {
          result = await player.chooseTarget("\u7075\u5316\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF1F", (card, player2, target) => {
            return target.isDamaged();
          }).set("ai", (target) => {
            const player2 = get.player();
            return get.recoverEffect(target, player2, player2);
          }).forResult();
        }
        if ((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length) {
          const [target] = result.targets;
          player.line(target);
          if (trigger.name == "phaseZhunbei") {
            await target.recover();
          } else {
            await target.damage("thunder");
          }
        }
      }
    },
    ai: { threaten: 2.8 }
  },
  //江山如故·兴
  //贾南风
  jsrgshanzheng: {
    audio: 4,
    logAudio: (index) => typeof index === "number" ? "jsrgshanzheng" + index + ".mp3" : 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return game.hasPlayer((current) => current != player);
    },
    filterTarget: lib.filter.notMe,
    selectTarget: [1, Infinity],
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      await player.chooseToDebate(
        game.filterPlayer((current) => {
          return current == player || event.targets.includes(current);
        })
      ).set("callback", lib.skill.jsrgshanzheng.callback);
    },
    async callback(event, trigger, player) {
      var _a;
      const result = event.debateResult;
      if (result.bool && result.opinion) {
        if (result.opinion == "red") {
          const targets = game.filterPlayer((current) => !result.targets.includes(current));
          if (!targets.length) {
            return;
          }
          const resultx = await player.chooseTarget("\u64C5\u653F\uFF1A\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u672A\u53C2\u4E0E\u8BAE\u4E8B\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", (card, player2, target) => {
            return get.event().targets.includes(target);
          }).set("targets", targets).set("ai", (target) => {
            const player2 = get.player();
            return get.damageEffect(target, player2, player2);
          }).forResult();
          if (resultx == null ? void 0 : resultx.bool) {
            player.logSkill("jsrgshanzheng", resultx.targets, null, null, [3]);
            player.line(resultx.targets.sortBySeat(), "green");
            for (const target of resultx.targets.sortBySeat()) {
              await target.damage();
            }
          }
        } else if (result.opinion == "black") {
          const cards2 = [], targets = [];
          for (const color of result.opinions) {
            if ((_a = result[color]) == null ? void 0 : _a.length) {
              cards2.addArray(result[color].map((i) => i[1]).filter((card) => get.itemtype(card) == "card"));
              targets.addArray(result[color].map((i) => i[0]));
            }
          }
          targets.remove(player);
          player.logSkill("jsrgshanzheng", targets, null, null, [4]);
          if (cards2.length) {
            await player.gain(cards2, "give");
          }
        }
      }
    },
    ai: {
      order: 8,
      result: {
        target(player, target) {
          return 0.5 - Math.random();
        }
      }
    }
  },
  jsrgxiongbao: {
    audio: 2,
    trigger: { global: "chooseToDebateBegin" },
    filter(event, player) {
      var _a;
      if (!event.list.includes(player)) {
        return false;
      }
      if ((_a = event.fixedResult) == null ? void 0 : _a.some((key) => key[0] == player)) {
        return false;
      }
      return player.countCards("h") > 1;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt2(event.skill), 2).set("ai", (card) => {
        let val = 6 - get.value(card);
        if (!ui.selected.cards.length) {
          if (player.hasCard((cardx) => card != cardx && get.color(cardx) == get.color(card)), "h") {
            val += 3;
          }
          return val;
        }
        if (get.color(card) == get.color(ui.selected.cards[0])) {
          val += 3;
        }
        return val;
      }).forResult();
    },
    async content(event, trigger, player) {
      if (!Array.isArray(trigger.fixedResult)) {
        trigger.fixedResult = [];
      }
      trigger.fixedResult.push([player, event.cards[0]]);
      trigger.fixedResult.push([player, event.cards[1]]);
      for (const current of trigger.list) {
        if (current == player || !current.countCards("h")) {
          continue;
        }
        player.line(current, "thunder");
        trigger.fixedResult.push([current, current.getCards("h").randomGet()]);
      }
    }
  },
  jsrgliedu: {
    audio: 2,
    forced: true,
    trigger: {
      player: "useCard"
    },
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current != player && (current.hasSex("female") || current.countCards("h") > player.countCards("h"));
      });
    },
    async content(event, trigger, player) {
      trigger.directHit.addArray(
        game.filterPlayer(function(current) {
          return current != player && (current.hasSex("female") || current.countCards("h") > player.countCards("h"));
        })
      );
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        return arg.target.hasSex("female") || arg.target.countCards("h") > player.countCards("h");
      }
    }
  },
  //文鸯
  jsrgfuzhen: {
    audio: 4,
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return game.hasPlayer((current) => player.canUse({ name: "sha", nature: "thunder", isCard: true }, current, false));
    },
    async cost(event, trigger, player) {
      const result = await player.chooseTarget(get.prompt(event.skill), "\u89C6\u4E3A\u5BF9\u81F3\u591A\u4E09\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u96F7\u3010\u6740\u3011\uFF08\u9009\u62E9\u7684\u7B2C\u4E00\u540D\u76EE\u6807\u4E3A\u79D8\u5BC6\u76EE\u6807\uFF09").set("filterTarget", function(card, player2, target) {
        return player2.canUse({ name: "sha", nature: "thunder", isCard: true }, target, false);
      }).set("selectTarget", [1, 3]).set("complexTarget", true).set("ai", (target) => {
        const player2 = get.player();
        if (player2.hp <= 1) {
          return 0;
        }
        let eff = get.effect(target, { name: "sha", nature: "thunder", isCard: true }, player2, player2);
        if (!ui.selected.targets.length && !target.mayHaveShan(player2, "use")) {
          eff *= 2;
        }
        return eff;
      }).set("targetprompt", ["\u79D8\u5BC6\u76EE\u6807", "\u51FA\u6740\u76EE\u6807"]).forResult();
      if (result.bool) {
        event.result = {
          bool: true,
          cost_data: result.targets[0],
          targets: result.targets.sortBySeat()
        };
      } else {
        event.result = { bool: false };
      }
    },
    logAudio: (index) => typeof index == "number" ? "jsrgfuzhen" + index + ".mp3" : 2,
    async content(event, trigger, player) {
      const targets = event.targets, silentTarget = event.cost_data;
      await player.loseHp();
      const card = get.autoViewAs({ name: "sha", nature: "thunder", isCard: true });
      player.when("useCardAfter").filter((evt) => evt.getParent() == event).step(async (event2, trigger2, player2) => {
        player2.logSkill("jsrgfuzhen", null, null, null, [get.rand(3, 4)]);
        const sum = player2.getHistory("sourceDamage", (evt) => evt.card && evt.card == trigger2.card).reduce((num, evt) => {
          return num + evt.num;
        }, 0);
        if (sum) {
          await player2.draw(sum);
        }
        player2.line(silentTarget, "green");
        game.log(player2, "\u9009\u62E9\u7684\u79D8\u5BC6\u76EE\u6807\u662F", silentTarget);
        await game.delay();
        if (silentTarget && !silentTarget.getHistory("damage", (evt) => evt.card == trigger2.card).length) {
          const cardx = get.autoViewAs({ name: "sha", nature: "thunder", isCard: true });
          const targetx = targets.filter((target) => target.isIn() && player2.canUse(cardx, target, false));
          if (targetx.length) {
            await player2.useCard(cardx, targets);
          }
        }
      });
      await player.useCard(card, targets).set("forceDie", true);
    }
  },
  //诞神
  jsrgbeizhi: {
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    filter(event, player) {
      return player.countCards("h") > 0 && game.hasPlayer((current) => lib.skill.jsrgbeizhi.filterTarget(null, player, current));
    },
    async content(event, trigger, player) {
      const result = await player.chooseToCompare(event.target).forResult();
      if (result.winner) {
        const winner = result.winner, target = winner == player ? event.target : player, card = { name: "juedou", isCard: true };
        if (!winner.canUse(card, target)) {
          return;
        }
        let targets = game.filterPlayer((current) => winner.canUse(card, current));
        if (targets.length > 3) {
          const result2 = await winner.chooseTarget("\u6096\u5FD7\uFF1A\u9009\u62E9\u4F7F\u7528\u3010\u51B3\u6597\u3011\u7684\u76EE\u6807", true, 3).set("filterTarget", (card2, player2, target2) => {
            if (!ui.selected.targets.length) {
              return target2 == get.event().targetx;
            }
            return get.event().useTargets.includes(target2);
          }).set("complexTarget", true).set("targetx", target).set("useTargets", targets).set("ai", (target2) => {
            const player2 = get.player();
            return get.effect(target2, { name: "juedou", isCard: true }, player2, player2);
          }).forResult();
          targets = result2.targets;
        }
        winner.addTempSkill("jsrgbeizhi_effect");
        await winner.useCard(card, targets);
        winner.removeSkill("jsrgbeizhi_effect");
      }
    },
    subSkill: {
      effect: {
        trigger: {
          global: "damageSource"
        },
        forced: true,
        direct: true,
        charlotte: true,
        filter(event, player) {
          var _a;
          if (!event.source || !event.source.isIn()) {
            return false;
          }
          if (!event.player.isIn() || !event.player.countGainableCards(event.source, "he")) {
            return false;
          }
          return ((_a = event.card) == null ? void 0 : _a.name) == "juedou" && event.getParent("jsrgbeizhi", true);
        },
        async content(event, trigger, player) {
          await trigger.source.gainPlayerCard(trigger.player, "he", true);
        }
      }
    },
    ai: {
      order: 7,
      result: {
        target(player, target) {
          let hs = player.getCards("h").sort(function(a, b) {
            return get.number(b) - get.number(a);
          });
          let ts = target.getCards("h").sort(function(a, b) {
            return get.number(b) - get.number(a);
          });
          if (!hs.length || !ts.length) {
            return 0;
          }
          if (get.number(hs[0]) > get.number(ts[0]) || get.number(hs[0]) - ts.length >= 9 + Math.min(2, player.hp / 2)) {
            return get.sgnAttitude(player, target) * get.damageEffect(target, player, player);
          }
          return 0;
        }
      }
    }
  },
  jsrgshenji: {
    trigger: { global: "useCardToTargeted" },
    filter(event, player) {
      if (!event.targets || event.targets.length <= 1) {
        return false;
      }
      if (event.targets.length != event.getParent().triggeredTargets4.length) {
        return false;
      }
      return event.targets.includes(player);
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      const evt = trigger.getParent();
      evt.targets = [...evt.targets.remove(player), player];
      evt.triggeredTargets4 = [...evt.triggeredTargets4.remove(player), player];
    }
  },
  //王濬
  jsrgchengliu: {
    audio: 2,
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    filter(event, player) {
      return game.hasPlayer((current) => current.countCards("e") < player.countCards("e"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), (card, player2, target) => {
        return target.countCards("e") < player2.countCards("e");
      }).set("ai", (target) => {
        return get.damageEffect(target, get.player(), get.player());
      }).forResult();
    },
    async content(event, trigger, player) {
      let target = event.targets[0], targets = [];
      while (target.isIn()) {
        const num = player.getHistory("useSkill", (evt) => evt.skill == event.name).length;
        await target.damage(num);
        targets.add(target);
        if (!player.countDiscardableCards(player, "e")) {
          return;
        }
        const result = await player.chooseToDiscard(`\u662F\u5426\u5F03\u7F6E\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\uFF1F`, "e").set("ai", (card) => {
          if (get.event().goon) {
            return 10 - get.value(card);
          }
          return 0;
        }).set(
          "goon",
          (function() {
            return game.hasPlayer((current) => {
              if (targets.includes(current)) {
                return false;
              }
              return current.countCards("e") + 1 < player.countCards("e") && get.damageEffect(current, player, player) > 0;
            });
          })()
        ).forResult();
        if (result.bool) {
          if (!game.hasPlayer((current) => current.countCards("e") < player.countCards("e"))) {
            break;
          }
          const result2 = await player.chooseTarget(`###\u662F\u5426\u7EE7\u7EED\u53D1\u52A8\u3016\u4E58\u6D41\u3017\uFF1F###\u5BF9\u88C5\u5907\u533A\u724C\u6570\u5C0F\u4E8E\u4F60\u7684\u4E00\u540D\u89D2\u8272\u9020\u6210${num + 1}\u70B9\u4F24\u5BB3`, (card, player2, target2) => {
            if (get.event().targets.includes(target2)) {
              return false;
            }
            return target2.countCards("e") < player2.countCards("e");
          }).set("targets", targets).set("ai", (target2) => {
            return get.damageEffect(target2, get.player(), get.player());
          }).forResult();
          if (result2.bool) {
            await player.logSkill(event.name, result2.targets);
            target = result2.targets[0];
          } else {
            break;
          }
        } else {
          break;
        }
      }
    }
  },
  jsrgjianlou: {
    audio: 2,
    trigger: {
      global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter", "equipAfter"]
    },
    filter(event, player) {
      if (!player.countCards("he")) {
        return false;
      }
      if (!event.getd || !event.getl) {
        return false;
      }
      let cards2 = event.getd();
      return cards2.some((card) => {
        if (get.position(card) != "d") {
          return false;
        }
        if (get.type(card) != "equip") {
          return false;
        }
        if (!player.canEquip(card, true)) {
          return false;
        }
        return game.hasPlayer((current) => {
          var _a, _b;
          let evt = event.getl(current);
          if (!(((_a = evt == null ? void 0 : evt.es) == null ? void 0 : _a.includes(card)) || ((_b = evt == null ? void 0 : evt.js) == null ? void 0 : _b.includes(card)))) {
            return false;
          }
          if (card.willBeDestroyed("discardPile", current, event)) {
            return false;
          }
          return true;
        });
      });
    },
    usable: 1,
    async cost(event, trigger, player) {
      const cards2 = trigger.getd().filter((card) => {
        if (get.type(card) != "equip") {
          return false;
        }
        if (!player.canEquip(card, true)) {
          return false;
        }
        return game.hasPlayer((current) => {
          var _a, _b;
          let evt = trigger.getl(current);
          if ((_a = evt == null ? void 0 : evt.es) == null ? void 0 : _a.includes(card)) {
            return true;
          }
          if ((_b = evt == null ? void 0 : evt.js) == null ? void 0 : _b.includes(card)) {
            return true;
          }
          return false;
        });
      });
      const result = await player.chooseButton([get.prompt2(event.skill), cards2]).set("ai", (button) => {
        const player2 = get.player();
        return get.equipValue(button.link, player2);
      }).forResult();
      event.result = {
        bool: result.bool,
        cards: result == null ? void 0 : result.links
      };
    },
    async content(event, trigger, player) {
      const card = event.cards[0];
      await player.chooseToDiscard(`\u8230\u697C\uFF1A\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u83B7\u5F97${get.translation(card)}`, "he", true).set("ai", (card2) => {
        const cardx = get.event().cardx;
        if (get.position(card2) == "e" && get.subtype(card2) == get.subtype(cardx)) {
          return 15 - get.value(card2);
        }
        return get.equipValue(card2) - get.value(card2);
      }).set("cardx", card).forResult();
      await player.gain(card, "gain2");
      if (!player.countCards("e", (cardx) => get.subtype(cardx) == get.subtype(card)) && player.canEquip(card)) {
        await game.delayx();
        player.$give(card, player, false);
        await player.equip(card);
      }
    }
  },
  //李密
  jsrgciyin: {
    audio: 3,
    enable: ["chooseToUse", "chooseToRespond"],
    filter(event, player) {
      if (!player.countCards("hes") || player.hasSkill("jsrgciyin_used")) {
        return false;
      }
      if (!event.ciyin_suits || player.countCards("hes") < Math.max(4 - event.ciyin_suits.length, 1)) {
        return false;
      }
      for (let i of lib.inpile) {
        let type = get.type(i);
        if (type == "basic" && event.filterCard(get.autoViewAs({ name: i }, "unsure"), player, event)) {
          return true;
        }
      }
      return false;
    },
    onChooseToUse(event) {
      if (game.online) {
        return;
      }
      let suits = [];
      game.getGlobalHistory("cardMove", function(evt) {
        if (suits.length >= 3) {
          return;
        }
        if (evt.name == "lose") {
          if (evt.position == ui.discardPile) {
            for (let i of evt.cards) {
              suits.add(get.suit(i, false));
            }
          }
        } else {
          if (evt.name == "cardsDiscard") {
            for (let i of evt.cards) {
              suits.add(get.suit(i, false));
            }
          }
        }
      });
      event.set("ciyin_suits", suits);
    },
    onChooseToRespond(event) {
      if (game.online) {
        return;
      }
      let suits = [];
      game.getGlobalHistory("cardMove", function(evt) {
        if (suits.length >= 3) {
          return;
        }
        if (evt.name == "lose") {
          if (evt.position == ui.discardPile) {
            for (let i of evt.cards) {
              suits.add(get.suit(i, false));
            }
          }
        } else {
          if (evt.name == "cardsDiscard") {
            for (let i of evt.cards) {
              suits.add(get.suit(i, false));
            }
          }
        }
      });
      event.set("ciyin_suits", suits);
    },
    chooseButton: {
      dialog(event, player) {
        let list = [];
        for (let i = 0; i < lib.inpile.length; i++) {
          let name = lib.inpile[i];
          if (name == "sha") {
            if (event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
              list.push(["\u57FA\u672C", "", "sha"]);
            }
            for (let nature of lib.inpile_nature) {
              if (event.filterCard(get.autoViewAs({ name, nature }, "unsure"), player, event)) {
                list.push(["\u57FA\u672C", "", "sha", nature]);
              }
            }
          } else if (get.type(name) == "basic" && event.filterCard(get.autoViewAs({ name }, "unsure"), player, event)) {
            list.push(["\u57FA\u672C", "", name]);
          }
        }
        return ui.create.dialog("\u8F9E\u5E94", [list, "vcard"]);
      },
      check(button) {
        if (_status.event.getParent().type != "phase") {
          return 1;
        }
        let player = _status.event.player;
        if (["wugu", "zhulu_card", "yiyi", "lulitongxin", "lianjunshengyan", "diaohulishan"].includes(button.link[2])) {
          return 0;
        }
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        }) - 3;
      },
      backup(links, player) {
        return {
          filterCard: true,
          selectCard() {
            const num = Math.max(4 - _status.event.ciyin_suits.length, 1);
            return [num, Infinity];
          },
          audio: ["jsrgciyin1.mp3", "jsrgciyin2.mp3"],
          ai1(card) {
            const suits = _status.event.ciyin_suits;
            if (!suits.includes(get.suit(card))) {
              return 15 - get.value(card);
            }
            return 4 - get.value(card);
          },
          position: "hes",
          viewAs: { name: links[0][2], nature: links[0][3] },
          allowChooseAll: true,
          async precontent(event, trigger, player2) {
            player2.addTempSkill("jsrgciyin_used");
          }
        };
      },
      prompt(links, player) {
        const num = Math.max(4 - _status.event.ciyin_suits.length, 1);
        return "\u5C06\u81F3\u5C11" + get.cnNumber(num) + "\u5F20\u724C\u5F53\u4F5C" + (get.translation(links[0][3]) || "") + "\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528\u6216\u6253\u51FA";
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name)) {
        return false;
      }
      let type = get.type(name);
      return type == "basic" && player.countCards("seh") > 0 && !player.hasSkill("jsrgciyin_used");
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        if (!player.countCards("hes") || player.hasSkill("jsrgciyin_used")) {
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
    group: "jsrgciyin_draw",
    subSkill: {
      draw: {
        audio: "jsrgciyin3.mp3",
        trigger: { global: ["cardsDiscardAfter"] },
        forced: true,
        filter(event, player) {
          const evt = event.getParent();
          if (evt.name != "orderingDiscard") {
            return false;
          }
          const evtx = evt.relatedEvent || evt.getParent();
          if (evtx.skill != "jsrgciyin_backup" || evtx.player != player) {
            return false;
          }
          let suits = [];
          game.getGlobalHistory("cardMove", function(evt2) {
            if (suits.length >= 4) {
              return;
            }
            if (evt2.name == "lose") {
              if (evt2.position == ui.discardPile) {
                for (let i of evt2.cards) {
                  suits.add(get.suit(i, false));
                }
              }
            } else {
              if (evt2.name == "cardsDiscard") {
                for (let i of evt2.cards) {
                  suits.add(get.suit(i, false));
                }
              }
            }
          });
          return suits.length >= 4 && player.countCards("h") < player.maxHp;
        },
        async content(event, trigger, player) {
          await player.drawTo(player.maxHp);
        }
      },
      backup: {},
      used: {
        charlotte: true
      }
    }
  },
  jsrgchendu: {
    audio: 2,
    trigger: {
      global: ["loseAfter", "loseAsyncAfter", "cardsDiscardAfter"]
    },
    locked: true,
    filter(event, player, name) {
      if (name == "cardsDiscardAfter") {
        const evt2 = event.getParent();
        if (evt2.name != "orderingDiscard") {
          return false;
        }
        const evtx = evt2.relatedEvent || evt2.getParent();
        if (!["useCard", "respond"].includes(evtx.name) || evtx.player != player) {
          return false;
        }
        return event.cards.filterInD("d").length > player.hp;
      }
      if (event.type != "discard" || event.getlx === false) {
        return false;
      }
      let evt = event.getl(player);
      if (!evt || !evt.cards2 || !evt.cards2.length) {
        return false;
      }
      return evt.cards2.length > player.hp;
    },
    async cost(event, trigger, player) {
      const cards2 = trigger.getd().filterInD("d");
      let map = {}, targetx = [];
      if (_status.connectMode) {
        game.broadcastAll(function() {
          _status.noclearcountdown = true;
        });
      }
      do {
        const { bool, links } = cards2.length == 1 ? { links: cards2.slice(0), bool: true } : await player.chooseCardButton("\u9648\u7B03\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u724C", true, cards2, [1, cards2.length]).set("ai", (button) => {
          if (ui.selected.buttons.length == 0) {
            return 20 - get.value(button.link);
          }
          return 0;
        }).forResult();
        if (!bool) {
          return;
        }
        cards2.removeArray(links);
        const togive = links.slice(0);
        const { targets } = await player.chooseTarget("\u9009\u62E9\u4E00\u540D\u89D2\u8272\u83B7\u5F97" + get.translation(links), true).set("filterTarget", (card, player2, target) => {
          if (player2 != _status.currentPhase && !get.event().gived) {
            if (target != _status.currentPhase) {
              return false;
            }
          }
          return target != player2;
        }).set("gived", targetx.length > 0).set("ai", (target) => {
          const att = get.attitude(_status.event.player, target);
          if (_status.event.enemy) {
            return -att;
          } else if (att > 0) {
            return att / (1 + target.countCards("h"));
          } else {
            return att / 100;
          }
        }).set("enemy", get.value(togive[0], player, "raw") < 0).forResult();
        if (targets.length) {
          targetx.addArray(targets);
          const playerid = targets[0].playerid;
          if (!map[playerid]) {
            map[playerid] = [];
          }
          map[playerid].addArray(togive);
        }
      } while (cards2.length > 0);
      if (_status.connectMode) {
        game.broadcastAll(function() {
          delete _status.noclearcountdown;
          game.stopCountChoose();
        });
      }
      const list = [];
      for (const i in map) {
        const source = (_status.connectMode ? lib.playerOL : game.playerMap)[i];
        list.push([source, map[i]]);
      }
      event.result = {
        bool: true,
        targets: targetx,
        cost_data: list
      };
    },
    async content(event, trigger, player) {
      const list = event.cost_data;
      await game.loseAsync({
        gain_list: list,
        player,
        cards: list.map((i) => i[1]).flat(),
        giver: player,
        animate: "gain2"
      }).setContent("gaincardMultiple");
    }
  },
  //司马昭
  jsrgqiantun: {
    audio: 4,
    logAudio: (index) => typeof index === "number" ? "jsrgqiantun" + index + ".mp3" : 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player.canCompare(target) && target.countCards("h") && target != player;
    },
    async content(event, trigger, player) {
      const target = event.target, cards2 = target.getCards("h").sort((a, b) => get.number(a, target) - get.number(b, target));
      const result = await target.chooseCard("\u5C55\u793A\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u53EA\u80FD\u7528\u8FD9\u4E9B\u724C\u62FC\u70B9", [1, Infinity], "h", true, "allowChooseAll").set("maxNum", get.number(cards2[cards2.length - 1], target)).set("minNum", get.number(cards2[0], target)).set("ai", (card) => {
        const { player: player2, maxNum, minNum } = get.event();
        if (maxNum > 12) {
          return 2;
        }
        if (minNum < 2) {
          if (get.number(card, player2) == minNum) {
            return 2;
          }
          return 0;
        }
        if ([minNum, maxNum].some((num) => get.number(card, player2) == num)) {
          return 1;
        }
        return Math.random() - 0.5;
      }).forResult();
      if (!result.bool) {
        return;
      }
      await target.showCards(result.cards);
      target.addGaintag(result.cards, "jsrgqiantun_tag");
      const next = player.chooseToCompare(target);
      next.set("filterCard", (card, player2) => {
        const bool = (cardx) => cardx.hasGaintag("jsrgqiantun_tag");
        return !(player2 == null ? void 0 : player2.countCards("h", bool)) || bool(card);
      });
      if (target.countCards("h") + 1 > result.cards.length * 2) {
        next.set("small", true);
      }
      const result3 = await next.forResult();
      target.removeGaintag("jsrgqiantun_tag");
      if (result3.winner == player) {
        player.logSkill("jsrgqiantun", [target], null, null, [3]);
        const cards3 = target.getCards("h", (card) => result.cards.includes(card));
        if (cards3.length) {
          await target.give(cards3, player);
        }
      } else {
        player.logSkill("jsrgqiantun", [target], null, null, [4]);
        const cards3 = target.getCards("h", (card) => !result.cards.includes(card));
        if (cards3.length) {
          await target.give(cards3, player);
        }
      }
      await player.showHandcards(get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u8C26\u541E\u3011");
    },
    ai: {
      order: 8,
      result: {
        target: -1
      }
    }
  },
  jsrgxiezheng: {
    audio: 2,
    audioname: ["jin_jsrg_simazhao"],
    trigger: {
      player: "phaseJieshuBegin"
    },
    filter(event, player) {
      return game.hasPlayer((current) => current.countCards("h"));
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), [1, 3], function(card, player2, target) {
        return target.countCards("h");
      }).set(
        "goon",
        (function() {
          return player.hasValueTarget({ name: "binglinchengxiax" }) && (player.hp > 2 || !player.hasAllHistory("useSkill", (evt) => {
            return evt.skill == "jsrgxiezheng";
          }));
        })()
      ).set("ai", (target) => {
        const { player: player2, goon } = get.event();
        if (!goon) {
          return 0;
        }
        let val = 0;
        if (ui.selected.targets.length) {
          val -= get.sgnAttitude(player2, target);
        }
        val += get.sgnAttitude(player2, target);
        if (target.mayHaveSha(player2, null, null, "odds") > 0.5) {
          val *= 2;
        }
        return val;
      }).forResult();
    },
    async content(event, trigger, player) {
      var _a;
      for (const target of event.targets.sortBySeat()) {
        if (!target.countCards("h")) {
          continue;
        }
        const result = await target.chooseCard("h", true, "\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u724C\u5806\u9876").set("targetx", player).set("ai", (card2) => {
          const { player: player2, targetx } = get.event();
          let att = 0;
          if (player2 && targetx) {
            att = get.sgnAttitude(player2, targetx);
          }
          let val = 7 - get.value(card2);
          if (card2.name == "sha") {
            val += att * 4;
          }
          return val;
        }).forResult();
        if ((result == null ? void 0 : result.bool) && ((_a = result == null ? void 0 : result.cards) == null ? void 0 : _a.length)) {
          target.$throw(1, 1e3);
          game.log(target, "\u5C06", "#y\u4E00\u5F20\u624B\u724C", "\u7F6E\u4E8E\u4E86\u724C\u5806\u9876");
          await target.lose(result.cards, ui.cardPile, "insert");
          game.updateRoundNumber();
        }
      }
      const card = { name: "binglinchengxiax", isCard: true, xiezheng: true };
      if (player.hasUseTarget(card)) {
        await player.chooseUseTarget(card, true);
      }
      if (!game.hasPlayer2((current) => {
        return current.getHistory("damage", (evt) => {
          var _a2, _b;
          return (_b = (_a2 = evt.getParent(card.name)) == null ? void 0 : _a2.card) == null ? void 0 : _b.xiezheng;
        }).length;
      }, true)) {
        await player.loseHp();
      }
    }
  },
  jsrgzhaoxiong: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    limited: true,
    skillAnimation: true,
    animationColor: "thunder",
    filter(event, player) {
      return player.isDamaged() && player.hasAllHistory("useSkill", (evt) => evt.skill == "jsrgxiezheng");
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.changeSkin({ characterName: "jsrg_simazhao" }, "jin_jsrg_simazhao");
      await player.changeGroup("jin");
      await player.changeSkills(["jsrgweisi", "jsrgdangyi"], ["jsrgqiantun"]);
    },
    derivation: ["jsrgweisi", "jsrgdangyi"],
    ai: {
      combo: "jsrgxiezheng"
    }
  },
  jsrgweisi: {
    audio: 3,
    enable: "phaseUse",
    logAudio: (index) => typeof index === "number" ? "jsrgweisi" + index + ".mp3" : 2,
    usable: 1,
    filterTarget(card, player, target) {
      return target != player;
    },
    async content(event, trigger, player) {
      const { target } = event;
      if (target.countCards("h")) {
        const result = await target.chooseCard("\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u79FB\u51FA\u6E38\u620F\u76F4\u5230\u672C\u56DE\u5408\u7ED3\u675F", [1, Infinity], "h", "allowChooseAll").set("ai", (card2) => {
          const { numx, player: player2 } = get.event();
          if (player2.countCards("h", "sha") <= numx) {
            return 9;
          }
          if (get.name(card2, player2) == "sha") {
            return 0;
          }
          return 5;
        }).set("numx", player.countCards("h") / 4).forResult();
        if (result.bool) {
          const next = target.addToExpansion(result.cards, "giveAuto", target);
          next.gaintag.add("jsrgweisi");
          await next;
          target.when({
            global: ["phaseBefore", "phaseAfter"]
          }).step(async (event2, trigger2, player2) => {
            const cards2 = player2.getExpansions("jsrgweisi");
            if (cards2.length) {
              await player2.gain(cards2, "draw");
              game.log(player2, "\u6536\u56DE\u4E86" + get.cnNumber(cards2.length) + "\u5F20\u201C\u5A01\u8086\u201D\u724C");
            }
          });
        }
      }
      const card = { name: "juedou", isCard: true };
      player.when({
        source: "damageSource"
      }).filter((evt) => evt.getParent(event.name) == event).step(async (event2, trigger2, player2) => {
        const cards2 = trigger2.player.getCards("h");
        if (cards2.length) {
          trigger2.player.give(cards2, player2);
          player2.logSkill("jsrgweisi", [trigger2.player], null, null, [3]);
        }
      });
      if (player.canUse(card, target)) {
        await player.useCard(card, target);
      }
    },
    intro: {
      markcount: "expansion",
      mark(dialog, storage, player) {
        let cards2 = player.getExpansions("jsrgweisi");
        if (player.isUnderControl(true)) {
          dialog.addAuto(cards2);
        } else {
          return "\u5171\u6709" + get.cnNumber(cards2.length) + "\u5F20\u724C";
        }
      }
    },
    ai: {
      order: 9,
      result: { target: -1 }
    }
  },
  jsrgdangyi: {
    init(player, skill) {
      player.setMark(skill, skill === "mbdangyi" ? 2 : player.getDamagedHp() + 1, false);
      game.broadcastAll(function(player2) {
        if ((() => {
          for (const sheet of document.styleSheets) {
            try {
              const rules = sheet.cssRules || sheet.rules;
              for (const rule of rules) {
                if (rule.selectorText === ".player .playerjiu_dangyi") {
                  return false;
                }
              }
            } catch (e) {
              continue;
            }
          }
          return true;
        })()) {
          lib.init.sheet(".player .playerjiu_dangyi { animation: game_start 0.5s; -webkit-animation: game_start 0.5s; position: absolute; width: 100%; height: 100%; left: 0; top: 0; z-index: 4; pointer-events: none; background: linear-gradient( to top, rgba(255, 0, 0, 0.3) 0%, rgba(255, 0, 0, 0.3) 60%, rgba(255, 0, 0, 0) 80%, rgba(255, 0, 0, 0) 100% );}");
        }
        if (!player2.node.jiu_dangyi) {
          player2.node.jiu_dangyi = ui.create.div(".playerjiu_dangyi", player2.node.avatar);
          player2.node.jiu_dangyi2 = ui.create.div(".playerjiu_dangyi", player2.node.avatar2);
        }
      }, player);
    },
    zhuSkill: true,
    trigger: { source: "damageBegin1" },
    check(event, player) {
      return get.attitude(player, event.player) < 0 && !event.player.hasSkillTag("filterDamage", null, {
        player,
        card: event.card
      });
    },
    logTarget: "player",
    filter(event, player) {
      return player.countMark("jsrgdangyi_used") < player.countMark("jsrgdangyi");
    },
    async content(event, trigger, player) {
      player.addSkill(event.name + "_used");
      player.addMark(event.name + "_used", 1, false);
      trigger.num++;
      game.broadcastAll(
        function(player2, name) {
          if (player2.countMark(name + "_used") >= player2.countMark(name) && player2.node.jiu_dangyi) {
            player2.node.jiu_dangyi.delete();
            player2.node.jiu_dangyi2.delete();
            delete player2.node.jiu_dangyi;
            delete player2.node.jiu_dangyi2;
          }
        },
        player,
        event.name
      );
    },
    audio: 2,
    mark: true,
    intro: {
      markcount(storage = 0, player, skill) {
        const used = `${skill}_used`;
        return `${storage - player.countMark(used)}/${storage}`;
      },
      content(storage = 0, player, skill) {
        return `\u5269\u4F59\u53EF\u53D1\u52A8\u6B21\u6570\u4E3A${storage - player.countMark(`${skill}_used`)}`;
      }
    },
    onremove(player, skill) {
      delete player.storage[skill];
      game.broadcastAll(function(player2) {
        if (player2.node.jiu_dangyi) {
          player2.node.jiu_dangyi.delete();
          player2.node.jiu_dangyi2.delete();
          delete player2.node.jiu_dangyi;
          delete player2.node.jiu_dangyi2;
        }
      }, player);
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  jsrgzuozhan: {
    audio: 4,
    logAudio: () => 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    async cost(event, trigger, player) {
      const result = await player.chooseTarget([1, 2], lib.filter.notMe, get.prompt2(event.skill)).set("ai", (target) => {
        const player2 = get.player();
        let val = target.hp;
        if (get.attitude(player2, target) > 0) {
          val *= 2;
        }
        return val;
      }).forResult();
      if (!(result == null ? void 0 : result.targets)) {
        result.targets = [];
      }
      event.result = {
        bool: true,
        targets: [player, ...result.targets]
      };
    },
    async content(event, trigger, player) {
      player.markAuto("jsrgzuozhan", event.targets);
      event.targets.sort((a, b) => b.hp - a.hp);
      player.addMark("jsrgzuozhan_range", Math.min(event.targets[0].hp, 5));
      player.markSkill("jsrgzuozhan");
    },
    mod: {
      attackFrom(from, to, distance) {
        return distance - from.countMark("jsrgzuozhan_range");
      }
    },
    intro: {
      markcount(storage, player) {
        let num = 0;
        num += player.countMark("jsrgzuozhan_range");
        num -= player.countMark("jsrglangan_range");
        if (num == 0) {
          return null;
        }
        return num;
      },
      mark(dialog, storage, player) {
        if (storage) {
          dialog.addSmall([storage.map((key) => key.name), "character"]);
        }
        let num = 0;
        num += player.countMark("jsrgzuozhan_range");
        num -= player.countMark("jsrglangan_range");
        if (num != 0) {
          dialog.addText(`\u653B\u51FB\u8303\u56F4${num > 0 ? "+" : ""}${num}`);
        }
      }
    },
    group: "jsrgzuozhan_gain",
    subSkill: {
      gain: {
        audio: ["jsrgzuozhan3.mp3", "jsrgzuozhan4.mp3"],
        trigger: {
          global: "dieAfter"
        },
        filter(event, player) {
          if (!player.isIn() && event.player != player) {
            return false;
          }
          if (!player.getStorage("jsrgzuozhan").includes(event.player)) {
            return false;
          }
          return game.hasPlayer((current) => current.isIn() && player.getStorage("jsrgzuozhan").includes(current));
        },
        forceDie: true,
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget("\u5750\u77BB\uFF1A\u4EE4\u4E00\u540D\u201C\u5750\u77BB\u201D\u89D2\u8272\u83B7\u5F97" + player.countMark("jsrgzuozhan_range") + "\u5F20\u4E0D\u540C\u724C\u540D\u7684\u57FA\u672C\u724C", true).set("filterTarget", (card, player2, target) => {
            return target.isIn() && player2.getStorage("jsrgzuozhan").includes(target);
          }).set("ai", (target) => {
            return get.attitude(get.player(), target);
          }).forResult();
        },
        async content(event, trigger, player) {
          let cards2 = [], num = player.countMark("jsrgzuozhan_range");
          while (cards2.length < num) {
            const card = get.discardPile((card2) => {
              if (get.type(card2) != "basic") {
                return false;
              }
              if (!cards2.length) {
                return true;
              }
              return cards2.every((cardx) => cardx.name != card2.name);
            });
            if (card) {
              cards2.add(card);
            } else {
              break;
            }
          }
          if (cards2.length) {
            await event.targets[0].gain(cards2, "gain2");
          }
        }
      }
    }
  },
  jsrgcuibing: {
    audio: 5,
    trigger: { player: "phaseUseEnd" },
    forced: true,
    logAudio(event, player) {
      const num = Math.min(
        5,
        game.countPlayer((current) => player.inRange(current))
      ), numx = player.countCards("h");
      if (num > numx) {
        return 2;
      }
      if (num == numx) {
        return ["jsrgcuibing5.mp3"];
      }
      return ["jsrgcuibing3.mp3", "jsrgcuibing4.mp3"];
    },
    async content(event, trigger, player) {
      var _a;
      const num = Math.min(
        5,
        game.countPlayer((current) => player.inRange(current))
      ), numx = player.countCards("h");
      if (numx > num) {
        await player.chooseToDiscard("h", numx - num, true, "allowChooseAll");
        let discard = numx - num, i = 0;
        while (game.hasPlayer((current) => current.countCards("ej")) && i < discard) {
          const result = await player.chooseTarget("\u662F\u5426\u5F03\u7F6E\u573A\u4E0A\u7684\u724C\uFF1F", (card, player2, target) => {
            return target.countCards("ej");
          }).set("ai", (target) => {
            let att = get.attitude(get.player(), target);
            if (att > 0 && target.countCards("j")) {
              return 1;
            }
            if (att < 0 && target.countCards("e")) {
              return 2;
            }
            return 0;
          }).forResult();
          if (result == null ? void 0 : result.bool) {
            const result2 = await player.discardPlayerCard(result.targets[0], "ej", [1, discard - i]).forResult();
            if ((result2 == null ? void 0 : result2.bool) && ((_a = result2 == null ? void 0 : result2.links) == null ? void 0 : _a.length)) {
              i += result2.links.length;
            } else {
              break;
            }
          } else {
            break;
          }
        }
      } else {
        await player.drawTo(num);
        player.addTempSkill("jsrgcuibing_keji");
      }
    },
    subSkill: {
      keji: {
        trigger: { player: "phaseDiscardBefore" },
        direct: true,
        charlotte: true,
        async content(event, trigger, player) {
          trigger.cancel();
        }
      }
    }
  },
  jsrglangan: {
    audio: 2,
    trigger: { global: "dieAfter" },
    forced: true,
    async content(event, trigger, player) {
      await player.recover();
      await player.draw(2);
      if (player.countMark("jsrglangan_range") < 3) {
        player.addMark("jsrglangan_range", 1, false);
      }
      player.markSkill("jsrgzuozhan");
    },
    ai: {
      threaten: 1.5
    }
  },
  //邓艾
  jsrgpiqi: {
    enable: "phaseUse",
    viewAs: {
      name: "shunshou",
      isCard: true,
      storage: {
        jsrgpiqi: true
      }
    },
    filterCard: () => false,
    selectCard: -1,
    filter(event, player) {
      const card = { name: "shunshou", isCard: true, storage: { jsrgpiqi: true } };
      return player.countMark("jsrgpiqi_used") < 2 && game.hasPlayer((current) => {
        return lib.skill.jsrgpiqi.filterTarget(card, player, current);
      });
    },
    filterTarget(card, player, target) {
      if (player.getStorage("jsrgpiqi_targets").includes(target)) {
        return false;
      }
      return lib.filter.targetEnabled2(card, player, target);
    },
    async precontent(event, trigger, player) {
      player.addTempSkill("jsrgpiqi_used", "phaseUseAfter");
      player.addMark("jsrgpiqi_used", 1, false);
      player.addTempSkill("jsrgpiqi_targets", "phaseUseAfter");
      const targets = event.result.targets;
      player.markAuto("jsrgpiqi_targets", targets);
      for (const target of game.players) {
        if (targets.some((current) => get.distance(target, current) <= 1)) {
          target.addTempSkill("jsrgpiqi_kanpo");
        }
      }
    },
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      },
      targets: {
        charlotte: true,
        onremove: true
      },
      kanpo: {
        enable: "chooseToUse",
        filterCard(card) {
          return get.name(card) == "shan";
        },
        viewAsFilter(player) {
          return player.countCards("hes", "shan") > 0;
        },
        viewAs: { name: "wuxie" },
        position: "hes",
        prompt: "\u5C06\u4E00\u5F20\u95EA\u5F53\u65E0\u61C8\u53EF\u51FB\u4F7F\u7528",
        check(card) {
          const tri = _status.event.getTrigger();
          if (tri && tri.card && tri.card.name == "chiling") {
            return -1;
          }
          return 8 - get.value(card);
        }
      }
    }
  },
  jsrgzhoulin: {
    trigger: {
      player: ["phaseBegin", "phaseAfter"],
      source: "damageBegin1"
    },
    filter(event, player, name) {
      var _a;
      if (event.name == "damage") {
        return ((_a = event.card) == null ? void 0 : _a.name) == "sha" && player.getStorage("jsrgzhoulin").includes(event.player);
      }
      if (name == "phaseAfter") {
        return player.getStorage("jsrgzhoulin").length;
      }
      return game.hasPlayer((current) => !player.inRange(current) && current != player);
    },
    direct: true,
    async content(event, trigger, player) {
      if (event.triggername == "phaseBegin") {
        player.markAuto(
          event.name,
          game.filterPlayer((current) => !player.inRange(current) && current != player)
        );
      } else if (trigger.name == "phase") {
        player.unmarkAuto(event.name, player.getStorage(event.name));
      } else {
        player.logSkill(event.name, trigger.player);
        trigger.num++;
      }
    },
    intro: {
      content: "\u672C\u56DE\u5408\u5BF9$\u4F7F\u7528\u6740\u9020\u6210\u4F24\u5BB3+1"
    }
  },
  //司马亮
  jsrgsheju: {
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      if ([event.player, event.target].some((target) => {
        return !(target == null ? void 0 : target.isIn()) || !target.countCards("h");
      })) {
        return false;
      }
      return event.card.name === "sha" && event.targets.length === 1;
    },
    forced: true,
    logTarget(event, player) {
      return event.player === player ? event.target : event.player;
    },
    async content(event, trigger, player) {
      await player.chooseToDebate({ list: [player, event.targets[0]] }).set("callback", async (event2) => {
        const result = event2.debateResult;
        if (result == null ? void 0 : result.bool) {
          if (result.opinion === "black") {
            for (const i of result.targets) {
              await i.loseMaxHp();
            }
          } else if (result.black.length) {
            const targets = result.black.map((i) => i[0]);
            if (targets.length == 1) {
              await targets[0].draw(2);
            } else {
              await game.asyncDraw(targets, 2);
              await game.delayx();
            }
          }
        }
      });
    }
  },
  jsrgzuwang: {
    trigger: { player: ["phaseZhunbeiBegin", "phaseJieshuBegin"] },
    filter(event, player) {
      return player.countCards("h") < player.maxHp;
    },
    forced: true,
    async content(event, trigger, player) {
      await player.drawTo(player.maxHp);
    }
  },
  //秃发树机能
  jsrgqinrao: {
    trigger: { global: "phaseUseBegin" },
    filter(event, player) {
      return event.player !== player && player.hasCard((card) => {
        return player.canUse(get.autoViewAs({ name: "juedou" }, [card]), event.player, false);
      }, "hes");
    },
    direct: true,
    clearTime: true,
    async content(event, trigger, player) {
      const target = trigger.player;
      const next = player.chooseToUse();
      next.set("openskilldialog", get.prompt2("jsrgqinrao", target));
      next.set("norestore", true);
      next.set("_backupevent", "jsrgqinrao_backup");
      next.set("custom", {
        add: {},
        replace: { window() {
        } }
      });
      next.backup("jsrgqinrao_backup");
      next.set("targetRequired", true);
      next.set("complexTarget", true);
      next.set("complexSelect", true);
      next.set("filterTarget", function(card, player2, target2) {
        if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.targetEnabled.apply(this, arguments);
      });
      next.set("sourcex", target);
      next.set("addCount", false);
      next.logSkill = "jsrgqinrao";
      await next;
    },
    subSkill: {
      backup: {
        viewAs: {
          name: "juedou",
          storage: { jsrgqinrao: true }
        },
        filterCard(card) {
          return get.itemtype(card) === "card";
        },
        position: "hes",
        check(card) {
          return 5 - get.value(card);
        },
        log: false,
        async precontent(event, trigger, player) {
          player.addTempSkill("jsrgqinrao_effect");
        }
      },
      effect: {
        charlotte: true,
        trigger: { global: "chooseToRespondBegin" },
        filter(event, player) {
          var _a;
          if (event.player === player || event.getParent().name !== "juedou") {
            return false;
          }
          const evt = event.getParent(2);
          return (evt == null ? void 0 : evt.name) === "useCard" && evt.player === player && ((_a = evt.card.storage) == null ? void 0 : _a.jsrgqinrao);
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          const target = trigger.player;
          if (target.hasCard((card) => get.name(card) === "sha" && trigger.filterCard(card, target, trigger) && lib.filter.cardRespondable(card, target, trigger), "h")) {
            trigger.set("forced", true);
          } else {
            await target.showHandcards();
          }
        }
      }
    }
  },
  jsrgfuran: {
    trigger: { player: "damageEnd" },
    filter(event, player) {
      var _a;
      return ((_a = event.source) == null ? void 0 : _a.isIn()) && !event.source.inRange(player);
    },
    frequent: true,
    logTarget: "source",
    async content(event, trigger, player) {
      player.addTempSkill("jsrgfuran_recover");
      player.addMark("jsrgfuran_recover", 1, false);
    },
    subSkill: {
      recover: {
        charlotte: true,
        onremove: true,
        trigger: { global: "phaseEnd" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          await player.recover(player.countMark(event.name));
          player.removeSkill(event.name);
        },
        intro: { content: "\u672C\u56DE\u5408\u7ED3\u675F\u65F6\u56DE\u590D#\u70B9\u4F53\u529B" }
      }
    }
  },
  //陆抗
  jsrgzhuwei: {
    enable: "phaseUse",
    filter(event, player) {
      return player.canMoveCard(null, true);
    },
    usable: 1,
    async content(event, trigger, player) {
      let map = {}, map2 = {};
      game.filterPlayer((target) => map[target.playerid] = game.countPlayer((current) => target.inRange(current)));
      await player.moveCard(true).set("nojudge", true);
      game.filterPlayer((target) => map2[target.playerid] = game.countPlayer((current) => target.inRange(current)));
      const targets = game.filterPlayer((target) => {
        if (typeof map[target.playerid] !== "number" || typeof map2[target.playerid] !== "number") {
          return false;
        }
        return map[target.playerid] > 0 && map2[target.playerid] === 0;
      });
      if (targets.length) {
        const result = await player.chooseTarget("\u662F\u5426\u4EE4\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5185\u53D8\u4E3A\u6CA1\u6709\u89D2\u8272\u7684\u89D2\u8272\u5931\u53BB2\u70B9\u4F53\u529B\uFF1F", (card, player2, target) => {
          return get.event().targets.includes(target);
        }).set("targets", targets).set("ai", (target) => {
          const player2 = get.player();
          return get.effect(target, { name: "losehp" }, player2, player2);
        }).forResult();
        if (result.bool) {
          const target = result.targets[0];
          player.line(target);
          await target.loseHp(2);
        }
      }
    },
    ai: {
      order: 9,
      result: {
        player(player) {
          return player.canMoveCard(true, true) ? 1 : 0;
        }
      }
    }
  },
  jsrgkuangjian: {
    enable: "chooseToUse",
    filter(event, player) {
      return get.inpileVCardList((info) => {
        return get.type(info[2]) == "basic";
      }).some((card) => {
        return player.hasCard((cardx) => {
          if (get.type(cardx) !== "equip") {
            return false;
          }
          return event.filterCard({ name: card[2], nature: card[3], storage: { jsrgkuangjian: true }, cards: [cardx] }, player, event);
        }, "hes");
      });
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          return get.type(info[2]) == "basic";
        }).filter((card) => {
          return player.hasCard((cardx) => {
            if (get.type(cardx) !== "equip") {
              return false;
            }
            return event.filterCard({ name: card[2], nature: card[3], storage: { jsrgkuangjian: true }, cards: [cardx] }, player, event);
          }, "hes");
        });
        return ui.create.dialog("\u5321\u8C0F", [list, "vcard"]);
      },
      filter(button, player) {
        const evt = get.event().getParent();
        return evt.filterCard({ name: button.link[2], nature: button.link[3], storage: { jsrgkuangjian: true } }, player, evt);
      },
      check(button) {
        if (get.event().type != "phase") {
          return 1;
        }
        return get.player().getUseValue({ name: button.link[2], nature: button.link[3], storage: { jsrgkuangjian: true } });
      },
      backup(links, player) {
        return {
          audio: "jsrgkuangjian",
          filterCard: { type: "equip" },
          popname: true,
          check(card) {
            return 6 - get.value(card);
          },
          position: "hes",
          viewAs: {
            name: links[0][2],
            nature: links[0][3],
            storage: { jsrgkuangjian: true }
          },
          async precontent(event, trigger, player2) {
            player2.addTempSkill("jsrgkuangjian_effect");
          }
        };
      },
      prompt(links, player) {
        return "###\u5321\u8C0F###\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u4F5C" + (get.translation(links[0][3]) || "") + "\u3010" + get.translation(links[0][2]) + "\u3011\u4F7F\u7528";
      }
    },
    mod: {
      cardUsable(card, player, num) {
        var _a;
        if ((_a = card.storage) == null ? void 0 : _a.jsrgkuangjian) {
          return Infinity;
        }
      },
      playerEnabled(card, player, target) {
        var _a;
        if (target === player && ((_a = card.storage) == null ? void 0 : _a.jsrgkuangjian)) {
          return false;
        }
      }
    },
    locked: false,
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name)) {
        return false;
      }
      return get.type(name) == "basic" && player.hasCard((card) => {
        if (get.position(card) === "h" && _status.connectMode) {
          return true;
        }
        return get.type(card) === "equip";
      }, "hes");
    },
    ai: {
      fireAttack: true,
      respondSha: true,
      skillTagFilter(player, tag, arg) {
        if (arg == "respond") {
          return false;
        }
        if (!player.hasCard((card) => {
          if (get.position(card) === "h" && _status.connectMode) {
            return true;
          }
          return get.type(card) === "equip";
        }, "hes")) {
          return false;
        }
      },
      order(item, player = _status.event.player) {
        if (player && get.event().type == "phase") {
          let max = 0, names = get.inpileVCardList((info) => {
            return get.type(info[2]) == "basic";
          });
          names = names.map((namex) => {
            return { name: namex[2], nature: namex[3], storage: { jsrgkuangjian: true } };
          });
          names.forEach((card) => {
            if (player.getUseValue(card) > 0) {
              let temp = get.order(card);
              if (temp > max) {
                max = temp;
              }
            }
          });
          if (max > 0) {
            max *= 0.9;
          }
          return max;
        }
        return 0.5;
      },
      result: {
        player(player) {
          if (get.event().dying) {
            return get.attitude(player, get.event().dying);
          }
          return 1;
        }
      }
    },
    subSkill: {
      backup: {},
      effect: {
        charlotte: true,
        trigger: { player: "useCardAfter" },
        filter(event, player) {
          var _a, _b;
          if (event.skill !== "jsrgkuangjian_backup" || !((_a = event.cards) == null ? void 0 : _a.filterInD("od").some((card) => get.type(card) === "equip"))) {
            return false;
          }
          const cards2 = event.cards.filterInD("od").filter((card) => get.type(card) === "equip");
          return (_b = event.targets) == null ? void 0 : _b.some((target) => target.isIn() && cards2.some((card) => target.hasUseTarget(card)));
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          var _a;
          let targets = trigger.targets.slice();
          while (trigger.cards.filterInD("od").some((card) => get.type(card) === "equip")) {
            const target = targets.shift();
            if (!target.isIn()) {
              continue;
            }
            while (trigger.cards.filterInD("od").some((card) => get.type(card) === "equip" && target.hasUseTarget(card))) {
              const result = await target.chooseButton(
                [
                  "\u9009\u62E9\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u88C5\u5907\u724C",
                  trigger.cards.filterInD("od").filter((card) => {
                    return get.type(card) === "equip" && target.hasUseTarget(card);
                  })
                ],
                true
              ).forResult();
              if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
                await target.chooseUseTarget(result.links[0], true);
              } else {
                break;
              }
            }
          }
        }
      }
    }
  },
  //马隆
  jsrgfennan: {
    audio: 2,
    enable: "phaseUse",
    usable(skill, player) {
      return 2;
    },
    filter(event, player) {
      return game.hasPlayer((target) => {
        var _a;
        return ((_a = event.jsrgfennan) == null ? void 0 : _a.includes(target)) || target.countCards("h");
      });
    },
    onChooseToUse(event) {
      if (!game.online && !event.jsrgfennan) {
        let list = game.filterPlayer((target) => {
          return event.player.canMoveCard(null, null, target, (card) => {
            return !game.getGlobalHistory("everything", (evt) => {
              if (evt.name !== "equip" && evt.name !== "addJudge") {
                return false;
              }
              if (evt.card !== card) {
                return false;
              }
              const name = evt.getParent().name;
              return name === "moveCard" || get.skillInfoTranslation(name, event.player).includes("\u79FB\u52A8");
            }).length;
          });
        });
        event.set("jsrgfennan", list);
      }
    },
    filterTarget(card, player, target) {
      var _a;
      const event = _status.event;
      return ((_a = event.jsrgfennan) == null ? void 0 : _a.includes(target)) || target.countCards("h");
    },
    async content(event, trigger, player) {
      var _a, _b;
      const target = event.target, evt = event.getParent(2);
      const num = 3;
      let result, str = get.translation(player);
      if (!((_a = evt.jsrgfennan) == null ? void 0 : _a.includes(target))) {
        result = { index: 1 };
      } else if (!target.countCards("h")) {
        result = { index: 0 };
      } else {
        result = await target.chooseControl().set("choiceList", ["\u4EE4" + str + "\u7FFB\u9762\uFF0C\u7136\u540E\u5176\u79FB\u52A8\u4F60\u573A\u4E0A\u7684\u4E00\u5F20\u672C\u56DE\u5408\u672A\u88AB\u79FB\u52A8\u8FC7\u7684\u724C", "\u4EE4" + str + "\u89C2\u770B\u4F60\u7684\u624B\u724C\u5E76\u91CD\u94F8\u5176\u4E2D\u81F3\u591A" + get.cnNumber(num) + "\u5F20\u724C"]).set("ai", () => {
          const player2 = get.player(), source = get.event().getParent().player;
          if (get.attitude(player2, source) > 0) {
            return source.isTurnedOver() ? 0 : 1;
          }
          return Math.random() > player2.countVCards("e") / player2.countEnabledSlot() ? 0 : 1;
        }).forResult();
      }
      if (result.index == 0) {
        await player.turnOver();
        await player.moveCard(
          target,
          (card) => {
            return !game.getGlobalHistory("everything", (evt2) => {
              if (evt2.name !== "equip" && evt2.name !== "addJudge") {
                return false;
              }
              if (evt2.card !== card) {
                return false;
              }
              const name = evt2.getParent().name;
              return name === "moveCard" || get.skillInfoTranslation(name, player).includes("\u79FB\u52A8");
            }).length;
          },
          true
        );
      } else {
        const result2 = await player.choosePlayerCard(target, "h", "visible", [1, num], "\u662F\u5426\u91CD\u94F8\u5176\u81F3\u591A" + get.cnNumber(num) + "\u5F20\u724C\uFF1F").set("filterButton", (button) => {
          const player2 = get.event().getParent().target;
          return lib.filter.cardRecastable(button.link, player2);
        }).set("ai", (button) => {
          const player2 = get.player(), target2 = get.event().getParent().target;
          return get.sgn(get.sgn(get.attitude(player2, target2)) - 0.5) * lib.skill.zhiheng.check(button.link);
        }).forResult();
        if ((result2 == null ? void 0 : result2.bool) && ((_b = result2.cards) == null ? void 0 : _b.length)) {
          await target.recast(result2.cards);
        }
      }
    },
    ai: {
      order: 9,
      result: {
        player(player, target) {
          return Math.random() * 2 - 1;
        }
      }
    }
  },
  jsrgxunji: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      const targets = player.getHistory("useCard", (evt) => {
        var _a;
        return (_a = evt.targets) == null ? void 0 : _a.some((i) => i !== player);
      }).slice().map((evt) => evt.targets.filter((i) => i !== player)).flat().unique();
      if (!player.hasHistory("sourceDamage", (evtx) => {
        var _a;
        const evt = evtx.getParent("useCard");
        if (!evt || evt.name !== "useCard" || !get.tag(evt.card, "damage")) {
          return false;
        }
        return (_a = evt.cards) == null ? void 0 : _a.someInD("d");
      })) {
        return false;
      }
      return targets.length && targets.every((target) => player.hasHistory("sourceDamage", (evt) => evt.player === target));
    },
    prompt2(event, player) {
      const cards2 = player.getHistory("sourceDamage", (evtx) => {
        var _a;
        const evt = evtx.getParent("useCard");
        if (!evt || evt.name !== "useCard" || !get.tag(evt.card, "damage")) {
          return false;
        }
        return (_a = evt.cards) == null ? void 0 : _a.someInD("d");
      }).reduce((sum, evtx) => {
        return sum.addArray(evtx.getParent("useCard").cards.filterInD("d"));
      }, []);
      return "\u5C06" + get.translation(cards2) + "\u5206\u914D\u7ED9\u4EFB\u610F\u540D\u89D2\u8272\u5404\u4E00\u5F20";
    },
    async content(event, trigger, player) {
      var _a, _b;
      let cards2 = player.getHistory("sourceDamage", (evtx) => {
        var _a2;
        const evt = evtx.getParent("useCard");
        if (!evt || evt.name !== "useCard" || !get.tag(evt.card, "damage")) {
          return false;
        }
        return (_a2 = evt.cards) == null ? void 0 : _a2.someInD("d");
      }).reduce((sum, evtx) => {
        return sum.addArray(evtx.getParent("useCard").cards.filterInD("d"));
      }, []), map = {};
      player.$gain2(cards2, false);
      await game.delayx();
      if (_status.connectMode) {
        game.broadcastAll(() => _status.noclearcountdown = true);
      }
      while (cards2.length && game.hasPlayer((target) => !map[target.playerid])) {
        let resultx;
        if (cards2.length === 1) {
          resultx = { bool: true, links: cards2 };
        } else {
          resultx = await player.chooseCardButton("\u52CB\u6D4E\uFF1A\u8BF7\u9009\u62E9\u8981\u5206\u914D\u7684\u724C", cards2, Object.keys(map).length === 0).set("ai", (button) => {
            const player2 = get.player(), map2 = get.event().map;
            let targets = game.filterPlayer((target) => !map2[target.playerid]);
            return targets.some((target) => get.value(button.link, "raw") * get.value(button.link, target) * get.attitude(player2, target) > 0) ? 1 : 0;
          }).set("map", map).forResult();
        }
        const card = ((_a = resultx == null ? void 0 : resultx.links) == null ? void 0 : _a[0]) || cards2[0];
        cards2.remove(card);
        const result = await player.chooseTarget(
          "\u9009\u62E9\u83B7\u5F97" + get.translation(card) + "\u7684\u89D2\u8272",
          (card2, player2, target) => {
            return !get.event().map[target.playerid];
          },
          true
        ).set("map", map).set("ai", (target) => {
          const player2 = get.player();
          return get.attitude(player2, target) * get.event().value;
        }).set("value", get.value(card, player, "raw")).set("ainmate", false).forResult();
        if ((result == null ? void 0 : result.bool) && ((_b = result.targets) == null ? void 0 : _b.length)) {
          const target = result.targets[0];
          map[target.playerid] = [target, card];
        }
      }
      if (_status.connectMode) {
        game.broadcastAll(() => {
          delete _status.noclearcountdown;
          game.stopCountChoose();
        });
      }
      if (Object.keys(map).length) {
        await game.loseAsync({
          gain_list: Object.values(map),
          giver: player,
          animate: "gain2"
        }).setContent("gaincardMultiple");
      }
    }
  }
};
const translates = {
  //江山如故·起
  jsrg_liuhong: "\u8D77\u5218\u5B8F",
  jsrg_liuhong_prefix: "\u8D77",
  jsrgchaozheng: "\u671D\u4E89",
  jsrgchaozheng_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u8BAE\u4E8B\u3002\u82E5\u7ED3\u679C\u4E3A\uFF1A\u7EA2\u8272\uFF0C\u610F\u89C1\u4E3A\u7EA2\u8272\u7684\u89D2\u8272\u5404\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u9ED1\u8272\uFF0C\u610F\u89C1\u4E3A\u7EA2\u8272\u7684\u89D2\u8272\u5404\u5931\u53BB1\u70B9\u4F53\u529B\u3002\u7136\u540E\u82E5\u6240\u6709\u610F\u89C1\u5747\u76F8\u540C\uFF0C\u4F60\u6478X\u5F20\u724C\uFF08X\u4E3A\u6B64\u6B21\u8BAE\u4E8B\u7684\u89D2\u8272\u6570\uFF09\u3002",
  jsrgshenchong: "\u751A\u5BA0",
  jsrgshenchong_info: `\u9650\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u83B7\u5F97${get.poptip("jsrgfeiyang")}\u548C${get.poptip("jsrgbahu")}\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u5176\u5931\u53BB\u6240\u6709\u6280\u80FD\u5E76\u5F03\u7F6E\u6240\u6709\u624B\u724C\u3002`,
  jsrgjulian: "\u805A\u655B",
  jsrgjulian_info: "\u4E3B\u516C\u6280\u3002\u2460\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\u3002\u5F53\u5176\u4E0D\u4E8E\u6478\u724C\u9636\u6BB5\u4E14\u4E0D\u56E0\u3016\u805A\u655B\u3017\u6478\u724C\u540E\uFF0C\u5176\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002\u2461\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u6240\u6709\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u5404\u4E00\u5F20\u724C\u3002",
  jsrgfeiyang: "\u98DE\u626C",
  jsrgfeiyang_info: "\u5224\u5B9A\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u5224\u5B9A\u533A\u91CC\u6709\u724C\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\u5E76\u5F03\u7F6E\u4F60\u5224\u5B9A\u533A\u91CC\u7684\u4E00\u5F20\u724C\u3002",
  jsrgbahu: "\u8DCB\u6248",
  jsrgbahu_info: "\u9501\u5B9A\u6280\u3002\u2460\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002\u2461\u4F60\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002",
  jsrg_hejin: "\u8D77\u4F55\u8FDB",
  jsrg_hejin_prefix: "\u8D77",
  jsrgzhaobing: "\u8BCF\u5175",
  jsrgzhaobing_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u6240\u6709\u624B\u724C\uFF0C\u7136\u540E\u4EE4\u81F3\u591AX\u540D\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u4E00\u9879\uFF1A1.\u6B63\u9762\u5411\u4E0A\u4EA4\u7ED9\u4F60\u4E00\u5F20\u3010\u6740\u3011\uFF1B2.\u5931\u53BB1\u70B9\u4F53\u529B\uFF08X\u4E3A\u4F60\u672C\u6B21\u5F03\u7F6E\u7684\u724C\u6570\uFF09\u3002",
  jsrgzhuhuan: "\u8BDB\u5BA6",
  jsrgzhuhuan_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u6240\u6709\u624B\u724C\u5E76\u5F03\u7F6E\u6240\u6709\u3010\u6740\u3011\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E\u7B49\u91CF\u7684\u724C\uFF0C\u7136\u540E\u53D7\u52301\u70B9\u4F24\u5BB3\uFF1B2.\u4EE4\u4F60\u6478\u7B49\u91CF\u7684\u724C\uFF0C\u7136\u540E\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  jsrgyanhuo: "\u5EF6\u7978",
  jsrgyanhuo_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u589E\u52A0\u5982\u4E0B\u5168\u5C40\u6280\u80FD\uFF1A\u5F53\u6709\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u65F6\uFF0C\u6B64\u3010\u6740\u3011\u7684\u4F24\u5BB3\u503C\u57FA\u6570+1\u3002",
  jsrg_sunjian: "\u8D77\u5B59\u575A",
  jsrg_sunjian_prefix: "\u8D77",
  jsrgpingtao: "\u5E73\u8BA8",
  jsrgpingtao_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u4E8E\u6B64\u56DE\u5408\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\uFF1B2.\u4EE4\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  jsrgjuelie: "\u7EDD\u70C8",
  jsrgjuelie_info: "\u2460\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u5E76\u5F03\u7F6E\u5176\u7B49\u91CF\u7684\u724C\u3002\u2461\u82E5\u4F60\u7684\u624B\u724C\u6570\u6216\u4F53\u529B\u503C\u4E3A\u5168\u573A\u6700\u5C0F\uFF0C\u5219\u4F60\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1\u3002",
  jsrg_huangfusong: "\u8D77\u7687\u752B\u5D69",
  jsrg_huangfusong_prefix: "\u8D77",
  jsrgguanhuo: "\u89C2\u706B",
  jsrgguanhuo_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u706B\u653B\u3011\u3002\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u7684\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\u7684\u3010\u706B\u653B\u3011\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u4F60\u6B64\u9636\u6BB5\u53D1\u52A8\u3016\u89C2\u706B\u3017\u7684\u6B21\u6570\uFF1A\u4E3A1\uFF0C\u5219\u4F60\u4E8E\u6B64\u9636\u6BB5\u4F7F\u7528\u3010\u706B\u653B\u3011\u9020\u6210\u7684\u4F24\u5BB3+1\uFF1B\u4E0D\u4E3A1\uFF0C\u4F60\u5931\u53BB\u3016\u89C2\u706B\u3017\u3002",
  jsrgjuxia: "\u5C45\u4E0B",
  jsrgjuxia_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u540E\uFF0C\u82E5\u5176\u6280\u80FD\u6570\u591A\u4E8E\u4F60\uFF0C\u5176\u53EF\u4EE5\u4EE4\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\uFF0C\u7136\u540E\u4EE4\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  jsrg_new_juxia: "\u5C45\u4E0B",
  jsrg_new_juxia_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u6307\u5B9A\u4F60\u4E3A\u76EE\u6807\u540E\uFF0C\u82E5\u5176\u6280\u80FD\u6570\u591A\u4E8E\u4F60\uFF0C\u4F60\u53EF\u6478\u4E24\u5F20\u724C\u3002",
  jsrg_xushao: "\u8D77\u8BB8\u52AD",
  jsrg_xushao_prefix: "\u8D77",
  jsrgyingmen: "\u76C8\u95E8",
  jsrgyingmen_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u6B66\u5C06\u724C\u5806\u4E2D\u968F\u673A\u56DB\u5F20\u6B66\u5C06\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u8BBF\u5BA2\u201D\u3002\u2461\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u201C\u8BBF\u5BA2\u201D\u6570\u5C0F\u4E8E4\uFF0C\u4F60\u968F\u673A\u4ECE\u6B66\u5C06\u724C\u5806\u4E2D\u5C06\u201C\u8BBF\u5BA2\u201D\u8865\u81F3\u56DB\u5F20\u3002",
  jsrgpingjian: "\u8BC4\u9274",
  jsrgpingjian_info: "\u4F60\u53EF\u4EE5\u4E8E\u6EE1\u8DB3\u4F60\u201C\u8BBF\u5BA2\u201D\u4E0A\u7684\u4E00\u4E2A\u65E0\u6280\u80FD\u6807\u7B7E\u6216\u4EC5\u6709\u9501\u5B9A\u6280\u6807\u7B7E\u7684\u6280\u80FD\u6761\u4EF6\u7684\u65F6\u673A\u53D1\u52A8\u6B64\u6280\u80FD\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u79FB\u53BB\u4E00\u5F20\u201C\u8BBF\u5BA2\u201D\u3002\u82E5\u79FB\u53BB\u7684\u662F\u672C\u6B21\u53D1\u52A8\u6280\u80FD\u7684\u201C\u8BBF\u5BA2\u201D\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  jsrg_dongbai: "\u8D77\u8463\u767D",
  jsrg_dongbai_prefix: "\u8D77",
  jsrgshichong: "\u6043\u5BA0",
  jsrgshichong_info: "\u8F6C\u6362\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u9633\uFF1A\u4F60\u53EF\u4EE5\u83B7\u5F97\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u624B\u724C\uFF1B\u9634\uFF1A\u76EE\u6807\u89D2\u8272\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\u3002",
  jsrglianzhu: "\u8FDE\u8BDB",
  jsrglianzhu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u9ED1\u8272\u624B\u724C\u5E76\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u89C6\u4E3A\u4F60\u5BF9\u6240\u6709\u4E0E\u5176\u52BF\u529B\u76F8\u540C\u7684\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u4F7F\u7528\u4E00\u5F20\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u3002",
  jsrg_new_lianzhu: "\u8FDE\u8BDB",
  jsrg_new_lianzhu_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\uFF0C\u7ED3\u7B97\u540E\u6B64\u724C\u552F\u4E00\u76EE\u6807\u987B\u9009\u62E9\u4E00\u9879\uFF1A1.\u5931\u53BB1\u70B9\u4F53\u529B\uFF1B2.\u4EE4\u4F60\u5BF9\u5176\u4E0B\u5BB6\u53D1\u52A8\u3016\u8FDE\u8BDB\u3017\u3002",
  jsrg_qiaoxuan: "\u8D77\u6865\u7384",
  jsrg_qiaoxuan_prefix: "\u8D77",
  jsrgjuezhi: "\u7EDD\u8D28",
  jsrgjuezhi_info: "\u2460\u5F53\u4F60\u5931\u53BB\u4E00\u5F20\u88C5\u5907\u533A\u91CC\u7684\u88C5\u5907\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u5E9F\u9664\u5BF9\u5E94\u7684\u88C5\u5907\u680F\u3002\u2461\u4F60\u7684\u56DE\u5408\u6BCF\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u4F7F\u7528\u724C\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u4EE4\u6B64\u4F24\u5BB3+X\uFF08X\u4E3A\u5176\u88C5\u5907\u533A\u91CC\u7684\u724C\u4E0E\u4F60\u5DF2\u5E9F\u9664\u7684\u88C5\u5907\u680F\u4E2D\u76F8\u540C\u526F\u7C7B\u522B\u7684\u6570\u91CF\uFF09\u3002",
  jsrg_new_juezhi: "\u7EDD\u8D28",
  jsrg_new_juezhi_info: "\u2460\u5F53\u4F60\u5931\u53BB\u4E00\u5F20\u88C5\u5907\u533A\u91CC\u7684\u88C5\u5907\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u5E9F\u9664\u5BF9\u5E94\u7684\u88C5\u5907\u680F\u5E76\u6478\u4E24\u5F20\u724C\u3002\u2461\u4E00\u540D\u89D2\u8272\u4E8E\u4F60\u7684\u56DE\u5408\u5185\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u82E5\u5176\u88C5\u5907\u533A\u4E2D\u6709\u4E0E\u4F60\u5DF2\u5E9F\u9664\u88C5\u5907\u680F\u526F\u7C7B\u522B\u76F8\u540C\u7684\u724C\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6B64\u4F24\u5BB3+1\u3002",
  jsrgjizhao: "\u6025\u53EC",
  jsrgjizhao_info: "\u51C6\u5907\u9636\u6BB5\u6216\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A1.\u4F7F\u7528\u4E00\u5F20\u624B\u724C\uFF1B2.\u4EE4\u4F60\u53EF\u4EE5\u79FB\u52A8\u5176\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u724C\u3002",
  jsrg_yangbiao: "\u8D77\u6768\u5F6A",
  jsrg_yangbiao_prefix: "\u8D77",
  jsrgzhaohan: "\u662D\u6C49",
  jsrgzhaohan_info: "\u9501\u5B9A\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u672C\u5C40\u6E38\u620F\uFF1A\u672A\u6D17\u8FC7\u724C\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u6D17\u8FC7\u724C\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  jsrgrangjie: "\u8BA9\u8282",
  jsrgrangjie_info: "\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u4E8E\u5F03\u724C\u5806\u4E2D\u9009\u62E9\u83B7\u5F97\u4E00\u5F20\u672C\u56DE\u5408\u8FDB\u5165\u5F03\u724C\u5806\u4E14\u4E0E\u6B64\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\u3002",
  jsrgyizheng: "\u4E49\u4E89",
  jsrgyizheng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u62FC\u70B9\u3002\u82E5\u4F60\uFF1A\u8D62\uFF0C\u5176\u8DF3\u8FC7\u4E0B\u4E00\u4E2A\u6478\u724C\u9636\u6BB5\uFF1B\u6CA1\u8D62\uFF0C\u5176\u53EF\u4EE5\u5BF9\u4F60\u9020\u6210\u81F3\u591A2\u70B9\u4F24\u5BB3\u3002",
  jsrg_kongrong: "\u8D77\u5B54\u878D",
  jsrg_kongrong_prefix: "\u8D77",
  jsrglirang: "\u793C\u8BA9",
  jsrglirang_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u5176\u4ED6\u89D2\u8272\u7684\u6478\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u5176\u4E24\u5F20\u724C\u3002\u7136\u540E\u6B64\u56DE\u5408\u7684\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u6240\u6709\u5176\u4E8E\u6B64\u9636\u6BB5\u56E0\u5F03\u7F6E\u8FDB\u5165\u5F03\u724C\u5806\u7684\u724C\u3002",
  jsrgzhengyi: "\u4E89\u4E49",
  jsrgzhengyi_info: "\u5F53\u4F60\u6BCF\u56DE\u5408\u9996\u6B21\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u672C\u8F6E\u56E0\u3016\u793C\u8BA9\u3017\u5F97\u5230\u8FC7\u724C\u7684\u5176\u4ED6\u89D2\u8272\u53EF\u4EE5\u5C06\u6B64\u4F24\u5BB3\u8F6C\u79FB\u7ED9\u5176\u3002",
  jsrg_new_lirang: "\u793C\u8BA9",
  jsrg_new_lirang_info: "\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u4EAE\u51FA\u724C\u5806\u9876\u56DB\u5F20\u724C\uFF0C\u8FD9\u4E9B\u89D2\u8272\u53EF\u4EE5\u4F9D\u6B21\u83B7\u5F97\u5176\u4E2D\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u5269\u4F59\u724C\u3002",
  jsrg_new_zhengyi: "\u4E89\u4E49",
  jsrg_new_zhengyi_info: "\u672C\u8F6E\u56E0\u3016\u793C\u8BA9\u3017\u83B7\u5F97\u724C\u552F\u4E00\u6700\u5C11\u7684\u89D2\u8272\u6BCF\u56DE\u5408\u9996\u6B21\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u672C\u8F6E\u56E0\u3016\u793C\u8BA9\u3017\u83B7\u5F97\u724C\u552F\u4E00\u6700\u591A\u7684\u89D2\u8272\u53EF\u4EE5\u5C06\u6B64\u4F24\u5BB3\u8F6C\u79FB\u7ED9\u5176\u3002",
  jsrg_zhujun: "\u8D77\u6731\u5101",
  jsrg_zhujun_prefix: "\u8D77",
  jsrgfendi: "\u5206\u654C",
  jsrgfendi_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u5176\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u4EE4\u5176\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u5BF9\u5E94\u5B9E\u4F53\u724C\u4E0D\u5168\u4E3A\u8FD9\u4E9B\u724C\u7684\u724C\u76F4\u5230\u6B64\u3010\u6740\u3011\u7ED3\u7B97\u7ED3\u675F\u3002\u7136\u540E\u5F53\u6B64\u3010\u6740\u3011\u5BF9\u5176\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u4E8E\u5176\u624B\u724C\u533A\u6216\u5F03\u724C\u5806\u83B7\u5F97\u8FD9\u4E9B\u724C\u3002",
  jsrgjuxiang: "\u62D2\u964D",
  jsrgjuxiang_info: "\u5F53\u4F60\u4E0D\u4E8E\u6478\u724C\u9636\u6BB5\u5F97\u5230\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E4B\uFF0C\u4EE4\u5F53\u524D\u56DE\u5408\u89D2\u8272\u4E8E\u6B64\u56DE\u5408\u989D\u5B9A\u7684\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+X\uFF08X\u4E3A\u4F60\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u7684\u82B1\u8272\u6570\uFF09\u3002",
  jsrg_liubei: "\u8D77\u5218\u5907",
  jsrg_liubei_prefix: "\u8D77",
  jsrgjishan: "\u79EF\u5584",
  jsrgjishan_info: "\u6BCF\u56DE\u5408\u6BCF\u9879\u5404\u9650\u4E00\u6B21\u3002\u2460\u5F53\u4E00\u540D\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u7136\u540E\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\u3002\u2461\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u4F53\u529B\u503C\u6700\u5C0F\u4E14\u4F60\u5BF9\u5176\u53D1\u52A8\u8FC7\u3016\u79EF\u5584\u2460\u3017\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  jsrgzhenqiao: "\u632F\u9798",
  jsrgzhenqiao_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u653B\u51FB\u8303\u56F4+1\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u7684\u6B66\u5668\u680F\u4E3A\u7A7A\u4E14\u672A\u5E9F\u9664\uFF0C\u4F60\u4EE4\u6B64\u3010\u6740\u3011\u7684\u6548\u679C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\u3002",
  jsrg_wangyun: "\u8D77\u738B\u5141",
  jsrg_wangyun_prefix: "\u8D77",
  jsrgshelun: "\u8D66\u8BBA",
  jsrgshelun_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u82E5\u4F60\u6709\u624B\u724C\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4EE4\u9664\u5176\u5916\u6240\u6709\u624B\u724C\u6570\u4E0D\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u8BAE\u4E8B\u3002\u82E5\u7ED3\u679C\u4E3A\uFF1A\u7EA2\u8272\uFF0C\u4F60\u5F03\u7F6E\u5176\u4E24\u5F20\u724C\uFF1B\u9ED1\u8272\uFF0C\u4F60\u5BF9\u5176\u9020\u62102\u70B9\u4F24\u5BB3\u3002",
  jsrgfayi: "\u4F10\u5F02",
  jsrgfayi_info: "\u5F53\u4F60\u8BAE\u4E8B\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4EFB\u610F\u540D\u610F\u89C1\u4E0E\u4F60\u4E0D\u540C\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  jsrg_liuyan: "\u8D77\u5218\u7109",
  jsrg_liuyan_prefix: "\u8D77",
  jsrgtushe: "\u56FE\u5C04",
  jsrgtushe_info: "\u5F53\u4F60\u4F7F\u7528\u975E\u88C5\u5907\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u6240\u6709\u624B\u724C\uFF08\u65E0\u724C\u5219\u4E0D\u5C55\u793A\uFF09\u3002\u82E5\u4F60\u6CA1\u6709\u57FA\u672C\u724C\uFF0C\u4F60\u53EF\u4EE5\u6478X\u5F20\u724C\uFF08X\u4E3A\u6B64\u724C\u6307\u5B9A\u7684\u76EE\u6807\u6570\uFF09\u3002",
  jsrgtongjue: "\u901A\u7EDD",
  jsrgtongjue_info: "\u4E3B\u516C\u6280\u3002\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u5F20\u724C\u4EA4\u7ED9\u7B49\u91CF\u540D\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u3002\u7136\u540E\u4F60\u4E0D\u80FD\u4F7F\u7528\u724C\u6307\u5B9A\u8FD9\u4E9B\u89D2\u8272\u4E3A\u76EE\u6807\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002",
  jsrg_caocao: "\u68A6\u66F9\u64CD",
  jsrg_caocao_prefix: "\u68A6",
  jsrgzhenglve: "\u653F\u7565",
  jsrgzhenglve_info: "\u2460\u4E00\u53F7\u4F4D\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u6CA1\u6709\u201C\u730E\u201D\u6807\u8BB0\u7684\u89D2\u8272\u83B7\u5F97\u201C\u730E\u201D\uFF08\u82E5\u4E00\u53F7\u4F4D\u672C\u56DE\u5408\u6CA1\u6709\u9020\u6210\u8FC7\u4F24\u5BB3\u5219\u6539\u4E3A\u81F3\u591A\u4E24\u540D\uFF09\u3002\u2461\u4F60\u5BF9\u6709\u201C\u730E\u201D\u7684\u89D2\u8272\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u3002\u2462\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u5BF9\u6709\u201C\u730E\u201D\u7684\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u83B7\u5F97\u9020\u6210\u6B64\u4F24\u5BB3\u7684\u724C\u3002",
  jsrgzhenglve_info_identity: "\u2460\u4E3B\u516C\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u6CA1\u6709\u201C\u730E\u201D\u6807\u8BB0\u7684\u89D2\u8272\u83B7\u5F97\u201C\u730E\u201D\uFF08\u82E5\u4E3B\u516C\u672C\u56DE\u5408\u6CA1\u6709\u9020\u6210\u8FC7\u4F24\u5BB3\u5219\u6539\u4E3A\u81F3\u591A\u4E24\u540D\uFF09\u3002\u2461\u4F60\u5BF9\u6709\u201C\u730E\u201D\u7684\u89D2\u8272\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u3002\u2462\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u5BF9\u6709\u201C\u730E\u201D\u7684\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u83B7\u5F97\u9020\u6210\u6B64\u4F24\u5BB3\u7684\u724C\u3002",
  jsrghuilie: "\u4F1A\u730E",
  jsrghuilie_info: "\u89C9\u9192\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u6709\u201C\u730E\u201D\u7684\u89D2\u8272\u6570\u5927\u4E8E2\uFF0C\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u83B7\u5F97\u3016\u5E73\u620E\u3017\u548C\u3016\u98DE\u5F71\u3017\u3002",
  jsrgpingrong: "\u5E73\u620E",
  jsrgpingrong_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u540D\u89D2\u8272\u7684\u201C\u730E\u201D\uFF0C\u7136\u540E\u4F60\u4E8E\u6B64\u56DE\u5408\u540E\u6267\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408\u3002\u8BE5\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u82E5\u4F60\u4E8E\u6B64\u56DE\u5408\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  jsrg_nanhualaoxian: "\u8D77\u5357\u534E\u8001\u4ED9",
  jsrg_nanhualaoxian_prefix: "\u8D77",
  jsrgshoushu: "\u6388\u672F",
  jsrgshoushu_info: "\u9501\u5B9A\u6280\u3002\u2460\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u82E5\u573A\u4E0A\u6CA1\u6709\u3010\u592A\u5E73\u8981\u672F\u3011\uFF0C\u4F60\u53EF\u4EE5\u4ECE\u6E38\u620F\u5916\u5C06\u3010\u592A\u5E73\u8981\u672F\u3011\u7F6E\u4E8E\u4E00\u540D\u89D2\u8272\u7684\u88C5\u5907\u533A\u5185\u3002\u2461\u5F53\u3010\u592A\u5E73\u8981\u672F\u3011\u79BB\u5F00\u4E00\u540D\u89D2\u8272\u7684\u88C5\u5907\u533A\u540E\uFF0C\u4F60\u4EE4\u6B64\u724C\u9500\u6BC1\u3002",
  jsrgxundao: "\u5BFB\u9053",
  jsrgxundao_info: "\u5F53\u4F60\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u81F3\u591A\u4E24\u540D\u89D2\u8272\u4F9D\u6B21\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u4E00\u5F20\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u4E14\u4F4D\u4E8E\u5F03\u724C\u5806\u4E2D\u7684\u724C\u4EE3\u66FF\u6B64\u5224\u5B9A\u724C\u3002",
  jsrglinghua: "\u7075\u5316",
  jsrglinghua_info: "\u2460\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6267\u884C\u76EE\u6807\u89D2\u8272\u4E3A\u4F60\u7684\u3010\u95EA\u7535\u3011\u6548\u679C\u3002\u82E5\u4F60\u672A\u56E0\u6B64\u53D7\u5230\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u2461\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6267\u884C\u76EE\u6807\u89D2\u8272\u4E3A\u4F60\u4E14\u5224\u5B9A\u6548\u679C\u53CD\u8F6C\u7684\u3010\u95EA\u7535\u3011\u6548\u679C\u3002\u82E5\u4F60\u672A\u56E0\u6B64\u53D7\u5230\u4F24\u5BB3\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3\u3002",
  sbyingmen: "\u76C8\u95E8",
  sbyingmen_info: "\u9501\u5B9A\u6280\u3002\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u6B66\u5C06\u724C\u5806\u4E2D\u968F\u673A\u56DB\u5F20\u6B66\u5C06\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u8BBF\u5BA2\u201D\u3002\u2461\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u9009\u62E9\u662F\u5426\u79FB\u53BB\u4EFB\u610F\u5F20\u201D\u8BBF\u5BA2\u201C\uFF0C\u7136\u540E\u82E5\u4F60\u7684\u201C\u8BBF\u5BA2\u201D\u6570\u5C0F\u4E8E4\uFF0C\u4F60\u968F\u673A\u4ECE\u6B66\u5C06\u724C\u5806\u4E2D\u5C06\u201C\u8BBF\u5BA2\u201D\u8865\u81F3\u56DB\u5F20\u3002",
  sbpingjian: "\u8BC4\u9274",
  sbpingjian_info: "\u4F60\u53EF\u4EE5\u4E8E\u6EE1\u8DB3\u4F60\u201C\u8BBF\u5BA2\u201D\u4E0A\u7684\u4E00\u4E2A\u65E0\u6280\u80FD\u6807\u7B7E\u6216\u4EC5\u6709\u9501\u5B9A\u6280\u6807\u7B7E\u7684\u6280\u80FD\u6761\u4EF6\u7684\u65F6\u673A\u53D1\u52A8\u6B64\u6280\u80FD\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u79FB\u53BB\u4E00\u5F20\u201C\u8BBF\u5BA2\u201D\u3002\u82E5\u79FB\u53BB\u7684\u662F\u672C\u6B21\u53D1\u52A8\u6280\u80FD\u7684\u201C\u8BBF\u5BA2\u201D\uFF0C\u5219\u4F60\u4E8E\u6B64\u6280\u80FD\u7ED3\u7B97\u7ED3\u675F\u65F6\u6478\u4E00\u5F20\u724C\u3002",
  //江山如故·承
  jsrg_sunce: "\u68A6\u5B59\u7B56",
  jsrg_sunce_prefix: "\u68A6",
  jsrgduxing: "\u72EC\u884C",
  jsrgduxing_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u53EF\u4EE5\u6307\u5B9A\u4EFB\u610F\u540D\u76EE\u6807\u89D2\u8272\u7684\u3010\u51B3\u6597\u3011\uFF0C\u4E14\u4F60\u4E0E\u6240\u6709\u76EE\u6807\u89D2\u8272\u7684\u7EA2\u8272\u624B\u724C\u5747\u89C6\u4E3A\u3010\u6740\u3011\u76F4\u5230\u6B64\u724C\u7ED3\u7B97\u7ED3\u675F\u3002",
  jsrgzhiheng: "\u7318\u6A2A",
  jsrgzhiheng_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u56E0\u6267\u884C\u724C\u7684\u6548\u679C\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u5176\u4E8E\u6B64\u56DE\u5408\u54CD\u5E94\u8FC7\u4F60\u4F7F\u7528\u8FC7\u7684\u724C\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
  jsrgzhasi: "\u8BC8\u6B7B",
  jsrgzhasi_info: "\u9650\u5B9A\u6280\u3002\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u503C\u4E0D\u5C0F\u4E8E\u4F60\u7684\u4F53\u529B\u503C\u7684\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u7136\u540E\u5931\u53BB\u3016\u7318\u6A2A\u3017\u5E76\u83B7\u5F97\u3016\u5236\u8861\u3017\u3002\u7136\u540E\u4F60\u4E0D\u8BA1\u5165\u8DDD\u79BB\u548C\u5EA7\u6B21\u8BA1\u7B97\u76F4\u5230\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u540E\u6216\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\u3002",
  jsrgbashi: "\u9738\u4E16",
  jsrgbashi_info: "\u4E3B\u516C\u6280\uFF0C\u6BCF\u56DE\u5408\u9650\u56DB\u6B21\uFF0C\u5F53\u4F60\u9700\u8981\u6253\u51FA\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u4ED6\u5434\u52BF\u529B\u89D2\u8272\u9009\u62E9\u662F\u5426\u6253\u51FA\u4E00\u5F20\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u3002\u82E5\u6709\u89D2\u8272\u54CD\u5E94\uFF0C\u5219\u89C6\u4E3A\u4F60\u6253\u51FA\u4E86\u4E00\u5F20\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u3002",
  jsrg_xuyou: "\u627F\u8BB8\u6538",
  jsrg_xuyou_prefix: "\u627F",
  jsrglipan: "\u79BB\u53DB",
  jsrglipan_info: "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u53D8\u66F4\u52BF\u529B\uFF0C\u7136\u540E\u6478X\u5F20\u724C\u5E76\u6267\u884C\u4E00\u4E2A\u989D\u5916\u7684\u51FA\u724C\u9636\u6BB5\u3002\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u6240\u6709\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u89D2\u8272\u4F9D\u6B21\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u5F53\u3010\u51B3\u6597\u3011\u5BF9\u4F60\u4F7F\u7528\uFF08X\u4E3A\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u5176\u4ED6\u89D2\u8272\u6570\uFF09\u3002",
  jsrgqingxi: "\u8F7B\u88AD",
  jsrgqingxi_info: "\u7FA4\u52BF\u529B\u6280\u3002\u51FA\u724C\u9636\u6BB5\u6BCF\u540D\u89D2\u8272\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u624B\u724C\u6570\u5C0F\u4E8E\u4F60\u7684\u89D2\u8272\uFF0C\u4F60\u5C06\u624B\u724C\u6570\u5F03\u7F6E\u81F3\u4E0E\u5176\u76F8\u540C\uFF0C\u7136\u540E\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u523A\u3010\u6740\u3011\u3002",
  jsrgjinmie: "\u70EC\u706D",
  jsrgjinmie_info: "\u9B4F\u52BF\u529B\u6280\u3002\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u89D2\u8272\uFF0C\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u706B\u3010\u6740\u3011\u3002\u5F53\u6B64\u724C\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u5C06\u5176\u624B\u724C\u6570\u5F03\u7F6E\u81F3\u4E0E\u4F60\u76F8\u540C\u3002",
  jsrg_lvbu: "\u627F\u5415\u5E03",
  jsrg_lvbu_prefix: "\u627F",
  jsrgwuchang: "\u65E0\u5E38",
  jsrgwuchang_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u83B7\u5F97\u5176\u4ED6\u89D2\u8272\u7684\u724C\u540E\uFF0C\u4F60\u53D8\u66F4\u52BF\u529B\u4E3A\u4E0E\u5176\u76F8\u540C\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\u5BF9\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u76EE\u6807\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\uFF0C\u7136\u540E\u53D8\u66F4\u52BF\u529B\u4E3A\u7FA4\u3002",
  jsrgqingjiao: "\u8F7B\u72E1",
  jsrgqingjiao_info: `\u7FA4\u52BF\u529B\u6280\u3002\u51FA\u724C\u9636\u6BB5\u5404\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u5F53${get.poptip("tuixinzhifu")}/${get.poptip("chenghuodajie")}\u5BF9\u4E00\u540D\u624B\u724C\u6570\u5927\u4E8E/\u5C0F\u4E8E\u4F60\u7684\u89D2\u8272\u4F7F\u7528\u3002`,
  jsrgchengxu: "\u4E58\u865A",
  jsrgchengxu_info: "\u8700\u52BF\u529B\u6280\u3002\u4E0E\u4F60\u52BF\u529B\u76F8\u540C\u7684\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u54CD\u5E94\u4F60\u4F7F\u7528\u7684\u724C\u3002",
  jsrg_zhanghe: "\u627F\u5F20\u90C3",
  jsrg_zhanghe_prefix: "\u627F",
  jsrgqiongtu: "\u7A77\u9014",
  jsrgqiongtu_info: "\u7FA4\u52BF\u529B\u6280\u3002\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u3002\u82E5\u6B64\u724C\u751F\u6548\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF0C\u5426\u5219\u4F60\u53D8\u66F4\u52BF\u529B\u4E3A\u9B4F\u5E76\u83B7\u5F97\u6240\u6709\u201C\u7A77\u9014\u201D\u724C\u3002",
  jsrgxianzhu: "\u5148\u8457",
  jsrgxianzhu_info: "\u9B4F\u52BF\u529B\u6280\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C\u5F53\u65E0\u6B21\u6570\u9650\u5236\u7684\u3010\u6740\u3011\u4F7F\u7528\u3002\u5F53\u6B64\u724C\u5BF9\u552F\u4E00\u76EE\u6807\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u89C6\u4E3A\u5BF9\u8BE5\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u6B64\u666E\u901A\u9526\u56CA\u724C\u3002",
  jsrg_zoushi: "\u627F\u90B9\u6C0F",
  jsrg_zoushi_prefix: "\u627F",
  jsrgguyin: "\u5B64\u541F",
  jsrgguyin_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\uFF0C\u4E14\u4EE4\u6240\u6709\u5176\u4ED6\u7537\u6027\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u7FFB\u9762\u3002\u7136\u540E\u4F60\u548C\u6240\u6709\u80CC\u9762\u671D\u4E0A\u7684\u89D2\u8272\u8F6E\u6D41\u5404\u6478\u4E00\u5F20\u724C\uFF0C\u76F4\u5230\u4F60\u4EEC\u7D2F\u8BA1\u4EE5\u6B64\u6CD5\u5F97\u5230X\u5F20\u724C\uFF08X\u4E3A\u573A\u4E0A\u5B58\u6D3B\u89D2\u8272\u4E0E\u6B7B\u4EA1\u89D2\u8272\u4E2D\u7537\u6027\u89D2\u8272\u6570\uFF09\u3002",
  jsrgzhangdeng: "\u5E10\u706F",
  jsrgzhangdeng_info: "\u2460\u5F53\u4E00\u540D\u6B66\u5C06\u724C\u80CC\u9762\u671D\u4E0A\u7684\u89D2\u8272\u9700\u8981\u4F7F\u7528\u3010\u9152\u3011\u65F6\uFF0C\u82E5\u4F60\u7684\u6B66\u5C06\u724C\u80CC\u9762\u671D\u4E0A\uFF0C\u5176\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E4B\u3002\u2461\u5F53\u4E00\u540D\u89D2\u8272\u4E8E\u4E00\u56DE\u5408\u7B2C\u4E8C\u6B21\u53D1\u52A8\u3016\u5E10\u706F\u2460\u3017\u65F6\uFF0C\u4F60\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\u81F3\u6B63\u9762\u671D\u4E0A\u3002",
  jsrg_guanyu: "\u627F\u5173\u7FBD",
  jsrg_guanyu_prefix: "\u627F",
  jsrgguanjue: "\u51A0\u7EDD",
  jsrgguanjue_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u6709\u82B1\u8272\u7684\u724C\u65F6\uFF0C\u4F60\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u4E8E\u6B64\u56DE\u5408\u5185\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u8BE5\u82B1\u8272\u7684\u724C\u3002",
  jsrgnianen: "\u5FF5\u6069",
  jsrgnianen_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u5F53\u4EFB\u610F\u57FA\u672C\u724C\u4F7F\u7528\u6216\u6253\u51FA\uFF0C\u7136\u540E\u82E5\u6B64\u724C\u4E0D\u4E3A\u7EA2\u8272\u6216\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u6216\u6253\u51FA\u7684\u724C\u4E0D\u4E3A\u666E\u901A\u3010\u6740\u3011\uFF0C\u5219\u76F4\u5230\u6B64\u56DE\u5408\u7ED3\u675F\uFF0C\u8BE5\u6280\u80FD\u5931\u6548\u4E14\u4F60\u89C6\u4E3A\u62E5\u6709\u3016\u9A6C\u672F\u3017\u3002",
  jsrg_chendeng: "\u627F\u9648\u767B",
  jsrg_chendeng_prefix: "\u627F",
  jsrglunshi: "\u8BBA\u52BF",
  jsrglunshi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u7B49\u540C\u4E8E\u5176\u653B\u51FB\u8303\u56F4\u5185\u89D2\u8272\u6570\u7684\u724C\uFF08\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09\uFF0C\u7136\u540E\u5176\u5F03\u7F6E\u7B49\u540C\u4E8E\u653B\u51FB\u8303\u56F4\u5185\u542B\u6709\u5176\u7684\u89D2\u8272\u6570\u7684\u724C\u3002",
  jsrgguitu: "\u8BE1\u56FE",
  jsrgguitu_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EA4\u6362\u573A\u4E0A\u7684\u4E24\u5F20\u6B66\u5668\u724C\uFF0C\u7136\u540E\u653B\u51FB\u8303\u56F4\u4EE5\u6B64\u6CD5\u51CF\u5C11\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  jsrg_zhenji: "\u627F\u7504\u5B93",
  jsrg_zhenji_prefix: "\u627F",
  jsrgjixiang: "\u6D4E\u4E61",
  jsrgjixiang_info: "\u56DE\u5408\u5185\u6BCF\u79CD\u724C\u540D\u9650\u4E00\u6B21\u3002\u5F53\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9700\u8981\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u57FA\u672C\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u4EE4\u5176\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E4B\uFF0C\u7136\u540E\u4F60\u6478\u4E00\u5F20\u724C\u5E76\u4EE4\u3016\u79F0\u8D24\u3017\u4E8E\u6B64\u9636\u6BB5\u53EF\u53D1\u52A8\u6B21\u6570\u4E0A\u9650+1\u3002",
  jsrgchengxian: "\u79F0\u8D24",
  jsrgchengxian_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4E00\u5F20\u672C\u56DE\u5408\u672A\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7\u7684\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\uFF08\u6B64\u8F6C\u5316\u724C\u987B\u4E0E\u4EE5\u6B64\u6CD5\u8F6C\u5316\u7684\u624B\u724C\u7684\u5408\u6CD5\u76EE\u6807\u6570\u76F8\u540C\uFF09\u3002",
  jsrg_zhangliao: "\u627F\u5F20\u8FBD",
  jsrg_zhangliao_prefix: "\u627F",
  jsrgzhengbing: "\u6574\u5175",
  jsrgzhengbing_info: "\u7FA4\u52BF\u529B\u6280\u3002\u51FA\u724C\u9636\u6BB5\u9650\u4E09\u6B21\u3002\u4F60\u53EF\u4EE5\u91CD\u94F8\u4E00\u5F20\u724C\uFF0C\u82E5\u6B64\u724C\u4E3A\uFF1A\u3010\u6740\u3011\uFF0C\u4F60\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+2\uFF1B\u3010\u95EA\u3011\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\uFF1B\u3010\u6843\u3011\uFF0C\u4F60\u53D8\u66F4\u52BF\u529B\u4E3A\u9B4F\u3002",
  jsrgtuwei: "\u7A81\u56F4",
  jsrgtuwei_info: "\u9B4F\u52BF\u529B\u6280\u3002\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u653B\u51FB\u8303\u56F4\u5185\u4EFB\u610F\u540D\u89D2\u8272\u5404\u4E00\u5F20\u724C\u3002\u7136\u540E\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u8FD9\u4E9B\u89D2\u8272\u4E2D\u672A\u4E8E\u672C\u56DE\u5408\u53D7\u5230\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u4F9D\u6B21\u83B7\u5F97\u4F60\u7684\u4E00\u5F20\u724C\u3002",
  jsrg_xugong: "\u627F\u8BB8\u8D21",
  jsrg_xugong_prefix: "\u627F",
  jsrgbiaozhao: "\u8868\u53EC",
  jsrgbiaozhao_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u65F6\u6216\u4F60\u8FDB\u5165\u6FD2\u6B7B\u65F6\uFF0C\u5176\u4EE5\u5916\u7684\u89D2\u8272\u5BF9\u5176\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236\uFF0C\u4E14\u5176\u5BF9\u4F60\u4F7F\u7528\u7684\u724C\u9020\u6210\u7684\u4F24\u5BB3+1\u3002",
  jsrgyechou: "\u4E1A\u4EC7",
  jsrgyechou_info: "\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A\u5F53\u5176\u53D7\u5230\u4F24\u5BB3\u503C\u4E0D\u5C0F\u4E8E\u5176\u4F53\u529B\u503C\u7684\u4F24\u5BB3\u65F6\uFF0C\u5176\u4EE4\u6B64\u4F24\u5BB3\u7FFB\u500D\u3002",
  jsrg_chunyuqiong: "\u627F\u6DF3\u4E8E\u743C",
  jsrg_chunyuqiong_prefix: "\u627F",
  jsrgcangchu: "\u4ED3\u50A8",
  jsrgcangchu_info: "\u4E00\u540D\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u81F3\u591AX\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\uFF0C\u82E5X\u5927\u4E8E\u5B58\u6D3B\u89D2\u8272\u6570\uFF0C\u5219\u6539\u4E3A\u5404\u6478\u4E24\u5F20\u724C\uFF08X\u4E3A\u4F60\u4E8E\u6B64\u56DE\u5408\u5F97\u5230\u7684\u724C\u6570\uFF09\u3002",
  jsrgshishou: "\u5931\u5B88",
  jsrgshishou_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u4F7F\u7528\u3010\u9152\u3011\u65F6\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u672C\u56DE\u5408\u4E0D\u80FD\u518D\u4F7F\u7528\u724C\u3002\u2461\u5F53\u4F60\u53D7\u5230\u706B\u7130\u4F24\u5BB3\u540E\uFF0C\u4F60\u4EE4\u3016\u4ED3\u50A8\u3017\u5931\u6548\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u7ED3\u675F\u540E\u3002",
  //江山如故·转
  ying: "\u5F71",
  ying_info: "\u5F53\u6B64\u724C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u7CFB\u7EDF\u5C06\u6B64\u724C\u79FB\u51FA\u6E38\u620F\u3002",
  jsrg_guojia: "\u68A6\u90ED\u5609",
  jsrg_guojia_prefix: "\u68A6",
  jsrgqingzi: "\u8F7B\u8F8E",
  jsrgqingzi_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\u91CC\u7684\u5404\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4EE4\u8FD9\u4E9B\u89D2\u8272\u83B7\u5F97\u3016\u795E\u901F\u3017\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u3002",
  jsrgdingce: "\u5B9A\u7B56",
  jsrgdingce_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u4F9D\u6B21\u5F03\u7F6E\u4F60\u4E0E\u4F24\u5BB3\u6765\u6E90\u7684\u5404\u4E00\u5F20\u624B\u724C\u3002\u82E5\u8FD9\u4E24\u5F20\u724C\u989C\u8272\u76F8\u540C\uFF0C\u4F60\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6D1E\u70DB\u5148\u673A\u3011\u3002",
  jsrgzhenfeng: "\u9488\u950B",
  jsrgzhenfeng_info: "\u51FA\u724C\u9636\u6BB5\u6BCF\u79CD\u7C7B\u522B\u5404\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u5B58\u6D3B\u89D2\u8272\u7684\u6280\u80FD\u63CF\u8FF0\u4E2D\u5305\u542B\u7684\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\uFF08\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF09\u3002\u5F53\u6B64\u724C\u5BF9\u6280\u80FD\u63CF\u8FF0\u4E2D\u5305\u542B\u6B64\u724C\u7684\u89D2\u8272\u751F\u6548\u65F6\uFF0C\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  jsrg_zhangfei: "\u8F6C\u5F20\u98DE",
  jsrg_zhangfei_prefix: "\u8F6C",
  jsrgbaohe: "\u66B4\u559D",
  jsrgbaohe_info: "\u4E00\u540D\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u89C6\u4E3A\u4F60\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u5305\u542B\u5176\u7684\u6240\u6709\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002\u5F53\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u724C\u54CD\u5E94\u6B64\u3010\u6740\u3011\u540E\uFF0C\u6B64\u3010\u6740\u3011\u5BF9\u540E\u7EED\u76EE\u6807\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3+1\u3002",
  jsrgxushi: "\u865A\u52BF",
  jsrgxushi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u4EFB\u610F\u540D\u89D2\u8272\u5404\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u4E24\u500D\u6570\u91CF\u7684\u3010\u5F71\u3011\u3002",
  jsrg_machao: "\u8F6C\u9A6C\u8D85",
  jsrg_machao_prefix: "\u8F6C",
  jsrgzhuiming: "\u8FFD\u547D",
  jsrgzhuiming_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u58F0\u660E\u4E00\u79CD\u989C\u8272\u5E76\u4EE4\u76EE\u6807\u89D2\u8272\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u5C55\u793A\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u989C\u8272\u4E0E\u4F60\u58F0\u660E\u7684\u989C\u8272\u76F8\u540C\uFF0C\u5219\u6B64\u3010\u6740\u3011\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\u3001\u4E0D\u53EF\u88AB\u54CD\u5E94\u4E14\u4F24\u5BB3+1\u3002",
  jsrg_lougui: "\u8F6C\u5A04\u572D",
  jsrg_lougui_prefix: "\u8F6C",
  jsrgshacheng: "\u6C99\u57CE",
  jsrgshacheng_info: "\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u724C\u5806\u9876\u7684\u4E24\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u57CE\u201D\u3002\u2461\u5F53\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u5F20\u201C\u57CE\u201D\uFF0C\u4EE4\u6B64\u724C\u7684\u5176\u4E2D\u4E00\u540D\u76EE\u6807\u89D2\u8272\u6478X\u5F20\u724C\uFF08X\u4E3A\u8BE5\u89D2\u8272\u672C\u56DE\u5408\u5931\u53BB\u8FC7\u7684\u724C\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
  jsrgninghan: "\u51DD\u5BD2",
  jsrgninghan_info: "\u9501\u5B9A\u6280\u3002\u2460\u6240\u6709\u89D2\u8272\u624B\u724C\u4E2D\u7684\u2663\u3010\u6740\u3011\u5747\u89C6\u4E3A\u51B0\u3010\u6740\u3011\u3002\u2461\u5F53\u4E00\u540D\u89D2\u8272\u53D7\u5230\u51B0\u51BB\u4F24\u5BB3\u540E\uFF0C\u4F60\u5C06\u9020\u6210\u6B64\u4F24\u5BB3\u7684\u724C\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u7F6E\u5165\u201C\u57CE\u201D\u3002",
  jsrg_zhangren: "\u8F6C\u5F20\u4EFB",
  jsrg_zhangren_prefix: "\u8F6C",
  jsrgfuni: "\u4F0F\u533F",
  jsrgfuni_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u653B\u51FB\u8303\u56F4\u7EC8\u503C\u4E3A0\u3002\u2461\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u4EFB\u610F\u540D\u89D2\u8272\u83B7\u5F97\u5171\u8BA1X\u5F20\u3010\u5F71\u3011\uFF08X\u4E3A\u5B58\u6D3B\u89D2\u8272\u6570\u7684\u4E00\u534A\uFF0C\u5411\u4E0A\u53D6\u6574\uFF09\u3002\u2462\u5F53\u6709\u724C\u8FDB\u5165\u5F03\u724C\u5806\u540E\uFF0C\u82E5\u5176\u4E2D\u6709\u3010\u5F71\u3011\uFF0C\u4F60\u4E8E\u672C\u56DE\u5408\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u4E0D\u80FD\u88AB\u54CD\u5E94\u3002",
  jsrgchuanxin: "\u7A7F\u5FC3",
  jsrgchuanxin_info: "\u4E00\u540D\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u5F53\u3010\u6740\u3011\u4F7F\u7528\u3002\u5F53\u4E00\u540D\u89D2\u8272\u53D7\u5230\u6E20\u9053\u4E3A\u6B64\u3010\u6740\u3011\u7684\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+Y\uFF08Y\u4E3A\u5176\u672C\u56DE\u5408\u56DE\u590D\u8FC7\u7684\u4F53\u529B\u503C\uFF09\u3002",
  jsrg_huangzhong: "\u8F6C\u9EC4\u5FE0",
  jsrg_huangzhong_prefix: "\u8F6C",
  jsrgcuifeng: "\u6467\u950B",
  jsrgcuifeng_info: "\u9650\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u5355\u76EE\u6807\u7684\u4F24\u5BB3\u7C7B\u724C\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\u3002\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u6B64\u724C\u76EE\u6807\u672C\u56DE\u5408\u53D7\u5230\u7684\u4F24\u5BB3\u503C\u4E4B\u548C\u4E0D\u4E3A1\uFF0C\u4F60\u91CD\u7F6E\u6B66\u5C06\u724C\u4E0A\u7684\u6240\u6709\u6280\u80FD\u3002",
  jsrgdengnan: "\u767B\u96BE",
  jsrgdengnan_info: "\u9650\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u975E\u4F24\u5BB3\u7C7B\u666E\u901A\u9526\u56CA\u724C\u3002\u6B64\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u6B64\u724C\u7684\u76EE\u6807\u5747\u4E8E\u6B64\u56DE\u5408\u53D7\u5230\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u91CD\u7F6E\u6B66\u5C06\u724C\u4E0A\u7684\u6240\u6709\u6280\u80FD\u3002",
  jsrg_xiahourong: "\u8F6C\u590F\u4FAF\u8363",
  jsrg_xiahourong_prefix: "\u8F6C",
  jsrgfenjian: "\u594B\u5251",
  jsrgfenjian_info: "\u6BCF\u56DE\u5408\u5404\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u9700\u8981\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u51B3\u6597\u3011\u6216\u3010\u6843\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4F60\u672C\u56DE\u5408\u53D7\u5230\u7684\u4F24\u5BB3+1\uFF0C\u89C6\u4E3A\u4F7F\u7528\u4E4B\u3002",
  jsrg_sunshangxiang: "\u8F6C\u5B59\u5C1A\u9999",
  jsrg_sunshangxiang_prefix: "\u8F6C",
  jsrgguiji: "\u95FA\u5FCC",
  jsrgguiji_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u624B\u724C\u6570\u5C0F\u4E8E\u4F60\u7684\u7537\u6027\u89D2\u8272\u4EA4\u6362\u624B\u724C\u3002\u7136\u540E\u5176\u4E0B\u4E2A\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u5176\u4EA4\u6362\u624B\u724C\u3002",
  jsrgjiaohao: "\u9A84\u8C6A",
  jsrgjiaohao_info: "\u2460\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u5176\u53EF\u4EE5\u5C06\u624B\u724C\u4E2D\u7684\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u4F60\u7684\u88C5\u5907\u533A\u3002\u2461\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u83B7\u5F97X\u5F20\u3010\u5F71\u3011\uFF08X\u4E3A\u4F60\u7A7A\u7F6E\u88C5\u5907\u680F\u6570\u7684\u4E00\u534A\uFF0C\u5411\u4E0A\u53D6\u6574\uFF09\u3002",
  jsrg_pangtong: "\u8F6C\u5E9E\u7EDF",
  jsrg_pangtong_prefix: "\u8F6C",
  jsrgmanjuan: "\u6F2B\u5377",
  jsrgmanjuan_info: "\u82E5\u4F60\u6CA1\u6709\u624B\u724C\uFF0C\u4F60\u53EF\u4EE5\u5982\u624B\u724C\u822C\u4F7F\u7528\u6216\u6253\u51FA\u4E8E\u672C\u56DE\u5408\u8FDB\u5165\u5F03\u724C\u5806\u7684\u724C\uFF08\u6BCF\u79CD\u70B9\u6570\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF09\u3002",
  jsrgyangming: "\u517B\u540D",
  jsrgyangming_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u89D2\u8272\u62FC\u70B9\uFF0C\u82E5\u5176\uFF1A\u6CA1\u8D62\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u5176\u91CD\u590D\u6B64\u6D41\u7A0B\uFF1B\u8D62\uFF0C\u5176\u6478X\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF08X\u4E3A\u5176\u6B64\u9636\u6BB5\u6CA1\u8D62\u7684\u6B21\u6570\uFF09\u3002",
  jsrg_hansui: "\u8F6C\u97E9\u9042",
  jsrg_hansui_prefix: "\u8F6C",
  jsrgniluan: "\u9006\u4E71",
  jsrgniluan_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4EFB\u610F\u9879\uFF1A1.\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u5BF9\u4E00\u540D\u672A\u5BF9\u4F60\u9020\u6210\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B2.\u4EE4\u4E00\u540D\u5BF9\u4F60\u9020\u6210\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u6478\u4E24\u5F20\u724C\u3002",
  jsrghuchou: "\u4E92\u96E0",
  jsrghuchou_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u5BF9\u6700\u540E\u5BF9\u4F60\u4F7F\u7528\u4F24\u5BB3\u7C7B\u724C\u7684\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
  jsrgjiemeng: "\u7686\u76DF",
  jsrgjiemeng_info: "\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u6240\u6709\u7FA4\u52BF\u529B\u89D2\u8272\u81F3\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-X\uFF08X\u4E3A\u7FA4\u52BF\u529B\u89D2\u8272\u6570\uFF09\u3002",
  jsrg_zhangchu: "\u8F6C\u5F20\u695A",
  jsrg_zhangchu_prefix: "\u8F6C",
  jsrghuozhong: "\u60D1\u4F17",
  jsrghuozhong_info: "\u6240\u6709\u89D2\u8272\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u5176\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u975E\u9526\u56CA\u724C\u5F53\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u7F6E\u4E8E\u5176\u5224\u5B9A\u533A\uFF0C\u7136\u540E\u4EE4\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  jsrgrihui: "\u65E5\u5F57",
  jsrgrihui_info: "\u2460\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5224\u5B9A\u533A\u6709\u724C\u7684\u5176\u4ED6\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002\u2461\u4F60\u4E8E\u4E00\u56DE\u5408\u5185\u5BF9\u5224\u5B9A\u533A\u6CA1\u6709\u724C\u7684\u89D2\u8272\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u3010\u6740\u3011\u65E0\u4EFB\u4F55\u6B21\u6570\u9650\u5236\u3002",
  jsrg_xiahouen: "\u8F6C\u590F\u4FAF\u6069",
  jsrg_xiahouen_prefix: "\u8F6C",
  jsrghujian: "\u62A4\u5251",
  jsrghujian_info: "\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u4ECE\u6E38\u620F\u5916\u83B7\u5F97\u4E00\u5F20\u3010\u8D64\u8840\u9752\u950B\u3011\u3002\u2461\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u6B64\u56DE\u5408\u6700\u540E\u4E00\u540D\u4F7F\u7528\u6216\u6253\u51FA\u724C\u7684\u89D2\u8272\u53EF\u4EE5\u83B7\u5F97\u5F03\u724C\u5806\u4E2D\u7684\u3010\u8D64\u8840\u9752\u950B\u3011\u3002",
  jsrgshili: "\u6043\u529B",
  jsrgshili_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u4E2D\u7684\u88C5\u5907\u724C\u5F53\u3010\u51B3\u6597\u3011\u4F7F\u7528\u3002",
  jsrg_fanjiangzhangda: "\u8F6C\u8303\u5F3A\u5F20\u8FBE",
  jsrg_fanjiangzhangda_ab: "\u8F6C\u8303\u7586\u5F20\u8FBE",
  jsrg_fanjiangzhangda_prefix: "\u8F6C",
  jsrgfushan: "\u8D1F\u5C71",
  jsrgfushan_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u6240\u6709\u5176\u4ED6\u89D2\u8272\u53EF\u4EE5\u4F9D\u6B21\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\u5E76\u4EE4\u4F60\u6B64\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u672A\u8FBE\u5230\u4E0A\u9650\u4E14\u6B64\u9636\u6BB5\u4EE5\u6B64\u6CD5\u4EA4\u7ED9\u4F60\u724C\u7684\u89D2\u8272\u5747\u5B58\u6D3B\uFF0C\u4F60\u5931\u53BB2\u70B9\u4F53\u529B\uFF0C\u5426\u5219\u4F60\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\u3002",
  //江山如故·合
  jsrg_zhugeliang: "\u68A6\u8BF8\u845B\u4EAE",
  jsrg_zhugeliang_prefix: "\u68A6",
  jsrgwentian: "\u95EE\u5929",
  jsrgwentian_info: "\u2460\u4F60\u53EF\u4EE5\u5C06\u724C\u5806\u9876\u7684\u724C\u5F53\u3010\u65E0\u61C8\u53EF\u51FB\u3011/\u3010\u706B\u653B\u3011\u4F7F\u7528\uFF0C\u82E5\u6B64\u724C\u4E0D\u4E3A\u9ED1\u8272/\u7EA2\u8272\uFF0C\u3016\u95EE\u5929\u3017\u4E8E\u672C\u8F6E\u5931\u6548\u3002\u2461\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u4F60\u7684\u4E00\u4E2A\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u7684\u4E94\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u5176\u4E2D\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5C06\u5176\u4F59\u724C\u4EE5\u4EFB\u610F\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u9876\u6216\u724C\u5806\u5E95\u3002",
  jsrgchushi: "\u51FA\u5E08",
  jsrgchushi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u82E5\u4F60\u4E0D\u4E3A\u4E3B\u516C\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E3B\u516C\u8BAE\u4E8B\u3002\u82E5\u7ED3\u679C\u4E3A\uFF1A\u7EA2\u8272\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\uFF0C\u82E5\u4F60\u4E0E\u5176\u624B\u724C\u6570\u4E4B\u548C\u5C0F\u4E8E7\uFF0C\u91CD\u590D\u6B64\u6D41\u7A0B\uFF1B\u9ED1\u8272\uFF0C\u5F53\u4F60\u4E8E\u672C\u8F6E\u5185\u9020\u6210\u5C5E\u6027\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
  jsrgyinlve: "\u9690\u7565",
  jsrgyinlve_info: "\u6BCF\u8F6E\u5404\u9650\u4E00\u6B21\u3002\u5F53\u4E00\u540D\u89D2\u8272\u53D7\u5230\u706B\u7130/\u96F7\u7535\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u7136\u540E\u4E8E\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\u6267\u884C\u4E00\u4E2A\u53EA\u6709\u6478\u724C/\u5F03\u724C\u9636\u6BB5\u7684\u56DE\u5408\u3002",
  jsrg_jiangwei: "\u5408\u59DC\u7EF4",
  jsrg_jiangwei_prefix: "\u5408",
  jsrgjinfa: "\u77DC\u4F10",
  jsrgjinfa_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C55\u793A\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4EE4\u6240\u6709\u4F53\u529B\u4E0A\u9650\u4E0D\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u8BAE\u4E8B\u3002\u82E5\u7ED3\u679C\u4E0E\u6B64\u724C\u989C\u8272\uFF1A\u76F8\u540C\uFF0C\u4F60\u4EE4\u5176\u4E2D\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF1B\u4E0D\u540C\uFF0C\u4F60\u83B7\u5F97\u4E24\u5F20\u3010\u5F71\u3011\u3002\u7136\u540E\u82E5\u6CA1\u6709\u5176\u4ED6\u89D2\u8272\u4E0E\u4F60\u610F\u89C1\u76F8\u540C\uFF0C\u4F60\u53EF\u4EE5\u53D8\u66F4\u52BF\u529B\u3002",
  jsrgfumou: "\u590D\u8C0B",
  jsrgfumou_info: "\u9B4F\u52BF\u529B\u6280\u3002\u5F53\u4F60\u8BAE\u4E8B\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4E0E\u4F60\u610F\u89C1\u4E0D\u540C\u7684\u89D2\u8272\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u4E0E\u5176\u610F\u89C1\u989C\u8272\u76F8\u540C\u7684\u724C\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u3010\u5F71\u3011\u5F53\u3010\u51FA\u5176\u4E0D\u610F\u3011\u5BF9\u4E00\u540D\u4E0E\u4F60\u610F\u89C1\u4E0D\u540C\u7684\u89D2\u8272\u4F7F\u7528\u3002",
  jsrgxuanfeng: "\u9009\u950B",
  jsrgxuanfeng_info: "\u8700\u52BF\u529B\u6280\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u3010\u5F71\u3011\u5F53\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u7684\u523A\u3010\u6740\u3011\u4F7F\u7528\u3002",
  jsrg_luxun: "\u5408\u9646\u900A",
  jsrg_luxun_prefix: "\u5408",
  jsrgyoujin: "\u8BF1\u8FDB",
  jsrgyoujin_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u89D2\u8272\u62FC\u70B9\uFF0C\u4F60\u4E0E\u5176\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u70B9\u6570\u5C0F\u4E8E\u81EA\u5DF1\u62FC\u70B9\u724C\u7684\u624B\u724C\uFF0C\u4E14\u8D62\u7684\u89D2\u8272\u89C6\u4E3A\u5BF9\u6CA1\u8D62\u7684\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u3002",
  jsrgdailao: "\u5F85\u52B3",
  jsrgdailao_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u6CA1\u6709\u53EF\u4EE5\u4F7F\u7528\u7684\u624B\u724C\uFF0C\u4F60\u53EF\u4EE5\u5C55\u793A\u6240\u6709\u624B\u724C\u5E76\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u7ED3\u675F\u6B64\u56DE\u5408\u3002",
  jsrgzhubei: "\u9010\u5317",
  jsrgzhubei_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u5BF9\u672C\u56DE\u5408\u53D7\u5230\u8FC7\u4F24\u5BB3\u7684\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002\u2461\u4F60\u5BF9\u672C\u56DE\u5408\u5931\u53BB\u8FC7\u6700\u540E\u624B\u724C\u7684\u89D2\u8272\u4F7F\u7528\u724C\u65E0\u6B21\u6570\u9650\u5236\u3002",
  jsrg_zhaoyun: "\u5408\u8D75\u4E91",
  jsrg_zhaoyun_prefix: "\u5408",
  jsrglonglin: "\u9F99\u4E34",
  jsrglonglin_info: "\u5176\u4ED6\u89D2\u8272\u4E8E\u5176\u51FA\u724C\u9636\u6BB5\u5185\u9996\u6B21\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u4EE4\u6B64\u3010\u6740\u3011\u65E0\u6548\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\uFF0C\u4F60\u4EE5\u6B64\u6CD5\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u5176\u672C\u9636\u6BB5\u4E0D\u80FD\u518D\u4F7F\u7528\u624B\u724C\u3002",
  jsrgzhendan: "\u9547\u80C6",
  jsrgzhendan_info: "\u2460\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u975E\u57FA\u672C\u624B\u724C\u5F53\u4EFB\u610F\u57FA\u672C\u724C\u4F7F\u7528\u6216\u6253\u51FA\u3002\u2461\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\u6216\u6BCF\u8F6E\u7ED3\u675F\u65F6\uFF0C\u4F60\u6478X\u5F20\u724C\u5E76\u4EE4\u8BE5\u6280\u80FD\u672C\u8F6E\u5931\u6548\uFF08X\u4E3A\u672C\u8F6E\u6240\u6709\u89D2\u8272\u6267\u884C\u8FC7\u7684\u56DE\u5408\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
  jsrg_simayi: "\u5408\u53F8\u9A6C\u61FF",
  jsrg_simayi_prefix: "\u5408",
  jsrgyingshi: "\u9E70\u770E",
  jsrgyingshi_info: "\u5F53\u4F60\u7FFB\u9762\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u5E95\u7684\u4E09\u5F20\u724C\uFF08\u82E5\u6B7B\u4EA1\u89D2\u8272\u6570\u5927\u4E8E2\u5219\u6539\u4E3A\u4E94\u5F20\uFF09\uFF0C\u7136\u540E\u5C06\u5176\u4E2D\u4EFB\u610F\u6570\u91CF\u7684\u724C\u4EE5\u4EFB\u610F\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u5176\u4F59\u4EE5\u4EFB\u610F\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u5E95\u3002",
  jsrgtuigu: "\u8715\u9AA8",
  jsrgtuigu_info: "\u2460\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\u5E76\u4EE4\u4F60\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+X\uFF0C\u7136\u540E\u6478X\u5F20\u724C\u5E76\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u89E3\u7532\u5F52\u7530\u3011\uFF08X\u4E3A\u5B58\u6D3B\u89D2\u8272\u6570\u7684\u4E00\u534A\uFF0C\u5411\u4E0B\u53D6\u6574\uFF09\uFF0C\u76EE\u6807\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u4EE5\u6B64\u6CD5\u5F97\u5230\u7684\u724C\u76F4\u5230\u5176\u56DE\u5408\u7ED3\u675F\u3002\u2461\u6BCF\u8F6E\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u8F6E\u672A\u6267\u884C\u8FC7\u56DE\u5408\uFF0C\u5219\u4F60\u6267\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408\u3002\u2462\u5F53\u4F60\u5931\u53BB\u88C5\u5907\u533A\u91CC\u7684\u724C\u540E\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  jsrg_guoxun: "\u5408\u90ED\u5FAA",
  jsrg_guoxun_prefix: "\u5408",
  jsrgeqian: "\u904F\u524D",
  jsrgeqian_info: "\u2460\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u84C4\u8C0B\u4EFB\u610F\u6B21\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6216\u84C4\u8C0B\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6B64\u724C\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\u5E76\u83B7\u5F97\u76EE\u6807\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u53EF\u4EE5\u4EE4\u4F60\u672C\u56DE\u5408\u81F3\u5176\u7684\u8DDD\u79BB+2\u3002",
  jsrgfusha: "\u4F0F\u6740",
  jsrgfusha_info: "\u9650\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u653B\u51FB\u8303\u56F4\u5185\u4EC5\u6709\u4E00\u540D\u89D2\u8272\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u5176\u9020\u6210X\u70B9\u4F24\u5BB3\uFF08X\u4E3A\u4F60\u7684\u653B\u51FB\u8303\u56F4\uFF0C\u81F3\u591A\u4E3A\u6E38\u620F\u4EBA\u6570\uFF09\u3002",
  jsrg_sunlubansunluyu: "\u5408\u5927\u5C0F\u864E",
  jsrg_sunlubansunluyu_prefix: "\u5408",
  jsrgdaimou: "\u6B86\u8C0B",
  jsrgdaimou_info: "\u6BCF\u56DE\u5408\u5404\u9650\u4E00\u6B21\u3002\u5F53\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u5176\u4ED6\u89D2\u8272/\u4F60\u4E3A\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u7528\u724C\u5806\u9876\u7684\u724C\u84C4\u8C0B/\u4F60\u987B\u5F03\u7F6E\u4F60\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u84C4\u8C0B\u724C\u3002",
  jsrgfangjie: "\u82B3\u6D01",
  jsrgfangjie_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u6CA1\u6709\u84C4\u8C0B\u724C\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u5426\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4F60\u533A\u57DF\u91CC\u7684\u4EFB\u610F\u5F20\u84C4\u8C0B\u724C\u5E76\u5931\u53BB\u3016\u82B3\u6D01\u3017\u3002",
  jsrg_caofang: "\u5408\u66F9\u82B3",
  jsrg_caofang_prefix: "\u5408",
  jsrgzhaotu: "\u8BCF\u56FE",
  jsrgzhaotu_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272\u975E\u9526\u56CA\u724C\u5F53\u3010\u4E50\u4E0D\u601D\u8700\u3011\u4F7F\u7528\uFF0C\u7136\u540E\u5F53\u524D\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u76EE\u6807\u6267\u884C\u4E00\u4E2A\u624B\u724C\u4E0A\u9650-2\u7684\u989D\u5916\u56DE\u5408\u3002",
  jsrgjingju: "\u60CA\u60E7",
  jsrgjingju_info: "\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u4EFB\u610F\u4E00\u79CD\u57FA\u672C\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u5176\u4ED6\u89D2\u8272\u5224\u5B9A\u533A\u91CC\u7684\u4E00\u5F20\u724C\u79FB\u52A8\u81F3\u4F60\u7684\u5224\u5B9A\u533A\uFF0C\u89C6\u4E3A\u4F60\u4F7F\u7528\u4E4B\u3002",
  jsrgweizhui: "\u5371\u5760",
  jsrgweizhui_info: "\u4E3B\u516C\u6280\u3002\u5176\u4ED6\u9B4F\u52BF\u529B\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u5176\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u624B\u724C\u5F53\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u5BF9\u4F60\u4F7F\u7528\u3002",
  jsrg_sunjun: "\u5408\u5B59\u5CFB",
  jsrg_sunjun_prefix: "\u5408",
  jsrgyaoyan: "\u9080\u5BB4",
  jsrgyaoyan_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6240\u6709\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u4E8E\u56DE\u5408\u7ED3\u675F\u65F6\u8BAE\u4E8B\uFF0C\u82E5\u8BAE\u4E8B\u7ED3\u679C\u4E3A\uFF1A\u7EA2\u8272\uFF0C\u4F60\u83B7\u5F97\u4EFB\u610F\u540D\u672A\u8BAE\u4E8B\u7684\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C\uFF1B\u9ED1\u8272\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u8BAE\u4E8B\u7684\u89D2\u8272\u9020\u62102\u70B9\u4F24\u5BB3\u3002",
  jsrgbazheng: "\u9738\u653F",
  jsrgbazheng_info: "\u5F53\u4F60\u53C2\u4E0E\u7684\u8BAE\u4E8B\u5C55\u793A\u610F\u89C1\u65F6\uFF0C\u672C\u56DE\u5408\u53D7\u5230\u8FC7\u4F60\u4F24\u5BB3\u7684\u89D2\u8272\u610F\u89C1\u89C6\u4E3A\u4E0E\u4F60\u76F8\u540C\u3002",
  jsrg_liuyong: "\u5408\u5218\u6C38",
  jsrg_liuyong_prefix: "\u5408",
  jsrgdanxin: "\u4E39\u5FC3",
  jsrgdanxin_info: "\u4F60\u53EF\u4EE5\u5C06X\u5F20\u724C\u5F53\u3010\u63A8\u5FC3\u7F6E\u8179\u3011\u4F7F\u7528\uFF08X\u4E3A\u672C\u56DE\u5408\u6B64\u6280\u80FD\u53D1\u52A8\u6B21\u6570\uFF09\uFF0C\u4F60\u5C55\u793A\u4EE5\u6B64\u6CD5\u4EA4\u51FA\u4E0E\u5F97\u5230\u7684\u724C\uFF0C\u4EE5\u6B64\u6CD5\u5F97\u5230\u2665\u724C\u7684\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u81F3\u76EE\u6807\u89D2\u8272\u7684\u8DDD\u79BB+1\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002",
  jsrgfengxiang: "\u5C01\u4E61",
  jsrgfengxiang_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6BCF\u56DE\u5408\u9996\u6B21\u9020\u6210\u6216\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EA4\u6362\u88C5\u5907\u533A\u91CC\u7684\u6240\u6709\u724C\u3002\u82E5\u4F60\u88C5\u5907\u533A\u91CC\u7684\u724C\u56E0\u6B64\u51CF\u5C11\uFF0C\u4F60\u6478\u7B49\u540C\u4E8E\u51CF\u5C11\u724C\u6570\u7684\u724C\u3002",
  jsrg_weiwenzhugezhi: "\u5408\u536B\u6E29\u8BF8\u845B\u76F4",
  jsrg_weiwenzhugezhi_prefix: "\u5408",
  jsrgfuhai: "\u6D6E\u6D77",
  jsrgfuhai_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u4EE4\u6240\u6709\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u540C\u65F6\u5C55\u793A\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u4E00\u4E2A\u65B9\u5411\u5E76\u6478X\u5F20\u724C\uFF08X\u4E3A\u8BE5\u65B9\u5411\u4E0A\u7684\u89D2\u8272\u5C55\u793A\u7684\u70B9\u6570\u8FDE\u7EED\u4E25\u683C\u9012\u589E\u6216\u4E25\u683C\u9012\u51CF\u7684\u724C\u6570\uFF0C\u81F3\u5C11\u4E3A1\uFF09\u3002",
  jsrg_zhangxuan: "\u5408\u5F20\u5AD9",
  jsrg_zhangxuan_prefix: "\u5408",
  jsrgtongli: "\u540C\u793C",
  jsrgtongli_info: "\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u624B\u724C\u4E2D\u7684\u82B1\u8272\u6570\u548C\u4F60\u4E8E\u672C\u9636\u6BB5\u5185\u4F7F\u7528\u8FC7\u7684\u724C\u6570\u76F8\u7B49\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C55\u793A\u6240\u6709\u624B\u724C\uFF0C\u4EE4\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\u3002",
  jsrgshezang: "\u5962\u846C",
  jsrgshezang_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u6216\u4F60\u56DE\u5408\u5185\u7684\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\u56DB\u5F20\u724C\uFF0C\u83B7\u5F97\u5176\u4E2D\u4EFB\u610F\u5F20\u82B1\u8272\u5404\u4E0D\u76F8\u540C\u7684\u724C\u3002",
  jsrg_gaoxiang: "\u5408\u9AD8\u7FD4",
  jsrg_gaoxiang_prefix: "\u5408",
  jsrgchiying: "\u9A70\u5E94",
  jsrgchiying_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u4EE4\u5176\u653B\u51FB\u8303\u56F4\u5185\u7684\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u5F03\u7F6E\u4E00\u5F20\u724C\u3002\u82E5\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u57FA\u672C\u724C\u6570\u4E0D\u5927\u4E8E\u5176\u4F53\u529B\u503C\uFF0C\u5176\u83B7\u5F97\u8FD9\u4E9B\u57FA\u672C\u724C\u3002",
  jsrg_guozhao: "\u5408\u90ED\u7167",
  jsrg_guozhao_prefix: "\u5408",
  jsrgpianchong: "\u504F\u5BA0",
  jsrgpianchong_info: "\u4E00\u540D\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u4E8E\u6B64\u56DE\u5408\u5185\u5931\u53BB\u8FC7\u724C\uFF0C\u4F60\u53EF\u4EE5\u5224\u5B9A\u3002\u82E5\u7ED3\u679C\u4E3A\u7EA2\u8272/\u9ED1\u8272\uFF0C\u4F60\u6478\u6B64\u56DE\u5408\u8FDB\u5165\u5F03\u724C\u5806\u7684\u7EA2\u8272/\u9ED1\u8272\u724C\u6570\u91CF\u7684\u724C\u3002",
  jsrgzunwei: "\u5C0A\u4F4D",
  jsrgzunwei_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5E76\u9009\u62E9\u6267\u884C\u4E00\u9879\uFF0C\u7136\u540E\u79FB\u9664\u8BE5\u9009\u9879\uFF1A1.\u5C06\u624B\u724C\u6570\u6478\u81F3\u4E0E\u8BE5\u89D2\u8272\u76F8\u540C\uFF08\u6700\u591A\u6478\u4E94\u5F20\uFF09\uFF1B2.\u5C06\u5176\u88C5\u5907\u724C\u79FB\u81F3\u4F60\u7684\u88C5\u5907\u533A\uFF0C\u76F4\u5230\u4F60\u88C5\u5907\u533A\u7684\u724C\u6570\u4E0D\u5C11\u4E8E\u5176\uFF1B3.\u5C06\u4F53\u529B\u503C\u56DE\u590D\u81F3\u4E0E\u8BE5\u89D2\u8272\u76F8\u540C\u3002",
  xumou_jsrg: "\u84C4\u8C0B",
  xumou_jsrg_info: "\u201C\u84C4\u8C0B\u201D\u724C\u53EF\u5728\u5224\u5B9A\u533A\u5185\u91CD\u590D\u5B58\u5728\u3002\u5224\u5B9A\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u4F7F\u7528\u6B64\u724C\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\uFF0C\u7136\u540E\u672C\u9636\u6BB5\u4E0D\u80FD\u518D\u4F7F\u7528\u6B64\u724C\u540D\u7684\u724C\uFF1B\u2489\u5C06\u6240\u6709\u7684\u201C\u84C4\u8C0B\u201D\u724C\u7F6E\u5165\u5F03\u724C\u5806\u3002",
  jsrg_yuanshao: "\u68A6\u8881\u7ECD",
  jsrg_yuanshao_prefix: "\u68A6",
  jsrgzhimeng: "\u6267\u76DF",
  jsrgzhimeng_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EAE\u51FA\u724C\u5806\u9876\u7684\uFF38\u5F20\u724C\uFF08\uFF38\u4E3A\u5B58\u6D3B\u89D2\u8272\u6570\uFF09\uFF0C\u7136\u540E\u4EE4\u6240\u6709\u89D2\u8272\u540C\u65F6\u5C55\u793A\u4E00\u5F20\u624B\u724C\u3002\u82E5\u6709\u89D2\u8272\u5C55\u793A\u7684\u624B\u724C\u82B1\u8272\u4E0E\u5176\u4ED6\u89D2\u8272\u5747\u4E0D\u540C\uFF0C\u5219\u8FD9\u4E9B\u89D2\u8272\u4ECE\u4EAE\u51FA\u724C\u4E2D\u83B7\u5F97\u8BE5\u82B1\u8272\u7684\u6240\u6709\u724C\u3002",
  jsrgtianyu: "\u5929\u4E88",
  jsrgtianyu_info: "\u5F53\u4E00\u5F20\u5177\u6709\u201C\u4F24\u5BB3\u201D\u6807\u7B7E\u7684\u724C\u6216\u88C5\u5907\u724C\u88AB\u7F6E\u5165\u5F03\u724C\u5806\u65F6\uFF0C\u82E5\u6B64\u724C\u672C\u56DE\u5408\u5185\u672A\u5904\u4E8E\u8FC7\u4EFB\u4F55\u89D2\u8272\u7684\u624B\u724C\u533A\u6216\u88C5\u5907\u533A\uFF0C\u5219\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E4B\u3002",
  jsrgzhuni: "\u8BDB\u9006",
  jsrgzhuni_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6240\u6709\u89D2\u8272\u540C\u65F6\u9009\u62E9\u4E00\u540D\u9664\u4F60\u4E4B\u5916\u7684\u5176\u4ED6\u89D2\u8272\u3002\u82E5\u6709\u89D2\u8272\u672C\u56DE\u5408\u5185\u88AB\u6307\u5B9A\u8FC7\u7684\u6B21\u6570\u552F\u4E00\u6700\u591A\uFF0C\u5219\u4F60\u672C\u56DE\u5408\u5185\u5BF9\u8BE5\u89D2\u8272\u4F7F\u7528\u724C\u6CA1\u6709\u6B21\u6570\u548C\u8DDD\u79BB\u9650\u5236\u3002",
  jsrghezhi: "\u5408\u5FD7",
  jsrghezhi_info: "\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u9700\u8981\u56E0\u3016\u8BDB\u9006\u3017\u800C\u9009\u62E9\u89D2\u8272\u65F6\uFF0C\u6539\u4E3A\u9009\u62E9\u4F60\u672C\u6B21\u9009\u62E9\u7684\u89D2\u8272\u3002",
  jsrg_caojiewangfu: "\u8870\u66F9\u8282\u738B\u752B",
  jsrg_caojiewangfu_prefix: "\u8870",
  jsrgzonghai: "\u7EB5\u5BB3",
  jsrgzonghai_info: "\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u5F53\u6709\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u9009\u62E9\u81F3\u591A\u4E24\u540D\u89D2\u8272\u3002\u672A\u88AB\u9009\u62E9\u7684\u89D2\u8272\u4E0D\u80FD\u4E8E\u6B64\u6B21\u6FD2\u6B7B\u7ED3\u7B97\u4E2D\u4F7F\u7528\u724C\uFF0C\u4E14\u6B64\u6B21\u6FD2\u6B7B\u72B6\u6001\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u5BF9\u5176\u9009\u62E9\u7684\u89D2\u8272\u5404\u9020\u6210\uFF11\u70B9\u4F24\u5BB3\u3002",
  jsrgjueyin: "\u7EDD\u798B",
  jsrgjueyin_info: "\u5F53\u4F60\u4E8E\u4E00\u56DE\u5408\u5185\u9996\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E09\u5F20\u724C\uFF0C\u7136\u540E\u672C\u56DE\u5408\u5185\u6240\u6709\u89D2\u8272\u53D7\u5230\u7684\u4F24\u5BB3+1\u3002",
  jsrg_songhuanghou: "\u8870\u5B8B\u7687\u540E",
  jsrg_songhuanghou_prefix: "\u8870",
  jsrgzhongzen: "\u4F17\u8C2E",
  jsrgzhongzen_info: "\u9501\u5B9A\u6280\u3002\u2460\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u4EE4\u6240\u6709\u624B\u724C\u6570\u5C0F\u4E8E\u4F60\u7684\u89D2\u8272\u5404\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C\u3002\u2461\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u9636\u6BB5\u5F03\u7F6E\u7684\u2660\u724C\u6570\u5927\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u5F03\u7F6E\u6240\u6709\u724C\u3002",
  jsrgxuchong: "\u865A\u5BA0",
  jsrgxuchong_info: "\u5F53\u4F60\u6210\u4E3A\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u6478\u4E00\u5F20\u724C\uFF1B\u2489\u4EE4\u5F53\u524D\u56DE\u5408\u89D2\u8272\u672C\u56DE\u5408\u7684\u624B\u724C\u4E0A\u9650+2\u3002\u9009\u62E9\u5B8C\u6210\u540E\uFF0C\u4F60\u83B7\u5F97\u4E00\u5F20\u3010\u5F71\u3011\u3002",
  jsrg_zhangjiao: "\u8870\u5F20\u89D2",
  jsrg_zhangjiao_prefix: "\u8870",
  jsrgxiangru: "\u76F8\u6FE1",
  jsrgxiangru_info: "\u5F53\u4E00\u540D\u5DF2\u53D7\u4F24\u7684\u5176\u4ED6\u89D2\u8272\uFF0F\u4F60\u53D7\u5230\u81F4\u547D\u4F24\u5BB3\u65F6\uFF0C\u4F60\uFF0F\u5DF2\u53D7\u4F24\u7684\u5176\u4ED6\u89D2\u8272\u53EF\u4EE5\u4EA4\u7ED9\u4F24\u5BB3\u6765\u6E90\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u9632\u6B62\u6B64\u4F24\u5BB3\u3002",
  jsrgwudao: "\u609F\u9053",
  jsrgwudao_info: `\u89C9\u9192\u6280\u3002\u4E00\u540D\u89D2\u8272\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u82E5\u4F60\u6CA1\u6709\u624B\u724C\uFF0C\u5219\u4F60\u52A0\uFF11\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D\uFF11\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F97${get.poptip("jsrgjinglei")}\u3002`,
  jsrgjinglei: "\u60CA\u96F7",
  jsrgjinglei_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF21\uFF0C\u7136\u540E\u9009\u62E9\u4EFB\u610F\u540D\u624B\u724C\u6570\u4E4B\u548C\u5C0F\u4E8E\uFF21\u7684\u89D2\u8272\uFF0C\u4EE4\u8FD9\u4E9B\u89D2\u8272\u4F9D\u6B21\u5BF9\uFF21\u9020\u6210\uFF11\u70B9\u96F7\u5C5E\u6027\u4F24\u5BB3\u3002",
  jsrg_yangqiu: "\u8870\u9633\u7403",
  jsrg_yangqiu_prefix: "\u8870",
  jsrgsaojian: "\u626B\u5978",
  jsrgsaojian_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u624B\u724C\uFF0C\u7136\u540E\u5C55\u793A\u5176\u4E2D\u7684\u4E00\u5F20\uFF08\u5BF9\u8BE5\u89D2\u8272\u81EA\u5DF1\u4E0D\u53EF\u89C1\uFF09\u3002\u7136\u540E\u8BE5\u89D2\u8272\u91CD\u590D\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u76F4\u5230\u5176\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u4E86\u4E94\u5F20\u724C\uFF0F\u5F03\u7F6E\u4E86\u4F60\u9009\u62E9\u7684\u724C\uFF0F\u6CA1\u6709\u53EF\u5F03\u7F6E\u7684\u624B\u724C\u3002\u82E5\u5176\u5F03\u7F6E\u5B8C\u6210\u540E\u7684\u624B\u724C\u6570\u5927\u4E8E\u4F60\uFF0C\u5219\u4F60\u5931\u53BB\uFF11\u70B9\u4F53\u529B\u3002",
  mbsaojian: "\u626B\u5978",
  mbsaojian_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u624B\u724C\u5E76\u9009\u62E9\u5176\u4E2D\u7684\u4E00\u5F20\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u91CD\u590D\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u76F4\u5230\u5176\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u4E86\u4E94\u5F20\u724C\uFF0F\u5F03\u7F6E\u4E86\u4F60\u9009\u62E9\u7684\u724C\uFF0F\u6CA1\u6709\u53EF\u5F03\u7F6E\u7684\u624B\u724C\u3002",
  jsrg_dongzhuo: "\u8870\u8463\u5353",
  jsrg_dongzhuo_prefix: "\u8870",
  jsrgguanshi: "\u89C2\u52BF",
  jsrgguanshi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u3010\u6740\u3011\u5F53\u4F5C\u3010\u706B\u653B\u3011\u5BF9\u4EFB\u610F\u540D\u89D2\u8272\u4F7F\u7528\u3002\u5F53\u6B64\u3010\u706B\u653B\u3011\u5BF9\u4E00\u540D\u76EE\u6807\u89D2\u8272\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u82E5\u672A\u5BF9\u5176\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u6B64\u724C\u5BF9\u5176\u4F59\u76EE\u6807\u89D2\u8272\u6539\u4E3A\u4EE5\u3010\u51B3\u6597\u3011\u7684\u5F62\u5F0F\u7ED3\u7B97\u3002",
  jsrgcangxiong: "\u85CF\u51F6",
  jsrgcangxiong_info: "\u5F53\u4F60\u56E0\u5F03\u7F6E\u6216\u88AB\u5176\u4ED6\u89D2\u8272\u5F97\u5230\u724C\u800C\u5931\u53BB\u4E00\u5F20\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u7528\u6B64\u724C\u84C4\u8C0B\u3002\u7136\u540E\u82E5\u6B64\u65F6\u5728\u4F60\u7684\u51FA\u724C\u9636\u6BB5\u5185\uFF0C\u5219\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  jsrgjiebing: "\u52AB\u67C4",
  jsrgjiebing_info_identity: `\u89C9\u9192\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u84C4\u8C0B\u724C\u6570\u5927\u4E8E\u4E3B\u516C\u7684\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u52A0\uFF12\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D\uFF12\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F97${get.poptip("jsrgbaowei")}\u3002`,
  jsrgjiebing_info: `\u89C9\u9192\u6280\u3002\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u84C4\u8C0B\u724C\u6570\u5927\u4E8E\u4E00\u53F7\u4F4D\u7684\u4F53\u529B\u503C\uFF0C\u5219\u4F60\u52A0\uFF12\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D\uFF12\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F97${get.poptip("jsrgbaowei")}\u3002`,
  jsrgbaowei: "\u66B4\u5A01",
  jsrgbaowei_info: "\u9501\u5B9A\u6280\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u672C\u56DE\u5408\u5185\u4F7F\u7528\u6216\u6253\u51FA\u8FC7\u724C\u7684\u5176\u4ED6\u89D2\u8272\u6570\uFF1A\u5927\u4E8E\uFF12\uFF0C\u5219\u4F60\u5931\u53BB\uFF12\u70B9\u4F53\u529B\uFF1B\u4E0D\u5927\u4E8E\uFF12\uFF0C\u5219\u4F60\u5BF9\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u9020\u6210\uFF12\u70B9\u4F24\u5BB3\u3002",
  jsrg_zhanghuan: "\u8870\u5F20\u5942",
  jsrg_zhanghuan_prefix: "\u8870",
  jsrgzhushou: "\u8BDB\u9996",
  jsrgzhushou_info: "\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u4E8E\u672C\u56DE\u5408\u5185\u5931\u53BB\u8FC7\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u9009\u62E9\u5F03\u724C\u5806\u4E2D\u672C\u56DE\u5408\u7F6E\u5165\u7684\u70B9\u6570\u552F\u4E00\u6700\u5927\u7684\u724C\uFF0C\u5E76\u5BF9\u672C\u56DE\u5408\u5931\u53BB\u8FC7\u6B64\u724C\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  jsrgyangge: "\u626C\u6208",
  jsrgyangge_mizhao: "\u5BC6\u8BCF",
  jsrgyangge_info: `\u6BCF\u8F6E\u9650\u4E00\u6B21\u3002\u4F53\u529B\u503C\u6700\u4F4E\u7684\u5176\u4ED6\u89D2\u8272\u53EF\u4EE5\u4E8E\u5176\u51FA\u724C\u9636\u6BB5\u5185\u5BF9\u4F60\u53D1\u52A8${get.poptip("mizhao")}\u3002`,
  jsrg_liubiao: "\u8870\u5218\u8868",
  jsrg_liubiao_prefix: "\u8870",
  jsrgyansha: "\u5BB4\u6740",
  jsrgyansha_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u5BF9\u4EFB\u610F\u540D\u89D2\u8272\u4F7F\u7528\u3010\u4E94\u8C37\u4E30\u767B\u3011\u3002\u6B64\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u6240\u6709\u975E\u76EE\u6807\u89D2\u8272\u53EF\u4EE5\u4F9D\u6B21\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u4F5C\u3010\u6740\u3011\u5BF9\u5176\u4E2D\u4E00\u540D\u76EE\u6807\u89D2\u8272\u4F7F\u7528\u3002",
  jsrgqingping: "\u6E05\u5E73",
  jsrgqingping_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u89D2\u8272\u5747\u6709\u624B\u724C\u4E14\u624B\u724C\u6570\u5747\u4E0D\u5927\u4E8E\u4F60\uFF0C\u5219\u4F60\u53EF\u4EE5\u6478\u7B49\u540C\u4E8E\u8FD9\u4E9B\u89D2\u8272\u6570\u7684\u724C\u3002",
  jsrg_yl_luzhi: "\u8870\u5362\u690D",
  jsrg_yl_luzhi_prefix: "\u8870",
  jsrgruzong: "\u5112\u5B97",
  jsrgruzong_info: "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u724C\u6307\u5B9A\u8FC7\u7684\u76EE\u6807\u89D2\u8272\u4EC5\u6709\u4E00\u540D\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u6570\u6478\u81F3\u4E0E\u5176\u76F8\u540C\u3002\u82E5\u8BE5\u89D2\u8272\u4E3A\u4F60\u81EA\u5DF1\uFF0C\u5219\u4F60\u53EF\u4EE5\u6539\u4E3A\u4EE4\u4EFB\u610F\u540D\u5176\u4ED6\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u4E0E\u4F60\u76F8\u540C\uFF08\u5747\u81F3\u591A\u6478\u4E94\u5F20\uFF09\u3002",
  jsrgdaoren: "\u8E48\u5203",
  jsrgdaoren_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u5BF9\u4F60\u4E0E\u5176\u653B\u51FB\u8303\u56F4\u5185\u5747\u5305\u542B\u7684\u6240\u6709\u89D2\u8272\u5404\u9020\u6210\uFF11\u70B9\u4F24\u5BB3\u3002",
  jsrg_chenfan: "\u8870\u9648\u8543",
  jsrg_chenfan_prefix: "\u8870",
  jsrggangfen: "\u521A\u5FFF",
  jsrggangfen_info: "\u5F53\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6210\u4E3A\u6B64\u3010\u6740\u3011\u7684\u989D\u5916\u76EE\u6807\uFF0C\u5E76\u4EE4\u6240\u6709\u5176\u4ED6\u89D2\u8272\u4E5F\u9009\u62E9\u662F\u5426\u5982\u6B64\u505A\u3002\u7136\u540E\u4F7F\u7528\u8005\u5C55\u793A\u5176\u624B\u724C\uFF0C\u82E5\u5176\u9ED1\u8272\u624B\u724C\u6570\u5C0F\u4E8E\u76EE\u6807\u6570\uFF0C\u5219\u53D6\u6D88\u6B64\u3010\u6740\u3011\u7684\u6240\u6709\u76EE\u6807\u3002",
  jsrgdangren: "\u5F53\u4EC1",
  jsrgdangren_info: "\u8F6C\u6362\u6280\u3002\u9633\uFF1A\u5F53\u4F60\u9700\u8981\u5BF9\u81EA\u5DF1\u4F7F\u7528\u3010\u6843\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E4B\u3002\u9634\uFF1A\u5F53\u4F60\u53EF\u4EE5\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6843\u3011\u65F6\uFF0C\u4F60\u987B\u89C6\u4E3A\u4F7F\u7528\u4E4B\u3002",
  jsrg_zhangju: "\u8870\u5F20\u4E3E",
  jsrg_zhangju_prefix: "\u8870",
  jsrgqiluan: "\u8D77\u4E71",
  jsrgqiluan_info: "\u6BCF\u56DE\u5408\u9650\u4E24\u6B21\u3002\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u3010\u6740\u3011\u6216\u3010\u95EA\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\uFF0C\u5E76\u4EE4\u81F3\u591A\u7B49\u91CF\u540D\u5176\u4ED6\u89D2\u8272\u9009\u62E9\u662F\u5426\u4EE3\u66FF\u4F60\u4F7F\u7528\u4E4B\u3002\u82E5\u6709\u89D2\u8272\u54CD\u5E94\uFF0C\u5219\u4F60\u6478\u7B49\u540C\u4E0E\u4F60\u5F03\u7F6E\u724C\u6570\u7684\u724C\u3002",
  jsrgxiangjia: "\u76F8\u5047",
  jsrgxiangjia_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u82E5\u4F60\u7684\u88C5\u5907\u533A\u5185\u6709\u6B66\u5668\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u501F\u5200\u6740\u4EBA\u3011\u3002\u7136\u540E\u6B64\u724C\u7684\u76EE\u6807\u89D2\u8272\u53EF\u4EE5\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u501F\u5200\u6740\u4EBA\u3011\u3002",
  //江山如故·兴
  jsrg_jiananfeng: "\u5174\u8D3E\u5357\u98CE",
  jsrg_jiananfeng_prefix: "\u5174",
  jsrgshanzheng: "\u64C5\u653F",
  jsrgshanzheng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4EFB\u610F\u540D\u89D2\u8272\u8BAE\u4E8B\uFF0C\u82E5\u7ED3\u679C\u4E3A\uFF1A\u7EA2\u8272\uFF0C\u4F60\u53EF\u5BF9\u4E00\u540D\u672A\u53C2\u52A0\u8BAE\u4E8B\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u9ED1\u8272\uFF0C\u4F60\u83B7\u5F97\u6240\u6709\u610F\u89C1\u724C\u3002",
  jsrgxiongbao: "\u51F6\u66B4",
  jsrgxiongbao_info: "\u4F60\u53C2\u4E0E\u8BAE\u4E8B\u65F6\uFF0C\u53EF\u4EE5\u989D\u5916\u5C55\u793A\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u5176\u4ED6\u89D2\u8272\u6539\u4E3A\u968F\u673A\u5C55\u793A\u624B\u724C\u3002",
  jsrgliedu: "\u70C8\u5992",
  jsrgliedu_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u5973\u6027\u89D2\u8272\u548C\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u4E0D\u80FD\u54CD\u5E94\u4F60\u4F7F\u7528\u7684\u724C\u3002",
  jsrg_wenyang: "\u5174\u6587\u9E2F",
  jsrg_wenyang_prefix: "\u5174",
  jsrg_zhugedan: "\u5174\u8BF8\u845B\u8BDE",
  jsrg_zhugedan_prefix: "\u5174",
  jsrg_wangjun: "\u5174\u738B\u6FEC",
  jsrg_wangjun_prefix: "\u5174",
  jsrg_limi: "\u5174\u674E\u5BC6",
  jsrg_limi_prefix: "\u5174",
  jsrgfuzhen: "\u8986\u9635",
  jsrgfuzhen_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u79D8\u5BC6\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u89C6\u4E3A\u5BF9\u5176\u5728\u5185\u7684\u81F3\u591A\u4E09\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u96F7\u3010\u6740\u3011\u3002\u6B64\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u4F60\u6478\u6B64\u724C\u9020\u6210\u4F24\u5BB3\u503C\u5F20\u724C\uFF0C\u82E5\u672A\u5BF9\u79D8\u5BC6\u9009\u62E9\u7684\u89D2\u8272\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u89C6\u4E3A\u5BF9\u8FD9\u4E9B\u89D2\u8272\u518D\u4F7F\u7528\u4E00\u5F20\u96F7\u3010\u6740\u3011\u3002",
  jsrgbeizhi: "\u6096\u5FD7",
  jsrgbeizhi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u89D2\u8272\u62FC\u70B9\uFF0C\u8D62\u7684\u89D2\u8272\u9700\u89C6\u4E3A\u5BF9\u5305\u542B\u6CA1\u8D62\u89D2\u8272\u5728\u5185\u7684\u4E09\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\uFF08\u4E0D\u8DB3\u5219\u5168\u9009\uFF09\uFF0C\u6B64\u724C\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F24\u5BB3\u6765\u6E90\u83B7\u5F97\u53D7\u4F24\u89D2\u8272\u7684\u4E00\u5F20\u724C\u3002",
  jsrgshenji: "\u6DF1\u5FCC",
  jsrgshenji_info: "\u9501\u5B9A\u6280\uFF0C\u4EE5\u4F60\u4E3A\u76EE\u6807\u7684\u724C\u82E5\u6709\u5176\u4ED6\u76EE\u6807\uFF0C\u5219\u4F60\u6700\u540E\u7ED3\u7B97\u6B64\u724C\u7684\u6548\u679C\u3002",
  jsrgzuozhan: "\u5750\u77BB",
  jsrgzuozhan_info: "\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u9009\u62E9\u4F60\u4E0E\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u7684\u653B\u51FB\u8303\u56F4+X\uFF08X\u4E3A\u9009\u62E9\u89D2\u8272\u4E2D\u6700\u9AD8\u7684\u4F53\u529B\u503C\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002\u4E00\u540D\u201C\u5750\u77BB\u201D\u89D2\u8272\u6B7B\u4EA1\u540E\uFF0C\u4F60\u4EE4\u4E00\u540D\u5B58\u6D3B\u7684\u201C\u5750\u77BB\u201D\u89D2\u8272\u4ECE\u5F03\u724C\u5806\u83B7\u5F97\u81F3\u591AX\u5F20\u724C\u540D\u5404\u4E0D\u76F8\u540C\u7684\u57FA\u672C\u724C\u3002",
  jsrgcuibing: "\u6467\u51B0",
  jsrgcuibing_info: "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u6216\u5F03\u81F3X\u5F20\uFF08X\u4E3A\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u89D2\u8272\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002\u82E5\u4F60\u56E0\u6B64\u5F03\u7F6E\u4E86\u724C\uFF0C\u4F60\u5F03\u7F6E\u573A\u4E0A\u81F3\u591A\u7B49\u91CF\u5F20\u724C\uFF0C\u5426\u5219\u8DF3\u8FC7\u672C\u56DE\u5408\u5F03\u724C\u9636\u6BB5\u3002",
  jsrglangan: "\u9611\u5E72",
  jsrglangan_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u6B7B\u4EA1\u540E\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u5E76\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u7684\u653B\u51FB\u8303\u56F4-1\uFF08\u81F3\u591A-3\uFF09\u3002",
  jsrgchengliu: "\u4E58\u6D41",
  jsrgchengliu_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u5BF9\u4E00\u540D\u88C5\u5907\u533A\u5185\u724C\u6570\u5C0F\u4E8E\u4F60\u7684\u89D2\u8272\u9020\u6210X\u70B9\u4F24\u5BB3\uFF08X\u4E3A\u4F60\u672C\u56DE\u5408\u53D1\u52A8\u3016\u4E58\u6D41\u3017\u7684\u6B21\u6570\uFF09\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u5F03\u7F6E\u88C5\u5907\u533A\u91CC\u7684\u4E00\u5F20\u724C\u5E76\u5BF9\u4E00\u540D\u672C\u56DE\u5408\u672A\u4EE5\u6B64\u6CD5\u9009\u62E9\u8FC7\u7684\u89D2\u8272\u91CD\u590D\u6B64\u6D41\u7A0B\u3002",
  jsrgjianlou: "\u8230\u697C",
  jsrgjianlou_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u5F53\u573A\u4E0A\u4E00\u5F20\u88C5\u5907\u724C\u8FDB\u5165\u5F03\u724C\u5806\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u83B7\u5F97\u4E4B\uFF0C\u7136\u540E\u82E5\u6B64\u724C\u5BF9\u5E94\u7684\u88C5\u5907\u680F\u4E2D\u6CA1\u6709\u724C\uFF0C\u4F60\u4F7F\u7528\u4E4B\u3002",
  jsrgciyin: "\u8F9E\u5E94",
  jsrgciyin_info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u81F3\u5C11X\u5F20\u724C\u5F53\u4F5C\u4EFB\u610F\u57FA\u672C\u724C\u4F7F\u7528\u6216\u6253\u51FA\uFF08X\u4E3A\u6B64\u56DE\u5408\u672A\u8FDB\u5165\u8FC7\u5F03\u724C\u5806\u7684\u82B1\u8272\u6570\u4E14\u81F3\u5C11\u4E3A1\uFF09\u3002\u6B64\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u82E5\u672C\u56DE\u5408\u6240\u6709\u82B1\u8272\u7684\u724C\u5747\u8FDB\u5165\u8FC7\u5F03\u724C\u5806\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\u3002",
  jsrgchendu: "\u9648\u7B03",
  jsrgchendu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u724C\u56E0\u4F7F\u7528\u3001\u6253\u51FA\u6216\u5F03\u7F6E\u800C\u8FDB\u5165\u5F03\u724C\u5806\u65F6\uFF0C\u82E5\u8FD9\u4E9B\u724C\u7684\u6570\u91CF\u5927\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u4F60\u5C06\u8FD9\u4E9B\u724C\u4EA4\u7ED9\u81F3\u591A\u7B49\u91CF\u540D\u5176\u4ED6\u89D2\u8272\uFF08\u82E5\u4E0D\u4E3A\u4F60\u7684\u56DE\u5408\uFF0C\u9009\u62E9\u7684\u89D2\u8272\u9700\u5305\u62EC\u5F53\u524D\u56DE\u5408\u89D2\u8272\uFF09\u3002",
  jsrg_simazhao: "\u68A6\u53F8\u9A6C\u662D",
  jsrg_simazhao_prefix: "\u68A6",
  jin_jsrg_simazhao: "\u68A6\u53F8\u9A6C\u662D",
  jin_jsrg_simazhao_prefix: "\u68A6",
  jsrg_dengai: "\u5174\u9093\u827E",
  jsrg_dengai_prefix: "\u5174",
  jsrgqiantun: "\u8C26\u541E",
  jsrgqiantun_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5C55\u793A\u81F3\u5C11\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u4E0E\u5176\u62FC\u70B9\uFF0C\u5176\u672C\u6B21\u62FC\u70B9\u53EA\u80FD\u4ECE\u5C55\u793A\u724C\u4E2D\u9009\u62E9\u3002\u82E5\u4F60\u8D62\uFF0C\u4F60\u83B7\u5F97\u5176\u5C55\u793A\u7684\u624B\u724C\uFF1B\u82E5\u4F60\u6CA1\u8D62\uFF0C\u4F60\u83B7\u5F97\u5176\u672A\u5C55\u793A\u7684\u624B\u724C\u3002\u7136\u540E\u4F60\u5C55\u793A\u624B\u724C\u3002",
  jsrgqiantun_tag: "invisible",
  jsrgxiezheng: "\u631F\u5F81",
  jsrgxiezheng_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u81F3\u591A\u4E09\u540D\u89D2\u8272\u4F9D\u6B21\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u7136\u540E\u89C6\u4E3A\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u5175\u4E34\u57CE\u4E0B\u3011\uFF1B\u6B64\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\u82E5\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  jsrgzhaoxiong: "\u662D\u51F6",
  jsrgzhaoxiong_info: "\u9650\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\u4E14\u53D1\u52A8\u8FC7\u3016\u631F\u5F81\u3017\uFF0C\u4F60\u53EF\u4EE5\u53D8\u66F4\u52BF\u529B\u4E3A\u664B\uFF0C\u5931\u53BB\u3016\u8C26\u541E\u3017\u5E76\u83B7\u5F97\u3016\u5A01\u8086\u3017\u548C\u3016\u8361\u5F02\u3017\u3002",
  jsrgweisi: "\u5A01\u8086",
  jsrgweisi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4EE4\u5176\u5C06\u4EFB\u610F\u5F20\u624B\u724C\u79FB\u51FA\u6E38\u620F\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF0C\u7136\u540E\u89C6\u4E3A\u5BF9\u5176\u4F7F\u7528\u4E00\u5F20\u3010\u51B3\u6597\u3011\uFF1B\u6B64\u724C\u5BF9\u5176\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u83B7\u5F97\u5176\u6240\u6709\u624B\u724C\u3002",
  jsrgdangyi: "\u8361\u5F02",
  jsrgdangyi_info: "\u4E3B\u516C\u6280\uFF0C\u6BCF\u5C40\u6E38\u620F\u9650X\u6B21\uFF0C\u4F60\u9020\u6210\u4F24\u5BB3\u65F6\u53EF\u4EE5\u4EE4\u6B64\u4F24\u5BB3+1\uFF08X\u4E3A\u4F60\u83B7\u5F97\u6B64\u6280\u80FD\u65F6\u7684\u5DF2\u635F\u5931\u4F53\u529B\u503C+1\uFF09\u3002",
  jsrgpiqi: "\u8F9F\u5947",
  jsrgpiqi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u987A\u624B\u7275\u7F8A\u3011\uFF08\u4E0D\u80FD\u6307\u5B9A\u76F8\u540C\u76EE\u6807\uFF09\uFF0C\u4E0E\u76EE\u6807\u8DDD\u79BB1\u4EE5\u5185\u7684\u89D2\u8272\u672C\u56DE\u5408\u53EF\u4EE5\u5C06\u3010\u95EA\u3011\u5F53\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528\u3002",
  jsrgzhoulin: "\u9AA4\u4E34",
  jsrgzhoulin_info: "\u4F60\u4F7F\u7528\u3010\u6740\u3011\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u672C\u56DE\u5408\u5F00\u59CB\u65F6\u5176\u4E0D\u5728\u4F60\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
  jsrg_simaliang: "\u5174\u53F8\u9A6C\u4EAE",
  jsrg_simaliang_prefix: "\u5174",
  jsrgsheju: "\u6151\u60E7",
  jsrgsheju_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u552F\u4E00\u76EE\u6807\u540E/\u6210\u4E3A\u3010\u6740\u3011\u7684\u552F\u4E00\u76EE\u6807\u540E\uFF0C\u4F60\u4E0E\u76EE\u6807\u89D2\u8272/\u6B64\u724C\u4F7F\u7528\u8005\u8BAE\u4E8B\uFF0C\u82E5\u7ED3\u679C\u4E3A\u9ED1\u8272\uFF0C\u5219\u53CC\u65B9\u5404\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF1B\u5426\u5219\u610F\u89C1\u4E3A\u9ED1\u8272\u7684\u89D2\u8272\u6478\u4E24\u5F20\u724C\u3002",
  jsrgzuwang: "\u65CF\u671B",
  jsrgzuwang_info: "\u9501\u5B9A\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\u548C\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u5C06\u624B\u724C\u6570\u6478\u81F3\u4F53\u529B\u4E0A\u9650\u3002",
  jsrgzuwang_append: '<span style="font-family: yuanli">\u201C\u516C\u4F55\u4E0D\u8BA8\u4EBA\u800C\u60E7\u4E3A\u4EBA\u6240\u8BA8\uFF01\u201D\u2014\u2014\u4F55\u52D6</span>',
  jsrg_tufashujineng: "\u5174\u79C3\u53D1\u6811\u673A\u80FD",
  jsrg_tufashujineng_prefix: "\u5174",
  jsrgqinrao: "\u4FB5\u6270",
  jsrgqinrao_info: "\u5176\u4ED6\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u5F53\u4F5C\u3010\u51B3\u6597\u3011\u5BF9\u5176\u4F7F\u7528\u3002\u6B64\u724C\u7ED3\u7B97\u8FC7\u7A0B\u4E2D\uFF0C\u82E5\u5176\u624B\u724C\u4E2D\u6709\u53EF\u6253\u51FA\u7684\u3010\u6740\u3011\uFF0C\u5219\u5176\u5FC5\u987B\u6253\u51FA\uFF1B\u5426\u5219\u5176\u5C55\u793A\u624B\u724C\u3002",
  jsrgfuran: "\u590D\u71C3",
  jsrgfuran_info: "\u5F53\u4F60\u53D7\u5230\u6709\u6765\u6E90\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u82E5\u4F60\u4E0D\u5728\u5176\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u5219\u4F60\u53EF\u4EE5\u4E8E\u672C\u56DE\u5408\u7ED3\u675F\u65F6\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  jsrg_lukang: "\u5174\u9646\u6297",
  jsrg_lukang_prefix: "\u5174",
  jsrgzhuwei: "\u7B51\u56F4",
  jsrgzhuwei_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u88C5\u5907\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5185\u56E0\u6B64\u6CA1\u6709\u89D2\u8272\u7684\u89D2\u8272\u5931\u53BB2\u70B9\u4F53\u529B\u3002",
  jsrgkuangjian: "\u5321\u8C0F",
  jsrgkuangjian_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u5F53\u4F5C\u4EFB\u610F\u57FA\u672C\u724C\u4F7F\u7528\uFF08\u65E0\u6B21\u6570\u9650\u5236\u4F46\u4E0D\u53EF\u6307\u5B9A\u81EA\u5DF1\u4E3A\u76EE\u6807\uFF09\uFF0C\u7136\u540E\u76EE\u6807\u89D2\u8272\u4F7F\u7528\u6B64\u88C5\u5907\u724C\u3002",
  jsrg_malong: "\u5174\u9A6C\u9686",
  jsrg_malong_prefix: "\u5174",
  jsrgfennan: "\u594B\u96BE",
  jsrgfennan_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u4EE4\u4F60\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\uFF0C\u7136\u540E\u4F60\u79FB\u52A8\u5176\u573A\u4E0A\u4E00\u5F20\u672C\u56DE\u5408\u672A\u88AB\u79FB\u52A8\u8FC7\u7684\u724C\uFF1B\u2461\u4EE4\u4F60\u89C2\u770B\u5176\u624B\u724C\u5E76\u53EF\u4EE5\u91CD\u94F8\u5176\u4E2D\u81F3\u591A\u4E09\u5F20\u724C\u3002",
  jsrgxunji: "\u52CB\u6D4E",
  jsrgxunji_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5BF9\u672C\u56DE\u5408\u4F7F\u7528\u724C\u6307\u5B9A\u8FC7\u7684\u5176\u4ED6\u89D2\u8272\u5747\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u672C\u56DE\u5408\u9020\u6210\u8FC7\u4F24\u5BB3\u7684\u724C\u5BF9\u5E94\u7684\u4F4D\u4E8E\u5F03\u724C\u5806\u7684\u5B9E\u4F53\u724C\u5206\u914D\u7ED9\u4EFB\u610F\u89D2\u8272\u5404\u4E00\u5F20\u3002"
};
const characterTitles = {
  jsrg_liuhong: "\u8F67\u5EAD\u711A\u793C",
  jsrg_hejin: "\u72EC\u610F\u8BEF\u56FD\u8C0B",
  jsrg_sunjian: "\u62E8\u5B9A\u70C8\u5FD7",
  jsrg_huangfusong: "\u5B89\u5371\u5B9A\u503E",
  jsrg_xushao: "\u8BC6\u4EBA\u8BFB\u5FC3",
  jsrg_dongbai: "\u9B54\u59EC",
  jsrg_qiaoxuan: "\u6CDB\u7231\u535A\u5BB9",
  jsrg_yangbiao: "\u5FB7\u5F70\u6D77\u5185",
  jsrg_kongrong: "\u5317\u6D77\u592A\u5B88",
  jsrg_zhujun: "\u5F81\u65E0\u9057\u8651",
  jsrg_liubei: "\u8D1F\u620E\u8377\u6208",
  jsrg_wangyun: "\u5C45\u529F\u81EA\u77DC",
  jsrg_liuyan: "\u88C2\u571F\u4E4B\u5B97",
  jsrg_caocao: "\u6C49\u5F81\u897F\u5C06\u519B",
  jsrg_nanhualaoxian: "\u51AF\u865A\u5FA1\u98CE",
  jsrg_sunce: "\u95EE\u9F0E\u7684\u9738\u738B",
  jsrg_xuyou: "\u6BD5\u65B9\u77EB\u7FFC",
  jsrg_lvbu: "\u864E\u89C6\u4E2D\u539F",
  jsrg_zhanghe: "\u5FAE\u5B50\u53BB\u6BB7",
  jsrg_zoushi: "\u6DEF\u6C34\u9999\u9B42",
  jsrg_guanyu: "\u7F8A\u5DE6\u4E4B\u4E49",
  jsrg_chendeng: "\u60CA\u6D9B\u5F04\u6F6E",
  jsrg_zhenji: "\u4E00\u987E\u503E\u56FD",
  jsrg_zhangliao: "\u5229\u5203\u98CE\u9A91",
  jsrg_xugong: "\u72EC\u8BA1\u51FB\u6D41",
  jsrg_chunyuqiong: "\u4E4C\u5DE2\u9152\u4ED9",
  jsrg_guojia: "\u8D64\u58C1\u7684\u5148\u77E5",
  jsrg_zhangfei: "\u957F\u5742\u4E4B\u5A01",
  jsrg_machao: "\u6F7C\u5173\u4E4B\u52C7",
  jsrg_lougui: "\u68A6\u6885\u5C45\u58EB",
  jsrg_zhangren: "\u7D22\u547D\u795E\u5C04",
  jsrg_huangzhong: "\u5B9A\u519B\u4E4B\u82F1",
  jsrg_xiahourong: "\u64D0\u7532\u6267\u5175",
  jsrg_sunshangxiang: "\u60C5\u65AD\u5434\u6C5F",
  jsrg_pangtong: "\u8346\u695A\u4E4B\u9AD8\u4FCA",
  jsrg_hansui: "\u96C4\u8E1E\u5317\u7586",
  jsrg_zhangchu: "\u5927\u8D24\u540E\u88D4",
  jsrg_xiahouen: "\u80CC\u5251\u4E4B\u5C06",
  jsrg_fanjiangzhangda: "\u4F60\u6B7B\u6211\u4EA1",
  jsrg_zhugeliang: "\u708E\u6C49\u5FE0\u9B42",
  jsrg_jiangwei: "\u8D64\u8840\u5316\u9F99",
  jsrg_luxun: "\u5374\u654C\u5B89\u7586",
  jsrg_zhaoyun: "\u5317\u4F10\u4E4B\u67F1",
  jsrg_simayi: "\u5371\u5D16\u9690\u7FBD",
  jsrg_guoxun: "\u79C9\u5FC3\u4E0D\u56DE",
  jsrg_sunlubansunluyu: "\u6076\u7D2B\u593A\u6731",
  jsrg_caofang: "\u5F15\u72FC\u5165\u5E99",
  jsrg_sunjun: "\u670B\u515A\u6267\u864E",
  jsrg_liuyong: "\u7518\u9675\u738B",
  jsrg_weiwenzhugezhi: "\u5E06\u81F3\u5937\u6D32",
  jsrg_zhangxuan: "\u7389\u5B87\u5AC1\u8537",
  jsrg_gaoxiang: "\u7384\u4E61\u4FAF",
  jsrg_guozhao: "\u78A7\u6D77\u9752\u5929",
  jsrg_yuanshao: "\u53F7\u4EE4\u5929\u4E0B",
  jsrg_caojiewangfu: "\u6D4A\u4E71\u6D77\u5185",
  jsrg_songhuanghou: "\u5170\u5FC3\u8559\u8D28",
  jsrg_zhangjiao: "\u4E07\u86FE\u8D74\u706B",
  jsrg_yangqiu: "\u8EAB\u8E48\u6C34\u706B",
  jsrg_dongzhuo: "\u534E\u590F\u9707\u6817",
  jsrg_zhanghuan: "\u6B63\u8EAB\u6D01\u5DF1",
  jsrg_liubiao: "\u5355\u9A91\u5165\u8346",
  jsrg_yl_luzhi: "\u7738\u5BBF\u6E0A\u6E1F",
  jsrg_chenfan: "\u4E0D\u754F\u5F3A\u5FA1",
  jsrg_zhangju: "\u8349\u5934\u5929\u5B50",
  jsrg_jiananfeng: "\u51E4\u5578\u5CFB\u65F9",
  jsrg_wenyang: "\u8C94\u8C85\u82E5\u62D2",
  jsrg_zhugedan: "\u62A4\u56FD\u5B64\u7352",
  jsrg_wangjun: "\u987A\u6D41\u957F\u9A71",
  jsrg_limi: "\u60C5\u5207\u54FA\u4E4C",
  jsrg_simazhao: "\u5815\u8282\u8087\u4E1A",
  jin_jsrg_simazhao: "\u72EC\u7945\u541E\u5929",
  jsrg_dengai: "\u7B56\u88AD\u9F0E\u8FC1",
  jsrg_simaliang: "\u51B2\u7CB9\u7684\u84B2\u7262",
  jsrg_tufashujineng: "\u6714\u897F\u6270\u6518",
  jsrg_lukang: "\u67B6\u6D77\u91D1\u6881",
  jsrg_malong: "\u56F0\u5C40\u8BE1\u9635"
};
const characterIntro = {
  qiaoxuan: "\u6865\u7384\uFF08110\u5E74\uFF0D184\u5E746\u67086\u65E5\uFF09\uFF0C\u4E00\u4F5C\u4E54\u7384\uFF0C\u5B57\u516C\u7956\u3002\u6881\u56FD\u7762\u9633\u53BF\uFF08\u4ECA\u6CB3\u5357\u7701\u5546\u4E18\u5E02\u7762\u9633\u533A\uFF09\u4EBA\u3002\u4E1C\u6C49\u65F6\u671F\u540D\u81E3\u3002\u6865\u7384\u5E74\u8F7B\u65F6\u66FE\u4EFB\u7762\u9633\u53BF\u529F\u66F9\uFF0C\u56E0\u575A\u6301\u8FFD\u7A76\u9648\u56FD\u76F8\u7F8A\u660C\u7684\u6076\u884C\u800C\u95FB\u540D\u3002\u540E\u88AB\u4E3E\u4E3A\u5B5D\u5EC9\uFF0C\u5386\u4EFB\u6D1B\u9633\u5DE6\u5C09\u3001\u9F50\u76F8\u53CA\u4E0A\u8C37\u3001\u6C49\u9633\u592A\u5B88\u3001\u53F8\u5F92\u957F\u53F2\u3001\u5C06\u4F5C\u5927\u5320\u3002\u6C49\u6853\u5E1D\u672B\u5E74\uFF0C\u51FA\u4EFB\u5EA6\u8FBD\u5C06\u519B\uFF0C\u51FB\u8D25\u9C9C\u5351\u3001\u5357\u5308\u5974\u3001\u9AD8\u53E5\u4E3D\u4FB5\u6270\uFF0C\u4FDD\u5883\u5B89\u6C11\u3002\u6C49\u7075\u5E1D\u521D\u5E74\uFF0C\u8FC1\u4EFB\u6CB3\u5357\u5C39\u3001\u5C11\u5E9C\u3001\u5927\u9E3F\u80EA\u3002\u5EFA\u5B81\u4E09\u5E74\uFF08170\u5E74\uFF09\uFF0C\u8FC1\u53F8\u7A7A\u3002\u6B21\u5E74\uFF0C\u62DC\u53F8\u5F92\u3002\u5149\u548C\u5143\u5E74\uFF08178\u5E74\uFF09\uFF0C\u5347\u4EFB\u592A\u5C09\u3002\u6865\u7384\u6709\u611F\u4E8E\u56FD\u52BF\u65E5\u8870\uFF0C\u4E8E\u662F\u79F0\u75C5\u8BF7\u8F9E\uFF0C\u6539\u4EFB\u592A\u4E2D\u5927\u592B\u3002\u5149\u548C\u4E03\u5E74\uFF08184\u5E74\uFF09\uFF0C\u6865\u7384\u53BB\u4E16\uFF0C\u5E74\u4E03\u5341\u4E94\u3002\u6865\u7384\u6027\u683C\u521A\u5F3A\uFF0C\u4E0D\u963F\u6743\u8D35\uFF0C\u5F85\u4EBA\u8C26\u4FED\uFF0C\u5C3D\u7BA1\u5C61\u5386\u9AD8\u5B98\uFF0C\u4F46\u4E0D\u56E0\u4E3A\u81EA\u5DF1\u5904\u5728\u9AD8\u4F4D\u800C\u6709\u6240\u79C1\u8BF7\u3002\u4ED6\u4E3A\u5B98\u6E05\u5EC9\uFF0C\u53BB\u4E16\u540E\u8FDE\u4E0B\u846C\u7684\u94B1\u90FD\u6CA1\u6709\uFF0C\u88AB\u65F6\u4EBA\u79F0\u4E3A\u540D\u81E3\u3002",
  lougui: "\u5A04\u572D\uFF0C\u5B57\u5B50\u4F2F\uFF0C\u8346\u5DDE\u5357\u9633\u90E1\uFF08\u6CBB\u4ECA\u6CB3\u5357\u5357\u9633\uFF09\u4EBA\u3002\u66F9\u9B4F\u65F6\u671F\u8457\u540D\u8C0B\u58EB\u3001\u5C06\u519B\uFF0C\u5A04\u572D\u5E74\u8F7B\u65F6\u4E0E\u66F9\u64CD\u6709\u4EA4\u60C5\uFF0C\u66FE\u7ECF\u968F\u66F9\u64CD\u5E73\u5B9A\u5180\u5DDE\uFF0C\u5357\u5F81\u5218\u8868\uFF0C\u51FB\u7834\u9A6C\u8D85\uFF0C\u7ACB\u6709\u529F\u52B3\uFF0C\u8FDE\u66F9\u64CD\u90FD\u611F\u53F9\u4ED6\u7684\u8BA1\u8C0B\u3002 \u540E\u6765\u66F9\u64CD\u548C\u4ED6\u7684\u513F\u5B50\u4EEC\u4E00\u8D77\u51FA\u53BB\u6E38\u73A9\uFF0C\u5A04\u572D\u5F53\u65F6\u4E5F\u4E00\u8D77\u968F\u884C\u3002\u56E0\u8A00\u8BED\u4E0D\u5F53\uFF0C\u88AB\u5357\u90E1\uFF08\u6CBB\u4ECA\u6E56\u5317\u8346\u5DDE\uFF09\u4EBA\u4E60\u6388\u4E3E\u62A5\uFF0C\u66F9\u64CD\u8BA4\u4E3A\u6709\u610F\u8BFD\u8C24\uFF0C\u906D\u6740\u5BB3\u3002\u5728\u5C0F\u8BF4\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u91CC\uFF0C\u5A04\u572D\u88AB\u8BBE\u5B9A\u4E3A\u4EAC\u5146\u4EBA\uFF08\u4ECA\u9655\u897F\u897F\u5B89\uFF09\uFF0C\u9690\u5C45\u7EC8\u5357\u5C71\uFF0C\u9053\u53F7\u201C\u68A6\u6885\u5C45\u58EB\u201D\u3002\u4E8E\u7B2C59\u56DE\u767B\u573A\u3002",
  xiahourong: "\u590F\u4FAF\u8363\uFF08207\u5E74\u2014219\u5E74\uFF09 \uFF0C\u5B57\u5E7C\u6743\uFF0C\u540D\u5C06\u590F\u4FAF\u6E0A\u4E4B\u5B50\u3002\u5EFA\u5B89\u4E8C\u5341\u56DB\u5E74\uFF08219\u5E74\uFF09\u6C49\u4E2D\u4E4B\u6218\uFF0C\u7236\u4EB2\u590F\u4FAF\u6E0A\u6218\u6B7B\u540E\uFF0C\u590F\u4FAF\u8363\u4E0D\u613F\u9003\u8DD1\uFF0C\u968F\u540E\u62D4\u5251\u51B2\u5165\u654C\u9635\uFF0C\u6218\u6B7B\u3002",
  guoxun: "\u90ED\u8129\uFF08\uFF1F\uFF5E253\u5E74\uFF09\uFF0C\u4E00\u4F5C\u90ED\u5FAA\uFF0C\u5B57\u5B5D\u5148\uFF0C\u51C9\u5DDE\u897F\u5E73\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u5B98\u5458\u3002\u539F\u4E3A\u66F9\u9B4F\u4E2D\u90CE\uFF0C\u88AB\u8700\u6C49\u5C06\u9886\u59DC\u7EF4\u4FD8\u864F\u540E\u964D\u8700\u6C49\uFF0C\u4EFB\u5DE6\u5C06\u519B\uFF0C\u540E\u6765\u523A\u6740\u4E86\u8700\u6C49\u5927\u5C06\u519B\u8D39\u794E\u3002\u88AB\u66F9\u9B4F\u8FFD\u5C01\u4E3A\u957F\u4E50\u4E61\u4FAF\uFF0C\u8C25\u66F0\u5A01\u4FAF\u3002",
  caofang: "\u66F9\u82B3\uFF08232\u5E74\uFF0D274\u5E74\uFF09\uFF0C\u5B57\u5170\u537F\uFF0C\u6C9B\u56FD\u8C2F\u53BF\uFF08\u4ECA\u5B89\u5FBD\u7701\u4EB3\u5DDE\u5E02\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u7B2C\u4E09\u4F4D\u7687\u5E1D\uFF08239\u5E741\u670822\u65E5\uFF0D254\u5E7410\u670817\u65E5\u5728\u4F4D\uFF09\uFF0C\u7591\u4E3A\u9B4F\u6B66\u5E1D\u66F9\u64CD\u66FE\u5B59\uFF0C\u4EFB\u57CE\u5A01\u738B\u66F9\u5F70\u4E4B\u5B59\uFF0C\u4EFB\u57CE\u738B\u66F9\u6977\u4E4B\u5B50\u3002\u592A\u548C\u516D\u5E74\uFF08232\u5E74\uFF09\uFF0C\u751F\u4E8E\u4EFB\u57CE\u738B\u5E9C\u3002\u9752\u9F99\u4E09\u5E74\uFF08235\u5E74\uFF09\uFF0C\u9009\u4E3A\u9B4F\u660E\u5E1D\u66F9\u53E1\u517B\u5B50\uFF0C\u518C\u5C01\u9F50\u738B\u3002\u666F\u521D\u4E09\u5E74\uFF08239\u5E74\uFF09\uFF0C\u7ACB\u4E3A\u7687\u592A\u5B50\uFF0C\u540C\u65E5\u9B4F\u660E\u5E1D\u66F9\u53E1\u75C5\u6B7B\uFF0C\u66F9\u82B3\u6B63\u5F0F\u5373\u4F4D\uFF0C\u7531\u5927\u5C06\u519B\u66F9\u723D\u548C\u592A\u5C09\u53F8\u9A6C\u61FF\u5171\u540C\u8F85\u653F\u3002\u6B63\u59CB\u5341\u5E74\uFF0C\u7ECF\u5386\u9AD8\u5E73\u9675\u4E4B\u53D8\uFF0C\u66F9\u723D\u5012\u53F0\uFF0C\u653F\u6743\u843D\u5165\u53F8\u9A6C\u6C0F\u624B\u4E2D\u3002\u5609\u5E73\u516D\u5E74\uFF08254\u5E74\uFF09\uFF0C\u4E2D\u4E66\u4EE4\u674E\u4E30\u548C\u5149\u7984\u5927\u592B\u5F20\u7F09\u56FE\u8C0B\u5E9F\u6389\u53F8\u9A6C\u5E08\uFF0C\u6539\u7ACB\u590F\u4FAF\u7384\u4E3A\u5927\u5C06\u519B\u3002\u53F8\u9A6C\u5E08\u5E73\u5B9A\u53DB\u4E71\u540E\uFF0C\u5C06\u66F9\u82B3\u5E9F\u4E3A\u9F50\u738B\uFF0C\u62E5\u6234\u9AD8\u8D35\u4E61\u516C\u66F9\u9AE6\u7EE7\u4F4D\u3002\u897F\u664B\u5EFA\u7ACB\u540E\uFF0C\u518C\u5C01\u90B5\u9675\u53BF\u516C\u3002\u6CF0\u59CB\u5341\u5E74\uFF08274\u5E74\uFF09\uFF0C\u66F9\u82B3\u75C5\u901D\uFF0C\u7EC8\u5E74\u56DB\u5341\u4E09\u5C81\uFF0C\u8C25\u53F7\u4E3A\u5389\u3002",
  sunjun: "\u5B59\u5CFB\uFF08219\u5E74-256\u5E7410\u670819\u65E5\uFF09\uFF0C\u5B57\u5B50\u8FDC\uFF0C\u626C\u5DDE\u5434\u90E1\u5BCC\u6625\uFF08\u4ECA\u6D59\u6C5F\u7701\u676D\u5DDE\u5E02\uFF09\u4EBA\uFF0C\u662D\u4E49\u4E2D\u90CE\u5C06\u5B59\u9759\u66FE\u5B59\uFF0C\u5B9A\u6B66\u4E2D\u90CE\u5C06\u5B59\u66A0\u4E4B\u5B59\uFF0C\u6563\u9A91\u4F8D\u90CE\u5B59\u606D\u4E4B\u5B50\u3002\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u5B97\u5BA4\u3001\u6743\u81E3\u3002\u5B59\u5CFB\u4ECE\u5C0F\u5F13\u9A6C\u5A34\u719F\uFF0C\u80C6\u91CF\u975E\u51E1\u3002\u5B59\u6743\u665A\u5E74\u65F6\uFF0C\u5B59\u5CFB\u62C5\u4EFB\u6B66\u536B\u90FD\u5C09\uFF0C\u638C\u63E1\u519B\u6743\uFF0C\u7136\u540E\u53C8\u4EFB\u4F8D\u4E2D\uFF0C\u5F00\u59CB\u6D89\u8DB3\u671D\u653F\u3002\u5B59\u6743\u4E34\u7EC8\u524D\uFF0C\u5B59\u5CFB\u63A5\u53D7\u9057\u8BCF\u540C\u8BF8\u845B\u606A\u3001\u6ED5\u80E4\u5171\u540C\u8F85\u4F50\u671D\u653F\u3002\u6B64\u540E\uFF0C\u5176\u8EAB\u517C\u6B66\u536B\u5C06\u519B\uFF0C\u4E00\u76F4\u4E3B\u6301\u5BAB\u5EF7\u7684\u503C\u73ED\u3001\u5B88\u536B\u7B49\u8981\u5BB3\u90E8\u95E8\uFF0C\u5E76\u88AB\u5C01\u4E3A\u90FD\u4E61\u4FAF\u3002\u5B59\u5CFB\u751F\u6027\u559C\u597D\u4E13\u65AD\uFF0C\u5BB9\u4E0D\u4E0B\u8BF8\u845B\u606A\uFF0C\u4E8E\u662F\u4E0E\u5434\u4E3B\u5B59\u4EAE\u5BC6\u8C0B\u53D1\u52A8\u653F\u53D8\uFF0C\u5728\u9152\u5BB4\u4E2D\u8BBE\u4F0F\u5175\u6740\u6B7B\u8BF8\u845B\u606A\u3002\u5B59\u5CFB\u8C0B\u6740\u8BF8\u845B\u606A\u4E4B\u540E\uFF0C\u5347\u4EFB\u4E1E\u76F8\u3001\u5927\u5C06\u519B\uFF0C\u7763\u5BDF\u5185\u5916\u4E00\u5207\u519B\u52A1\uFF0C\u5047\u8282\uFF0C\u664B\u5C01\u5BCC\u6625\u4FAF\u3002\u6B64\u540E\uFF0C\u5B59\u5CFB\u72EC\u63FD\u671D\u653F\u3002\u5B59\u5CFB\u5728\u4EFB\u804C\u671F\u95F4\uFF0C\u6EE5\u65BD\u5211\u6740\uFF0C\u6DEB\u4E71\u5BAB\u5973\uFF0C\u548C\u5168\u516C\u4E3B\u5B59\u9C81\u73ED\u79C1\u901A\u3002\u4E94\u51E4\u5143\u5E74\uFF08254\u5E74\uFF09\uFF0C\u5434\u4FAF\u5B59\u82F1\u4F01\u56FE\u8C0B\u6740\u5B59\u5CFB\uFF0C\u540E\u6765\u4E8B\u60C5\u88AB\u6CC4\u9732\uFF0C\u5B59\u82F1\u81EA\u6740\u3002\u65F6\u9694\u4E00\u5E74\uFF0C\u5434\u56FD\u5C06\u519B\u5B59\u4EEA\u3001\u5F20\u6021\u3001\u6797\u6042\u7B49\u4EBA\u4E58\u8700\u56FD\u4F7F\u8282\u6765\u8BBF\u4E4B\u673A\uFF0C\u5171\u540C\u8C0B\u5212\u8BDB\u6740\u5B59\u5CFB\u3002\u540E\u88AB\u5B59\u5CFB\u53D1\u89C9\uFF0C\u5B59\u4EEA\u81EA\u6740\uFF0C\u6797\u6042\u7B49\u88AB\u8BA4\u4E3A\u6709\u7F6A\u8BDB\u6B7B\u3002\u592A\u5E73\u5143\u5E74\uFF08256\u5E74\uFF09\uFF0C\u5B59\u5CFB\u68A6\u89C1\u88AB\u8BF8\u845B\u606A\u6240\u51FB\uFF0C\u56E0\u60CA\u60B8\u6050\u60E7\u53D1\u75C5\u800C\u6B7B\uFF0C\u65F6\u5E7438\u5C81\u3002",
  sunlubansunluyu: "\u5B59\u9C81\u73ED\uFF0C\u5B59\u6743\u4E4B\u5973\u3002\u5B59\u9C81\u73ED\u4E0E\u5B59\u6743\u4E8C\u5B50\u5B59\u548C\u4E0D\u7766\u3002\u5B59\u6743\u957F\u5B50\u5B59\u767B\u6B7B\u540E\uFF0C\u5B59\u548C\u88AB\u7ACB\u4E3A\u592A\u5B50\u3002\u5B59\u9C81\u73ED\u5411\u5B59\u6743\u8FDB\u8C17\u8A00\u5E9F\u5B59\u548C\u592A\u5B50\u4E4B\u4F4D\uFF0C\u5B59\u548C\u88AB\u5E9F\u540E\u5FE7\u6124\u800C\u6B7B\u3002<br>\u5B59\u9C81\u80B2\uFF0C\u53C8\u540D\u5C0F\u864E\uFF0C\u5B59\u6743\u4E0E\u6B65\u7EC3\u5E08\u4E4B\u5973\u3002\u5434\u540E\u671F\uFF0C\u5B59\u9C81\u73ED\u8BEC\u9677\u5B59\u9C81\u80B2\u53C2\u4E0E\u8C0B\u53CD\uFF0C\u4E8E\u662F\u5B59\u5CFB\u6740\u5BB3\u4E86\u5B59\u9C81\u80B2\u3002",
  jsrg_caocao: "\u521D\u5E73\u5143\u5E74\u4E8C\u6708\uFF0C\u8463\u5353\u5F99\u5929\u5B50\u90FD\u957F\u5B89\uFF0C\u711A\u6D1B\u9633\u5BAB\u5BA4\uFF0C\u4F17\u8BF8\u4FAF\u754F\u5353\u5175\u5F3A\uFF0C\u83AB\u6562\u8FDB\u3002\u64CD\u6012\u65A5\u4F17\u4EBA:\u201C\u4E3A\u4EBA\u81E3\u800C\u4E34\u6B64\u5883\uFF0C\u5F53\u4E3E\u4E49\u5175\u4EE5\u8BDB\u66B4\u4E71\uFF0C\u5927\u4F17\u5DF2\u5408\uFF0C\u8BF8\u541B\u4F55\u7591\uFF1F\u6B64\u4E00\u6218\u800C\u5929\u4E0B\u5B9A\u77E3\uFF01\u201D\u9042\u5F15\u5175\u6C74\u6C34\uFF0C\u9047\u5353\u5C06\u5F90\u8363\uFF0C\u5927\u7834\u4E4B\u3002\u64CD\u8FCE\u5929\u5B50\uFF0C\u653B\u5415\u5E03\uFF0C\u4F10\u8881\u672F\uFF0C\u5B89\u6C49\u5BA4\uFF0C\u62DC\u4E3A\u5F81\u897F\u5C06\u519B\u3002\u662F\u65F6\uFF0C\u8881\u7ECD\u517C\u56DB\u5DDE\u4E4B\u5730\uFF0C\u5C06\u653B\u8BB8\u90FD\u3002\u64CD\u6B32\u626B\u6E05\u5BF0\u5B87\uFF0C\u5174\u590D\u6C49\u5BA4\uFF0C\u9042\u5C6F\u5175\u5B98\u6E21\u3002\u65E2\u514B\u7ECD\uFF0C\u64CD\u66F0\uFF1A\u201C\u82E5\u5929\u547D\u5728\u543E\uFF0C\u543E\u4E3A\u5468\u6587\u738B\u77E3\u3002\u201D",
  jsrg_sunce: "\u5EFA\u5B89\u4E94\u5E74\uFF0C\u64CD\u3001\u7ECD\u76F8\u62D2\u4E8E\u5B98\u6E21\uFF0C\u5B59\u7B56\u6B32\u9634\u88AD\u8BB8\u660C\uFF0C\u8FCE\u6C49\u5E1D\uFF0C\u9042\u5BC6\u6CBB\u5175\uFF0C\u90E8\u7F72\u8BF8\u5C06\u3002\u672A\u53D1\uFF0C\u4F1A\u4E3A\u8BB8\u8D21\u95E8\u5BA2\u6240\u523A\uFF0C\u5C06\u8BA1\u5C31\u8BA1\uFF0C\u5C3D\u6258\u6C5F\u4E1C\u4E8E\u6743\uFF0C\u8BC8\u6B7B\u4EE5\u5F85\u5929\u65F6\u3002\u516B\u6708\uFF0C\u64CD\u3001\u7ECD\u51B3\u6218\uFF0C\u5B59\u7B56\u4EB2\u5192\u77E2\u77F3\uFF0C\u65A9\u5C06\u5208\u65D7\uFF0C\u5F97\u626C\u3001\u8C6B\u4E4B\u5730\u3002\u66F9\u64CD\u8D25\u8D70\u5180\u3001\u9752\uFF0C\u5218\u5907\u8FDC\u9041\u8346\u3001\u76CA\u3002\u800C\u540E\u5386\u65F6\u4E03\u5E74\uFF0C\u5B59\u7B56\u4E09\u5206\u5929\u4E0B\u5DF2\u6709\u5176\u4E8C\uFF0C\u5E1D\u4E8E\u6D1B\u9633\uFF0C\u5EFA\u9738\u738B\u672A\u7ADF\u4E4B\u529F\u4E1A\u3002\u6743\u8868\u6C42\u5434\u738B\uFF0C\u5C01\u4E3A\u4EF2\u5E1D\uFF0C\u5171\u6CBB\u5929\u4E0B\u3002",
  jsrg_guojia: "\u521D\u5E73\u5143\u5E74\u4E8C\u6708\uFF0C\u90ED\u5609\u62DC\u89C1\u8881\u7ECD\uFF0C\u95FB\u66F9\u64CD\u6012\u65A5\u4F17\u8BF8\u4FAF\uFF0C\u4E43\u5BF9\u66F0\uFF1A\u201C\u8463\u5353\u4E8E\u6C74\u6C34\u6216\u6709\u57CB\u4F0F\uFF0C\u614E\u4E4B\uFF01\u201D\u66F9\u64CD\u672A\u4ECE\uFF0C\u679C\u8D25\u4E8E\u5F90\u8363\u3002\u4E09\u6708\uFF0C\u66F9\u64CD\u4E0E\u90ED\u5609\u8BBA\u5929\u4E0B\u4E8B\uFF1A\u201C\u4F7F\u5B64\u6210\u5927\u4E1A\u8005\uFF0C\u5FC5\u6B64\u4EBA\u4E5F\u3002\u201D\u90ED\u5609\u4ECE\u7834\u8881\u7ECD\uFF0C\u8BA8\u8C2D\u3001\u5C1A\uFF0C\u8FDE\u6218\u6570\u514B\uFF0C\u8BA1\u5B9A\u8FBD\u4E1C\u3002\u65F6\u5E74\u4E09\u5341\u516B\uFF0C\u5F81\u4E4C\u6853\u5F52\u9014\u90ED\u5609\u56E0\u52B3\u67D3\u75BE\uFF0C\u547D\u60AC\u4E4B\u9645\u7ADF\u610F\u5916\u996E\u4E0B\u67F3\u76AE\u918B\u6C34\u800C\u6108\u3002\u5EFA\u5B89\u5341\u4E09\u5E74\uFF0C\u66F9\u64CD\u5C6F\u5175\u8D64\u58C1\uFF0C\u90ED\u5609\u8BC6\u7834\u8FDE\u73AF\u4E4B\u8BA1\uFF0C\u8BAE\u4E0A\u4E2D\u4E0B\u4E09\u7B56\uFF0C\u53EF\u80DC\u5218\u5907\u3002\u5C1A\u672A\u732E\u7B56\uFF0C\u66F9\u64CD\u4FBF\u51B3\u610F\u91C7\u7EB3\u4E0A\u7B56\uFF0C\u201C\u5949\u5B5D\u4E4B\u624D\uFF0C\u8DB3\u80DC\u5B64\u767E\u500D\uFF0C\u537F\u8A00\u4E0A\u7B56\uFF0C\u5982\u4F55\u4E0D\u53D6\uFF1F\u201D\u7531\u6B64\uFF0C\u8D64\u58C1\u6218\u540E\u66F9\u64CD\u5C3D\u5F97\u5929\u4E0B\u3002",
  jsrg_zhugeliang: "\u5EFA\u5174\u516D\u5E74\u6625\uFF0C\u6C49\u4E1E\u76F8\u8BF8\u845B\u4EAE\u4F7F\u8D75\u4E91\u3001\u9093\u829D\u4E3A\u5148\u950B\uFF0C\u9A6C\u8C21\u4E3A\u526F\u5C06\u62D2\u7B95\u8C37\uFF0C\u7275\u5236\u66F9\u771F\u4E3B\u529B\u3002\u81EA\u7387\u4E09\u5341\u4E07\u5927\u519B\u653B\u7941\u5C71\uFF0C\u4E09\u90E1\u53DB\u9B4F\u5E94\u4EAE\uFF0C\u5173\u4E2D\u54CD\u9707\u3002\u66F9\u53E1\u547D\u5F20\u90C3\u62D2\u4EAE\uFF0C\u4EAE\u4F7F\u5B9A\u519B\u5C71\u964D\u5C06\u59DC\u7EF4\u4E0E\u90C3\u6218\u4E8E\u8857\u4EAD\uFF0C\u5F20\u90C3\u4E45\u653B\u4E0D\u4E0B\u3002\u540E\u66F9\u771F\u5F3A\u653B\u8D75\u4E91\u519B\uFF0C\u8D75\u4E91\u6B7B\u6218\uFF0C\u575A\u5B88\u7B95\u8C37\uFF0C\u9A6C\u8C21\u3001\u9093\u829D\u5F53\u573A\u6218\u6B7B\u5FE0\u52C7\u6B89\u56FD\u3002\u2026\u2026\u65E2\u514B\u5F20\u90C3\uFF0C\u66F9\u771F\u6E83\u9003\uFF0C\u66F9\u53E1\u5F03\u5B88\u957F\u5B89\uFF0C\u8FC1\u90FD\u90BA\u57CE\u3002\u5341\u6708\uFF0C\u53F8\u9A6C\u61FF\u51FB\u9000\u5B59\u6743\uFF0C\u56DE\u63F4\u66F9\u771F\u3002\u800C\u540E\u4E09\u5E74\uFF0C\u4E1E\u76F8\u6240\u5230\u4E4B\u5904\uFF0C\u65E0\u4E0D\u671B\u98CE\u800C\u964D\uFF0C\u7686\u7BAA\u98DF\u58F6\u6D46\uFF0C\u4EE5\u8FCE\u6C49\u519B\u3002\u5C3D\u6536\u8C6B\u3001\u5F90\u3001\u5156\u3001\u5E76\u4E4B\u5730\uFF0C\u5EFA\u5174\u5341\u5E74\u6625\uFF0C\u53F8\u9A6C\u61FF\u7236\u5B50\u4E09\u4EBA\u6B7B\u4E8E\u8BF8\u845B\u6B66\u4FAF\u706B\u8BA1\uFF0C\u540C\u5E74\uFF0C\u5B59\u6743\u4E0A\u8868\u79F0\u81E3\uFF0C\u81F3\u6B64\u56DB\u6D77\u6E05\u5E73\uFF0C\u5927\u6C49\u4E00\u7EDF\u3002\u800C\u540E\u8BF8\u845B\u4EAE\u8350\u848B\u742C\u4E3A\u4E1E\u76F8\uFF0C\u59DC\u7EF4\u4E3A\u5927\u5C06\u519B\uFF0C\u81EA\u56DE\u9686\u4E2D\u5F52\u9690\uFF0C\u540E\u4E3B\u633D\u7559\u518D\u4E09\uFF0C\u7686\u4E0D\u53D7\u3002\u9B4F\u5EF6\u4EA6\u8F9E\u5B98\u76F8\u968F\uFF0C\u4F8D\u5949\u5DE6\u53F3\u3002\u540E\u4E3B\u65F6\u6709\u4E0D\u51B3\u4E4B\u4E8B\uFF0C\u4FBF\u5F80\u9686\u4E2D\u62DC\u8BBF\u76F8\u7236\uFF0C\u5747\u672A\u5F97\u9762\uFF0C\u7AE5\u5B50\u7B54\u66F0\u5916\u51FA\u4E91\u6E38\uFF0C\u9057\u6570\u9526\u56CA\uFF0C\u62C6\u800C\u89C6\u4E4B\uFF0C\u7686\u6CBB\u56FD\u4E4B\u826F\u7B56\u4E5F\u3002",
  jsrg_yuanshao: "\u592A\u7956\u5723\u6B66\u7687\u5E1D\uFF0C\u6C5D\u5357\u6C5D\u9633\u4EBA\u4E5F\uFF0C\u59D3\u8881\uFF0C\u8BB3\u7ECD,\u5B57\u672C\u521D\u3002\u592A\u7956\u4E8E\u9ECE\u9633\u68A6\u6709\u4E00\u795E\u6388\u4E00\u5B9D\u5200\uFF0C\u53CA\u89C9\uFF0C\u679C\u5728\u5367\u6240\uFF0C\u94ED\u65E5\u601D\u53EC\u3002\u89E3\u4E4B\u66F0\uFF1A\u601D\u53EC\uFF0C\u7ECD\u5B57\u4E5F\u3002 \u2026\u2026\u7075\u5E1D\u5D29\uFF0C\u5C11\u5E1D\u7EE7\u4F4D\u3002\u5353\u8BAE\u6B32\u5E9F\u7ACB\uFF0C\u592A\u7956\u62D2\u4E4B\uFF0C\u5353\u6848\u5251\u5406\u66F0\uFF1A\u201C\u7AD6\u5B50\u6562\u7136\uFF01\u5929\u4E0B\u4E4B\u4E8B\uFF0C\u5C82\u4E0D\u5728\u6211/\u6211\u6B32\u4E3A\u4E4B\uFF0C\u8C01\u6562\u4E0D\u4ECE\uFF01\u201D\u7ECD\u52C3\u7136\u66F0\uFF1A\u201C\u5929\u4E0B\u5065\u8005\uFF0C\u5C82\u60DF\u8463\u4E4E\uFF01\u201D\u6A2A\u5251\u5F84\u51FA\u3002\u4E16\u4EBA\u65B9\u77E5\u592A\u7956\u8D24\u540D\u975E\u4EE5\u6743\u52BF\u53D6\u4E4B\u3002\u5B9E\u4E43\u82F1\u96C4\u6C14\u4E5F\u3002\u521D\u5E73\u5143\u5E74\uFF0C\u592A\u7956\u4E8E\u52C3\u6D77\u8D77\u5175\uFF0C\u5176\u4ECE\u5F1F\u540E\u5C06\u519B\u672F\u7B49\u5341\u4F59\u4F4D\u8BF8\u4FAF\u540C\u65F6\u4FF1\u8D77\uFF0C\u5174\u5175\u8BA8\u8463\u3002\u662F\u65F6\uFF0C\u8C6A\u6770\u65E2\u591A\u9644\u62DB\uFF0C\u5DDE\u90E1\u8702\u8D77\uFF0C\u83AB\u4E0D\u4EE5\u8881\u6C0F\u4E3A\u540D\u3002\u2026\u2026\u592A\u7956\u65E2\u5F97\u5180\u5DDE\uFF0C\u5C1D\u51FA\u730E\u767D\u767B\u5C71\uFF0C\u89C1\u4E00\u767D\u9E7F\u53E3\u542B\u5B9D\u5251\u800C\u6765\uFF0C\u83B7\u4E4B\uFF0C\u5251\u540D\u4E2D\u5174\u3002\u6216\u66F0\uFF1A\u6C49\u5931\u5176\u9E7F\uFF0C\u9648\u9010\u800C\u83B7\u4E4B\u3002\u5EFA\u5B89\u4E94\u5E74\uFF0C\u592A\u7956\u4E0E\u66F9\u64CD\u6218\u4E8E\u5B98\u6E21\uFF0C\u66F9\u64CD\u6B32\u591C\u88AD\u4E4C\u5DE2\uFF0C\u6070\u6709\u6D41\u661F\u5982\u706B,\u5149\u957F\u5341\u4F59\u4E08\u7167\u4E8E\u66F9\u8425\uFF0C\u663C\u6709\u4E91\u5982\u574F\u5C71\uFF0C\u5F53\u8425\u800C\u9668, \u4E0D\u53CA\u5730\u5C3A\u800C\u6563\uFF0C\u540F\u58EB\u7686\u4EE5\u4E3A\u4E0D\u8BE6\uFF0C\u592A\u7956\u5E76\u5175\u4FF1\u653B\u5927\u7834\u4E4B\uFF0C\u64CD\u81EA\u519B\u7834\u540E\uFF0C\u5934\u98CE\u75C5\u53D1\uFF0C\u516D\u5E74\u590F\u4E94\u6708\u6B7B\u3002",
  jsrg_simazhao: "\u53F8\u9A6C\u662D\uFF0C\u5B57\u5B50\u4E0A\uFF0C\u65E9\u5E74\u53D7\u836B\u5E87\u4E8E\u7236\u5144\uFF0C\u4E0D\u6155\u9738\u4E1A\u3002\u53CA\u7236\u5144\u6B82\u8C22\uFF0C\u662D\u627F\u7EE7\u5BB6\u4E1A\u3001\u8D1F\u8C0B\u9B4F\u81EA\u7ACB\u4E4B\u8D23\uFF0C\u91CE\u5FC3\u6E10\u8D77\uFF0C\u867D\u5FC3\u6C14\u624D\u5B66\u4E0D\u53CA\u7236\u5144\uFF0C\u4ECD\u5F39\u7AED\u7ECF\u8425\u5927\u4E1A \u7B3C\u4EBA\u5FC3\uFF0C\u9664\u5F02\u5DF1\uFF0C\u6B32\u4EE4\u767E\u5B98\u8D35\u80C3\u4FEF\u9996\u3002<br>\u552F\u8BF8\u845B\u8BDE\u62E5\u5175\u81EA\u91CD\uFF0C\u72EC\u636E\u6DEE\u5357\u3001\u662D\u6050\u5176\u4E0D\u5229\u624B\u5B97\u65CF\u5927\u4E1A\u3001\u6B32\u9664\u4E4B\u4EE5\u5EFA\u6218\u529F\uFF0C\u5A01\u670D\u56DB\u65B9\u3002\u662D\u4E43\u4F7F\u8BA1\u903C\u53CD\u8BF8\u845B\u8BDE\uFF0C\u53C8\u62C5\u5FE7\u66F9\u9AE6\u4E3A\u4E71\u540E\u65B9\uFF0C\u4E43\u631F\u4E4B\u4EE5\u540C\u5F81\u6DEE\u5357\uFF0C\u4E34\u620E\u9664\u9006\u3002<br>\u662D\u60EF\u65BD\u6743\u8C0B\uFF0C\u5EFA\u9AD8\u5899\u4E8E\u5BFF\u6625\u57CE\u5916\uFF0C\u56F4\u800C\u4E0D\u653B\uFF0C\u4E3A\u5F70\u663E\u6069\u5FB7\uFF0C\u56F4\u57CE\u671F\u95F4\u6BCF\u6709\u5F52\u964D\u8005\uFF0C\u7686\u5BBD\u6551\u65E7\u7F6A\u3002\u662D\u6536\u670D\u53DB\u9003\u5012\u6208\u8005\u4F17\uFF0C\u8BDE\u3001\u5B89\u7B49\u5C61\u6B21\u7A81\u56F4\u7686\u5927\u8D25\u800C\u5F52\u3002<br>\u662D\u81EA\u89C9\u5B97\u65CF\u5919\u613F\u5C06\u6210\u4E4B\u9645\uFF0C\u96F7\u58F0\u6EDA\u6EDA\uFF0C\u5927\u96E8\u503E\u76C6\uFF0C\u56F4\u5899\u584C\u843D\uFF0C\u9B4F\u519B\u56F0\u4E8E\u6CE5\u6CBC\uFF0C\u8BF8\u845B\u8BDE\u8D81\u52BF\u7A81\u56F4\u3001\u6587\u9E2F\u4E58\u4E71\u6B32\u52AB\u5929\u5B50\u3002\u662D\u6050\u5B97\u65CF\u5927\u4E1A\u5C3D\u6BC1\u4E8E\u5DF1\u624B\uFF0C\u79EF\u6028\u7F20\u8EAB\uFF0C\u65B9\u5BF8\u60CA\u4E71\uFF0C\u4EB2\u7387\u4E09\u519B\u653B\u57CE\u3001\u8A93\u8361\u5E73\u6DEE\u5357\uFF0C\u8BA8\u706D\u5929\u4E0B\u4E0D\u81E3\uFF0C\u6210\u5927\u4E1A\uFF0C\u6170\u7236\u5144\u3002",
  yangqiu: "\u9633\u7403\uFF08\uFF1F-179\u5E74\uFF09\uFF0C\u5B57\u65B9\u6B63\uFF0C\u6E14\u9633\u6CC9\u5DDE\uFF08\u4ECA\u5929\u6D25\u5E02\u6B66\u6E05\u53BF\uFF09\u4EBA\u3002\u9633\u7403\u51FA\u8EAB\u4E16\u4EE3\u8C6A\u95E8\uFF0C\u80FD\u51FB\u5251\uFF0C\u4E60\u5F13\u9A6C\uFF0C\u597D\u7533\u4E0D\u5BB3\u3001\u97E9\u975E\u4E4B\u5B66\u3002\u4EE5\u6740\u4EBA\u590D\u4EC7\u77E5\u540D\u3002\u521D\u4E3E\u5B5D\u8C26\uFF0C\u8865\u5C1A\u4E66\u4F8D\u90CE\u3002\u540E\u51FA\u4EFB\u9AD8\u5510\u4EE4\uFF0C\u8F9F\u4E8E\u53F8\u5F99\u5218\u5BA0\u5E9C\u4E2D\uFF0C\u4E3E\u9AD8\u7B2C\u3002\u5F53\u65F6\u4E5D\u6C5F\u90E1\uFF08\u6CBB\u9634\u9675\uFF0C\u4ECA\u5B89\u5FBD\u5B9A\u8FDC\u897F\u5317\uFF09\u8D3C\u8D77\uFF0C\u4E09\u5E9C\u63A8\u4E3E\u9633\u7403\u6709\u7406\u5978\u4E4B\u624D\uFF0C\u9042\u51FA\u4EFB\u4E5D\u6C5F\u592A\u5B88\u3002\u9633\u7403\u4E0A\u4EFB\u540E\uFF0C\u8BBE\u4E0B\u65B9\u7565\uFF0C\u5C06\u51F6\u8D3C\u5168\u90E8\u6B7C\u706D\uFF0C\u53C8\u6536\u6355\u90E1\u4E2D\u5978\u540F\u5C3D\u6740\u4E4B\u3002\u5347\u4EFB\u5E73\u539F\u76F8\uFF0C\u56E0\u6CBB\u4E8B\u4E25\u82E6\uFF0C\u5F81\u8BE3\u5EF7\u5C09\uFF0C\u7F6A\u5F53\u514D\u5B98\u3002\u4F46\u7075\u5E1D\u4EE5\u5176\u5728\u4E5D\u6C5F\u65F6\u6709\u529F\uFF0C\u4EFB\u547D\u5176\u4E3A\u8BAE\u90CE\uFF0C\u5347\u4EFB\u5C06\u4F5C\u5927\u5320\uFF0C\u5750\u4E8B\u8BBA\u3002\u4E0D\u4E45\uFF0C\u4EFB\u5C1A\u4E66\u4EE4\uFF0C\u594F\u8BF7\u7F62\u9E3F\u90FD\u6587\u5B66\uFF0C\u4E66\u594F\u4E0D\u7701\u3002\u5149\u548C\u4E8C\u5E74\uFF08179\u5E74\uFF09\uFF0C\u5347\u4EFB\u53F8\u96B6\u6821\u5C09\uFF0C\u9042\u594F\u6536\u4E2D\u5E38\u4F8D\u738B\u752B\u7B49\u4EBA\uFF0C\u9633\u7403\u4EB2\u81EA\u62F7\u95EE\uFF0C\u4E94\u6BD2\u5907\u6781\uFF0C\u738B\u752B\u7236\u5B50\u7686\u6B7B\u4E8E\u6756\u4E0B\u3002\u65E2\u6740\u738B\u752B\uFF0C\u9633\u7403\u8FD8\u6B32\u8BDB\u6740\u66F9\u8282\u7B49\u4EBA\uFF0C\u4F7F\u6743\u95E8\u5C4F\u6C14\uFF0C\u4EAC\u5E08\u9707\u754F\u3002\u4E0D\u4E45\uFF0C\u66F9\u8282\u8C2E\u6BC1\u9633\u7403\uFF0C\u4F7F\u5176\u8F6C\u4EFB\u536B\u5C09\u3002\u5176\u51AC\uFF0C\u9633\u7403\u4E0E\u53F8\u5F99\u5218\u90C3\u7B49\u6B32\u8BDB\u5BA6\u5B98\uFF0C\u53CD\u4E3A\u6240\u8BEC\uFF0C\u9042\u88AB\u6536\u7F1A\u6D1B\u9633\u72F1\uFF0C\u8BDB\u6B7B\u3002",
  zhanghuan: "\u5F20\u5942\uFF08104-181\u5E74\uFF09\uFF0C\u5B57\u7136\u660E\uFF0C\u53C8\u540D\u5F20\u7115\u3002\u6566\u714C\u6E0A\u6CC9\uFF08\u4ECA\u7518\u8083\u7701\u74DC\u5DDE\u53BF\uFF09\u4EBA\uFF0C\u540E\u4EE5\u529F\u79FB\u7C4D\u5F18\u519C\u90E1\uFF08\u4ECA\u6CB3\u5357\u7075\u5B9D\uFF09\uFF0C\u4E66\u6CD5\u5BB6\u5F20\u829D\u7684\u7236\u4EB2\u3002\u4E2D\u56FD\u4E1C\u6C49\u7ECF\u5B66\u5BB6\u3001\u519B\u4E8B\u5BB6\u3001\u6587\u5B66\u5BB6\uFF0C\u201C\u51C9\u5DDE\u4E09\u660E\u201D\u4E4B\u4E00\u3002\u65E9\u5E74\u5E08\u4ECE\u592A\u5C09\u6731\u5BA0\uFF0C\u7814\u4E60\u300A\u6B27\u9633\u5C1A\u4E66\u300B\uFF0C\u81EA\u884C\u5220\u51CF\u300A\u725F\u6C0F\u7AE0\u53E5\u300B\u3002\u6C49\u6853\u5E1D\u65F6\uFF0C\u4E3E\u8D24\u826F\u51FA\u8EAB\uFF0C\u5BF9\u7B56\u7B2C\u4E00\uFF0C\u6388\u8BAE\u90CE\uFF0C\u5386\u4EFB\u5B89\u5B9A\u90FD\u5C09\u3001\u6B66\u5A01\u592A\u5B88\u3001\u5EA6\u8FBD\u5C06\u519B\u3001\u62A4\u5308\u5974\u4E2D\u90CE\u5C06\u7B49\u804C\u3002\u591A\u6B21\u8D62\u5F97\u5BF9\u5916\u6218\u4E89\uFF0C\u62DB\u629A\u5916\u65CF\uFF0C\u4FC3\u8FDB\u8FB9\u5883\u548C\u5E73\uFF0C\u529F\u52CB\u5353\u8457\u3002\u6C49\u7075\u5E1D\u5373\u4F4D\uFF0C\u8FC1\u5927\u53F8\u519C\uFF0C\u53D7\u5230\u5BA6\u5B98\u96C6\u56E2\u5229\u7528\uFF0C\u8BA8\u4F10\u5927\u5C06\u519B\u7AA6\u6B66\u3002\u4E8B\u540E\uFF0C\u4E0A\u758F\u4E3A\u7AA6\u6B66\u7B49\u4EBA\u7533\u51A4\u3002\u7D2F\u8FC1\u592A\u5E38\u537F\uFF0C\u8F9E\u5B98\u5F52\u4E61\uFF0C\u6388\u8BFE\u8457\u4E66\uFF0C\u4E0D\u518D\u51FA\u4ED5\u3002\u5149\u548C\u56DB\u5E74\uFF08181\u5E74\uFF09\uFF0C\u5F20\u5942\u53BB\u4E16\uFF0C\u65F6\u5E74\u4E03\u5341\u516B\u3002",
  chenfan: "\u9648\u8543\uFF08\uFF1F-168\u5E74\uFF09\uFF0C\u5B57\u4EF2\u4E3E\u3002\u6C5D\u5357\u5E73\u8206\uFF08\u4ECA\u6CB3\u5357\u7701\u5E73\u8206\u5317\uFF09\u4EBA\u3002\u4E1C\u6C49\u65F6\u671F\u540D\u81E3\uFF0C\u4E0E\u7AA6\u6B66\u3001\u5218\u6DD1\u5408\u79F0\u201C\u4E09\u541B\u201D\u3002\u9648\u8543\u5E74\u5C11\u65F6\u6709\u5927\u5FD7\uFF0C\u4E3E\u5B5D\u5EC9\uFF0C\u6388\u90CE\u4E2D\u3002\u56E0\u6BCD\u53BB\u4E16\uFF0C\u8F9E\u5B98\u5C45\u4E27\u3002\u540E\u7531\u592A\u5C09\u674E\u56FA\u8350\u4E3E\u4E3A\u4E50\u5B89\u592A\u5B88\u3002\u56E0\u5F97\u7F6A\u5927\u5C06\u519B\u6881\u5180\uFF0C\u7531\u592A\u5B88\u964D\u4E3A\u53BF\u4EE4\u3002\u4E3A\u4E86\u96F6\u9675\u6842\u9633\u7684\u6D41\u6C11\u5C71\u532A\u5F97\u7F6A\u7687\u5E1D\u8EAB\u8FB9\u7684\u4EBA\uFF0C\u88AB\u5916\u653E\u4E3A\u8C6B\u7AE0\u592A\u5B88\u3002\u540E\u5347\u4EFB\u5927\u9E3F\u80EA\u3002\u5EF6\u71B9\u516D\u5E74\uFF08163\u5E74\uFF09\uFF0C\u9648\u8543\u88AB\u5F81\u4E3A\u5C1A\u4E66\u4EC6\u5C04\uFF0C\u8F6C\u592A\u4E2D\u5927\u592B\u3002\u5EF6\u71B9\u516B\u5E74\uFF08165\u5E74\uFF09\uFF0C\u9648\u85E9\u4EE3\u6768\u79C9\u4E3A\u592A\u5C09\uFF0C\u6B21\u5E74\uFF0C\u88AB\u514D\u5B98\u3002\u6C38\u5EB7\u5143\u5E74\uFF08167\u5E74\uFF09\uFF0C\u6C49\u6853\u5E1D\u53BB\u4E16\uFF0C\u7AA6\u7687\u540E\u4E34\u671D\uFF0C\u4EE5\u9648\u8543\u4E3A\u592A\u5085\uFF0C\u7BA1\u7406\u5C1A\u4E66\u4E8B\u5B9C\u3002\u6B21\u5E74\uFF0C\u6C49\u7075\u5E1D\u5373\u4F4D\uFF0C\u9648\u85E9\u4E0E\u5927\u5C06\u519B\u7AA6\u6B66\u8C0B\u8BDB\u5BA6\u5B98\uFF0C\u4E8B\u6CC4\uFF0C\u5BA6\u5B98\u66F9\u8282\u52AB\u6301\u6C49\u7075\u5E1D\u4E0E\u7AA6\u592A\u540E\uFF0C\u8BDB\u6740\u7AA6\u6B66\uFF0C\u53C8\u7387\u5BAB\u4E2D\u536B\u58EB\u5305\u56F4\u4E86\u9648\u8543\uFF0C\u9648\u8543\u7387\u5B66\u58EB80\u4EBA\u62B5\u6297\uFF0C\u88AB\u5BB3\uFF0C\u5E74\u4E03\u5341\u4F59\u3002",
  zhangju: "\u5F20\u4E3E\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u6E14\u9633\u4EBA\uFF0C\u4E0E\u5F20\u7EAF\u540C\u90E1\uFF0C\u662F\u4E1C\u6C49\u672B\u5E74\u8D77\u4E49\u519B\u5C06\u9886\uFF0C\u66FE\u5728\u6C49\u671D\u62C5\u4EFB\u6CF0\u5C71\u592A\u5B88\u3002\u4E2D\u5E73\u56DB\u5E74\uFF08187\u5E74\uFF09\uFF0C\u5F20\u4E3E\u53D7\u5F20\u7EAF\u6311\u5506\uFF0C\u8054\u5408\u4E4C\u6853\u8D77\u5175\u653B\u6253\u90E1\u53BF\uFF0C\u90E8\u4F17\u5230\u8FBE\u4E86\u5341\u591A\u4E07\uFF1B\u5F20\u4E3E\u81EA\u79F0\u5929\u5B50\uFF0C\u5F20\u7EAF\u81EA\u79F0\u5F25\u5929\u5C06\u519B\u5B89\u5B9A\u738B\uFF0C\u58F0\u79F0\u81EA\u5DF1\u5C06\u53D6\u4EE3\u6C49\u671D\u3002\u5218\u865E\u62C5\u4EFB\u5E7D\u5DDE\u7267\u540E\uFF0C\u7528\u6000\u67D4\u4E4B\u7B56\u8BF4\u670D\u4E4C\u6853\u7F62\u5175\uFF0C\u5E76\u60AC\u8D4F\u6C42\u8D2D\u5F20\u4E3E\u3001\u5F20\u7EAF\uFF1B\u4E24\u4EBA\u9003\u51FA\u585E\u5916\uFF0C\u540E\u6765\u5F20\u7EAF\u88AB\u95E8\u5BA2\u738B\u653F\u6240\u6740\uFF0C\u5F20\u4E3E\u5219\u4E0B\u843D\u4E0D\u660E\u3002",
  caojiewangfu: "\u66F9\u8282\uFF08\uFF1F\u2015181\u5E74\uFF09\uFF0C\u5B57\u6C49\u4E30\uFF0C\u5357\u9633\u80B2\u9633\uFF08\u4ECA\u6CB3\u5357\u7701\u5357\u9633\u5E02\u5B9B\u57CE\u533A\u74E6\u5E97\u9547\uFF09\u4EBA\u3002\u4E1C\u6C49\u5BA6\u5B98\u3002\u56E0\u4E8B\u5165\u5BAB\uFF0C\u7D2F\u8FC1\u897F\u56ED\u9A91\u3002\u6C49\u987A\u5E1D\u65F6\u671F\uFF0C\u8FC1\u5C0F\u9EC4\u95E8\u3002\u6C49\u6853\u5E1D\u7EE7\u4F4D\uFF0C\u8FC1\u4E2D\u5E38\u4F8D\uFF0C\u52A0\u4EFB\u5949\u8F66\u90FD\u5C09\u3002\u62E5\u6234\u6C49\u7075\u5E1D\u6709\u529F\uFF0C\u518C\u5C01\u957F\u5B89\u4E61\u4FAF\u3002\u8054\u5408\u957F\u4E50\u4E94\u5B98\u53F2\u6731\u7440\u7B49\u77EB\u8BCF\u8BDB\u6740\u7AA6\u6B66\u3001\u9648\u8543\u7B49\u4EBA\uFF0C\u5347\u4EFB\u957F\u4E50\u536B\u5C09\uFF0C\u8FDB\u5C01\u80B2\u9633\u53BF\u4FAF\u3002\u5EFA\u5B81\u4E8C\u5E74\uFF08169\u5E74\uFF09\uFF0C\u52A0\u4F4D\u7279\u8FDB\u3001\u5927\u957F\u79CB\u3002\u6743\u503E\u671D\u91CE\uFF0C\u8BEC\u5BB3\u52C3\u6D77\u738B\u5218\u609D\uFF0C\u7D2F\u8FC1\u5C1A\u4E66\u4EE4\u3002\u5149\u548C\u56DB\u5E74\uFF08181\u5E74\uFF09\uFF0C\u66F9\u8282\u53BB\u4E16\uFF0C\u83B7\u8D60\u8F66\u9A91\u5C06\u519B\u3002<br>\u738B\u752B\uFF08\uFF1F\u2014179\u5E74\uFF09\uFF0C\u4E1C\u6C49\u65F6\u671F\u5BA6\u5B98\u3002\u524D\u5341\u5E38\u4F8D\u4E4B\u4E00\u3002\u7075\u5E1D\u521D\u4E3A\u957F\u4E50\u98DF\u76D1\uFF0C\u53D7\u4E2D\u5E38\u4F8D\u66F9\u8282\u7B49\u77EB\u8BCF\u4E3A\u9EC4\u95E8\u4EE4\uFF0C\u5C06\u5175\u8BDB\u6740\u5927\u5C06\u519B\u7AA6\u6B66\u7B49\u4EBA,\u56E0\u8FC1\u4E2D\u5E38\u4F8D\u3002\u540E\u4E0E\u8282\u8BEC\u594F\u52C3\u6D77\u738B\u5218\u609D\u8C0B\u53CD\uFF0C\u5C01\u51A0\u519B\u4FAF\u3002\u7531\u6B64\u64CD\u7EB5\u671D\u653F\uFF0C\u7236\u5144\u5B50\u5F1F\u7686\u4E3A\u516C\u537F\u5217\u6821\u3001\u7267\u5B88\u4EE4\u957F\uFF0C\u5E03\u6EE1\u5929\u4E0B\u3002\u5149\u548C\u4E8C\u5E74 (179)\uFF0C\u4E0E\u517B\u5B50\u6C38\u4E50\u5C11\u5E9C\u840C\u3001\u6C9B\u76F8\u5409\u5E76\u4E3A\u53F8\u96B6\u6821\u5C09\u9633\u7403\u6536\u6355\uFF0C\u78D4\u5C38\u4E8E\u57CE\u95E8\u3002",
  songhuanghou: "\u5B5D\u7075\u5B8B\u7687\u540E\uFF08\uFF1F\u2015178\u5E74\uFF09\uFF0C\u5B8B\u6C0F\uFF0C\u540D\u4E0D\u8BE6\uFF0C\u4E16\u79F0\u201C\u5B8B\u5B5D\u7075\u201D\uFF0C\u6276\u98CE\u5E73\u9675\u4EBA\uFF0C\u6C49\u7AE0\u5E1D\u5218\u709F\u5983\u5B50\u5B8B\u8D35\u4EBA\u5802\u66FE\u5B59\u5973\uFF0C\u6267\u91D1\u543E\u5B8B\u9146\u4E4B\u5973\u3002\u5EFA\u5B81\u4E09\u5E74\uFF08170\u5E74\uFF09\uFF0C\u5B8B\u6C0F\u5165\u9009\u6396\u5EAD\uFF0C\u5C01\u4E3A\u8D35\u4EBA\u3002\u5EFA\u5B81\u56DB\u5E74\uFF08171\u5E74\uFF09\uFF0C\u6C49\u7075\u5E1D\u7ACB\u5B8B\u6C0F\u4E3A\u7687\u540E\u3002\u5B8B\u7687\u540E\u65E0\u5BA0\uFF0C\u5374\u6B63\u4F4D\u4E2D\u5BAB\uFF0C\u540E\u5BAB\u5F97\u5BA0\u7684\u59EC\u59BE\u4EEC\u4FBF\u5171\u540C\u8C2E\u6076\u5B8B\u7687\u540E\uFF0C\u8BEC\u9677\u5B8B\u7687\u540E\u884C\u795D\u8BC5\u4E4B\u4E8B\u3002\u6C49\u7075\u5E1D\u542C\u4FE1\u5176\u8A00\uFF0C\u4E8E\u5149\u548C\u5143\u5E74\uFF08178\u5E74\uFF09\u7B56\u6536\u5B8B\u6C0F\u7684\u7687\u540E\u73BA\u7EF6\u3002\u5B8B\u7687\u540E\u81EA\u884C\u524D\u5F80\u66B4\u5BA4\u72F1\uFF0C\u5FE7\u6B7B\uFF0C\u5176\u7236\u3001\u5144\u5F1F\u7686\u4F0F\u8BDB\u3002\u5404\u4E2A\u5E38\u4F8D\u3001\u5C0F\u9EC4\u95E8\u5728\u5BAB\u4E2D\u7684\uFF0C\u90FD\u601C\u60AF\u5B8B\u6C0F\u65E0\u8F9C\uFF0C\u4E00\u540C\u7B79\u94B1\u5B89\u846C\u5B8B\u7687\u540E\u53CA\u5B8B\u9146\u7236\u5B50\u4E8E\u768B\u95E8\u4EAD\u5B8B\u6C0F\u65E7\u8314\u3002",
  jiananfeng: "\u8D3E\u5357\u98CE\uFF08257\u5E74\u2014300\u5E74\uFF09\uFF0C\u5C0F\u540D\u5CD5\uFF0C\u5B57\u5357\u98CE\uFF0C\u664B\u5E73\u9633\u8944\u9675\uFF08\u4ECA\u5C71\u897F\u8944\u6C7E\uFF09\u4EBA\u3002\u66F9\u9B4F\u8C6B\u5DDE\u523A\u53F2\u8D3E\u9035\u5B59\u5973\uFF0C\u664B\u521D\u5927\u81E3\u8D3E\u5145\u4E4B\u5973\uFF0C\u664B\u60E0\u5E1D\u53F8\u9A6C\u8877\u7684\u7687\u540E\u3002",
  limi: "\u674E\u5BC6\uFF08224\u5E74\u2014287\u5E74\uFF09\uFF0C\u53C8\u540D\u5B93\uFF0C\u4E00\u540D\u8654\uFF0C\u5B57\u4EE4\u4F2F\uFF0C\u76CA\u5DDE\u728D\u4E3A\u90E1\u6B66\u9633\u53BF\uFF08\u4ECA\u56DB\u5DDD\u7701\u7709\u5C71\u5E02\u5F6D\u5C71\u533A\uFF09\u4EBA\u3002\u897F\u664B\u65F6\u671F\u5927\u81E3\u3001\u6587\u5B66\u5BB6\u3002",
  simaliang: "\u53F8\u9A6C\u4EAE\uFF08\uFF1F\uFF5E291\u5E747\u670825\u65E5\uFF09\uFF0C\u5B57\u5B50\u7FFC\uFF0C\u6CB3\u5185\u90E1\u6E29\u53BF\uFF08\u4ECA\u6CB3\u5357\u7701\u6E29\u53BF\uFF09\u4EBA\uFF0C\u897F\u664B\u5B97\u5BA4\u5927\u81E3\uFF0C\u201C\u516B\u738B\u4E4B\u4E71\u201D\u7684\u53C2\u4E0E\u8005\u3002\u9B4F\u592A\u5085\u53F8\u9A6C\u61FF\u7B2C\u56DB\u5B50\uFF0C\u5927\u5C06\u519B\u53F8\u9A6C\u5E08\u4E0E\u76F8\u56FD\u53F8\u9A6C\u662D\u4E4B\u5F1F\uFF0C\u664B\u6B66\u5E1D\u53F8\u9A6C\u708E\u53D4\u7236\u3002\u4ED5\u9B4F\u4E3A\u6563\u9A91\u4ED5\u90CE\uFF0C\u62DC\u4E1C\u4E2D\u90CE\u5C06\uFF0C\u5C01\u5E7F\u9633\u4E61\u4FAF\u3002\u5165\u664B\uFF0C\u7D2F\u5C01\u6C5D\u5357\u738B\u3002\u5386\u5B98\u5B97\u5E08\u3001\u4F8D\u4E2D\uFF0C\u592A\u5C09\uFF0C\u5F55\u5C1A\u4E66\u4E8B\u3002\u664B\u6B66\u5E1D\u672B\u4E3A\u6768\u9A8F\u6240\u6392\u65A5\uFF0C\u51FA\u9547\u8BB8\u660C\u3002\u53CA\u60E0\u5E1D\u5373\u4F4D\uFF0C\u6768\u9A8F\u88AB\u8D3E\u540E\u6240\u8BDB\uFF0C\u5165\u671D\u62DC\u592A\u5BB0\u3001\u5F55\u5C1A\u4E66\u4E8B\uFF0C\u4E0E\u592A\u4FDD\u536B\u74D8\u540C\u8F85\u653F\u3002\u4E0E\u695A\u738B\u53F8\u9A6C\u73AE\u4E89\u5175\u6743\uFF0C\u73AE\u627F\u8D3E\u540E\u65E8\u8BEC\u4EAE\u6709\u5E9F\u7ACB\u4E4B\u8C0B\uFF0C\u6740\u6B7B\u53F8\u9A6C\u4EAE\uFF0C\u8C25\u53F7\u6587\u6210\u3002",
  tufashujineng: "\u79C3\u53D1\u6811\u673A\u80FD\uFF08\uFF1F-279\u5E74\uFF09\uFF0C\u59D3\u79C3\u53D1\uFF0C\u4E16\u5C45\u6CB3\u897F\uFF08\u4ECA\u9752\u6D77\u4E1C\u90E8\u4E00\u7518\u8083\u6CB3\u897F\u4EA4\u754C\u4E00\u5E26\uFF09\uFF0C\u201C\u6CB3\u897F\u9C9C\u5351\u201D\u79C3\u53D1\u90E8\u9996\u9886\u5339\u5B64\u56DB\u4E16\u5B59\uFF0C\u897F\u664B\u9C9C\u5351\u65CF\u9996\u9886\u3002\u79C3\u53D1\u6811\u673A\u80FD\u4E8E\u6CF0\u59CB\u516D\u5E74\uFF08270\u5E74\uFF09\uFF0C\u7387\u9C9C\u5351\u90E8\u4F17\u4E8E\u4E07\u659B\u5806\u5927\u8D25\u80E1\u70C8\u6307\u6325\u7684\u5B98\u519B\u3002\u540E\u4E58\u80DC\u5357\u4E0B\uFF0C\u4E00\u4E3E\u653B\u5360\u9AD8\u5E73\u3002\u664B\u6B66\u5E1D\u53F8\u9A6C\u708E\u518D\u6D3E\u675C\u9884\u3001\u77F3\u9274\u7387\u5927\u519B\u897F\u5F81\u3002\u53CC\u65B9\u4EA4\u6218\u4E00\u5E74\uFF0C\u5B98\u519B\u4E0D\u4EC5\u672A\u80FD\u6D88\u706D\u79C3\u53D1\u6811\u673A\u80FD\uFF0C\u5374\u6FC0\u8D77\u66F4\u591A\u5C11\u6570\u6C11\u65CF\u7684\u53CD\u6297\u3002\u54B8\u5B81\u5143\u5E74\uFF08275\u5E74\uFF09\uFF0C\u79C3\u53D1\u6811\u673A\u80FD\u7387\u4F17\u5411\u91D1\u57CE\u548C\u51C9\u5DDE\u4EE5\u897F\u7684\u5E7F\u5927\u5C11\u6570\u6C11\u65CF\u533A\u57DF\u53D1\u5C55\u3002\u54B8\u5B81\u4E09\u5E74\uFF08277\u5E74\uFF09\uFF0C\u79C3\u53D1\u6811\u673A\u80FD\u519B\u5728\u6570\u8DEF\u664B\u519B\u56F4\u653B\u4E0B\uFF0C\u906D\u5230\u91CD\u521B\u3002\u664B\u6B66\u5E1D\u4EFB\u547D\u81EA\u52A8\u8BF7\u6218\u7684\u9A6C\u9686\u5145\u5F53\u8BA8\u864F\u62A4\u519B\u3001\u51C9\u5DDE\u523A\u53F2\u3002\u54B8\u5B81\u4E94\u5E74\uFF08279\u5E74\uFF09\uFF0C\u88AD\u53D6\u51C9\u5DDE\u3002\u540E\u4E3A\u664B\u5C06\u9A6C\u9686\u6240\u8D25\uFF0C\u90E8\u4E0B\u6740\u4E4B\u964D\u664B\u3002",
  malong: "\u9A6C\u9686\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u5B57\u5B5D\u5174\uFF0C\u4E1C\u5E73\u90E1\u5E73\u9646\u53BF\u4EBA\u3002\u897F\u664B\u65F6\u671F\u540D\u5C06\u3001\u519B\u4E8B\u5BB6\uFF0C\u5B98\u81F3\u62A4\u4E1C\u7F8C\u6821\u5C09\uFF0C\u5C01\u7235\u5949\u9AD8\u53BF\u4FAF\u3002\u9A6C\u9686\u667A\u52C7\u517C\u5907\uFF0C\u7231\u597D\u540D\u8282\u3002\u8D77\u5BB6\u6B66\u731B\u4ECE\u4E8B\u3002\u6CF0\u59CB\u5E74\u95F4\uFF0C\u7ECF\u8FC7\u5DDE\u53BF\u7684\u4E3E\u8350\uFF0C\u7D2F\u8FC1\u53F8\u9A6C\u7763\u3002\u54B8\u5B81\u4E94\u5E74\uFF08279\u5E74\uFF09\uFF0C\u6CB3\u897F\u9C9C\u5351\u9996\u9886\u79C3\u53D1\u6811\u673A\u80FD\u7387\u4F17\u53CD\u53DB\u65F6\uFF0C\u62C5\u4EFB\u8BA8\u864F\u62A4\u519B\u3001\u6B66\u5A01\u592A\u5B88\uFF0C\u9769\u65B0\u6B66\u5668\u88C5\u5907\u3002\u540E\u51FA\u4EFB\u5BA3\u5A01\u5C06\u519B\uFF0C\u5E73\u5B9A\u201C\u79E6\u51C9\u4E4B\u53D8\u201D\uFF0C\u65A9\u6740\u79C3\u53D1\u6811\u673A\u80FD\uFF0C\u6536\u590D\u51C9\u5DDE\u3002\u592A\u5EB7\u521D\u5E74\uFF0C\u51FA\u4EFB\u5E73\u864F\u62A4\u519B\u3001\u897F\u5E73\u592A\u5B88\uFF0C\u620D\u8FB9\u5341\u4F59\u5E74\uFF0C\u53D1\u5C55\u751F\u4EA7\uFF0C\u529F\u7EE9\u5353\u8457\uFF0C\u58F0\u540D\u5927\u9707\u3002\u592A\u7199\u5143\u5E74\uFF08290\u5E74\uFF09\uFF0C\u6388\u62A4\u4E1C\u7F8C\u6821\u5C09\u3001\u5949\u9AD8\u53BF\u4FAF\uFF0C\u540E\u6B7B\u4E8E\u4EFB\u4E0A\u3002\u8457\u6709\u300A\u516B\u9635\u603B\u8FF0\u300B\u4E00\u4E66\uFF0C\u300A\u98CE\u540E\u63E1\u5947\u7ECF\u300B\u4E00\u5377\u3002"
};
const characterFilters = {
  jsrg_caocao(mode) {
    return mode != "chess" && mode != "tafang";
  },
  jsrg_xushao(mode) {
    return mode != "guozhan";
  },
  jsrg_jiangwei(mode) {
    return mode !== "guozhan";
  }
};
const dynamicTranslates = {
  jsrgshichong(player) {
    const bool = player.storage.jsrgshichong;
    let yang = "\u4F60\u53EF\u4EE5\u83B7\u5F97\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u624B\u724C", yin = "\u76EE\u6807\u89D2\u8272\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u552F\u4E00\u76EE\u6807\u540E\uFF0C", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  jsrgdangren(player) {
    const bool = player.storage.jsrgdangren;
    let yang = "\u5F53\u4F60\u9700\u8981\u5BF9\u81EA\u5DF1\u4F7F\u7528\u3010\u6843\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E4B", yin = "\u5F53\u4F60\u53EF\u4EE5\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6843\u3011\u65F6\uFF0C\u4F60\u987B\u89C6\u4E3A\u4F7F\u7528\u4E4B";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  }
};
const voices = {
  "#jsrgqiongtu1": "\u7BAD\u5012\u8F95\u95E8\uFF0C\u5F92\u65E0\u7528\u4E5F\uFF0C\u4ECA\u5927\u52BF\u53BB\u77E3\u3002",
  "#jsrgqiongtu2": "\u524D\u72FC\u540E\u864E\uFF0C\u51F6\u86C7\u4E24\u7AEF\uFF0C\u4E0D\u77E5\u4F55\u5904\u80FD\u5F52\uFF1F",
  "#jsrgxianzhu1": "\u654C\u8361\u8361\u65E0\u8651\uFF0C\u65CC\u65D7\u4E0D\u6574\uFF0C\u4E43\u7387\u4E00\u800C\u53EF\u51FB\u5341\u3002",
  "#jsrgxianzhu2": "\u8BF1\u4E4B\u4EE5\u5229\uFF0C\u58EB\u8D2A\u4E8E\u5F97\uFF0C\u8BBE\u4F0F\u6295\u673A\uFF0C\u5FC5\u53D6\uFF01",
  "#jsrgguanhuo1": "\u56DB\u9762\u5408\u56F4\uFF0C\u7EB5\u706B\u60CA\u4E4B\uFF0C\u6B64\u6218\u5FC5\u527F\u9EC4\u5DFE\u6B8B\u515A\uFF01",
  "#jsrgguanhuo2": "\u5175\u6709\u5947\u53D8\uFF0C\u4E0D\u5728\u4F17\u5BE1\uFF0C\u5F53\u4EE5\u8BA1\u80DC\u4E4B\uFF01",
  "#jsrgjuxia1": "\u6614\u4E0E\u660E\u516C\u4FF1\u4E3A\u9E3F\u9E44\uFF0C\u4E0D\u610F\u660E\u516C\u4ECA\u4E3A\u51E4\u7687\u8033\uFF01",
  "#jsrgjuxia2": "\u5929\u4E0B\u4E8B\u5728\u516C\uFF0C\u4E49\u771F\u4F55\u6562\u591A\u8A00\u3002",
  "#jsrg_huangfusong:die": "\u4E00\u751F\u4E3A\u56FD\u7EB5\u6A2A\u6C99\u573A\uFF0C\u5948\u4F55\u5BA6\u6D77\u6C89\u6D6E\u3002",
  "#jsrgzhengbing1": "\u5389\u5175\u79E3\u9A6C\uFF0C\u5F85\u654C\u5236\u80DC\u3002",
  "#jsrgzhengbing2": "\u620E\u88C5\u65E2\u6574\uFF0C\u5982\u7FBD\u6263\u5F26\u3002",
  "#jsrgtuwei1": "\u6210\u8D25\u4E4B\u673A\uFF0C\u5728\u6B64\u4E00\u6218\uFF01",
  "#jsrgtuwei2": "\u4E00\u76F8\u4E0E\u4E00\uFF0C\u52C7\u8005\u5F97\u524D\uFF01",
  "#jsrg_zhangliao:die": "\u75C5\u5384\u7F20\u8EAB\uFF0C\u541B\u6069\u96BE\u62A5\u2026\u2026",
  "#jsrglonglin1": "\u6C5F\u5C71\u5317\u671B\uFF0C\u7184\u5929\u4E0B\u70FD\u706B\uFF01",
  "#jsrglonglin2": "\u9F99\u541F\u9707\u4E5D\u5DDE\uFF0C\u7FFC\u5C55\u853D\u65E5\u6708\uFF01",
  "#jsrgzhendan1": "\u5339\u9A6C\u884C\u5357\u5317\uFF0C\u4F55\u6687\u95EE\u6B7B\u751F\uFF01",
  "#jsrgzhendan2": "\u7EB5\u5343\u4E07\u4EBA\uFF0C\u543E\u5F80\u77E3\uFF01",
  "#jsrg_zhaoyun:die": "\u5317\u4F10\uFF01\u5317\u4F10\uFF1F\u5317\u4F10\u2026\u2026",
  "#jsrgsaojian1": "\u4ECA\u67D0\u4F5C\u53F8\u96B6\uFF0C\u6B64\u66F9\u5B50\u5B89\u5F97\u5BB9\u4E4E\uFF01",
  "#jsrgsaojian2": "\u6EE1\u671D\u866B\u8C78\uFF0C\u4F55\u4EE5\u8A00\u653F\uFF0C\u5FC5\u8BDB\u4E4B\uFF01",
  "#jsrgsaojian3": "\u54CE\uFF0C\u5978\u8DEF\u65E2\u751F\uFF0C\u518D\u96BE\u5C3D\u9664\uFF01",
  "#jsrg_yangqiu:die": "\u81E3\u4F55\u6562\u8FDD\u541B\u8A00\uFF1F\u4F46\u6050\u751F\u7978\u60A3\u554A\uFF01",
  "#jsrgxiezheng1": "\u70C8\u7956\u660E\u7687\u5E1D\u4E58\u8206\u4ECD\u51FA\uFF0C\u965B\u4E0B\u4F55\u59A8\u6548\u4E4B\u3002",
  "#jsrgxiezheng2": "\u965B\u4E0B\u5B9C\u8A93\u4E34\u620E\uFF0C\u4F7F\u5C06\u58EB\u5F97\u51ED\u5929\u5A01\u3002",
  "#jsrgxiezheng_jin_jsrg_simazhao1": "\u65E2\u5F97\u4F17\u5C06\u4E4B\u529B\uFF0C\u4F55\u6101\u8D3C\u4E0D\u5F97\u5E73\uFF1F",
  "#jsrgxiezheng_jin_jsrg_simazhao2": "\u9006\u8D3C\u8D77\u5175\u4F5C\u4E71\uFF0C\u8BF8\u4F4D\u65E0\u5FC3\u62A5\u56FD\u4E4E\uFF1F",
  "#jsrgqiantun1": "\u8F85\u56FD\u81E3\u4E4B\u672C\u5206\uFF0C\u4F55\u6562\u56FE\u4E8E\u7984\u52CB\u3002",
  "#jsrgqiantun2": "\u8700\u8D3C\u5434\u5BC7\u672A\u706D\uFF0C\u81E3\u672A\u53EF\u53D7\u6B64\u6B8A\u8363\u3002",
  "#jsrgqiantun3": "\u965B\u4E0B\u4E00\u56FD\u4E4B\u541B\uFF0C\u4E0D\u53EF\u4F7F\u4EE5\u5C0F\u6027\u3002",
  "#jsrgqiantun4": "\u8BB2\u7ECF\u5BB4\u7B75\uFF0C\u5B9E\u975E\u6CBB\u56FD\u4E4B\u9053\u4E5F\u3002",
  "#jsrgweisi1": "\u4E0A\u8005\u6151\u654C\u4EE5\u5A01\uFF0C\u706D\u654C\u4EE5\u52BF\u3002",
  "#jsrgweisi2": "\u54FC\uFF0C\u6C42\u5B58\u8005\u591A\uFF0C\u672A\u89C1\u6C42\u6B7B\u8005\u4E5F\u3002",
  "#jsrgweisi3": "\u672A\u60F3\u9006\u8D3C\u533A\u533A\uFF0C\u7ADF\u7136\u597D\u7269\u751A\u5DE8\u3002",
  "#jsrgzhaoxiong1": "\u82E5\u5F97\u706D\u8700\u4E4B\u529F\uFF0C\u4F55\u4E0D\u53EF\u53D7\u7985\u4E3A\u5E1D\u3002",
  "#jsrgzhaoxiong2": "\u5DF2\u6781\u4EBA\u81E3\u4E4B\u8D35\uFF0C\u5F53\u4E00\u5C1D\u4EBA\u4E3B\u4E4B\u5A01\u3002",
  "#jsrgdangyi1": "\u54FC\uFF01\u65A9\u9996\u793A\u4F17\uFF0C\u4EE5\u5106\u6548\u5C24\u3002",
  "#jsrgdangyi2": "\u6C5D\u7B49\u4ECD\u5B58\u5F02\u5FC3\uFF0C\u53EF\u89C1\u5FC3\u5B58\u9B4F\u9619\u3002",
  "#jsrg_simazhao:die": "\u66F9\u9AE6\u5C0F\u513F\u7ADF\u6709\u5982\u6B64\u809D\u80C6\u2026\u2026\u6211\u5B9E\u4E0D\u7518\u3002",
  "#jin_jsrg_simazhao:die": "\u613F\u6211\u664B\u795A\uFF0C\u4E07\u4E16\u4E0D\u6613\uFF0C\u56FD\u8FD0\u6C38\u660C\u3002",
  "#jsrgshanzheng1": "\u965B\u4E0B\u4E8E\u6B64\u9053\u4E0D\u660E\uFF0C\u672C\u540E\u4E14\u4EE3\u4E3A\u7406\u653F\u3002",
  "#jsrgshanzheng2": "\u8BCF\u547D\u7686\u4ECE\u6211\u51FA\uFF0C\u8BF8\u541B\u5F53\u77E5\u8C01\u4E3A\u8FD9\u4E00\u56FD\u4E4B\u4E3B\u3002",
  "#jsrgshanzheng3": "\u54FC\uFF01\u518D\u6709\u72AF\u8005\uFF0C\u7686\u6709\u5982\u6B64\u4EBA\u3002",
  "#jsrgshanzheng4": "\u5C14\u7B49\u7F6A\u8BC1\uFF0C\u53EF\u4FF1\u5728\u672C\u5BAB\u624B\u4E2D\u3002",
  "#jsrgxiongbao1": "\u4E0D\u8BBA\u6C5D\u7528\u4F55\u6CD5\uFF0C\u672C\u540E\u53EA\u8981\u6B7B\u7684\u3002",
  "#jsrgxiongbao2": "\u4E14\u6162\uFF0C\u82E5\u4E8B\u6709\u4E0D\u83B7\u5927\u53EF\u884C\u96F7\u9706\u624B\u6BB5\u3002",
  "#jsrgliedu1": "\u597D\u4E2A\u8D31\u5A62\uFF0C\u770B\u6765\u7559\u4E0D\u5F97\u4F60\u3002",
  "#jsrgliedu2": "\u5F85\u672C\u540E\u5F00\u819B\u7834\u809A\uFF0C\u4E00\u9A8C\u662F\u5B50\u662F\u5973\u3002",
  "#jsrg_jiananfeng:die": "\u53EA\u6068\u672A\u65E9\u4E0B\u6740\u624B\uFF0C\u81F4\u6709\u4ECA\u65E5\u9669\u5883\u3002",
  "#jsrgciyin1": "\u4ECA\u8499\u6069\u8BCF\uFF0C\u5BF8\u5FC3\u96BE\u8868\uFF0C\u7136\u5FF5\u7956\u6BCD\uFF0C\u8BDA\u96BE\u4E0A\u9053\u3002",
  "#jsrgciyin2": "\u662F\u81E3\u5C3D\u8282\u4E8E\u965B\u4E0B\u4E4B\u65E5\u957F\uFF0C\u62A5\u517B\u5218\u4E4B\u65E5\u77ED\u4E5F\u3002",
  "#jsrgciyin3": "\u81E3\u4EA1\u56FD\u8D31\u4FD8\uFF0C\u8499\u965B\u4E0B\u7D2F\u5F81\u4E0D\u5F03\uFF0C\u6562\u4E0D\u9668\u9996\u4EE5\u62A5\u3002",
  "#jsrgchendu1": "\u613F\u965B\u4E0B\u77DC\u60AF\u611A\u8BDA\uFF0C\u542C\u81E3\u5FAE\u5FD7\uFF0C\u5EB6\u5218\u4FA5\u5E78\uFF0C\u4FDD\u5352\u4F59\u5E74\u3002",
  "#jsrgchendu2": "\u81E3\u65E0\u7956\u6BCD\uFF0C\u65E0\u4EE5\u81F3\u4ECA\u65E5\uFF1B\u7956\u6BCD\u65E0\u81E3\uFF0C\u65E0\u4EE5\u7EC8\u4F59\u5E74\u3002",
  "#jsrg_limi:die": "\u4EBA\u4EA6\u6709\u8A00\uFF0C\u6709\u56E0\u6709\u7F18\u3002\u5B98\u65E0\u4E2D\u4EBA\uFF0C\u4E0D\u5982\u5F52\u7530\u3002",
  "#jsrgfennan1": "\u5E78\u5F97\u965B\u4E0B\u539A\u4EFB\uFF0C\u543E\u5F53\u4EA1\u547D\u6218\u573A\uFF0C\u4EE5\u62A5\u6240\u53D7\u3002",
  "#jsrgfennan2": "\u654C\u867D\u4E07\u4F17\u4E4B\u6570\uFF0C\u4EE5\u543E\u4E4B\u8C0B\uFF0C\u6613\u4E3A\u5E73\u4E4B\u3002",
  "#jsrgxunji1": "\u5929\u7EDF\u4E4B\u5883\uFF0C\u5C82\u5BB9\u4E11\u864F\u72AF\u8FB9\u3002",
  "#jsrgxunji2": "\u51C9\u5DDE\u6709\u5371\uFF0C\u81E3\u8005\u5F53\u6D4E\u3002",
  "#jsrg_malong:die": "\u60DF\u613F\u957F\u5B88\u8FB9\u5883\uFF0C\u4E0D\u4F7F\u767E\u59D3\u4E3A\u864F\u6240\u6270\u3002",
  "#jsrgchengliu1": "\u987A\u6D41\u9F13\u68F9\uFF0C\u5F84\u9020\u4E09\u5C71\u3002",
  "#jsrgchengliu2": "\u4ECA\u5A01\u540D\u5DF2\u8457\uFF0C\u5F53\u76F4\u53D6\u654C\u90FD\u3002",
  "#jsrgjianlou1": "\u4F5C\u8239\u4E03\u8F7D\uFF0C\u4EE5\u5907\u4F10\u5434\u3002",
  "#jsrgjianlou2": "\u5949\u8BCF\u4FEE\u821F\u8230\uFF0C\u5F85\u673A\u4F10\u5B59\u5434\u3002",
  "#jsrg_wangjun:die": "\u543E\u529F\u5927\u65E0\u5339\uFF0C\u4F46\u4E3A\u6D51\u7236\u5B50\u6240\u6291\u800C\u5DF2\u3002",
  "#jsrgzuozhan1": "\u9996\u4E49\u96BE\u6210\u5927\u4E8B\uFF0C\u4E14\u5F85\u543E\u4E4B\u826F\u673A\uFF01",
  "#jsrgzuozhan2": "\u5929\u4E0B\u98CE\u4E91\u53D8\u5E7B\uFF0C\u4F55\u987B\u6025\u4E8E\u4E00\u65F6\uFF01",
  "#jsrgzuozhan3": "\u5C06\u519B\u5FE0\u5FC3\u53EF\u9274\uFF0C\u65E5\u6708\u662D\u5F70\uFF01",
  "#jsrgzuozhan4": "\u662D\u4F2F\u65E7\u515A\u7686\u4E3A\u5176\u8BDB\uFF0C\u543E\u53C8\u5C82\u80FD\u5B89\u5750\uFF01",
  "#jsrgcuibing1": "	\u5185\u636E\u6DEE\u5357\uFF0C\u5916\u8054\u5B59\u5434\uFF0C\u5FC5\u53EF\u529F\u6210\uFF01",
  "#jsrgcuibing2": "\u6DEE\u5357\u53EF\u4E0E\u5434\u5BC7\uFF0C\u4EA6\u4E0D\u4E88\u6C5D\u53F8\u9A6C\u4E00\u65CF\uFF01",
  "#jsrgcuibing3": "\u6B8B\u9633\u5B64\u57CE\uFF0C\u5F53\u9274\u543E\u4E4B\u4E39\u5FC3\uFF01",
  "#jsrgcuibing4": "\u56F0\u517D\u4E4B\u4E89\uFF0C\u53EA\u6C42\u7389\u788E\u51B0\u6467\uFF01",
  "#jsrgcuibing5": "\u518D\u5B88\u6570\u65E5\uFF0C\u5FC5\u5F97\u4E1C\u5434\u63F4\u519B\uFF01",
  "#jsrglangan1": "\u7CAE\u8349\u4E0D\u81F3\uFF0C\u6DEE\u5357\u5C8C\u5C8C\u53EF\u5371\u2026\u2026",
  "#jsrglangan2": "\u6211\u5927\u4E49\u4E4B\u519B\uFF0C\u4F55\u4EE5\u81F3\u6B64\u2026\u2026",
  "#jsrg_zhugedan:die": "\u5927\u4E49\u8F7D\u5929\uFF0C\u5B88\u5FE0\u8986\u5730\uFF01",
  "#jsrgfuzhen1": "\u82E5\u4E0D\u62FC\u6B7B\u4E00\u6218\uFF0C\u4F55\u4EE5\u8BDB\u6B64\u56FD\u8D3C\uFF01",
  "#jsrgfuzhen2": "\u867D\u4E3A\u8D25\u52BF\uFF0C\u9E2F\u4EA6\u6709\u9669\u4E2D\u53D6\u80DC\u4E4B\u6CD5\uFF01",
  "#jsrgfuzhen3": "\u9F13\u566A\u800C\u590D\u8FDB\u4E4B\uFF0C\u5FC5\u53D6\u8001\u8D3C\u4E4B\u9996\uFF01",
  "#jsrgfuzhen4": "\u4E00\u9F13\u4E71\u5176\u5FC3\uFF0C\u540E\u5FC5\u7834\u4E4B\uFF01",
  "#jsrg_wenyang:die": "\u6068\u4E0D\u5F97\u624B\u5203\u53F8\u9A6C\u8001\u8D3C\uFF0C\u81F4\u5176\u6709\u6B8B\u751F\u4E4B\u673A\u2026\u2026",
  "#jsrgchaozheng1": "\u4F55\u6545\u4E89\u8BBA\u65E0\u4F11\uFF1F\u671D\u5802\u81EA\u6709\u516C\u8BBA\u3002",
  "#jsrgchaozheng2": "\u4ECA\u65E5\u4E4B\u8A00\uFF0C\u65E0\u662F\u65E0\u975E\uFF0C\u7686\u4E3A\u6211\u5927\u6C49\u793E\u7A37\u3002",
  "#jsrgchaozheng3": "\u8BF8\u537F\u4E00\u5FC3\u4E3A\u516C\uFF0C\u5927\u6C49\u4E2D\u5174\u53EF\u671F\uFF01",
  "#jsrgchaozheng4": "\u671D\u91CE\u7686\u8BBA\u670B\u515A\u4E4B\u79C1\uFF0C\u6B32\u7F6E\u6715\u4E8E\u4F55\u5904\uFF01",
  "#jsrgshenchong1": "\u5929\u5B50\u8FD1\u524D\uFF0C\u5C82\u66F0\u65E0\u4EBA\uFF1F\u8D4F\uFF01",
  "#jsrgshenchong2": "\u8BF8\u81E3\u7686\u4E3A\u5DF1\u5229\uFF0C\u552F\u6C5D\u72EC\u8BA8\u6715\u5FC3\u3002",
  "#jsrgjulian1": "\u6715\u805A\u5929\u4E0B\u4E4B\u8D22\uFF0C\u5C82\u4E0D\u4E3A\u5929\u4E0B\u4E4B\u4E8B\u4E4E\uFF1F",
  "#jsrgjulian2": "\u82E5\u4E3A\u6C49\u5BB6\u4E2D\u5174\uFF0C\u6715\u53C8\u4F55\u60DC\u6B64\u91D1\u94F6\u4E4B\u7269\uFF01",
  "#jsrgjulian3": "\u5929\u4E0B\u65E2\u65E0\u8D24\u624D\uFF0C\u4E0D\u77E5\u6C11\u6709\u95F2\u8D22\u5426\uFF1F\u54C8\u54C8\u54C8\uFF01",
  "#jsrgjulian4": "\u5E9C\u4ED3\u56FD\u5E93\uFF0C\u7686\u5F52\u6715\u6709\uFF01",
  "#jsrg_liuhong:die": "\u4E2D\u5174\u65E0\u671B\uFF0C\u552F\u5C06\u5927\u5FD7\u6258\u4E8E\u6B64\u5251\u2026\u2026",
  "#jsrgzhaobing1": "\u6B64\u4E8B\uFF0C\u4FBF\u4F9D\u672C\u521D\u4E4B\u8A00\u3002",
  "#jsrgzhaobing2": "\u8BF8\u4FAF\u5175\u9A6C\uFF0C\u7686\u542C\u6211\u8C03\u9063\u3002",
  "#jsrgzhuhuan1": "\u6740\u4E86\u4F60\u4EEC\uFF0C\u5929\u4E0B\u90FD\u662F\u6211\u8BF4\u4E86\u7B97\uFF01",
  "#jsrgzhuhuan2": "\u6574\u987F\u5929\u4E0B\uFF0C\u4E3A\u56FD\u9664\u5BB3\uFF01",
  "#jsrgyanhuo1": "\u9644\u8089\u4E4B\u86C6\uFF0C\u4E5F\u60F3\u5F11\u4E3B\uFF1F",
  "#jsrgyanhuo2": "\u965B\u4E0B\u5728\u54EA\u513F\uFF1F\u965B\u4E0B\u5728\u54EA\u513F\uFF01",
  "#jsrg_hejin:die": "\u592A\u540E\u8BCF\u6211\u5165\u5BAB\uFF0C\u6C5D\u7B49\u8FD9\u662F\u4F55\u610F\uFF1F\uFF01",
  "#jsrgshelun1": "\u8463\u8D3C\u65E2\u6B7B\uFF0C\u51C9\u5DDE\u65E7\u90E8\u5F53\u6709\u5904\u7F6E\u3002",
  "#jsrgshelun2": "\u6B64\u4E8B\u751A\u96BE\u5B9A\u593A\uFF0C\u8FD8\u8BF7\u8BF8\u516C\u5171\u8BAE\u3002",
  "#jsrgshelun3": "\u6B64\u8F88\u4F55\u7F6A\uFF1F\u4F46\u4E3A\u5176\u4E3B\uFF0C\u4E0D\u8DB3\u6740\u4E4B\u3002",
  "#jsrgshelun4": "\u4ECA\u4E0D\u5C60\u6B64\u9006\u519B\uFF0C\u4F55\u6170\u5173\u4E1C\u4E49\u58EB\u4E4B\u5FC3\uFF1F",
  "#jsrgfayi1": "\u543E\u9664\u8463\u8D3C\uFF0C\u671D\u91CE\u81EA\u662F\u543E\u4E00\u8A00\u4E4B\u5802\u3002",
  "#jsrgfayi2": "\u5FF5\u79C1\u60E0\u800C\u5FD8\u516C\u4E49\uFF0C\u5176\u4E0E\u8463\u8D3C\u540C\u7F6A\uFF01",
  "#jsrg_wangyun:die": "\u7F62\u5175\u4E0D\u6210\uFF0C\u65B0\u4E71\u53C8\u8D77\u2026\u2026\u8001\u592B\u5F53\u4EE5\u6B7B\u8C22\u5929\u4E0B\u2026\u2026",
  "#jsrgzhenglve1": "\u81E3\u5949\u965B\u4E0B\u4E4B\u547D\uFF0C\u4EE5\u4F10\u4E71\u81E3\u3002",
  "#jsrgzhenglve2": "\u965B\u4E0B\u4E14\u5B89\u5750\u5BAB\u4E2D\uFF0C\u5F85\u81E3\u4E4B\u6377\u62A5\u3002",
  "#jsrgzhenglve3": "\u9F50\u6853\u4E4B\u529F\uFF0C\u552F\u9738\u53EF\u5F70\u738B\u9053\u3002",
  "#jsrgzhenglve4": "\u664B\u516C\u4EA6\u9738\uFF0C\u7136\u4EA6\u8EAC\u5949\u5468\u738B\u3002",
  "#jsrghuilie1": "\u5949\u8F9E\u4F10\u7F6A\uFF0C\u65CC\u9EBE\u5357\u6307\uFF0C\u6B32\u8BF7\u5C06\u519B\u4F1A\u730E\u4E8E\u5434\u3002",
  "#jsrghuilie2": "\u5B9D\u96D5\u5F13\uFF0C\u91D1\u921A\u7BAD\uFF0C\u81E3\u4E5E\u4E3A\u965B\u4E0B\u730E\u5929\u4E0B\u4E4B\u4E0D\u81E3\u3002",
  "#jsrgpingrong1": "\u5175\u8D35\u795E\u901F\uFF0C\u52FF\u5931\u6B64\u8BA8\u8D3C\u826F\u673A\u3002",
  "#jsrgpingrong2": "\u4EE5\u6218\u5E73\u620E\uFF0C\u4EE5\u6B66\u6B62\u6208\u3002",
  "#jsrgpingrong3": "\u6CBB\u4E16\u5321\u4EE5\u4EC1\u5FB7\uFF0C\u4E71\u4E16\u5F53\u7528\u91CD\u5178\u3002",
  "#jsrg_caocao:die": "\u672C\u6B32\u5F81\u897F\u8BA8\u8D3C\uFF0C\u4E3A\u56FD\u6548\u547D\uFF0C\u5948\u4F55\u5929\u547D\u2026\u2026\u5509\u2026\u2026",
  "#jsrgjishan1": "\u5200\u5175\u7F6A\u5728\u6211\uFF0C\u800C\u767E\u59D3\u4F55\u8F9C\u8036\uFF1F",
  "#jsrgjishan2": "\u5907\u5B81\u613F\u4E00\u6B7B\uFF0C\u53EA\u6C42\u767E\u59D3\u5F97\u5B89\u3002",
  "#jsrgjishan3": "\u6C11\u82E5\u5F97\u5B89\uFF0C\u5219\u5929\u4E0B\u5B89\u77E3\uFF01",
  "#jsrgjishan4": "\u52FF\u4EE5\u6076\u5C0F\u800C\u4E3A\u4E4B\uFF0C\u52FF\u4EE5\u5584\u5C0F\u800C\u4E0D\u4E3A\u3002",
  "#jsrgzhenqiao1": "\u5251\u51FA\u9798\u9E23\uFF0C\u5F15\u5F97\u9F99\u541F\u6D77\u5185\uFF01",
  "#jsrgzhenqiao2": "\u9CB2\u9E4F\u4E4B\u5FD7\uFF0C\u5FD7\u5728\u5929\u4E0B\u82CD\u751F\uFF01",
  "#jsrg_liubei:die": "\u697C\u6851\u7FBD\u8446\uFF0C\u9EC4\u7CB1\u4E00\u68A6\u2026\u2026",
  "#jsrgpingtao1": "\u8463\u8D3C\u52BF\u8D25\u5728\u5373\uFF0C\u8BF8\u516C\u4F55\u6545\u4E0D\u524D\u3002",
  "#jsrgpingtao2": "\u6B43\u8840\u4E3A\u76DF\uFF0C\u8A93\u8BDB\u6B64\u56FD\u8D3C\u3002",
  "#jsrgjuelie1": "\u4F20\u4EE4\u6240\u90E8\u5175\u9A6C\uFF0C\u5B9A\u7EDD\u8463\u8D3C\u540E\u8DEF\u3002",
  "#jsrgjuelie2": "\u4ECA\u5F53\u5937\u6C5D\u4E09\u65CF\uFF0C\u53BF\u793A\u56DB\u6D77\u3002",
  "#jsrgjuelie3": "\u6D1B\u9633\u5DF2\u5728\u773C\u4E0B\uFF0C\u83AB\u8BA9\u8463\u8D3C\u8F7B\u9003\u3002",
  "#jsrgjuelie4": "\u706B\u52BF\u523B\u4E0D\u5BB9\u7F13\uFF0C\u5168\u519B\u901F\u901F\u8FDB\u53D1\u3002",
  "#jsrg_sunjian:die": "\u82E5\u8FDD\u6B64\u8A93\uFF0C\u67D0\u5FC5\u4E3A\u4E07\u7BAD\u7A7F\u5FC3\uFF01"
};
const characterSort = {
  jiangshanrugu_qi: ["jsrg_liuhong", "jsrg_hejin", "jsrg_sunjian", "jsrg_huangfusong", "jsrg_xushao", "jsrg_dongbai", "jsrg_qiaoxuan", "jsrg_yangbiao", "jsrg_kongrong", "jsrg_zhujun", "jsrg_liubei", "jsrg_wangyun", "jsrg_liuyan", "jsrg_caocao", "jsrg_nanhualaoxian"],
  jiangshanrugu_cheng: ["jsrg_sunce", "jsrg_xuyou", "jsrg_lvbu", "jsrg_zhanghe", "jsrg_zoushi", "jsrg_guanyu", "jsrg_chendeng", "jsrg_zhenji", "jsrg_zhangliao", "jsrg_xugong", "jsrg_chunyuqiong"],
  jiangshanrugu_zhuan: ["jsrg_guojia", "jsrg_zhangfei", "jsrg_machao", "jsrg_lougui", "jsrg_zhangren", "jsrg_huangzhong", "jsrg_xiahourong", "jsrg_sunshangxiang", "jsrg_pangtong", "jsrg_hansui", "jsrg_zhangchu", "jsrg_xiahouen", "jsrg_fanjiangzhangda"],
  jiangshanrugu_he: ["jsrg_zhugeliang", "jsrg_jiangwei", "jsrg_luxun", "jsrg_zhaoyun", "jsrg_simayi", "jsrg_guoxun", "jsrg_sunlubansunluyu", "jsrg_caofang", "jsrg_sunjun", "jsrg_liuyong", "jsrg_weiwenzhugezhi", "jsrg_zhangxuan", "jsrg_gaoxiang", "jsrg_guozhao"],
  jiangshanrugu_shuai: ["jsrg_yuanshao", "jsrg_caojiewangfu", "jsrg_songhuanghou", "jsrg_zhangjiao", "jsrg_dongzhuo", "jsrg_yangqiu", "jsrg_zhanghuan", "jsrg_liubiao", "jsrg_yl_luzhi", "jsrg_chenfan", "jsrg_zhangju"],
  jiangshanrugu_xing: ["jsrg_malong", "jsrg_lukang", "jsrg_tufashujineng", "jsrg_simaliang", "jin_jsrg_simazhao", "jsrg_simazhao", "jsrg_jiananfeng", "jsrg_wenyang", "jsrg_zhugedan", "jsrg_wangjun", "jsrg_limi", "jsrg_dengai"]
};
const characterSortTranslate = {
  jiangshanrugu_qi: "\u6C5F\u5C71\u5982\u6545\xB7\u8D77",
  jiangshanrugu_cheng: "\u6C5F\u5C71\u5982\u6545\xB7\u627F",
  jiangshanrugu_zhuan: "\u6C5F\u5C71\u5982\u6545\xB7\u8F6C",
  jiangshanrugu_he: "\u6C5F\u5C71\u5982\u6545\xB7\u5408",
  jiangshanrugu_shuai: "\u6C5F\u5C71\u5982\u6545\xB7\u8870",
  jiangshanrugu_xing: "\u6C5F\u5C71\u5982\u6545\xB7\u5174"
};
game.import("character", function() {
  return {
    name: "jsrg",
    connect: true,
    character: { ...characters },
    characterSort: {
      jsrg: characterSort
    },
    characterSubstitute: {
      jsrg_simazhao: [["jin_jsrg_simazhao", []]]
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
