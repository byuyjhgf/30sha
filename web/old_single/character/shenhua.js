import { lib, get, ui, game, _status } from "noname";
const characters = {
  re_huangzhong: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["xinliegong"]
  },
  old_zhoutai: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["gzbuqu"]
  },
  old_caoren: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["jushou"],
    dieAudios: ["new_caoren"]
  },
  re_xuhuang: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["duanliang", "jiezi"]
  },
  re_pangde: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["mashu", "jianchu"]
  },
  re_xiahouyuan: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["xinshensu"],
    names: "\u590F\u4FAF|\u6E0A"
  },
  re_weiyan: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["xinkuanggu", "qimou"]
  },
  xiaoqiao: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["retianxiang", "hongyan"],
    names: "\u6865|null"
  },
  sp_zhangjiao: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["releiji", "guidao", "huangtian"],
    isZhugong: true
  },
  re_yuji: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["xinfu_guhuo"]
  },
  sp_zhugeliang: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["bazhen", "huoji", "kanpo"],
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  pangtong: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["lianhuan", "oldniepan"]
  },
  xunyu: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["quhu", "jieming"],
    clans: ["\u988D\u5DDD\u8340\u6C0F"]
  },
  dianwei: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["qiangxix"]
  },
  taishici: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["tianyi"],
    names: "\u592A\u53F2|\u6148"
  },
  yanwen: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["shuangxiong"],
    names: "\u989C|\u826F-\u6587|\u4E11"
  },
  re_yuanshao: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["luanji", "xueyi"],
    isZhugong: true,
    dieAudios: ["yuanshao"]
  },
  menghuo: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["huoshou", "zaiqixx", "twqiushou"],
    isZhugong: true,
    doubleGroup: ["shu", "qun"]
  },
  zhurong: {
    sex: "female",
    group: "shu",
    hp: 4,
    skills: ["juxiang", "lieren"],
    doubleGroup: ["shu", "qun"],
    names: "null|null"
  },
  caopi: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["xingshang", "fangzhu", "songwei"],
    isZhugong: true
  },
  re_lusu: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["haoshi", "dimeng"]
  },
  sunjian: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["gzyinghun"]
  },
  dongzhuo: {
    sex: "male",
    group: "qun",
    hp: 8,
    skills: ["jiuchi", "roulin", "benghuai", "baonue"],
    isZhugong: true
  },
  jiaxu: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["luanwu", "wansha", "weimu"]
  },
  jiangwei: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["tiaoxin", "zhiji"]
  },
  liushan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["xiangle", "fangquan", "ruoyu"],
    isZhugong: true
  },
  zhanghe: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["qiaobian"]
  },
  dengai: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["tuntian", "zaoxian"]
  },
  sunce: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["jiang", "hunzi", "zhiba"],
    isZhugong: true
  },
  zhangzhang: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["zhijian", "guzheng"],
    names: "\u5F20|\u662D-\u5F20|\u7EAE"
  },
  caiwenji: {
    sex: "female",
    group: "qun",
    hp: 3,
    skills: ["beige", "duanchang"]
  },
  zuoci: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["huashen", "xinsheng"]
  },
  wangji: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["qizhi", "jinqu"]
  },
  yanyan: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["nzry_juzhan"]
  },
  wangping: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["nzry_feijun", "nzry_binglve"]
  },
  luji: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["nzry_huaiju", "nzry_yili", "nzry_zhenglun"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  sunliang: {
    sex: "male",
    group: "wu",
    hp: 3,
    skills: ["nzry_kuizhu", "nzry_zhizheng", "nzry_lijun"],
    isZhugong: true
  },
  xuyou: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["nzry_chenglve", "nzry_shicai", "nzry_cunmu"]
  },
  yl_luzhi: {
    sex: "male",
    group: "qun",
    hp: 3,
    skills: ["nzry_mingren", "nzry_zhenliang"]
  },
  kuailiangkuaiyue: {
    sex: "male",
    group: "wei",
    hp: 3,
    skills: ["nzry_jianxiang", "nzry_shenshi"],
    names: "\u84AF|\u826F-\u84AF|\u8D8A"
  },
  guanqiujian: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["zhengrong", "hongju"],
    names: "\u6BCC\u4E18|\u4FED"
  },
  haozhao: {
    sex: "male",
    group: "wei",
    hp: 4,
    skills: ["drlt_zhengu"]
  },
  zhugezhan: {
    sex: "male",
    group: "shu",
    hp: 3,
    skills: ["xinfu_zuilun", "xinfu_fuyin"],
    names: "\u8BF8\u845B|\u77BB",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  lukang: {
    sex: "male",
    group: "wu",
    hp: 4,
    skills: ["drlt_qianjie", "drlt_jueyan", "drlt_poshi"],
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  yl_yuanshu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["drlt_yongsi", "drlt_weidi"],
    isZhugong: true
  },
  zhangxiu: {
    sex: "male",
    group: "qun",
    hp: 4,
    skills: ["drlt_xiongluan", "drlt_congjian", "twjuxiang"],
    isZhugong: true
  },
  chendao: {
    sex: "male",
    group: "shu",
    hp: 4,
    skills: ["dcwanglie"]
  },
  zhoufei: {
    sex: "female",
    group: "wu",
    hp: 3,
    skills: ["olliangyin", "olkongsheng"],
    names: "\u5468|null"
  }
};
const cards = {};
const pinyins = {};
const skills = {
  //庞统写法修改
  lianhuan: {
    audio: 2,
    hiddenCard(player, name) {
      return name == "tiesuo" && player.hasCard((card) => get.suit(card) == "club", "sh");
    },
    enable: "chooseToUse",
    filter(event, player) {
      if (!player.hasCard((card) => get.suit(card) == "club", "sh")) {
        return false;
      }
      return event.type == "phase" || event.filterCard(get.autoViewAs({ name: "tiesuo" }, "unsure"), player, event);
    },
    position: "hs",
    filterCard(card, player, event) {
      if (!event) {
        event = _status.event;
      }
      if (get.suit(card) != "club") {
        return false;
      }
      if (event.type == "phase" && get.position(card) != "s" && player.canRecast(card)) {
        return true;
      } else {
        if (game.checkMod(card, player, "unchanged", "cardEnabled2", player) === false) {
          return false;
        }
        const cardx = get.autoViewAs({ name: "tiesuo" }, [card]);
        return event._backup.filterCard(cardx, player, event);
      }
    },
    filterTarget(fuck, player, target) {
      const card = ui.selected.cards[0], event = _status.event, backup = event._backup;
      if (!card || game.checkMod(card, player, "unchanged", "cardEnabled2", player) === false) {
        return false;
      }
      const cardx = get.autoViewAs({ name: "tiesuo" }, [card]);
      return backup.filterCard(cardx, player, event) && backup.filterTarget(cardx, player, target);
    },
    selectTarget() {
      const card = ui.selected.cards[0], event = _status.event, player = event.player, backup = event._backup;
      let recast = false, use = false;
      const cardx = get.autoViewAs({ name: "tiesuo" }, [card]);
      if (event.type == "phase" && player.canRecast(card)) {
        recast = true;
      }
      if (card && game.checkMod(card, player, "unchanged", "cardEnabled2", player) !== false) {
        if (backup.filterCard(cardx, player, event)) {
          use = true;
        }
      }
      if (!use) {
        return [0, 0];
      } else {
        const select = backup.selectTarget(cardx, player);
        if (recast && select[0] > 0) {
          select[0] = 0;
        }
        return select;
      }
    },
    filterOk() {
      const card = ui.selected.cards[0], event = _status.event, player = event.player, backup = event._backup;
      const selected = ui.selected.targets.length;
      let recast = false, use = false;
      const cardx = get.autoViewAs({ name: "tiesuo" }, [card]);
      if (event.type == "phase" && player.canRecast(card)) {
        recast = true;
      }
      if (card && game.checkMod(card, player, "unchanged", "cardEnabled2", player) !== false) {
        if (backup.filterCard(cardx, player, event)) {
          use = true;
        }
      }
      if (recast && selected == 0) {
        return true;
      } else if (use) {
        const select = backup.selectTarget(cardx, player);
        if (select[0] <= -1) {
          return true;
        }
        return selected >= select[0] && selected <= select[1];
      }
    },
    ai1(card) {
      return 6 - get.value(card);
    },
    ai2(target) {
      const player = get.player();
      const card = ui.selected.cards[0], event = _status.event, backup = event._backup;
      if (!card || game.checkMod(card, player, "unchanged", "cardEnabled2", player) === false) {
        return 0;
      }
      const cardx = get.autoViewAs({ name: "tiesuo" }, [card]);
      if (backup.filterCard(cardx, player, event) && backup.filterTarget(cardx, player, target)) {
        return get.effect(target, { name: "tiesuo" }, player, player);
      }
      return 0;
    },
    discard: false,
    lose: false,
    delay: false,
    viewAs(cards2, player) {
      return {
        name: "tiesuo"
      };
    },
    prepare: () => true,
    async precontent(event, trigger, player) {
      var _a;
      const result = event.result;
      if (!((_a = result == null ? void 0 : result.targets) == null ? void 0 : _a.length)) {
        delete result.card;
      }
    },
    async content(event, trigger, player) {
      await player.recast(event.cards);
    },
    ai: {
      order(item, player) {
        if (game.hasPlayer((current) => get.effect(current, { name: "tiesuo" }, player, player) > 0) || player.hasCard((card) => get.suit(card) == "club" && player.canRecast(card), "h")) {
          return 8;
        }
        return 1;
      },
      result: { player: 1 }
    }
  },
  //新杀小加强 陈到
  dcwanglie: {
    audio: "drlt_wanglie",
    locked: false,
    mod: {
      targetInRange(card, player, target) {
        if (player.hasSkill("dcwanglie_effect", null, null, false)) {
          return true;
        }
      }
    },
    trigger: {
      player: "useCard"
    },
    filter(event, player) {
      return player.isPhaseUsing() && (event.card.name == "sha" || get.type(event.card) == "trick");
    },
    preHidden: true,
    check(event, player) {
      if (player.hasSkill("dcwanglie2", null, null, false)) {
        return true;
      }
      if (["wuzhong", "kaihua", "dongzhuxianji"].includes(event.card.name)) {
        return false;
      }
      player._wanglie_temp = true;
      let eff = 0;
      for (const i2 of event.targets) {
        eff += get.effect(i2, event.card, player, player);
      }
      delete player._wanglie_temp;
      if (eff < 0) {
        return true;
      }
      if (!player.countCards("h", function(card) {
        return player.hasValueTarget(card, null, true);
      })) {
        return true;
      }
      if (get.tag(event.card, "damage") && !player.needsToDiscard() && !player.countCards("h", function(card) {
        return get.tag(card, "damage") && player.hasValueTarget(card, null, true);
      })) {
        return true;
      }
      return false;
    },
    prompt2(event) {
      return "\u4EE4" + get.translation(event.card) + "\u4E0D\u80FD\u88AB\u54CD\u5E94\uFF0C\u7136\u540E\u672C\u9636\u6BB5\u4F60\u4F7F\u7528\u724C\u53EA\u80FD\u6307\u5B9A\u81EA\u5DF1\u4E3A\u76EE\u6807";
    },
    group: "dcwanglie_startup",
    async content(event, trigger, player) {
      trigger.nowuxie = true;
      trigger.directHit.addArray(game.players);
      player.addTempSkill("dcwanglie2", "phaseUseAfter");
    },
    subSkill: {
      startup: {
        trigger: { player: "phaseUseBegin" },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          player.addTempSkill("dcwanglie_effect", "phaseUseAfter");
        }
      },
      effect: {
        forced: true,
        charlotte: true,
        firstDo: true,
        popup: false,
        trigger: { player: "useCard1" },
        filter(event, player) {
          return event.targets.some((target) => target != player);
        },
        async content(event, trigger, player) {
          player.addMark("dcwanglie_effect", 1, false);
          if (player.countMark("dcwanglie_effect") >= 2) {
            player.removeSkill("dcwanglie_effect");
          }
        },
        onremove: true
      }
    },
    ai: {
      //pretao:true,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (player._wanglie_temp) {
          return false;
        }
        player._wanglie_temp = true;
        const bool = (function() {
          if (["wuzhong", "kaihua", "dongzhuxianji"].includes(arg.card.name)) {
            return false;
          }
          if (get.attitude(player, arg.target) > 0 || !player.isPhaseUsing()) {
            return false;
          }
          let cards2 = player.getCards("h", function(card) {
            return card != arg.card && (!arg.card.cards || !arg.card.cards.includes(card));
          });
          let sha = player.getCardUsable("sha");
          if (arg.card.name == "sha") {
            sha--;
          }
          cards2 = cards2.filter(function(card) {
            if (card.name == "sha" && sha <= 0) {
              return false;
            }
            return player.hasValueTarget(card, null, true);
          });
          if (!cards2.length) {
            return true;
          }
          if (!get.tag(arg.card, "damage")) {
            return false;
          }
          if (!player.needsToDiscard() && !cards2.filter(function(card) {
            return get.tag(card, "damage");
          }).length) {
            return true;
          }
          return false;
        })();
        delete player._wanglie_temp;
        return bool;
      }
    }
  },
  dcwanglie2: {
    charlotte: true,
    mod: {
      playerEnabled(card, player, target) {
        if (player != target) {
          return false;
        }
      }
    }
  },
  //周妃
  olliangyin: {
    audio: "liangyin",
    trigger: {
      global: ["loseAfter", "addToExpansionAfter", "cardsGotoSpecialAfter", "loseAsyncAfter"]
    },
    filter(event, player, name) {
      if (event.name == "lose" || event.name == "loseAsync") {
        return event.getlx !== false && event.toStorage == true;
      }
      if (event.name == "cardsGotoSpecial") {
        return !event.notrigger;
      }
      return true;
    },
    usable: 1,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C", lib.filter.notMe).set("ai", function(target) {
        const player2 = _status.event.player, num = player2.getExpansions("olkongsheng").length - 1;
        const att = get.attitude(player2, target);
        if (att <= 0) {
          return 0;
        }
        if (target.countCards("h") == num && target.isDamaged() && get.recoverEffect(target, player2, player2) > 0) {
          return 3 * att;
        }
        return att;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await game.asyncDraw([player, target].sortBySeat());
      await game.delayx();
      let num = player.getExpansions("olkongsheng").length;
      let check = (player2) => {
        if (!player2.isIn() || player2.isHealthy()) {
          return false;
        }
        return player2.countCards("h") == num;
      };
      if (check(player) || check(target)) {
        const choiceList = ["\u4EE4\u81EA\u5DF1\u56DE\u590D1\u70B9\u4F53\u529B", "\u4EE4" + get.translation(target) + "\u56DE\u590D1\u70B9\u4F53\u529B"];
        const choices = [];
        if (check(player)) {
          choices.push("\u9009\u9879\u4E00");
        } else {
          choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "</span>";
        }
        if (check(target)) {
          choices.push("\u9009\u9879\u4E8C");
        } else {
          choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
        }
        choices.push("cancel2");
        const { control } = await player.chooseControl(choices).set("choiceList", choiceList).set("prompt", "\u826F\u59FB\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D\u4F53\u529B\uFF1F").set("ai", function() {
          const player2 = _status.event.player, target2 = _status.event.getParent().targets[0];
          let list = _status.event.controls.slice(0), eff1 = 0, eff2 = 0;
          if (list.includes("\u9009\u9879\u4E00")) {
            eff1 = get.recoverEffect(player2, player2, player2);
          }
          if (list.includes("\u9009\u9879\u4E8C")) {
            eff2 = get.recoverEffect(target2, player2, player2);
          }
          if (eff1 > Math.max(0, eff2)) {
            return "\u9009\u9879\u4E00";
          }
          if (eff2 > 0) {
            return "\u9009\u9879\u4E8C";
          }
          return "cancel2";
        }).forResult();
        if (control == "\u9009\u9879\u4E00") {
          await player.recover();
        } else if (control == "\u9009\u9879\u4E8C") {
          await target.recover();
        }
      }
    },
    group: "olliangyin_gain",
    subSkill: {
      gain: {
        audio: "liangyin",
        trigger: {
          global: ["loseAfter", "equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          return game.hasPlayer(function(current) {
            const evt = event.getl(current);
            return evt && (evt.xs.length > 0 || evt.ss.length > 0);
          });
        },
        usable: 1,
        async cost(event, trigger, player) {
          if (!player.countCards("he") || !game.hasPlayer((current) => current != player && current.countCards("he") > 0)) {
            return;
          }
          event.result = await player.chooseCardTarget({
            prompt: get.prompt("olliangyin"),
            prompt2: "\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u5E76\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4E5F\u5F03\u7F6E\u4E00\u5F20\u724C",
            position: "he",
            filterCard: lib.filter.cardDiscardable,
            filterTarget(card, player2, target) {
              return target != player2 && target.countCards("he") > 0;
            },
            ai1(card) {
              let player2 = _status.event.player;
              if (_status.event.me) {
                if (get.position(card) === _status.event.me) {
                  return 12 - player2.hp - get.value(card);
                }
                return 0;
              }
              return 5 - get.value(card);
            },
            ai2(target) {
              let player2 = _status.event.player, att = get.attitude(player2, target);
              if (att > 0 && (_status.event.me || target.isHealthy())) {
                return -att;
              }
              if (att > 0 && (target.countCards("he") > target.hp || target.hasCard(function(card) {
                return get.value(card, target) <= 0;
              }, "e"))) {
                return att;
              }
              return -att;
            },
            me: (() => {
              if (player.isHealthy() || get.recoverEffect(player, player, _status.event.player) <= 0) {
                return false;
              }
              let ph = player.countCards("h"), num = player.getExpansions("olkongsheng").length;
              if (ph === num) {
                if (player.hasSkillTag("noh")) {
                  return "h";
                }
                return "e";
              }
              if (ph - 1 === num) {
                return "h";
              }
              return false;
            })()
          }).forResult();
        },
        async content(event, trigger, player) {
          const target = event.targets[0];
          await player.discard(event.cards);
          await target.chooseToDiscard("he", true);
          await game.delayx();
          const num = player.getExpansions("olkongsheng").length;
          const check = (player2) => {
            if (!player2.isIn() || player2.isHealthy()) {
              return false;
            }
            return player2.countCards("h") == num;
          };
          if (check(player) || check(target)) {
            const choiceList = ["\u4EE4\u81EA\u5DF1\u56DE\u590D1\u70B9\u4F53\u529B", "\u4EE4" + get.translation(target) + "\u56DE\u590D1\u70B9\u4F53\u529B"];
            const choices = [];
            if (check(player)) {
              choices.push("\u9009\u9879\u4E00");
            } else {
              choiceList[0] = '<span style="opacity:0.5">' + choiceList[0] + "</span>";
            }
            if (check(target)) {
              choices.push("\u9009\u9879\u4E8C");
            } else {
              choiceList[1] = '<span style="opacity:0.5">' + choiceList[1] + "</span>";
            }
            choices.push("cancel2");
            const { control } = await player.chooseControl(choices).set("choiceList", choiceList).set("prompt", "\u826F\u59FB\uFF1A\u662F\u5426\u4EE4\u4E00\u540D\u89D2\u8272\u56DE\u590D\u4F53\u529B\uFF1F").set("ai", function() {
              const player2 = _status.event.player, target2 = _status.event.getParent().targets[0];
              let list = _status.event.controls.slice(0), eff1 = 0, eff2 = 0;
              if (list.includes("\u9009\u9879\u4E00")) {
                eff1 = get.recoverEffect(player2, player2, player2);
              }
              if (list.includes("\u9009\u9879\u4E8C")) {
                eff2 = get.recoverEffect(target2, player2, player2);
              }
              if (eff1 > Math.max(0, eff2)) {
                return "\u9009\u9879\u4E00";
              }
              if (eff2 > 0) {
                return "\u9009\u9879\u4E8C";
              }
              return "cancel2";
            }).forResult();
            if (control == "\u9009\u9879\u4E00") {
              await player.recover();
            } else if (control == "\u9009\u9879\u4E8C") {
              await target.recover();
            }
          }
        }
      }
    }
  },
  olkongsheng: {
    audio: "kongsheng",
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard("he", [1, player.countCards("he")], get.prompt(event.skill), "\u5C06\u4EFB\u610F\u5F20\u724C\u4F5C\u4E3A\u201C\u7B9C\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A", "allowChooseAll").set("ai", function(card) {
        const player2 = _status.event.player, num = player2.getExpansions("olkongsheng") + ui.selected.cards.length;
        if (ui.selected.cards.length > 0 && game.hasPlayer(function(current) {
          if (current.isHealthy() || get.recoverEffect(current, player2, player2) <= 0) {
            return false;
          }
          const num2 = current.countCards("h", function(card2) {
            if (current != player2) {
              return true;
            }
            return !ui.selected.cards.includes(card2);
          }) + 1;
          return num == num2;
        })) {
          return 0;
        }
        if (get.type(card, null, false) == "equip") {
          for (const i2 of ui.selected.cards) {
            if (get.type(i2, null, false) == "equip") {
              return 0;
            }
          }
          return 5 - get.value(card);
        }
        if (!player2.hasValueTarget(card)) {
          return 1;
        }
        return 0;
      }).forResult();
    },
    async content(event, trigger, player) {
      const next = player.addToExpansion(event.cards, player, "give");
      next.gaintag.add("olkongsheng");
      await next;
    },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    group: "olkongsheng_kessoku",
    subSkill: {
      kessoku: {
        audio: "kongsheng",
        trigger: { player: "phaseJieshuBegin" },
        forced: true,
        locked: false,
        filter(event, player) {
          return player.getExpansions("olkongsheng").filter(function(card) {
            return get.type(card, null, false) != "equip";
          }).length > 0;
        },
        async content(event, trigger, player) {
          let cards2 = player.getExpansions("olkongsheng").filter(function(card) {
            return get.type(card, null, false) != "equip";
          });
          if (cards2.length) {
            await player.gain(cards2, "gain2");
          }
          cards2 = player.getExpansions("olkongsheng");
          if (cards2.length <= 0) {
            return;
          }
          const result = await player.chooseTarget(true, "\u4EE4\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4EE5\u4E0B\u88C5\u5907\u724C", get.translation(cards2)).set("ai", function(target2) {
            const player2 = _status.event.player;
            return get.effect(target2, { name: "losehp" }, player2, player2);
          }).forResult();
          const target = result.targets[0];
          player.line(target, "green");
          while (true) {
            const cards3 = player.getExpansions("olkongsheng").filter(function(i2) {
              return target.hasUseTarget(i2);
            });
            if (cards3.length) {
              let card = cards3[0];
              if (cards3.length > 1) {
                const result2 = await target.chooseButton(true, ["\u9009\u62E9\u8981\u4F7F\u7528\u7684\u88C5\u5907\u724C", cards3]).set("ai", function(button) {
                  return get.order(button.link);
                }).forResult();
                if (!result2.bool) {
                  break;
                }
                card = result2.links[0];
              }
              await target.chooseUseTarget(card, true);
            } else {
              break;
            }
          }
          await target.loseHp();
        }
      }
    }
  },
  //新毌丘俭
  zhengrong: {
    trigger: { player: "useCardToPlayered" },
    audio: "drlt_zhenrong",
    filter(event, player) {
      if (!event.isFirstTarget) {
        return false;
      }
      if (!["basic", "trick"].includes(get.type(event.card))) {
        return false;
      }
      if (get.tag(event.card, "damage")) {
        return game.hasPlayer(function(current) {
          return event.targets.includes(current) && current.countCards("h") >= player.countCards("h") && current.countCards("he") > 0;
        });
      }
      return false;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u5C06\u4E00\u540D\u624B\u724C\u6570\u4E0D\u5C0F\u4E8E\u4F60\u7684\u76EE\u6807\u89D2\u8272\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u6210\u4E3A\u300C\u8363\u300D", function(card, player2, target) {
        return _status.event.targets.includes(target) && target.countCards("h") >= player2.countCards("h") && target.countCards("he") > 0;
      }).set("ai", function(target) {
        return (1 - get.attitude(_status.event.player, target)) / target.countCards("he");
      }).set("targets", trigger.targets).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      const next = player.choosePlayerCard(target, "he", true);
      next.ai = get.buttonValue;
      const result = await next.forResult();
      if (result.bool) {
        const card = result.links[0];
        const next2 = player.addToExpansion(card, "give", "log", target);
        next2.gaintag.add("zhengrong");
        await next2;
      }
    },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
    },
    marktext: "\u8363",
    intro: {
      content: "expansion",
      markcount: "expansion"
    }
  },
  hongju: {
    trigger: { player: "phaseZhunbeiBegin" },
    audio: "drlt_hongju",
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "thunder",
    derivation: "qingce",
    filter(event, player) {
      return player.getExpansions("zhengrong").length >= 3;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const cards2 = player.getExpansions("zhengrong");
      if (cards2.length && player.countCards("h")) {
        const next = player.chooseToMove("\u5F81\u8363\uFF1A\u662F\u5426\u4EA4\u6362\u201C\u8363\u201D\u548C\u624B\u724C\uFF1F");
        next.set("list", [
          [get.translation(player) + "\uFF08\u4F60\uFF09\u7684\u201C\u8363\u201D", cards2],
          ["\u624B\u724C\u533A", player.getCards("h")]
        ]);
        next.set("filterMove", function(from, to) {
          return typeof to != "number";
        });
        next.set("processAI", function(list) {
          const player2 = _status.event.player, cards3 = list[0][1].concat(list[1][1]).sort(function(a, b) {
            return get.value(a) - get.value(b);
          }), cards22 = cards3.splice(0, player2.getExpansions("zhengrong").length);
          return [cards22, cards3];
        });
        const result = await next.forResult();
        if (result.bool) {
          const pushs = result.moved[0], gains = result.moved[1];
          pushs.removeArray(player.getExpansions("zhengrong"));
          gains.removeArray(player.getCards("h"));
          if (pushs.length && pushs.length == gains.length) {
            const next2 = player.addToExpansion(pushs);
            next2.gaintag.add("zhengrong");
            await next2;
            await player.gain(gains, "gain2", "log");
          }
        }
      }
      await player.addSkills("qingce");
      game.log(player, "\u83B7\u5F97\u4E86\u6280\u80FD", "#g\u3010\u6E05\u4FA7\u3011");
      await player.loseMaxHp();
    },
    ai: { combo: "zhengrong" }
  },
  qingce: {
    enable: "phaseUse",
    audio: "drlt_qingce",
    filter(event, player) {
      return player.getExpansions("zhengrong").length > 0 && player.countCards("h") > 0;
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u8BF7\u9009\u62E9\u8981\u83B7\u5F97\u7684\u300C\u8363\u300D", player.getExpansions("zhengrong"), "hidden");
      },
      backup(links, player) {
        return {
          card: links[0],
          filterCard: true,
          position: "h",
          filterTarget(card, player2, target) {
            return target.countDiscardableCards(player2, "ej") > 0;
          },
          delay: false,
          audio: "drlt_qingce",
          content: lib.skill.qingce.contentx,
          ai: {
            result: {
              target(player2, target) {
                const att = get.attitude(player2, target);
                if (att > 0 && (target.countCards("j") > 0 || target.countCards("e", function(card) {
                  return get.value(card, target) < 0;
                }))) {
                  return 2;
                }
                if (att < 0 && target.countCards("e") > 0 && !target.hasSkillTag("noe")) {
                  return -1;
                }
                return 0;
              }
            }
          }
        };
      },
      prompt(links, player) {
        return "\u9009\u62E9\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u83B7\u5F97" + get.translation(links[0]) + "\u5E76\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u88C5\u5907\u533A\u6216\u5224\u5B9A\u533A\u5185\u7684\u4E00\u5F20\u724C";
      }
    },
    async contentx(event, trigger, player) {
      const card = lib.skill.qingce_backup.card;
      await player.gain(card, "gain2", "log");
      if (event.target.countDiscardableCards(player, "ej") > 0) {
        await player.discardPlayerCard("ej", true, event.target);
      }
    },
    ai: {
      combo: "zhengrong",
      order: 8,
      result: {
        player(player) {
          if (game.hasPlayer(function(current) {
            const att = get.attitude(player, current);
            if (att > 0 && current.countCards("j") > 0 || att < 0 && current.countCards("e") > 0) {
              return true;
            }
            return false;
          })) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  //阴雷
  drlt_zhenrong: {
    marktext: "\u8363",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    audio: 2,
    trigger: { source: "damageSource" },
    filter(event, player) {
      return event.player != player && event.player.countCards("h") > player.countCards("h");
    },
    async cost(event, trigger, player) {
      var _a;
      const result = await player.choosePlayerCard("hej", get.prompt(event.skill), trigger.player).set("ai", function(button) {
        const { player: player2, target } = get.event();
        return -get.attitude(player2, target) + 1;
      }).forResult();
      if ((result == null ? void 0 : result.bool) && ((_a = result.links) == null ? void 0 : _a.length)) {
        event.result = result;
        event.result.cards = result.links;
      }
    },
    async content(event, trigger, player) {
      const next = player.addToExpansion(event.cards, trigger.player, "give", "log");
      next.gaintag.add("drlt_zhenrong");
      await next;
    }
  },
  drlt_hongju: {
    skillAnimation: true,
    animationColor: "thunder",
    audio: 2,
    trigger: {
      player: "phaseZhunbeiBegin"
    },
    forced: true,
    unique: true,
    juexingji: true,
    derivation: ["drlt_qingce"],
    filter(event, player) {
      return player.getExpansions("drlt_zhenrong").length >= 3 && game.dead.length > 0;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const cards2 = player.getExpansions("drlt_zhenrong");
      if (cards2.length && player.countCards("h")) {
        const next = player.chooseToMove("\u5F81\u8363\uFF1A\u662F\u5426\u4EA4\u6362\u201C\u8363\u201D\u548C\u624B\u724C\uFF1F");
        next.set("list", [
          [get.translation(player) + "\uFF08\u4F60\uFF09\u7684\u201C\u8363\u201D", cards2],
          ["\u624B\u724C\u533A", player.getCards("h")]
        ]);
        next.set("filterMove", function(from, to) {
          return typeof to != "number";
        });
        next.set("processAI", function(list) {
          const player2 = _status.event.player, cards3 = list[0][1].concat(list[1][1]).sort(function(a, b) {
            return get.value(a) - get.value(b);
          }), cards22 = cards3.splice(0, player2.getExpansions("drlt_zhenrong").length);
          return [cards22, cards3];
        });
        const result = await next.forResult();
        if (result.bool) {
          const pushs = result.moved[0], gains = result.moved[1];
          pushs.removeArray(player.getExpansions("drlt_zhenrong"));
          gains.removeArray(player.getCards("h"));
          if (pushs.length && pushs.length == gains.length) {
            const next2 = player.addToExpansion(pushs);
            next2.gaintag.add("drlt_zhenrong");
            await next2;
            await player.gain(gains, "gain2", "log");
          }
        }
      }
      await player.addSkills("drlt_qingce");
      await player.loseMaxHp();
    },
    ai: {
      combo: "drlt_zhenrong"
    }
  },
  drlt_qingce: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.getExpansions("drlt_zhenrong").length > 0;
    },
    filterTarget(card, player, target) {
      return target.countDiscardableCards(player, "ej") > 0;
    },
    async content(event, trigger, player) {
      const next = player.chooseCardButton(player.getExpansions("drlt_zhenrong"), 1, "\u8BF7\u9009\u62E9\u9700\u8981\u5F03\u7F6E\u7684\u201C\u8363\u201D", true);
      next.ai = (button) => 6 - get.value(button.link);
      const result = await next.forResult();
      if (result.bool) {
        const cards2 = result.links;
        await player.loseToDiscardpile(cards2);
        await player.discardPlayerCard(event.target, "ej", 1, true);
      }
    },
    ai: {
      combo: "drlt_zhenrong",
      order: 13,
      result: {
        target(player, target) {
          if (get.attitude(player, target) > 0 && target.countCards("j") > 0) {
            return 1;
          }
          return -1;
        }
      }
    }
  },
  drlt_zhengu: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return game.hasPlayer((current) => current != player);
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), lib.filter.notMe).set("ai", (target) => {
        const player2 = get.player();
        const num = Math.min(5, player2.countCards("h")) - target.countCards("h");
        const att = get.attitude(player2, target);
        return num * att;
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.addSkill("drlt_zhengu_mark");
      player.markAuto("drlt_zhengu_mark", [target]);
    },
    async sync(player, target) {
      const num = player.countCards("h");
      const num2 = target.countCards("h");
      if (num < num2) {
        await target.chooseToDiscard(num2 - num, true, "h", "allowChooseAll");
      } else {
        await target.drawTo(Math.min(5, num));
      }
    },
    subSkill: {
      mark: {
        charlotte: true,
        onremove: true,
        intro: { content: "\u4F60\u7684\u56DE\u5408\u7ED3\u675F\u65F6\u548C$\u7684\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u5176\u5C06\u624B\u724C\u6478\u81F3\u6216\u5F03\u7F6E\u81F3\u4E0E\u4F60\u624B\u724C\u6570\u76F8\u540C\uFF08\u81F3\u591A\u6478\u81F3\u4E94\u5F20\uFF09" },
        audio: "drlt_zhengu",
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          if (player == event.player) {
            return player.getStorage("drlt_zhengu_mark").some((current) => current.isIn());
          }
          return player.getStorage("drlt_zhengu_mark").includes(event.player);
        },
        forced: true,
        logTarget(event, player) {
          return player == event.player ? player.getStorage("drlt_zhengu_mark").filter((current) => current.isIn()).sortBySeat() : event.player;
        },
        async content(event, trigger, player) {
          if (player == trigger.player) {
            for (const target of event.targets.sortBySeat()) {
              if (!target.isIn()) {
                continue;
              }
              await lib.skill.drlt_zhengu.sync(player, target);
            }
          } else {
            const target = event.targets[0];
            player.unmarkAuto(event.name, [target]);
            if (!player.getStorage(event.name).length) {
              player.removeSkill(event.name);
            }
            await lib.skill.drlt_zhengu.sync(player, target);
          }
        }
      }
    }
  },
  xinfu_zuilun: {
    audio: 2,
    trigger: {
      player: "phaseJieshuBegin"
    },
    check(event, player) {
      let num = 0;
      if (player.hasHistory("lose", function(evt) {
        return evt.type == "discard";
      })) {
        num++;
      }
      if (!player.isMinHandcard()) {
        num++;
      }
      if (!player.getStat("damage")) {
        num++;
      }
      if (num == 3) {
        return player.hp >= 2;
      }
      return true;
    },
    prompt(event, player) {
      let num = 3;
      if (player.hasHistory("lose", function(evt) {
        return evt.type == "discard";
      })) {
        num--;
      }
      if (!player.isMinHandcard()) {
        num--;
      }
      if (!player.getStat("damage")) {
        num--;
      }
      return get.prompt("xinfu_zuilun") + "\uFF08\u53EF\u83B7\u5F97" + get.cnNumber(num) + "\u5F20\u724C\uFF09";
    },
    async content(event, trigger, player) {
      let num = 0;
      const cards2 = get.cards(3);
      await game.cardsGotoOrdering(cards2);
      if (player.hasHistory("lose", function(evt) {
        return evt.type == "discard";
      })) {
        num++;
      }
      if (!player.isMinHandcard()) {
        num++;
      }
      if (!player.getStat("damage")) {
        num++;
      }
      if (num == 0) {
        await player.gain(cards2, "draw");
        return;
      }
      let prompt = "\u7F6A\u8BBA\uFF1A\u5C06" + get.cnNumber(num) + "\u5F20\u724C\u7F6E\u4E8E\u724C\u5806\u9876";
      if (num < 3) {
        prompt += "\u5E76\u83B7\u5F97\u5176\u4F59\u7684\u724C";
      }
      const chooseToMove = player.chooseToMove(prompt, true);
      if (num < 3) {
        chooseToMove.set("list", [["\u724C\u5806\u9876", cards2], ["\u83B7\u5F97"]]);
        chooseToMove.set("filterMove", function(from, to, moved) {
          if (to == 1 && moved[0].length <= _status.event.num) {
            return false;
          }
          return true;
        });
        chooseToMove.set("filterOk", function(moved) {
          return moved[0].length == _status.event.num;
        });
      } else {
        chooseToMove.set("list", [["\u724C\u5806\u9876", cards2]]);
      }
      chooseToMove.set("num", num);
      chooseToMove.set("processAI", function(list) {
        const check = function(card) {
          const player2 = _status.event.player;
          const next = player2.next;
          const att = get.attitude(player2, next);
          const judge = next.getCards("j")[tops.length];
          if (judge) {
            return get.judge(judge)(card) * att;
          }
          return next.getUseValue(card) * att;
        };
        const cards3 = list[0][1].slice(0), tops = [];
        while (tops.length < _status.event.num) {
          list.sort(function(a, b) {
            return check(b) - check(a);
          });
          tops.push(cards3.shift());
        }
        return [tops, cards3];
      });
      let result = await chooseToMove.forResult();
      if (result.bool) {
        const list = result.moved[0];
        cards2.removeArray(list);
        await game.cardsGotoPile(list.reverse(), "insert");
      }
      game.updateRoundNumber();
      if (cards2.length) {
        await player.gain(cards2, "draw");
        return;
      }
      const chooseTarget = player.chooseTarget("\u8BF7\u9009\u62E9\u4E00\u540D\u89D2\u8272\uFF0C\u4E0E\u5176\u4E00\u540C\u5931\u53BB1\u70B9\u4F53\u529B", true, function(card, player2, target) {
        return target != player2;
      });
      chooseTarget.ai = function(target) {
        return -get.attitude(_status.event.player, target);
      };
      result = await chooseTarget.forResult();
      player.line(result.targets[0], "fire");
      await player.loseHp();
      await result.targets[0].loseHp();
    }
  },
  xinfu_fuyin: {
    trigger: {
      target: "useCardToTargeted"
    },
    forced: true,
    audio: 2,
    filter(event, player) {
      if (event.player.countCards("h") < player.countCards("h")) {
        return false;
      }
      if (event.card.name != "sha" && event.card.name != "juedou") {
        return false;
      }
      return !game.hasPlayer2(function(current) {
        return current.getHistory("useCard", function(evt) {
          return evt != event.getParent() && evt.card && ["sha", "juedou"].includes(evt.card.name) && evt.targets.includes(player);
        }).length > 0;
      });
    },
    async content(event, trigger, player) {
      trigger.getParent().excluded.add(player);
    },
    ai: {
      effect: {
        target(card, player, target) {
          let hs = player.getCards("h", (i2) => i2 !== card && (!card.cards || !card.cards.includes(i2))), num = player.getCardUsable("sha");
          if (card.name !== "sha" && card.name !== "juedou" || hs.length < target.countCards("h")) {
            return 1;
          }
          if (game.hasPlayer2(function(current) {
            return current.getHistory("useCard", function(evt) {
              return evt.card && ["sha", "juedou"].includes(evt.card.name) && evt.targets.includes(player);
            }).length > 0;
          })) {
            return 1;
          }
          if (card.name === "sha") {
            num--;
          }
          hs = hs.filter((i2) => {
            if (!player.canUse(i2, target)) {
              return false;
            }
            if (i2.name === "juedou") {
              return true;
            }
            if (num && i2.name === "sha") {
              num--;
              return true;
            }
            return false;
          });
          if (!hs.length) {
            return "zeroplayertarget";
          }
          num = 1 - 2 / 3 / hs.length;
          return [num, 0, num, 0];
        }
      }
    }
  },
  drlt_qianjie: {
    audio: 2,
    group: ["drlt_qianjie_1", "drlt_qianjie_2", "drlt_qianjie_3"],
    locked: true,
    ai: {
      effect: {
        target(card) {
          if (card.name == "tiesuo") {
            return "zeroplayertarget";
          }
        }
      }
    },
    subSkill: {
      1: {
        audio: "drlt_qianjie",
        trigger: {
          player: "linkBegin"
        },
        forced: true,
        filter(event, player) {
          return !player.isLinked();
        },
        async content(event, trigger, player) {
          trigger.cancel();
        },
        ai: {
          noLink: true
        }
      },
      2: {
        mod: {
          targetEnabled(card, player, target) {
            if (get.type(card) == "delay") {
              return false;
            }
          }
        }
      },
      3: {
        ai: { noCompareTarget: true }
      }
    }
  },
  drlt_jueyan: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasEnabledSlot(1) || player.hasEnabledSlot(2) || player.hasEnabledSlot(5) || player.hasEnabledSlot("horse");
    },
    async content(event, trigger, player) {
      const { control } = await player.chooseToDisable(true).set("ai", function(event2, player2, list) {
        if (list.includes("equip5") && !player2.hasSkill("drlt_jueyan_effect")) {
          return "equip5";
        }
        if (list.includes("equip2")) {
          return "equip2";
        }
        if (list.includes("equip1") && player2.countCards("h", function(card) {
          return get.name(card, player2) == "sha" && player2.hasUseTarget(card);
        }) - player2.getCardUsable("sha") > 1) {
          return "equip1";
        }
        if (list.includes("equip5") && player2.countCards("h", function(card) {
          return get.type2(card, player2) == "trick" && player2.hasUseTarget(card);
        }) > 1) {
          return "equip5";
        }
      }).forResult();
      const bool = !player.hasSkill("drlt_jueyan_effect");
      switch (control) {
        case "equip1":
          player.addTempSkill("drlt_jueyan1");
          if (bool) {
            player.addSkill("drlt_jueyan_sha");
          }
          break;
        case "equip2":
          await player.draw(3);
          player[bool ? "addSkill" : "addTempSkill"]("drlt_jueyan3");
          break;
        case "equip3_4":
          player[bool ? "addSkill" : "addTempSkill"]("drlt_jueyan2");
          break;
        case "equip5":
          await player[bool ? "addSkills" : "addTempSkills"]("rejizhi");
          break;
      }
      if (bool) {
        player.addSkill("drlt_jueyan_effect");
      }
    },
    ai: {
      order: 13,
      result: {
        player(player) {
          if (player.hasEnabledSlot("equip2")) {
            return 1;
          }
          if (player.hasEnabledSlot("equip1") && player.countCards("h", function(card) {
            return get.name(card, player) == "sha" && player.hasValueTarget(card);
          }) - player.getCardUsable("sha") > 1) {
            return 1;
          }
          if (player.hasEnabledSlot("equip5") && player.countCards("h", function(card) {
            return get.type2(card, player) == "trick" && player.hasUseTarget(card);
          }) > 1) {
            return 1;
          }
          return -1;
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true
      },
      sha: {
        mod: {
          cardUsable(card, player, num) {
            if (card.name == "sha") {
              return num + 1;
            }
          }
        },
        mark: true,
        marktext: "\u51B3",
        charlotte: true,
        locked: false,
        intro: { name: "\u51B3\u5830 - \u6B66\u5668", content: "\u672C\u5C40\u6E38\u620F\u53EF\u4EE5\u591A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011" }
      }
    },
    derivation: ["drlt_jueyan_rewrite", "rejizhi"]
  },
  rejizhi_lukang: { audio: 1 },
  drlt_jueyan1: {
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + 3;
        }
      }
    },
    mark: true,
    marktext: "\u51B3",
    charlotte: true,
    locked: false,
    intro: { name: "\u51B3\u5830 - \u6B66\u5668", content: "\u672C\u56DE\u5408\u5185\u53EF\u4EE5\u591A\u4F7F\u7528\u4E09\u5F20\u3010\u6740\u3011" }
  },
  drlt_jueyan2: {
    mod: {
      targetInRange(card, player, target, now) {
        return true;
      }
    },
    mark: true,
    marktext: "\u51B3",
    charlotte: true,
    locked: false,
    intro: { name: "\u51B3\u5830 - \u5750\u9A91", content: "\u4F7F\u7528\u724C\u6CA1\u6709\u8DDD\u79BB\u9650\u5236" }
  },
  drlt_jueyan3: {
    mod: {
      maxHandcard(player, num) {
        return num + 3;
      }
    },
    mark: true,
    marktext: "\u51B3",
    charlotte: true,
    locked: false,
    intro: { name: "\u51B3\u5830 - \u9632\u5177", content: "\u624B\u724C\u4E0A\u9650+3" }
  },
  drlt_poshi: {
    audio: 2,
    skillAnimation: true,
    animationColor: "wood",
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    juexingji: true,
    derivation: ["drlt_huairou"],
    filter(event, player) {
      return !player.hasEnabledSlot() || player.hp == 1;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      const num = player.maxHp - player.countCards("h");
      if (num > 0) {
        await player.draw(num);
      }
      await player.changeSkills(["drlt_huairou"], ["drlt_jueyan"]);
    }
  },
  drlt_huairou: {
    audio: 2,
    enable: "phaseUse",
    position: "he",
    filter: (event, player) => player.hasCard((card) => lib.skill.drlt_huairou.filterCard(card, player), lib.skill.drlt_huairou.position),
    filterCard: (card, player) => get.type(card) == "equip" && player.canRecast(card),
    check(card) {
      if (get.position(card) == "e") {
        return 0.5 - get.value(card, get.player());
      }
      if (!get.player().canEquip(card)) {
        return 5;
      }
      return 3 - get.value(card);
    },
    async content(event, trigger, player) {
      await player.recast(event.cards);
    },
    discard: false,
    lose: false,
    delay: false,
    prompt: "\u91CD\u94F8\u4E00\u5F20\u88C5\u5907\u724C",
    ai: {
      order: 10,
      result: {
        player: 1
      }
    }
  },
  drlt_yongsi: {
    audio: 2,
    group: ["drlt_yongsi_1", "drlt_yongsi_2"],
    locked: true,
    subSkill: {
      1: {
        audio: "drlt_yongsi",
        trigger: {
          player: "phaseDrawBegin2"
        },
        forced: true,
        filter(event, player) {
          return !event.numFixed;
        },
        async content(event, trigger, player) {
          trigger.num = game.countGroup();
        }
      },
      2: {
        audio: "drlt_yongsi",
        trigger: {
          player: "phaseUseEnd"
        },
        forced: true,
        filter(event, player) {
          let num = 0;
          player.getHistory("sourceDamage", function(evt) {
            if (evt.getParent("phaseUse") == event) {
              num += evt.num;
            }
          });
          return !num || num > 1;
        },
        async content(event, trigger, player) {
          let numx = 0;
          player.getHistory("sourceDamage", function(evt) {
            if (evt.getParent("phaseUse") == trigger) {
              numx += evt.num;
            }
          });
          if (!numx) {
            const num = player.hp - player.countCards("h");
            if (num > 0) {
              await player.draw(num);
            }
          } else {
            player.addTempSkill("drlt_yongsi1", { player: "phaseDiscardAfter" });
          }
        }
      }
    }
  },
  drlt_yongsi1: {
    mod: {
      maxHandcard(player, num) {
        return num + player.maxHp - 2 * Math.max(0, player.hp);
      }
    }
  },
  drlt_weidi: {
    audio: 2,
    forceaudio: true,
    zhuSkill: true,
    trigger: { player: "phaseDiscardBegin" },
    filter(event, player) {
      if (!player.hasZhuSkill("drlt_weidi")) {
        return false;
      }
      return player.needsToDiscard() > 0 && game.countPlayer(function(current) {
        return current != player && current.group == "qun";
      }) > 0;
    },
    async cost(event, trigger, player) {
      const num = Math.min(
        player.needsToDiscard(),
        game.countPlayer(function(target) {
          return target != player && target.group == "qun";
        })
      );
      if (!num) {
        return;
      }
      event.result = await player.chooseCardTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u4F60\u53EF\u4EE5\u5C06" + (num > 1 ? "\u81F3\u591A" : "") + get.cnNumber(num) + "\u5F20\u624B\u724C\u4EA4\u7ED9\u7B49\u91CF\u7684\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u3002\u5148\u6309\u987A\u5E8F\u9009\u4E2D\u6240\u6709\u8981\u7ED9\u51FA\u7684\u624B\u724C\uFF0C\u7136\u540E\u518D\u6309\u987A\u5E8F\u9009\u62E9\u7B49\u91CF\u7684\u76EE\u6807\u89D2\u8272",
        selectCard: [1, num],
        selectTarget() {
          return ui.selected.cards.length;
        },
        filterTarget(card, player2, target) {
          return target != player2 && target.group == "qun";
        },
        complexSelect: true,
        filterOk() {
          return ui.selected.cards.length == ui.selected.targets.length;
        },
        ai1(card) {
          const player2 = _status.event.player;
          const value = get.value(card, player2, "raw");
          if (game.hasPlayer(function(target) {
            return target != player2 && target.group == "qun" && !ui.selected.targets.includes(target) && get.sgn(value) == get.sgn(get.attitude(player2, target));
          })) {
            return 1 / Math.max(1, get.useful(card));
          }
          return -1;
        },
        ai2(target) {
          const player2 = _status.event.player;
          const card = ui.selected.cards[ui.selected.targets.length];
          if (card && get.value(card, player2, "raw") < 0) {
            return -get.attitude(player2, target);
          }
          return get.attitude(player2, target);
        }
      }).forResult();
      if (event.result.bool) {
        event.result.bool = event.result.cards.length > 0;
      }
    },
    async content(event, trigger, player) {
      const list = [];
      for (let i2 = 0; i2 < event.targets.length; i2++) {
        const target = event.targets[i2];
        const card = event.cards[i2];
        list.push([target, card]);
      }
      await game.loseAsync({
        gain_list: list,
        player,
        cards: event.cards,
        giver: player,
        animate: "giveAuto"
      }).setContent("gaincardMultiple");
    }
  },
  drlt_xiongluan: {
    audio: 2,
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || !player.isPhaseUsing() || player.needsToDiscard() || !get.tag(card, "damage")) {
          return;
        }
        return 0;
      },
      aiUseful(player, card, num) {
        if (num <= 0 || !get.tag(card, "damage")) {
          return;
        }
        return num * player.getHp();
      }
    },
    locked: false,
    enable: "phaseUse",
    skillAnimation: true,
    animationColor: "gray",
    limited: true,
    filter(event, player) {
      return !player.isDisabledJudge() || player.hasEnabledSlot();
    },
    filterTarget(card, player, target) {
      return target != player;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      const disables = [];
      for (let i2 = 1; i2 <= 5; i2++) {
        for (let j = 0; j < player.countEnabledSlot(i2); j++) {
          disables.push(i2);
        }
      }
      if (disables.length > 0) {
        await player.disableEquip(disables);
      }
      await player.disableJudge();
      const { target } = event;
      player.addTempSkill(event.name + "_effect");
      player.markAuto(event.name + "_effect", [target]);
      target.addTempSkill(event.name + "_ban");
    },
    ai: {
      order: 13,
      result: {
        target: (player, target) => {
          let hs = player.countCards("h", (card) => {
            if (!get.tag(card, "damage") || get.effect(target, card, player, player) <= 0) {
              return 0;
            }
            if (get.name(card, player) === "sha") {
              if (target.getEquip("bagua")) {
                return 0.5;
              }
              if (target.getEquip("rewrite_bagua")) {
                return 0.25;
              }
            }
            return 1;
          }), ts = target.hp + target.hujia + game.countPlayer((current) => {
            if (get.attitude(current, target) > 0) {
              return current.countCards("hs") / 8;
            }
            return 0;
          });
          if (hs >= ts) {
            return -hs;
          }
          return 0;
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        mod: {
          targetInRange(card, player, target) {
            if (player.getStorage("drlt_xiongluan_effect").includes(target)) {
              return true;
            }
          },
          cardUsableTarget(card, player, target) {
            if (player.getStorage("drlt_xiongluan_effect").includes(target)) {
              return true;
            }
          }
        },
        intro: { content: "\u672C\u56DE\u5408\u5BF9$\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u4E14\u5176\u4E0D\u80FD\u4F7F\u7528\u548C\u6253\u51FA\u624B\u724C" }
      },
      ban: {
        charlotte: true,
        mark: true,
        mod: {
          cardEnabled2(card, player) {
            if (get.position(card) == "h") {
              return false;
            }
          }
        },
        intro: { content: "\u672C\u56DE\u5408\u4E0D\u80FD\u4F7F\u7528\u6216\u6253\u51FA\u624B\u724C" },
        ai: {
          effect: {
            target(card, player, target) {
              if (!target._drlt_xiongluan2_effect && get.tag(card, "damage")) {
                target._drlt_xiongluan2_effect = true;
                const eff = get.effect(target, card, player, target);
                delete target._drlt_xiongluan2_effect;
                if (eff > 0) {
                  return [1, -999999];
                }
                if (eff < 0) {
                  return 114514;
                }
              }
            }
          }
        }
      }
    }
  },
  drlt_congjian: {
    audio: 2,
    audioname2: { tongyuan: "ocongjian_tongyuan" },
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return get.type(event.card) == "trick" && event.targets.length > 1 && player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard: true,
        position: "he",
        filterTarget(card, player2, target) {
          return player2 != target && _status.event.targets.includes(target);
        },
        ai1(card) {
          const player2 = get.player();
          if (card.name == "du") {
            return 20;
          }
          if (player2.storage.drlt_xiongluan && get.type(card) == "equip") {
            return 15;
          }
          return 6 - get.value(card);
        },
        ai2(target) {
          const player2 = get.player();
          const att = get.attitude(player2, target);
          if (ui.selected.cards.length && ui.selected.cards[0].name == "du") {
            if (target.hasSkillTag("nodu")) {
              return 0.1;
            }
            return 1 - att;
          }
          return att - 3;
        },
        prompt: get.prompt2(event.skill),
        targets: trigger.targets
      }).forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      await player.give(event.cards, target, "give");
      const num = get.type(event.cards[0]) == "equip" ? 2 : 1;
      await player.draw(num);
    }
  },
  drlt_wanglie: {
    locked: false,
    mod: {
      targetInRange(card, player, target, now) {
        if (game.online) {
          if (!player.countUsed()) {
            return true;
          }
        } else {
          const evt = _status.event.getParent("phaseUse");
          if (evt && evt.name == "phaseUse" && player.getHistory("useCard", function(evt2) {
            return evt2.getParent("phaseUse") == evt;
          }).length == 0) {
            return true;
          }
        }
      }
    },
    audio: 2,
    trigger: {
      player: "useCard"
    },
    filter(event, player) {
      return player.isPhaseUsing() && (event.card.name == "sha" || get.type(event.card) == "trick");
    },
    preHidden: true,
    check(event, player) {
      if (["wuzhong", "kaihua", "dongzhuxianji"].includes(event.card.name)) {
        return false;
      }
      player._wanglie_temp = true;
      let eff = 0;
      for (const i2 of event.targets) {
        eff += get.effect(i2, event.card, player, player);
      }
      delete player._wanglie_temp;
      if (eff < 0) {
        return true;
      }
      if (!player.countCards("h", function(card) {
        return player.hasValueTarget(card, null, true);
      })) {
        return true;
      }
      if (get.tag(event.card, "damage") && !player.needsToDiscard() && !player.countCards("h", function(card) {
        return get.tag(card, "damage") && player.hasValueTarget(card, null, true);
      })) {
        return true;
      }
      return false;
    },
    prompt2(event) {
      return "\u4EE4" + get.translation(event.card) + "\u4E0D\u80FD\u88AB\u54CD\u5E94\uFF0C\u7136\u540E\u672C\u9636\u6BB5\u4E0D\u80FD\u518D\u4F7F\u7528\u724C";
    },
    async content(event, trigger, player) {
      trigger.nowuxie = true;
      trigger.directHit.addArray(game.players);
      player.addTempSkill("drlt_wanglie2", "phaseUseAfter");
    },
    ai: {
      pretao: true,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (tag == "pretao") {
          return true;
        }
        if (player._wanglie_temp) {
          return false;
        }
        player._wanglie_temp = true;
        const bool = (function() {
          if (["wuzhong", "kaihua", "dongzhuxianji"].includes(arg.card.name)) {
            return false;
          }
          if (get.attitude(player, arg.target) > 0 || !player.isPhaseUsing()) {
            return false;
          }
          let cards2 = player.getCards("h", function(card) {
            return card != arg.card && (!arg.card.cards || !arg.card.cards.includes(card));
          });
          let sha = player.getCardUsable("sha");
          if (arg.card.name == "sha") {
            sha--;
          }
          cards2 = cards2.filter(function(card) {
            if (card.name == "sha" && sha <= 0) {
              return false;
            }
            return player.hasValueTarget(card, null, true);
          });
          if (!cards2.length) {
            return true;
          }
          if (!get.tag(arg.card, "damage")) {
            return false;
          }
          if (!player.needsToDiscard() && !cards2.filter(function(card) {
            return get.tag(card, "damage");
          }).length) {
            return true;
          }
          return false;
        })();
        delete player._wanglie_temp;
        return bool;
      }
    }
  },
  drlt_wanglie2: {
    mod: {
      cardEnabled(card, player) {
        return false;
      }
    }
  },
  liangyin: {
    audio: 2,
    group: ["liangyin_1", "liangyin_2"],
    subSkill: {
      1: {
        audio: "liangyin",
        trigger: {
          global: ["loseAfter", "addToExpansionAfter", "cardsGotoSpecialAfter", "loseAsyncAfter"]
        },
        filter(event, player, name) {
          if (event.name == "lose" || event.name == "loseAsync") {
            return event.getlx !== false && event.toStorage == true;
          }
          if (event.name == "cardsGotoSpecial") {
            return !event.notrigger;
          }
          return true;
        },
        async cost(event, trigger, player) {
          const next = player.chooseTarget("\u662F\u5426\u53D1\u52A8\u3010\u826F\u59FB\u3011\u4EE4\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\uFF1F", function(card, player2, target) {
            return target != player2 && target.countCards("h") > player2.countCards("h");
          });
          next.ai = function(target) {
            const player2 = get.player();
            return get.attitude(player2, target);
          };
          event.result = await next.forResult();
        },
        async content(event, trigger, player) {
          await event.targets[0].draw();
        }
      },
      2: {
        audio: "liangyin",
        trigger: {
          global: "gainAfter"
        },
        filter(event, player) {
          return event.fromStorage == true || game.hasPlayer2(function(current) {
            const evt = event.getl(current);
            return evt && evt.xs && evt.xs.length > 0;
          });
        },
        async cost(event, trigger, player) {
          const next = player.chooseTarget("\u662F\u5426\u53D1\u52A8\u3010\u826F\u59FB\u3011\u4EE4\u624B\u724C\u6570\u5C0F\u4E8E\u4F60\u7684\u4E00\u540D\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u724C\uFF1F", function(card, player2, target) {
            return target != player2 && target.countCards("h") < player2.countCards("h") && target.countCards("he") > 0;
          });
          next.ai = function(target) {
            const player2 = get.player();
            return -get.attitude(player2, target);
          };
          event.result = await next.forResult();
        },
        async content(event, trigger, player) {
          await event.targets[0].chooseToDiscard("he", 1, true);
        }
      }
    }
  },
  kongsheng: {
    audio: 2,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.countCards("he") > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(get.prompt(event.skill), "\u5C06\u4EFB\u610F\u5F20\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A", "he", [1, player.countCards("he")], "allowChooseAll").set("ai", function(card) {
        const player2 = get.player();
        if (get.position(card) == "e") {
          return 1 - get.value(card);
        }
        if (card.name == "shan" || card.name == "du" || !player2.hasValueTarget(card)) {
          return 1;
        }
        return 4 - get.value(card);
      }).forResult();
    },
    async content(event, trigger, player) {
      player.addSkill("kongsheng2");
      const next = player.addToExpansion(event.cards, "log", "give", player);
      next.gaintag.add("kongsheng2");
      await next;
    }
  },
  kongsheng_ai: { ai: { reverseOrder: true } },
  kongsheng2: {
    audio: "kongsheng",
    marktext: "\u7B9C",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    trigger: {
      player: "phaseJieshuBegin"
    },
    sourceSkill: "kongsheng",
    filter(event, player) {
      return player.getExpansions("kongsheng2").length > 0;
    },
    forced: true,
    charlotte: true,
    async content(event, trigger, player) {
      player.addTempSkill("kongsheng_ai", "kongsheng2After");
      while (true) {
        const cards3 = player.getExpansions("kongsheng2").filter(function(i2) {
          return get.type(i2, null, false) == "equip" && player.hasUseTarget(i2);
        });
        if (cards3.length > 0) {
          let [card] = cards3;
          if (cards3.length > 1) {
            const result = await player.chooseButton(true, ["\u9009\u62E9\u8981\u4F7F\u7528\u7684\u88C5\u5907\u724C", cards3]).set("ai", function(button) {
              return get.order(button.link);
            }).forResult();
            if (!result.bool) {
              continue;
            }
            [card] = result.links;
          }
          await player.chooseUseTarget(card, true);
        } else {
          break;
        }
      }
      const cards2 = player.getExpansions("kongsheng2");
      if (cards2.length) {
        await player.gain(cards2, "gain2");
      }
    }
  },
  nzry_juzhan: {
    audio: ["nzry_juzhan_11.mp3", "nzry_juzhan_12.mp3"],
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage, player, skill) {
        if (storage) {
          return "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u5BF9\u5176\u4F7F\u7528\u724C";
        }
        return "\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u5BF9\u4F60\u4F7F\u7528\u724C";
      }
    },
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      if (!player.storage.nzry_juzhan) {
        return player != event.player;
      }
      return player == event.player && event.target.countGainableCards(player, "he");
    },
    logTarget(event, player) {
      return player.storage.nzry_juzhan ? event.target : event.player;
    },
    check(event, player) {
      const target = get.info("nzry_juzhan").logTarget(event, player);
      return get.attitude(player, target) < 0;
    },
    prompt2(event, player) {
      const target = get.info("nzry_juzhan").logTarget(event, player);
      return player.storage.nzry_juzhan ? `\u83B7\u5F97${get.translation(target)}\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u5BF9\u5176\u4F7F\u7528\u724C` : `\u4E0E${get.translation(target)}\u5404\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u5BF9\u4F60\u4F7F\u7528\u724C`;
    },
    async content(event, trigger, player) {
      const { name: skill } = event, target = get.info(skill).logTarget(trigger, player);
      player.changeZhuanhuanji(skill);
      const storage = player.storage[skill];
      const list = [player, target];
      if (storage) {
        await game.asyncDraw([player, target].sortBySeat());
        await game.delayx();
        list.reverse();
      } else {
        await player.gainPlayerCard(target, "he", true);
      }
      list[0].addTempSkill(skill + "_effect");
      list[0].markAuto(skill + "_effect", [list[1]]);
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove: true,
        mod: {
          playerEnabled(card, player, target) {
            if (player.getStorage("nzry_juzhan_effect").includes(target)) {
              return false;
            }
          }
        },
        intro: { content: "\u672C\u56DE\u5408\u4E0D\u80FD\u5BF9$\u4F7F\u7528\u724C" }
      }
    }
  },
  nzry_feijun: {
    init: (player) => {
      if (!Array.isArray(player.storage.nzry_feijun)) {
        player.storage.nzry_feijun = [];
      }
    },
    intro: {
      content(storage) {
        if (!storage || !storage.length) {
          return "\u5C1A\u672A\u53D1\u52A8";
        }
        const str = get.translation(storage);
        return "\u5DF2\u5BF9" + str + "\u53D1\u52A8\u8FC7\u3016\u98DE\u519B\u3017";
      }
    },
    mark: true,
    enable: "phaseUse",
    usable: 1,
    position: "he",
    audio: 2,
    filter(event, player) {
      return game.hasPlayer(function(current) {
        return current.countCards("h") >= player.countCards("h");
      }) || game.hasPlayer(function(current) {
        return current.countCards("e") >= player.countCards("e");
      }) > 0;
    },
    filterCard: true,
    check(card) {
      return 5 - get.value(card);
    },
    async content(event, trigger, player) {
      const list = [];
      if (game.hasPlayer(function(current) {
        return current.countCards("h") > player.countCards("h");
      })) {
        list.push("\u4EE4\u4E00\u540D\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C");
      }
      if (game.hasPlayer(function(current) {
        return current.countCards("e") > player.countCards("e");
      }) > 0) {
        list.push("\u4EE4\u4E00\u540D\u88C5\u5907\u533A\u5185\u724C\u6570\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C");
      }
      if (list.length == 0) {
        return;
      }
      let index;
      if (list.length < 2) {
        if (game.hasPlayer(function(current) {
          return current.countCards("h") > player.countCards("h");
        })) {
          index = 0;
        } else {
          index = 1;
        }
      } else {
        ({ index } = await player.chooseControl().set("ai", function() {
          if (game.hasPlayer(function(current) {
            return current.countCards("h") > player.countCards("h") && get.attitude(player, current) < 0;
          })) {
            return 0;
          }
          return 1;
        }).set("choiceList", list).forResult());
      }
      let result;
      if (index == 0) {
        result = await player.chooseTarget(function(card, player2, target2) {
          return target2 != player2 && target2.countCards("h") > player2.countCards("h");
        }, "\u9009\u62E9\u4E00\u540D\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u89D2\u8272").set("ai", function(target2) {
          return -get.attitude(player, target2);
        }).forResult();
      } else {
        const next = player.chooseTarget(function(card, player2, target2) {
          return target2.countCards("e") > player2.countCards("e") && target2 != player2;
        }, "\u9009\u62E9\u4E00\u540D\u88C5\u5907\u533A\u91CC\u724C\u6570\u5927\u4E8E\u4F60\u7684\u89D2\u8272");
        next.ai = function(target2) {
          return -get.attitude(player, target2);
        };
        result = await next.forResult();
      }
      if (!result.bool) {
        return;
      }
      const target = result.targets[0];
      const list2 = player.getStorage("nzry_feijun");
      if (!list2.includes(target)) {
        event._nzry_binglve = true;
        player.markAuto("nzry_feijun", [target]);
      }
      player.line(target, "green");
      if (index == 0) {
        const result2 = await target.chooseCard("he", true, "\u9009\u62E9\u4E00\u5F20\u724C\u4EA4\u7ED9" + get.translation(player)).set("ai", function(card) {
          return 6 - get.value(card);
        }).forResult();
        if (result2.bool) {
          target.give(result2.cards, player);
        }
      } else {
        await target.chooseToDiscard("he", true, { type: "equip" }, "\u8BF7\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C");
      }
    },
    ai: {
      order: 11,
      result: {
        player(player) {
          if (game.hasPlayer(function(current) {
            return (current.countCards("h") > player.countCards("h") || current.countCards("e") > player.countCards("e")) && get.attitude(player, current) < 0 && player.getStorage("nzry_feijun").includes(current);
          }) || game.hasPlayer(function(current) {
            return current.countCards("h") > player.countCards("h") && get.attitude(player, current) < 0;
          }) || player.countCards("h") >= 2 && game.hasPlayer(function(current) {
            return current.countCards("e") > player.countCards("e") && get.attitude(player, current) < 0;
          })) {
            return 1;
          }
        }
      }
    }
  },
  nzry_binglve: {
    audio: 2,
    trigger: { player: "nzry_feijunAfter" },
    forced: true,
    filter(event, player) {
      return event._nzry_binglve == true;
    },
    async content(event, trigger, player) {
      await player.draw(2);
    },
    ai: { combo: "nzry_feijun" }
  },
  nzry_huaiju_ai: {
    charlotte: true,
    ai: {
      filterDamage: true,
      skillTagFilter(player, tag, arg) {
        if (!player.hasMark("nzry_huaiju")) {
          return false;
        }
        if (!game.hasPlayer(function(current) {
          return current.hasSkill("tachibana_effect");
        })) {
          return false;
        }
        if (arg && arg.player) {
          if (arg.player.hasSkillTag("jueqing", false, player)) {
            return false;
          }
        }
      }
    }
  },
  nzry_huaiju: {
    onremove: true,
    marktext: "\u6A58",
    intro: {
      name: "\u6000\u6A58",
      name2: "\u6A58",
      content: "\u5F53\u524D\u6709#\u4E2A\u201C\u6A58\u201D"
    },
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
      player.addMark("nzry_huaiju", 3);
      player.addSkill("nzry_huaiju_ai");
    },
    group: ["tachibana_effect"]
  },
  //没错 这是个橘
  tachibana_effect: {
    audio: "nzry_huaiju",
    sourceSkill: "nzry_huaiju",
    trigger: {
      global: ["damageBegin4", "phaseDrawBegin2"]
    },
    forced: true,
    filter(event, player) {
      return event.player.hasMark("nzry_huaiju") && (event.name == "damage" || !event.numFixed);
    },
    async content(event, trigger, player) {
      player.line(trigger.player, "green");
      if (trigger.name == "damage") {
        trigger.cancel();
        trigger.player.removeMark("nzry_huaiju", 1);
      } else {
        trigger.num++;
      }
    }
  },
  nzry_yili: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      const next = player.chooseTarget(get.prompt(event.skill), "\u79FB\u53BB\u4E00\u4E2A\u3010\u6A58\u3011\u6216\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u4E00\u4E2A\u3010\u6A58\u3011", function(card, player2, target) {
        return target != player2;
      });
      next.ai = function(target) {
        const player2 = _status.event.player;
        if (player2.storage.nzry_huaiju > 2 || player2.hp > 2) {
          return get.attitude(player2, target);
        }
        return -1;
      };
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      const target = event.targets[0];
      let index = 0;
      if (player.hasMark("nzry_huaiju")) {
        ({ index } = await player.chooseControl().set("choiceList", ["\u5931\u53BB1\u70B9\u4F53\u529B", "\u79FB\u53BB\u4E00\u4E2A\u201C\u6A58\u201D"]).set("ai", function() {
          if (player.hp > 2) {
            return 0;
          }
          return 1;
        }).forResult());
      }
      if (index == 1) {
        player.removeMark("nzry_huaiju", 1);
      } else {
        await player.loseHp();
      }
      target.addMark("nzry_huaiju", 1);
      target.addSkill("nzry_huaiju_ai");
    },
    ai: {
      combo: "nzry_huaiju"
    }
  },
  nzry_zhenglun: {
    audio: 2,
    trigger: {
      player: "phaseDrawBefore"
    },
    filter(event, player) {
      return !player.hasMark("nzry_huaiju");
    },
    check(event, player) {
      return player.countCards("h") >= 2 || player.skipList.includes("phaseUse");
    },
    async content(event, trigger, player) {
      trigger.cancel();
      player.addMark("nzry_huaiju", 1);
    },
    ai: {
      combo: "nzry_huaiju"
    }
  },
  nzry_kuizhu: {
    audio: 2,
    trigger: {
      player: "phaseDiscardAfter"
    },
    filter(event, player) {
      const cards2 = [];
      player.getHistory("lose", function(evt) {
        if (evt.type == "discard" && evt.getParent("phaseDiscard") == event) {
          cards2.addArray(evt.cards2);
        }
      });
      return cards2.length > 0;
    },
    async cost(event, trigger, player) {
      const cards2 = [];
      player.getHistory("lose", function(evt) {
        if (evt.type == "discard" && evt.getParent("phaseDiscard") == trigger) {
          cards2.addArray(evt.cards2);
        }
      });
      event.num = cards2.length;
      event.str1 = "\u4EE4\u81F3\u591A" + event.num + "\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C";
      event.str2 = "\u5BF9\u4EFB\u610F\u540D\u4F53\u529B\u503C\u4E4B\u548C\u4E3A" + event.num + "\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3";
      const result = await player.chooseControl("cancel2").set("ai", function() {
        const player2 = get.player();
        const { num } = get.event().getParent();
        if (game.countPlayer(function(current) {
          return get.attitude(player2, current) < 0 && current.hp == num;
        }) > 0 && num <= 3) {
          return 1;
        }
        return 0;
      }).set("choiceList", [event.str1, event.str2]).set("prompt", "\u662F\u5426\u53D1\u52A8\u3010\u6E83\u8BDB\u3011\uFF1F").forResult();
      if (result.control == "cancel2") {
        return;
      }
      if (result.index == 1) {
        event.result = await player.chooseTarget("\u8BF7\u9009\u62E9\u3016\u6E83\u8BDB\u3017\u9020\u6210\u4F24\u5BB3\u7684\u76EE\u6807", function(card, player2, target) {
          const num = ui.selected.targets.map((t) => t.hp).reduce((a, b) => a + b, 0);
          return num + target.hp <= _status.event.num;
        }).set("filterOk", function() {
          const num = ui.selected.targets.map((t) => t.hp).reduce((a, b) => a + b);
          return num == _status.event.num;
        }).set("ai", function(target) {
          const player2 = get.player();
          if (ui.selected.targets[0] != void 0) {
            return -1;
          }
          return get.attitude(player2, target) < 0;
        }).set("complexTarget", true).set("promptbar", "none").set("num", event.num).set("selectTarget", [1, Infinity]).forResult();
        event.result.cost_data = "damage";
      } else {
        const next = player.chooseTarget("\u8BF7\u9009\u62E9\u3016\u6E83\u8BDB\u3017\u6478\u724C\u7684\u76EE\u6807", [1, event.num]);
        next.ai = function(target) {
          const player2 = get.player();
          return get.attitude(player2, target);
        };
        event.result = await next.forResult();
      }
    },
    async content(event, trigger, player) {
      const targets = event.targets.sortBySeat();
      if (event.cost_data == "damage") {
        await Promise.all(targets.map((target) => target.damage()));
      } else {
        game.asyncDraw(targets);
      }
    }
  },
  rechezheng: {
    audio: "nzry_zhizheng",
    trigger: { source: "damageBegin2" },
    filter(event, player) {
      return player.isPhaseUsing() && !player.inRangeOf(event.player);
    },
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      effect: {
        player(card, player, target) {
          if (target && get.tag(card, "damage") && !player.inRangeOf(target)) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  nzry_zhizheng: {
    audio: 2,
    //mod:{
    //	playerEnabled:function(card,player,target){
    //		const info=get.info(card);
    //		if(target!=player&&(!info||!info.singleCard||!ui.selected.targets.length)&&player.isPhaseUsing()&&!target.inRange(player)) return false;
    //	},
    //},
    trigger: {
      player: "phaseUseEnd"
    },
    forced: true,
    filter(event, player) {
      return player.getHistory("useCard", function(evt) {
        return evt.getParent("phaseUse") == event;
      }).length < game.countPlayer(function(current) {
        return current != player && !current.inRange(player);
      }) && game.hasPlayer(function(target) {
        return target != player && !target.inRange(player) && target.countDiscardableCards(player, "he");
      });
    },
    async content(event, trigger, player) {
      const next = player.chooseTarget("\u8BF7\u9009\u62E9\u3016\u63A3\u653F\u3017\u7684\u76EE\u6807", "\u5F03\u7F6E\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5185\u4E0D\u5305\u542B\u4F60\u7684\u89D2\u8272\u7684\u4E00\u5F20\u724C", true, function(card, player2, target) {
        return target != player2 && !target.inRange(player2) && target.countDiscardableCards(player2, "he");
      });
      next.ai = function(target) {
        return -get.attitude(player, target);
      };
      const result = await next.forResult();
      if (result.bool) {
        player.line(result.targets);
        player.discardPlayerCard(result.targets[0], "he", 1, true);
      }
    },
    group: "rechezheng"
  },
  nzry_lijun: {
    global: "nzry_lijun1",
    audio: "nzry_lijun1",
    zhuSkill: true
  },
  nzry_lijun2: {
    mod: {
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + player.countMark("nzry_lijun2");
        }
      }
    },
    charlotte: true,
    onremove: true
  },
  nzry_lijun1: {
    audio: 2,
    //forceaudio:true,
    trigger: {
      player: "useCardAfter"
    },
    log: false,
    // 实际发动者是主公，所以给牌的人不log喵
    filter(event, player) {
      if (event.card.name != "sha" || player.group != "wu") {
        return false;
      }
      if (player.hasSkill("nzry_lijun2")) {
        return false;
      }
      if (!player.isPhaseUsing()) {
        return false;
      }
      if (!game.hasPlayer(function(target) {
        return player != target && target.hasZhuSkill("nzry_lijun", player);
      })) {
        return false;
      }
      for (let i2 = 0; i2 < event.cards.length; i2++) {
        if (get.position(event.cards[i2], true) == "o") {
          return true;
        }
      }
      return false;
    },
    async cost(event, trigger, player) {
      const list = game.filterPlayer(function(target) {
        return player != target && target.hasZhuSkill("nzry_lijun", player);
      });
      const next = player.chooseTarget(get.prompt("nzry_lijun"), "\u5C06" + get.translation(trigger.cards) + "\u4EA4\u7ED9" + get.translation(list) + (list.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""), function(card, player2, target) {
        return player2 != target && target.hasZhuSkill("nzry_lijun", player2);
      });
      next.ai = function(target) {
        return get.attitude(_status.event.player, target);
      };
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      player.addTempSkill("nzry_lijun2", "phaseUseEnd");
      const [zhu] = event.targets;
      player.line(zhu, "green");
      zhu.logSkill("nzry_lijun");
      const list = trigger.cards.filter(function(card) {
        return get.position(card, true) == "o";
      });
      const next = zhu.gain(list, "gain2");
      next.giver = player;
      await next;
      const result = await zhu.chooseBool().set("ai", function() {
        if (get.attitude(zhu, player) > 0) {
          return true;
        }
        return false;
      }).set("prompt", "\u662F\u5426\u4EE4" + get.translation(player) + "\u6478\u4E00\u5F20\u724C\uFF1F").forResult();
      if (!result.bool) {
        return;
      }
      await player.draw();
      player.addMark("nzry_lijun2", 1, false);
    }
  },
  nzry_chenglve: {
    audio: 2,
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage, player, skill) {
        const num = storage ? 2 : 1;
        return `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6478${get.cnNumber(num)}\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E${get.cnNumber(3 - num)}\u5F20\u624B\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u76F4\u5230\u672C\u56DE\u5408\u7ED3\u675F\uFF0C\u4F60\u4F7F\u7528\u4E0E\u5F03\u7F6E\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236`;
      }
    },
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger, player) {
      player.changeZhuanhuanji("nzry_chenglve");
      const num = player.storage.nzry_chenglve ? 1 : 2;
      await player.draw(num);
      if (!player.hasCard((card) => lib.filter.cardDiscardable(card, player, "nzry_chenglve"), "h")) {
        return;
      }
      await game.delayx();
      const { bool, cards: cards2 } = await player.chooseToDiscard(true, "h", 3 - num).set("ai", (card) => {
        const player2 = get.player(), effect = player2.getStorage("nzry_chenglve_effect");
        const cards3 = player2.getCards("h").filter((i2) => get.tag(i2, "damage") && get.type(i2) != "delay" && player2.hasValueTarget(i2, true, false)), map = {};
        for (const cardx of cards3) {
          const suit = get.suit(cardx, player2);
          if (typeof map[suit] != "number") {
            map[suit] = 0;
          }
          map[suit]++;
        }
        const list = [];
        for (let i2 in map) {
          if (map[i2] > 0) {
            list.push([i2, map[i2]]);
          }
        }
        list.sort((a, b) => b[1] - a[1]);
        if (effect.includes(get.suit(card, player2))) {
          return 0;
        }
        if (list.some((i2) => i2[0] == get.suit(card, player2)) && !player2.hasUseTarget(card, false)) {
          return 10;
        }
        if (player2.storage.nzry_chenglve && ui.selected.cards.length && !ui.selected.cards.some((i2) => get.suit(i2) == get.suit(card, player2))) {
          return 2;
        }
        return 6 - get.value(card);
      }).forResult();
      if (bool) {
        const effect = "nzry_chenglve_effect";
        player.addTempSkill(effect);
        player.markAuto(effect, cards2.map((card) => get.suit(card, player)).unique());
        player.storage[effect].sort((a, b) => lib.suits.indexOf(b) - lib.suits.indexOf(a));
        player.addTip(effect, get.translation(effect) + player.getStorage(effect).reduce((str, suit) => str + get.translation(suit), ""));
      }
    },
    ai: {
      order(item, player) {
        if (player.countCards("h", (card) => get.tag(card, "damage") && get.type(card) != "delay" && player.hasValueTarget(card, true, false)) > 2) {
          return get.order({ name: "sha" }) + 0.14;
        }
        return 2.7;
      },
      result: {
        player(player) {
          if (!player.storage.nzry_chenglve && player.countCards("h") < 3) {
            return 0;
          }
          return 1;
        }
      }
    },
    subSkill: {
      effect: {
        charlotte: true,
        onremove(player, skill) {
          delete player.storage[skill];
          player.removeTip(skill);
        },
        mod: {
          cardUsable(card, player) {
            const suit = get.suit(card);
            if (suit == "unsure" || player.getStorage("nzry_chenglve_effect").includes(suit)) {
              return Infinity;
            }
          },
          targetInRange(card, player) {
            const suit = get.suit(card);
            if (suit == "unsure" || player.getStorage("nzry_chenglve_effect").includes(suit)) {
              return true;
            }
          }
        },
        marktext: "\u7565",
        intro: { content: `\u672C\u56DE\u5408\u4F7F\u7528$\u82B1\u8272\u7684\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236` }
      }
    }
  },
  nzry_shicai: {
    audio: "nzry_shicai_2",
    locked: false,
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || player.nzry_shicai_aiOrder || get.itemtype(card) !== "card" || player.hasSkillTag("abnormalDraw")) {
          return num;
        }
        let type = get.type2(card, false);
        if (player.hasHistory("useCard", (evt) => {
          return get.type2(evt.card, false) == type;
        })) {
          return num;
        }
        player.nzry_shicai_aiOrder = true;
        let val = player.getUseValue(card, true, true);
        delete player.nzry_shicai_aiOrder;
        return 20 * val;
      }
    },
    trigger: { player: ["useCardAfter", "useCardToTargeted"] },
    prompt2(event, player) {
      const cards2 = event.cards.filterInD("oe");
      return "\u4F60\u53EF\u4EE5\u5C06" + get.translation(cards2) + (cards2.length > 1 ? "\u4EE5\u4EFB\u610F\u987A\u5E8F" : "") + "\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C";
    },
    filter(event, player) {
      if (!event.cards.someInD()) {
        return false;
      }
      let evt = event, type = get.type2(evt.card, false);
      if (event.name == "useCardToTargeted") {
        if (type != "equip" || player != event.target) {
          return false;
        }
        evt = evt.getParent();
      } else {
        if (type == "equip") {
          return false;
        }
      }
      return !player.hasHistory(
        "useCard",
        (evtx) => {
          return evtx != evt && get.type2(evtx.card, false) == type;
        },
        evt
      );
    },
    check(event, player) {
      if (get.type(event.card) == "equip") {
        if (get.subtype(event.card) == "equip6") {
          return true;
        }
        if (get.equipResult(player, player, event.card) <= 0) {
          return true;
        }
        const eff1 = player.getUseValue(event.card);
        const subtype = get.subtype(event.card);
        return player.countCards("h", function(card) {
          return get.subtype(card) == subtype && player.getUseValue(card) >= eff1;
        }) > 0;
      }
      return true;
    },
    async content(event, trigger, player) {
      var _a;
      let cards2 = trigger.cards.filterInD();
      if (cards2.length > 1) {
        const result = await player.chooseToMove("\u6043\u624D\uFF1A\u5C06\u724C\u6309\u987A\u5E8F\u7F6E\u4E8E\u724C\u5806\u9876", true).set("list", [["\u724C\u5806\u9876", cards2]]).set("reverse", ((_a = _status.currentPhase) == null ? void 0 : _a.next) && get.attitude(player, _status.currentPhase.next) > 0).set("processAI", function(list) {
          const cards3 = list[0][1].slice(0);
          cards3.sort(function(a, b) {
            return (_status.event.reverse ? 1 : -1) * (get.value(b) - get.value(a));
          });
          return [cards3];
        }).forResult();
        if (!result.bool) {
          return;
        }
        cards2 = result.moved[0];
      }
      cards2.reverse();
      await game.cardsGotoPile(cards2, "insert");
      game.log(player, "\u5C06", cards2, "\u7F6E\u4E8E\u4E86\u724C\u5806\u9876");
      await player.draw();
    },
    subSkill: { 2: { audio: 2 } },
    ai: {
      reverseOrder: true,
      skillTagFilter(player) {
        if (player.getHistory("useCard", function(evt) {
          return get.type(evt.card) == "equip";
        }).length > 0) {
          return false;
        }
      },
      effect: {
        target_use(card, player, target) {
          if (player == target && get.type(card) == "equip" && !player.getHistory("useCard", function(evt) {
            return get.type(evt.card) == "equip";
          }).length) {
            return [1, 3];
          }
        }
      }
    }
  },
  nzry_cunmu: {
    audio: 2,
    audioname: ["ol_pengyang"],
    trigger: {
      player: "drawBegin"
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.bottom = true;
    },
    ai: {
      abnormalDraw: true,
      skillTagFilter(player, tag, arg) {
        if (tag === "abnormalDraw") {
          return !arg || arg === "bottom";
        }
      }
    }
  },
  nzry_mingren: {
    audio: "nzry_mingren_1",
    drawNum: 2,
    audioname: ["sb_yl_luzhi"],
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    locked: false,
    filter(event, player) {
      return (event.name != "phase" || game.phaseNumber == 0) && !player.getExpansions("nzry_mingren").length;
    },
    async content(event, trigger, player) {
      await player.draw(get.info(event.name).drawNum || 2);
      if (!player.countCards("h")) {
        return;
      }
      const result = await player.chooseCard("h", "\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u4EFB\u201D", true).set("ai", function(card) {
        return 6 - get.value(card);
      }).forResult();
      if (result.bool) {
        const next = player.addToExpansion(result.cards[0], player, "give", "log");
        next.gaintag.add("nzry_mingren");
        await next;
      }
    },
    marktext: "\u4EFB",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
    },
    group: ["nzry_mingren_1"],
    ai: { notemp: true },
    subSkill: {
      1: {
        audio: 2,
        audioname: ["sb_yl_luzhi"],
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return player.countCards("h") > 0 && player.getExpansions("nzry_mingren").length > 0;
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseCard("h", get.prompt(event.skill), "\u9009\u62E9\u4E00\u5F20\u624B\u724C\u66FF\u6362\u201C\u4EFB\u201D\uFF08" + get.translation(player.getExpansions("nzry_mingren")[0]) + "\uFF09").set("ai", function(card) {
            const player2 = _status.event.player;
            const color = get.color(card);
            if (color == get.color(player2.getExpansions("nzry_mingren")[0])) {
              return false;
            }
            let num = 0;
            const list = [];
            player2.countCards("h", function(cardx) {
              if (cardx != card || get.color(cardx) != color) {
                return false;
              }
              if (list.includes(cardx.name)) {
                return false;
              }
              list.push(cardx.name);
              switch (cardx.name) {
                case "wuxie":
                  num += game.countPlayer() / 2.2;
                  break;
                case "caochuan":
                  num += 1.1;
                  break;
                case "shan":
                  num += 1;
                  break;
              }
            });
            return num * (30 - get.value(card));
          }).forResult();
        },
        async content(event, trigger, player) {
          const card = player.getExpansions("nzry_mingren")[0];
          const next = player.addToExpansion(event.cards[0], "log", "give", player);
          next.gaintag.add("nzry_mingren");
          await next;
          if (card) {
            await player.gain(card, "gain2");
          }
        }
      }
    }
  },
  nzry_zhenliang: {
    audio: ["nzry_zhenliang_11.mp3", "nzry_zhenliang_12.mp3"],
    drawNum: 1,
    mark: true,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage) {
        if (storage) {
          return "\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u4F7F\u7528\u6216\u6253\u51FA\u7684\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u82E5\u6B64\u724C\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002";
        }
        return "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\u7684\u724C\u5E76\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002";
      }
    },
    enable: "phaseUse",
    trigger: {
      player: ["useCardAfter", "respondAfter"]
    },
    filter(event, player) {
      const cards2 = player.getExpansions("nzry_mingren");
      if (!cards2.length) {
        return false;
      }
      if (event.name == "chooseToUse") {
        if (player.storage.nzry_zhenliang || player.hasSkill("nzry_zhenliang_used", null, null, false)) {
          return false;
        }
        const color = get.color(cards2[0]);
        if (!player.countCards("he", (card) => get.color(card) == color)) {
          return false;
        }
        return game.hasPlayer((current) => player.inRange(current));
      } else {
        if (_status.currentPhase == player || !player.storage.nzry_zhenliang) {
          return false;
        }
        return get.color(event.card) == get.color(cards2[0]);
      }
    },
    position: "he",
    filterCard(card, player) {
      return get.color(card) == get.color(player.getExpansions("nzry_mingren")[0]);
    },
    filterTarget(card, player, target) {
      return player.inRange(target);
    },
    check(card) {
      return 6.5 - get.value(card);
    },
    prompt: "\u5F03\u7F6E\u4E00\u5F20\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\u7684\u724C\uFF0C\u5E76\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
    async cost(event, trigger, player) {
      const skillName = event.name.slice(0, -5), num = get.info(skillName).drawNum;
      event.result = await player.chooseTarget(get.prompt(skillName), `\u4EE4${(num > 1 ? "\u81F3\u591A" : "") + get.cnNumber(num)}\u540D\u89D2\u8272${num > 1 ? "\u5404" : ""}\u6478${get.cnNumber(num)}\u5F20\u724C`).set("selectTarget", [1, num]).set("ai", (target) => {
        const player2 = get.player();
        return get.effect(target, { name: "draw" }, player2, player2);
      }).forResult();
    },
    async content(event, trigger, player) {
      const skill = event.name;
      player.changeZhuanhuanji(skill);
      if (!trigger) {
        const target = event.target;
        player.addTempSkill(skill + "_used", "phaseUseAfter");
        await target.damage("nocard");
      } else {
        const targets = event.targets;
        if (targets.length === 1) {
          await targets[0].draw(get.info(skill).drawNum);
        } else {
          await game.asyncDraw(targets, get.info(skill).drawNum);
          await game.delayx();
        }
      }
    },
    ai: {
      order: 5,
      result: {
        player(player, target) {
          return get.damageEffect(target, player, player);
        }
      },
      combo: "nzry_mingren"
    },
    subSkill: { used: { charlotte: true } }
  },
  nzry_jianxiang: {
    audio: 2,
    trigger: { target: "useCardToTargeted" },
    filter(event, player) {
      return event.player != player && game.hasPlayer((current) => current.isMinHandcard());
    },
    async cost(event, trigger, player) {
      const next = player.chooseTarget(get.prompt(event.skill), "\u4EE4\u573A\u4E0A\u624B\u724C\u6570\u6700\u5C11\u7684\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C", function(card, player2, target) {
        return target.isMinHandcard();
      });
      next.ai = function(target) {
        const player2 = get.player();
        return get.attitude(player2, target);
      };
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      await event.targets[0].draw();
    }
  },
  nzry_shenshi: {
    audio: ["nzry_shenshi_11.mp3", "nzry_shenshi_12.mp3"],
    mark: true,
    locked: false,
    zhuanhuanji: true,
    marktext: "\u262F",
    intro: {
      content(storage, player, skill) {
        if (storage) {
          return "\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u8BE5\u89D2\u8272\u7684\u624B\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\uFF0C\u5F53\u524D\u89D2\u8272\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u6B64\u724C\u4ECD\u5728\u8BE5\u89D2\u8272\u7684\u624B\u724C\u533A\u6216\u88C5\u5907\u533A\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20";
        }
        return "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u624B\u724C\u6570\u6700\u591A\u7684\u89D2\u8272\uFF0C\u7136\u540E\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u82E5\u8BE5\u89D2\u8272\u56E0\u6B64\u6B7B\u4EA1\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20";
      }
    },
    enable: "phaseUse",
    trigger: { global: "damageSource" },
    filter(event, player) {
      var _a;
      if (!player.countCards("he")) {
        return false;
      }
      if (event.name == "chooseToUse") {
        return !player.storage.nzry_shenshi && !player.hasSkill("nzry_shenshi_used", null, null, false) && game.hasPlayer((current) => get.info("nzry_shenshi").filterTarget(null, player, current));
      }
      return ((_a = event.source) == null ? void 0 : _a.isIn()) && event.source != player && event.player == player && player.storage.nzry_shenshi;
    },
    discard: false,
    line: true,
    lose: false,
    delay: false,
    position: "he",
    filterCard: true,
    filterTarget(card, player, target) {
      return target != player && !game.hasPlayer((current) => current != player && current.countCards("h") > target.countCards("h"));
    },
    check(card) {
      if (get.position(card) == "h") {
        return 1;
      }
      return 5 - get.value(card);
    },
    async cost(event, trigger, player) {
      const { source } = trigger;
      const { bool } = await player.chooseBool(get.prompt(event.name.slice(0, -5), source)).set("choice", source.countCards("h") <= source.getHp() && player.countCards("h") < 4 && !source.hasSkillTag("nogain") || get.attitude(player, source) > 0).set("prompt2", "\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u8BE5\u89D2\u8272\u7684\u624B\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\uFF0C\u5F53\u524D\u89D2\u8272\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u6B64\u724C\u4ECD\u5728\u8BE5\u89D2\u8272\u7684\u624B\u724C\u533A\u6216\u88C5\u5907\u533A\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20").forResult();
      event.result = {
        bool,
        targets: [source]
      };
    },
    prompt: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u624B\u724C\u6570\u6700\u591A\u7684\u89D2\u8272\uFF0C\u7136\u540E\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u82E5\u8BE5\u89D2\u8272\u56E0\u6B64\u6B7B\u4EA1\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20",
    async content(event, trigger, player) {
      const target = event.targets[0];
      player.changeZhuanhuanji(event.name);
      if (!trigger) {
        player.addTempSkill(event.name + "_used", "phaseUseAfter");
        await player.give(event.cards, target);
        await target.damage("nocard");
        if (!game.getGlobalHistory("everything", (evt) => {
          var _a;
          if (evt.name != "die" || evt.player != target) {
            return false;
          }
          return ((_a = evt.reason) == null ? void 0 : _a.getParent()) == event;
        }).length || !game.hasPlayer((current) => current.countCards("h") < 4)) {
          return;
        }
        const result = await player.chooseTarget("\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20", (card, player2, target2) => {
          return target2.countCards("h") < 4;
        }).set("ai", (target2) => {
          return get.attitude(player, target2);
        }).forResult();
        if (result.bool) {
          player.line(result.targets);
          await result.targets[0].drawTo(4);
        }
      } else {
        await player.viewHandcards(target);
        const result = await player.chooseToGive(target, "he", true, `\u4EA4\u7ED9${get.translation(target)}\u4E00\u5F20\u724C`).set("ai", (card) => {
          return 5 - get.value(card);
        }).forResult();
        if (result.bool) {
          const card = result.cards[0];
          target.addGaintag(result.cards, event.name);
          player.when({ global: "phaseJieshuBegin" }).filter((evt) => evt.getParent() == trigger.getParent("phase", true) && target.getCards("he").includes(card) && player.countCards("h") < 4).step(async () => {
            target.removeGaintag(event.name);
            await player.drawTo(4);
          });
        }
      }
    },
    ai: {
      order: 1,
      result: {
        target(player, target) {
          return get.damageEffect(target, player, target);
        }
      }
    },
    subSkill: { used: { charlotte: true } }
  },
  xinjushou: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    async content(event, trigger, player) {
      await player.draw(4);
      await player.turnOver();
      const result = await player.chooseCard("h", true, "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u662F\u88C5\u5907\u724C\uFF0C\u5219\u4F60\u6539\u4E3A\u4F7F\u7528\u4E4B").set("ai", function(card) {
        if (get.type(card) == "equip") {
          return 5 - get.value(card);
        }
        return -get.value(card);
      }).set("filterCard", lib.filter.cardDiscardable).forResult();
      if (result.bool && result.cards.length) {
        const card = result.cards[0];
        if (get.type(card) == "equip" && player.hasUseTarget(card)) {
          player.chooseUseTarget(card, true, "nopopup");
        } else {
          player.discard(card);
        }
      }
    }
  },
  xinjiewei: {
    audio: 2,
    enable: "chooseToUse",
    filterCard: true,
    position: "e",
    viewAs: { name: "wuxie" },
    filter(event, player) {
      return player.countCards("e") > 0;
    },
    viewAsFilter(player) {
      return player.countCards("e") > 0;
    },
    prompt: "\u5C06\u4E00\u5F20\u88C5\u5907\u533A\u5185\u7684\u724C\u5F53\u65E0\u61C8\u53EF\u51FB\u4F7F\u7528",
    check(card) {
      return 8 - get.equipValue(card);
    },
    threaten: 1.2,
    group: "xinjiewei_move",
    subSkill: {
      move: {
        trigger: { player: "turnOverEnd" },
        audio: "jiewei",
        filter(event, player) {
          return !player.isTurnedOver() && player.canMoveCard();
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseToDiscard("he", get.prompt("xinjiewei"), "\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C", lib.filter.cardDiscardable).set("ai", function(card) {
            if (!_status.event.check) {
              return 0;
            }
            return 7 - get.value(card);
          }).set("check", player.canMoveCard(true)).forResult();
        },
        async content(event, trigger, player) {
          await player.moveCard(true);
        }
      }
    }
  },
  jianchu: {
    audio: 2,
    audioname: ["re_pangde"],
    trigger: { player: "useCardToPlayered" },
    filter(event, player) {
      return event.card.name == "sha" && event.target.countDiscardableCards(player, "he") > 0;
    },
    preHidden: true,
    check(event, player) {
      return get.attitude(player, event.target) <= 0;
    },
    logTarget: "target",
    async content(event, trigger, player) {
      const result = await player.discardPlayerCard(trigger.target, get.prompt("jianchu", trigger.target), true).set("ai", function(button) {
        if (!_status.event.att) {
          return 0;
        }
        if (get.position(button.link) == "e") {
          if (get.subtype(button.link) == "equip2") {
            return 5 * get.value(button.link);
          }
          return get.value(button.link);
        }
        return 1;
      }).set("att", get.attitude(player, trigger.target) <= 0).forResult();
      if (result.bool && result.links && result.links.length) {
        if (get.type(result.links[0], null, result.links[0].original == "h" ? player : false) == "equip") {
          trigger.getParent().directHit.add(trigger.target);
        } else if (trigger.cards) {
          const list = [];
          for (let i2 = 0; i2 < trigger.cards.length; i2++) {
            if (get.position(trigger.cards[i2], true) == "o") {
              list.push(trigger.cards[i2]);
            }
          }
          if (list.length) {
            trigger.target.gain(list, "gain2", "log");
          }
        }
      }
    },
    ai: {
      unequip_ai: true,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (tag == "directHit_ai") {
          return arg.card.name == "sha" && arg.target.countCards("e", function(card) {
            return get.value(card) > 1;
          }) > 0;
        }
        if (arg && arg.name == "sha" && arg.target.getEquip(2)) {
          return true;
        }
        return false;
      }
    }
  },
  redimeng: {
    audio: "dimeng",
    enable: "phaseUse",
    usable: 1,
    position: "he",
    filterCard() {
      if (ui.selected.targets.length == 2) {
        return false;
      }
      return true;
    },
    selectCard: [0, Infinity],
    selectTarget: 2,
    complexCard: true,
    complexSelect: true,
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      if (ui.selected.targets.length == 0) {
        return true;
      }
      return Math.abs(ui.selected.targets[0].countCards("h") - target.countCards("h")) == ui.selected.cards.length;
    },
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      const [target, target1] = event.targets;
      const cards2 = target.getCards("h").concat(target1.getCards("h"));
      event.dialogRef = true;
      const videoId = lib.status.videoId++;
      game.broadcastAll(
        function(cards3, id, player2, targets) {
          const dialog2 = ui.create.dialog("\u7F14\u76DF", true);
          if (player2.isUnderControl(true) || targets[0].isUnderControl(true) || targets[1].isUnderControl(true)) {
            dialog2.add(cards3);
            dialog2.seeing = true;
          } else {
            dialog2.add([cards3, "blank"]);
          }
          _status.dieClose.push(dialog2);
          dialog2.videoId = id;
          if (_status.event.dialogRef) {
            _status.event.dialog = dialog2;
          }
        },
        cards2,
        videoId,
        player,
        event.targets
      );
      game.addVideo("cardDialog", null, ["\u7F14\u76DF", get.cardsInfo(cards2), videoId]);
      delete event.dialogRef;
      const dialog = event.dialog;
      let current = target;
      let num1 = 0;
      let num2 = 0;
      await game.delay();
      while (dialog.buttons.length) {
        let card;
        if (dialog.buttons.length > 1) {
          const next = current.chooseButton(true, function(button2) {
            return get.value(button2.link, _status.event.player);
          });
          next.set("dialog", get.idDialog(videoId));
          next.set("closeDialog", false);
          next.set("dialogdisplay", true);
          const result = await next.forResult();
          if (!result.bool) {
            return;
          }
          card = result.links[0];
        } else {
          card = dialog.buttons[0].link;
        }
        const button = dialog.buttons.find((button2) => button2.link == card);
        if (button) {
          if (dialog.seeing) {
            button.querySelector(".info").innerHTML = get.translation(current.name);
            if (!_status.connectMode) {
              game.log(current, "\u9009\u62E9\u4E86", button.link);
            }
          }
          dialog.buttons.remove(button);
        }
        if (card) {
          await current.gain(card);
          if (dialog.seeing) {
            current.$draw(card, "nobroadcast");
          } else {
            current.$draw(1, "nobroadcast");
          }
          game.broadcast(
            function(card2, id, current2) {
              const dialog2 = get.idDialog(id);
              if (dialog2 && dialog2.seeing) {
                const button2 = dialog2.buttons.find((button3) => button3.link == card2);
                if (button2) {
                  button2.querySelector(".info").innerHTML = get.translation(current2.name);
                  dialog2.buttons.remove(button2);
                }
                current2.$draw(card2, "nobroadcast");
              } else {
                current2.$draw(1, "nobroadcast");
              }
            },
            card,
            videoId,
            current
          );
        }
        if (current == target) {
          num1++;
          current = target1;
        } else {
          num2++;
          current = target;
        }
        await game.delay(2);
      }
      if (!_status.connectMode) {
        game.log(event.targets[0], "\u83B7\u5F97\u4E86" + get.cnNumber(num1) + "\u5F20\u724C");
        game.log(event.targets[1], "\u83B7\u5F97\u4E86" + get.cnNumber(num2) + "\u5F20\u724C");
      }
      dialog.close();
      _status.dieClose.remove(dialog);
      game.broadcast(function(id) {
        const dialog2 = get.idDialog(id);
        if (dialog2) {
          dialog2.close();
          _status.dieClose.remove(dialog2);
        }
      }, videoId);
      game.addVideo("cardDialog", null, videoId);
    },
    targetprompt: ["\u5148\u62FF\u724C", "\u540E\u62FF\u724C"],
    find(type) {
      const player = _status.event.player;
      let list = game.filterPlayer((current) => current != player && get.attitude(player, current) > 3);
      const num = player.countCards("he", (card) => get.value(card) < 7);
      let count = null, from, nh;
      if (list.length == 0) {
        return null;
      }
      list.sort((a, b) => a.countCards("h") - b.countCards("h"));
      if (type == 1) {
        return list[0];
      }
      from = list[0];
      nh = from.countCards("h");
      list = game.filterPlayer((current) => current != player && get.attitude(player, current) < 1);
      if (!list.length) {
        return null;
      }
      list.sort((a, b) => b.countCards("h") - a.countCards("h"));
      for (let i2 = 0; i2 < list.length; i2++) {
        const nh2 = list[i2].countCards("h");
        if (nh2 - nh <= num) {
          count = nh2 - nh;
          break;
        }
      }
      if (count == null || count < 0) {
        return null;
      }
      if (type == 3) {
        return count;
      }
      return list[i];
    },
    check(card) {
      const count = lib.skill.redimeng.find(3);
      if (count == null) {
        return -1;
      }
      if (ui.selected.cards.length < count) {
        return 7 - get.value(card);
      }
      return -1;
    },
    ai: {
      order: 8,
      threaten: 1.6,
      expose: 0.5,
      result: {
        player(player, target) {
          if (ui.selected.targets.length == 0) {
            if (target == lib.skill.redimeng.find(1)) {
              return 1;
            }
            return 0;
          } else {
            if (target == lib.skill.redimeng.find(2)) {
              return 1;
            }
            return 0;
          }
        }
      }
    }
  },
  reluanji: {
    audio: 2,
    enable: "phaseUse",
    viewAs: { name: "wanjian" },
    filterCard(card, player) {
      if (!player.storage.reluanji) {
        return true;
      }
      return !player.storage.reluanji.includes(get.suit(card));
    },
    position: "hs",
    selectCard: 2,
    check(card) {
      const player = _status.event.player;
      const targets = game.filterPlayer(function(current) {
        return player.canUse("wanjian", current);
      });
      let num = 0;
      for (let i2 = 0; i2 < targets.length; i2++) {
        let eff = get.sgn(get.effect(targets[i2], { name: "wanjian" }, player, player));
        if (targets[i2].hp == 1) {
          eff *= 1.5;
        }
        num += eff;
      }
      if (!player.needsToDiscard(-1)) {
        if (targets.length >= 7) {
          if (num < 2) {
            return 0;
          }
        } else if (targets.length >= 5) {
          if (num < 1.5) {
            return 0;
          }
        }
      }
      return 6 - get.value(card);
    },
    ai: {
      basic: {
        order: 8.9
      }
    },
    group: ["reluanji_count", "reluanji_reset", "reluanji_respond", "reluanji_damage", "reluanji_draw"],
    subSkill: {
      reset: {
        trigger: { player: "phaseAfter" },
        silent: true,
        async content(event, trigger, player) {
          delete player.storage.reluanji;
          delete player.storage.reluanji2;
        }
      },
      count: {
        trigger: { player: "useCard" },
        silent: true,
        filter(event) {
          return event.skill == "reluanji";
        },
        async content(event, trigger, player) {
          player.storage.reluanji2 = trigger.card;
          if (!player.storage.reluanji) {
            player.storage.reluanji = [];
          }
          player.storage.reluanji.addArray(trigger.cards.map((c) => get.suit(c)));
        }
      },
      respond: {
        trigger: { global: "respond" },
        silent: true,
        filter(event) {
          return event.getParent(2).skill == "reluanji";
        },
        async content(event, trigger, player) {
          await trigger.player.draw();
        }
      },
      damage: {
        trigger: { source: "damage" },
        forced: true,
        silent: true,
        popup: false,
        filter(event, player) {
          return player.storage.reluanji2 && event.card == player.storage.reluanji2;
        },
        async content(event, trigger, player) {
          delete player.storage.reluanji2;
        }
      },
      draw: {
        trigger: { player: "useCardAfter" },
        forced: true,
        silent: true,
        popup: false,
        filter(event, player) {
          return player.storage.reluanji2 && event.card == player.storage.reluanji2;
        },
        async content(event, trigger, player) {
          await player.draw(trigger.targets.length);
          delete player.storage.reluanji2;
        }
      }
    }
  },
  qimou: {
    limited: true,
    audio: 2,
    enable: "phaseUse",
    skillAnimation: true,
    animationColor: "orange",
    async content(event, trigger, player) {
      const shas = player.getCards("h", "sha");
      let num;
      if (player.hp >= 4 && shas.length >= 3) {
        num = 3;
      } else if (player.hp >= 3 && shas.length >= 2) {
        num = 2;
      } else {
        num = 1;
      }
      const map = {};
      const list = [];
      for (let i2 = 1; i2 <= player.hp; i2++) {
        const cn = get.cnNumber(i2, true);
        map[cn] = i2;
        list.push(cn);
      }
      player.awakenSkill(event.name);
      player.storage.qimou = true;
      const result = await player.chooseControl(list, function() {
        return get.cnNumber(_status.event.goon, true);
      }).set("prompt", "\u5931\u53BB\u4EFB\u610F\u70B9\u4F53\u529B").set("goon", num).forResult();
      num = map[result.control] || 1;
      player.storage.qimou2 = num;
      player.addTempSkill("qimou2");
      await player.loseHp(num);
    },
    ai: {
      order: 2,
      result: {
        player(player) {
          if (player.hp == 1) {
            return 0;
          }
          const shas = player.getCards("h", "sha");
          if (!shas.length) {
            return 0;
          }
          const card = shas[0];
          if (!lib.filter.cardEnabled(card, player)) {
            return 0;
          }
          if (lib.filter.cardUsable(card, player)) {
            return 0;
          }
          let mindist;
          if (player.hp >= 4 && shas.length >= 3) {
            mindist = 4;
          } else if (player.hp >= 3 && shas.length >= 2) {
            mindist = 3;
          } else {
            mindist = 2;
          }
          if (game.hasPlayer(function(current) {
            return current.hp <= mindist - 1 && get.distance(player, current, "attack") <= mindist && player.canUse(card, current, false) && get.effect(current, card, player, player) > 0;
          })) {
            return 1;
          }
          return 0;
        }
      }
    }
  },
  qimou2: {
    onremove: true,
    mod: {
      cardUsable(card, player, num) {
        if (typeof player.storage.qimou2 == "number" && card.name == "sha") {
          return num + player.storage.qimou2;
        }
      },
      globalFrom(from, to, distance) {
        if (typeof from.storage.qimou2 == "number") {
          return distance - from.storage.qimou2;
        }
      }
    }
  },
  xinkuanggu: {
    audio: "kuanggu",
    audioname: ["re_weiyan", "ol_weiyan"],
    trigger: { source: "damageSource" },
    filter(event, player) {
      return event.checkKuanggu && event.num > 0;
    },
    getIndex(event, player, triggername) {
      return event.num;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      let choice;
      if (player.isDamaged() && get.recoverEffect(player) > 0 && player.countCards("hs", function(card) {
        return card.name == "sha" && player.hasValueTarget(card);
      }) >= player.getCardUsable("sha")) {
        choice = "recover_hp";
      } else {
        choice = "draw_card";
      }
      const next = player.chooseDrawRecover("###" + get.prompt(event.skill) + "###\u6478\u4E00\u5F20\u724C\u6216\u56DE\u590D1\u70B9\u4F53\u529B");
      next.set("choice", choice);
      next.set("ai", function() {
        return _status.event.getParent().choice;
      });
      next.set("logSkill", event.skill);
      next.setHiddenSkill(event.skill);
      const { control } = await next.forResult();
      if (control == "cancel2") {
        return;
      }
      event.result = { bool: true, skill_popup: false };
    },
    async content(event, trigger, player) {
    }
  },
  xinliegong: {
    mod: {
      aiOrder(player, card, num) {
        if (num > 0 && (card.name === "sha" || get.tag(card, "draw"))) {
          return num + 6;
        }
      },
      targetInRange(card, player, target) {
        if (card.name == "sha" && typeof get.number(card) == "number") {
          if (get.distance(player, target) <= get.number(card)) {
            return true;
          }
        }
      }
    },
    targetprompt2: (target) => {
      var _a, _b;
      const player = get.player(), card = get.card(), list = [];
      if ((card == null ? void 0 : card.name) != "sha" || !target.classList.contains("selectable")) {
        return list;
      }
      const num = (_b = (_a = card.cards) == null ? void 0 : _a.length) != null ? _b : 0;
      if (target.countCards("h") <= player.countCards("h") - num) {
        list.add("\u4E0D\u53EF\u54CD\u5E94");
      }
      if (target.hp >= player.hp) {
        list.add("\u52A0\u4F24");
      }
      return list;
    },
    onChooseToUse(event) {
      event.targetprompt2.add(lib.skill.xinliegong.targetprompt2);
    },
    onChooseTarget(event) {
      event.targetprompt2.add(lib.skill.xinliegong.targetprompt2);
    },
    audio: "liegong",
    audioname: ["re_huangzhong", "ol_huangzhong"],
    trigger: { player: "useCardToTargeted" },
    logTarget: "target",
    locked: false,
    check(event, player) {
      return get.attitude(player, event.target) <= 0;
    },
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      if (event.target.countCards("h") <= player.countCards("h")) {
        return true;
      }
      if (event.target.hp >= player.hp) {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      if (trigger.target.countCards("h") <= player.countCards("h")) {
        trigger.getParent().directHit.push(trigger.target);
      }
      if (trigger.target.hp >= player.hp) {
        const id = trigger.target.playerid;
        const map = trigger.getParent().customArgs;
        if (!map[id]) {
          map[id] = {};
        }
        if (typeof map[id].extraDamage != "number") {
          map[id].extraDamage = 0;
        }
        map[id].extraDamage++;
      }
    },
    ai: {
      threaten: 0.5,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if ((arg == null ? void 0 : arg.target) && (arg == null ? void 0 : arg.card) && get.attitude(player, arg.target) <= 0 && arg.card.name == "sha" && player.countCards("h", function(card) {
          return card != arg.card && (!arg.card.cards || !arg.card.cards.includes(card));
        }) >= arg.target.countCards("h")) {
          return true;
        }
        return false;
      }
    }
  },
  tiaoxin: {
    audio: 2,
    audioname: ["sp_jiangwei", "xiahouba", "re_jiangwei", "gz_jiangwei", "ol_jiangwei"],
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player && target.inRange(player) && target.countCards("he") > 0;
    },
    async content(event, trigger, player) {
      const target = event.target;
      const result = await target.chooseToUse(
        function(card, player2, event2) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        "\u6311\u8845\uFF1A\u5BF9" + get.translation(player) + "\u4F7F\u7528\u4E00\u5F20\u6740\uFF0C\u6216\u4EE4\u5176\u5F03\u7F6E\u4F60\u7684\u4E00\u5F20\u724C"
      ).set("targetRequired", true).set("complexSelect", true).set("complexTarget", true).set("filterTarget", function(card, player2, target2) {
        if (target2 != _status.event.sourcex && !ui.selected.targets.includes(_status.event.sourcex)) {
          return false;
        }
        return lib.filter.filterTarget.apply(this, arguments);
      }).set("sourcex", player).forResult();
      if (result.bool == false && target.countCards("he") > 0) {
        player.discardPlayerCard(target, "he", true);
      }
    },
    ai: {
      order: 4,
      expose: 0.2,
      result: {
        target: -1,
        player(player, target) {
          if (target.countCards("h") == 0) {
            return 0;
          }
          if (target.countCards("h") == 1) {
            return -0.1;
          }
          if (player.hp <= 2) {
            return -2;
          }
          if (player.countCards("h", "shan") == 0) {
            return -1;
          }
          return -0.5;
        }
      },
      threaten: 1.1
    }
  },
  tiaoxin_xiahouba: { audio: 2 },
  zhiji: {
    skillAnimation: true,
    animationColor: "fire",
    audio: 2,
    audioname: ["re_jiangwei"],
    juexingji: true,
    derivation: "reguanxing",
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      if (player.storage.zhiji) {
        return false;
      }
      return player.countCards("h") == 0;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.chooseDrawRecover(2, true);
      await player.loseMaxHp();
      await player.addSkills("reguanxing");
    }
  },
  xiangle: {
    audio: 2,
    audioname: ["re_liushan", "ol_liushan"],
    trigger: { target: "useCardToTargeted" },
    forced: true,
    preHidden: true,
    filter(event, player) {
      return event.card.name == "sha";
    },
    async content(event, trigger, player) {
      const eff = get.effect(player, trigger.card, trigger.player, trigger.player);
      const result = await trigger.player.chooseToDiscard("\u4EAB\u4E50\uFF1A\u5F03\u7F6E\u4E00\u5F20\u57FA\u672C\u724C\uFF0C\u5426\u5219\u6740\u5BF9" + get.translation(player) + "\u65E0\u6548", function(card) {
        return get.type(card) == "basic";
      }).set("ai", function(card) {
        if (_status.event.eff > 0) {
          return 10 - get.value(card);
        }
        return 0;
      }).set("eff", eff).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        trigger.getParent().excluded.add(player);
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (card.name == "sha" && get.attitude(player, target) < 0) {
            if (_status.event.name == "xiangle") {
              return;
            }
            if (get.attitude(player, target) > 0 && current < 0) {
              return "zerotarget";
            }
            const bs = player.getCards("h", { type: "basic" });
            bs.remove(card);
            if (card.cards) {
              bs.removeArray(card.cards);
            } else {
              bs.removeArray(ui.selected.cards);
            }
            if (!bs.length) {
              return "zerotarget";
            }
            if (player.hasSkill("jiu") || player.hasSkill("tianxianjiu")) {
              return;
            }
            if (bs.length <= 2) {
              for (let i2 = 0; i2 < bs.length; i2++) {
                if (get.value(bs[i2]) < 7) {
                  return [1, 0, 1, -0.5];
                }
              }
              return [1, 0, 0.3, 0];
            }
            return [1, 0, 1, -0.5];
          }
        }
      }
    }
  },
  fangquan: {
    audio: 2,
    trigger: { player: "phaseUseBefore" },
    filter(event, player) {
      return player.countCards("h") > 0 && !player.hasSkill("fangquan3");
    },
    preHidden: true,
    async cost(event, trigger, player) {
      const fang = player.countMark("fangquan2") == 0 && player.hp >= 2 && player.countCards("h") <= player.hp + 1;
      event.result = await player.chooseBool(get.prompt2(event.skill)).set("ai", function() {
        const player2 = get.player();
        if (!_status.event.fang) {
          return false;
        }
        return game.hasPlayer(function(target) {
          if (target.hasJudge("lebu") || target == player2) {
            return false;
          }
          if (get.attitude(player2, target) > 4) {
            return get.threaten(target) / Math.sqrt(target.hp + 1) / Math.sqrt(target.countCards("h") + 1) > 0;
          }
          return false;
        });
      }).set("fang", fang).setHiddenSkill(event.name.slice(0, -5)).forResult();
    },
    async content(event, trigger, player) {
      trigger.cancel();
      player.addTempSkill("fangquan2");
      player.addMark("fangquan2", 1, false);
    }
  },
  fangquan2: {
    trigger: { player: "phaseEnd" },
    locked: true,
    log: false,
    audio: false,
    //priority:-50,
    onremove: true,
    sourceSkill: "fangquan",
    getIndex(event, player) {
      return player.countMark("fangquan2") || 1;
    },
    async cost(event, trigger, player) {
      const chooseToDiscard = player.chooseToDiscard("\u662F\u5426\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408\uFF1F");
      chooseToDiscard.ai = function(card) {
        return 20 - get.value(card);
      };
      if (!(await chooseToDiscard.forResult()).bool) {
        return;
      }
      const chooseTarget = player.chooseTarget(true, "\u8BF7\u9009\u62E9\u8FDB\u884C\u989D\u5916\u56DE\u5408\u7684\u76EE\u6807\u89D2\u8272", lib.filter.notMe);
      chooseTarget.ai = function(target) {
        const player2 = get.player();
        if (target.hasJudge("lebu") || get.attitude(player2, target) <= 0) {
          return -1;
        }
        if (target.isTurnedOver()) {
          return 0.18;
        }
        return get.threaten(target) / Math.sqrt(target.hp + 1) / Math.sqrt(target.countCards("h") + 1);
      };
      event.result = await chooseTarget.forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      player.logSkill(player.name == "re_liushan" ? "refangquan" : "fangquan", event.targets, "fire");
      target.markSkillCharacter("fangquan", player, "\u653E\u6743", "\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u56DE\u5408");
      target.insertPhase();
      player.removeMark("fangquan2");
      target.addSkill("fangquan3");
    }
  },
  fangquan3: {
    trigger: { player: ["phaseAfter", "phaseCancelled"] },
    forced: true,
    popup: false,
    audio: false,
    sourceSkill: "fangquan",
    async content(event, trigger, player) {
      player.unmarkSkill("fangquan");
      player.removeSkill("fangquan3");
    }
  },
  ruoyu: {
    skillAnimation: true,
    animationColor: "fire",
    audio: 2,
    audioname: ["re_liushan"],
    juexingji: true,
    zhuSkill: true,
    keepSkill: true,
    derivation: "rejijiang",
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.isMinHp();
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.gainMaxHp();
      await player.recover();
      await player.addSkills("rejijiang");
    }
  },
  qiaobian: {
    audio: 2,
    audioname2: { gz_jun_caocao: "jianan_qiaobian" },
    trigger: {
      player: ["phaseJudgeBefore", "phaseDrawBefore", "phaseUseBefore", "phaseDiscardBefore"]
    },
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      let check, str = "\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u8DF3\u8FC7";
      str += ["\u5224\u5B9A", "\u6478\u724C", "\u51FA\u724C", "\u5F03\u724C"][lib.skill.qiaobian.trigger.player.indexOf(event.triggername)];
      str += "\u9636\u6BB5";
      if (trigger.name == "phaseDraw") {
        str += "\uFF0C\u7136\u540E\u53EF\u4EE5\u83B7\u5F97\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C";
      }
      if (trigger.name == "phaseUse") {
        str += "\uFF0C\u7136\u540E\u53EF\u4EE5\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C";
      }
      switch (trigger.name) {
        case "phaseJudge":
          check = player.countCards("j");
          break;
        case "phaseDraw": {
          let i2, num = 0, num2 = 0;
          const players = game.filterPlayer();
          for (i2 = 0; i2 < players.length; i2++) {
            if (player != players[i2] && players[i2].countCards("h")) {
              const att = get.attitude(player, players[i2]);
              if (att <= 0) {
                num++;
              }
              if (att < 0) {
                num2++;
              }
            }
          }
          check = num >= 2 && num2 > 0;
          break;
        }
        case "phaseUse":
          if (!player.canMoveCard(true)) {
            check = false;
          } else {
            check = game.hasPlayer(function(current) {
              return get.attitude(player, current) > 0 && current.countCards("j");
            });
            if (!check) {
              if (player.countCards("h") > player.hp + 1) {
                check = false;
              } else if (player.countCards("h", { name: "wuzhong" })) {
                check = false;
              } else {
                check = true;
              }
            }
          }
          break;
        case "phaseDiscard":
          check = player.needsToDiscard();
          break;
      }
      event.result = await player.chooseToDiscard(get.prompt(event.skill), str, lib.filter.cardDiscardable).set("ai", (card) => {
        if (!_status.event.check) {
          return -1;
        }
        return 7 - get.value(card);
      }).set("check", check).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger, player) {
      trigger.cancel();
      game.log(player, "\u8DF3\u8FC7\u4E86", "#y" + ["\u5224\u5B9A", "\u6478\u724C", "\u51FA\u724C", "\u5F03\u724C"][lib.skill.qiaobian.trigger.player.indexOf(event.triggername)] + "\u9636\u6BB5");
      if (trigger.name == "phaseUse") {
        if (player.canMoveCard()) {
          await player.moveCard();
        }
      } else if (trigger.name == "phaseDraw") {
        const result = await player.chooseTarget([1, 2], "\u83B7\u5F97\u81F3\u591A\u4E24\u540D\u89D2\u8272\u5404\u4E00\u5F20\u624B\u724C", function(card, player2, target) {
          return target != player2 && target.countCards("h");
        }).set("ai", function(target) {
          return 1 - get.attitude(_status.event.player, target);
        }).forResult();
        if (!result.bool) {
          return;
        }
        result.targets.sortBySeat();
        player.line(result.targets, "green");
        if (!result.targets.length) {
          return;
        }
        await player.gainMultiple(result.targets);
        await game.delay();
      }
    },
    ai: { threaten: 3 }
  },
  tuntian: {
    audio: 2,
    audioname: ["gz_dengai"],
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    frequent: true,
    preHidden: true,
    filter(event, player) {
      if (player == _status.currentPhase) {
        return false;
      }
      if (event.name == "gain" && event.player == player) {
        return false;
      }
      const evt = event.getl(player);
      return evt && evt.cards2 && evt.cards2.length > 0;
    },
    async content(event, trigger, player) {
      const judge = player.judge(function(card2) {
        if (get.suit(card2) == "heart") {
          return -1;
        }
        return 1;
      });
      judge.judge2 = function(result2) {
        return result2.bool;
      };
      if (get.mode() != "guozhan") {
        judge.callback = lib.skill.tuntian.callback;
        return void await judge;
      }
      const result = await judge.forResult();
      if (!result.bool || get.position(result.card) != "d") {
        return;
      }
      const card = result.card;
      const chooseBool = player.chooseBool("\u662F\u5426\u5C06" + get.translation(card) + "\u4F5C\u4E3A\u201C\u7530\u201D\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF1F");
      chooseBool.ai = function() {
        return true;
      };
      const { bool } = await chooseBool.forResult();
      if (!bool) {
        return;
      }
      const addToExpansion = player.addToExpansion(card, "gain2");
      addToExpansion.gaintag.add("tuntian");
      await addToExpansion;
    },
    async callback(event, trigger, player) {
      if (!event.judgeResult.bool) {
        return;
      }
      const next = player.addToExpansion(event.judgeResult.card, "gain2");
      next.gaintag.add("tuntian");
      await next;
    },
    marktext: "\u7530",
    intro: {
      content: "expansion",
      markcount: "expansion"
    },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
    },
    group: "tuntian_dist",
    locked: false,
    subSkill: {
      dist: {
        locked: false,
        mod: {
          globalFrom(from, to, distance) {
            let num = distance - from.getExpansions("tuntian").length;
            if (_status.event.skill == "jixi_backup" || _status.event.skill == "gz_jixi_backup") {
              num++;
            }
            return num;
          }
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (typeof card === "object" && get.name(card) === "sha" && target.mayHaveShan(player, "use")) {
            return [0.6, 0.75];
          }
          if (!target.hasFriend() && !player.hasUnknown()) {
            return;
          }
          if (_status.currentPhase == target || get.type(card) === "delay") {
            return;
          }
          if (card.name != "shuiyanqijunx" && get.tag(card, "loseCard") && target.countCards("he")) {
            if (target.hasSkill("ziliang")) {
              return 0.7;
            }
            return [0.5, Math.max(2, target.countCards("h"))];
          }
          if (target.isUnderControl(true, player)) {
            if (get.tag(card, "respondSha") && target.countCards("h", "sha") || get.tag(card, "respondShan") && target.countCards("h", "shan")) {
              if (target.hasSkill("ziliang")) {
                return 0.7;
              }
              return [0.5, 1];
            }
          } else if (get.tag(card, "respondSha") || get.tag(card, "respondShan")) {
            if (get.attitude(player, target) > 0 && card.name == "juedou") {
              return;
            }
            if (get.tag(card, "damage") && target.hasSkillTag("maixie")) {
              return;
            }
            if (target.countCards("h") == 0) {
              return 2;
            }
            if (target.hasSkill("ziliang")) {
              return 0.7;
            }
            if (get.mode() == "guozhan") {
              return 0.5;
            }
            return [0.5, Math.max(target.countCards("h") / 4, target.countCards("h", "sha") + target.countCards("h", "shan"))];
          }
        }
      },
      threaten(player, target) {
        if (target.countCards("h") == 0) {
          return 2;
        }
        return 0.5;
      },
      nodiscard: true,
      nolose: true,
      notemp: true
    }
  },
  zaoxian: {
    skillAnimation: true,
    animationColor: "thunder",
    audio: 2,
    audioname: ["re_dengai"],
    juexingji: true,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    filter(event, player) {
      return player.getExpansions("tuntian").length >= 3;
    },
    derivation: "jixi",
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      await player.addSkills("jixi");
    },
    ai: {
      combo: "tuntian"
    }
  },
  jixi: {
    audio: 2,
    audioname: ["re_dengai", "gz_dengai", "ol_dengai"],
    enable: "phaseUse",
    filter(event, player) {
      return player.getExpansions("tuntian").length > 0 && event.filterCard({ name: "shunshou" }, player, event);
    },
    chooseButton: {
      dialog(event, player) {
        return ui.create.dialog("\u6025\u88AD", player.getExpansions("tuntian"), "hidden");
      },
      filter(button, player) {
        const card = button.link;
        if (!game.checkMod(card, player, "unchanged", "cardEnabled2", player)) {
          return false;
        }
        const evt = _status.event.getParent();
        return evt.filterCard(get.autoViewAs({ name: "shunshou" }, [card]), player, evt);
      },
      backup(links, player) {
        const skill = _status.event.buttoned;
        return {
          audio: "jixi",
          audioname: ["re_dengai", "gz_dengai", "ol_dengai"],
          selectCard: -1,
          position: "x",
          filterCard: skill == "jixi" ? (card) => card == lib.skill.jixi_backup.card : (card) => card == lib.skill.gz_jixi_backup.card,
          viewAs: { name: "shunshou" },
          card: links[0]
        };
      },
      prompt(links, player) {
        return "\u9009\u62E9 \u987A\u624B\u7275\u7F8A\uFF08" + get.translation(links[0]) + "\uFF09\u7684\u76EE\u6807";
      }
    },
    subSkill: {
      backup: {}
    },
    ai: {
      order: 10,
      result: {
        player(player) {
          return player.getExpansions("tuntian").length - 1;
        }
      },
      combo: "tuntian"
    }
  },
  jiang: {
    audio: 2,
    preHidden: true,
    audioname: ["sp_lvmeng", "re_sunben", "re_sunce"],
    mod: {
      aiOrder(player, card, num) {
        if (get.color(card) === "red" && get.name(card) === "sha") {
          return get.order({ name: "sha" }) + 0.15;
        }
      }
    },
    trigger: {
      player: "useCardToPlayered",
      target: "useCardToTargeted"
    },
    filter(event, player) {
      if (!(event.card.name == "juedou" || event.card.name == "sha" && get.color(event.card) == "red")) {
        return false;
      }
      return player == event.target || event.getParent().triggeredTargets3.length == 1;
    },
    locked: false,
    frequent: true,
    async content(event, trigger, player) {
      player.draw();
    },
    ai: {
      effect: {
        target_use(card, player, target) {
          if (card.name == "sha" && get.color(card) == "red") {
            return [1, 0.6];
          }
        },
        player_use(card, player, target) {
          if (card.name == "sha" && get.color(card) == "red") {
            return [1, 1];
          }
        }
      }
    }
  },
  hunzi: {
    //audioname:['re_sunben'],
    skillAnimation: true,
    animationColor: "wood",
    audio: 2,
    juexingji: true,
    derivation: ["reyingzi", "gzyinghun"],
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.hp <= 1 && !player.storage.hunzi;
    },
    forced: true,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      await player.addSkills(["reyingzi", "gzyinghun"]);
    },
    ai: {
      threaten(player, target) {
        if (target.hp == 1) {
          return 2;
        }
        return 0.5;
      },
      maixie: true,
      effect: {
        target(card, player, target) {
          if (!target.hasFriend()) {
            return;
          }
          if (target.hp === 2 && get.tag(card, "damage") == 1 && !target.isTurnedOver() && _status.currentPhase !== target && get.distance(_status.currentPhase, target, "absolute") <= 3) {
            return [0.5, 1];
          }
          if (target.hp === 1 && get.tag(card, "recover") && !target.isTurnedOver() && _status.currentPhase !== target && get.distance(_status.currentPhase, target, "absolute") <= 3) {
            return [1, -3];
          }
        }
      }
    }
  },
  zhiba: {
    global: "zhiba_global",
    audioname: ["re_sunben"],
    audioname2: {
      pe_jun_sunce: "olzhiba"
    },
    audio: 2,
    zhuSkill: true,
    subSkill: {
      global: {
        enable: "phaseUse",
        prompt() {
          const player = get.player();
          const list = game.filterPlayer((target) => target.hasZhuSkill("zhiba", player) && player.canCompare(target));
          let str = "\u548C" + get.translation(list);
          if (list.length > 1) {
            str += "\u4E2D\u7684\u4E00\u4EBA";
          }
          str += "\u8FDB\u884C\u62FC\u70B9\u3002\u82E5\u4F60\u6CA1\u8D62\uFF0C\u5176\u53EF\u4EE5\u83B7\u5F97\u4E24\u5F20\u62FC\u70B9\u724C\u3002";
          return str;
        },
        filter(event, player) {
          if (player.group != "wu") {
            return false;
          }
          return game.hasPlayer((target) => target.hasZhuSkill("zhiba", player) && player.canCompare(target));
        },
        filterTarget(card, player, target) {
          return target.hasZhuSkill("zhiba", player) && player.canCompare(target);
        },
        log: false,
        prepare(cards2, player, targets) {
          targets[0].logSkill("zhiba");
        },
        usable: 1,
        async content(event, trigger, player) {
          const { target } = event;
          if (["hunzi", "rehunzi"].some((skill) => target.storage[skill])) {
            const { bool } = await target.chooseBool("\u662F\u5426\u62D2\u7EDD\u3016\u5236\u9738\u3017\u62FC\u70B9\uFF1F").set("choice", get.attitude(target, player) <= 0).forResult();
            if (bool) {
              game.log(target, "\u62D2\u7EDD\u4E86\u62FC\u70B9");
              target.chat("\u62D2\u7EDD");
              return;
            }
          }
          if (!player.canCompare(target)) {
            return;
          }
          const result = await player.chooseToCompare(target, (card) => {
            if (card.name == "du") {
              return 20;
            }
            const player2 = get.owner(card);
            const target2 = get.event().getParent().target;
            if (player2 != target2 && get.attitude(player2, target2) > 0) {
              return -get.number(card);
            }
            return get.number(card);
          }).set("preserve", "lose").forResult();
          if (result.bool == false) {
            const list = [result.player, result.target].filterInD("d");
            if (!list.length) {
              return;
            }
            const next = target.chooseBool("\u662F\u5426\u83B7\u5F97" + get.translation(list) + "\uFF1F").set("ai", () => get.value(list) > 0);
            if ((await next.forResult()).bool) {
              await target.gain(list, "gain2");
            }
          }
        },
        ai: {
          basic: {
            order: 1
          },
          expose: 0.2,
          result: {
            target(player, target) {
              if (player.countCards("h", "du") && get.attitude(player, target) < 0) {
                return -1;
              }
              if (player.countCards("h") <= player.hp) {
                return 0;
              }
              let maxnum = 0;
              const cards2 = target.getCards("h");
              for (let i2 = 0; i2 < cards2.length; i2++) {
                if (get.number(cards2[i2]) > maxnum) {
                  maxnum = get.number(cards2[i2]);
                }
              }
              if (maxnum > 10) {
                maxnum = 10;
              }
              if (maxnum < 5 && cards2.length > 1) {
                maxnum = 5;
              }
              const cards3 = player.getCards("h");
              for (let i2 = 0; i2 < cards3.length; i2++) {
                if (get.number(cards3[i2]) < maxnum) {
                  return 1;
                }
              }
              return 0;
            }
          }
        }
      }
    }
  },
  zhijian: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countCards("h", { type: "equip" }) > 0;
    },
    filterCard(card) {
      return get.type(card) == "equip";
    },
    check(card) {
      const player = _status.currentPhase;
      if (player.countCards("he", { subtype: get.subtype(card) }) > 1) {
        return 11 - get.equipValue(card);
      }
      return 6 - get.value(card);
    },
    filterTarget(card, player, target) {
      if (target.isMin()) {
        return false;
      }
      return player != target && target.canEquip(card);
    },
    async content(event, trigger, player) {
      await event.target.equip(event.cards[0]);
      await player.draw();
    },
    discard: false,
    lose: false,
    prepare(cards2, player, targets) {
      player.$give(cards2, targets[0], false);
    },
    ai: {
      basic: {
        order: 10
      },
      result: {
        target(player, target) {
          const card = ui.selected.cards[0];
          if (card) {
            return get.effect(target, card, target, target);
          }
          return 0;
        }
      },
      threaten: 1.3
    }
  },
  guzheng: {
    audio: 2,
    audioname: ["re_zhangzhang"],
    trigger: { global: "phaseDiscardAfter" },
    filter(event, player) {
      if (event.player != player && event.player.isIn()) {
        return event.player.getHistory("lose", function(evt) {
          return evt.type == "discard" && evt.getParent("phaseDiscard") == event && evt.hs.someInD("d");
        }).length > 0;
      }
      return false;
    },
    checkx(event, player, cards2, cards22) {
      if (cards2.length > 2 || get.attitude(player, event.player) > 0) {
        return true;
      }
      for (let i2 = 0; i2 < cards22.length; i2++) {
        if (get.value(cards22[i2], event.player, "raw") < 0) {
          return true;
        }
      }
      return false;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      const cards2 = [], cards22 = [];
      const target = trigger.player;
      game.getGlobalHistory("cardMove", function(evt) {
        if (evt.name == "cardsDiscard") {
          if (evt.getParent("phaseDiscard") == trigger) {
            const moves = evt.cards.filterInD("d");
            cards2.addArray(moves);
            cards22.removeArray(moves);
          }
        }
        if (evt.name == "lose") {
          if (evt.type != "discard" || evt.position != ui.discardPile || evt.getParent("phaseDiscard") != trigger) {
            return;
          }
          const moves = evt.cards.filterInD("d");
          cards2.addArray(moves);
          if (evt.player == target) {
            cards22.addArray(moves);
          } else {
            cards22.removeArray(moves);
          }
        }
      });
      if (!cards22.length) {
        return;
      }
      if (cards2.length == 1) {
        event.card = cards2[0];
        event.result = await player.chooseBool().set("createDialog", [get.prompt(event.skill, target), '<span class="text center">\u70B9\u51FB\u201C\u786E\u8BA4\u201D\u4EE5\u4EE4\u5176\u6536\u56DE\u6B64\u724C</span>', cards2]).set("choice", lib.skill.guzheng.checkx(trigger, player, cards2, cards22)).set("ai", function() {
          return _status.event.choice;
        }).setHiddenSkill(event.skill).forResult();
        event.result.cost_data = {
          action: "single",
          cards: cards2
        };
      } else {
        event.result = await player.chooseButton(2, [get.prompt(event.skill, target), '<span class="text center">\u88AB\u9009\u62E9\u7684\u724C\u5C06\u6210\u4E3A\u5BF9\u65B9\u6536\u56DE\u7684\u724C</span>', cards2, [["\u83B7\u5F97\u5269\u4F59\u7684\u724C", "\u653E\u5F03\u5269\u4F59\u7684\u724C"], "tdnodes"]]).set("filterButton", function(button) {
          const type = typeof button.link;
          if (ui.selected.buttons.length && type == typeof ui.selected.buttons[0].link) {
            return false;
          }
          return type == "string" || _status.event.allowed.includes(button.link);
        }).set("allowed", cards22).set("check", lib.skill.guzheng.checkx(trigger, player, cards2, cards22)).set("ai", function(button) {
          if (typeof button.link == "string") {
            return button.link == "\u83B7\u5F97\u5269\u4F59\u7684\u724C" ? 1 : 0;
          }
          if (_status.event.check) {
            return 20 - get.value(button.link, _status.event.getTrigger().player);
          }
          return 0;
        }).setHiddenSkill(event.skill).forResult();
        event.result.cost_data = {
          action: "multiple",
          cards: event.result.links
        };
      }
    },
    logTarget: "player",
    async content(event, trigger, player) {
      const target = trigger.player;
      const action = event.cost_data.action;
      const cards2 = event.cost_data.cards;
      if (action != "multiple") {
        const gain = target.gain(cards2[0], "gain2");
        gain.giver = player;
        await gain;
      } else {
        if (typeof cards2[0] != "string") {
          cards2.reverse();
        }
        const [, card] = cards2;
        const gain = target.gain(card, "gain2");
        gain.giver = player;
        await gain;
        if (cards2[0] != "\u83B7\u5F97\u5269\u4F59\u7684\u724C") {
          return;
        }
      }
      cards2.length = 0;
      game.getGlobalHistory("cardMove", function(evt) {
        if (evt.name == "cardsDiscard") {
          if (evt.getParent("phaseDiscard") == trigger) {
            const moves = evt.cards.filterInD("d");
            cards2.addArray(moves);
          }
        }
        if (evt.name == "lose") {
          if (evt.type != "discard" || evt.position != ui.discardPile || evt.getParent("phaseDiscard") != trigger) {
            return;
          }
          const moves = evt.cards.filterInD("d");
          cards2.addArray(moves);
        }
      });
      if (cards2.length > 0) {
        await player.gain(cards2, "gain2");
      }
    },
    ai: {
      threaten: 1.3,
      expose: 0.2
    }
  },
  beige: {
    audio: 2,
    audioname: ["re_caiwenji", "ol_caiwenji"],
    trigger: { global: "damageEnd" },
    filter(event, player) {
      return event.card && event.card.name == "sha" && event.source && event.player.isIn() && player.countCards("he");
    },
    checkx(event, player) {
      const att1 = get.attitude(player, event.player);
      const att2 = get.attitude(player, event.source);
      return att1 > 0 && att2 <= 0;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      const next = player.chooseToDiscard("he", get.prompt2(event.skill, trigger.player));
      const check = lib.skill.beige.checkx(trigger, player);
      next.set("ai", function(card) {
        if (_status.event.goon) {
          return 8 - get.value(card);
        }
        return 0;
      });
      next.set("goon", check);
      next.setHiddenSkill(event.skill);
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      const result = await trigger.player.judge().forResult();
      switch (result.suit) {
        case "heart":
          await trigger.player.recover();
          break;
        case "diamond":
          await trigger.player.draw(2);
          break;
        case "club":
          await trigger.source.chooseToDiscard("he", 2, true);
          break;
        case "spade":
          await trigger.source.turnOver();
          break;
      }
    },
    ai: {
      expose: 0.3
    }
  },
  duanchang: {
    audio: 2,
    audioname: ["re_caiwenji", "ol_caiwenji"],
    forbid: ["boss"],
    trigger: { player: "die" },
    forced: true,
    forceDie: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event) {
      return event.source && event.source.isIn();
    },
    async content(event, trigger, player) {
      trigger.source.clearSkills();
    },
    logTarget: "source",
    ai: {
      maixie_defend: true,
      threaten(player, target) {
        if (target.hp == 1) {
          return 0.2;
        }
        return 1.5;
      },
      effect: {
        target(card, player, target, current) {
          if (!target.hasFriend()) {
            return;
          }
          if (target.hp <= 1 && get.tag(card, "damage")) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return 3;
            }
            return [1, 0, 0, -3 * get.threaten(player)];
          }
        }
      }
    }
  },
  // ---------- 本次分界线喵 ----------
  huashen: {
    audio: "huashen2",
    unique: true,
    init(player) {
      if (!player.storage.huashen) {
        player.storage.huashen = { owned: {}, choosed: [] };
      }
    },
    intro: {
      content(storage, player) {
        let str = "";
        const list = Object.keys(storage.owned);
        if (list.length) {
          str += get.translation(list[0]);
          for (let i2 = 1; i2 < list.length; i2++) {
            str += "\u3001" + get.translation(list[i2]);
          }
        }
        const skill = player.storage.huashen.current2;
        if (skill) {
          str += "<p>\u5F53\u524D\u6280\u80FD\uFF1A" + get.translation(skill);
        }
        return str;
      },
      onunmark(storage, player) {
        _status.characterlist.addArray(Object.keys(storage.owned));
        storage.owned = [];
        const name = player.name ? player.name : player.name1;
        if (name) {
          const sex = get.character(name).sex;
          const group = get.character(name).group;
          if (player.sex !== sex) {
            game.broadcastAll(
              (player2, sex2) => {
                player2.sex = sex2;
              },
              player,
              sex
            );
            game.log(player, "\u5C06\u6027\u522B\u53D8\u4E3A\u4E86", "#y" + get.translation(sex) + "\u6027");
          }
          if (player.group !== group) {
            game.broadcastAll(
              (player2, group2) => {
                player2.group = group2;
                player2.node.name.dataset.nature = get.groupnature(group2);
              },
              player,
              group
            );
            game.log(player, "\u5C06\u52BF\u529B\u53D8\u4E3A\u4E86", "#y" + get.translation(group + 2));
          }
        }
      },
      mark(dialog, content, player) {
        const list = Object.keys(content.owned);
        if (list.length) {
          const skill = player.storage.huashen.current2;
          const character = player.storage.huashen.current;
          if (skill && character) {
            dialog.addSmall([[character], (item, type, position, noclick, node) => lib.skill.rehuashen.$createButton(item, type, position, noclick, node)]);
            dialog.add('<div><div class="skill">\u3010' + get.translation(lib.translate[skill + "_ab"] || get.translation(skill).slice(0, 2)) + "\u3011</div><div>" + get.skillInfoTranslation(skill, player, false) + "</div></div>");
          }
          if (player.isUnderControl(true)) {
            dialog.addSmall([list, (item, type, position, noclick, node) => lib.skill.rehuashen.$createButton(item, type, position, noclick, node)]);
          } else {
            dialog.addText("\u5171\u6709" + get.cnNumber(list.length) + "\u5F20\u201C\u5316\u8EAB\u201D");
          }
        } else {
          return "\u6CA1\u6709\u5316\u8EAB";
        }
      },
      markcount(storage = {}) {
        return Object.keys(storage.owned).length;
      }
    },
    addHuashen(player) {
      if (!player.storage.huashen) {
        return;
      }
      if (!_status.characterlist) {
        game.initCharacterList();
      }
      _status.characterlist.randomSort();
      for (let i2 = 0; i2 < _status.characterlist.length; i2++) {
        let name = _status.characterlist[i2];
        if (name.indexOf("zuoci") != -1 || name.indexOf("key_") == 0 || name.indexOf("sp_key_") == 0 || lib.skill.rehuashen.banned.includes(name) || player.storage.huashen.owned[name]) {
          continue;
        }
        let skills2 = lib.character[name][3].filter((skill) => {
          const categories = get.skillCategoriesOf(skill, player);
          return !categories.some((type) => lib.skill.rehuashen.bannedType.includes(type));
        });
        if (skills2.length) {
          player.storage.huashen.owned[name] = skills2;
          _status.characterlist.remove(name);
          return name;
        }
      }
    },
    addHuashens(player, num) {
      const list = [];
      for (let i2 = 0; i2 < num; i2++) {
        const name = lib.skill.huashen.addHuashen(player);
        if (name) {
          list.push(name);
        }
      }
      if (list.length) {
        player.syncStorage("huashen");
        player.markSkill("huashen");
        game.log(player, "\u83B7\u5F97\u4E86", get.cnNumber(list.length) + "\u5F20", "#g\u5316\u8EAB");
        lib.skill.rehuashen.drawCharacter(player, list);
      }
    },
    trigger: {
      global: "phaseBefore",
      player: ["enterGame", "phaseBegin", "phaseEnd"]
    },
    filter(event, player, name) {
      if (event.name != "phase") {
        return true;
      }
      if (name == "phaseBefore") {
        return game.phaseNumber == 0;
      }
      return !get.is.empty(player.storage.huashen.owned);
    },
    log: false,
    async cost(event, trigger, player) {
      const name = event.triggername;
      if (trigger.name != "phase" || name == "phaseBefore" && game.phaseNumber == 0) {
        player.logSkill("huashen");
        lib.skill.huashen.addHuashens(player, 2);
        event.logged = true;
      }
      await Promise.all(event.next);
      const cards2 = [];
      const skills2 = [];
      for (const i2 in player.storage.huashen.owned) {
        cards2.push(i2);
        skills2.addArray(player.storage.huashen.owned[i2]);
      }
      const cond = event.triggername == "phaseBegin" ? "in" : "out";
      skills2.randomSort();
      skills2.sort(function(a, b) {
        return get.skillRank(b, cond) - get.skillRank(a, cond);
      });
      if (player.isUnderControl()) {
        game.swapPlayerAuto(player);
      }
      const switchToAuto = function() {
        _status.imchoosing = false;
        let skill = skills2[0], character;
        for (const i2 in player.storage.huashen.owned) {
          if (player.storage.huashen.owned[i2].includes(skill)) {
            character = i2;
            break;
          }
        }
        if (event.dialog) {
          event.dialog.close();
        }
        if (event.control) {
          event.control.close();
        }
        return Promise.resolve({
          bool: true,
          skill,
          character
        });
      };
      const chooseButton = function(player2, list, forced) {
        const { promise, resolve } = Promise.withResolvers();
        const event2 = _status.event;
        player2 = player2 || event2.player;
        if (!event2._result) {
          event2._result = {};
        }
        const prompt = forced ? "\u5316\u8EAB\uFF1A\u9009\u62E9\u83B7\u5F97\u4E00\u9879\u6280\u80FD" : get.prompt("huashen");
        const dialog = ui.create.dialog(prompt, [list, (item, type, position, noclick, node) => lib.skill.rehuashen.$createButton(item, type, position, noclick, node)]);
        event2.dialog = dialog;
        event2.forceMine = true;
        event2.button = null;
        for (let i2 = 0; i2 < event2.dialog.buttons.length; i2++) {
          event2.dialog.buttons[i2].classList.add("pointerdiv");
          event2.dialog.buttons[i2].classList.add("selectable");
        }
        const buttons = dialog.content.querySelector(".buttons");
        const array = dialog.buttons.filter((item) => !item.classList.contains("nodisplay") && item.style.display !== "none");
        const choosed = player2.storage.huashen.choosed;
        const groups = array.map((i2) => get.character(i2.link).group).unique().sort((a, b) => {
          const getNum = (g) => lib.group.includes(g) ? lib.group.indexOf(g) : lib.group.length;
          return getNum(a) - getNum(b);
        });
        if (choosed.length > 0 || groups.length > 1) {
          event2.dialog.style.bottom = (parseInt(event2.dialog.style.top || "0", 10) + get.is.phoneLayout() ? 230 : 220) + "px";
          event2.dialog.addPagination({
            data: array,
            totalPageCount: groups.length + Math.sign(choosed.length),
            container: dialog.content,
            insertAfter: buttons,
            onPageChange(state) {
              const { pageNumber, data, pageElement } = state;
              const { groups: groups2, choosed: choosed2 } = pageElement;
              data.forEach((item) => {
                item.classList[(() => {
                  const name2 = item.link, goon = choosed2.length > 0;
                  if (goon && pageNumber === 1) {
                    return choosed2.includes(name2);
                  }
                  const group = get.character(name2).group;
                  return groups2.indexOf(group) + (1 + goon) === pageNumber;
                })() ? "remove" : "add"]("nodisplay");
              });
              ui.update();
            },
            pageLimitForCN: ["\u2190", "\u2192"],
            pageNumberForCN: (choosed.length > 0 ? ["\u5E38\u7528"] : []).concat(
              groups.map((i2) => {
                const isChineseChar = (char) => {
                  const regex = /[\u4e00-\u9fff\u3400-\u4dbf\ud840-\ud86f\udc00-\udfff\ud870-\ud87f\udc00-\udfff\ud880-\ud88f\udc00-\udfff\ud890-\ud8af\udc00-\udfff\ud8b0-\ud8bf\udc00-\udfff\ud8c0-\ud8df\udc00-\udfff\ud8e0-\ud8ff\udc00-\udfff\ud900-\ud91f\udc00-\udfff\ud920-\ud93f\udc00-\udfff\ud940-\ud97f\udc00-\udfff\ud980-\ud9bf\udc00-\udfff\ud9c0-\ud9ff\udc00-\udfff]/u;
                  return regex.test(char);
                };
                const str = get.plainText(lib.translate[i2 + "2"] || lib.translate[i2] || "\u65E0");
                return isChineseChar(str.slice(0, 1)) ? str.slice(0, 1) : str;
              })
            ),
            changePageEvent: "click",
            pageElement: {
              groups,
              choosed
            }
          });
        }
        event2.dialog.open();
        event2.custom.replace.button = function(button) {
          var _a;
          const paginationInstance = (_a = event2.dialog.paginationMap) == null ? void 0 : _a.get(event2.dialog.content.querySelector(".buttons"));
          if (!event2.dialog.contains(button.parentNode)) {
            return;
          }
          if (event2.control) {
            event2.control.style.opacity = 1;
          }
          if (button.classList.contains("selectedx")) {
            if (paginationInstance == null ? void 0 : paginationInstance.state) {
              paginationInstance.state.pageRefuseChanged = false;
            }
            event2.button = null;
            button.classList.remove("selectedx");
            if (event2.control) {
              event2.control.replacex(["cancel2"]);
            }
          } else {
            if (paginationInstance == null ? void 0 : paginationInstance.state) {
              paginationInstance.state.pageRefuseChanged = true;
            }
            if (event2.button) {
              event2.button.classList.remove("selectedx");
            }
            button.classList.add("selectedx");
            event2.button = button;
            if (event2.control && button.link) {
              event2.control.replacex(player2.storage.huashen.owned[button.link]);
            }
          }
          game.check();
        };
        event2.custom.replace.window = function() {
          var _a;
          const paginationInstance = (_a = event2.dialog.paginationMap) == null ? void 0 : _a.get(event2.dialog.content.querySelector(".buttons"));
          if (paginationInstance == null ? void 0 : paginationInstance.state) {
            paginationInstance.state.pageRefuseChanged = false;
          }
          if (event2.button) {
            event2.button.classList.remove("selectedx");
            event2.button = null;
          }
          if (event2.control) {
            event2.control.replacex(["cancel2"]);
          }
        };
        event2.switchToAuto = function() {
          const skills3 = [];
          for (const i2 in player2.storage.huashen.owned) {
            skills3.addArray(player2.storage.huashen.owned[i2]);
          }
          const cond2 = event2.triggername == "phaseBegin" ? "in" : "out";
          skills3.randomSort();
          skills3.sort(function(a, b) {
            return get.skillRank(b, cond2) - get.skillRank(a, cond2);
          });
          _status.imchoosing = false;
          let skill = skills3[0], character;
          for (const i2 in player2.storage.huashen.owned) {
            if (player2.storage.huashen.owned[i2].includes(skill)) {
              character = i2;
              break;
            }
          }
          resolve({
            bool: true,
            skill,
            character
          });
          if (event2.dialog) {
            event2.dialog.close();
          }
          if (event2.control) {
            event2.control.close();
          }
        };
        const controls = [];
        event2.control = ui.create.control();
        event2.control.replacex = function() {
          const args = Array.from(arguments)[0];
          if (args.includes("cancel2") && forced) {
            args.remove("cancel2");
            this.style.opacity = "";
          }
          args.push(function(link) {
            const result2 = event2._result;
            if (link == "cancel2") {
              result2.bool = false;
            } else {
              if (!event2.button) {
                return;
              }
              result2.bool = true;
              result2.skill = link;
              result2.character = event2.button.link;
            }
            event2.dialog.close();
            event2.control.close();
            game.resume();
            _status.imchoosing = false;
            resolve(result2);
          });
          return this.replace.apply(this, args);
        };
        if (!forced) {
          controls.push("cancel2");
          event2.control.style.opacity = 1;
        }
        event2.control.replacex(controls);
        game.pause();
        game.countChoose();
        return promise;
      };
      let next;
      if (event.isMine()) {
        next = chooseButton(player, cards2, event.logged);
      } else if (event.isOnline()) {
        const { promise, resolve } = Promise.withResolvers();
        event.player.send(chooseButton, event.player, cards2, event.logged);
        event.player.wait(async (result2) => {
          if (result2 == "ai") {
            result2 = await switchToAuto();
          }
          resolve(result2);
        });
        game.pause();
        next = promise;
      } else {
        next = switchToAuto();
      }
      const result = await next;
      game.resume();
      result.logged = event.logged;
      event.result = {
        bool: result.bool,
        cost_data: result
      };
    },
    async content(event, trigger, player) {
      const map = event.cost_data;
      if (!map.logged) {
        player.logSkill("huashen");
      }
      const skill = map.skill, character = map.character;
      player.storage.huashen.choosed.add(character);
      if (character != player.storage.huashen.current) {
        const old = player.storage.huashen.current;
        player.storage.huashen.current = character;
        player.markSkill("huashen");
        game.broadcastAll(
          function(player2, character2, old2) {
            player2.tempname.remove(old2);
            player2.tempname.add(character2);
            player2.sex = lib.character[character2].sex;
          },
          player,
          character,
          old
        );
        get.character().group;
        game.log(player, "\u5C06\u6027\u522B\u53D8\u4E3A\u4E86", "#y" + get.translation(get.character(character).sex) + "\u6027");
        await player.changeGroup(get.character(character).group);
      }
      player.storage.huashen.current2 = skill;
      if (!player.additionalSkills.huashen || !player.additionalSkills.huashen.includes(skill)) {
        player.flashAvatar("huashen", character);
        player.syncStorage("huashen");
        player.updateMarks("huashen");
        await player.addAdditionalSkills("huashen", skill);
      }
    }
  },
  huashen2: { audio: 2 },
  xinsheng: {
    audio: 2,
    unique: true,
    trigger: { player: "damageEnd" },
    frequent: true,
    getIndex: (event) => event.num,
    filter(event) {
      return event.num;
    },
    async content(event, trigger, player) {
      lib.skill.huashen.addHuashens(player, 1);
    },
    ai: { combo: "huashen" }
  },
  huoshou: {
    audio: "huoshou1",
    audioname: ["re_menghuo"],
    locked: true,
    group: ["huoshou1", "huoshou2"],
    preHidden: ["huoshou1", "huoshou2"],
    ai: {
      halfneg: true,
      effect: {
        target(card, player, target) {
          if (card.name == "nanman") {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  huoshou1: {
    audio: 2,
    audioname: ["re_menghuo"],
    trigger: { target: "useCardToBefore" },
    forced: true,
    priority: 15,
    sourceSkill: "huoshou",
    filter(event, player) {
      return event.card.name == "nanman";
    },
    async content(event, trigger, player) {
      trigger.cancel();
    }
  },
  huoshou2: {
    audio: "huoshou1",
    audioname: ["re_menghuo"],
    trigger: { global: "useCard" },
    forced: true,
    sourceSkill: "huoshou",
    filter(event, player) {
      return event.card && event.card.name == "nanman" && event.player != player;
    },
    async content(event, trigger, player) {
      trigger.customArgs.default.customSource = player;
    }
  },
  zaiqixx: {
    audio: "zaiqi",
    inherit: "zaiqi"
  },
  zaiqi: {
    audio: 2,
    trigger: { player: "phaseDrawBegin1" },
    filter(event, player) {
      return !event.numFixed && player.isDamaged();
    },
    check(event, player) {
      if (player.getDamagedHp() < 2) {
        return false;
      } else if (player.getDamagedHp() == 2) {
        return player.countCards("h") >= 2;
      }
      return true;
    },
    async content(event, trigger, player) {
      trigger.changeToZero();
      let cards2 = get.cards(player.getDamagedHp() + (event.name == "zaiqi" ? 0 : 1), true);
      cards2 = (await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3016${get.translation(event.name)}\u3017`, true).set("delay_time", Math.min(4, cards2.length)).forResult()).cards;
      let num = 0;
      for (let i2 = 0; i2 < cards2.length; i2++) {
        if (get.suit(cards2[i2]) == "heart") {
          num++;
          cards2.splice(i2--, 1);
        }
      }
      if (num) {
        await player.recover(num);
      }
      if (cards2.length) {
        await player.gain(cards2, "gain2");
      }
    },
    ai: {
      threaten(player, target) {
        if (target.hp == 1) {
          return 2;
        }
        if (target.hp == 2) {
          return 1.5;
        }
        return 1;
      }
    }
  },
  juxiang: {
    //unique:true,
    locked: true,
    audio: "juxiang1",
    audioname: ["re_zhurong", "ol_zhurong"],
    group: ["juxiang1", "juxiang2"],
    preHidden: ["juxiang1", "juxiang2"],
    ai: {
      effect: {
        target(card) {
          if (card.name == "nanman") {
            return [0, 1, 0, 0];
          }
        }
      }
    }
  },
  juxiang1: {
    audio: 2,
    audioname: ["re_zhurong", "ol_zhurong"],
    trigger: { target: "useCardToBefore" },
    forced: true,
    priority: 15,
    sourceSkill: "juxiang",
    filter(event, player) {
      return event.card.name == "nanman";
    },
    async content(event, trigger, player) {
      trigger.cancel();
    }
  },
  juxiang2: {
    audio: "juxiang1",
    audioname: ["re_zhurong", "ol_zhurong"],
    trigger: { global: "useCardAfter" },
    forced: true,
    sourceSkill: "juxiang",
    filter(event, player) {
      return event.card.name == "nanman" && event.player != player && event.cards.someInD();
    },
    async content(event, trigger, player) {
      await player.gain(trigger.cards.filterInD(), "gain2");
    }
  },
  lieren: {
    audio: 2,
    audioname: ["boss_lvbu3", "ol_zhurong"],
    trigger: { source: "damageSource" },
    filter(event, player) {
      if (event._notrigger.includes(event.player)) {
        return false;
      }
      return event.card && event.card.name == "sha" && event.getParent().name == "sha" && event.player.isIn() && player.canCompare(event.player);
    },
    check(event, player) {
      return get.attitude(player, event.player) < 0 && player.countCards("h") > 1;
    },
    //priority:5,
    async content(event, trigger, player) {
      const result = await player.chooseToCompare(trigger.player).forResult();
      if (result.bool && trigger.player.countGainableCards(player, "he")) {
        await player.gainPlayerCard(trigger.player, true, "he");
      }
    }
  },
  xingshang: {
    audio: 2,
    audioname2: { caoying: "lingren_xingshang" },
    trigger: { global: "die" },
    frequent: true,
    preHidden: true,
    filter(event) {
      return event.player.countCards("he") > 0;
    },
    async content(event, trigger, player) {
      event.togain = trigger.player.getCards("he");
      await player.gain(event.togain, trigger.player, "giveAuto", "bySelf");
    }
  },
  fangzhu: {
    audio: 2,
    audioname2: { new_simayi: "fangzhu_new_simayi", sxrm_caocao: "fangzhu_sxrm_caocao", tw_sxrm_caocao: "fangzhu_sxrm_caocao" },
    trigger: { player: "damageEnd" },
    preHidden: true,
    async cost(event, trigger, player) {
      const draw = player.getDamagedHp();
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7FFB\u9762" + (draw > 0 ? "\u5E76\u6478" + get.cnNumber(draw) + "\u5F20\u724C" : ""), function(card, player2, target) {
        return player2 != target;
      }).setHiddenSkill(event.skill).set("ai", (target) => {
        if (target.hasSkillTag("noturn")) {
          return 0;
        }
        const player2 = _status.event.player;
        const current = _status.currentPhase;
        const dis = current ? get.distance(current, target, "absolute") : 1;
        const draw2 = player2.getDamagedHp();
        const att = get.attitude(player2, target);
        if (att == 0) {
          return target.hasJudge("lebu") ? Math.random() / 3 : Math.sqrt(get.threaten(target)) / 5 + Math.random() / 2;
        }
        if (att > 0) {
          if (target.isTurnedOver()) {
            return att + draw2;
          }
          if (draw2 < 4) {
            return -1;
          }
          if (current && target.getSeatNum() > current.getSeatNum()) {
            return att + draw2 / 3;
          }
          return 10 * Math.sqrt(Math.max(0.01, get.threaten(target))) / (3.5 - draw2) + dis / (2 * game.countPlayer());
        } else {
          if (target.isTurnedOver()) {
            return att - draw2;
          }
          if (draw2 >= 5) {
            return -1;
          }
          if (current && target.getSeatNum() <= current.getSeatNum()) {
            return -att + draw2 / 3;
          }
          return (4.25 - draw2) * 10 * Math.sqrt(Math.max(0.01, get.threaten(target))) + 2 * game.countPlayer() / dis;
        }
      }).forResult();
    },
    async content(event, trigger, player) {
      const draw = player.getDamagedHp();
      if (draw > 0) {
        await event.targets[0].draw(draw);
      }
      await event.targets[0].turnOver();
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
            if (target.hp <= 1) {
              return;
            }
            if (!target.hasFriend()) {
              return;
            }
            let hastarget = false;
            let turnfriend = false;
            const players = game.filterPlayer();
            for (let i2 = 0; i2 < players.length; i2++) {
              if (get.attitude(target, players[i2]) < 0 && !players[i2].isTurnedOver()) {
                hastarget = true;
              }
              if (get.attitude(target, players[i2]) > 0 && players[i2].isTurnedOver()) {
                hastarget = true;
                turnfriend = true;
              }
            }
            if (get.attitude(player, target) > 0 && !hastarget) {
              return;
            }
            if (turnfriend || target.hp == target.maxHp) {
              return [0.5, 1];
            }
            if (target.hp > 1) {
              return [1, 0.5];
            }
          }
        }
      }
    }
  },
  fangzhu_new_simayi: { audio: 1 },
  songwei: {
    group: "songwei2",
    audioname: ["re_caopi"],
    audio: "songwei2",
    zhuSkill: true
  },
  songwei2: {
    audio: 2,
    audioname: ["re_caopi"],
    audioname2: {
      pe_jun_caopi: "sbsongwei"
    },
    forceaudio: true,
    trigger: { global: "judgeEnd" },
    sourceSkill: "songwei",
    filter(event, player) {
      if (event.player == player || event.player.group != "wei") {
        return false;
      }
      if (event.result.color != "black") {
        return false;
      }
      return player.hasZhuSkill("songwei", event.player);
    },
    async cost(event, trigger, player) {
      event.result = await trigger.player.chooseBool("\u662F\u5426\u53D1\u52A8\u3010\u9882\u5A01\u3011\uFF0C\u4EE4" + get.translation(player) + "\u6478\u4E00\u5F20\u724C\uFF1F").set("choice", get.attitude(trigger.player, player) > 0).forResult();
    },
    async content(event, trigger, player) {
      trigger.player.line(player, "green");
      player.draw();
    }
  },
  jiezi: {
    trigger: { global: ["phaseDrawSkipped", "phaseDrawCancelled"] },
    audio: 2,
    forced: true,
    filter(event, player) {
      return event.player != player;
    },
    async content(event, trigger, player) {
      await player.draw();
    }
  },
  gzduanliang: {
    audio: "duanliang1",
    audioname: ["re_xuhuang"],
    group: ["duanliang1", "duanliang2"],
    ai: {
      threaten: 1.2
    }
  },
  duanliang: {
    audio: "duanliang1",
    audioname: ["re_xuhuang"],
    group: ["duanliang1", "duanliang3"],
    ai: {
      threaten: 1.2
    }
  },
  duanliang1: {
    audio: 2,
    audioname: ["re_xuhuang"],
    enable: "chooseToUse",
    sourceSkill: "duanliang",
    filterCard(card) {
      if (get.type(card) != "basic" && get.type(card) != "equip") {
        return false;
      }
      return get.color(card) == "black";
    },
    filter(event, player) {
      return player.countCards("hes", { type: ["basic", "equip"], color: "black" });
    },
    position: "hes",
    viewAs: { name: "bingliang" },
    prompt: "\u5C06\u4E00\u9ED1\u8272\u7684\u57FA\u672C\u724C\u6216\u88C5\u5907\u724C\u5F53\u5175\u7CAE\u5BF8\u65AD\u4F7F\u7528",
    check(card) {
      return 6 - get.value(card);
    },
    ai: {
      order: 9
    }
  },
  duanliang2: {
    mod: {
      targetInRange(card, player, target) {
        if (card.name == "bingliang") {
          if (get.distance(player, target) <= 2) {
            return true;
          }
        }
      }
    }
  },
  duanliang3: {
    mod: {
      targetInRange(card, player, target) {
        if (card.name == "bingliang") {
          if (target.countCards("h") >= player.countCards("h")) {
            return true;
          }
        }
      }
    }
  },
  haoshi: {
    audio: 2,
    trigger: { player: "phaseDrawBegin2" },
    filter(event, player) {
      return !event.numFixed;
    },
    preHidden: true,
    check(event, player) {
      return player.countCards("h") + 2 + event.num <= 5 || game.hasPlayer(function(target) {
        return player !== target && !game.hasPlayer(function(current) {
          return current !== player && current !== target && current.countCards("h") < target.countCards("h");
        }) && get.attitude(player, target) > 0;
      });
    },
    async content(event, trigger, player) {
      trigger.num += 2;
      player.addSkill("haoshi2");
    },
    ai: {
      threaten: 2,
      noh: true,
      skillTagFilter(player, tag) {
        if (tag == "noh") {
          if (player.countCards("h") != 2) {
            return false;
          }
        }
      }
    }
  },
  haoshi2: {
    trigger: { player: "phaseDrawEnd" },
    forced: true,
    popup: false,
    audio: false,
    sourceSkill: "haoshi",
    async content(event, trigger, player) {
      player.removeSkill("haoshi2");
      if (player.countCards("h") <= 5) {
        return;
      }
      const result = await player.chooseCardTarget({
        selectCard: Math.floor(player.countCards("h") / 2),
        filterTarget(card, player2, target) {
          return target.isMinHandcard();
        },
        prompt: "\u5C06\u4E00\u534A\u7684\u624B\u724C\u4EA4\u7ED9\u573A\u4E0A\u624B\u724C\u6570\u6700\u5C11\u7684\u4E00\u540D\u89D2\u8272",
        forced: true,
        ai2(target) {
          return get.attitude(_status.event.player, target);
        }
      }).forResult();
      if (result.targets && result.targets[0]) {
        await player.give(result.cards, result.targets[0]);
      }
    }
  },
  dimeng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    position: "he",
    filterCard() {
      const targets = ui.selected.targets;
      if (targets.length == 2) {
        if (Math.abs(targets[0].countCards("h") - targets[1].countCards("h")) <= ui.selected.cards.length) {
          return false;
        }
      }
      return true;
    },
    selectCard: [0, Infinity],
    selectTarget: 2,
    complexCard: true,
    complexTarget: true,
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      const targets = ui.selected.targets;
      if (!(targets == null ? void 0 : targets.length)) {
        return true;
      } else if (targets.concat([target]).every((target2) => !target2.countCards("h"))) {
        return false;
      }
      return Math.abs(targets[0].countCards("h") - target.countCards("h")) == ui.selected.cards.length;
    },
    /*filterOk() {
    	if (targets.length != 2) {
    		return false;
    	}
    	return Math.abs(targets[0].countCards("h") - targets[1].countCards("h")) == ui.selected.cards.length;
    },*/
    multitarget: true,
    multiline: true,
    async content(event, trigger, player) {
      event.targets[0].swapHandcards(event.targets[1]);
    },
    check(card) {
      const list = [], player = _status.event.player;
      const num = player.countCards("he");
      const players = game.filterPlayer();
      let count;
      for (let i2 = 0; i2 < players.length; i2++) {
        if (players[i2] != player && get.attitude(player, players[i2]) > 3) {
          list.push(players[i2]);
        }
      }
      list.sort(function(a, b) {
        return a.countCards("h") - b.countCards("h");
      });
      if (list.length == 0) {
        return -1;
      }
      const from = list[0];
      list.length = 0;
      for (let i2 = 0; i2 < players.length; i2++) {
        if (players[i2] != player && get.attitude(player, players[i2]) < 1) {
          list.push(players[i2]);
        }
      }
      if (list.length == 0) {
        return -1;
      }
      list.sort(function(a, b) {
        return b.countCards("h") - a.countCards("h");
      });
      if (from.countCards("h") >= list[0].countCards("h")) {
        return -1;
      }
      for (let i2 = 0; i2 < list.length && from.countCards("h") < list[i2].countCards("h"); i2++) {
        if (list[i2].countCards("h") - from.countCards("h") <= num) {
          count = list[i2].countCards("h") - from.countCards("h");
          break;
        }
      }
      if (count < 2 && from.countCards("h") >= 2) {
        return -1;
      }
      if (ui.selected.cards.length < count) {
        return 11 - get.value(card);
      }
      return -1;
    },
    ai: {
      order: 6,
      threaten: 3,
      expose: 0.9,
      result: {
        target(player, target) {
          const list = [];
          const num = player.countCards("he");
          const players = game.filterPlayer();
          if (ui.selected.targets.length == 0) {
            for (let i2 = 0; i2 < players.length; i2++) {
              if (players[i2] != player && get.attitude(player, players[i2]) > 3) {
                list.push(players[i2]);
              }
            }
            list.sort(function(a, b) {
              return a.countCards("h") - b.countCards("h");
            });
            if (target == list[0]) {
              return get.attitude(player, target);
            }
            return -get.attitude(player, target);
          } else {
            const from = ui.selected.targets[0];
            for (let i2 = 0; i2 < players.length; i2++) {
              if (players[i2] != player && get.attitude(player, players[i2]) < 1) {
                list.push(players[i2]);
              }
            }
            list.sort(function(a, b) {
              return b.countCards("h") - a.countCards("h");
            });
            if (from.countCards("h") >= list[0].countCards("h")) {
              return -get.attitude(player, target);
            }
            for (let i2 = 0; i2 < list.length && from.countCards("h") < list[i2].countCards("h"); i2++) {
              if (list[i2].countCards("h") - from.countCards("h") <= num) {
                const count = list[i2].countCards("h") - from.countCards("h");
                if (count < 2 && from.countCards("h") >= 2) {
                  return -get.attitude(player, target);
                }
                if (target == list[i2]) {
                  return get.attitude(player, target);
                }
                return -get.attitude(player, target);
              }
            }
          }
        }
      }
    }
  },
  yinghun: {
    audio: 2,
    audioname: ["re_sunjian", "sunce", "re_sunben", "re_sunce", "ol_sunjian"],
    audioname2: {
      re_sunyi: "gzyinghun_re_sunyi",
      boss_sunce: "yinghun_sunce"
    },
    mod: {
      aiOrder(player, card, num) {
        if (num > 0 && _status.event && _status.event.type == "phase" && get.tag(card, "recover")) {
          if (player.needsToDiscard()) {
            return num / 3;
          }
          return 0;
        }
      }
    },
    locked: false,
    trigger: { player: "phaseZhunbeiBegin" },
    preHidden: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return player2 != target;
      }).set("ai", function(target) {
        const player2 = _status.event.player;
        if (player2.getDamagedHp() == 1 && target.countCards("he") == 0) {
          return 0;
        }
        if (get.attitude(_status.event.player, target) > 0) {
          return 10 + get.attitude(_status.event.player, target);
        }
        if (player2.getDamagedHp() == 1) {
          return -1;
        }
        return 1;
      }).setHiddenSkill(event.name.slice(0, -5)).forResult();
    },
    async content(event, trigger, player) {
      const num = player.getDamagedHp();
      const [target] = event.targets;
      let directcontrol = num == 1;
      if (!directcontrol) {
        const str1 = "\u6478" + get.cnNumber(num, true) + "\u5F03\u4E00";
        const str2 = "\u6478\u4E00\u5F03" + get.cnNumber(num, true);
        directcontrol = str1 == (await player.chooseControl(str1, str2, function(event2, player2) {
          if (player2.isHealthy()) {
            return 1 - _status.event.choice;
          }
          return _status.event.choice;
        }).set("choice", get.attitude(player, target) > 0 ? 0 : 1).forResult()).control;
      }
      if (directcontrol) {
        if (num > 0) {
          await target.draw(num);
        }
        await target.chooseToDiscard(true, "he");
      } else {
        await target.draw();
        if (num > 0) {
          await target.chooseToDiscard(num, true, "he", "allowChooseAll");
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage") && get.itemtype(player) === "player" && target.hp > (player.hasSkillTag("damageBonus", true, {
            target,
            card
          }) ? 2 : 1)) {
            return [1, 0.5];
          }
        }
      },
      threaten(player, target) {
        return Math.max(0.5, target.getDamagedHp() / 2);
      },
      maixie: true
    }
  },
  gzyinghun: {
    audio: "yinghun",
    audioname: ["re_sunjian", "sunce", "re_sunben", "re_sunce", "ol_sunjian", "sb_sunce"],
    audioname2: {
      re_sunyi: "gzyinghun_re_sunyi"
    },
    mod: {
      aiOrder(player, card, num) {
        if (num > 0 && _status.event && _status.event.type == "phase" && get.tag(card, "recover")) {
          if (player.needsToDiscard()) {
            return num / 3;
          }
          return 0;
        }
      }
    },
    locked: false,
    trigger: { player: "phaseZhunbeiBegin" },
    filter(event, player) {
      return player.getDamagedHp() > 0;
    },
    preHidden: true,
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return player2 != target;
      }).set("ai", function(target) {
        const player2 = _status.event.player;
        if (player2.getDamagedHp() == 1 && target.countCards("he") == 0) {
          return 0;
        }
        if (get.attitude(_status.event.player, target) > 0) {
          return 10 + get.attitude(_status.event.player, target);
        }
        if (player2.getDamagedHp() == 1) {
          return -1;
        }
        return 1;
      }).setHiddenSkill(event.name.slice(0, -5)).forResult();
    },
    async content(event, trigger, player) {
      const num = player.getDamagedHp();
      const [target] = event.targets;
      let directcontrol = num == 1;
      if (!directcontrol) {
        const str1 = "\u6478" + get.cnNumber(num, true) + "\u5F03\u4E00";
        const str2 = "\u6478\u4E00\u5F03" + get.cnNumber(num, true);
        directcontrol = str1 == (await player.chooseControl(str1, str2, function(event2, player2) {
          return _status.event.choice;
        }).set("choice", get.attitude(player, target) > 0 ? str1 : str2).forResult()).control;
      }
      if (directcontrol) {
        await target.draw(num);
        await target.chooseToDiscard(true, "he");
      } else {
        await target.draw();
        await target.chooseToDiscard(num, true, "he");
      }
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage") && get.itemtype(player) === "player" && target.hp > (player.hasSkillTag("damageBonus", true, {
            target,
            card
          }) ? 2 : 1)) {
            return [1, 0.5];
          }
        }
      },
      threaten(player, target) {
        return Math.max(0.5, target.getDamagedHp() / 2);
      },
      maixie: true
    }
  },
  yinghun_ol_sunjian: { audio: 2 },
  jiuchi: {
    audio: 2,
    audioname: ["re_dongzhuo"],
    enable: "chooseToUse",
    filterCard(card) {
      return get.suit(card) == "spade";
    },
    viewAs: { name: "jiu" },
    viewAsFilter(player) {
      if (!player.countCards("hs", { suit: "spade" })) {
        return false;
      }
      return true;
    },
    prompt: "\u5C06\u4E00\u5F20\u9ED1\u6843\u624B\u724C\u5F53\u9152\u4F7F\u7528",
    check(card) {
      if (_status.event.type == "dying") {
        return 1 / Math.max(0.1, get.value(card));
      }
      return 4 - get.value(card);
    },
    ai: {
      threaten: 1.5
    }
  },
  roulin: {
    audio: 2,
    audioname: ["re_dongzhuo", "ol_dongzhuo"],
    trigger: { player: "useCardToPlayered", target: "useCardToTargeted" },
    forced: true,
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      if (player == event.player) {
        return event.target.hasSex("female");
      }
      return event.player.hasSex("female");
    },
    check(event, player) {
      return player == event.player;
    },
    async content(event, trigger, player) {
      const id = (player == trigger.player ? trigger.target : player).playerid;
      const map = trigger.getParent().customArgs;
      if (!map[id]) {
        map[id] = {};
      }
      if (typeof map[id].shanRequired == "number") {
        map[id].shanRequired++;
      } else {
        map[id].shanRequired = 2;
      }
    },
    ai: {
      halfneg: true,
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (tag === "directHit_ai") {
          return;
        }
        if (arg.card.name != "sha" || !arg.target.hasSex("female") || arg.target.countCards("h", "shan") > 1) {
          return false;
        }
      }
    }
  },
  benghuai: {
    audio: 2,
    audioname: ["re_dongzhuo", "ol_dongzhuo"],
    audioname2: {
      zhugedan: "benghuai_zhugedan",
      re_zhugedan: "benghuai_re_zhugedan"
    },
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    check() {
      return false;
    },
    filter(event, player) {
      return !player.isMinHp();
    },
    async content(event, trigger, player) {
      const { control } = await player.chooseControl("baonue_hp", "baonue_maxHp", function(event2, player2) {
        if (player2.hp == player2.maxHp) {
          return "baonue_hp";
        }
        if (player2.hp < player2.maxHp - 1 || player2.hp <= 2) {
          return "baonue_maxHp";
        }
        return "baonue_hp";
      }).set("prompt", "\u5D29\u574F\uFF1A\u5931\u53BB1\u70B9\u4F53\u529B\u6216\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650").forResult();
      if (control == "baonue_hp") {
        await player.loseHp();
      } else {
        await player.loseMaxHp(true);
      }
    },
    ai: {
      threaten: 0.5,
      neg: true
    }
  },
  baonue: {
    group: "baonue2",
    audioname: ["re_dongzhuo"],
    audio: "baonue2",
    zhuSkill: true
  },
  baonue2: {
    audio: 2,
    audioname: ["re_dongzhuo"],
    //forceaudio:true,
    trigger: { global: "damageSource" },
    sourceSkill: "baonue",
    filter(event, player) {
      if (player == event.source || !event.source || event.source.group != "qun") {
        return false;
      }
      return player.hasZhuSkill("baonue", event.source);
    },
    async cost(event, trigger, player) {
      event.result = await trigger.source.chooseBool("\u662F\u5426\u5BF9" + get.translation(player) + "\u53D1\u52A8\u3010\u66B4\u8650\u3011\uFF1F").set("choice", get.attitude(trigger.source, player) > 0).forResult();
    },
    async content(event, trigger, player) {
      trigger.source.line(player, "green");
      const next = trigger.source.judge(function(card) {
        if (get.suit(card) == "spade") {
          return 4;
        }
        return 0;
      });
      next.judge2 = function(result2) {
        return result2.bool ? true : false;
      };
      const result = await next.forResult();
      if (result.suit == "spade") {
        await player.recover();
      }
    }
  },
  luanwu: {
    audio: 2,
    audioname: ["re_jiaxu"],
    enable: "phaseUse",
    filter(event, player) {
      return game.hasPlayer((current) => player != current);
    },
    limited: true,
    skillAnimation: "epic",
    animationColor: "thunder",
    filterTarget: lib.filter.notMe,
    selectTarget: -1,
    multiline: true,
    async contentBefore(event, trigger, player) {
      player.awakenSkill(event.skill);
    },
    async content(event, trigger, player) {
      const { target } = event;
      const result = await target.chooseToUse(
        "\u4E71\u6B66\uFF1A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\u6216\u5931\u53BB1\u70B9\u4F53\u529B",
        function(card) {
          if (get.name(card) != "sha") {
            return false;
          }
          return lib.filter.filterCard.apply(this, arguments);
        },
        function(card, player2, target2) {
          if (player2 == target2) {
            return false;
          }
          var dist = get.distance(player2, target2);
          if (dist > 1) {
            if (game.hasPlayer(function(current) {
              return current != player2 && get.distance(player2, current) < dist;
            })) {
              return false;
            }
          }
          return lib.filter.filterTarget.apply(this, arguments);
        }
      ).set("ai2", function() {
        return get.effect_use.apply(this, arguments) - get.event().effect;
      }).set("effect", get.effect(target, { name: "losehp" }, target, target)).set("addCount", false).forResult();
      if (!(result == null ? void 0 : result.bool)) {
        await target.loseHp();
      }
    },
    ai: {
      order: 1,
      result: {
        player(player) {
          if (lib.config.mode == "identity" && game.zhu.isZhu && player.identity == "fan") {
            if (game.zhu.hp == 1 && game.zhu.countCards("h") <= 2) {
              return 1;
            }
          }
          const players = game.filterPlayer();
          let num = 0;
          for (let i2 = 0; i2 < players.length; i2++) {
            let att = get.attitude(player, players[i2]);
            if (att > 0) {
              att = 1;
            }
            if (att < 0) {
              att = -1;
            }
            if (players[i2] != player && players[i2].hp <= 3) {
              const hs = players[i2].countCards("hs");
              if (hs === 0) {
                num += att / players[i2].hp;
              } else if (hs === 1) {
                num += att / 2 / players[i2].hp;
              } else if (hs === 2) {
                num += att / 4 / players[i2].hp;
              }
            }
            if (players[i2].hp == 1) {
              num += att * 1.5;
            }
          }
          if (player.hp == 1) {
            return -num;
          }
          if (player.hp == 2) {
            return -game.players.length / 4 - num;
          }
          return -game.players.length / 3 - num;
        }
      }
    }
  },
  wansha: {
    locked: true,
    audio: 2,
    audioname: ["re_jiaxu", "boss_lvbu3", "new_simayi"],
    audioname2: { shen_simayi: "jilue_wansha" },
    global: "wansha2",
    trigger: { global: "dying" },
    priority: 15,
    forced: true,
    preHidden: true,
    filter(event, player, name) {
      return _status.currentPhase == player && event.player != player;
    },
    async content() {
    }
  },
  wansha2: {
    mod: {
      cardSavable(card, player) {
        var _a;
        if (card.name == "tao" && ((_a = _status.currentPhase) == null ? void 0 : _a.isIn()) && _status.currentPhase.hasSkill("wansha") && _status.currentPhase != player) {
          if (!player.isDying()) {
            return false;
          }
        }
      },
      cardEnabled(card, player) {
        var _a;
        if (card.name == "tao" && ((_a = _status.currentPhase) == null ? void 0 : _a.isIn()) && _status.currentPhase.hasSkill("wansha") && _status.currentPhase != player) {
          if (!player.isDying()) {
            return false;
          }
        }
      }
    }
  },
  weimu: {
    trigger: { global: "useCard1" },
    audio: 2,
    audioname2: {
      wangyuanji: "qc_weimu",
      boss_chujiangwang: "boss_chujiangwang_weimu"
    },
    forced: true,
    firstDo: true,
    filter(event, player) {
      if (event.player == player) {
        return false;
      }
      if (get.color(event.card) != "black" || get.type(event.card) != "trick") {
        return false;
      }
      var info = lib.card[event.card.name];
      return info && info.selectTarget && info.selectTarget == -1 && !info.toself;
    },
    async content(event, trigger, player) {
    },
    mod: {
      targetEnabled(card) {
        if ((get.type(card) == "trick" || get.type(card) == "delay") && get.color(card) == "black") {
          return false;
        }
      }
    }
  },
  huoji: {
    audio: 2,
    enable: "chooseToUse",
    filterCard(card) {
      return get.color(card) == "red";
    },
    viewAs: { name: "huogong" },
    viewAsFilter(player) {
      if (!player.countCards("hs", { color: "red" })) {
        return false;
      }
    },
    position: "hs",
    prompt: "\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u706B\u653B\u4F7F\u7528",
    check(card) {
      const player = get.player();
      if (player.countCards("h") > player.hp) {
        return 6 - get.value(card);
      }
      return 3 - get.value(card);
    },
    ai: {
      fireAttack: true
    }
  },
  bazhen: {
    audio: 2,
    audioname: ["re_sp_zhugeliang", "ol_sp_zhugeliang", "ol_pangtong"],
    group: "bazhen_bagua",
    locked: true,
    init(player, skill) {
      player.addExtraEquip(skill, "bagua", true, (player2) => player2.hasEmptySlot(2) && lib.card.bagua);
    },
    onremove(player, skill) {
      player.removeExtraEquip(skill);
    }
  },
  bazhen_bagua: {
    audio: "bazhen",
    audioname: ["re_sp_zhugeliang", "ol_sp_zhugeliang", "ol_pangtong"],
    equipSkill: true,
    noHidden: true,
    inherit: "bagua_skill",
    sourceSkill: "bazhen",
    filter(event, player) {
      if (!lib.skill.bagua_skill.filter(event, player)) {
        return false;
      }
      if (!player.hasEmptySlot(2)) {
        return false;
      }
      return true;
    },
    ai: {
      respondShan: true,
      freeShan: true,
      skillTagFilter(player, tag, arg) {
        if (tag !== "respondShan" && tag !== "freeShan") {
          return;
        }
        if (!player.hasEmptySlot(2) || player.hasSkillTag("unequip2")) {
          return false;
        }
        if (!arg || !arg.player) {
          return true;
        }
        if (arg.player.hasSkillTag("unequip", false, {
          target: player
        })) {
          return false;
        }
        return true;
      },
      effect: {
        target(card, player, target) {
          if (player == target && get.subtype(card) == "equip2") {
            if (get.equipValue(card) <= 7.5) {
              return 0;
            }
          }
          if (!target.hasEmptySlot(2)) {
            return;
          }
          return lib.skill.bagua_skill.ai.effect.target.apply(this, arguments);
        }
      }
    }
  },
  kanpo: {
    mod: {
      aiValue(player, card, num) {
        if (get.name(card) != "wuxie" && get.color(card) != "black") {
          return;
        }
        const cards2 = player.getCards("hs", function(card2) {
          return get.name(card2) == "wuxie" || get.color(card2) == "black";
        });
        cards2.sort(function(a, b) {
          return (get.name(b) == "wuxie" ? 1 : 2) - (get.name(a) == "wuxie" ? 1 : 2);
        });
        const geti = function() {
          if (cards2.includes(card)) {
            return cards2.indexOf(card);
          }
          return cards2.length;
        };
        if (get.name(card) == "wuxie") {
          return Math.min(num, [6, 4, 3][Math.min(geti(), 2)]) * 0.6;
        }
        return Math.max(num, [6, 4, 3][Math.min(geti(), 2)]);
      },
      aiUseful() {
        return lib.skill.kanpo.mod.aiValue.apply(this, arguments);
      }
    },
    locked: false,
    audio: 2,
    enable: "chooseToUse",
    filterCard(card) {
      return get.color(card) == "black";
    },
    viewAsFilter(player) {
      return player.countCards("hs", { color: "black" }) > 0;
    },
    viewAs: { name: "wuxie" },
    position: "hs",
    prompt: "\u5C06\u4E00\u5F20\u9ED1\u8272\u624B\u724C\u5F53\u65E0\u61C8\u53EF\u51FB\u4F7F\u7528",
    check(card) {
      const tri = _status.event.getTrigger();
      if (tri && tri.card && tri.card.name == "chiling") {
        return -1;
      }
      return 8 - get.value(card);
    },
    threaten: 1.2
  },
  niepan: {
    audio: 2,
    audioname: ["re_pangtong"],
    audioname2: { sb_pangtong: "sbniepan" },
    enable: "chooseToUse",
    limited: true,
    skillAnimation: true,
    animationColor: "fire",
    filter(event, player) {
      if (event.type == "dying") {
        if (player != event.dying) {
          return false;
        }
        return true;
      } else if (event.getParent().name == "phaseUse") {
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.storage.niepan = true;
      await player.discard(player.getCards("hej"));
      await player.link(false);
      await player.turnOver(false);
      await player.draw(3);
      if (player.hp < 3) {
        await player.recover(3 - player.hp);
      }
    },
    ai: {
      order: 0.5,
      skillTagFilter(player, tag, target) {
        if (player != target || player.storage.niepan) {
          return false;
        }
      },
      save: true,
      result: {
        player(player) {
          if (player.hp <= 0) {
            return 10;
          }
          if (player.hp <= 1 && player.countCards("he") <= 1) {
            return 10;
          }
          return 0;
        }
      },
      threaten(player, target) {
        if (!target.storage.niepan) {
          return 0.6;
        }
      }
    }
  },
  oldniepan: {
    audio: "niepan",
    audioname2: { sb_pangtong: "sbniepan" },
    enable: "chooseToUse",
    skillAnimation: true,
    limited: true,
    animationColor: "orange",
    filter(event, player) {
      if (event.type == "dying") {
        if (player != event.dying) {
          return false;
        }
        return true;
      }
      return false;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.storage.oldniepan = true;
      await player.discard(player.getCards("hej"));
      await player.link(false);
      await player.turnOver(false);
      await player.draw(3);
      if (player.hp < 3) {
        await player.recover(3 - player.hp);
      }
    },
    ai: {
      order: 1,
      skillTagFilter(player, arg, target) {
        if (player != target || player.storage.oldniepan) {
          return false;
        }
      },
      save: true,
      result: {
        player(player) {
          if (player.hp <= 0) {
            return 10;
          }
          if (player.hp <= 2 && player.countCards("he") <= 1) {
            return 10;
          }
          return 0;
        }
      },
      threaten(player, target) {
        if (!target.storage.oldniepan) {
          return 0.6;
        }
      }
    }
  },
  quhu: {
    audio: 2,
    audioname: ["re_xunyu", "ol_xunyu"],
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      if (player.countCards("h") == 0) {
        return false;
      }
      return game.hasPlayer(function(current) {
        return current.hp > player.hp && player.canCompare(current);
      });
    },
    filterTarget(card, player, target) {
      return target.hp > player.hp && player.canCompare(target);
    },
    async content(event, trigger, player) {
      const target = event.target;
      const { bool } = await player.chooseToCompare(target).forResult();
      if (!bool) {
        return void await player.damage(target);
      }
      if (!game.hasPlayer(function(player2) {
        return player2 != target && target.inRange(player2);
      })) {
        return;
      }
      const result = await player.chooseTarget(function(card, player2, target2) {
        const source = _status.event.source;
        return target2 != source && source.inRange(target2);
      }, true).set("ai", function(target2) {
        return get.damageEffect(target2, _status.event.source, player);
      }).set("source", target).forResult();
      if (!result.bool || !result.targets || !result.targets.length) {
        return;
      }
      target.line(result.targets[0], "green");
      await result.targets[0].damage(target);
    },
    ai: {
      order: 0.5,
      result: {
        target(player, target) {
          const att = get.attitude(player, target);
          const oc = target.countCards("h") == 1;
          if (att > 0 && oc) {
            return 0;
          }
          const players = game.filterPlayer();
          for (let i2 = 0; i2 < players.length; i2++) {
            if (players[i2] != target && players[i2] != player && target.inRange(players[i2])) {
              if (get.damageEffect(players[i2], target, player) > 0) {
                return att > 0 ? att / 2 : att - (oc ? 5 : 0);
              }
            }
          }
          return 0;
        },
        player(player, target) {
          if (target.hasSkillTag("jueqing", false, target)) {
            return -10;
          }
          const hs = player.getCards("h");
          let mn = 1;
          for (let i2 = 0; i2 < hs.length; i2++) {
            mn = Math.max(mn, get.number(hs[i2]));
          }
          if (mn <= 11 && player.hp < 2) {
            return -20;
          }
          let max = player.maxHp - hs.length;
          const players = game.filterPlayer();
          for (let i2 = 0; i2 < players.length; i2++) {
            if (get.attitude(player, players[i2]) > 2) {
              max = Math.max(Math.min(5, players[i2].hp) - players[i2].countCards("h"), max);
            }
          }
          switch (max) {
            case 0:
              return mn == 13 ? 0 : -20;
            case 1:
              return mn >= 12 ? 0 : -15;
            case 2:
              return 0;
            case 3:
              return 1;
            default:
              return max;
          }
        }
      },
      expose: 0.2
    }
  },
  jieming: {
    audio: 2,
    trigger: { player: "damageEnd" },
    getIndex(event) {
      return event.num;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return true;
      }).set("ai", function(target) {
        let att = get.attitude(_status.event.player, target);
        if (target.hasSkillTag("nogain")) {
          att /= 6;
        }
        if (att > 2) {
          return Math.max(0, Math.min(5, target.maxHp) - target.countCards("h"));
        }
        return att / 3;
      }).forResult();
    },
    async content(event, trigger, player) {
      for (const target of event.targets) {
        await target.drawTo(Math.min(5, target.maxHp));
      }
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "damage") && target.hp > 1) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            const players = game.filterPlayer();
            let max = 0;
            for (let i2 = 0; i2 < players.length; i2++) {
              if (get.attitude(target, players[i2]) > 0) {
                max = Math.max(Math.min(5, players[i2].hp) - players[i2].countCards("h"), max);
              }
            }
            switch (max) {
              case 0:
                return 2;
              case 1:
                return 1.5;
              case 2:
                return [1, 2];
              default:
                return [0, max];
            }
          }
          if ((card.name == "tao" || card.name == "caoyao") && target.hp > 1 && target.countCards("h") <= target.hp) {
            return [0, 0];
          }
        }
      }
    }
  },
  qiangxix: {
    audio: "qiangxi",
    audioname: ["boss_lvbu3"],
    mod: {
      aiOrder(player, card, num) {
        if (player.getEquips(1).length || get.subtype(card, player) !== "equip1" || !player.hasSkillTag("noe")) {
          return num;
        }
        return 10;
      }
    },
    enable: "phaseUse",
    usable: 2,
    locked: false,
    filter(event, player) {
      if (player.hp < 1 && !player.hasCard((card) => lib.skill.qiangxix.filterCard(card), "he")) {
        return false;
      }
      return game.hasPlayer((current) => lib.skill.qiangxix.filterTarget(null, player, current));
    },
    filterCard(card) {
      return get.subtype(card) == "equip1";
    },
    position: "he",
    filterTarget(card, player, target) {
      if (target == player) {
        return false;
      }
      var stat = player.getStat()._qiangxix;
      return !stat || !stat.includes(target);
    },
    selectCard() {
      if (_status.event.player.hp < 1) {
        return 1;
      }
      return [0, 1];
    },
    async content(event, trigger, player) {
      var _a;
      const { target, cards: cards2 } = event;
      const stat = player.getStat();
      (_a = stat._qiangxix) != null ? _a : stat._qiangxix = [];
      stat._qiangxix.push(target);
      if (!(cards2 == null ? void 0 : cards2.length)) {
        await player.loseHp();
      }
      await target.damage("nocard");
    },
    ai: {
      damage: true,
      order: 8,
      result: {
        player(player, target) {
          if (ui.selected.cards.length) {
            return 0;
          }
          if (player.hp >= target.hp) {
            return -0.9;
          }
          if (player.hp <= 2) {
            return -10;
          }
          return get.effect(player, { name: "losehp" }, player, player);
        },
        target(player, target) {
          if (!ui.selected.cards.length) {
            if (player.hp < 2) {
              return 0;
            }
            if (player.hp == 2 && target.hp >= 2) {
              return 0;
            }
            if (target.hp > player.hp) {
              return 0;
            }
          }
          return get.damageEffect(target, player, target);
        }
      },
      threaten: 1.5
    }
  },
  qiangxi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    audioname: ["boss_lvbu3"],
    filterCard(card) {
      return get.subtype(card) == "equip1";
    },
    selectCard: [0, 1],
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      return player.inRange(target);
    },
    async content(event, trigger, player) {
      if (event.cards.length == 0) {
        await player.loseHp();
      }
      await event.target.damage("nocard");
    },
    check(card) {
      return 10 - get.value(card);
    },
    position: "he",
    ai: {
      damage: true,
      order: 8,
      result: {
        player(player, target) {
          if (ui.selected.cards.length) {
            return 0;
          }
          if (player.hp >= target.hp) {
            return -0.9;
          }
          if (player.hp <= 2) {
            return -10;
          }
          return -2;
        },
        target(player, target) {
          if (!ui.selected.cards.length) {
            if (player.hp < 2) {
              return 0;
            }
            if (player.hp == 2 && target.hp >= 2) {
              return 0;
            }
            if (target.hp > player.hp) {
              return 0;
            }
          }
          return get.damageEffect(target, player);
        }
      },
      threaten: 1.3
    }
  },
  xinqiangxi: {
    audio: "qiangxi",
    enable: "phaseUse",
    filter(event, player) {
      const list = player.getStorage("xinqiangxi_used");
      if (list.includes("discard")) {
        return !list.includes("losehp");
      } else if (list.includes("losehp")) {
        return !list.includes("discard") && player.countCards("he", { type: "equip" }) > 0;
      } else {
        return true;
      }
    },
    filterCard(card) {
      const player = _status.event.player;
      if (player.getStorage("xinqiangxi_used").includes("discard")) {
        return false;
      }
      return get.type(card) == "equip";
    },
    selectCard() {
      const player = _status.event.player;
      if (player.getStorage("xinqiangxi_used").includes("discard")) {
        return -1;
      }
      if (player.getStorage("xinqiangxi_used").includes("losehp")) {
        return [1, 1];
      }
      return [0, 1];
    },
    filterTarget(card, player, target) {
      if (player == target) {
        return false;
      }
      return player.inRange(target);
    },
    async content(event, trigger, player) {
      player.addTempSkill("xinqiangxi_used");
      if (event.cards.length == 0) {
        player.markAuto("xinqiangxi_used", "losehp");
        await player.loseHp();
      } else {
        player.markAuto("xinqiangxi_used", "discard");
      }
      await event.target.damage("nocard");
    },
    check(card) {
      return 10 - get.value(card);
    },
    position: "he",
    ai: {
      order: 8.5,
      result: {
        target(player, target) {
          if (!ui.selected.cards.length) {
            if (player.hp < 2) {
              return 0;
            }
            if (target.hp >= player.hp) {
              return 0;
            }
          }
          return get.damageEffect(target, player);
        }
      }
    },
    threaten: 1.5,
    subSkill: {
      used: {
        charlotte: true,
        onremove: true
      }
    }
  },
  tianyi: {
    audio: 2,
    audioname: ["re_taishici"],
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return player.canCompare(target);
    },
    filter(event, player) {
      return player.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const { bool } = await player.chooseToCompare(event.target).forResult();
      if (bool) {
        player.addTempSkill("tianyi2");
      } else {
        player.addTempSkill("tianyi3");
      }
    },
    ai: {
      order(name, player) {
        const cards2 = player.getCards("h");
        if (player.countCards("h", "sha") == 0) {
          return 1;
        }
        for (let i2 = 0; i2 < cards2.length; i2++) {
          if (cards2[i2].name != "sha" && get.number(cards2[i2]) > 11 && get.value(cards2[i2]) < 7) {
            return 9;
          }
        }
        return get.order({ name: "sha" }) - 1;
      },
      result: {
        player(player) {
          if (player.countCards("h", "sha") > 0) {
            return 0.6;
          }
          const num = player.countCards("h");
          if (num > player.hp) {
            return 0;
          }
          if (num == 1) {
            return -2;
          }
          if (num == 2) {
            return -1;
          }
          return -0.7;
        },
        target(player, target) {
          const num = target.countCards("h");
          if (num == 1) {
            return -1;
          }
          if (num == 2) {
            return -0.7;
          }
          return -0.5;
        }
      },
      threaten: 1.3
    }
  },
  tianyi2: {
    mod: {
      targetInRange(card, player, target, now) {
        if (card.name == "sha") {
          return true;
        }
      },
      selectTarget(card, player, range) {
        if (card.name == "sha" && range[1] != -1) {
          range[1]++;
        }
      },
      cardUsable(card, player, num) {
        if (card.name == "sha") {
          return num + 1;
        }
      }
    },
    charlotte: true
  },
  tianyi3: {
    mod: {
      cardEnabled(card) {
        if (card.name == "sha") {
          return false;
        }
      }
    },
    charlotte: true
  },
  shuangxiong: {
    audio: 2,
    audioname: ["re_yanwen"],
    group: "shuangxiong_judge",
    subSkill: {
      judge: {
        audio: "shuangxiong",
        logAudio: () => 1,
        trigger: { player: "phaseDrawBegin1" },
        check(event, player) {
          if (player.countCards("h") > player.hp) {
            return true;
          }
          if (player.countCards("h") > 3) {
            return true;
          }
          return false;
        },
        filter(event, player) {
          return !event.numFixed;
        },
        preHidden: true,
        prompt2: () => "\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u672C\u56DE\u5408\u53EF\u4EE5\u5C06\u4E00\u5F20\u4E0E\u6B64\u724C\u989C\u8272\u4E0D\u540C\u7684\u624B\u724C\u5F53\u4F5C\u3010\u51B3\u6597\u3011\u4F7F\u7528",
        async content(event, trigger, player) {
          trigger.changeToZero();
          await player.judge().set("callback", lib.skill.shuangxiong_judge.callback);
        },
        async callback(event, trigger, player) {
          await player.gain(event.card, "gain2");
          player.addTempSkill("shuangxiong_viewas");
          player.markAuto("shuangxiong_viewas", [event.judgeResult.color]);
        }
      },
      viewas: {
        charlotte: true,
        onremove: true,
        audio: "shuangxiong",
        logAudio: () => "shuangxiong2.mp3",
        enable: "chooseToUse",
        viewAs: { name: "juedou" },
        position: "hs",
        viewAsFilter(player) {
          return player.hasCard((card) => lib.skill.shuangxiong_viewas.filterCard(card, player), "hs");
        },
        filterCard(card, player) {
          const color = get.color(card), colors = player.getStorage("shuangxiong_viewas");
          for (const i2 of colors) {
            if (color != i2) {
              return true;
            }
          }
          return false;
        },
        prompt() {
          const colors = _status.event.player.getStorage("shuangxiong_viewas");
          let str = "\u5C06\u4E00\u5F20\u989C\u8272";
          for (let i2 = 0; i2 < colors.length; i2++) {
            if (i2 > 0) {
              str += "\u6216";
            }
            str += "\u4E0D\u4E3A";
            str += get.translation(colors[i2]);
          }
          str += "\u7684\u624B\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528";
          return str;
        },
        check(card) {
          const player = _status.event.player;
          const raw = player.getUseValue(card, null, true);
          const eff = player.getUseValue(get.autoViewAs({ name: "juedou" }, [card]));
          return eff - raw;
        },
        ai: { order: 7 }
      },
      re_yanwen1: { audio: true },
      re_yanwen2: { audio: true }
    }
  },
  shuangxiong1: {
    audio: true,
    trigger: { player: "phaseDrawBegin1" },
    sourceSkill: "shuangxiong",
    check(event, player) {
      if (player.countCards("h") > player.hp) {
        return true;
      }
      if (player.countCards("h") > 3) {
        return true;
      }
      return false;
    },
    filter(event, player) {
      return !event.numFixed;
    },
    preHidden: true,
    prompt2: () => "\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u672C\u56DE\u5408\u53EF\u4EE5\u5C06\u4E00\u5F20\u4E0E\u6B64\u724C\u989C\u8272\u4E0D\u540C\u7684\u624B\u724C\u5F53\u4F5C\u3010\u51B3\u6597\u3011\u4F7F\u7528",
    async content(event, trigger, player) {
      trigger.changeToZero();
      await player.judge().set("callback", lib.skill.shuangxiong1.callback);
    },
    async callback(event, trigger, player) {
      await player.gain(event.card, "gain2");
      player.addTempSkill("shuangxiong2");
      player.markAuto("shuangxiong2", [event.judgeResult.color]);
    }
  },
  shuangxiong2: {
    charlotte: true,
    onremove: true,
    audio: true,
    audioname2: {
      re_yanwen: "shuangxiong_re_yanwen2"
    },
    enable: "chooseToUse",
    viewAs: { name: "juedou" },
    position: "hs",
    sourceSkill: "shuangxiong",
    viewAsFilter(player) {
      return player.hasCard((card) => lib.skill.shuangxiong2.filterCard(card, player), "hs");
    },
    filterCard(card, player) {
      const color = get.color(card), colors = player.getStorage("shuangxiong2");
      for (const i2 of colors) {
        if (color != i2) {
          return true;
        }
      }
      return false;
    },
    prompt() {
      const colors = _status.event.player.getStorage("shuangxiong2");
      let str = "\u5C06\u4E00\u5F20\u989C\u8272";
      for (let i2 = 0; i2 < colors.length; i2++) {
        if (i2 > 0) {
          str += "\u6216";
        }
        str += "\u4E0D\u4E3A";
        str += get.translation(colors[i2]);
      }
      str += "\u7684\u624B\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528";
      return str;
    },
    check(card) {
      const player = _status.event.player;
      const raw = player.getUseValue(card, null, true);
      const eff = player.getUseValue(get.autoViewAs({ name: "juedou" }, [card]));
      return eff - raw;
    },
    ai: { order: 7 }
  },
  luanji: {
    audio: 2,
    enable: "phaseUse",
    position: "hs",
    viewAs: { name: "wanjian" },
    filterCard(card, player) {
      if (ui.selected.cards.length) {
        return get.suit(card) == get.suit(ui.selected.cards[0]);
      }
      const cards2 = player.getCards("hs");
      for (let i2 = 0; i2 < cards2.length; i2++) {
        if (card != cards2[i2]) {
          if (get.suit(card) == get.suit(cards2[i2])) {
            return true;
          }
        }
      }
      return false;
    },
    selectCard: 2,
    complexCard: true,
    check(card) {
      const player = _status.event.player;
      const targets = game.filterPlayer(function(current) {
        return player.canUse("wanjian", current);
      });
      let num = 0;
      for (let i2 = 0; i2 < targets.length; i2++) {
        let eff = get.sgn(get.effect(targets[i2], { name: "wanjian" }, player, player));
        if (targets[i2].hp == 1) {
          eff *= 1.5;
        }
        num += eff;
      }
      if (!player.needsToDiscard(-1)) {
        if (targets.length >= 7) {
          if (num < 2) {
            return 0;
          }
        } else if (targets.length >= 5) {
          if (num < 1.5) {
            return 0;
          }
        }
      }
      return 6 - get.value(card);
    },
    ai: {
      basic: {
        order: 8.5
      }
    }
  },
  xueyi: {
    trigger: { player: "phaseDiscardBefore" },
    audio: 2,
    audioname: ["re_yuanshao"],
    audioname2: {
      pe_jun_yuanshao: ["xueyi_re_yuanshao1.mp3", "xueyi_re_yuanshao2.mp3"]
    },
    forced: true,
    firstDo: true,
    filter(event, player) {
      return player.hasZhuSkill("xueyi") && game.hasPlayer(function(current) {
        return current != player && current.group == "qun";
      }) && player.countCards("h") > player.hp;
    },
    async content() {
    },
    mod: {
      maxHandcard(player, num) {
        if (player.hasZhuSkill("xueyi")) {
          return num + game.countPlayer(function(current) {
            if (player != current && current.group == "qun") {
              return 2;
            }
          });
        }
        return num;
      }
    },
    zhuSkill: true
  },
  mengjin: {
    audio: 2,
    trigger: { player: "shaMiss" },
    //priority:-1,
    filter(event) {
      return event.target.countCards("he") > 0;
    },
    check(event, player) {
      return get.attitude(player, event.target) < 0;
    },
    logTarget: "target",
    async content(event, trigger, player) {
      await player.discardPlayerCard("he", trigger.target, true);
    }
  },
  jiewei: {
    trigger: { player: "turnOverEnd" },
    //direct:true,
    frequent: true,
    audio: "xinjiewei",
    async content(event, trigger, player) {
      await player.draw();
      const result = await player.chooseToUse(function(card) {
        if (!lib.filter.cardEnabled(card, _status.event.player, _status.event)) {
          return false;
        }
        const type2 = get.type(card, "trick");
        return type2 == "trick" || type2 == "equip";
      }, "\u662F\u5426\u4F7F\u7528\u4E00\u5F20\u9526\u56CA\u724C\u6216\u88C5\u5907\u724C\uFF1F").forResult();
      if (!result.bool) {
        return;
      }
      const type = get.type(result.card || result.cards[0]);
      if (!game.hasPlayer(function(current) {
        if (type == "equip") {
          return current.countCards("e");
        } else {
          return current.countCards("j");
        }
      })) {
        return;
      }
      const next = player.chooseTarget("\u662F\u5426\u5F03\u7F6E\u573A\u4E0A\u7684\u4E00\u5F20" + get.translation(type) + "\u724C\uFF1F", function(card, player2, target) {
        if (_status.event.type == "equip") {
          return target.countCards("e") > 0;
        } else {
          return target.countCards("j") > 0;
        }
      });
      next.set("ai", function(target) {
        if (type == "equip") {
          return -get.attitude(player, target);
        } else {
          return get.attitude(player, target);
        }
      });
      next.set("type", type);
      event.type = type;
      const result2 = await next.forResult();
      if (type && result2.bool && result2.targets && result2.targets.length) {
        player.line(result2.targets, "green");
        if (type == "equip") {
          player.discardPlayerCard(result2.targets[0], "e", true);
        } else {
          player.discardPlayerCard(result2.targets[0], "j", true);
        }
      }
    },
    ai: {
      combo: "moon_jushou"
    }
  },
  releiji: {
    audio: 2,
    audioname: ["boss_qinglong"],
    trigger: { player: ["useCard", "respond"] },
    filter(event, player) {
      return event.card.name == "shan";
    },
    line: "thunder",
    async cost(event, trigger, player) {
      const next = player.chooseTarget(get.prompt2(event.skill), function(card, player2, target) {
        return target != player2;
      });
      next.ai = function(target) {
        if (target.hasSkill("hongyan")) {
          return 0;
        }
        return get.damageEffect(target, _status.event.player, _status.event.player, "thunder");
      };
      event.result = await next.forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      const next = target.judge(function(card) {
        const suit2 = get.suit(card);
        if (suit2 == "spade") {
          return -4;
        }
        if (suit2 == "club") {
          return -2;
        }
        return 0;
      });
      next.judge2 = function(result) {
        return result.bool == false;
      };
      const { suit } = await next.forResult();
      if (suit == "club") {
        await player.recover();
        await target.damage("thunder");
      } else if (suit == "spade") {
        await target.damage(2, "thunder");
      }
    },
    ai: {
      useShan: true,
      effect: {
        target_use(card, player, target, current) {
          if (get.tag(card, "respondShan") && !player.hasSkillTag(
            "directHit_ai",
            true,
            {
              target,
              card
            },
            true
          )) {
            let club = 0, spade = 0;
            if (game.hasPlayer(function(current2) {
              return get.attitude(target, current2) < 0 && get.damageEffect(current2, target, target, "thunder") > 0;
            })) {
              club = 2;
              spade = 4;
            }
            if (!target.isHealthy()) {
              club += 2;
            }
            if (!club && !spade) {
              return 1;
            }
            if (card.name === "sha") {
              if (!target.mayHaveShan(player, "use")) {
                return;
              }
            } else if (!target.mayHaveShan(player)) {
              return 1 - 0.1 * Math.min(5, target.countCards("hs"));
            }
            if (!target.hasSkillTag("rejudge")) {
              return [1, (club + spade) / 4];
            }
            let pos = player.hasSkillTag("viewHandcard", null, target, true) ? "hes" : "e", better = club > spade ? "club" : "spade", max = 0;
            target.hasCard(function(cardx) {
              if (get.suit(cardx) === better) {
                max = 2;
                return true;
              }
              if (spade && get.color(cardx) === "black") {
                max = 1;
              }
            }, pos);
            if (max === 2) {
              return [1, Math.max(club, spade)];
            }
            if (max === 1) {
              return [1, Math.min(club, spade)];
            }
            if (pos === "e") {
              return [1, Math.min(Math.max(1, target.countCards("hs")) * (club + spade) / 4, Math.max(club, spade))];
            }
            return [1, (club + spade) / 4];
          }
        }
      }
    }
  },
  shensu: {
    audio: "shensu1",
    audioname: ["xiahouba", "re_xiahouyuan", "ol_xiahouyuan"],
    group: ["shensu1", "shensu2"],
    preHidden: ["shensu1", "shensu2"]
  },
  xinshensu: {
    audio: "shensu1",
    audioname: ["xiahouba", "re_xiahouyuan", "ol_xiahouyuan"],
    group: ["xinshensu_1", "xinshensu_2", "shensu4"],
    preHidden: ["xinshensu_1", "xinshensu_2", "shensu4"],
    subSkill: {
      1: {
        audio: "shensu1",
        inherit: "shensu1",
        sourceSkill: "xinshensu"
      },
      2: {
        inherit: "shensu2",
        sourceSkill: "xinshensu"
      }
    }
  },
  shensu1_xiahouba: { audio: 2 },
  shensu1: {
    audio: 2,
    audioname: ["xiahouba", "re_xiahouyuan", "ol_xiahouyuan"],
    trigger: { player: "phaseJudgeBefore" },
    sourceSkill: "shensu",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u8DF3\u8FC7\u5224\u5B9A\u9636\u6BB5\u548C\u6478\u724C\u9636\u6BB5\uFF0C\u89C6\u4E3A\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011", function(card, player2, target) {
        if (player2 == target) {
          return false;
        }
        return player2.canUse({ name: "sha" }, target, false);
      }).set("check", player.countCards("h") > 2).set("ai", function(target) {
        if (!_status.event.check) {
          return 0;
        }
        return get.effect(target, { name: "sha" }, _status.event.player);
      }).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger, player) {
      trigger.cancel();
      player.skip("phaseDraw");
      await player.useCard({ name: "sha", isCard: true }, event.targets[0], false);
    }
  },
  shensu2: {
    audio: "shensu1",
    audioname: ["xiahouba", "re_xiahouyuan", "ol_xiahouyuan"],
    trigger: { player: "phaseUseBefore" },
    sourceSkill: "shensu",
    filter(event, player) {
      return player.countCards("he", function(card) {
        if (_status.connectMode) {
          return true;
        }
        return get.type(card) == "equip";
      }) > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        prompt: get.prompt(event.skill),
        prompt2: "\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\u5E76\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\uFF0C\u89C6\u4E3A\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011",
        filterCard(card, player2) {
          return get.type(card) == "equip" && lib.filter.cardDiscardable(card, player2);
        },
        position: "he",
        filterTarget(card, player2, target) {
          if (player2 == target) {
            return false;
          }
          return player2.canUse({ name: "sha" }, target, false);
        },
        ai1(card) {
          if (_status.event.check) {
            return 0;
          }
          return 6 - get.value(card);
        },
        ai2(target) {
          if (_status.event.check) {
            return 0;
          }
          return get.effect(target, { name: "sha" }, _status.event.player);
        },
        check: player.countCards("hs", (i2) => {
          return player.hasValueTarget(i2, null, true);
        }) > player.hp - 1
      }).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger, player) {
      trigger.cancel();
      await player.discard(event.cards[0]);
      await player.useCard({ name: "sha", isCard: true }, event.targets[0], false);
    }
  },
  shensu4: {
    audio: "shensu1",
    audioname: ["xiahouba", "re_xiahouyuan", "ol_xiahouyuan"],
    trigger: { player: "phaseDiscardBefore" },
    sourceSkill: "xinshensu",
    async cost(event, trigger, player) {
      const check = player.needsToDiscard() || player.isTurnedOver() || player.hasSkill("shebian") && player.canMoveCard(true, true);
      event.result = await player.chooseTarget(get.prompt(event.skill), "\u8DF3\u8FC7\u5F03\u724C\u9636\u6BB5\u5E76\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\uFF0C\u89C6\u4E3A\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011", function(card, player2, target) {
        if (player2 == target) {
          return false;
        }
        return player2.canUse({ name: "sha" }, target, false);
      }).set("check", check).set("ai", function(target) {
        if (!_status.event.check) {
          return 0;
        }
        return get.effect(target, { name: "sha" }, _status.event.player, _status.event.player);
      }).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger, player) {
      trigger.cancel();
      await player.turnOver();
      await player.useCard({ name: "sha", isCard: true }, event.targets[0], false);
    }
  },
  jushou: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    check(event, player) {
      return event.player.hp + player.countCards("h") < 4;
    },
    async content(event, trigger, player) {
      await player.draw(3);
      await player.turnOver();
    }
  },
  moon_jushou: {
    audio: "xinjushou",
    trigger: { player: "phaseJieshuBegin" },
    check(event, player) {
      return event.player.hp + player.countCards("h") < 4;
    },
    async content(event, trigger, player) {
      await player.draw();
      await player.turnOver();
    }
  },
  liegong: {
    audio: 2,
    audioname: ["re_huangzhong"],
    trigger: { player: "useCardToPlayered" },
    check(event, player) {
      return get.attitude(player, event.target) <= 0;
    },
    logTarget: "target",
    filter(event, player) {
      if (event.card.name != "sha") {
        return false;
      }
      const length = event.target.countCards("h");
      return length >= player.hp || length <= player.getAttackRange();
    },
    preHidden: true,
    async content(event, trigger, player) {
      trigger.getParent().directHit.push(trigger.target);
    },
    locked: false,
    mod: {
      attackRange(player, distance) {
        if (get.zhu(player, "shouyue")) {
          return distance + 1;
        }
      }
    },
    ai: {
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        if (get.attitude(player, arg.target) > 0 || arg.card.name != "sha") {
          return false;
        }
        const length = arg.target.countCards("h");
        return length >= player.hp || length <= player.getAttackRange();
      }
    }
  },
  kuanggu: {
    audio: 2,
    audioname: ["re_weiyan", "ol_weiyan"],
    trigger: { source: "damageSource" },
    forced: true,
    filter(event, player) {
      return event.checkKuanggu && player.isDamaged();
    },
    async content(event, trigger, player) {
      await player.recover(trigger.num);
    }
  },
  tianxiang: {
    audio: 2,
    audioname: ["daxiaoqiao", "re_xiaoqiao", "ol_xiaoqiao"],
    trigger: { player: "damageBegin3" },
    filter(event, player) {
      return player.countCards("h", { suit: "heart" }) > 0 && event.num > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard(card, player2) {
          return get.suit(card) == "heart" && lib.filter.cardDiscardable(card, player2);
        },
        filterTarget(card, player2, target) {
          return player2 != target;
        },
        ai1(card) {
          return 10 - get.value(card);
        },
        ai2(target) {
          const att = get.attitude(_status.event.player, target);
          const trigger2 = _status.event.getTrigger();
          let da = 0;
          if (_status.event.player.hp == 1) {
            da = 10;
          }
          if (trigger2.num > 1) {
            if (target.maxHp > 5 && target.hp > 1) {
              return -att / 10 + da;
            }
            return -att + da;
          }
          const eff = get.damageEffect(target, trigger2.source, target, trigger2.nature);
          if (att == 0) {
            return 0.1 + da;
          }
          if (eff >= 0 && trigger2.num == 1) {
            return att + da;
          }
          if (target.hp == target.maxHp) {
            return -att + da;
          }
          if (target.hp == 1) {
            if (target.maxHp <= 4 && !target.hasSkillTag("maixie")) {
              if (target.maxHp <= 3) {
                return -att + da;
              }
              return -att / 2 + da;
            }
            return da;
          }
          if (target.hp == target.maxHp - 1) {
            if (target.hp > 2 || target.hasSkillTag("maixie")) {
              return att / 5 + da;
            }
            if (att > 0) {
              return 0.02 + da;
            }
            return 0.05 + da;
          }
          return att / 2 + da;
        },
        prompt: get.prompt2(event.skill)
      }).forResult();
    },
    async content(event, trigger, player) {
      trigger.player = event.targets[0];
      trigger.player.addSkill("tianxiang2");
      await player.discard(event.cards[0]);
    },
    ai: {
      maixie_defend: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return;
          }
          if (get.tag(card, "damage") && target.countCards("h") > 1) {
            return 0.7;
          }
        }
      },
      threaten(player, target) {
        if (target.countCards("h") == 0) {
          return 2;
        }
      }
    }
  },
  tianxiang2: {
    trigger: { player: ["damageAfter", "damageCancelled", "damageZero"] },
    forced: true,
    popup: false,
    audio: false,
    vanish: true,
    charlotte: true,
    sourceSkill: "tianxiang",
    async content(event, trigger, player) {
      player.removeSkill("tianxiang2");
      player.popup("tianxiang");
      if (player.getDamagedHp()) {
        await player.draw(player.getDamagedHp());
      }
    }
  },
  retianxiang: {
    audio: "tianxiang",
    audioname: ["daxiaoqiao", "re_xiaoqiao", "ol_xiaoqiao"],
    trigger: { player: "damageBegin4" },
    preHidden: true,
    filter(event, player) {
      return player.countCards("h", function(card) {
        return _status.connectMode || get.suit(card, player) == "heart";
      }) > 0 && event.num > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard(card, player2) {
          return get.suit(card) == "heart" && lib.filter.cardDiscardable(card, player2);
        },
        filterTarget(card, player2, target) {
          return player2 != target;
        },
        ai1(card) {
          return 10 - get.value(card);
        },
        ai2(target) {
          const att = get.attitude(_status.event.player, target);
          const trigger2 = _status.event.getTrigger();
          let da = 0;
          if (_status.event.player.hp == 1) {
            da = 10;
          }
          const eff = get.damageEffect(target, trigger2.source, target);
          if (att == 0) {
            return 0.1 + da;
          }
          if (eff >= 0 && att > 0) {
            return att + da;
          }
          if (att > 0 && target.hp > 1) {
            if (target.maxHp - target.hp >= 3) {
              return att * 1.1 + da;
            }
            if (target.maxHp - target.hp >= 2) {
              return att * 0.9 + da;
            }
          }
          return -att + da;
        },
        prompt: get.prompt(event.skill),
        prompt2: lib.translate[`${event.skill}_info`]
      }).setHiddenSkill(event.name.slice(0, -5)).forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      const [card] = event.cards;
      trigger.cancel();
      await player.discard(event.cards);
      const result = await player.chooseControlList(
        true,
        function(event2, player2) {
          const target2 = _status.event.target;
          let att = get.attitude(player2, target2);
          if (target2.hasSkillTag("maihp")) {
            att = -att;
          }
          if (att > 0) {
            return 0;
          } else {
            return 1;
          }
        },
        ["\u4EE4" + get.translation(target) + "\u53D7\u5230\u4F24\u5BB3\u6765\u6E90\u5BF9\u5176\u9020\u6210\u76841\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u5DF2\u635F\u5931\u4F53\u529B\u503C\u4E14\u81F3\u591A\u4E3A5\uFF09", "\u4EE4" + get.translation(target) + "\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F97" + get.translation(event.cards)]
      ).set("target", target).forResult();
      if (typeof result.index != "number") {
        return;
      }
      if (result.index) {
        event.related = target.loseHp();
      } else {
        event.related = target.damage(trigger.source || "nosource", "nocard");
      }
      await event.related;
      if (result.index && card.isInPile()) {
        await target.gain(card, "gain2");
      } else if (target.getDamagedHp()) {
        await target.draw(Math.min(5, target.getDamagedHp()));
      }
    },
    ai: {
      maixie_defend: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return;
          }
          if (get.tag(card, "damage") && target.countCards("he") > 1) {
            return 0.7;
          }
        }
      }
    }
  },
  retianxiang3: {
    trigger: { player: "loseHpAfter" },
    forced: true,
    popup: false,
    sourceSkill: "retianxiang",
    filter(event) {
      return event.type == "retianxiang";
    },
    vanish: true,
    async content(event, trigger, player) {
      await player.gain(player.storage.retianxiang3, "gain2");
      player.removeSkill("retianxiang3");
    },
    onremove(player) {
      const card = player.storage.retianxiang3;
      if (get.position(card) == "s") {
        game.cardsDiscard(card);
      }
      delete player.storage.retianxiang3;
    }
  },
  retianxiang2: {
    trigger: { player: "damageAfter" },
    forced: true,
    popup: false,
    sourceSkill: "retianxiang",
    filter(event) {
      return event.type == "retianxiang";
    },
    vanish: true,
    async content(event, trigger, player) {
      if (player.isDamaged()) {
        await player.draw(player.getDamagedHp());
      }
      player.removeSkill("retianxiang2");
    }
  },
  xintianxiang: {
    audio: "tianxiang",
    trigger: { player: "damageBefore" },
    filter(event, player) {
      return player.countCards("he", { suit: "heart" }) > 0 && event.num > 0 && !player.hasSkill("xintianxiang3");
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCardTarget({
        filterCard(card, player2) {
          return get.suit(card) == "heart" && lib.filter.cardDiscardable(card, player2);
        },
        filterTarget(card, player2, target) {
          return player2 != target;
        },
        position: "he",
        ai1(card) {
          return 10 - get.value(card);
        },
        ai2(target) {
          const att = get.attitude(_status.event.player, target);
          const trigger2 = _status.event.getTrigger();
          let da = 0;
          if (_status.event.player.hp == 1) {
            da = 10;
          }
          if (trigger2.num > 1) {
            if (target.maxHp > 5 && target.hp > 1) {
              return -att / 10 + da;
            }
            return -att + da;
          }
          const eff = get.damageEffect(target, trigger2.source, target, trigger2.nature);
          if (att == 0) {
            return 0.1 + da;
          }
          if (eff >= 0 && trigger2.num == 1) {
            return att + da;
          }
          if (target.hp == target.maxHp) {
            return -att + da;
          }
          if (target.hp == 1) {
            if (target.maxHp <= 4 && !target.hasSkillTag("maixie")) {
              if (target.maxHp <= 3) {
                return -att + da;
              }
              return -att / 2 + da;
            }
            return da;
          }
          if (target.hp == target.maxHp - 1) {
            if (target.hp > 2 || target.hasSkillTag("maixie")) {
              return att / 5 + da;
            }
            if (att > 0) {
              return 0.02 + da;
            }
            return 0.05 + da;
          }
          return att / 2 + da;
        },
        prompt: get.prompt2(event.skill)
      }).forResult();
    },
    async content(event, trigger, player) {
      trigger.player = event.targets[0];
      trigger.player.addSkill("xintianxiang2");
      trigger.player.storage.xintianxiang = player;
      await player.discard(event.cards[0]);
    },
    ai: {
      maixie_defend: true,
      effect: {
        target(card, player, target) {
          if (player.hasSkillTag("jueqing", false, target)) {
            return;
          }
          if (get.tag(card, "damage") && target.countCards("he") > 1) {
            return 0.7;
          }
        }
      }
    }
  },
  xintianxiang2: {
    trigger: { player: ["damageAfter", "damageCancelled", "damageZero"] },
    forced: true,
    popup: false,
    audio: false,
    vanish: true,
    sourceSkill: "xintianxiang",
    async content(event, trigger, player) {
      const source = player.storage.xintianxiang;
      if (source.isDead()) {
        return;
      }
      const num = player.maxHp - player.hp || 0;
      const str1 = "\u4EE4" + get.translation(player) + "\u6478" + get.cnNumber(num) + "\u5F20\u724C";
      const str2 = "\u4EE4" + get.translation(player) + "\u9632\u6B62\u9020\u6210\u548C\u53D7\u5230\u7684\u6240\u6709\u4F24\u5BB3\u4E14\u5929\u9999\u5931\u6548\u76F4\u5230\u4F60\u4E0B\u4E00\u56DE\u5408\u5F00\u59CB";
      const att = get.attitude(source, player);
      let choice = "\u9009\u9879\u4E00";
      if (att < 0) {
        if (num >= 2) {
          choice = "\u9009\u9879\u4E8C";
        }
      } else if (att > 0) {
        if (num < 2 && !player.hasSkillTag("maixie")) {
          choice = "\u9009\u9879\u4E8C";
        }
      }
      const { control } = await source.chooseControl(function() {
        return _status.event.choice;
      }).set("choiceList", [str1, str2]).set("choice", choice).forResult();
      if (control == "\u9009\u9879\u4E00") {
        if (player.isDamaged()) {
          await player.draw(player.maxHp - player.hp);
        }
      } else {
        player.storage.xintianxiang.addSkill("xintianxiang3");
        player.storage.xintianxiang.storage.xintianxiang3 = player;
        player.addSkill("xintianxiang4");
      }
      player.removeSkill("xintianxiang2");
      delete player.storage.xintianxiang;
    }
  },
  xintianxiang3: {
    trigger: { player: ["phaseZhunbeiBegin", "dieBegin"] },
    silent: true,
    sourceSkill: "xintianxiang",
    async content(event, trigger, player) {
      if (player.storage.xintianxiang3) {
        player.storage.xintianxiang3.removeSkill("xintianxiang4");
        delete player.storage.xintianxiang3;
      }
      player.removeSkill("xintianxiang3");
    }
  },
  xintianxiang4: {
    trigger: { source: "damageBefore", player: "damageBefore" },
    forced: true,
    mark: true,
    intro: {
      content: "\u9632\u6B62\u9020\u6210\u548C\u53D7\u5230\u7684\u4E00\u5207\u4F24\u5BB3"
    },
    priority: 15,
    sourceSkill: "xintianxiang",
    async content(event, trigger, player) {
      trigger.cancel();
    },
    ai: {
      nofire: true,
      nothunder: true,
      nodamage: true,
      notrick: true,
      notricksource: true,
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "damage")) {
            return "zeroplayertarget";
          }
        },
        player(card, player, target, current) {
          if (get.tag(card, "damage")) {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  hongyan: {
    audio: true,
    mod: {
      suit(card, suit) {
        if (suit == "spade") {
          return "heart";
        }
      }
    }
  },
  xinhongyan: {
    audio: "hongyan",
    mod: {
      suit(card, suit) {
        if (suit == "spade") {
          return "heart";
        }
      }
    },
    trigger: { global: "judge" },
    filter(event, player) {
      if (event.fixedResult && event.fixedResult.suit) {
        return event.fixedResult.suit == "heart";
      }
      return get.suit(event.player.judging[0], event.player) == "heart";
    },
    async cost(event, trigger, player) {
      const str = "\u7EA2\u989C\uFF1A" + get.translation(trigger.player) + "\u7684" + (trigger.judgestr || "") + "\u5224\u5B9A\u4E3A" + get.translation(trigger.player.judging[0]) + "\uFF0C\u8BF7\u5C06\u5176\u6539\u4E3A\u4E00\u79CD\u82B1\u8272";
      const { control } = await player.chooseControl("spade", "heart", "diamond", "club").set("prompt", str).set("ai", function() {
        const player2 = get.player();
        const judging = _status.event.judging;
        const trigger2 = _status.event.getTrigger();
        const list = lib.suit.slice(0);
        const attitude = get.attitude(player2, trigger2.player);
        if (attitude == 0) {
          return 0;
        }
        const getj = function(suit) {
          return trigger2.judge({
            name: get.name(judging),
            nature: get.nature(judging),
            suit,
            number: get.number(judging)
          });
        };
        list.sort(function(a, b) {
          return (getj(b) - getj(a)) * get.sgn(attitude);
        });
        return list[0];
      }).set("judging", trigger.player.judging[0]).forResult();
      event.result = {
        bool: control != "cancel2",
        cost_data: control
      };
    },
    async content(event, trigger, player) {
      const control = event.cost_data;
      player.addExpose(0.25);
      player.popup(control);
      game.log(player, "\u5C06\u5224\u5B9A\u7ED3\u679C\u6539\u4E3A\u4E86", "#y" + get.translation(control + 2));
      if (!trigger.fixedResult) {
        trigger.fixedResult = {};
      }
      trigger.fixedResult.suit = control;
      trigger.fixedResult.color = get.color({ suit: control });
    },
    ai: {
      rejudge: true,
      tag: {
        rejudge: 0.4
      },
      expose: 0.5
    }
  },
  gzbuqu: {
    audio: 2,
    trigger: { player: "changeHp" },
    filter(event, player) {
      return player.hp <= 0 && event.num < 0;
    },
    marktext: "\u521B",
    intro: {
      markcount: "expansion",
      content: "expansion"
    },
    group: "gzbuqu_recover",
    frequent: true,
    ondisable: true,
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
        if (player.hp <= 0) {
          player.dying({});
        }
      }
    },
    process(player) {
      const nums = [];
      const cards2 = player.getExpansions("gzbuqu");
      for (let i2 = 0; i2 < cards2.length; i2++) {
        if (nums.includes(get.number(cards2[i2]))) {
          return false;
        } else {
          nums.push(get.number(cards2[i2]));
        }
      }
      return true;
    },
    subSkill: {
      recover: {
        trigger: { player: "recoverAfter" },
        filter(event, player) {
          return player.getExpansions("gzbuqu").length > 0 && event.num > 0;
        },
        forced: true,
        popup: false,
        async content(event, trigger, player) {
          for (let i2 = trigger.num; i2 > 0; i2--) {
            let cards2 = player.getExpansions("gzbuqu");
            const count = cards2.length;
            if (count <= 0 || player.hp + count <= 1) {
              return;
            }
            if (count > 1) {
              cards2 = (await player.chooseCardButton("\u4E0D\u5C48\uFF1A\u79FB\u53BB\u4E00\u5F20\u201C\u521B\u201D", true, cards2).set("ai", function(button) {
                const buttons = get.selectableButtons();
                for (let i3 = 0; i3 < buttons.length; i3++) {
                  if (buttons[i3] != button && get.number(buttons[i3].link) == get.number(button.link) && !ui.selected.buttons.includes(buttons[i3])) {
                    return 1;
                  }
                }
                return 0;
              }).forResult()).links;
            }
            await player.loseToDiscardpile(cards2);
          }
          if (lib.skill.gzbuqu.process(player)) {
            if (player.isDying()) {
              const histories = [event];
              let evt = event;
              while (true) {
                evt = event.getParent("dying");
                if (!evt || evt.name != "dying" || histories.includes(evt)) {
                  break;
                }
                histories.push(evt);
                if (evt.player == player) {
                  evt.nodying = true;
                }
              }
            }
          }
        }
      }
    },
    async content(event, trigger, player) {
      const num = -trigger.num - Math.max(player.hp - trigger.num, 1) + 1;
      const next = player.addToExpansion(get.cards(num), "gain2");
      next.gaintag.add("gzbuqu");
      await next;
      await player.showCards(get.translation(player) + "\u7684\u4E0D\u5C48\u724C", player.getExpansions("gzbuqu"));
      if (lib.skill.gzbuqu.process(player)) {
        const evt = trigger.getParent();
        if (evt.name == "damage" || evt.name == "loseHp") {
          evt.nodying = true;
        }
      }
    },
    ai: {
      mingzhi: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage") || get.tag(card, "loseHp")) {
            let num = target.getExpansions("gzbuqu").length || target.getHp();
            return (num + 1) / 5;
          }
        }
      }
    }
  },
  buqu: {
    audio: 2,
    audioname: ["key_yuri"],
    trigger: { player: "chooseToUseBefore" },
    forced: true,
    preHidden: true,
    filter(event, player) {
      return event.type == "dying" && player.isDying() && event.dying == player && !event.getParent()._buqu;
    },
    async content(event, trigger, player) {
      trigger.getParent()._buqu = true;
      const [card] = get.cards();
      const next = player.addToExpansion(card, "gain2");
      next.gaintag.add("buqu");
      await next;
      const cards2 = player.getExpansions("buqu"), num = get.number(card);
      player.showCards(cards2, "\u4E0D\u5C48");
      for (let i2 = 0; i2 < cards2.length; i2++) {
        if (cards2[i2] != card && get.number(cards2[i2]) == num) {
          await player.loseToDiscardpile(card);
          return;
        }
      }
      trigger.cancel();
      trigger.result = { bool: true };
      if (player.hp <= 0) {
        await player.recover(1 - player.hp);
      }
    },
    mod: {
      maxHandcardBase(player, num) {
        if (get.mode() != "guozhan" && player.getExpansions("buqu").length) {
          return player.getExpansions("buqu").length;
        }
      }
    },
    ai: {
      save: true,
      mingzhi: true,
      skillTagFilter(player, tag, target) {
        if (player != target) {
          return false;
        }
      },
      effect: {
        target(card, player, target) {
          if (get.tag(card, "damage") || get.tag(card, "loseHp")) {
            let num = target.getExpansions("buqu").length || target.getHp();
            return (num + 1) / 5;
          }
        }
      }
    },
    onremove(player, skill) {
      const cards2 = player.getExpansions(skill);
      if (cards2.length) {
        player.loseToDiscardpile(cards2);
      }
    },
    intro: {
      content: "expansion",
      markcount: "expansion"
    }
  },
  fenji: {
    audio: 2,
    trigger: { global: ["gainAfter", "loseAfter", "loseAsyncAfter"] },
    filter(event, player) {
      if (event.name == "lose") {
        if (event.type != "discard" || !event.player.isIn()) {
          return false;
        }
        if ((event.discarder || event.getParent(2).player) == event.player) {
          return false;
        }
        if (!event.getl(event.player).hs.length) {
          return false;
        }
        return true;
      } else if (event.name == "gain") {
        if (event.giver || event.getParent().name == "gift") {
          return false;
        }
        const cards2 = event.getg(event.player);
        if (!cards2.length) {
          return false;
        }
        return game.hasPlayer((current) => {
          if (current == event.player) {
            return false;
          }
          const hs = event.getl(current).hs;
          for (const i2 of hs) {
            if (cards2.includes(i2)) {
              return true;
            }
          }
          return false;
        });
      } else if (event.type == "gain") {
        if (event.giver || !event.player || !event.player.isIn()) {
          return false;
        }
        const hs = event.getl(event.player);
        return game.hasPlayer((current) => {
          if (current == event.player) {
            return false;
          }
          const cards2 = event.getg(current);
          for (const i2 of cards2) {
            if (hs.includes(i2)) {
              return true;
            }
          }
        });
      } else if (event.type == "discard") {
        if (!event.discarder) {
          return false;
        }
        return game.hasPlayer((current) => {
          return current != event.discarder && event.getl(current).hs.length > 0;
        });
      }
      return false;
    },
    getIndex(event) {
      const targets = [];
      if (event.name == "gain") {
        const cards2 = event.getg(event.player);
        targets.addArray(
          game.filterPlayer((current) => {
            if (current == event.player) {
              return false;
            }
            const hs = event.getl(current).hs;
            for (const i2 of hs) {
              if (cards2.includes(i2)) {
                return true;
              }
            }
            return false;
          })
        );
      } else if (event.name == "loseAsync" && event.type == "discard") {
        targets.addArray(
          game.filterPlayer((current) => {
            return current != event.discarder && event.getl(current).hs.length > 0;
          })
        );
      } else {
        targets.push(event.player);
      }
      return targets;
    },
    logTarget: (event, player, triggername, target) => target,
    check(event, player, triggername, target) {
      if (get.attitude(player, target) <= 0) {
        return false;
      }
      return 2 * get.effect(target, { name: "draw" }, player, player) + get.effect(player, { name: "losehp" }, player, player) > 0;
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      await player.loseHp();
      await target.draw(2);
    }
  },
  new_fenji: {
    audio: "fenji",
    trigger: { global: "phaseAfter" },
    filter(event, player) {
      if (event.player.countCards("h") == 0 && event.player.isIn()) {
        return true;
      }
      return false;
    },
    preHidden: true,
    check(event, player) {
      if (get.attitude(get.event().player, event.player) <= 0) {
        return false;
      }
      return 2 * get.effect(event.player, { name: "draw" }, player, get.event().player) + get.effect(player, { name: "losehp" }, player, get.event().player) > 0;
    },
    logTarget: "player",
    async content(event, trigger, player) {
      player.line(trigger.player, "green");
      await trigger.player.draw(2);
      await player.loseHp();
    }
  },
  leiji: {
    audio: 2,
    trigger: { player: ["useCard", "respond"] },
    filter(event, player) {
      return event.card.name == "shan";
    },
    preHidden: true,
    line: "thunder",
    async cost(event, trigger, player) {
      event.result = await player.chooseTarget(get.prompt2(event.skill)).set("ai", (target) => {
        const player2 = get.player();
        if (target.hasSkill("hongyan")) {
          return 0;
        }
        return get.damageEffect(target, player2, player2, "thunder");
      }).setHiddenSkill(event.skill).forResult();
    },
    async content(event, trigger, player) {
      const [target] = event.targets;
      const next = target.judge((card) => {
        if (get.suit(card) == "spade") {
          return -4;
        }
        return 4;
      });
      next.judge2 = (result2) => !result2.bool;
      const result = await next.forResult();
      if (!(result == null ? void 0 : result.bool)) {
        await target.damage(2, "thunder");
      }
    },
    ai: {
      mingzhi: false,
      useShan: true,
      effect: {
        target_use(card, player, target, current) {
          if (get.tag(card, "respondShan") && !player.hasSkillTag(
            "directHit_ai",
            true,
            {
              target,
              card
            },
            true
          ) && game.hasPlayer(function(current2) {
            return get.attitude(target, current2) < 0 && get.damageEffect(current2, target, target, "thunder") > 0;
          })) {
            if (card.name === "sha") {
              if (!target.mayHaveShan(player, "use")) {
                return;
              }
            } else if (!target.mayHaveShan(player)) {
              return 1 - 0.1 * Math.min(5, target.countCards("hs"));
            }
            if (!target.hasSkillTag("rejudge")) {
              return [1, 1];
            }
            let pos = player.hasSkillTag("viewHandcard", null, target, true) ? "hes" : "e";
            if (target.hasCard(function(cardx) {
              return get.suit(cardx) === "spade";
            }, pos)) {
              return [1, 4];
            }
            if (pos === "e") {
              return [1, Math.min(4, 1 + 0.75 * Math.max(1, target.countCards("hs")))];
            }
            return [1, 1];
          }
        }
      }
    }
  },
  guidao: {
    audio: 2,
    audioname: ["sp_zhangjiao"],
    trigger: { global: "judge" },
    filter(event, player) {
      return player.countCards("hes", { color: "black" }) > 0;
    },
    async cost(event, trigger, player) {
      event.result = await player.chooseCard(`${get.translation(trigger.player)}\u7684${trigger.judgestr || ""}\u5224\u5B9A\u4E3A${get.translation(trigger.player.judging[0])}\uFF0C${get.prompt(event.skill)}`, "hes", (card) => {
        const player2 = get.player();
        if (get.color(card) !== "black") {
          return false;
        }
        const mod2 = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
        if (mod2 != "unchanged") {
          return mod2;
        }
        const mod = game.checkMod(card, player2, "unchanged", "cardRespondable", player2);
        if (mod != "unchanged") {
          return mod;
        }
        return true;
      }).set("ai", (card) => {
        const trigger2 = get.event().getTrigger();
        const { player: player2, judging } = get.event();
        const result = trigger2.judge(card) - trigger2.judge(judging);
        const attitude = get.attitude(player2, trigger2.player);
        let val = get.value(card);
        if (get.subtype(card) == "equip2") {
          val /= 2;
        } else {
          val /= 6;
        }
        if (attitude == 0 || result == 0) {
          return 0;
        }
        if (attitude > 0) {
          return result - val;
        }
        return -result - val;
      }).set("judging", trigger.player.judging[0]).forResult();
    },
    popup: false,
    async content(event, trigger, player) {
      const next = player.respond(event.cards, event.name, "highlight", "noOrdering");
      await next;
      const { cards: cards2 } = next;
      if (cards2 == null ? void 0 : cards2.length) {
        player.$gain2(trigger.player.judging[0]);
        await player.gain(trigger.player.judging[0]);
        trigger.player.judging[0] = cards2[0];
        trigger.orderingCards.addArray(cards2);
        game.log(trigger.player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", cards2);
        await game.delay(2);
      }
    },
    ai: {
      rejudge: true,
      tag: { rejudge: 1 }
    }
  },
  // 蛊惑（guhuo）技能错误，请勿引用
  /*
  guhuo:{
  	enable:'phaseUse',
  	usable:1,
  	audio:2,
  	filter:function(event,player){
  		return player.countCards('hs')>0
  	},
  	chooseButton:{
  		dialog:function(){
  			const list=['sha','tao','jiu','taoyuan','wugu','juedou','huogong','jiedao','tiesuo','guohe','shunshou','wuzhong','wanjian','nanman'];
  			for(let i=0;i<list.length;i++){
  				if(i<3){
  					list[i]=['基本','',list[i]];
  				}
  				else{
  					list[i]=['锦囊','',list[i]];
  				}
  			}
  			return ui.create.dialog([list,'vcard']);
  		},
  		filter:function(button,player){
  			return lib.filter.filterCard({name:button.link[2]},player,_status.event.getParent());
  		},
  		check:function(button){
  			const player=_status.event.player;
  			if(player.countCards('h','wuzhong')){
  				if(player.hp==1&&player.countCards('h','tao')){
  					return button.link=='tao'?1:0;
  				}
  				return button.link=='wuzhong'?1:0;
  			}
  			if(player.hp<player.maxHp){
  				if(player.countCards('h','tao')){
  					return button.link=='tao'?1:0;
  				}
  			}
  		},
  		backup:function(links,player){
  			return {
  				filterCard:true,
  				selectCard:-1,
  				audio:2,
  				popname:true,
  				viewAs:{name:links[0][2]},
  			}
  		},
  		prompt:function(links,player){
  			return '将全部手牌当'+get.translation(links[0][2])+'使用';
  		}
  	},
  	ai:{
  		order:1,
  		result:{
  			player:function(player){
  				const cards=player.getCards('h');
  				let num=0;
  				if(cards.length>=3&&player.hp>=3) return 0;
  				for(let i=0;i<cards.length;i++){
  					num+=Math.max(0,get.value(cards[i],player,'raw'));
  				}
  				num/=cards.length;
  				num*=Math.min(cards.length,player.hp);
  				return 12-num;
  			}
  		},
  		threaten:1.6,
  	}
  },
  */
  huangtian: {
    audio: "huangtian2",
    audioname: ["zhangjiao", "re_zhangjiao"],
    audioname2: {
      pe_jun_zhangjiao: ["xinhuangtian2_re_zhangjiao1.mp3", "xinhuangtian2_re_zhangjiao2.mp3"]
    },
    global: "huangtian2",
    zhuSkill: true
  },
  huangtian2: {
    audio: 2,
    enable: "phaseUse",
    discard: false,
    lose: false,
    delay: false,
    line: true,
    prepare(cards2, player, targets) {
      targets[0].logSkill("huangtian");
    },
    prompt() {
      const player = _status.event.player;
      const list = game.filterPlayer(function(target) {
        return target != player && target.hasZhuSkill("huangtian", player);
      });
      let str = "\u5C06\u4E00\u5F20\u3010\u95EA\u3011\u6216\u3010\u95EA\u7535\u3011\u4EA4\u7ED9" + get.translation(list);
      if (list.length > 1) {
        str += "\u4E2D\u7684\u4E00\u4EBA";
      }
      return str;
    },
    filter(event, player) {
      if (player.group != "qun") {
        return false;
      }
      if (player.countCards("h", "shan") + player.countCards("h", "shandian") == 0) {
        return 0;
      }
      return game.hasPlayer(function(target) {
        return target != player && target.hasZhuSkill("huangtian", player) && !target.hasSkill("huangtian3");
      });
    },
    filterCard(card) {
      return card.name == "shan" || card.name == "shandian";
    },
    log: false,
    visible: true,
    filterTarget(card, player, target) {
      return target != player && target.hasZhuSkill("huangtian", player) && !target.hasSkill("huangtian3");
    },
    //usable:1,
    //forceaudio:true,
    async content(event, trigger, player) {
      await player.give(event.cards, event.target);
      event.target.addTempSkill("huangtian3", "phaseUseEnd");
    },
    ai: {
      expose: 0.3,
      order: 10,
      result: {
        target: 5
      }
    }
  },
  huangtian3: {},
  xinfu_guhuo: {
    audio: "guhuo_guess",
    derivation: ["chanyuan"],
    enable: ["chooseToUse", "chooseToRespond"],
    hiddenCard(player, name) {
      return lib.inpile.includes(name) && player.countCards("hs") > 0 && !player.hasSkill("guhuo_phase");
    },
    filter(event, player) {
      if (player.hasSkill("guhuo_phase")) {
        return false;
      }
      if (!player.countCards("hs")) {
        return false;
      }
      for (const i2 of lib.inpile) {
        const type = get.type(i2);
        if ((type == "basic" || type == "trick") && event.filterCard(get.autoViewAs({ name: i2 }, "unsure"), player, event)) {
          return true;
        }
        if (i2 == "sha") {
          for (const j of lib.inpile_nature) {
            if (event.filterCard(get.autoViewAs({ name: i2, nature: j }, "unsure"), player, event)) {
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
        for (const i2 of lib.inpile) {
          if (event.type != "phase") {
            if (!event.filterCard(get.autoViewAs({ name: i2 }, "unsure"), player, event)) {
              continue;
            }
          }
          const type = get.type(i2);
          if (type == "basic" || type == "trick") {
            list.push([type, "", i2]);
          }
          if (i2 == "sha") {
            for (const j of lib.inpile_nature) {
              if (event.type != "phase") {
                if (!event.filterCard(get.autoViewAs({ name: i2, nature: j }, "unsure"), player, event)) {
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
          return current != player && !current.hasSkill("chanyuan") && (get.realAttitude || get.attitude)(current, player) < 0;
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
              return current != player2 && !current.hasSkill("chanyuan") && (get.realAttitude || get.attitude)(current, player2) < 0;
            });
            const cardx = lib.skill.xinfu_guhuo_backup.viewAs;
            if (enemyNum) {
              if (card.name == cardx.name && (card.name != "sha" || get.is.sameNature(card, cardx))) {
                return 2 + Math.random() * 3;
              } else if (lib.skill.xinfu_guhuo_backup.aiUse < 0.5 && !player2.isDying()) {
                return 0;
              }
            }
            return 6 - get.value(card);
          },
          async precontent(event, trigger, player2) {
            player2.logSkill("xinfu_guhuo");
            player2.addTempSkill("guhuo_guess");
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
        if (!player.countCards("hs") || player.hasSkill("guhuo_phase")) {
          return false;
        }
      },
      threaten: 1.2,
      order: 8.1,
      result: { player: 1 }
    }
  },
  guhuo_guess: {
    audio: 2,
    trigger: {
      player: ["useCardBefore", "respondBefore"]
    },
    forced: true,
    silent: true,
    popup: false,
    firstDo: true,
    charlotte: true,
    filter(event, player) {
      return event.skill && (event.skill.indexOf("guhuo_") == 0 || event.skill.indexOf("xinfu_guhuo_") == 0);
    },
    async content(event, trigger, player) {
      player.addTempSkill("guhuo_phase");
      event.fake = false;
      event.betrayer = null;
      const [card] = trigger.cards;
      if (card.name != trigger.card.name || card.name == "sha" && !get.is.sameNature(trigger.card, card)) {
        event.fake = true;
      }
      player.popup(trigger.card.name, "metal");
      const next = player.lose(card, ui.ordering);
      next.relatedEvent = trigger;
      await next;
      trigger.throw = false;
      trigger.skill = "xinfu_guhuo_backup";
      game.log(player, "\u58F0\u660E", trigger.targets && trigger.targets.length ? "\u5BF9" : "", trigger.targets || "", trigger.name == "useCard" ? "\u4F7F\u7528" : "\u6253\u51FA", trigger.card);
      event.prompt = get.translation(player) + "\u58F0\u660E" + (trigger.targets && trigger.targets.length ? "\u5BF9" + get.translation(trigger.targets) : "") + (trigger.name == "useCard" ? "\u4F7F\u7528" : "\u6253\u51FA") + (get.translation(trigger.card.nature) || "") + get.translation(trigger.card.name) + "\uFF0C\u662F\u5426\u8D28\u7591\uFF1F";
      event.targets = game.filterPlayer(function(current) {
        return current != player && !current.hasSkill("chanyuan");
      }).sortBySeat(_status.currentPhase);
      game.broadcastAll(
        function(card2, player2) {
          _status.guhuoNode = card2.copy("thrown");
          if (lib.config.cardback_style != "default") {
            _status.guhuoNode.style.transitionProperty = "none";
            ui.refresh(_status.guhuoNode);
            _status.guhuoNode.classList.add("infohidden");
            ui.refresh(_status.guhuoNode);
            _status.guhuoNode.style.transitionProperty = "";
          } else {
            _status.guhuoNode.classList.add("infohidden");
          }
          _status.guhuoNode.style.transform = "perspective(600px) rotateY(180deg) translateX(0)";
          player2.$throwordered2(_status.guhuoNode);
        },
        trigger.cards[0],
        player
      );
      event.onEnd01 = function() {
        _status.guhuoNode.removeEventListener("webkitTransitionEnd", _status.event.onEnd01);
        setTimeout(function() {
          _status.guhuoNode.style.transition = "all ease-in 0.3s";
          _status.guhuoNode.style.transform = "perspective(600px) rotateY(270deg)";
          const onEnd = function() {
            _status.guhuoNode.classList.remove("infohidden");
            _status.guhuoNode.style.transition = "all 0s";
            ui.refresh(_status.guhuoNode);
            _status.guhuoNode.style.transform = "perspective(600px) rotateY(-90deg)";
            ui.refresh(_status.guhuoNode);
            _status.guhuoNode.style.transition = "";
            ui.refresh(_status.guhuoNode);
            _status.guhuoNode.style.transform = "";
            _status.guhuoNode.removeEventListener("webkitTransitionEnd", onEnd);
          };
          _status.guhuoNode.listenTransition(onEnd);
        }, 300);
      };
      for (const target of event.targets) {
        const { links } = await target.chooseButton([event.prompt, [["reguhuo_ally", "reguhuo_betray"], "vcard"]], true).set("ai", function(button) {
          const player2 = _status.event.player;
          const evt = _status.event.getParent("guhuo_guess"), evtx = evt.getTrigger();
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
          event.betrayer = target;
          break;
        } else {
          game.log(target, "#g\u4E0D\u8D28\u7591");
          target.popup("\u4E0D\u8D28\u7591", "wood");
        }
      }
      await game.delayx();
      game.broadcastAll(function(onEnd) {
        _status.event.onEnd01 = onEnd;
        if (_status.guhuoNode) {
          _status.guhuoNode.listenTransition(onEnd, 300);
        }
      }, event.onEnd01);
      await game.delay(2);
      if (!event.betrayer) {
        return;
      }
      if (event.fake) {
        event.betrayer.popup("\u8D28\u7591\u6B63\u786E", "wood");
        game.log(player, "\u58F0\u660E\u7684", trigger.card, "\u4F5C\u5E9F\u4E86");
        trigger.cancel();
        trigger.getParent().goto(0);
        trigger.line = false;
      } else {
        event.betrayer.popup("\u8D28\u7591\u9519\u8BEF", "fire");
        await event.betrayer.addSkills("chanyuan");
      }
      await game.delay(2);
      if (event.fake) {
        game.broadcastAll(() => ui.clear());
      }
    }
  },
  chanyuan: {
    init(player, skill) {
      if (player.hp == 1) {
        player.logSkill(skill);
      }
      player.addSkillBlocker(skill);
    },
    onremove(player, skill) {
      player.removeSkillBlocker(skill);
    },
    skillBlocker(skill, player) {
      return skill != "chanyuan" && skill != "rechanyuan" && !lib.skill[skill].charlotte && !lib.skill[skill].persevereSkill && player.hp == 1;
    },
    mark: true,
    intro: {
      content(storage, player, skill) {
        let str = "<li>\u9501\u5B9A\u6280\u3002\u4F60\u4E0D\u80FD\u4E8E\u3016\u86CA\u60D1\u3017\u7684\u7ED3\u7B97\u6D41\u7A0B\u4E2D\u8FDB\u884C\u8D28\u7591\u3002\u5F53\u4F60\u7684\u4F53\u529B\u503C\u4E3A1\u65F6\uFF0C\u4F60\u7684\u5176\u4ED6\u6280\u80FD\u5931\u6548\u3002";
        const list = player.getSkills(null, false, false).filter(function(i2) {
          return lib.skill.rechanyuan.skillBlocker(i2, player);
        });
        if (list.length) {
          str += "<br><li>\u5931\u6548\u6280\u80FD\uFF1A" + get.translation(list);
        }
        return str;
      }
    },
    audio: 2,
    trigger: { player: "changeHp" },
    filter(event, player) {
      if (event.changedHp == 0) {
        return false;
      }
      return player.hp == 1;
    },
    forced: true,
    async content(event, trigger, player) {
    }
  },
  guhuo_phase: {}
};
const translates = {
  re_yuanshao: "\u8881\u7ECD",
  re_lusu: "\u9C81\u8083",
  re_yuji: "\u4E8E\u5409",
  wangji: "\u738B\u57FA",
  kuailiangkuaiyue: "\u84AF\u826F\u84AF\u8D8A",
  sunliang: "\u5B59\u4EAE",
  yl_luzhi: "\u5362\u690D",
  xuyou: "\u8BB8\u6538",
  luji: "\u9646\u7EE9",
  wangping: "\u738B\u5E73",
  yanyan: "\u4E25\u989C",
  zhugezhan: "\u8BF8\u845B\u77BB",
  lukang: "\u9646\u6297",
  haozhao: "\u90DD\u662D",
  yl_yuanshu: "\u65B0\u6740\u8881\u672F",
  yl_yuanshu_prefix: "\u65B0\u6740",
  zhangxiu: "\u5F20\u7EE3",
  chendao: "\u9648\u5230",
  guanqiujian: "\u6BCC\u4E18\u4FED",
  zhoufei: "\u5468\u5983",
  nzry_jianxiang: "\u8350\u964D",
  nzry_jianxiang_info: "\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE4\u624B\u724C\u6570\u6700\u5C11\u7684\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002",
  nzry_shenshi: "\u5BA1\u65F6",
  nzry_shenshi_info: "\u8F6C\u6362\u6280\uFF0C\u9633\uFF1A\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u9664\u4F60\u5916\u624B\u724C\u6570\u6700\u591A\u7684\u89D2\u8272\uFF0C\u7136\u540E\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u82E5\u8BE5\u89D2\u8272\u56E0\u6B64\u6B7B\u4EA1\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20\u3002\u9634\uFF1A\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u8BE5\u89D2\u8272\u7684\u624B\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\uFF0C\u5F53\u524D\u89D2\u8272\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u6B64\u724C\u4ECD\u5728\u8BE5\u89D2\u8272\u7684\u624B\u724C\u533A\u6216\u88C5\u5907\u533A\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20\u3002",
  nzry_mingren: "\u660E\u4EFB",
  nzry_mingren_info: "\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5C06\u4E00\u5F20\u624B\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u4EFB\u201D\u3002\u2461\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u7528\u4E00\u5F20\u624B\u724C\u66FF\u6362\u201C\u4EFB\u201D\u3002",
  nzry_zhenliang: "\u8D1E\u826F",
  nzry_zhenliang_info: "\u8F6C\u6362\u6280\uFF0C\u9633\uFF1A\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\u7684\u724C\u5E76\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002\u9634\uFF1A\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u4F7F\u7528\u6216\u6253\u51FA\u7684\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u82E5\u6B64\u724C\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002",
  nzry_chenglve: "\u6210\u7565",
  nzry_chenglve_info: "\u8F6C\u6362\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u9633\uFF1A\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E24\u5F20\u624B\u724C\u3002\u9634\uFF1A\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u76F4\u5230\u672C\u56DE\u5408\u7ED3\u675F\uFF0C\u4F60\u4F7F\u7528\u4E0E\u5F03\u7F6E\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u3002",
  nzry_cunmu: "\u5BF8\u76EE",
  nzry_cunmu_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u6478\u724C\u65F6\uFF0C\u6539\u4E3A\u4ECE\u724C\u5806\u5E95\u6478\u724C\u3002",
  nzry_kuizhu: "\u6E83\u8BDB",
  nzry_kuizhu_info: "\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u4EE4\u81F3\u591AX\u540D\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002\u2461\u5BF9\u4EFB\u610F\u540D\u4F53\u529B\u503C\u4E4B\u548C\u4E3AX\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002\uFF08X\u4E3A\u4F60\u6B64\u9636\u6BB5\u5F03\u7F6E\u7684\u724C\u6570\uFF09",
  nzry_zhizheng: "\u63A3\u653F",
  rechezheng: "\u63A3\u653F",
  nzry_zhizheng_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u51FA\u724C\u9636\u6BB5\u5185\uFF0C\u5F53\u4F60\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u4E0D\u5305\u542B\u4F60\u7684\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u9632\u6B62\u6B64\u4F24\u5BB3\u3002\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u9636\u6BB5\u5185\u4F7F\u7528\u7684\u724C\u6570\u5C0F\u4E8E\u8FD9\u4E9B\u89D2\u8272\u7684\u6570\u91CF\uFF0C\u5219\u4F60\u5F03\u7F6E\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u7684\u4E00\u5F20\u724C\u3002",
  nzry_lijun1: "\u7ACB\u519B",
  nzry_lijun: "\u7ACB\u519B",
  nzry_lijun_info: "\u4E3B\u516C\u6280\uFF0C\u5176\u4ED6\u5434\u52BF\u529B\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5176\u4F7F\u7528\u3010\u6740\u3011\u7ED3\u7B97\u540E\uFF0C\u53EF\u4EE5\u5C06\u6B64\u3010\u6740\u3011\u5BF9\u5E94\u7684\u5B9E\u4F53\u724C\u4EA4\u7ED9\u4F60\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u4EE4\u5176\u6478\u4E00\u5F20\u724C\u4E14\u672C\u9636\u6BB5\u5185\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u3002",
  nzry_huaiju: "\u6000\u6A58",
  nzry_huaiju_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F973\u4E2A\u201C\u6A58\u201D\u6807\u8BB0\u3002\uFF08\u6709\u201C\u6A58\u201D\u7684\u89D2\u8272\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u9632\u6B62\u6B64\u4F24\u5BB3\uFF0C\u7136\u540E\u79FB\u53BB\u4E00\u4E2A\u201C\u6A58\u201D\uFF1B\u6709\u201C\u6A58\u201D\u7684\u89D2\u8272\u6478\u724C\u9636\u6BB5\u989D\u5916\u6478\u4E00\u5F20\u724C\uFF09",
  tachibana_effect: "\u6000\u6A58",
  nzry_yili: "\u9057\u793C",
  nzry_yili_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\u6216\u79FB\u53BB\u4E00\u4E2A\u201C\u6A58\u201D\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u83B7\u5F97\u4E00\u4E2A\u201C\u6A58\u201D\u3002",
  nzry_zhenglun: "\u6574\u8BBA",
  nzry_zhenglun_info: "\u82E5\u4F60\u6CA1\u6709\u201C\u6A58\u201D\uFF0C\u4F60\u53EF\u4EE5\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\u7136\u540E\u83B7\u5F97\u4E00\u4E2A\u201C\u6A58\u201D\u3002",
  nzry_feijun: "\u98DE\u519B",
  nzry_feijun_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u9009\u62E9\u4E00\u9879\uFF1A\u2488\u4EE4\u4E00\u540D\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u4EA4\u7ED9\u4F60\u4E00\u5F20\u724C\uFF1B\u2489\u4EE4\u4E00\u540D\u88C5\u5907\u533A\u91CC\u724C\u6570\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\u3002",
  nzry_binglve: "\u5175\u7565",
  nzry_binglve_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D1\u52A8\u201C\u98DE\u519B\u201D\u65F6\uFF0C\u82E5\u76EE\u6807\u4E0E\u4F60\u4E4B\u524D\u6307\u5B9A\u7684\u76EE\u6807\u5747\u4E0D\u76F8\u540C\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\u3002",
  nzry_juzhan: "\u62D2\u6218",
  nzry_juzhan_info: "\u8F6C\u6362\u6280\uFF0C\u9633\uFF1A\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u5BF9\u4F60\u4F7F\u7528\u724C\u3002\u9634\uFF1A\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u5BF9\u5176\u4F7F\u7528\u724C\u3002",
  liangyin: "\u826F\u59FB",
  liangyin_info: "\u5F53\u6709\u724C\u79FB\u81F3\u6E38\u620F\u5916\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u624B\u724C\u6570\u5927\u4E8E\u4F60\u7684\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C\uFF1B\u5F53\u6709\u724C\u4ECE\u6E38\u620F\u5916\u52A0\u5165\u4EFB\u610F\u89D2\u8272\u7684\u624B\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u624B\u724C\u6570\u5C0F\u4E8E\u4F60\u7684\u4E00\u540D\u89D2\u8272\u5F03\u7F6E\u4E00\u5F20\u724C\u3002",
  kongsheng: "\u7B9C\u58F0",
  kongsheng_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF1B\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u4F7F\u7528\u6B66\u5C06\u724C\u4E0A\u7684\u88C5\u5907\u724C\uFF0C\u5E76\u83B7\u5F97\u6B66\u5C06\u724C\u4E0A\u7684\u5176\u4ED6\u724C\u3002",
  kongsheng2: "\u7B9C\u58F0",
  kongsheng2_info: "",
  xinfu_zuilun: "\u7F6A\u8BBA",
  xinfu_zuilun_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u4E09\u5F20\u724C\uFF0C\u4F60\u6BCF\u6EE1\u8DB3\u4EE5\u4E0B\u4E00\u9879\u4FBF\u4FDD\u7559\u4E00\u5F20\uFF0C\u7136\u540E\u4EE5\u4EFB\u610F\u987A\u5E8F\u653E\u56DE\u5176\u4F59\u7684\u724C\uFF1A1.\u4F60\u4E8E\u6B64\u56DE\u5408\u5185\u9020\u6210\u8FC7\u4F24\u5BB3\uFF1B2.\u4F60\u4E8E\u6B64\u56DE\u5408\u5185\u672A\u5F03\u7F6E\u8FC7\u724C\uFF1B3.\u624B\u724C\u6570\u4E3A\u5168\u573A\u6700\u5C11\u3002\u82E5\u5747\u4E0D\u6EE1\u8DB3\uFF0C\u4F60\u4E0E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  xinfu_fuyin: "\u7236\u836B",
  xinfu_fuyin_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u6BCF\u56DE\u5408\u7B2C\u4E00\u6B21\u6210\u4E3A\u3010\u6740\u3011\u6216\u3010\u51B3\u6597\u3011\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5C0F\u4E8E\u7B49\u4E8E\u8BE5\u89D2\u8272\uFF0C\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\u3002",
  drlt_wanglie: "\u5F80\u70C8",
  drlt_wanglie_info: "\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u3002\u2461\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6B64\u724C\u4E0D\u80FD\u88AB\u54CD\u5E94\uFF0C\u7136\u540E\u4F60\u4E8E\u672C\u9636\u6BB5\u5185\u4E0D\u80FD\u518D\u4F7F\u7528\u724C\u3002",
  drlt_xiongluan: "\u96C4\u4E71",
  drlt_xiongluan_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5E9F\u9664\u4F60\u7684\u5224\u5B9A\u533A\u548C\u88C5\u5907\u533A\uFF0C\u7136\u540E\u6307\u5B9A\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF0C\u4F60\u5BF9\u5176\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\uFF0C\u5176\u4E0D\u80FD\u4F7F\u7528\u548C\u6253\u51FA\u624B\u724C\u3002",
  drlt_congjian: "\u4ECE\u8C0F",
  drlt_congjian_info: "\u5F53\u4F60\u6210\u4E3A\u9526\u56CA\u724C\u7684\u76EE\u6807\u65F6\uFF0C\u82E5\u6B64\u724C\u7684\u76EE\u6807\u6570\u5927\u4E8E1\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EA4\u7ED9\u5176\u4E2D\u4E00\u540D\u5176\u4ED6\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\uFF0C\u82E5\u4F60\u7ED9\u51FA\u7684\u662F\u88C5\u5907\u724C\uFF0C\u6539\u4E3A\u6478\u4E24\u5F20\u724C\u3002",
  drlt_yongsi: "\u5EB8\u8086",
  drlt_yongsi_info: "\u9501\u5B9A\u6280\uFF0C\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u6539\u4E3A\u6478X\u5F20\u724C\uFF08X\u4E3A\u5B58\u6D3B\u52BF\u529B\u6570\uFF09\uFF1B\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\uFF1A1.\u6CA1\u6709\u9020\u6210\u4F24\u5BB3\uFF0C\u5C06\u624B\u724C\u6478\u81F3\u5F53\u524D\u4F53\u529B\u503C\uFF1B2.\u9020\u6210\u7684\u4F24\u5BB3\u8D85\u8FC71\u70B9\uFF0C\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650\u6539\u4E3A\u5DF2\u635F\u5931\u4F53\u529B\u503C\u3002",
  drlt_weidi: "\u4F2A\u5E1D",
  weidi_tag: "\u4F2A\u5E1D",
  drlt_weidi_info: "\u4E3B\u516C\u6280\uFF0C\u5F03\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u624B\u724C\u6570\u5927\u4E8E\u624B\u724C\u4E0A\u9650\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u81F3\u591AX\u5F20\u624B\u724C\u5206\u522B\u4EA4\u7ED9\u7B49\u91CF\u7684\u5176\u4ED6\u7FA4\u96C4\u89D2\u8272\uFF08X\u4E3A\u4F60\u7684\u624B\u724C\u6570\u4E0E\u624B\u724C\u4E0A\u9650\u4E4B\u5DEE\uFF09\u3002",
  drlt_qianjie: "\u8C26\u8282",
  drlt_qianjie_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u6A2A\u7F6E\u65F6\uFF0C\u53D6\u6D88\u4E4B\u3002\u4F60\u4E0D\u80FD\u6210\u4E3A\u5EF6\u65F6\u7C7B\u9526\u56CA\u7684\u76EE\u6807\u3002\u4F60\u4E0D\u80FD\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\u7684\u76EE\u6807\u3002",
  drlt_jueyan: "\u51B3\u5830",
  drlt_jueyan_info: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5E9F\u9664\u4E00\u79CD\u88C5\u5907\u680F\uFF0C\u7136\u540E\u6267\u884C\u5BF9\u5E94\u4E00\u9879\uFF1A\u6B66\u5668\u680F\uFF0C\u4F60\u672C\u56DE\u5408\u5185\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+3\u4E14\u672C\u5C40\u6E38\u620F\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\uFF1B\u9632\u5177\u680F\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\uFF0C\u4E14\u672C\u5C40\u6E38\u620F\u624B\u724C\u4E0A\u9650+3\uFF1B\u5750\u9A91\u680F\uFF0C\u4F60\u672C\u5C40\u6E38\u620F\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\uFF1B\u5B9D\u7269\u680F\uFF0C\u4F60\u83B7\u5F97${get.poptip("rejizhi")}\u3002\u7136\u540E\u4FEE\u6539\u3016\u51B3\u5830\u3017\u3002`,
  drlt_jueyan_rewrite: "\u51B3\u5830\xB7\u6539",
  drlt_jueyan_rewrite_info: `\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5E9F\u9664\u4E00\u79CD\u88C5\u5907\u680F\uFF0C\u7136\u540E\u6267\u884C\u5BF9\u5E94\u4E00\u9879\uFF1A\u6B66\u5668\u680F\uFF0C\u4F60\u672C\u56DE\u5408\u5185\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+3\uFF1B\u9632\u5177\u680F\uFF0C\u4F60\u6478\u4E09\u5F20\u724C\uFF0C\u4E14\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+3\uFF1B\u5750\u9A91\u680F\uFF0C\u4F60\u672C\u56DE\u5408\u5185\u4F7F\u7528\u724C\u65E0\u8DDD\u79BB\u9650\u5236\uFF1B\u5B9D\u7269\u680F\uFF0C\u4F60\u83B7\u5F97${get.poptip("rejizhi")}\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002`,
  drlt_poshi: "\u7834\u52BF",
  drlt_poshi_info: `\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u88C5\u5907\u680F\u5747\u5DF2\u88AB\u5E9F\u9664\u6216\u4F53\u529B\u503C\u4E3A1\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u5931\u53BB\u3016\u51B3\u5830\u3017\u5E76\u83B7\u5F97${get.poptip("drlt_huairou")}\u3002`,
  drlt_huairou: "\u6000\u67D4",
  drlt_huairou_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u91CD\u94F8\u88C5\u5907\u724C\u3002",
  drlt_zhengu: "\u9547\u9AA8",
  drlt_zhengu_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u7684\u56DE\u5408\u7ED3\u675F\u65F6\u548C\u8BE5\u89D2\u8272\u7684\u4E0B\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u5176\u5C06\u624B\u724C\u6478\u81F3\u6216\u5F03\u81F3X\u5F20\u3002\uFF08X\u4E3A\u4F60\u7684\u624B\u724C\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09",
  drlt_zhenrong: "\u5F81\u8363",
  drlt_zhenrong_info: "\u5F53\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u5176\u624B\u724C\u6BD4\u4F60\u591A\uFF0C\u4F60\u53EF\u4EE5\u5C06\u5176\u4E00\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u8363\u201D\u3002",
  drlt_hongju: "\u9E3F\u4E3E",
  drlt_hongju_info: `\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u201C\u8363\u201D\u7684\u6570\u91CF\u5927\u4E8E\u6216\u7B49\u4E8E3\u4E14\u573A\u4E0A\u6709\u89D2\u8272\u6B7B\u4EA1\uFF0C\u5219\u4F60\u53EF\u4EE5\u7528\u4EFB\u610F\u5F20\u624B\u724C\u66FF\u6362\u7B49\u91CF\u7684\u201C\u8363\u201D\uFF0C\u7136\u540E\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u83B7\u5F97${get.poptip("drlt_qingce")}\u3002`,
  drlt_qingce: "\u6E05\u4FA7",
  drlt_qingce_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u4E00\u5F20\u201C\u8363\u201D\uFF0C\u7136\u540E\u5F03\u7F6E\u4E00\u540D\u89D2\u8272\u88C5\u5907\u533A\u6216\u5224\u5B9A\u533A\u5185\u7684\u4E00\u5F20\u724C\u3002",
  zhengrong: "\u5F81\u8363",
  hongju: "\u9E3F\u4E3E",
  qingce: "\u6E05\u4FA7",
  qingce_backup: "\u6E05\u4FA7",
  zhengrong_info: "\u5F53\u4F60\u4F7F\u7528\u5E26\u6709\u300C\u4F24\u5BB3\u300D\u6807\u7B7E\u7684\u57FA\u672C\u724C\u6216\u9526\u56CA\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u540D\u624B\u724C\u6570\u4E0D\u5C0F\u4E8E\u4F60\u7684\u76EE\u6807\u89D2\u8272\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u300C\u8363\u300D\u3002",
  hongju_info: `\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u6B66\u5C06\u724C\u4E0A\u300C\u8363\u300D\u7684\u6570\u91CF\u4E0D\u5C0F\u4E8E3\uFF0C\u5219\u4F60\u89E6\u53D1\u6B64\u6280\u80FD\u3002\u4F60\u53EF\u4EE5\u7528\u4EFB\u610F\u6570\u91CF\u7684\u624B\u724C\u4EA4\u6362\u7B49\u91CF\u7684\u300C\u8363\u300D\u3002\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u83B7\u5F97\u6280\u80FD${get.poptip("qingce")}\u3002`,
  qingce_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u5F20\u300C\u8363\u300D\u5E76\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u3002",
  jianchu: "\u97AC\u51FA",
  jianchu_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\uFF0C\u82E5\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u724C\u4E3A\u88C5\u5907\u724C\uFF0C\u6B64\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u3010\u95EA\u3011\u54CD\u5E94\uFF0C\u82E5\u4E0D\u4E3A\u88C5\u5907\u724C\uFF0C\u8BE5\u89D2\u8272\u83B7\u5F97\u6B64\u3010\u6740\u3011\u3002",
  redimeng: "\u7F14\u76DF",
  redimeng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6EX\u5F20\u724C\u9009\u62E9\u4E24\u540D\u5176\u4ED6\u89D2\u8272\uFF08X\u4E3A\u8FD9\u4E24\u540D\u89D2\u8272\u7684\u624B\u724C\u5DEE\uFF09\uFF0C\u4F60\u6DF7\u5408\u4ED6\u4EEC\u7684\u624B\u724C\uFF0C\u7136\u540E\u4EE4\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u5176\u4E2D\u7684\u4E00\u5F20\u724C\uFF0C\u5E76\u4EE4\u53E6\u4E00\u540D\u89D2\u8272\u83B7\u5F97\u5176\u4E2D\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u91CD\u590D\u6B64\u6D41\u7A0B\uFF0C\u76F4\u5230\u8FD9\u4E9B\u724C\u5747\u88AB\u83B7\u5F97\u4E3A\u6B62\u3002",
  reluanji: "\u4E71\u51FB",
  reluanji_info: "\u4F60\u53EF\u4EE5\u5C06\u4E24\u5F20\u4E0E\u4F60\u672C\u56DE\u5408\u4EE5\u6B64\u6CD5\u8F6C\u5316\u7684\u82B1\u8272\u5747\u4E0D\u76F8\u540C\u7684\u624B\u724C\u5F53\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u4F7F\u7528\uFF0C\u7136\u540E\u5F53\u4E00\u540D\u89D2\u8272\u56E0\u54CD\u5E94\u6B64\u724C\u800C\u6253\u51FA\u3010\u95EA\u3011\u65F6\uFF0C\u8BE5\u89D2\u8272\u6478\u4E00\u5F20\u724C\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u7684\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u5219\u4F60\u53EF\u4EE5\u5728\u6B64\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\u6478X\u5F20\u724C\u3002(X\u4E3A\u6B64\u724C\u7684\u76EE\u6807\u6570)",
  xintianxiang: "\u5929\u9999",
  xintianxiang2: "\u5929\u9999",
  xintianxiang3: "\u5929\u9999",
  xintianxiang4: "\u5929\u9999",
  xintianxiang_bg: "\u9999",
  xintianxiang_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u2665\u724C\uFF0C\u5C06\u6B64\u4F24\u5BB3\u8F6C\u79FB\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u4E00\u9879\uFF1A\u4EE4\u8BE5\u89D2\u8272\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\uFF1B\u6216\u9632\u6B62\u5176\u9020\u6210\u4E0E\u53D7\u5230\u7684\u6240\u6709\u4F24\u5BB3\uFF0C\u4E14\u6B64\u6280\u80FD\u5931\u6548\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\u3002",
  xinshensu: "\u795E\u901F",
  xinshensu_info: "\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u81F3\u4E09\u9879\uFF1A1. \u8DF3\u8FC7\u5224\u5B9A\u9636\u6BB5\u548C\u6478\u724C\u9636\u6BB5\uFF1B2. \u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u5E76\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\uFF1B3. \u8DF3\u8FC7\u5F03\u724C\u9636\u6BB5\u5E76\u5C06\u4F60\u7684\u6B66\u5C06\u724C\u7FFB\u9762\u3002\u4F60\u6BCF\u9009\u62E9\u4E00\u9879\uFF0C\u89C6\u4E3A\u4F60\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u6CA1\u6709\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\u3002",
  yinghun: "\u82F1\u9B42",
  yinghun_info: "\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6267\u884C\u4E00\u9879\uFF1A\u6478X\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E00\u5F20\u724C\uFF1B\u6216\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\u3002",
  gzyinghun: "\u82F1\u9B42",
  gzyinghun_info: "\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6267\u884C\u4E00\u9879\uFF1A\u6478X\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E00\u5F20\u724C\uFF1B\u6216\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6EX\u5F20\u724C\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\u3002",
  tiaoxin: "\u6311\u8845",
  zhiji: "\u5FD7\u7EE7",
  zhiji_draw: "\u6478\u724C",
  zhiji_recover: "\u56DE\u8840",
  xiangle: "\u4EAB\u4E50",
  fangquan: "\u653E\u6743",
  ruoyu: "\u82E5\u611A",
  qiaobian: "\u5DE7\u53D8",
  tuntian: "\u5C6F\u7530",
  tuntian_bg: "\u7530",
  zaoxian: "\u51FF\u9669",
  jixi: "\u6025\u88AD",
  jiang: "\u6FC0\u6602",
  hunzi: "\u9B42\u59FF",
  zhiba: "\u5236\u9738",
  zhiba2: "\u5236\u9738",
  zhijian: "\u76F4\u8C0F",
  guzheng: "\u56FA\u653F",
  beige: "\u60B2\u6B4C",
  duanchang: "\u65AD\u80A0",
  // fushen:'附身',
  huashen: "\u5316\u8EAB",
  xinsheng: "\u65B0\u751F",
  qimou: "\u5947\u8C0B",
  xinqiangxi: "\u5F3A\u88AD",
  xinjushou: "\u636E\u5B88",
  xinjiewei: "\u89E3\u56F4",
  retianxiang: "\u5929\u9999",
  retianxiang_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u7EA2\u6843\u624B\u724C\uFF0C\u9632\u6B62\u6B64\u6B21\u4F24\u5BB3\u5E76\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u4EE4\u5176\u53D7\u5230\u4F24\u5BB3\u6765\u6E90\u5BF9\u5176\u9020\u6210\u76841\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u5DF2\u635F\u5931\u4F53\u529B\u503C\u4E14\u81F3\u591A\u4E3A5\uFF09\uFF1B2.\u4EE4\u5176\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F97\u4F60\u5F03\u7F6E\u7684\u724C\u3002",
  xinjiewei_info: "\u4F60\u53EF\u4EE5\u5C06\u88C5\u5907\u533A\u91CC\u7684\u724C\u5F53\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528\uFF1B\u5F53\u4F60\u7684\u6B66\u5C06\u724C\u4ECE\u80CC\u9762\u7FFB\u81F3\u6B63\u9762\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u3002",
  xinjushou_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u7FFB\u9762\u5E76\u6478\u56DB\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u4EE5\u6B64\u6CD5\u5F03\u7F6E\u7684\u662F\u88C5\u5907\u724C\uFF0C\u5219\u4F60\u6539\u4E3A\u4F7F\u7528\u4E4B\u3002",
  jixi_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u4E00\u5F20\u201C\u7530\u201D\u5F53\u4F5C\u3010\u987A\u624B\u7275\u7F8A\u3011\u4F7F\u7528\u3002",
  xinqiangxi_info: "\u51FA\u724C\u9636\u6BB5\u5404\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1. \u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u5BF9\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B2. \u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\u5E76\u5BF9\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  qimou_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB\u4EFB\u610F\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF0C\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB\u65F6-X\uFF0C\u4E14\u4F60\u53EF\u4EE5\u591A\u4F7F\u7528X\u5F20\u3010\u6740\u3011\uFF08X\u4E3A\u4F60\u5931\u53BB\u7684\u4F53\u529B\u503C\uFF09\u3002",
  tiaoxin_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6307\u5B9A\u4E00\u540D\u653B\u51FB\u8303\u56F4\u5185\u5305\u542B\u4F60\u7684\u89D2\u8272\uFF0C\u8BE5\u89D2\u8272\u9700\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u5426\u5219\u4F60\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\u3002",
  zhiji_info: `\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u6CA1\u6709\u624B\u724C\uFF0C\u4F60\u987B\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u5E76\u83B7\u5F97\u6280\u80FD${get.poptip("reguanxing")}\u3002`,
  xiangle_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u6210\u4E3A\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u8BE5\u89D2\u8272\u9700\u5F03\u7F6E\u4E00\u5F20\u57FA\u672C\u724C\uFF0C\u5426\u5219\u6B64\u3010\u6740\u3011\u5BF9\u4F60\u65E0\u6548\u3002",
  fangquan_info: "\u4F60\u53EF\u8DF3\u8FC7\u4F60\u7684\u51FA\u724C\u9636\u6BB5\uFF0C\u82E5\u5982\u6B64\u505A\uFF0C\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408\u3002",
  ruoyu_info: `\u4E3B\u516C\u6280\uFF0C\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u662F\u5168\u573A\u6700\u5C11\u7684(\u6216\u4E4B\u4E00)\uFF0C\u4F60\u987B\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u7136\u540E\u83B7\u5F97\u6280\u80FD${get.poptip("rejijiang")}\u3002`,
  qiaobian_info: "\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u624B\u724C\u5E76\u8DF3\u8FC7\u81EA\u5DF1\u7684\u4E00\u4E2A\u9636\u6BB5\uFF08\u51C6\u5907\u9636\u6BB5\u548C\u7ED3\u675F\u9636\u6BB5\u9664\u5916\uFF09\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u8DF3\u8FC7\u4E86\u6478\u724C\u9636\u6BB5\uFF0C\u5219\u4F60\u53EF\u4EE5\u83B7\u5F97\u81F3\u591A\u4E24\u540D\u5176\u4ED6\u89D2\u8272\u7684\u5404\u4E00\u5F20\u624B\u724C\uFF1B\u82E5\u4F60\u4EE5\u6B64\u6CD5\u8DF3\u8FC7\u4E86\u51FA\u724C\u9636\u6BB5\uFF0C\u5219\u4F60\u53EF\u4EE5\u79FB\u52A8\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u3002",
  tuntian_info: "\u2460\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u5931\u53BB\u724C\u540E\uFF0C\u4F60\u53EF\u4EE5\u5224\u5B9A\u3002\u82E5\u5224\u5B9A\u7ED3\u679C\u4E0D\u4E3A\u2665\uFF0C\u5219\u4F60\u5C06\u6B64\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u7530\u201D\u3002\u2461\u4F60\u8BA1\u7B97\u4E0E\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB\u65F6-X\uFF08X\u4E3A\u4F60\u6B66\u5C06\u724C\u4E0A\u201C\u7530\u201D\u7684\u6570\u76EE\uFF09\u3002",
  zaoxian_info: `\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u6B66\u5C06\u724C\u4E0A\u81F3\u5C11\u62E5\u6709\u4E09\u5F20\u201C\u7530\u201D\uFF0C\u5219\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u5E76\u83B7\u5F97\u6280\u80FD${get.poptip("jixi")}\u3002`,
  jiang_info: "\u6BCF\u5F53\u4F60\u4F7F\u7528\uFF08\u6307\u5B9A\u76EE\u6807\u540E\uFF09\u6216\u88AB\u4F7F\u7528\uFF08\u6210\u4E3A\u76EE\u6807\u540E\uFF09\u4E00\u5F20\u3010\u51B3\u6597\u3011\u6216\u7EA2\u8272\u7684\u3010\u6740\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002",
  hunzi_info: `\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u4E3A1\uFF0C\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u5E76\u83B7\u5F97\u6280\u80FD${get.poptip("reyingzi")}\u548C${get.poptip("gzyinghun")}\u3002`,
  zhiba_info: "\u4E3B\u516C\u6280\uFF0C\u5176\u4ED6\u5434\u52BF\u529B\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5176\u53EF\u4E0E\u4F60\u8FDB\u884C\u4E00\u6B21\u62FC\u70B9\u3002\u82E5\u8BE5\u89D2\u8272\u6CA1\u8D62\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u53CC\u65B9\u62FC\u70B9\u7684\u724C\u3002\u82E5\u4F60\u5DF2\u53D1\u52A8\u8FC7\u3016\u9B42\u59FF\u3017\uFF0C\u4F60\u53EF\u4EE5\u62D2\u7EDD\u6B64\u62FC\u70B9\u3002",
  zhijian_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u4E2D\u7684\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\u91CC\uFF08\u4E0D\u5F97\u66FF\u6362\u539F\u88C5\u5907\uFF09\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002",
  guzheng_info: "\u5176\u4ED6\u89D2\u8272\u7684\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u83B7\u5F97\u672C\u9636\u6BB5\u5185\u8FDB\u5165\u5F03\u724C\u5806\u7684\u724C\u4E2D\u7684\u4E00\u5F20\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u5176\u4F59\u7684\u724C\u3002",
  beige_info: "\u5F53\u6709\u89D2\u8272\u53D7\u5230\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F03\u4E00\u5F20\u724C\uFF0C\u5E76\u4EE4\u5176\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\uFF1A\u2665\u8BE5\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u2666\uFE0E\u8BE5\u89D2\u8272\u6478\u4E24\u5F20\u724C\uFF1B\u2663\u4F24\u5BB3\u6765\u6E90\u5F03\u4E24\u5F20\u724C\uFF1B\u2660\u4F24\u5BB3\u6765\u6E90\u5C06\u5176\u6B66\u5C06\u724C\u7FFB\u9762\u3002",
  duanchang_info: "\u9501\u5B9A\u6280\uFF0C\u6740\u6B7B\u4F60\u7684\u89D2\u8272\u5931\u53BB\u5F53\u524D\u7684\u6240\u6709\u6280\u80FD\u3002",
  // fushen_info:'回合开始前，你可以选择与任意一名角色交换控制权，该角色可选择在下一个回合开始前与你换回。',
  huashen_info: "\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u968F\u673A\u5C06\u6B66\u5C06\u724C\u5806\u4E2D\u7684\u4E24\u5F20\u724C\u6263\u7F6E\u4E8E\u6B66\u5C06\u724C\u4E0A\uFF08\u5747\u79F0\u4E3A\u201C\u5316\u8EAB\u724C\u201D\uFF09\uFF0C\u9009\u62E9\u5E76\u4EAE\u51FA\u4E00\u5F20\u201C\u5316\u8EAB\u724C\u201D\u5E76\u58F0\u660E\u8BE5\u6B66\u5C06\u724C\u4E0A\u7684\u4E00\u4E2A\u6280\u80FD\uFF0C\u4F60\u62E5\u6709\u8BE5\u6280\u80FD\u4E14\u540C\u65F6\u5C06\u6027\u522B\u548C\u52BF\u529B\u5C5E\u6027\u53D8\u6210\u4E0E\u8BE5\u6B66\u5C06\u76F8\u540C\u76F4\u5230\u8BE5\u5316\u8EAB\u88AB\u66FF\u6362\uFF08\u4F60\u4E0D\u53EF\u58F0\u660E\u9650\u5B9A\u6280\u3001\u89C9\u9192\u6280\u3001\u9690\u533F\u6280\u3001\u4F7F\u547D\u6280\u3001\u4E3B\u516C\u6280\u7B49\u7279\u6B8A\u6280\u80FD\uFF09\u3002\u2461\u56DE\u5408\u5F00\u59CB\u65F6\u6216\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u91CD\u65B0\u53EF\u4EE5\u9009\u62E9\u4E00\u5F20\u201C\u5316\u8EAB\u724C\u201D\u5E76\u58F0\u660E\u8BE5\u6B66\u5C06\u724C\u4E0A\u7684\u4E00\u4E2A\u6280\u80FD\u3002",
  xinsheng_info: "\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u4E00\u5F20\u201C\u5316\u8EAB\u724C\u201D\u3002",
  jiangwei: "\u59DC\u7EF4",
  liushan: "\u5218\u7985",
  zhanghe: "\u5F20\u90C3",
  dengai: "\u9093\u827E",
  sunce: "\u5B59\u7B56",
  zhangzhang: "\u5F20\u662D\u5F20\u7EAE",
  caiwenji: "\u8521\u7430",
  zuoci: "\u5DE6\u6148",
  zhurong: "\u795D\u878D",
  menghuo: "\u5B5F\u83B7",
  caopi: "\u66F9\u4E15",
  re_xuhuang: "\u5F90\u6643",
  lusu: "\u65E7\u9C81\u8083",
  lusu_prefix: "\u65E7",
  sunjian: "\u5B59\u575A",
  dongzhuo: "\u8463\u5353",
  jiaxu: "\u8D3E\u8BE9",
  huoshou: "\u7978\u9996",
  huoshou1: "\u7978\u9996",
  huoshou2: "\u7978\u9996",
  zaiqi: "\u518D\u8D77",
  zaiqixx: "\u518D\u8D77",
  juxiang: "\u5DE8\u8C61",
  juxiang1: "\u5DE8\u8C61",
  juxiang2: "\u5DE8\u8C61",
  lieren: "\u70C8\u5203",
  xingshang: "\u884C\u6B87",
  fangzhu: "\u653E\u9010",
  songwei: "\u9882\u5A01",
  songwei2: "\u9882\u5A01",
  duanliang: "\u65AD\u7CAE",
  duanliang1: "\u65AD\u7CAE",
  haoshi: "\u597D\u65BD",
  dimeng: "\u7F14\u76DF",
  jiuchi: "\u9152\u6C60",
  roulin: "\u8089\u6797",
  benghuai: "\u5D29\u574F",
  baonue: "\u66B4\u8650",
  baonue2: "\u66B4\u8650",
  baonue_hp: "\u4F53\u529B",
  baonue_maxHp: "\u4F53\u529B\u4E0A\u9650",
  luanwu: "\u4E71\u6B66",
  wansha: "\u5B8C\u6740",
  weimu: "\u5E37\u5E55",
  jiezi: "\u622A\u8F8E",
  jiezi_info: "\u9501\u5B9A\u6280\uFF0C\u5176\u4ED6\u89D2\u8272\u8DF3\u8FC7\u6478\u724C\u9636\u6BB5\u540E\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  huoshou_info: "\u9501\u5B9A\u6280\uFF0C\u3010\u5357\u86EE\u5165\u4FB5\u3011\u5BF9\u4F60\u65E0\u6548\uFF1B\u4F60\u89C6\u4E3A\u6240\u6709\u3010\u5357\u86EE\u5165\u4FB5\u3011\u7684\u4F24\u5BB3\u6765\u6E90\u3002",
  zaiqi_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u5219\u4F60\u53EF\u4EE5\u6539\u4E3A\u4EAE\u51FA\u724C\u5806\u9876\u7684X\u5F20\u724C\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\uFF0C\u5E76\u56DE\u590DX\u70B9\u4F53\u529B\uFF08X\u4E3A\u5176\u4E2D\u2665\u724C\u7684\u6570\u76EE\uFF09\u3002\u7136\u540E\u4F60\u5C06\u8FD9\u4E9B\u2665\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u5E76\u83B7\u5F97\u5176\u4F59\u7684\u724C\u3002",
  zaiqixx_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u5219\u4F60\u53EF\u4EE5\u6539\u4E3A\u4EAE\u51FA\u724C\u5806\u9876\u7684X\u5F20\u724C\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C+1\uFF09\uFF0C\u5E76\u56DE\u590DX\u70B9\u4F53\u529B\uFF08X\u4E3A\u5176\u4E2D\u2665\u724C\u7684\u6570\u76EE\uFF09\u3002\u7136\u540E\u4F60\u5C06\u8FD9\u4E9B\u2665\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF0C\u5E76\u83B7\u5F97\u5176\u4F59\u7684\u724C\u3002",
  juxiang_info: "\u9501\u5B9A\u6280\u3002\u2460\u3010\u5357\u86EE\u5165\u4FB5\u3011\u5BF9\u4F60\u65E0\u6548\u3002\u2461\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u7684\u3010\u5357\u86EE\u5165\u4FB5\u3011\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u83B7\u5F97\u6B64\u724C\u5BF9\u5E94\u7684\u6240\u6709\u5B9E\u4F53\u724C\u3002",
  lieren_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u53EF\u4E0E\u53D7\u5230\u8BE5\u4F24\u5BB3\u7684\u89D2\u8272\u8FDB\u884C\u62FC\u70B9\uFF1B\u82E5\u4F60\u8D62\uFF0C\u4F60\u83B7\u5F97\u5BF9\u65B9\u7684\u4E00\u5F20\u724C\u3002",
  xingshang_info: "\u5F53\u6709\u89D2\u8272\u6B7B\u4EA1\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u8BE5\u89D2\u8272\u7684\u6240\u6709\u724C\u3002",
  fangzhu_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\u3002",
  songwei_info: "\u4E3B\u516C\u6280\uFF0C\u5176\u4ED6\u9B4F\u52BF\u529B\u7684\u89D2\u8272\u7684\u5224\u5B9A\u724C\u7ED3\u679C\u4E3A\u9ED1\u8272\u4E14\u751F\u6548\u540E\uFF0C\u5176\u53EF\u4EE5\u4EE4\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  duanliang_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u57FA\u672C\u724C\u6216\u88C5\u5907\u724C\u5F53\u505A\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u4F7F\u7528\uFF1B\u82E5\u4E00\u540D\u89D2\u8272\u7684\u624B\u724C\u6570\u5927\u4E8E\u6216\u7B49\u4E8E\u4F60\u7684\u624B\u724C\u6570\uFF0C\u5219\u4F60\u5BF9\u5176\u4F7F\u7528\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u6CA1\u6709\u8DDD\u79BB\u9650\u5236\u3002",
  haoshi_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u989D\u5916\u6478\u4E24\u5F20\u724C\u3002\u82E5\u6B64\u65F6\u4F60\u7684\u624B\u724C\u6570\u591A\u4E8E\u4E94\u5F20\uFF0C\u4F60\u987B\u5C06\u4E00\u534A(\u5411\u4E0B\u53D6\u6574)\u7684\u624B\u724C\u4EA4\u7ED9\u573A\u4E0A\u9664\u4F60\u5916\u624B\u724C\u6570\u6700\u5C11\u7684\u4E00\u540D\u89D2\u8272\u3002",
  dimeng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u5176\u4ED6\u4E24\u540D\u89D2\u8272\uFF0C\u4F60\u5F03\u7F6E\u7B49\u540C\u4E8E\u8FD9\u4E24\u540D\u89D2\u8272\u624B\u724C\u6570\u91CF\u4E4B\u5DEE\u7684\u724C\uFF0C\u7136\u540E\u4EA4\u6362\u4ED6\u4EEC\u7684\u624B\u724C\u3002",
  yinghun_old_info: "\u51C6\u5907\u9636\u6BB5\uFF0C\u82E5\u4F60\u5DF2\u53D7\u4F24\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6267\u884C\u4E0B\u5217\u4E24\u9879\u4E2D\u7684\u4E00\u9879\uFF1A 1.\u6478X\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u4E00\u5F20\u724C\u3002 2.\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5F03X\u5F20\u724C\u3002 \uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09",
  jiuchi_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u2660\u624B\u724C\u5F53\u4F5C\u3010\u9152\u3011\u4F7F\u7528\u3002",
  roulin_info: "\u9501\u5B9A\u6280\u3002\u4F60\u5BF9\u5973\u6027\u89D2\u8272\u3001\u5973\u6027\u89D2\u8272\u5BF9\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65F6\uFF0C\u90FD\u9700\u8FDE\u7EED\u4F7F\u7528\u4E24\u5F20\u3010\u95EA\u3011\u624D\u80FD\u62B5\u6D88\u3002",
  benghuai_info: "\u9501\u5B9A\u6280\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u4E0D\u4E3A\u5168\u573A\u6700\u5C11\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u6216\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u3002",
  baonue_info: "\u4E3B\u516C\u6280\uFF0C\u5176\u4ED6\u7FA4\u96C4\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u53EF\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF0C\u82E5\u4E3A\u2660\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u3002",
  luanwu_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE4\u9664\u4F60\u5916\u7684\u6240\u6709\u89D2\u8272\u4F9D\u6B21\u5BF9\u4E0E\u5176\u8DDD\u79BB\u6700\u8FD1\u7684\u53E6\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u5426\u5219\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  wansha_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u9664\u4F60\u4EE5\u5916\uFF0C\u4E0D\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u7684\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u3010\u6843\u3011\u3002",
  weimu_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u4E0D\u80FD\u6210\u4E3A\u9ED1\u8272\u9526\u56CA\u724C\u7684\u76EE\u6807\u3002",
  sp_zhugeliang: "\u5367\u9F99",
  pangtong: "\u5E9E\u7EDF",
  xunyu: "\u8340\u5F67",
  dianwei: "\u5178\u97E6",
  taishici: "\u592A\u53F2\u6148",
  yanwen: "\u989C\u826F\u6587\u4E11",
  yuanshao: "\u65E7\u8881\u7ECD",
  yuanshao_prefix: "\u65E7",
  re_pangde: "\u5E9E\u5FB7",
  huoji: "\u706B\u8BA1",
  bazhen: "\u516B\u9635",
  kanpo: "\u770B\u7834",
  niepan: "\u6D85\u69C3",
  oldniepan: "\u6D85\u69C3",
  quhu: "\u9A71\u864E",
  jieming: "\u8282\u547D",
  qiangxix: "\u5F3A\u88AD",
  qiangxi: "\u5F3A\u88AD",
  tianyi: "\u5929\u4E49",
  shuangxiong: "\u53CC\u96C4",
  shuangxiong1: "\u53CC\u96C4",
  shuangxiong2: "\u53CC\u96C4",
  luanji: "\u4E71\u51FB",
  xueyi: "\u8840\u88D4",
  mengjin: "\u731B\u8FDB",
  huoji_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272\u624B\u724C\u5F53\u4F5C\u3010\u706B\u653B\u3011\u4F7F\u7528\u3002",
  bazhen_info: "\u9501\u5B9A\u6280\uFF0C\u82E5\u4F60\u7684\u9632\u5177\u680F\u5185\u6CA1\u6709\u724C\u4E14\u6CA1\u6709\u88AB\u5E9F\u9664\uFF0C\u5219\u4F60\u89C6\u4E3A\u88C5\u5907\u7740\u3010\u516B\u5366\u9635\u3011\u3002",
  kanpo_info: "\u4F60\u53EF\u4EE5\u5C06\u4F60\u7684\u4EFB\u610F\u4E00\u5F20\u9ED1\u8272\u624B\u724C\u5F53\u505A\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u4F7F\u7528\u3002",
  niepan_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u6216\u5F53\u4F60\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4F60\u533A\u57DF\u5185\u7684\u6240\u6709\u724C\u5E76\u590D\u539F\u4F60\u7684\u6B66\u5C06\u724C\uFF0C\u7136\u540E\u6478\u4E09\u5F20\u724C\u5E76\u5C06\u4F53\u529B\u56DE\u590D\u81F33\u70B9\u3002",
  oldniepan_info: "\u9650\u5B9A\u6280\uFF0C\u5F53\u4F60\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4F60\u533A\u57DF\u5185\u7684\u6240\u6709\u724C\u5E76\u590D\u539F\u4F60\u7684\u6B66\u5C06\u724C\uFF0C\u7136\u540E\u6478\u4E09\u5F20\u724C\u5E76\u5C06\u4F53\u529B\u56DE\u590D\u81F33\u70B9\u3002",
  quhu_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u4E00\u540D\u4F53\u529B\u503C\u5927\u4E8E\u4F60\u7684\u89D2\u8272\u62FC\u70B9\uFF0C\u82E5\u4F60\u8D62\uFF0C\u5219\u8BE5\u89D2\u8272\u5BF9\u5176\u653B\u51FB\u8303\u56F4\u5185\u53E6\u4E00\u540D\u7531\u4F60\u6307\u5B9A\u7684\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002\u82E5\u4F60\u6CA1\u8D62\uFF0C\u8BE5\u89D2\u8272\u5BF9\u4F60\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  jieming_info: "\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3X\u5F20\uFF08X\u4E3A\u5176\u4F53\u529B\u4E0A\u9650\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002",
  qiangxi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\u6216\u5F03\u7F6E\u4E00\u5F20\u6B66\u5668\u724C\uFF0C\u7136\u540E\u5BF9\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  qiangxix_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E24\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\u6216\u5F03\u7F6E\u4E00\u5F20\u6B66\u5668\u724C\uFF0C\u7136\u540E\u5BF9\u4E00\u540D\u672C\u9636\u6BB5\u5185\u672A\u6210\u4E3A\u8FC7\u3016\u5F3A\u88AD\u3017\u7684\u76EE\u6807\u7684\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  tianyi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u548C\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u62FC\u70B9\u3002\u82E5\u4F60\u8D62\uFF0C\u4F60\u83B7\u5F97\u4EE5\u4E0B\u6280\u80FD\u6548\u679C\u76F4\u5230\u56DE\u5408\u7ED3\u675F\uFF1A\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6CA1\u6709\u8DDD\u79BB\u9650\u5236\uFF1B\u53EF\u989D\u5916\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF1B\u4F7F\u7528\u3010\u6740\u3011\u65F6\u53EF\u989D\u5916\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\u3002\u82E5\u4F60\u6CA1\u8D62\uFF0C\u4F60\u4E0D\u80FD\u4F7F\u7528\u3010\u6740\u3011\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002",
  shuangxiong_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6539\u4E3A\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF1A\u4F60\u83B7\u5F97\u6B64\u5224\u5B9A\u724C\uFF0C\u4E14\u4F60\u53EF\u4EE5\u4E8E\u6B64\u56DE\u5408\u5185\u5C06\u4EFB\u610F\u4E00\u5F20\u4E0E\u6B64\u5224\u5B9A\u724C\u4E0D\u540C\u989C\u8272\u7684\u624B\u724C\u5F53\u505A\u3010\u51B3\u6597\u3011\u4F7F\u7528\u3002",
  luanji_info: "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u4E24\u5F20\u76F8\u540C\u82B1\u8272\u7684\u624B\u724C\u5F53\u505A\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u4F7F\u7528\u3002",
  xueyi_info: "\u4E3B\u516C\u6280\uFF0C\u9501\u5B9A\u6280\uFF0C\u573A\u4E0A\u6BCF\u6709\u4E00\u540D\u5176\u4ED6\u7FA4\u96C4\u89D2\u8272\u5B58\u6D3B\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650\u4FBF+2\u3002",
  mengjin_info: "\u5F53\u4F60\u4F7F\u7528\u7684\u3010\u6740\u3011\u88AB\u3010\u95EA\u3011\u62B5\u6D88\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u76EE\u6807\u89D2\u8272\u7684\u4E00\u5F20\u724C\u3002",
  re_xiahouyuan: "\u590F\u4FAF\u6E0A",
  re_huangzhong: "\u9EC4\u5FE0",
  re_weiyan: "\u9B4F\u5EF6",
  old_zhoutai: "\u5468\u6CF0",
  old_caoren: "\u66F9\u4EC1",
  xuhuang: "\u65E7\u5F90\u6643",
  xuhuang_prefix: "\u65E7",
  pangde: "\u65E7\u5E9E\u5FB7",
  pangde_prefix: "\u65E7",
  xiahouyuan: "\u65E7\u590F\u4FAF\u6E0A",
  xiahouyuan_prefix: "\u65E7",
  huangzhong: "\u65E7\u9EC4\u5FE0",
  huangzhong_prefix: "\u65E7",
  sp_zhangjiao: "\u5F20\u89D2",
  weiyan: "\u65E7\u9B4F\u5EF6",
  weiyan_prefix: "\u65E7",
  xiaoqiao: "\u5C0F\u4E54",
  zhangjiao: "\u65E7\u5F20\u89D2",
  zhangjiao_prefix: "\u65E7",
  //yuji:'于吉',
  shensu: "\u795E\u901F",
  shensu1: "\u795E\u901F",
  shensu2: "\u795E\u901F",
  shensu4: "\u795E\u901F",
  jushou: "\u636E\u5B88",
  moon_jushou: "\u636E\u5B88",
  liegong: "\u70C8\u5F13",
  kuanggu: "\u72C2\u9AA8",
  tianxiang: "\u5929\u9999",
  hongyan: "\u7EA2\u989C",
  buqu: "\u4E0D\u5C48",
  buqu_bg: "\u521B",
  leiji: "\u96F7\u51FB",
  guidao: "\u9B3C\u9053",
  huangtian: "\u9EC4\u5929",
  huangtian2: "\u9EC4\u5929",
  guhuo: "\u86CA\u60D1",
  fenji: "\u594B\u6FC0",
  releiji: "\u96F7\u51FB",
  jiewei: "\u89E3\u56F4",
  tiangong: "\u5929\u516C",
  tiangong2: "\u5929\u516C",
  xinliegong: "\u70C8\u5F13",
  xinkuanggu: "\u72C2\u9AA8",
  gzbuqu: "\u4E0D\u5C48",
  gzbuqu_info: "\u2460\u5F53\u4F60\u6263\u51CF1\u70B9\u4F53\u529B\u65F6\uFF0C\u82E5\u4F60\u7684\u4F53\u529B\u503C\u5C0F\u4E8E1\uFF0C\u4F60\u53EF\u4EE5\u5C06\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u521B\u201D\u3002\u2461\u5F53\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\u65F6\uFF0C\u4F60\u79FB\u53BB\u4E00\u5F20\u201C\u521B\u201D\u3002\u2462\u82E5\u4F60\u6709\u201C\u521B\u201D\u4E14\u70B9\u6570\u5747\u4E0D\u76F8\u540C\uFF0C\u5219\u4F60\u4E0D\u7ED3\u7B97\u6FD2\u6B7B\u6D41\u7A0B\u3002",
  xinkuanggu_info: "\u5F53\u4F60\u9020\u62101\u70B9\u4F24\u5BB3\u540E\uFF0C\u82E5\u53D7\u4F24\u89D2\u8272\u53D7\u5230\u6B64\u4F24\u5BB3\u65F6\u4F60\u4E0E\u5176\u7684\u8DDD\u79BB\u4E0D\u5927\u4E8E1\uFF0C\u5219\u4F60\u53EF\u4EE5\u56DE\u590D1\u70B9\u4F53\u529B\u6216\u6478\u4E00\u5F20\u724C\u3002",
  xinliegong_info: "\u2460\u4F60\u4F7F\u7528\u3010\u6740\u3011\u53EF\u4EE5\u9009\u62E9\u4F60\u8DDD\u79BB\u4E0D\u5927\u4E8E\u6B64\u3010\u6740\u3011\u70B9\u6570\u7684\u89D2\u8272\u4E3A\u76EE\u6807\u3002\u2461\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u4E2A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u6839\u636E\u4E0B\u5217\u6761\u4EF6\u6267\u884C\u76F8\u5E94\u7684\u6548\u679C\uFF1A1.\u5176\u624B\u724C\u6570\u5C0F\u4E8E\u7B49\u4E8E\u4F60\u7684\u624B\u724C\u6570\uFF0C\u6B64\u3010\u6740\u3011\u4E0D\u53EF\u88AB\u54CD\u5E94\uFF0C2.\u5176\u4F53\u529B\u503C\u5927\u4E8E\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u6B64\u3010\u6740\u3011\u4F24\u5BB3+1\u3002",
  jiewei_info: "\u5F53\u4F60\u7684\u6B66\u5C06\u724C\u7FFB\u9762\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002\u7136\u540E\u4F60\u53EF\u4EE5\u4F7F\u7528\u4E00\u5F20\u9526\u56CA\u724C\u6216\u88C5\u5907\u724C\uFF0C\u5E76\u53EF\u4EE5\u5728\u6B64\u724C\u7ED3\u7B97\u540E\u5F03\u7F6E\u573A\u4E0A\u4E00\u5F20\u540C\u7C7B\u578B\u7684\u724C\u3002",
  releiji_info: "\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u3010\u95EA\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\uFF1A\u82E5\u7ED3\u679C\u4E3A\u6885\u82B1\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF0C\u5E76\u5BF9\u5176\u9020\u62101\u70B9\u96F7\u7535\u4F24\u5BB3\uFF1B\u82E5\u7ED3\u679C\u4E3A\u9ED1\u6843\uFF0C\u4F60\u5BF9\u5176\u9020\u62102\u70B9\u96F7\u7535\u4F24\u5BB3\u3002",
  tiangong_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u9632\u6B62\u5373\u5C06\u53D7\u5230\u7684\u96F7\u7535\u4F24\u5BB3\u3002\u6BCF\u5F53\u4F60\u9020\u6210\u96F7\u7535\u4F24\u5BB3\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  shensu_info: "\u4F60\u53EF\u4EE5\u8DF3\u8FC7\u5224\u5B9A\u9636\u6BB5\u548C\u6478\u724C\u9636\u6BB5\uFF0C\u6216\u8DF3\u8FC7\u51FA\u724C\u9636\u6BB5\u5E76\u5F03\u7F6E\u4E00\u5F20\u88C5\u5907\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u5219\u4F60\u53EF\u4EE5\u89C6\u4E3A\u5BF9\u4EFB\u610F\u4E00\u540D\u89D2\u8272\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\u3002",
  jushou_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E09\u5F20\u724C\u5E76\u7FFB\u9762\u3002",
  moon_jushou_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u5E76\u7FFB\u9762\u3002",
  liegong_info: "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u65F6\uFF0C\u82E5\u76EE\u6807\u7684\u624B\u724C\u6570\u5927\u4E8E\u7B49\u4E8E\u4F60\u7684\u4F53\u529B\u503C\uFF0C\u6216\u5C0F\u4E8E\u7B49\u4E8E\u4F60\u7684\u653B\u51FB\u8303\u56F4\uFF0C\u4F60\u53EF\u4EE4\u6B64\u3010\u6740\u3011\u4E0D\u80FD\u88AB\u54CD\u5E94\u3002",
  kuanggu_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u82E5\u53D7\u4F24\u89D2\u8272\u53D7\u5230\u6B64\u4F24\u5BB3\u65F6\u4F60\u4E0E\u5176\u7684\u8DDD\u79BB\u4E0D\u5927\u4E8E1\uFF0C\u4F60\u56DE\u590DX\u70B9\u4F53\u529B\uFF08X\u4E3A\u4F24\u5BB3\u503C\uFF09\u3002",
  tianxiang_info: "\u5F53\u4F60\u5373\u5C06\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u2665\u624B\u724C\uFF0C\u5C06\u4F24\u5BB3\u8F6C\u79FB\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u6478X\u5F20\u724C\uFF08X\u4E3A\u5176\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\u3002",
  hongyan_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u533A\u57DF\u5185\u7684\u9ED1\u6843\u724C\u548C\u9ED1\u6843\u5224\u5B9A\u724C\u5747\u89C6\u4E3A\u7EA2\u6843\u3002",
  buqu_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\u5E76\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E4B\u4E3A\u201C\u521B\u201D\u3002\u82E5\u6B64\u724C\u7684\u70B9\u6570\u4E0E\u4F60\u6B66\u5C06\u724C\u4E0A\u5DF2\u6709\u7684\u201C\u521B\u201D\u70B9\u6570\u5747\u4E0D\u540C\uFF0C\u5219\u4F60\u56DE\u590D\u81F31\u4F53\u529B\u3002\u82E5\u70B9\u6570\u76F8\u540C\uFF0C\u5219\u5C06\u6B64\u724C\u7F6E\u5165\u5F03\u724C\u5806\u3002\u53EA\u8981\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\u6709\u201C\u521B\u201D\uFF0C\u4F60\u7684\u624B\u724C\u4E0A\u9650\u4FBF\u4E0E\u201C\u521B\u201D\u7684\u6570\u91CF\u76F8\u7B49\u3002",
  buqu_info_guozhan: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u4EAE\u51FA\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\u5E76\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E4B\u4E3A\u201C\u521B\u201D\u3002\u82E5\u6B64\u724C\u7684\u70B9\u6570\u4E0E\u4F60\u6B66\u5C06\u724C\u4E0A\u5DF2\u6709\u7684\u201C\u521B\u201D\u70B9\u6570\u5747\u4E0D\u540C\uFF0C\u5219\u4F60\u56DE\u590D\u81F31\u4F53\u529B\u3002\u82E5\u70B9\u6570\u76F8\u540C\uFF0C\u5219\u5C06\u6B64\u724C\u7F6E\u5165\u5F03\u724C\u5806\u3002",
  leiji_info: "\u5F53\u4F60\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20\u3010\u95EA\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE4\u4EFB\u610F\u4E00\u540D\u89D2\u8272\u8FDB\u884C\u4E00\u6B21\u5224\u5B9A\u3002\u82E5\u7ED3\u679C\u4E3A\u9ED1\u6843\uFF0C\u5176\u53D7\u52302\u70B9\u96F7\u7535\u4F24\u5BB3\u3002",
  guidao_info: "\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u6253\u51FA\u4E00\u5F20\u9ED1\u8272\u724C\u66FF\u6362\u4E4B\u3002",
  huangtian_info: "\u4E3B\u516C\u6280\uFF0C\u5176\u4ED6\u7FA4\u52BF\u529B\u89D2\u8272\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5176\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u4E00\u5F20\u3010\u95EA\u3011\u6216\u3010\u95EA\u7535\u3011\u3002",
  guhuo_info: "\u6BCF\u540D\u89D2\u8272\u7684\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u6263\u7F6E\u4E00\u5F20\u624B\u724C\u5F53\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\u6216\u6253\u51FA\u3002\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u8D28\u7591\u3002\u4E00\u65E6\u6709\u5176\u4ED6\u89D2\u8272\u8D28\u7591\u5219\u7FFB\u5F00\u6B64\u724C\uFF1A\u82E5\u4E3A\u5047\u5219\u6B64\u724C\u4F5C\u5E9F\uFF0C\u82E5\u4E3A\u771F\uFF0C\u5219\u8D28\u7591\u89D2\u8272\u83B7\u5F97\u6280\u80FD\u201C\u7F20\u6028\u201D\uFF08\u9501\u5B9A\u6280\uFF0C\u4F60\u4E0D\u80FD\u8D28\u7591\u4E8E\u5409\uFF0C\u53EA\u8981\u4F60\u7684\u4F53\u529B\u503C\u4E3A1\uFF0C\u4F60\u5931\u53BB\u4F60\u7684\u6B66\u5C06\u6280\u80FD\uFF09\u3002",
  fenji_info: "\u5F53\u4E00\u540D\u89D2\u8272\u7684\u624B\u724C\u4E0D\u56E0\u8D60\u4E88\u6216\u4EA4\u7ED9\u800C\u88AB\u53E6\u4E00\u540D\u89D2\u8272\u5F97\u5230\u540E\uFF0C\u6216\u4E00\u540D\u89D2\u8272\u7684\u624B\u724C\u88AB\u53E6\u4E00\u540D\u89D2\u8272\u5F03\u7F6E\u540E\uFF0C\u4F60\u53EF\u4EE5\u5931\u53BB1\u70B9\u4F53\u529B\uFF0C\u4EE4\u5176\u6478\u4E24\u5F20\u724C\u3002",
  new_fenji: "\u594B\u6FC0",
  new_fenji_info: "\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u82E5\u5176\u6CA1\u6709\u624B\u724C\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u5176\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  gzduanliang: "\u65AD\u7CAE",
  gzduanliang_info: "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u57FA\u672C\u724C\u6216\u9ED1\u8272\u88C5\u5907\u724C\u5F53\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u4F7F\u7528\uFF1B\u4F60\u53EF\u4EE5\u5BF9\u8DDD\u79BB\u4E3A2\u7684\u89D2\u8272\u4F7F\u7528\u3010\u5175\u7CAE\u5BF8\u65AD\u3011\u3002",
  xinfu_guhuo: "\u86CA\u60D1",
  xinfu_guhuo_info: `\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u6263\u7F6E\u4E00\u5F20\u624B\u724C\u5F53\u505A\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C\u4F7F\u7528\u6216\u6253\u51FA\uFF0C\u5176\u4ED6\u89D2\u8272\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u8D28\u7591\u3002\u5F53\u6709\u89D2\u8272\u8D28\u7591\u65F6\uFF0C\u4F60\u7EC8\u6B62\u8D28\u7591\u6D41\u7A0B\u5E76\u5C55\u793A\u6B64\u724C\uFF1A\u82E5\u4E3A\u5047\uFF0C\u6B64\u724C\u4F5C\u5E9F\uFF1B\u82E5\u4E3A\u771F\uFF0C\u8BE5\u89D2\u8272\u83B7\u5F97${get.poptip("chanyuan")}\u3002`,
  guhuo_guess: "\u86CA\u60D1",
  guhuo_guess_info: "",
  chanyuan: "\u7F20\u6028",
  chanyuan_info: "\u9501\u5B9A\u6280\u3002\u4F60\u4E0D\u80FD\u4E8E\u3016\u86CA\u60D1\u3017\u7684\u7ED3\u7B97\u6D41\u7A0B\u4E2D\u8FDB\u884C\u8D28\u7591\u3002\u5F53\u4F60\u7684\u4F53\u529B\u503C\u4E3A1\u65F6\uFF0C\u4F60\u7684\u5176\u4ED6\u6280\u80FD\u5931\u6548\u3002",
  guhuo_respond: "\u86CA\u60D1",
  guhuo_respond_info: "",
  guhuo_wuxie: "\u86CA\u60D1",
  guhuo_wuxie_info: "",
  guhuo_phase: "\u86CA\u60D1",
  guhuo_phase_info: "",
  xinhongyan: "\u7EA2\u989C",
  xinhongyan_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u7684\u2660\u724C\u548C\u2660\u5224\u5B9A\u724C\u7684\u82B1\u8272\u89C6\u4E3A\u2665\u3002\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u7ED3\u679C\u751F\u6548\u524D\uFF0C\u82E5\u5224\u5B9A\u7ED3\u679C\u4E3A\u2665\uFF0C\u5219\u4F60\u5C06\u5176\u6539\u4E3A\u4E00\u79CD\u82B1\u8272\u3002",
  olliangyin: "\u826F\u59FB",
  olliangyin_info: "\u5F53\u6709\u724C\u53D1\u751F\u79FB\u52A8\u540E\uFF0C\u82E5\u6B64\u79FB\u52A8\u4E8B\u4EF6\u662F\u672C\u56DE\u5408\u5185\u4F60\u62E5\u6709\u3016\u826F\u59FB\u3017\u671F\u95F4\u7684\u9996\u4E2A\u6709\u724C\u79FB\u51FA\u6E38\u620F/\u79FB\u5165\u6E38\u620F\u7684\u4E8B\u4EF6\uFF0C\u5219\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u3002\u4F60\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C/\u5F03\u7F6E\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u9009\u62E9\u4F60\u6216\u5176\u4E2D\u7684\u4E00\u540D\u624B\u724C\u6570\u4E3AX\u7684\u89D2\u8272\uFF0C\u8BE5\u89D2\u8272\u56DE\u590D1\u70B9\u4F53\u529B\uFF08X\u4E3A\u4F60\u7684\u201C\u7B9C\u201D\u6570\uFF09\u3002",
  olkongsheng: "\u7B9C\u58F0",
  olkongsheng_info: "\u2460\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4EFB\u610F\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u7B9C\u201D\u3002\u2461\u7ED3\u675F\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u6709\u4E0D\u4E3A\u88C5\u5907\u724C\u7684\u201C\u7B9C\u201D\uFF0C\u5219\u4F60\u83B7\u5F97\u201C\u7B9C\u201D\u4E2D\u7684\u975E\u88C5\u5907\u724C\uFF0C\u7136\u540E\u4EE4\u4E00\u540D\u89D2\u8272\u4F9D\u6B21\u4F7F\u7528\u201C\u7B9C\u201D\u4E2D\u7684\u88C5\u5907\u724C\u5E76\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  dcwanglie: "\u5F80\u70C8",
  dcwanglie_info: "\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u7684\u524D\u4E24\u5F20\u724C\u65E0\u8DDD\u79BB\u9650\u5236\u3002\u2461\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u4F7F\u7528\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u4EE4\u6B64\u724C\u4E0D\u80FD\u88AB\u54CD\u5E94\uFF0C\u7136\u540E\u4F60\u4E8E\u672C\u9636\u6BB5\u5185\u4E0D\u80FD\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u76EE\u6807\u3002",
  nzry_shicai: "\u6043\u624D",
  nzry_shicai_info: "\u5F53\u4F60\u4F7F\u7528\u975E\u88C5\u5907\u724C\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u6216\u6210\u4E3A\u81EA\u5DF1\u4F7F\u7528\u88C5\u5907\u724C\u7684\u76EE\u6807\u540E\uFF0C\u82E5\u6B64\u724C\u4E3A\u4F60\u672C\u56DE\u5408\u4F7F\u7528\u7684\u9996\u5F20\u8BE5\u7C7B\u578B\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5C06\u6B64\u724C\u7F6E\u4E8E\u724C\u5806\u9876\uFF0C\u7136\u540E\u6478\u4E00\u5F20\u724C\u3002",
  lianhuan: "\u8FDE\u73AF",
  lianhuan_info: "\u4F60\u53EF\u4EE5\u5C06\u2663\u624B\u724C\u5F53\u4F5C\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u4F7F\u7528\u6216\u91CD\u94F8\u3002"
};
const characterTitles = {
  sp_zhugeliang: "\u5367\u9F99",
  pangtong: "\u51E4\u96CF",
  xunyu: "\u738B\u4F50\u4E4B\u624D",
  dianwei: "\u53E4\u4E4B\u6076\u6765",
  taishici: "\u7B03\u70C8\u4E4B\u58EB",
  yanwen: "\u864E\u72FC\u5144\u5F1F",
  yuanshao: "\u4E71\u7BAD\u8083\u654C",
  jiangwei: "\u9F99\u7684\u8863\u94B5",
  liushan: "\u65E0\u4E3A\u7684\u771F\u547D\u4E3B",
  zhanghe: "\u6599\u654C\u673A\u5148",
  dengai: "\u77EB\u7136\u7684\u58EE\u58EB",
  old_dengai: "\u6B66\u5C06\u5217\u4F20",
  sunce: "\u6C5F\u4E1C\u7684\u5C0F\u9738\u738B",
  zhangzhang: "\u7ECF\u5929\u7EAC\u5730",
  caiwenji: "\u5F02\u4E61\u7684\u5B64\u5973",
  zuoci: "\u8FF7\u4E4B\u4ED9\u4EBA",
  zhurong: "\u91CE\u6027\u7684\u5973\u738B",
  menghuo: "\u5357\u86EE\u738B",
  caopi: "\u9738\u4E1A\u7684\u7EE7\u627F\u8005",
  re_xuhuang: "\u5468\u4E9A\u592B\u4E4B\u98CE",
  lusu: "\u5F53\u4E16\u5165\u6770",
  sunjian: "\u6B66\u70C8\u5E1D",
  dongzhuo: "\u9B54\u738B",
  jiaxu: "\u51B7\u9177\u7684\u6BD2\u58EB",
  re_xiahouyuan: "\u75BE\u884C\u7684\u730E\u8C79",
  re_huangzhong: "\u8001\u5F53\u76CA\u58EE",
  re_weiyan: "\u55DC\u8840\u7684\u72EC\u72FC",
  old_zhoutai: "\u5386\u6218\u4E4B\u8EAF",
  old_caoren: "\u5927\u5C06\u519B",
  xuhuang: "\u5468\u4E9A\u592B\u4E4B\u98CE",
  pangde: "\u4EBA\u9A6C\u4E00\u4F53",
  xiahouyuan: "\u75BE\u884C\u7684\u730E\u8C79",
  huangzhong: "\u8001\u5F53\u76CA\u58EE",
  sp_zhangjiao: "\u5927\u8D24\u826F\u5E08",
  weiyan: "\u55DC\u8840\u7684\u72EC\u72FC",
  xiaoqiao: "\u77EB\u60C5\u4E4B\u82B1",
  zhangjiao: "\u5927\u8D24\u826F\u5E08",
  re_yuanshao: "\u9AD8\u8D35\u7684\u540D\u95E8",
  re_lusu: "\u72EC\u65AD\u5916\u4EA4\u5BB6",
  re_yuji: "\u592A\u5E73\u9752\u9886\u9053",
  wangji: "\u7ECF\u884C\u5408\u4E00",
  kuailiangkuaiyue: "\u96CD\u8BBA\u81FC\u8C0B",
  sunliang: "\u5BD2\u6C5F\u67AF\u6728",
  yl_luzhi: "\u56FD\u4E4B\u6862\u5E72",
  xuyou: "\u671D\u79E6\u66AE\u695A",
  luji: "\u745A\u740F\u4E4B\u5668",
  wangping: "\u5175\u8C0B\u4EE5\u81F4\u7528",
  yanyan: "\u65AD\u5934\u5C06\u519B",
  zhugezhan: "\u4E34\u96BE\u6B7B\u4E49",
  lukang: "\u793E\u7A37\u4E4B\u7470\u5B9D",
  haozhao: "\u6263\u5F26\u7684\u8C6A\u5C06",
  yl_yuanshu: "\u4EF2\u5BB6\u5E1D",
  zhangxiu: "\u5317\u5730\u67AA\u738B",
  chendao: "\u767D\u6BE6\u7763",
  re_pangde: "\u4EBA\u9A6C\u4E00\u4F53",
  guanqiujian: "\u954C\u529F\u94ED\u5F81\u8363",
  zhoufei: "\u8F6F\u7389\u6E29\u9999",
  old_zhoufei: "\u6218\u573A\u7EDD\u7248"
};
const characterIntro = {
  huangzhong: "\u5B57\u6C49\u5347\uFF0C\u4ECA\u6CB3\u5357\u5357\u9633\u4EBA\u3002\u6C49\u672B\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u540D\u5C06\u3002\u672C\u4E3A\u5218\u8868\u90E8\u4E0B\u4E2D\u90CE\u5C06\uFF0C\u540E\u5F52\u5218\u5907\uFF0C\u5E76\u52A9\u5218\u5907\u653B\u76CA\u5DDE\u5218\u748B\uFF0C\u5728\u5B9A\u519B\u5C71\u4E00\u6218\u4E2D\u9635\u65A9\u66F9\u64CD\u90E8\u4E0B\u540D\u5C06\u590F\u4FAF\u6E0A\u3002\u5907\u79F0\u6C49\u4E2D\u738B\u540E\u6539\u5C01\u540E\u5C06\u519B\uFF0C\u8D50\u5173\u5185\u4FAF\u3002",
  weiyan: "\u5B57\u6587\u957F\uFF0C\u4E49\u9633\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u540D\u5C06\uFF0C\u8BF8\u845B\u4EAE\u6B7B\u540E\uFF0C\u9B4F\u5EF6\u56E0\u88AB\u9677\u5BB3\u8C0B\u53CD\u800C\u906D\u6768\u4EEA\u4E00\u515A\u6240\u6740\u3002",
  xiahouyuan: "\u5B57\u5999\u624D\uFF0C\u6C9B\u56FD\u8C2F\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u66F9\u64CD\u90E8\u4E0B\u540D\u5C06\uFF0C\u590F\u4FAF\u60C7\u4E4B\u65CF\u5F1F\uFF0C\u516B\u864E\u9A91\u4E4B\u4E00\u3002\u7FA4\u96C4\u5F81\u8BA8\u8463\u5353\u65F6\u968F\u66F9\u64CD\u4E00\u540C\u8D77\u5175\uFF0C\u540E\u5F81\u6218\u56DB\u65B9\uFF0C\u5C61\u7ACB\u529F\u52CB\u3002\u5728\u5E73\u5B9A\u9A6C\u8D85\u53DB\u4E71\u540E\u8D1F\u8D23\u897F\u5317\u9632\u7EBF\u7684\u9547\u5B88\u3002\u516C\u5143219\u5E74\u5218\u5907\u653B\u6253\u6C49\u4E2D\uFF0C\u88AB\u5218\u5907\u90E8\u5C06\u9EC4\u5FE0\u6240\u6740\u3002",
  caoren: "\u5B57\u5B50\u5B5D\uFF0C\u6C9B\u56FD\u8C2F\u4EBA\uFF0C\u66F9\u64CD\u7684\u4ECE\u5F1F\u3002\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u540D\u5C06\uFF0C\u5B98\u81F3\u5927\u53F8\u9A6C\u3002\u8C25\u66F0\u5FE0\u4FAF\u3002",
  xiaoqiao: "\u5E90\u6C5F\u7696\u53BF\u4EBA\u4E5F\u3002\u7236\u6865\u56FD\u8001\u5FB7\u5C0A\u4E8E\u65F6\u3002\u5C0F\u4E54\u56FD\u8272\u6D41\u79BB\uFF0C\u8D44\u8C8C\u7EDD\u4F26\u3002\u5EFA\u5B89\u4E09\u5E74\uFF0C\u5468\u745C\u534F\u7B56\u653B\u7696\uFF0C\u62D4\u4E4B\u3002\u5A36\u5C0F\u4E54\u4E3A\u59BB\u3002\u540E\u4EBA\u8C13\u82F1\u96C4\u7F8E\u5973\uFF0C\u5929\u4F5C\u4E4B\u5408\u3002",
  zhoutai: "\u5B57\u5E7C\u5E73\uFF0C\u4E5D\u6C5F\u4E0B\u8521\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u6B66\u5C06\u3002\u65E9\u5E74\u4E0E\u848B\u94A6\u968F\u5B59\u7B56\u5DE6\u53F3\uFF0C\u7ACB\u8FC7\u6570\u6B21\u6218\u529F\u3002\u5B59\u7B56\u8BA8\u4F10\u516D\u53BF\u5C71\u8D3C\u65F6\uFF0C\u5468\u6CF0\u80C6\u6C14\u7EDD\u4F26\uFF0C\u4FDD\u536B\u5B59\u6743\uFF0C\u52C7\u6218\u9000\u654C\uFF0C\u8EAB\u53D7\u5341\u4E8C\u5904\u4F24\u3002\u6709\u8BD7\u4E91\uFF1A\u4E09\u756A\u6551\u4E3B\u51FA\u91CD\u56F4\uFF0C\u5FE0\u52C7\u5982\u516C\u4E16\u6240\u7A00\u3002\u904D\u4F53\u75AE\u75CD\u72B9\u75DB\u996E\uFF0C\u8840\u75D5\u6B8B\u9152\u6EE1\u5F81\u8863\u3002",
  yuji: "\u81EA\u53F7\u592A\u5E73\u9053\u4EBA\uFF0C\u7405\u740A\u4EBA\uFF0C\u5728\u5434\u90E1\u3001\u4F1A\u7A3D\u4E00\u5E26\u4E3A\u767E\u59D3\u6CBB\u75C5\uFF0C\u751A\u5F97\u4EBA\u5FC3\u3002\u5B59\u7B56\u6012\u4E4B\uFF0C\u4EE5\u60D1\u4EBA\u5FC3\u4E3A\u7531\u65A9\u4E4B\uFF0C\u540E\u7B56\u5E38\u53D7\u5409\u5492\u800C\u4EA1\u3002",
  zhangjiao: "\u4E71\u4E16\u7684\u5F00\u59CB\uFF0C\u9EC4\u5DFE\u8D77\u4E49\u519B\u9996\u9886\uFF0C\u592A\u5E73\u9053\u521B\u59CB\u4EBA\u3002\u5F20\u89D2\u65E9\u5E74\u4FE1\u5949\u9EC4\u8001\u5B66\u8BF4\uFF0C\u5BF9\u5728\u6C49\u4EE3\u5341\u5206\u6D41\u884C\u7684\u8C36\u7EAC\u4E4B\u5B66\u4E5F\u6DF1\u6709\u7814\u7A76\uFF0C\u5BF9\u6C11\u95F4\u533B\u672F \u3001\u5DEB\u672F\u4E5F\u5F88\u719F\u6089\u3002",
  dianwei: "\u5DF1\u543E\u57CE\u6751\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u66F9\u9B4F\u731B\u5C06\u3002\u64C5\u4F7F\u5927\u53CC\u621F\uFF0C\u4E3A\u4EBA\u58EE\u731B\u4EFB\u4FA0\uFF0C\u66FE\u4E3A\u4E61\u4EBA\u5218\u6C0F\u62A5\u4EC7\uFF0C\u6740\u4EBA\u51FA\u5E02\uFF0C\u4EBA\u83AB\u6562\u8FD1\u3002\u76F8\u8C8C\u9B41\u68A7\uFF0C\u8182\u529B\u8FC7\u4EBA\u3002\u5EFA\u5B89\u4E8C\u5E74\uFF08197\uFF09\uFF0C\u5F20\u7EE3\u80CC\u53DB\u66F9\u64CD\uFF0C\u5178\u97E6\u4E3A\u4FDD\u62A4\u66F9\u64CD\u800C\u72EC\u6321\u53DB\u519B\uFF0C\u51FB\u6740\u591A\u4EBA\uFF0C\u4F46\u6700\u7EC8\u56E0\u5BE1\u4E0D\u654C\u4F17\u800C\u6218\u6B7B\u3002",
  xunyu: "\u8340\u5F67\uFF0C\u5B57\u6587\u82E5\uFF0C\u988D\u5DDD\u988D\u9634\uFF08\u4ECA\u6CB3\u5357\u8BB8\u660C\uFF09\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u66F9\u64CD\u5E10\u4E0B\u9996\u5E2D\u8C0B\u81E3\uFF0C\u6770\u51FA\u7684\u6218\u7565\u5BB6\u3002\u81EA\u5C0F\u88AB\u4E16\u4EBA\u79F0\u4F5C\u201C\u738B\u4F50\u4E4B\u624D\u201D\u3002",
  pangtong: "\u5E9E\u7EDF\uFF0C\u5B57\u58EB\u5143\uFF0C\u8944\u9633\uFF08\u6CBB\u4ECA\u6E56\u5317\u8944\u9633\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u5218\u5907\u5E10\u4E0B\u8C0B\u58EB\uFF0C\u5B98\u62DC\u519B\u5E08\u4E2D\u90CE\u5C06\u3002\u624D\u667A\u4E0E\u8BF8\u845B\u4EAE\u9F50\u540D\uFF0C\u4EBA\u79F0\u201C\u51E4\u96CF\u201D\u3002\u5728\u8FDB\u56F4\u96D2\u53BF\u65F6\uFF0C\u7EDF\u7387\u4F17\u653B\u57CE\uFF0C\u4E0D\u5E78\u88AB\u6D41\u77E2\u51FB\u4E2D\u53BB\u4E16\uFF0C\u65F6\u5E74\u4E09\u5341\u516D\u5C81\u3002\u8FFD\u8D50\u7EDF\u4E3A\u5173\u5185\u4FAF\uFF0C\u8C25\u66F0\u9756\u4FAF\u3002\u5E9E\u7EDF\u6B7B\u540E\uFF0C\u846C\u4E8E\u843D\u51E4\u5E9E\u7EDF\u5893\u5761\u3002",
  sp_zhugeliang: "\u5B57\u5B54\u660E\uFF0C\u53F7\u5367\u9F99\u5C45\u58EB\uFF0C\u7405\u740A\u9633\u90FD\u4EBA\u3002\u5218\u5907\u66FE\u201C\u4E09\u987E\u8305\u5E90\u201D\u5F97\u89C1\u5367\u9F99\u3002\u5367\u9F99\u4EE5\u4E00\u7BC7\u300A\u9686\u4E2D\u5BF9\u300B\u5206\u6790\u5929\u4E0B\u5F62\u52BF\uFF0C\u63D0\u51FA\u5148\u53D6\u8346\u5DDE\uFF0C\u518D\u53D6\u76CA\u5DDE\u6210\u9F0E\u8DB3\u4E4B\u52BF\u7684\u8BF4\u6CD5\u3002\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u7684\u8BF8\u845B\u4EAE\u5584\u7528\u201C\u706B\u653B\u201D\uFF0C\u66FE\u7528\u706B\u653B\u6218\u672F\u8D62\u5F97\u591A\u573A\u6218\u5F79\uFF0C\u5982\u201C\u706B\u70E7\u8D64\u58C1\u201D\u3001\u201C\u706B\u70E7\u535A\u671B\u5761\u201D\u3001\u201C\u706B\u70E7\u85E4\u7532\u5175\u201D\u7B49\u3002",
  taishici: "\u592A\u53F2\u6148\uFF0C\u5B57\u5B50\u4E49\uFF0C\u4E1C\u83B1\u9EC4\u53BF\uFF08\u4ECA\u5C71\u4E1C\u9F99\u53E3\u4E1C\u9EC4\u57CE\u96C6\uFF09\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u6B66\u5C06\uFF0C\u5B88\u8A00\u5E94\u8BFA\uFF0C\u606A\u9075\u4FE1\u4E49\uFF0C\u59CB\u7EC8\u5982\u4E00\uFF0C\u5F2D\u606F\u8BFD\u8BBA\u3002\u5B98\u81F3\u5EFA\u660C\u90FD\u5C09\u3002\u5F13\u9A6C\u719F\u7EC3\uFF0C\u7BAD\u6CD5\u7CBE\u826F\u3002\u539F\u4E3A\u5218\u7E47\u90E8\u4E0B\uFF0C\u540E\u88AB\u5B59\u7B56\u6536\u964D\uFF0C\u4E8E\u8D64\u58C1\u4E4B\u6218\u524D\u75C5\u901D\uFF0C\u6B7B\u65F6\u624D\u56DB\u5341\u4E00\u5C81\u3002",
  pangde: "\u5B57\u4EE4\u660E\uFF0C\u4E1C\u6C49\u672B\u5E74\u96CD\u5DDE\u5357\u5B89\u90E1\u72DF\u9053\u53BF\uFF08\u4ECA\u7518\u8083\u5929\u6C34\u5E02\u6B66\u5C71\u53BF\u56DB\u95E8\u9547\uFF09\u4EBA\u3002\u66F9\u64CD\u90E8\u4E0B\u91CD\u8981\u5C06\u9886\u3002\u5B98\u81F3\u7ACB\u4E49\u5C06\u519B\uFF0C\u62DC\u5173\u95E8\u4EAD\u4FAF\u3002\u8C25\u66F0\u58EE\u4FAF\u3002\u6709\u4E00\u5B50\u5E9E\u4F1A\u3002",
  yanwen: "\u4E1C\u6C49\u672B\u5E74\u6CB3\u5317\u8881\u7ECD\u90E8\u4E0B\u6B66\u5C06\uFF0C\u7D20\u6709\u5A01\u540D\u3002\u989C\u826F\u4E0E\u6587\u4E11\u4E00\u8D77\u4F5C\u4E3A\u8881\u7ECD\u519B\u961F\u7684\u52C7\u5C06\u800C\u95FB\u540D\u3002\u5EFA\u5B89\u56DB\u5E74\uFF08199\uFF09\uFF0C\u8881\u7ECD\u4EE5\u989C\u826F\u3001\u6587\u4E11\u4E3A\u5C06\uFF0C\u7387\u7CBE\u5352\u5341\u4E07\uFF0C\u51C6\u5907\u653B\u8BB8\u90FD\uFF1B\u6B21\u5E74\uFF0C\u5175\u8FDB\u9ECE\u9633\uFF0C\u9063\u989C\u826F\u653B\u767D\u9A6C\u3002\u7EC8\u5747\u4EA1\u4E8E\u5173\u7FBD\u5200\u4E0B\u3002",
  yuanshao: "\u5B57\u672C\u521D\uFF0C\u6C49\u65CF\uFF0C\u6C5D\u5357\u6C5D\u9633\u4EBA\uFF0C\u51FA\u8EAB\u540D\u95E8\u671B\u65CF\uFF0C\u81EA\u66FE\u7956\u7236\u8D77\u56DB\u4EE3\u6709\u4E94\u4EBA\u4F4D\u5C45\u4E09\u516C\uFF0C\u81EA\u5DF1\u4E5F\u5C45\u4E09\u516C\u4E4B\u4E0A\uFF0C\u5176\u5BB6\u65CF\u4E5F\u56E0\u6B64\u6709\u201C\u56DB\u4E16\u4E09\u516C\u201D\u4E4B\u79F0\u3002\u66FE\u4E8E\u521D\u5E73\u5143\u5E74\u88AB\u63A8\u4E3E\u4E3A\u53CD\u8463\u5353\u8054\u5408\u519B\u7684\u76DF\u4E3B\uFF0C\u8054\u519B\u74E6\u89E3\u540E\uFF0C\u5728\u6C49\u672B\u7FA4\u96C4\u5272\u636E\u7684\u8FC7\u7A0B\u4E2D\uFF0C\u8881\u7ECD\u5148\u5360\u636E\u5180\u5DDE\uFF0C\u53C8\u5148\u540E\u593A\u9752\u3001\u5E76\u4E8C\u5DDE\uFF0C\u5E76\u4E8E\u5EFA\u5B89\u56DB\u5E74\u51FB\u8D25\u4E86\u5272\u636E\u5E7D\u5DDE\u7684\u519B\u9600\u516C\u5B59\u74D2\uFF0C\u52BF\u529B\u8FBE\u5230\u9876\u70B9\uFF1B\u4F46\u5728\u5EFA\u5B89\u4E94\u5E74\u7684\u5B98\u6E21\u4E4B\u6218\u4E2D\u8D25\u4E8E\u66F9\u64CD\u3002\u5728\u5E73\u5B9A\u5180\u5DDE\u53DB\u4E71\u4E4B\u540E\uFF0C\u4E8E\u5EFA\u5B89\u4E03\u5E74\u75C5\u6B7B\u3002",
  xuhuang: "\u5B57\u516C\u660E\uFF0C\u6CB3\u4E1C\u6768\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u540D\u5C06\uFF0C\u672C\u4E3A\u6768\u5949\u5E10\u4E0B\u9A91\u90FD\u5C09\uFF0C\u6768\u5949\u88AB\u66F9\u64CD\u51FB\u8D25\u540E\u8F6C\u6295\u66F9\u64CD\uFF0C\u5728\u66F9\u64CD\u624B\u4E0B\u591A\u7ACB\u529F\u52CB\uFF0C\u53C2\u4E0E\u5B98\u6E21\u3001\u8D64\u58C1\u3001\u5173\u4E2D\u5F81\u4F10\u3001\u6C49\u4E2D\u5F81\u4F10\u7B49\u51E0\u6B21\u91CD\u5927\u6218\u5F79\u3002",
  caopi: "\u5B57\u5B50\u6853\uFF0C\u4E09\u56FD\u65F6\u671F\u8457\u540D\u7684\u653F\u6CBB\u5BB6\u3001\u6587\u5B66\u5BB6\uFF0C\u66F9\u9B4F\u7684\u5F00\u56FD\u7687\u5E1D\uFF0C\u516C\u5143220\uFF0D226\u5E74\u5728\u4F4D\u3002\u6C9B\u56FD\u8C2F\u4EBA\uFF0C\u9B4F\u6B66\u5E1D\u66F9\u64CD\u4E0E\u6B66\u5BA3\u535E\u7687\u540E\u7684\u957F\u5B50\u3002\u53BB\u4E16\u540E\u5E99\u53F7\u9AD8\u7956\uFF0C\u8C25\u4E3A\u6587\u7687\u5E1D\uFF0C\u846C\u4E8E\u9996\u9633\u9675\u3002",
  sunjian: "\u5B57\u6587\u53F0\uFF0C\u6C49\u65CF\uFF0C\u5434\u90E1\u5BCC\u6625\u4EBA\u3002\u4E1C\u6C49\u672B\u671F\u5730\u65B9\u519B\u9600\uFF0C\u8457\u540D\u5C06\u9886\u3002\u53F2\u4E66\u8BF4\u4ED6\u201C\u5BB9\u8C8C\u4E0D\u51E1\uFF0C\u6027\u9614\u8FBE\uFF0C\u597D\u5947\u8282\u201D\uFF0C\u662F\u5927\u519B\u4E8B\u5BB6\u5B59\u6B66\u7684\u540E\u88D4\u3002\u6C49\u672B\u7FA4\u96C4\u4E4B\u4E00\uFF0C\u4E09\u56FD\u4E2D\u5434\u56FD\u7684\u5960\u57FA\u4EBA\u3002\u5B59\u6743\u5EFA\u56FD\u540E\uFF0C\u8FFD\u8C25\u5B59\u575A\u4E3A\u6B66\u70C8\u7687\u5E1D\u3002",
  dongzhuo: "\u5B57\u4EF2\u9896\uFF0C\u9647\u897F\u4E34\u6D2E\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u5C11\u5E1D\u3001\u732E\u5E1D\u65F6\u6743\u81E3\uFF0C\u897F\u51C9\u519B\u9600\u3002\u5B98\u81F3\u592A\u5E08\u3001\u90FF\u4FAF\u3002\u5176\u4E3A\u4EBA\u6B8B\u5FCD\u55DC\u6740\uFF0C\u5012\u884C\u9006\u65BD\uFF0C\u62DB\u81F4\u7FA4\u96C4\u8054\u5408\u8BA8\u4F10\uFF0C\u4F46\u8054\u5408\u519B\u5728\u8463\u5353\u8FC1\u90FD\u957F\u5B89\u4E0D\u4E45\u540E\u74E6\u89E3\u3002\u540E\u88AB\u5176\u4EB2\u4FE1\u5415\u5E03\u6240\u6740\u3002",
  zhurong: "\u636E\u4F20\u4E3A\u706B\u795E\u795D\u878D\u6C0F\u540E\u88D4\uFF0C\u5357\u86EE\u738B\u5B5F\u83B7\u4E4B\u59BB\u3002\u6B66\u827A\u8D85\u7FA4\uFF0C\u5584\u4F7F\u98DE\u5200\uFF0C\u662F\u300A\u4E09\u56FD\u6F14\u4E49\u300B\u4E2D\u5199\u5230\u7684\u552F\u4E00\u771F\u6B63\u4E0A\u8FC7\u6218\u573A\u7684\u5973\u6027\u3002\u66FE\u4E0E\u5B5F\u83B7\u4E00\u8D77\u62B5\u6297\u8700\u519B\uFF0C\u5728\u8BF8\u845B\u4EAE\u4E03\u64D2\u4E03\u7EB5\u5B5F\u83B7\u4E4B\u540E\uFF0C\u968F\u5B5F\u83B7\u6295\u964D\u8700\u6C49\u3002",
  menghuo: "\u4E2D\u56FD\u4E09\u56FD\u65F6\u671F\u5357\u4E2D\u5C11\u6570\u65CF\u9996\u9886\u3002\u7CFB\u4E1C\u6C49\u672B\u76CA\u5DDE\u5EFA\u5B81\u90E1( \u4ECA\u4E91\u5357\u664B\u5B81\u4E1C )\u5927\u59D3\uFF0C\u8EAB\u6750\u80A5\u7855\u3002\u751F\u5352\u5E74\u4E0D\u8BE6\u3002\u5B98\u81F3\u5FA1\u53F2\u4E2D\u4E1E\u3002\u66FE\u88AB\u8BF8\u845B\u4EAE\u4E03\u64D2\u4E03\u7EB5\uFF0C\u4F20\u4E3A\u4F73\u8BDD\u3002",
  jiaxu: "\u5B57\u6587\u548C\uFF0C\u6B66\u5A01\u59D1\u81E7\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u9B4F\u56FD\u8457\u540D\u8C0B\u58EB\u3002\u66FE\u5148\u540E\u62C5\u4EFB\u4E09\u56FD\u519B\u9600\u674E\u5095\u3001\u5F20\u7EE3\u3001\u66F9\u64CD\u7684\u8C0B\u58EB\u3002\u5B98\u81F3\u9B4F\u56FD\u592A\u5C09\uFF0C\u8C25\u66F0\u8083\u4FAF\u3002",
  lusu: "\u5B57\u5B50\u656C\uFF0C\u6C49\u65CF\uFF0C\u4E34\u6DEE\u4E1C\u57CE\u4EBA\uFF0C\u4E2D\u56FD\u4E1C\u6C49\u672B\u5E74\u4E1C\u5434\u7684\u8457\u540D\u519B\u4E8B\u7EDF\u5E05\u3002\u4ED6\u66FE\u4E3A\u5B59\u6743\u63D0\u51FA\u9F0E\u8DB3\u6C5F\u4E1C\u7684\u6218\u7565\u89C4\u5212\uFF0C\u56E0\u6B64\u5F97\u5230\u5B59\u6743\u7684\u8D4F\u8BC6\uFF0C\u4E8E\u5468\u745C\u6B7B\u540E\u4EE3\u66FF\u5468\u745C\u9886\u5175\uFF0C\u5B88\u9646\u53E3\u3002\u66FE\u5355\u5200\u8D74\u4F1A\u5173\u7FBD\u4E8E\u8346\u5DDE\u3002",
  zhanghe: "\u5B57\u5101\u4E42\uFF0C\u6CB3\u95F4\u911A\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u9B4F\u56FD\u540D\u5C06\u3002\u5B98\u6E21\u4E4B\u6218\u65F6\uFF0C\u672C\u4E3A\u8881\u7ECD\u90E8\u5C06\u7684\u5F20\u90C3\u6295\u964D\u4E86\u66F9\u64CD\uFF0C\u5E76\u5728\u66F9\u64CD\u5E10\u4E0B\u591A\u7ACB\u529F\u52CB\uFF0C\u4E8E\u66F9\u9B4F\u5EFA\u7ACB\u540E\u52A0\u5C01\u4E3A\u5F81\u897F\u8F66\u9A91\u5C06\u519B\u3002\u8BF8\u845B\u4EAE\u516D\u51FA\u7941\u5C71\u4E4B\u95F4\uFF0C\u5F20\u90C3\u591A\u6B21\u62B5\u5FA1\u8700\u519B\u7684\u8FDB\u653B\uFF0C\u4E8E\u516C\u5143231\u5E74\u5728\u6728\u95E8\u9053\u88AB\u8BF8\u845B\u4EAE\u8BBE\u4F0F\u5C04\u6B7B\u3002\u540E\u8C25\u66F0\u58EE\u4FAF\u3002\u4E3A\u66F9\u9B4F\u201C\u4E94\u5B50\u826F\u5C06\u201D\u4E4B\u4E00\u3002",
  dengai: "\u5B57\u58EB\u8F7D\uFF0C\u4E49\u9633\u68D8\u9633\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u9B4F\u56FD\u6770\u51FA\u7684\u519B\u4E8B\u5BB6\u3001\u5C06\u9886\u3002\u516C\u5143263\u5E74\u4ED6\u4E0E\u949F\u4F1A\u5206\u522B\u7387\u519B\u653B\u6253\u8700\u6C49\uFF0C\u6700\u540E\u4ED6\u7387\u5148\u8FDB\u5165\u6210\u90FD\uFF0C\u4F7F\u5F97\u8700\u6C49\u706D\u4EA1\u3002\u540E\u56E0\u906D\u5230\u949F\u4F1A\u7684\u6C61\u8511\u548C\u9677\u5BB3\uFF0C\u88AB\u53F8\u9A6C\u662D\u731C\u5FCC\u800C\u88AB\u6536\u62BC\uFF0C\u6700\u540E\u4E0E\u5176\u5B50\u9093\u5FE0\u4E00\u8D77\u88AB\u536B\u74D8\u6D3E\u9063\u7684\u6B66\u5C06\u7530\u7EED\u6240\u6740\u5BB3\u3002",
  jiangwei: "\u5B57\u4F2F\u7EA6\uFF0C\u5929\u6C34\u5180\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u8457\u540D\u5C06\u9886\u3001\u519B\u4E8B\u7EDF\u5E05\u3002\u539F\u4E3A\u66F9\u9B4F\u5929\u6C34\u90E1\u7684\u4E2D\u90CE\u5C06\uFF0C\u540E\u964D\u8700\u6C49\uFF0C\u5B98\u81F3\u51C9\u5DDE\u523A\u53F2\u3001\u5927\u5C06\u519B\u3002\u8BF8\u845B\u4EAE\u53BB\u4E16\u540E\u7EE7\u627F\u8BF8\u845B\u4EAE\u7684\u9057\u5FD7\uFF0C\u7EE7\u7EED\u7387\u9886\u8700\u6C49\u519B\u961F\u5317\u4F10\u66F9\u9B4F\uFF0C\u4E0E\u66F9\u9B4F\u540D\u5C06\u9648\u6CF0\u3001\u90ED\u6DEE\u3001\u9093\u827E\u7B49\u591A\u6B21\u4EA4\u624B\u3002",
  liushan: "\u8700\u6C49\u540E\u4E3B\uFF0C\u5B57\u516C\u55E3\u3002\u5C0F\u540D\u963F\u6597\u3002\u5218\u5907\u4E4B\u5B50\uFF0C\u6BCD\u4EB2\u662F\u662D\u70C8\u7687\u540E\u7518\u6C0F\u3002\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u7B2C\u4E8C\u4F4D\u7687\u5E1D\uFF0C\u516C\u5143223\uFF0D263\u5E74\u5728\u4F4D\u3002\u516C\u5143263\u5E74\u8700\u6C49\u88AB\u66F9\u9B4F\u6240\u706D\uFF0C\u5218\u7985\u6295\u964D\u66F9\u9B4F\uFF0C\u88AB\u5C01\u4E3A\u5B89\u4E50\u516C\u3002",
  sunce: "\u5B57\u4F2F\u7B26\uFF0C\u5434\u90E1\u5BCC\u6625\u4EBA\u3002\u5B59\u575A\u957F\u5B50\uFF0C\u5B59\u6743\u957F\u5144\u3002\u4E1C\u6C49\u672B\u5E74\u5272\u636E\u6C5F\u4E1C\u4E00\u5E26\u7684\u519B\u9600\uFF0C\u6C49\u672B\u7FA4\u96C4\u4E4B\u4E00\uFF0C\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u7684\u5960\u57FA\u8005\u3002\u4E09\u56FD\u6F14\u4E49\u4E2D\u7EF0\u53F7\u201C\u5C0F\u9738\u738B\u201D\uFF0C\u7EDF\u4E00\u6C5F\u4E1C\u3002\u5728\u4E00\u6B21\u72E9\u730E\u4E2D\u4E3A\u523A\u5BA2\u6240\u4F24\uFF0C\u4E0D\u4E45\u540E\u8EAB\u4EA1\uFF0C\u5E74\u4EC5\u4E8C\u5341\u516D\u5C81\u3002\u5176\u5F1F\u5B59\u6743\u63A5\u638C\u5B59\u7B56\u52BF\u529B\uFF0C\u5E76\u4E8E\u79F0\u5E1D\u540E\uFF0C\u8FFD\u8C25\u5B59\u7B56\u4E3A\u957F\u6C99\u6853\u738B\u3002",
  zhangzhang: "\u5F20\u662D\uFF0C\u5B57\u5B50\u5E03\uFF0C\u5F6D\u57CE\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u91CD\u81E3\uFF0C\u5584\u4E39\u9752\u3002\u62DC\u8F85\u5434\u5C06\u519B\uFF0C\u73ED\u4E9A\u4E09\u53F8\uFF0C\u6539\u5C01\u5A04\u4FAF\u3002\u5E74\u516B\u5341\u4E00\u5352\uFF0C\u8C25\u66F0\u6587\u4FAF\u3002\u5F20\u7EAE\uFF0C\u5B57\u5B50\u7EB2\uFF0C\u5E7F\u9675\u4EBA\u3002\u4E1C\u5434\u8C0B\u58EB\uFF0C\u548C\u5F20\u662D\u4E00\u8D77\u5408\u79F0\u201C\u4E8C\u5F20\u201D\u3002\u5B59\u7B56\u5E73\u5B9A\u6C5F\u4E1C\u65F6\u4EB2\u81EA\u767B\u95E8\u9080\u8BF7\uFF0C\u5F20\u7EAE\u9042\u51FA\u4ED5\u4E3A\u5B98\u3002\u5F20\u7EAE\u540E\u6765\u5EFA\u8BAE\u5B59\u6743\u8FC1\u90FD\u79E3\u9675\uFF0C\u5B59\u6743\u6B63\u5728\u51C6\u5907\u65F6\u5F20\u7EAE\u75C5\u901D\uFF0C\u5176\u5E74\u516D\u5341\u5C81\u3002\u5B59\u6743\u4E3A\u4E4B\u6D41\u6D95\u3002",
  zuoci: "\u5DE6\u6148\uFF0C\u5B57\u5143\u653E\uFF0C\u4E1C\u6C49\u672B\u65B9\u58EB\uFF0C\u6C49\u65CF\uFF0C\u5E90\u6C5F\uFF08\u4ECA\u5B89\u5FBD\u5E90\u6C5F\u897F\u5357\uFF09\u4EBA\u3002\u5728\u9053\u6559\u5386\u53F2\u4E0A\uFF0C\u4E1C\u6C49\u65F6\u671F\u7684\u4E39\u9F0E\u6D3E\u9053\u672F\u662F\u4ECE\u4ED6\u4E00\u8109\u76F8\u4F20\u3002",
  caiwenji: "\u540D\u7430\uFF0C\u539F\u5B57\u662D\u59EC\uFF0C\u664B\u65F6\u907F\u53F8\u9A6C\u662D\u8BB3\uFF0C\u6539\u5B57\u6587\u59EC\uFF0C\u4E1C\u6C49\u672B\u5E74\u9648\u7559\u5709\uFF08\u4ECA\u6CB3\u5357\u5F00\u5C01\u675E\u53BF\uFF09\u4EBA\uFF0C\u4E1C\u6C49\u5927\u6587\u5B66\u5BB6\u8521\u9095\u7684\u5973\u513F\uFF0C\u662F\u4E2D\u56FD\u5386\u53F2\u4E0A\u8457\u540D\u7684\u624D\u5973\u548C\u6587\u5B66\u5BB6\uFF0C\u7CBE\u4E8E\u5929\u6587\u6570\u7406\uFF0C\u65E2\u535A\u5B66\u80FD\u6587\uFF0C\u53C8\u5584\u8BD7\u8D4B\uFF0C\u517C\u957F\u8FA9\u624D\u4E0E\u97F3\u5F8B\u3002\u4EE3\u8868\u4F5C\u6709\u300A\u80E1\u7B33\u5341\u516B\u62CD\u300B\u3001\u300A\u60B2\u6124\u8BD7\u300B\u7B49 \u3002",
  yanyan: "\u4E25\u989C\uFF0C\u4E1C\u6C49\u672B\u5E74\u6B66\u5C06\uFF0C\u521D\u4E3A\u5218\u748B\u90E8\u4E0B\uFF0C\u62C5\u4EFB\u5DF4\u90E1\u592A\u5B88\u3002\u5EFA\u5B89\u5341\u4E5D\u5E74\uFF0C\u5218\u5907\u8FDB\u653B\u6C5F\u5DDE\uFF0C\u4E25\u989C\u6218\u8D25\u88AB\u4FD8\uFF0C\u5F20\u98DE\u5BF9\u4E25\u989C\u8BF4\uFF1A\u201C\u5927\u519B\u81F3\uFF0C\u4F55\u4EE5\u4E0D\u964D\u800C\u6562\u62D2\u6218\uFF1F\u201D\uFF0C\u4E25\u989C\u56DE\u7B54\u8BF4\uFF1A\u201C\u537F\u7B49\u65E0\u72B6\uFF0C\u4FB5\u593A\u6211\u5DDE\uFF0C\u6211\u5DDE\u4F46\u6709\u65AD\u5934\u5C06\u519B\uFF0C\u65E0\u964D\u5C06\u519B\u4E5F\uFF01\u201D\uFF0C\u5F20\u98DE\u751F\u6C14\uFF0C\u547D\u5DE6\u53F3\u5C06\u4E25\u989C\u7275\u53BB\u780D\u5934\uFF0C\u4E25\u989C\u8868\u60C5\u4E0D\u53D8\u5730\u8BF4\uFF1A\u201C\u780D\u5934\u4FBF\u780D\u5934\uFF0C\u4F55\u4E3A\u6012\u90AA\uFF01\u201D\u5F20\u98DE\u656C\u4F69\u4E25\u989C\u7684\u52C7\u6C14\uFF0C\u9042\u91CA\u653E\u4E25\u989C\u5E76\u4EE5\u4E25\u989C\u4E3A\u5BBE\u5BA2\uFF0C\u4E4B\u540E\u7684\u4E8B\u8FF9\u4E0D\u5728\u6B63\u53F2\u4E2D\u51FA\u73B0\u3002",
  wangping: "\u738B\u5E73\uFF0C\u5B57\u5B50\u5747\uFF0C\u5DF4\u897F\u5B95\u6E20\uFF08\u4ECA\u56DB\u5DDD\u7701\u6E20\u53BF\u4E1C\u5317\uFF09\u4EBA\uFF0C\u7C4D\u8D2F\u76CA\u5DDE\u3002\u4E09\u56FD\u65F6\u8700\u6C49\u540E\u671F\u5927\u5C06\u3002\u539F\u5C5E\u66F9\u64CD\uFF0C\u66F9\u64CD\u4E0E\u5218\u5907\u4E89\u6C49\u4E2D\uFF0C\u5F97\u4EE5\u6295\u964D\u5218\u5907\u3002\u8BF8\u845B\u4EAE\u7B2C\u4E00\u6B21\u5317\u4F10\u65F6\u4E0E\u9A6C\u8C21\u4E00\u540C\u5B88\u8857\u4EAD\uFF0C\u4E4B\u540E\u6DF1\u53D7\u8BF8\u845B\u4EAE\u7684\u5668\u91CD\uFF0C\u7387\u9886\u8700\u6C49\u7684\u738B\u724C\u519B\u961F\u65E0\u5F53\u98DE\u519B\uFF0C\u591A\u6B21\u968F\u8BF8\u845B\u4EAE\u5317\u4F10\u3002\u8BF8\u845B\u4EAE\u6B7B\u540E\uFF0C\u62DC\u524D\u76D1\u519B\u3001\u9547\u5317\u5927\u5C06\u519B\uFF0C\u9547\u5B88\u6C49\u4E2D\uFF0C\u66F9\u723D\u7387\u9886\u5341\u4E07\u5927\u519B\u653B\u6C49\u4E2D\u65F6\uFF0C\u88AB\u738B\u5E73\u6240\u51FB\u9000\uFF0C\u7D2F\u5C01\u5B89\u6C49\u4FAF\u3002\u5EF6\u7199\u5341\u4E00\u5E74\uFF0C\u738B\u5E73\u53BB\u4E16\uFF0C\u5176\u5B50\u738B\u8BAD\u7EE7\u627F\u4E86\u7235\u4F4D\u3002",
  luji: "\u9646\u7EE9\uFF08\u516C\u5143188\u5E74\uFF0D\u516C\u5143219\u5E74\uFF09\uFF0C\u5B57\u516C\u7EAA\uFF0C\u5434\u90E1\u5434\u53BF\uFF08\u4ECA\u82CF\u5DDE\uFF09\u4EBA\uFF0C\u6C49\u672B\u5E90\u6C5F\u592A\u5B88\u9646\u5EB7\u4E4B\u5B50\u3002\u9646\u7EE9\u6210\u5E74\u540E\uFF0C\u535A\u5B66\u591A\u8BC6\uFF0C\u901A\u6653\u5929\u6587\u3001\u5386\u7B97\uFF0C\u661F\u5386\u7B97\u6570\u65E0\u4E0D\u6D89\u89C8\u3002\u5B59\u6743\u5F81\u5176\u4E3A\u594F\u66F9\u63BE\uFF0C\u5E38\u4EE5\u76F4\u9053\u89C1\u60EE\u3002\u540E\u51FA\u4E3A\u90C1\u6797\u592A\u5B88\uFF0C\u52A0\u504F\u5C06\u519B\u3002\u5728\u519B\u4E2D\u4E0D\u5E9F\u8457\u4F5C\uFF0C\u66FE\u4F5C\u300A\u6D51\u5929\u56FE\u300B\uFF0C\u6CE8\u300A\u6613\u7ECF\u300B\uFF0C\u64B0\u5199\u300A\u592A\u7384\u7ECF\u6CE8\u300B\u3002",
  sunliang: "\u5B59\u4EAE\uFF08243\uFF0D260\u5E74\uFF09\uFF0C\u5B57\u5B50\u660E\uFF0C\u5434\u90E1\u5BCC\u6625\uFF08\u4ECA\u6D59\u6C5F\u676D\u5DDE\u5BCC\u9633\u533A\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u7684\u7B2C\u4E8C\u4F4D\u7687\u5E1D\uFF0C\u516C\u5143252\uFF0D258\u5E74\u5728\u4F4D\u3002\u5434\u5927\u5E1D\u5B59\u6743\u7B2C\u4E03\u5B50\uFF0C\u6BCD\u6F58\u7687\u540E\u3002\u53F2\u79F0\u5434\u5C11\u5E1D\u3001\u5434\u5E9F\u5E1D\u3001\u4F1A\u7A3D\u738B\u3002\u5EFA\u5174\u5143\u5E74\uFF08252\u5E74\uFF09\uFF0C\u5341\u5C81\u767B\u57FA\u4E3A\u5E1D\uFF0C\u592A\u5E73\u4E8C\u5E74\uFF08257\u5E74\uFF09\uFF0C\u5341\u4E94\u5C81\u4EB2\u653F\uFF0C\u4F46\u4E00\u5E74\u540E\uFF08258\u5E74\uFF09\u5C31\u88AB\u6743\u81E3\u5B59\u7D9D\u5E9F\u4E3A\u4F1A\u7A3D\u738B\u3002\u6C38\u5B89\u4E09\u5E74\uFF08260\u5E74\uFF09\uFF0C\u5B59\u4EAE\u518D\u88AB\u8D2C\u4E3A\u5019\u5B98\u4FAF\uFF0C\u5728\u524D\u5F80\u5C01\u5730\u9014\u4E2D\u81EA\u6740\uFF08\u4E00\u8BF4\u88AB\u6BD2\u6740\uFF09\uFF0C\u7EC8\u5E7418\u5C81\u3002\u897F\u664B\u592A\u5EB7\u5E74\u95F4\uFF0C\u539F\u5148\u4EFB\u804C\u5434\u56FD\u7684\u5B98\u5458\u6234\u663E\u5C06\u5B59\u4EAE\u7684\u9057\u9AA8\u846C\u5728\u8D56\u4E61\u3002",
  xuyou: "\u8BB8\u6538\uFF08\uFF1F\uFF0D204\u5E74\uFF09\uFF0C\u5B57\u5B50\u8FDC\uFF0C\u5357\u9633\uFF08\u6CBB\u4ECA\u6CB3\u5357\u5357\u9633\uFF09\u4EBA\u3002\u672C\u4E3A\u8881\u7ECD\u5E10\u4E0B\u8C0B\u58EB\uFF0C\u5B98\u6E21\u4E4B\u6218\u65F6\u5176\u5BB6\u4EBA\u56E0\u72AF\u6CD5\u800C\u88AB\u6536\u6355\uFF0C\u8BB8\u6538\u56E0\u6B64\u80CC\u8881\u6295\u66F9\uFF0C\u5E76\u4E3A\u66F9\u64CD\u8BBE\u4E0B\u5077\u88AD\u8881\u7ECD\u519B\u5C6F\u7CAE\u4E4B\u6240\u4E4C\u5DE2\u7684\u8BA1\u7B56\uFF0C\u8881\u7ECD\u56E0\u6B64\u800C\u5927\u8D25\u4E8E\u5B98\u6E21\u3002\u540E\u8BB8\u6538\u968F\u66F9\u64CD\u5E73\u5B9A\u5180\u5DDE\uFF0C\u56E0\u81EA\u6043\u5176\u529F\u800C\u5C61\u5C61\u53E3\u51FA\u72C2\u8A00\uFF0C\u7EC8\u56E0\u89E6\u6012\u66F9\u64CD\u800C\u88AB\u6740\u3002",
  yl_luzhi: "\u5362\u690D\uFF08139\u5E74\u2014192\u5E74\uFF09\uFF0C\u5B57\u5B50\u5E72\u3002\u6DBF\u90E1\u6DBF\u53BF\uFF08\u4ECA\u6CB3\u5317\u6DBF\u5DDE\uFF09\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u7ECF\u5B66\u5BB6\u3001\u5C06\u9886\u3002\u5362\u690D\u6027\u683C\u521A\u6BC5\uFF0C\u5E08\u4ECE\u592A\u5C09\u9648\u7403\u3001\u5927\u5112\u9A6C\u878D\u7B49\uFF0C\u4E3A\u90D1\u7384\u3001\u7BA1\u5B81\u3001\u534E\u6B46\u7684\u540C\u95E8\u5E08\u5144\u3002\u66FE\u5148\u540E\u62C5\u4EFB\u4E5D\u6C5F\u3001\u5E90\u6C5F\u592A\u5B88\uFF0C\u5E73\u5B9A\u86EE\u65CF\u53DB\u4E71\u3002\u540E\u4E0E\u9A6C\u65E5\u78FE\u3001\u8521\u9095\u7B49\u4E00\u8D77\u5728\u4E1C\u89C2\u6821\u52D8\u5112\u5B66\u7ECF\u5178\u4E66\u7C4D\uFF0C\u5E76\u53C2\u4E0E\u7EED\u5199\u300A\u6C49\u8BB0\u300B\u3002\u9EC4\u5DFE\u8D77\u4E49\u65F6\u4E3A\u5317\u4E2D\u90CE\u5C06\uFF0C\u7387\u519B\u4E0E\u5F20\u89D2\u4EA4\u6218\uFF0C\u540E\u88AB\u8BEC\u9677\u4E0B\u72F1\uFF0C\u7687\u752B\u5D69\u5E73\u5B9A\u9EC4\u5DFE\u540E\u529B\u6551\u5362\u690D\uFF0C\u4E8E\u662F\u590D\u4EFB\u4E3A\u5C1A\u4E66\u3002\u540E\u56E0\u4E0A\u8C0F\u6FC0\u6012\u8463\u5353\u88AB\u514D\u5B98\uFF0C\u9690\u5C45\u5728\u4E0A\u8C37\u519B\u90FD\u5C71\uFF0C\u88AB\u8881\u7ECD\u8BF7\u4E3A\u519B\u5E08\u3002\u521D\u5E73\u4E09\u5E74\uFF08192\u5E74\uFF09\u53BB\u4E16\u3002\u8457\u6709\u300A\u5C1A\u4E66\u7AE0\u53E5\u300B\u3001\u300A\u4E09\u793C\u89E3\u8BC2\u300B\u7B49\uFF0C\u4ECA\u7686\u5931\u4F5A\u3002\u5510\u4EE3\u65F6\u914D\u4EAB\u5B54\u5B50\uFF0C\u5317\u5B8B\u65F6\u88AB\u8FFD\u5C01\u4E3A\u826F\u4E61\u4F2F\u3002\u767D\u9A6C\u5C06\u519B\u516C\u5B59\u74D2\u4EE5\u53CA\u540E\u6765\u7684\u8700\u6C49\u662D\u70C8\u5E1D\u5218\u5907\u7686\u4E3A\u5362\u690D\u95E8\u4E0B\u5F1F\u5B50\u3002\u8303\u9633\u5362\u6C0F\u540E\u6765\u4E5F\u6210\u4E3A\u8457\u540D\u7684\u5BB6\u65CF\u3002",
  kuailiangkuaiyue: "\u84AF\u826F\uFF0C\u5B57\u5B50\u67D4\uFF0C\u8944\u9633\u4E2D\u5E90\u4EBA\u3002\u5F52\u5218\u8868\u3002\u84AF\u826F\u4E3A\u5218\u8868\u5B9A\u4E0B\u5B89\u629A\u8346\u695A\u7684\u653F\u6CBB\u65B9\u5411\uFF0C\u4F50\u5176\u6210\u4E1A\uFF0C\u88AB\u5218\u8868\u8A89\u4E3A\u201C\u96CD\u5B63\u4E4B\u8BBA\u201D\u3002\u4E4B\u540E\uFF0C\u84AF\u826F\u5C31\u88AB\u5218\u8868\u64E2\u5347\u4E3A\u4E3B\u7C3F\uFF08b\xF9\uFF09\u3002\u5176\u540E\u84AF\u826F\u7684\u751F\u5E73\uFF0C\u5C31\u4E0D\u5F97\u800C\u77E5\u4E86\uFF0C\u300A\u4E09\u56FD\u5FD7\u300B\u4EA6\u6CA1\u6709\u8BB0\u8F7D\u5176\u5352\u5E74\u3002\u4E0E\u84AF\u8D8A\u3001\u4EE5\u53CA\u540C\u6837\u6D3B\u8DC3\u4E8E\u8944\u9633\u7684\u84AF\u797A\uFF08\u8BF8\u845B\u4EAE\u59D0\u592B\uFF09\u6216\u4E3A\u540C\u65CF\u5144\u5F1F\u3002\u84AF\u8D8A\uFF08\uFF1F\uFF0D214\u5E74\uFF09\uFF0C\u5B57\u5F02\u5EA6\uFF0C\u8944\u9633\u4E2D\u5E90\uFF08\u4ECA\u6E56\u5317\u8944\u9633\u897F\u5357\uFF09\u4EBA\u3002\u4E1C\u6C49\u672B\u671F\u4EBA\u7269\uFF0C\u6F14\u4E49\u4E2D\u4E3A\u84AF\u826F\u4E4B\u5F1F\u3002\u539F\u672C\u662F\u8346\u5DDE\u7267\u5218\u8868\u7684\u90E8\u4E0B\uFF0C\u66FE\u7ECF\u5728\u5218\u8868\u521D\u4E0A\u4EFB\u65F6\u5E2E\u52A9\u5218\u8868\u94F2\u9664\u8346\u5DDE\u4E00\u5E26\u7684\u5B97\u8D3C\uFF08\u4EE5\u5B97\u65CF\u3001\u4E61\u91CC\u5173\u7CFB\u7EC4\u6210\u7684\u6B66\u88C5\u96C6\u56E2\uFF09\u3002\u5218\u8868\u75C5\u901D\u540E\u4E0E\u5218\u742E\u4E00\u540C\u6295\u964D\u66F9\u64CD\uFF0C\u540E\u6765\u5B98\u81F3\u5149\u7984\u52CB\u3002",
  guanqiujian: "\u6BCC\u4E18\u4FED\uFF0C\u5B57\u4EF2\u606D\uFF0C\u6CB3\u4E1C\u95FB\u559C\uFF08\u4ECA\u5C71\u897F\u95FB\u559C\u53BF\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u66F9\u9B4F\u540E\u671F\u7684\u91CD\u8981\u5C06\u9886\u3002\u7EE7\u627F\u7236\u6BCC\u4E18\u5174\u7235\u4F4D\u9AD8\u9633\u4E61\u4FAF\uFF0C\u4EFB\u5E73\u539F\u4FAF\u6587\u5B66\u3002\u9B4F\u660E\u5E1D\u5373\u4F4D\u540E\uFF0C\u4E0A\u758F\u529D\u9B4F\u660E\u5E1D\u505C\u6B62\u52A0\u5EFA\u7687\u5BAB\u7684\u5DE5\u7A0B\uFF0C\u5347\u4E3A\u8346\u5DDE\u523A\u53F2\u3002\u666F\u521D\u4E8C\u5E74\uFF08238\u5E74\uFF09\u4ECE\u53F8\u9A6C\u61FF\u653B\u706D\u516C\u5B59\u6E0A\uFF1B\u6B63\u59CB\u4E94\u5E74\uFF08244\u5E74\uFF09\u81F3\u6B63\u59CB\u516D\u5E74\uFF08245\u5E74\uFF09\u4E24\u6B21\u7387\u5175\u5F81\u8BA8\u9AD8\u53E5\u4E3D\uFF0C\u653B\u7834\u4E38\u90FD\uFF0C\u51E0\u4EA1\u5176\u56FD\uFF0C\u523B\u77F3\u7EAA\u529F\u800C\u8FD8\uFF1B253\u5E74\u51FB\u9000\u5434\u56FD\u8BF8\u845B\u606A\u7684\u5927\u4E3E\u8FDB\u72AF\uFF0C\u6218\u529F\u7D2F\u7D2F\u3002\u53F8\u9A6C\u5E08\u5E9F\u5E1D\uFF0C\u6BCC\u4E18\u4FED\u611F\u6614\u65E5\u9B4F\u660E\u5E1D\u4E4B\u6069\uFF0C\u4E3A\u66F9\u9B4F\u653F\u6743\u505A\u62FC\u6B7B\u4E00\u640F\uFF0C\u4E8E\u6B63\u5143\u4E8C\u5E74\uFF08255\u5E74\uFF09\u53D1\u52A8\u5175\u53D8\uFF0C\u5373\u540E\u4EBA\u6240\u8C13\u201C\u6DEE\u5357\u4E09\u53DB\u201D\uFF08\u738B\u51CC\u3001\u6BCC\u4E18\u4FED\u3001\u8BF8\u845B\u8BDE\uFF09\u4E4B\u4E00\uFF0C\u60DC\u51C6\u5907\u4E0D\u8DB3\uFF0C\u5175\u8D25\u8EAB\u4EA1\u3002",
  haozhao: "\u90DD\u662D\uFF08\u751F\u5352\u5E74\u4E0D\u8BE6\uFF09\uFF0C\u5B57\u4F2F\u9053\uFF0C\u592A\u539F\u4EBA\uFF0C\u4E2D\u56FD\u4E1C\u6C49\u672B\u5E74\u81F3\u66F9\u9B4F\u521D\u5E74\u8457\u540D\u5C06\u9886\u3002\u90DD\u662D\u5C11\u5E74\u4ECE\u519B\uFF0C\u5C61\u7ACB\u6218\u529F\uFF0C\u9010\u6E10\u664B\u5347\u4E3A\u6742\u53F7\u5C06\u519B\uFF0C\u540E\u53D7\u66F9\u771F\u7684\u63A8\u8350\u9547\u5B88\u9648\u4ED3\uFF08\u5728\u5C0F\u8BF4\u4E09\u56FD\u6F14\u4E49\u4E2D\u662F\u53F8\u9A6C\u61FF\u63A8\u8350\uFF09\uFF0C\u9632\u5FA1\u8700\u6C49\u3002\u592A\u548C\u4E8C\u5E74\uFF08228\u5E74\uFF09\uFF0C\u8BF8\u845B\u4EAE\u7387\u519B\u5317\u4F10\uFF0C\u4E3A\u90DD\u662D\u6240\u963B\uFF0C\u529D\u964D\u4E0D\u6210\uFF0C\u663C\u591C\u76F8\u653B\u4E8C\u5341\u4F59\u65E5\u540E\u88AB\u8FEB\u9000\u519B\u3002\u9B4F\u660E\u5E1D\u56E0\u6B64\u5C01\u5176\u4E3A\u5173\u5185\u4FAF\u3002\u4E0D\u4E45\u56E0\u67D3\u75BE\u800C\u75C5\u6B7B\u3002",
  zhugezhan: "\u8BF8\u845B\u77BB\uFF0C\u5B57\u601D\u8FDC\uFF0C\u7405\u90AA\u9633\u90FD\uFF08\u4ECA\u5C71\u4E1C\u6C82\u5357\u53BF\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u5927\u81E3\uFF0C\u8700\u6C49\u4E1E\u76F8\u8BF8\u845B\u4EAE\u4E4B\u5B50\u3002\u9093\u827E\u4F10\u8700\u65F6\uFF0C\u4ED6\u4E0E\u957F\u5B50\u8BF8\u845B\u5C1A\u53CA\u8700\u5C06\u5F20\u9075\u3001\u674E\u7403\u3001\u9EC4\u5D07\u7B49\u4EBA\u9632\u5FA1\u7EF5\u7AF9\uFF08\u4ECA\u56DB\u5DDD\u5FB7\u9633\uFF09\uFF0C\u56E0\u4E0D\u542C\u9EC4\u5D07\u901F\u5360\u9669\u8981\u7684\u5EFA\u8BAE\u800C\u5750\u5931\u826F\u673A\uFF0C\u540E\u6765\u51FA\u57CE\u4E0E\u9093\u827E\u51B3\u6218\uFF0C\u5728\u4EA4\u6218\u65F6\u9635\u4EA1\uFF0C\u7EF5\u7AF9\u4E5F\u968F\u540E\u5931\u5B88\u3002",
  zhoufei: "\u5468\u5983\uFF08210\u5E74\uFF1F\u2014\uFF1F\uFF09\uFF0C\u4E00\u8BF4\u672C\u540D\u5468\u5F7B\u3002\u5468\u745C\u72EC\u5973\uFF0C\u751F\u6BCD\u65E0\u8F7D\uFF0C\u7591\u4E3A\u6C49\u672B\u7F8E\u5973\u5C0F\u4E54\uFF0C\u56E0\u5AC1\u5B59\u767B\u4E3A\u592A\u5B50\u5983\uFF0C\u6545\u79F0\u5468\u5983\u3002\u5468\u745C\u82F1\u5E74\u65E9\u901D\uFF0C\u5176\u9057\u5B64\u90FD\u5F97\u5230\u5B59\u6743\u539A\u9047\uFF0C\u9664\u5374\u5979\u672C\u4EBA\u5728\u9EC4\u6B66\u56DB\u5E74\uFF08225\u5E74\uFF09\u5AC1\u4E88\u592A\u5B50\u5916\uFF0C\u5144\u957F\u5468\u5FAA\u4EA6\u5A36\u5B59\u6743\u957F\u5973\u5B59\u9C81\u73ED\u4E3A\u59BB\u3002",
  lukang: "\u9646\u6297\uFF0C\u5B57\u5E7C\u8282\uFF0C\u5434\u90E1\u5434\u53BF\uFF08\u4ECA\u6C5F\u82CF\u82CF\u5DDE\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u5434\u56FD\u540D\u5C06\uFF0C\u4E1E\u76F8\u9646\u900A\u6B21\u5B50\u3002\u9646\u6297\u88AD\u7236\u7235\u4E3A\u6C5F\u9675\u4FAF\uFF0C\u4E3A\u5EFA\u6B66\u6821\u5C09\uFF0C\u9886\u5176\u7236\u4F17\u4E94\u5343\u4EBA\u3002\u540E\u8FC1\u7ACB\u8282\u4E2D\u90CE\u5C06\u3001\u9547\u519B\u5C06\u519B\u7B49\u3002\u5B59\u7693\u4E3A\u5E1D\uFF0C\u4EFB\u9547\u519B\u5927\u5C06\u519B\u3001\u90FD\u7763\u897F\u9675\u3001\u4FE1\u9675\u3001\u5937\u9053\u3001\u4E50\u4E61\u3001\u516C\u5B89\u8BF8\u519B\u4E8B\uFF0C\u9A7B\u4E50\u4E61\uFF08\u4ECA\u6E56\u5317\u6C5F\u9675\u897F\u5357\uFF09\u3002\u51E4\u51F0\u5143\u5E74\uFF08272\u5E74\uFF09\uFF0C\u51FB\u9000\u664B\u5C06\u7F8A\u795C\u8FDB\u653B\uFF0C\u5E76\u653B\u6740\u53DB\u5C06\u897F\u9675\u7763\u6B65\u9610\u3002\u540E\u62DC\u5927\u53F8\u9A6C\u3001\u8346\u5DDE\u7267\uFF0C\u5352\u4E8E\u5B98\uFF0C\u7EC8\u5E7449\u5C81\u3002\u4E0E\u9646\u900A\u7686\u662F\u5434\u56FD\u7684\u4E2D\u6D41\u7825\u67F1\uFF0C\u5E76\u79F0\u201C\u900A\u6297 \u201D\uFF0C\u88AB\u8A89\u4E3A\u5434\u56FD\u6700\u540E\u7684\u540D\u5C06\u3002",
  zhangxiu: "\u5F20\u7EE3\uFF0C\u6B66\u5A01\u7956\u5389\uFF08\u4ECA\u7518\u8083\u9756\u8FDC\uFF09\u4EBA\u3002\u9AA0\u9A91\u5C06\u519B\u5F20\u6D4E\u7684\u4ECE\u5B50\u3002\u4E1C\u6C49\u672B\u5E74\u5272\u636E\u5B9B\u57CE\u7684\u519B\u9600\uFF0C\u6C49\u672B\u7FA4\u96C4\u4E4B\u4E00\u3002\u521D\u968F\u5F20\u6D4E\u5F81\u4F10\uFF0C\u5F20\u6D4E\u6B7B\u540E\u4E0E\u5218\u8868\u8054\u5408\u3002\u540E\u964D\u66F9\u64CD\uFF0C\u56E0\u66F9\u64CD\u8C03\u620F\u5176\u5AC2\u800C\u7A81\u88AD\u66F9\u64CD\uFF0C\u590D\u4E0E\u5218\u8868\u8FDE\u548C\u3002\u5B98\u6E21\u4E4B\u6218\u524D\u5915\uFF0C\u542C\u4ECE\u8D3E\u8BE9\u7684\u5EFA\u8BAE\u518D\u6B21\u6295\u964D\u66F9\u64CD\uFF0C\u53C2\u52A0\u5B98\u6E21\u4E4B\u6218\uFF0C\u5B98\u81F3\u7834\u7F8C\u5C06\u519B\uFF0C\u5C01\u5BA3\u5A01\u4FAF\u3002\u5728\u5317\u5F81\u4E4C\u6853\uFF08207\u5E74\uFF09\u9014\u4E2D\u53BB\u4E16\uFF08\u4E00\u8BF4\u4E3A\u66F9\u4E15\u903C\u6B7B\uFF09\uFF0C\u8C25\u5B9A\u4FAF\u3002",
  chendao: "\u9648\u5230\uFF0C\u5B57\u53D4\u81F3\uFF0C\u751F\u5352\u5E74\u4E0D\u8BE6\uFF0C\u8C6B\u5DDE\u6C5D\u5357\uFF08\u4ECA\u6CB3\u5357\u9A7B\u9A6C\u5E97\u5E73\u8206\u53BF\uFF09\u4EBA\u3002\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u5C06\u9886\uFF0C\u5218\u5907\u5E10\u4E0B\u767D\u6BE6\u5175\u7EDF\u9886\uFF0C\u540D\u4F4D\u5E38\u4E9A\u4E8E\u8D75\u4E91\uFF0C\u4EE5\u5FE0\u52C7\u8457\u79F0\u3002\u8700\u6C49\u5EFA\u5174\u5E74\u95F4\uFF0C\u4EFB\u5F81\u897F\u5C06\u519B\u3001\u6C38\u5B89\u90FD\u7763\uFF0C\u5C01\u4EAD\u4FAF\u3002\u5728\u4EFB\u671F\u95F4\u53BB\u4E16\u3002"
};
const characterFilters = {
  zuoci(mode) {
    return mode != "guozhan";
  }
};
const dynamicTranslates = {
  drlt_jueyan(player) {
    if (player.hasSkill("drlt_jueyan_effect")) {
      return lib.translate["drlt_jueyan_rewrite_info"];
    }
    return lib.translate["drlt_jueyan_info"];
  },
  nzry_juzhan(player) {
    const bool = player.storage.nzry_juzhan;
    let yang = "\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u3010\u6740\u3011\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u4E0E\u5176\u5404\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5176\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u5BF9\u4F60\u4F7F\u7528\u724C", yin = "\u5F53\u4F60\u4F7F\u7528\u3010\u6740\u3011\u6307\u5B9A\u4E00\u540D\u89D2\u8272\u4E3A\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u5176\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u672C\u56DE\u5408\u5185\u4E0D\u80FD\u518D\u5BF9\u5176\u4F7F\u7528\u724C";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  nzry_zhenliang(player) {
    const bool = player.storage.nzry_zhenliang;
    let yang = "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\u7684\u724C\u5E76\u5BF9\u653B\u51FB\u8303\u56F4\u5185\u7684\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3", yin = "\u5F53\u4F60\u4E8E\u56DE\u5408\u5916\u4F7F\u7528\u6216\u6253\u51FA\u7684\u724C\u7ED3\u7B97\u5B8C\u6210\u540E\uFF0C\u82E5\u6B64\u724C\u4E0E\u201C\u4EFB\u201D\u989C\u8272\u76F8\u540C\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E00\u5F20\u724C";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  nzry_chenglve(player) {
    const bool = player.storage.nzry_chenglve;
    let yang = "\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E24\u5F20\u624B\u724C", yin = "\u4F60\u53EF\u4EE5\u6478\u4E24\u5F20\u724C\uFF0C\u7136\u540E\u5F03\u7F6E\u4E00\u5F20\u624B\u724C";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C", end = "\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u76F4\u5230\u672C\u56DE\u5408\u7ED3\u675F\uFF0C\u4F60\u4F7F\u7528\u4E0E\u5F03\u7F6E\u724C\u82B1\u8272\u76F8\u540C\u7684\u724C\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  nzry_shenshi(player) {
    const bool = player.storage.nzry_shenshi;
    let yang = "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u724C\u4EA4\u7ED9\u4E00\u540D\u624B\u724C\u6570\u6700\u591A\u7684\u89D2\u8272\uFF0C\u7136\u540E\u5BF9\u5176\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u82E5\u8BE5\u89D2\u8272\u56E0\u6B64\u6B7B\u4EA1\uFF0C\u5219\u4F60\u53EF\u4EE5\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20", yin = "\u5176\u4ED6\u89D2\u8272\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u8BE5\u89D2\u8272\u7684\u624B\u724C\uFF0C\u7136\u540E\u4EA4\u7ED9\u5176\u4E00\u5F20\u724C\uFF0C\u5F53\u524D\u89D2\u8272\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u6B64\u724C\u4ECD\u5728\u8BE5\u89D2\u8272\u7684\u624B\u724C\u533A\u6216\u88C5\u5907\u533A\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u56DB\u5F20";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  }
};
const perfectPairs = {};
const voices = {
  "#yingyang1": "\u6B64\u6218\uFF0C\u6211\u5FC5\u53D6\u80DC\uFF01",
  "#yingyang2": "\u76F8\u6597\u4E4B\u8DA3\uFF0C\u543E\u5E38\u80DC\u4E4B\uFF01",
  "#liegong_re_huangzhong1": "\u5F13\u4E0D\u79BB\u624B\uFF0C\u81EA\u6709\u8F6C\u673A\u3002",
  "#liegong_re_huangzhong2": "\u7BAD\u9635\u5F00\u9053\uFF0C\u6240\u5411\u65E0\u654C\uFF01",
  "#re_huangzhong:die": "\u628A\u6211\u7684\u5F13\uFF0C\u62FF\u6765\uFF0C\u5443\u3002",
  "#gzbuqu1": "\u8FD8\u4E0D\u591F\uFF01",
  "#gzbuqu2": "\u6211\u7EDD\u4E0D\u4F1A\u5012\u4E0B\uFF01",
  "#old_zhoutai:die": "\u5DF2\u7ECF\uFF0C\u5C3D\u529B\u4E86\u2026\u2026",
  "#jushou1": "\u6211\u5148\u4F11\u606F\u4E00\u4F1A\uFF01",
  "#jushou2": "\u5C3D\u7BA1\u6765\u5427\uFF01",
  "#new_caoren:die": "\u5B9E\u5728\u662F\u5B88\u4E0D\u4F4F\u4E86\u2026\u2026",
  "#duanliang1_re_xuhuang1": "\u7CAE\u4E0D\u4E09\u8F7D\uFF0C\u654C\u519B\u5DF2\u72AF\u884C\u519B\u5927\u5FCC\u3002",
  "#duanliang1_re_xuhuang2": "\u65AD\u654C\u7CAE\u79E3\uFF0C\u6B64\u6218\u53EF\u80DC\u3002",
  "#jiezi1": "\u56E0\u7CAE\u4E8E\u654C\uFF0C\u6545\u519B\u98DF\u53EF\u8DB3\u4E5F\u3002",
  "#jiezi2": "\u98DF\u654C\u4E00\u949F\uFF0C\u5F53\u543E\u4E8C\u5341\u949F\u3002",
  "#re_xuhuang:die": "\u654C\u519B\u9632\u5907\u5468\u5168\uFF0C\u662F\u543E\u8F7B\u654C\u2026\u2026",
  "#jianchu_re_pangde1": "\u6765\u5440\uFF0C\u51B2\u6740\u51FA\u53BB\uFF0C\u6740\u4ED6\u4E2A\u7247\u7532\u4E0D\u7559\u3002",
  "#jianchu_re_pangde2": "\u4E00\u4EBA\u4E00\u9A91\uFF0C\u6A2A\u626B\u5343\u519B\uFF01",
  "#re_pangde:die": "\u6211\u5B81\u4E3A\u56FD\u5BB6\u9B3C\uFF0C\u4E0D\u4E3A\u8D3C\u5C06\u4E5F\uFF01",
  "#shensu1_re_xiahouyuan1": "\u543E\u7B49\u65E0\u9700\u604B\u6218\u3002",
  "#shensu1_re_xiahouyuan2": "\u543E\u81EA\u5F53\u4EE5\u4E00\u5F53\u5341\uFF0C\u901F\u6218\u901F\u51B3\u3002",
  "#re_xiahouyuan:die": "\u543E\u547D\u4F11\u77E3\uFF0C\u9042\u6210\u7AD6\u5B50\u4E4B\u540D\u2026\u2026",
  "#kuanggu_re_weiyan1": "\u54FC\uFF01\u4E5F\u4E0D\u770B\u770B\u6211\u662F\u4F55\u4EBA\uFF01",
  "#kuanggu_re_weiyan2": "\u54C8\u54C8\u54C8\u54C8\u54C8\u54C8\uFF0C\u8D62\u4F60\u8FD8\u4E0D\u5BB9\u6613\uFF1F",
  "#qimou1": "\u6210\u738B\u8D25\u5BC7\uFF0C\u600E\u53EF\u6709\u52C7\u65E0\u8C0B\uFF1F",
  "#qimou2": "\u4E14\u4E0D\u8981\u56E0\u4E3A\u6682\u65F6\u7684\u5F97\u5931\u800C\u80C6\u602F\u3002",
  "#re_weiyan:die": "\u5978\u8D3C\u2026\u2026\u5BB3\u6211\u2026\u2026",
  "#tianxiang1": "\u63A5\u7740\u54E6~",
  "#tianxiang2": "\u66FF\u6211\u6321\u7740~",
  "#hongyan": "\uFF08\u7434\u58F0\uFF09",
  "#xiaoqiao:die": "\u516C\u747E\u2026\u2026\u6211\u5148\u8D70\u4E00\u6B65\u2026\u2026",
  "#releiji1": "\u6210\u4E3A\u9EC4\u5929\u4E4B\u4E16\u7684\u796D\u54C1\u5427\uFF01",
  "#releiji2": "\u547C\u98CE\u5524\u96E8\uFF0C\u9A71\u96F7\u7B56\u7535\uFF01",
  "#guidao_sp_zhangjiao1": "\u9053\u65BD\u6240\u5411\uFF0C\u7686\u7531\u6211\u63A7\u3002",
  "#guidao_sp_zhangjiao2": "\u54FC\u54FC\uFF0C\u5929\u610F\u5982\u6B64\u3002",
  "#huangtian21": "\u82CD\u5929\u4E0D\u8986\uFF0C\u9EC4\u5929\u5C06\u66FF\uFF01",
  "#huangtian22": "\u9EC4\u5929\u7ACB\uFF0C\u6C11\u5FC3\u987A\uFF0C\u5929\u4E0B\u5E73\u3002",
  "#sp_zhangjiao:die": "\u9EC4\u5929\u65E2\u8986\u2026\u2026\u82CD\u751F\u4F55\u5B58\uFF1F",
  "#guhuo_guess1": "\u9053\u6CD5\u7384\u673A\uFF0C\u53D8\u5E7B\u83AB\u6D4B\u3002",
  "#guhuo_guess2": "\u5982\u771F\u4F3C\u5E7B\uFF0C\u6251\u6714\u8FF7\u79BB\u3002",
  "#re_yuji:die": "\u9053\u6CD5\u7384\u673A\uFF0C\u7ADF\u88AB\u53C2\u7834\u2026\u2026",
  "#bazhen1": "\u4F60\u53EF\u8BC6\u5F97\u6B64\u9635\uFF1F",
  "#bazhen2": "\u592A\u6781\u751F\u4E24\u4EEA\uFF0C\u4E24\u4EEA\u751F\u56DB\u8C61\uFF0C\u56DB\u8C61\u751F\u516B\u5366\u3002",
  "#huoji1": "\u6B64\u706B\u53EF\u52A9\u6211\u519B\u5927\u83B7\u5168\u80DC\u3002",
  "#huoji2": "\u71C3\u70E7\u5427\uFF01",
  "#kanpo1": "\u96D5\u866B\u5C0F\u6280\u3002",
  "#kanpo2": "\u4F60\u7684\u8BA1\u8C0B\u88AB\u8BC6\u7834\u4E86\u3002",
  "#sp_zhugeliang:die": "\u6211\u7684\u8BA1\u8C0B\u7ADF\u88AB\u2026\u2026",
  "#lianhuan1": "\u4F24\u4E00\u654C\u53EF\u8FDE\u5176\u767E\uFF01",
  "#lianhuan2": "\u901A\u901A\u8FDE\u8D77\u6765\u5427\uFF01",
  "#niepan1": "\u51E4\u96CF\u5C82\u80FD\u6D88\u4EA1\uFF1F",
  "#niepan2": "\u6D74\u706B\u91CD\u751F\uFF01",
  "#pangtong:die": "\u770B\u6765\u6211\u547D\u4E2D\u6CE8\u5B9A\u5C06\u4E27\u547D\u4E8E\u6B64\u2026\u2026",
  "#quhu1": "\u6B64\u4E43\u9A71\u864E\u541E\u72FC\u4E4B\u8BA1\u3002",
  "#quhu2": "\u501F\u4F60\u4E4B\u624B\uFF0C\u4E0E\u4ED6\u4E00\u640F\u5427\u3002",
  "#jieming1": "\u79C9\u5FE0\u8D1E\u4E4B\u5FD7\uFF0C\u5B88\u8C26\u9000\u4E4B\u8282\u3002",
  "#jieming2": "\u6211\uFF0C\u6C38\u4E0D\u80CC\u5F03\u3002",
  "#xunyu:die": "\u4E3B\u516C\u8981\u81E3\u6B7B\uFF0C\u81E3\u4E0D\u5F97\u4E0D\u6B7B\u2026\u2026",
  "#qiangxi1": "\u5403\u6211\u4E00\u621F\uFF01",
  "#qiangxi2": "\u770B\u6211\u4E09\u6B65\u4E4B\u5185\u53D6\u4F60\u5C0F\u547D\uFF01",
  "#dianwei:die": "\u4E3B\u516C\uFF0C\u5FEB\u8D70\uFF01",
  "#tianyi1": "\u8BF7\u52A9\u6211\u4E00\u81C2\u4E4B\u529B\uFF01",
  "#tianyi2": "\u6211\u5F53\u8981\u66FF\u5929\u884C\u9053\uFF01",
  "#taishici:die": "\u5927\u4E08\u592B\uFF0C\u5F53\u5E26\u4E09\u5C3A\u4E4B\u5251\uFF0C\u7ACB\u4E0D\u4E16\u4E4B\u529F\uFF01",
  "#shuangxiong1": "\u543E\u4E43\u6CB3\u5317\u4E0A\u5C06\u989C\u826F\u6587\u4E11\u662F\u4E5F\uFF01",
  "#shuangxiong2": "\u5FEB\u6765\u4E0E\u6211\u7B49\u51B3\u4E00\u6B7B\u6218\uFF01",
  "#yanwen:die": "\u8FD9\u7EA2\u8138\u957F\u987B\u5927\u5C06\u662F\u2026\u2026",
  "#luanji1": "\u5F13\u7BAD\u624B\uFF0C\u51C6\u5907\u653E\u7BAD\uFF01",
  "#luanji2": "\u5168\u90FD\u53BB\u6B7B\u5427\uFF01",
  "#yuanshao:die": "\u8001\u5929\u4E0D\u52A9\u6211\u8881\u5BB6\u554A\uFF01\u2026\u2026",
  "#huoshou11": "\u80CC\u9ED1\u9505\u6211\u6765\uFF0C\u9001\u6B7B\uFF1F\u4F60\u53BB\uFF01",
  "#huoshou12": "\u901A\u901A\u7B97\u6211\u7684\uFF01",
  "#zaiqi1": "\u8D77\uFF01",
  "#zaiqi2": "\u4E1E\u76F8\u52A9\u6211\uFF01",
  "#menghuo:die": "\u4E03\u7EB5\u4E4B\u6069\u2026\u2026\u6765\u4E16\u2026\u2026\u518D\u62A5\u4E86\u2026\u2026",
  "#juxiang11": "\u5C0F\u5C0F\u628A\u620F~",
  "#juxiang12": "\u5927\u738B\uFF0C\u770B\u6211\u7684\u3002",
  "#lieren1": "\u4EAE\u5175\u5668\u5427\u3002",
  "#lieren2": "\u5C1D\u5C1D\u6211\u98DE\u5200\u7684\u5389\u5BB3\uFF01",
  "#zhurong:die": "\u5927\u738B\uFF0C\u6211\u2026\u2026\u5148\u8D70\u4E00\u6B65\u4E86\u2026\u2026",
  "#xingshang1": "\u6765\uFF0C\u7BA1\u6740\u8FD8\u7BA1\u57CB\uFF01",
  "#xingshang2": "\u6211\u7684\u662F\u6211\u7684\uFF0C\u4F60\u7684\u8FD8\u662F\u6211\u7684\u3002",
  "#fangzhu1": "\u6B7B\u7F6A\u53EF\u514D\uFF0C\u6D3B\u7F6A\u96BE\u8D66\uFF01",
  "#fangzhu2": "\u7ED9\u6211\u7FFB\u8FC7\u6765\uFF01",
  "#songwei21": "\u4ED9\u798F\u6C38\u4EAB\uFF0C\u5BFF\u4E0E\u5929\u9F50\uFF01",
  "#songwei22": "\u5343\u79CB\u4E07\u8F7D\uFF0C\u4E00\u7EDF\u6C5F\u5C71\uFF01",
  "#caopi:die": "\u5B50\u5EFA\uFF0C\u5B50\u5EFA\u2026\u2026",
  "#haoshi1": "\u6765\u6765\u6765\uFF0C\u89C1\u9762\u5206\u4E00\u534A\u3002",
  "#haoshi2": "\u62FF\u53BB\u62FF\u53BB\uFF0C\u83AB\u8DDF\u54E5\u54E5\u5BA2\u6C14\uFF01",
  "#dimeng1": "\u5408\u7EB5\u8FDE\u6A2A\uFF0C\u65B9\u80FD\u4EE5\u5F31\u80DC\u5F3A\u3002",
  "#dimeng2": "\u4EE5\u548C\u4E3A\u8D35\uFF0C\u4EE5\u548C\u4E3A\u8D35\u3002",
  "#re_lusu:die": "\u6B64\u8054\u76DF\u5DF2\u7834\uFF0C\u5434\u8700\u4F11\u77E3\u2026\u2026",
  "#yinghun1": "\u4E0D\u8BDB\u6B64\u8D3C\u4E09\u65CF\uFF0C\u5219\u543E\u6B7B\u4E0D\u7791\u76EE\uFF01",
  "#yinghun2": "\u4EE5\u543E\u9B42\u9B44\uFF0C\u4FDD\u4F51\u543E\u513F\u4E4B\u57FA\u4E1A\u3002",
  "#sunjian:die": "\u6709\u57CB\u4F0F\uFF01\u5443\u2026\u2026\u554A\uFF01\uFF01",
  "#jiuchi1": "\u5443\u5475\u5475\u5475\u5475\uFF0C\u597D\u9152\u597D\u9152\uFF01",
  "#jiuchi2": "\u5443\u2026\u2026\u518D\u6765\u2026\u2026\u4E00\u58F6\u2026\u2026",
  "#roulin1": "\u98DF\u8272\uFF0C\u6027\u4E5F~~",
  "#roulin2": "\u7F8E\u4EBA\u513F\uFF0C\u6765\uFF0C\u9999\u4E00\u4E2A~~",
  "#benghuai1": "\u55EF\u5443~",
  "#benghuai2": "\u54CE\uFF0C\u6211\u662F\u4E0D\u662F\u8BE5\u51CF\u80A5\u4E86\uFF1F",
  "#baonue21": "\u5475\u54C8\u54C8\u54C8\u54C8\u54C8\u54C8\u54C8\u54C8\uFF01",
  "#baonue22": "\u987A\u6211\u8005\u660C\uFF0C\u9006\u6211\u8005\u4EA1\uFF01",
  "#dongzhuo:die": "\u6C49\u5BA4\u8870\u843D\uFF0C\u975E\u6211\u4E00\u4EBA\u4E4B\u7F6A\u2026\u2026",
  "#luanwu1": "\u54ED\u558A\u5427\uFF0C\u54C0\u6C42\u5427\uFF0C\u6323\u624E\u5427\uFF0C\u7136\u540E\uFF0C\u6B7B\u5427\uFF01",
  "#luanwu2": "\u54FC\u54FC\u54FC\u2026\u2026\u5750\u5C71\u89C2\u864E\u6597\uFF01",
  "#wansha1": "\u795E\u4ED9\u96BE\u6551\uFF0C\u795E\u4ED9\u96BE\u6551\u554A\u3002",
  "#wansha2": "\u6211\u8981\u4F60\u4E09\u66F4\u6B7B\uFF0C\u8C01\u6562\u7559\u4F60\u5230\u4E94\u66F4\uFF01",
  "#weimu1": "\u6B64\u8BA1\u4F24\u4E0D\u5230\u6211\u3002",
  "#weimu2": "\u4F60\u5948\u6211\u4F55\uFF1F",
  "#jiaxu:die": "\u6211\u7684\u65F6\u8FB0\u4E5F\u5230\u4E86\u2026\u2026",
  "#tiaoxin1": "\u8D3C\u5C06\u65E9\u964D\uFF0C\u53EF\u514D\u4E00\u6B7B\u3002",
  "#tiaoxin2": "\u6C5D\u7B49\u5C0F\u513F\uFF0C\u53EF\u6562\u6740\u6211\uFF1F",
  "#zhiji1": "\u5148\u5E1D\u4E4B\u5FD7\uFF0C\u4E1E\u76F8\u4E4B\u6258\uFF0C\u4E0D\u53EF\u5FD8\u4E5F\uFF01",
  "#zhiji2": "\u4E1E\u76F8\u539A\u6069\uFF0C\u7EF4\u4E07\u6B7B\u4E0D\u80FD\u76F8\u62A5\u3002",
  "#jiangwei:die": "\u6211\u8BA1\u4E0D\u6210\uFF0C\u4E43\u5929\u547D\u4E5F\u2026\u2026",
  "#xiangle1": "\u6253\u6253\u6740\u6740\uFF0C\u771F\u6CA1\u610F\u601D\u3002",
  "#xiangle2": "\u6211\u7238\u7238\u662F\u5218\u5907\uFF01",
  "#fangquan1": "\u8BF6\uFF0C\u8FD9\u53EF\u5982\u4F55\u662F\u597D\u554A\uFF1F",
  "#fangquan2": "\u54CE\uFF0C\u4F60\u529E\u4E8B\u513F\uFF0C\u6211\u653E\u5FC3~",
  "#ruoyu1": "\u4E0D\u88C5\u75AF\u5356\u50BB\uFF0C\u5C82\u80FD\u5B89\u7136\u65E0\u6059\uFF1F",
  "#ruoyu2": "\u4E16\u4EBA\u7686\u9519\u770B\u6211\uFF0C\u5509\uFF01",
  "#liushan:die": "\u522B\u6253\u8138\uFF0C\u6211\u6295\u964D\u8FD8\u4E0D\u884C\u5417\uFF1F",
  "#qiaobian1": "\u5175\u65E0\u5E38\u52BF\uFF0C\u6C34\u65E0\u5E38\u5F62\u3002",
  "#qiaobian2": "\u7528\u5175\u4E4B\u9053\uFF0C\u53D8\u5316\u4E07\u5343\u3002",
  "#zhanghe:die": "\u554A\u2026\u2026\u819D\u76D6\u2026\u2026\u4E2D\u7BAD\u4E86\u2026\u2026",
  "#tuntian1": "\u4F11\u517B\u751F\u606F\uFF0C\u5907\u6218\u5F85\u654C\u3002",
  "#tuntian2": "\u9504\u79BE\u65E5\u5F53\u5348\uFF0C\u6C57\u6EF4\u79BE\u4E0B\u571F\u3002",
  "#zaoxian1": "\u5C6F\u7530\u65E5\u4E45\uFF0C\u5F53\u5EFA\u5947\u529F\uFF01",
  "#zaoxian2": "\u5F00\u8F9F\u9669\u8DEF\uFF0C\u5947\u88AD\u654C\u519B\uFF01",
  "#dengai:die": "\u543E\u7834\u8700\u514B\u654C\uFF0C\u7ADF\u846C\u4E8E\u5978\u8D3C\u4E4B\u624B\uFF01",
  "#jiang1": "\u6C5F\u4E1C\u5B50\u5F1F\uFF0C\u4F55\u60E7\u4E8E\u5929\u4E0B\uFF01",
  "#jiang2": "\u543E\u4E43\u6C5F\u4E1C\u5C0F\u9738\u738B\u5B59\u4F2F\u7B26\uFF01",
  "#hunzi1": "\u7236\u4EB2\u5728\u4E0A\uFF0C\u9B42\u4F51\u6C5F\u4E1C\uFF1B\u516C\u747E\u5728\u65C1\uFF0C\u667A\u5B9A\u5929\u4E0B\uFF01",
  "#hunzi2": "\u613F\u627F\u7236\u5FD7\uFF0C\u4E0E\u516C\u747E\u5171\u8C0B\u5929\u4E0B\uFF01",
  "#yinghun_sunce1": "\u7236\u4EB2\uFF0C\u52A9\u6211\u80CC\u6C34\u4E00\u6218\uFF01",
  "#yinghun_sunce2": "\u5B59\u6C0F\u82F1\u70C8\uFF0C\u5E87\u4F51\u6C5F\u4E1C\uFF01",
  "#zhiba1": "\u662F\u53CB\u662F\u654C\uFF0C\u4E00\u63A2\u4FBF\u77E5\u3002",
  "#zhiba2": "\u6211\u82E5\u6015\u4F60\uFF0C\u975E\u5B59\u4F2F\u7B26\u4E5F\uFF01",
  "#sunce:die": "\u5185\u4E8B\u4E0D\u51B3\u95EE\u5F20\u662D\uFF0C\u5916\u4E8B\u4E0D\u51B3\u95EE\u5468\u745C\u2026\u2026",
  "#zhijian1": "\u8BF7\u6055\u8001\u81E3\u76F4\u8A00\uFF01",
  "#zhijian2": "\u4E3A\u81E3\u8005\uFF0C\u5F53\u5192\u6B7B\u4EE5\u8C0F\uFF01",
  "#guzheng1": "\u4ECA\u5F53\u7A33\u56FA\u5185\u653F\uFF0C\u4EE5\u5FA1\u5916\u60A3\u3002",
  "#guzheng2": "\u56FA\u56FD\u5B89\u90A6\uFF0C\u5C45\u5F53\u5982\u662F\uFF01",
  "#zhangzhang:die": "\u7AED\u529B\u5C3D\u667A\uFF0C\u6B7B\u800C\u65E0\u61BE\u2026\u2026",
  "#beige1": "\u60B2\u6B4C\u53EF\u4EE5\u5F53\u6CE3\uFF0C\u8FDC\u671B\u53EF\u4EE5\u5F53\u5F52\u3002",
  "#beige2": "\u5236\u5179\u516B\u62CD\u516E\u62DF\u6392\u5FE7\uFF0C\u4F55\u77E5\u66F2\u6210\u516E\u5FC3\u8F6C\u6101\u3002",
  "#duanchang1": "\u6D41\u843D\u5F02\u4E61\u6101\u65AD\u80A0\u3002",
  "#duanchang2": "\u65E5\u4E1C\u6708\u897F\u516E\u5F92\u76F8\u671B\uFF0C\u4E0D\u5F97\u76F8\u968F\u516E\u7A7A\u65AD\u80A0\u3002",
  "#caiwenji:die": "\u4EBA\u751F\u51E0\u4F55\u65F6\uFF0C\u6000\u5FE7\u7EC8\u5E74\u5C81\u2026\u2026",
  "#huashen21": "\u54FC\uFF0C\u8089\u773C\u51E1\u80CE\uFF0C\u5C82\u80FD\u7AA5\u89C6\u4ED9\u4EBA\u53D8\u5E7B\uFF1F",
  "#huashen22": "\u4E07\u7269\u82CD\u751F\uFF0C\u5E7B\u5316\u7531\u5FC3\u3002",
  "#xinsheng1": "\u5E7B\u5E7B\u65E0\u7A77\uFF0C\u751F\u751F\u4E0D\u606F\u3002",
  "#xinsheng2": "\u5410\u6545\u7EB3\u65B0\uFF0C\u5E08\u6CD5\u5929\u5730\u3002",
  "#zuoci:die": "\u817E\u4E91\u8DE8\u98CE\uFF0C\u98DE\u5347\u592A\u865A\u2026\u2026",
  "#qizhi1": "\u58F0\u4E1C\u51FB\u897F\uFF0C\u654C\u5BC7\u4E00\u7F51\u6210\u64D2\u3002",
  "#qizhi2": "\u543E\u610F\u4E0D\u5728\u6B64\u5730\uFF0C\u5DF2\u9063\u522B\u90E8\u51FA\u53D1\u3002",
  "#jinqu1": "\u5EFA\u4E0A\u6636\u6C34\u57CE\uFF0C\u4EE5\u903C\u590F\u53E3\uFF01",
  "#jinqu2": "\u901A\u5DDD\u805A\u7CAE\uFF0C\u4F10\u5434\u4E4B\u4E1A\uFF0C\u5F53\u6B65\u6B65\u4E3A\u8425\u3002",
  "#wangji:die": "\u5929\u4E0B\u4E4B\u52BF\uFF0C\u5FC5\u5F52\u5927\u9B4F\uFF0C\u53EF\u6068\uFF0C\u672A\u80FD\u5F97\u89C1\u5450\uFF01",
  "#nzry_juzhan_11": "\u780D\u5934\u4FBF\u780D\u5934\uFF0C\u4F55\u4E3A\u6012\u8036\uFF01",
  "#nzry_juzhan_12": "\u6211\u5DDE\u4F46\u6709\u65AD\u5934\u5C06\u519B\uFF0C\u65E0\u964D\u5C06\u519B\u4E5F\uFF01",
  "#yanyan:die": "\u5B81\u53EF\u65AD\u5934\u6B7B\uFF0C\u5B89\u80FD\u5C48\u819D\u964D\uFF01",
  "#nzry_feijun1": "\u5C71\u5730\u5D0E\u5C96\uFF0C\u4E5F\u6321\u4E0D\u4F4F\u98DE\u519B\u7834\u52BF\uFF01",
  "#nzry_feijun2": "\u65E0\u5F53\u98DE\u519B\uFF0C\u4F10\u53DB\u4E71\uFF0C\u9547\u86EE\u5937\uFF01",
  "#nzry_binglve1": "\u5175\u7565\u8005\uFF0C\u660E\u6218\u80DC\u653B\u53D6\u4E4B\u6570\uFF0C\u5F62\u673A\u4E4B\u52BF\uFF0C\u8BC8\u8C32\u4E4B\u53D8\u3002",
  "#nzry_binglve2": "\u5947\u7565\u5175\u901F\uFF0C\u654C\u672A\u80FD\u6599\u4E4B\u3002",
  "#wangping:die": "\u65E0\u5F53\u98DE\u519B\uFF0C\u4E5F\u6709\u56F0\u4E8E\u6DF1\u6797\u4E4B\u65F6\u2026\u2026",
  "#nzry_huaiju1": "\u8896\u4E2D\u6000\u7EFF\u6854\uFF0C\u9057\u6BCD\u62A5\u4E73\u54FA\u3002",
  "#nzry_huaiju2": "\u60C5\u6DF1\u8210\u728A\uFF0C\u6000\u64E2\u85CF\u6A58\u3002",
  "#nzry_yili1": "\u9057\u5931\u793C\u4EEA\uFF0C\u5219\u4FF1\u975E\u8BAE\u3002",
  "#nzry_yili2": "\u884C\u9057\u793C\u4E4B\u4E3E\uFF0C\u4E8E\u4E0D\u656C\u738B\u8005\u3002",
  "#nzry_zhenglun1": "\u6574\u8BBA\u56DB\u6D77\u672A\u6CF0\uFF0C\u4FEE\u6587\u5FB7\u4EE5\u5E73\u3002",
  "#nzry_zhenglun2": "\u4ECA\u8BBA\u8005\u4E0D\u52A1\u9053\u5FB7\u6000\u53D6\u4E4B\u672F\uFF0C\u800C\u60DF\u5C1A\u6B66\uFF0C\u7A83\u6240\u672A\u5B89\u3002",
  "#luji:die": "\u6068\u4E0D\u80FD\u89C1\uFF0C\u8F66\u540C\u8F68\uFF0C\u4E66\u540C\u6587\u2026\u2026",
  "#nzry_kuizhu1": "\u5B50\u901A\u4E13\u6063\uFF0C\u5FC5\u8C0B\u800C\u8BDB\u4E4B\uFF01",
  "#nzry_kuizhu2": "\u5B59\u7D9D\u4E45\u4E13\uFF0C\u4E0D\u53EF\u4E45\u5FCD\uFF0C\u5FC5\u6E83\u8BDB\uFF01",
  "#nzry_zhizheng1": "\u98CE\u9A70\u7535\u63A3\uFF0C\u653F\u6743\u4E0D\u6020\uFF01",
  "#nzry_zhizheng2": "\u5EC9\u5E73\u63A3\u653F\uFF0C\u5B9E\u4E3A\u8270\u4E8B\u3002",
  "#nzry_lijun11": "\u7ACB\u4E8E\u671D\u5802\uFF0C\u5B9A\u4E8E\u519B\u5FC3\u3002",
  "#nzry_lijun12": "\u541B\u7ACB\u4E8E\u671D\u5802\uFF0C\u519B\u4FA7\u4E8E\u56DB\u65B9\uFF01",
  "#sunliang:die": "\u4ECA\u65E5\u6B32\u8BDB\u9006\u81E3\u800C\u4E0D\u5F97\uFF0C\u65B9\u77E5\u673A\u4E8B\u4E0D\u5BC6\u5219\u5BB3\u6210\u2026\u2026",
  "#nzry_chenglve1": "\u6210\u7565\u5728\u80F8\uFF0C\u826F\u8BA1\u901F\u51FA\u3002",
  "#nzry_chenglve2": "\u543E\u6709\u826F\u7565\u5728\u6000\uFF0C\u5FC5\u4E3A\u963F\u7792\u6240\u9700\u3002",
  "#nzry_shicai_21": "\u543E\u624D\u6EE1\u8179\uFF0C\u8881\u672C\u521D\u7ADF\u4E0D\u4ECE\u4E4B\u3002",
  "#nzry_shicai_22": "\u963F\u7792\u6709\u6211\u826F\u8BA1\uFF0C\u53D6\u5180\u5DDE\u4FBF\u662F\u6613\u5982\u53CD\u638C\u3002",
  "#nzry_cunmu1": "\u54FC\uFF01\u76EE\u5149\u6240\u53CA\uFF0C\u77ED\u5BF8\u4E4B\u95F4\u3002",
  "#nzry_cunmu2": "\u72ED\u76EE\u4E4B\u89C1\uFF0C\u53EA\u80FD\u7AA5\u5E95\u3002",
  "#xuyou:die": "\u963F\u7792\uFF0C\u6CA1\u6709\u6211\u4F60\u5F97\u4E0D\u5230\u5180\u5DDE\u554A\uFF01",
  "#nzry_mingren_11": "\u543E\u4E4B\u4EFB\uFF0C\u541B\u4E4B\u660E\u4E3E\uFF01",
  "#nzry_mingren_12": "\u5F97\u4E49\u771F\u6240\u6551\uFF0C\u543E\u4EFB\u4E4B\u5FC5\u5C3D\u7601\u4EE5\u62A5\u3002",
  "#nzry_zhenliang_11": "\u8D1E\u6D01\u8D24\u826F\uFF0C\u543E\u4E4B\u672C\u5FC3\u3002",
  "#nzry_zhenliang_12": "\u98CE\u971C\u4EE5\u522B\u8349\u6728\u4E4B\u6027\uFF0C\u5371\u4E71\u800C\u89C1\u8D1E\u826F\u4E4B\u8282\u3002",
  "#yl_luzhi:die": "\u6CD3\u6CD3\u7738\u5B50\u5BBF\u6E0A\u4EAD\uFF0C\u4E0D\u89C1\u86FE\u7709\u53EA\u89C1\u7ECF\u2026\u2026",
  "#nzry_jianxiang1": "\u5F97\u9047\u66F9\u516C\uFF0C\u543E\u4E4B\u5E78\u4E5F\u3002",
  "#nzry_jianxiang2": "\u66F9\u516C\u5F97\u8346\u4E0D\u559C\uFF0C\u559C\u5F97\u543E\u4E8C\u4EBA\u8DB3\u77E3\u3002",
  "#nzry_shenshi_11": "\u6DF1\u4E2D\u8DB3\u667A\uFF0C\u9274\u65F6\u5BA1\u60C5\u3002",
  "#nzry_shenshi_12": "\u6570\u8BED\u4E4B\u8A00\uFF0C\u5BA1\u65F6\u5EA6\u52BF\u3002",
  "#kuailiangkuaiyue:die": "\u8868\u4E0D\u80FD\u5584\u7528\uFF0C\u6240\u61BE\u4E5F\u2026\u2026",
  "#drlt_zhenrong1": "\u4E1C\u5F81\u9AD8\u53E5\u4E3D\uFF0C\u4FDD\u8FBD\u4E1C\u5B89\u7A33\u3002",
  "#drlt_zhenrong2": "\u8DE8\u6D77\u4E1C\u5F81\uFF0C\u5BB6\u56FD\u4FF1\u8363\u3002",
  "#drlt_hongju1": "\u4E00\u4E3E\u62FF\u4E0B\uFF0C\u9E3F\u9014\u53EF\u5F97\u3002",
  "#drlt_hongju2": "\u9E3F\u98DE\u8363\u5347\uFF0C\u4E3E\u91CD\u82E5\u8F7B\u3002",
  "#guanqiujian:die": "\u5CE5\u5D58\u4E00\u751F\uFF0C\u7136\u88AB\u5E73\u6C11\u6240\u51FB\u5C04\uFF01",
  "#drlt_zhengu1": "\u9547\u5B88\u57CE\u6C60\uFF0C\u5FC5\u4EE5\u9AA8\u76F8\u62FC\uFF01",
  "#drlt_zhengu2": "\u5B54\u660E\u8BA1\u867D\u767E\u7B97\uFF0C\u5374\u96BE\u654C\u543E\u9547\u9AA8\u5343\u5177\uFF01",
  "#haozhao:die": "\u9547\u5B88\u9648\u4ED3\uFF0C\u4E5F\u6709\u4E00\u5931\u2026\u2026",
  "#xinfu_zuilun1": "\u543E\u6709\u4E09\u7F6A\uFF0C\u672A\u80FD\u9664\u9EC4\u7693\u3001\u5236\u4F2F\u7EA6\u3001\u5B88\u56FD\u571F\u3002",
  "#xinfu_zuilun2": "\u5509\uFF0C\u6570\u7F6A\u5F53\u8BBA\uFF0C\u543E\u6127\u5BF9\u5148\u5E1D\u6069\u60E0\u3002",
  "#xinfu_fuyin1": "\u5F97\u7236\u836B\u5E87\uFF0C\u5E73\u6B65\u9752\u4E91\u3002",
  "#xinfu_fuyin2": "\u543E\u81EA\u5E7C\u5FC3\u6000\u7236\u8BEB\uFF0C\u65B9\u4E0D\u6127\u7236\u4EB2\u836B\u5E87\u3002",
  "#zhugezhan:die": "\u4E34\u96BE\u800C\u6B7B\u4E49\uFF0C\u65E0\u6127\u5148\u7236\u2026\u2026",
  "#drlt_qianjie1": "\u7EE7\u7236\u4E4B\u8282\uFF0C\u8C26\u900A\u606D\u6BD5\u3002",
  "#drlt_qianjie2": "\u8C26\u8C26\u6E05\u5EC9\u5FB7\uFF0C\u8282\u8282\u5353\u5C14\u8302\u3002",
  "#drlt_jueyan1": "\u6BC1\u5830\u575D\u4E4B\u8BA1\uFF0C\u5B9E\u4E3A\u963B\u664B\u7CAE\u9053\u3002",
  "#drlt_jueyan2": "\u5830\u575D\u6BC1\u4E4B\uFF0C\u53EF\u4EE4\u654C\u519B\u81EA\u9000\u3002",
  "#drlt_poshi1": "\u7834\u664B\u519B\u5206\u8FDB\u5408\u51FB\u4E4B\u52BF\uFF0C\u7275\u664B\u519B\u4E3B\u529B\u4E4B\u5B9E\uFF01",
  "#drlt_poshi2": "\u7834\u7F8A\u795C\u4E4B\u7B56\uFF0C\u52BF\u5728\u5FC5\u884C\uFF01",
  "#lukang:die": "\u543E\u5373\u4EA1\u77E3\uFF0C\u5434\u53C8\u80FD\u5B58\u51E0\u65F6\u2026\u2026",
  "#drlt_yongsi1": "\u4F20\u56FD\u7389\u73BA\u5728\u624B\uFF0C\u6715\u8BED\u4FBF\u662F\u5929\u8A00\u3002",
  "#drlt_yongsi2": "\u6715\u4ECA\u65E5\u96C4\u8E1E\u6DEE\u5357\uFF0C\u660E\u65E5\u4FBF\u53EF\u4E00\u5321\u5929\u4E0B\u3002",
  "#drlt_weidi1": "\u5929\u4E0B\uFF0C\u5373\u5C06\u5C3D\u5F52\u543E\u8881\u516C\u8DEF\uFF01",
  "#drlt_weidi2": "\u4F20\u6715\u65E8\u610F\uFF0C\u8BF8\u90E8\u9075\u65E8\u5373\u53EF\u3002",
  "#yl_yuanshu:die": "\u4EF2\u671D\u56FD\u795A\uFF0C\u672C\u5E94\u5343\u79CB\u4E07\u4EE3\uFF0C\u85AA\u4F20\u4E0D\u606F\u2026\u2026",
  "#drlt_xiongluan1": "\u96C4\u636E\u5B9B\u57CE\uFF0C\u867D\u4E71\u4E16\u53EF\u5B89\uFF01",
  "#drlt_xiongluan2": "\u5317\u5730\u67AD\u96C4\uFF0C\u4E71\u4E16\u4E0D\u8D25\uFF01\uFF01",
  "#drlt_congjian1": "\u542C\u541B\u8C0F\u8A00\uFF0C\u53BB\u5371\u4EA1\uFF0C\u4FDD\u5B97\u7940\uFF01",
  "#drlt_congjian2": "\u4ECE\u8C0F\u826F\u8BA1\uFF0C\u53EF\u5F97\u81EA\u4FDD\uFF01",
  "#zhangxiu:die": "\u82E5\u5931\u6587\u548C\u2026\u2026\u543E\u5C06\u4F55\u5F52\u2026\u2026",
  "#drlt_wanglie1": "\u731B\u5C06\u4E4B\u70C8\uFF0C\u7EDF\u5E05\u4E4B\u6240\u5F80\u3002",
  "#drlt_wanglie2": "\u4E0E\u5B50\u9F99\u5FE0\u52C7\u76F8\u5F80\uFF0C\u731B\u70C8\u76F8\u5408\u3002",
  "#chendao:die": "\u6211\u7684\u767D\u6BE6\u5175\uFF0C\u518D\u4E5F\u4E0D\u80FD\u4E3A\u5148\u5E1D\u51FA\u529B\u4E86\u2026\u2026",
  "#liangyin1": "\u7ED3\u5F97\u826F\u59FB\uFF0C\u56FA\u5434\u57FA\u4E1A\u3002",
  "#liangyin2": "\u541B\u6069\u4E4B\u547D\uFF0C\u59BE\u8EAB\u826F\u59FB\u4E4B\u798F\u3002",
  "#kongsheng1": "\u7A88\u7A95\u6DD1\u5973\uFF0C\u7B9C\u7BCC\u6709\u77E5\u3002",
  "#kongsheng2": "\u7B9C\u7BCC\u58F0\u58F0\uFF0C\u7434\u745F\u548C\u9E23\u3002",
  "#zhoufei:die": "\u592B\u541B\uFF0C\u59BE\u8EAB\u518D\u4E5F\u4E0D\u80FD\u966A\u4F60\u770B\u8FD9\u6C5F\u5357\u7FE0\u7EFF\u4E86\u2026\u2026",
  "#buqu1": "\u54FC\uFF0C\u8FD9\u70B9\u5C0F\u4F24\u7B97\u4EC0\u4E48\uFF01",
  "#buqu2": "\u6218\u5982\u718A\u864E\uFF0C\u4E0D\u60DC\u8EAF\u547D\uFF01",
  "#fenji1": "\u767E\u6218\u4E4B\u8EAB\uFF0C\u594B\u52C7\u8D8B\u524D\uFF01",
  "#fenji2": "\u4E24\u808B\u63D2\u5200\uFF0C\u613F\u8D74\u6B64\u8EAF\uFF01",
  "#yinghun_ol_sunjian1": "\u63D0\u5200\u5954\u8D70\uFF0C\u706D\u654C\u4E0D\u4F11\u3002",
  "#yinghun_ol_sunjian2": "\u8D3C\u5BC7\u8349\u83BD\uFF0C\u6211\u4E14\u51FA\u6218\u3002",
  "#xueyi_re_yuanshao1": "\u5D07\u738B\u6518\u5937\uFF0C\u751F\u957F\u5C0A\u8D35\u3002",
  "#xueyi_re_yuanshao2": "\u8863\u51A0\u534E\u80C4\uFF0C\u5B9C\u8499\u4F18\u514D\u3002",
  "#chanyuan1": "\u4E0D\u8BC6\u5929\u6570\uFF0C\u5728\u52AB\u96BE\u9003\u3002",
  "#chanyuan2": "\u51E1\u4EBA\u4EC7\u6028\uFF0C\u7686\u7531\u5FC3\u751F\u3002",
  "#guanxing_jiangwei1": "\u7EE7\u4E1E\u76F8\u4E4B\u9057\u5FD7\uFF0C\u8BA8\u7BE1\u6C49\u4E4B\u9006\u8D3C\uFF01",
  "#guanxing_jiangwei2": "\u514B\u590D\u4E2D\u539F\uFF0C\u6307\u65E5\u53EF\u5F85\uFF01",
  "#jijiang1_liushan1": "\u5321\u6276\u6C49\u5BA4\uFF0C\u8C01\u6562\u51FA\u6218\uFF01",
  "#jijiang1_liushan2": "\u6211\u8700\u6C49\u5C82\u65E0\u4EBA\u4E4E\uFF1F",
  "#jixi1": "\u653B\u5176\u4E0D\u5907\uFF0C\u51FA\u5176\u4E0D\u610F\uFF01",
  "#jixi2": "\u5077\u6E21\u9634\u5E73\uFF0C\u76F4\u53D6\u8700\u6C49\uFF01",
  "#reyingzi_sunce1": "\u5C14\u7B49\u770B\u597D\u4E86\uFF01",
  "#reyingzi_sunce2": "\u516C\u747E\uFF0C\u52A9\u6211\u51B3\u4E00\u6B7B\u6218\uFF01",
  "#drlt_qingce1": "\u611F\u660E\u5E1D\u4E4B\u6069\uFF0C\u6E05\u541B\u4FA7\u4E4B\u8D3C\u3002",
  "#drlt_qingce2": "\u5F97\u592A\u540E\u624B\u8BCF\uFF0C\u6E05\u5978\u4F5E\u4E71\u81E3\u3002",
  "#rejizhi_lukang1": "\u667A\u7236\u5B89\u80FD\u6709\u611A\u5B50\u4E4E\uFF1F",
  "#drlt_huairou1": "\u5404\u4FDD\u5206\u754C\uFF0C\u65E0\u6C42\u7EC6\u5229\u3002",
  "#drlt_huairou2": "\u80F8\u6000\u5343\u4E07\uFF0C\u5F70\u5176\u5FB7\uFF0C\u5305\u5176\u67D4\u3002",
  "#shensu11": "\u543E\u5584\u4E8E\u5343\u91CC\u88AD\u4EBA\uFF01",
  "#shensu12": "\u53D6\u6C5D\u9996\u7EA7\uFF0C\u6709\u5982\u63A2\u56CA\u53D6\u7269\uFF01"
};
const characterSort = {
  shenhua_feng: ["sp_zhangjiao", "re_yuji", "old_zhoutai", "old_caoren", "re_xiahouyuan", "xiaoqiao", "re_huangzhong", "re_weiyan"],
  shenhua_huo: ["dianwei", "xunyu", "pangtong", "sp_zhugeliang", "taishici", "yanwen", "re_yuanshao", "re_pangde"],
  shenhua_lin: ["caopi", "re_xuhuang", "menghuo", "zhurong", "re_lusu", "sunjian", "dongzhuo", "jiaxu"],
  shenhua_shan: ["dengai", "zhanghe", "liushan", "jiangwei", "zhangzhang", "sunce", "caiwenji", "zuoci"],
  shenhua_yin: ["wangji", "kuailiangkuaiyue", "yanyan", "wangping", "sunliang", "luji", "xuyou", "yl_luzhi"],
  shenhua_lei: ["haozhao", "guanqiujian", "chendao", "zhugezhan", "lukang", "zhoufei", "zhangxiu", "yl_yuanshu"]
};
const characterSortTranslate = {
  shenhua_feng: "\u795E\u8BDD\u518D\u4E34\xB7\u98CE",
  shenhua_huo: "\u795E\u8BDD\u518D\u4E34\xB7\u706B",
  shenhua_lin: "\u795E\u8BDD\u518D\u4E34\xB7\u6797",
  shenhua_shan: "\u795E\u8BDD\u518D\u4E34\xB7\u5C71",
  shenhua_yin: "\u795E\u8BDD\u518D\u4E34\xB7\u9634",
  shenhua_lei: "\u795E\u8BDD\u518D\u4E34\xB7\u96F7"
};
game.import("character", function() {
  return {
    name: "shenhua",
    connect: true,
    character: { ...characters },
    characterSort: {
      shenhua: characterSort
    },
    characterFilter: { ...characterFilters },
    characterTitle: { ...characterTitles },
    dynamicTranslate: { ...dynamicTranslates },
    characterIntro: { ...characterIntro },
    card: { ...cards },
    skill: { ...skills },
    perfectPair: { ...perfectPairs },
    translate: { ...translates, ...voices, ...characterSortTranslate },
    pinyins: { ...pinyins }
  };
});
