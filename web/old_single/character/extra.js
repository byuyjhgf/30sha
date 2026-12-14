import { game, lib, get, _status, ui } from "noname";
const characters = {
  shen_guanyu: {
    sex: "male",
    group: "shen",
    hp: 5,
    skills: ["wushen", "new_wuhun"],
    groupInGuozhan: "shu"
  },
  shen_zhaoyun: {
    sex: "male",
    group: "shen",
    hp: 2,
    skills: ["xinjuejing", "relonghun"],
    groupInGuozhan: "shu"
  },
  shen_zhugeliang: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["qixing", "kuangfeng", "dawu"],
    groupInGuozhan: "shu",
    names: "\u8BF8\u845B|\u4EAE",
    clans: ["\u7405\u740A\u8BF8\u845B\u6C0F"]
  },
  shen_lvmeng: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["shelie", "gongxin"],
    groupInGuozhan: "wu"
  },
  shen_zhouyu: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["yeyan", "qinyin"],
    groupInGuozhan: "wu"
  },
  shen_simayi: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["renjie", "sbaiyin", "lianpo"],
    groupInGuozhan: "wei",
    names: "\u53F8\u9A6C|\u61FF"
  },
  shen_caocao: {
    sex: "male",
    group: "shen",
    hp: 3,
    skills: ["new_guixin", "feiying"],
    groupInGuozhan: "wei"
  },
  shen_lvbu: {
    sex: "male",
    group: "shen",
    hp: 5,
    skills: ["baonu", "wumou", "ol_wuqian", "ol_shenfen"],
    groupInGuozhan: "qun"
  },
  shen_liubei: {
    sex: "male",
    group: "shen",
    hp: 6,
    skills: ["nzry_longnu", "nzry_jieying"],
    groupInGuozhan: "shu"
  },
  shen_luxun: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["nzry_junlve", "nzry_cuike", "nzry_dinghuo"],
    groupInGuozhan: "wu",
    clans: ["\u5434\u90E1\u9646\u6C0F"]
  },
  shen_zhangliao: {
    sex: "male",
    group: "shen",
    hp: 4,
    skills: ["drlt_duorui", "drlt_zhiti"],
    groupInGuozhan: "wei"
  },
  shen_ganning: {
    sex: "male",
    group: "shen",
    hp: 3,
    maxHp: 6,
    skills: ["drlt_poxi", "drlt_jieying"],
    groupInGuozhan: "wu"
  }
};
const cards = {
  changandajian_equip1: {
    fullskin: true,
    derivation: "shen_sunquan",
    type: "equip",
    subtype: "equip1",
    distance: { attackFrom: -5 },
    async onLose({ cards: cards2, player }) {
      cards2.forEach((card) => {
        card.fix();
        card.remove();
        card.destroyed = true;
        game.log(card, "\u88AB\u9500\u6BC1\u4E86");
      });
      player.addTempSkill("changandajian_destroy");
    },
    ai: {
      value(card, player) {
        if (game.hasPlayer((current) => lib.skill.changandajian_destroy.getEffect(player, current) > 0)) {
          return 0;
        }
        return 8;
      },
      equipValue(card, player) {
        if (game.hasPlayer((current) => lib.skill.changandajian_destroy.getEffect(player, current) > 0)) {
          return 0;
        }
        return 8;
      },
      basic: {
        equipValue: 2
      }
    }
  },
  changandajian_equip2: {
    fullskin: true,
    cardimage: "changandajian_equip1",
    derivation: "shen_sunquan",
    type: "equip",
    subtype: "equip2",
    async onLose({ cards: cards2, player }) {
      cards2.forEach((card) => {
        card.fix();
        card.remove();
        card.destroyed = true;
        game.log(card, "\u88AB\u9500\u6BC1\u4E86");
      });
      player.addTempSkill("changandajian_destroy");
    },
    ai: {
      value(card, player) {
        if (game.hasPlayer((current) => lib.skill.changandajian_destroy.getEffect(player, current) > 0)) {
          return 0;
        }
        return 8;
      },
      equipValue(card, player) {
        if (game.hasPlayer((current) => lib.skill.changandajian_destroy.getEffect(player, current) > 0)) {
          return 0;
        }
        return 8;
      },
      basic: {
        equipValue: 2
      }
    }
  },
  changandajian_equip3: {
    fullskin: true,
    cardimage: "changandajian_equip1",
    derivation: "shen_sunquan",
    type: "equip",
    subtype: "equip3",
    distance: { globalTo: 2 },
    async onLose({ cards: cards2, player }) {
      cards2.forEach((card) => {
        card.fix();
        card.remove();
        card.destroyed = true;
        game.log(card, "\u88AB\u9500\u6BC1\u4E86");
      });
      player.addTempSkill("changandajian_destroy");
    },
    ai: {
      value(card, player) {
        if (game.hasPlayer((current) => lib.skill.changandajian_destroy.getEffect(player, current) > 0)) {
          return 0;
        }
        return 8;
      },
      equipValue(card, player) {
        if (game.hasPlayer((current) => lib.skill.changandajian_destroy.getEffect(player, current) > 0)) {
          return 0;
        }
        return 8;
      },
      basic: {
        equipValue: 2
      }
    }
  },
  changandajian_equip4: {
    fullskin: true,
    cardimage: "changandajian_equip1",
    derivation: "shen_sunquan",
    type: "equip",
    subtype: "equip4",
    distance: { globalFrom: -2 },
    async onLose({ cards: cards2, player }) {
      cards2.forEach((card) => {
        card.fix();
        card.remove();
        card.destroyed = true;
        game.log(card, "\u88AB\u9500\u6BC1\u4E86");
      });
      player.addTempSkill("changandajian_destroy");
    },
    ai: {
      value(card, player) {
        if (game.hasPlayer((current) => lib.skill.changandajian_destroy.getEffect(player, current) > 0)) {
          return 0;
        }
        return 8;
      },
      equipValue(card, player) {
        if (game.hasPlayer((current) => lib.skill.changandajian_destroy.getEffect(player, current) > 0)) {
          return 0;
        }
        return 8;
      },
      basic: {
        equipValue: 2
      }
    }
  },
  changandajian_equip5: {
    fullskin: true,
    cardimage: "changandajian_equip1",
    derivation: "shen_sunquan",
    type: "equip",
    subtype: "equip5",
    skills: ["changandajian_equip5"],
    async onLose({ cards: cards2, player }) {
      cards2.forEach((card) => {
        card.fix();
        card.remove();
        card.destroyed = true;
        game.log(card, "\u88AB\u9500\u6BC1\u4E86");
      });
      player.addTempSkill("changandajian_destroy");
    },
    ai: {
      value(card, player) {
        if (game.hasPlayer((current) => lib.skill.changandajian_destroy.getEffect(player, current) > 0)) {
          return 0;
        }
        return 8;
      },
      equipValue(card, player) {
        if (game.hasPlayer((current) => lib.skill.changandajian_destroy.getEffect(player, current) > 0)) {
          return 0;
        }
        return 8;
      },
      basic: {
        equipValue: 2
      }
    }
  },
  changandajian_equip6: {
    fullskin: true,
    cardimage: "changandajian_equip1",
    derivation: "shen_sunquan",
    type: "equip",
    subtype: "equip6",
    distance: { globalTo: 2, globalFrom: -2 },
    async onLose({ cards: cards2, player }) {
      cards2.forEach((card) => {
        card.fix();
        card.remove();
        card.destroyed = true;
        game.log(card, "\u88AB\u9500\u6BC1\u4E86");
      });
      player.addTempSkill("changandajian_destroy");
    },
    ai: {
      value(card, player) {
        if (game.hasPlayer((current) => lib.skill.changandajian_destroy.getEffect(player, current) > 0)) {
          return 0;
        }
        return 8;
      },
      equipValue(card, player) {
        if (game.hasPlayer((current) => lib.skill.changandajian_destroy.getEffect(player, current) > 0)) {
          return 0;
        }
        return 8;
      },
      basic: {
        equipValue: 2
      }
    }
  }
};
const pinyins = {};
const skills = {
  //应天司马懿！别肘
  jilin: {
    audio: 5,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    filter(event, player) {
      return event.name != "phase" || game.phaseNumber == 0;
    },
    forced: true,
    locked: false,
    logAudio: () => 1,
    async content(event, trigger, player) {
      const cards2 = get.cards(2);
      const next = player.addToExpansion(cards2, "draw");
      next.gaintag.add(event.name);
      await next;
    },
    marktext: "\u5FD7",
    intro: {
      markcount: "expansion",
      mark(dialog, content, player) {
        const cards2 = player.getExpansions("jilin"), mingzhi = cards2.filter((card) => card.storage.jilin), hidden = cards2.removeArray(mingzhi);
        if (mingzhi.length) {
          dialog.addText("\u5DF2\u660E\u4E4B\u5FD7");
          dialog.addSmall(mingzhi);
        }
        if (hidden.length) {
          if (player == game.me || player.isUnderControl()) {
            dialog.addText("\u672A\u660E\u4E4B\u5FD7");
            dialog.addSmall(hidden);
          } else {
            return "\u5171\u6709" + get.cnNumber(hidden.length) + "\u5F20\u6697\u201C\u5FD7\u201D";
          }
        }
      }
      /*
      ???
      content(content, player) {
      	const cards = player.getExpansions("jilin"),
      		mingzhi = cards.filter(card => card.storage.jilin),
      		hidden = cards.removeArray(mingzhi);
      	if (mingzhi.length) {
      		dialog.addText("已明之志");
      		dialog.addSmall(mingzhi);
      	}
      	if (hidden.length) {
      		if (player == game.me || player.isUnderControl()) {
      			dialog.addText("未明之志");
      			dialog.addSmall(hidden);
      		} else {
      			return "共有" + get.cnNumber(hidden.length) + "张暗“志”";
      		}
      	}
      },
      */
    },
    group: ["jilin_kanpo", "jilin_change"],
    subSkill: {
      kanpo: {
        audio: ["jilin2.mp3", "jilin3.mp3"],
        trigger: {
          target: "useCardToTarget"
        },
        filter(event, player) {
          return event.player != player && player.getExpansions("jilin").some((card) => !card.storage.jilin);
        },
        async cost(event, trigger, player) {
          const hidden = player.getExpansions("jilin").filter((card) => !card.storage.jilin);
          const goon = get.effect(player, trigger.card, trigger.player, player) < 0;
          const suits = player.getExpansions("jilin").filter((card) => card.storage.jilin).map((card) => get.suit(card)).toUniqued();
          if (hidden.length == 1) {
            const { bool } = await player.chooseBool("\u6222\u9CDE\uFF1A\u660E\u7F6E\u4E00\u5F20\u201C\u5FD7\u201D", `\u4EE4${get.translation(trigger.card)}\u5BF9\u4F60\u65E0\u6548`).set("choice", goon).forResult();
            event.result = {
              bool,
              cost_data: hidden
            };
          } else {
            const { bool, links } = await player.chooseButton(["\u6222\u9CDE\uFF1A\u660E\u7F6E\u4E00\u5F20\u201C\u5FD7\u201D", hidden]).set("ai", (button) => {
              get.player();
              const card = button.link, suits2 = get.event().suits;
              if (!get.event().goon) {
                return 0;
              }
              if (!suits2.includes(get.suit(card))) {
                return 10;
              }
              return 6 - get.value(card);
            }).set("suits", suits).set("goon", goon).forResult();
            event.result = {
              bool,
              cost_data: links
            };
          }
        },
        async content(event, trigger, player) {
          await player.showCards(event.cost_data, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u6222\u9CDE\u3011");
          event.cost_data[0].storage.jilin = true;
          trigger.getParent().excluded.add(player);
        }
      },
      change: {
        audio: ["jilin4.mp3", "jilin5.mp3"],
        trigger: {
          player: "phaseBegin"
        },
        filter(event, player) {
          return player.countCards("h") && player.getExpansions("jilin").some((card) => !card.storage.jilin);
        },
        async cost(event, trigger, player) {
          const hidden = player.getExpansions("jilin").filter((card) => !card.storage.jilin);
          const next = player.chooseToMove("\u6222\u9CDE\uFF1A\u662F\u5426\u4EA4\u6362\u201C\u5FD7\u201D\u548C\u624B\u724C\uFF1F");
          next.set("list", [
            [get.translation(player) + "\uFF08\u4F60\uFF09\u7684\u672A\u660E\u4E4B\u201C\u5FD7\u201D", hidden],
            ["\u624B\u724C\u533A", player.getCards("h")]
          ]);
          next.set("filterMove", (from, to) => {
            return typeof to != "number";
          });
          next.set("processAI", (list) => {
            let player2 = get.player(), cards2 = list[0][1].concat(list[1][1]).sort(function(a, b) {
              return get.useful(a) - get.useful(b);
            }), cards22 = cards2.splice(0, player2.getExpansions("jilin").length);
            return [cards22, cards2];
          });
          const { bool, moved } = await next.forResult();
          event.result = {
            bool,
            cost_data: moved
          };
        },
        async content(event, trigger, player) {
          const moved = event.cost_data;
          const pushs = moved[0], gains = moved[1];
          pushs.removeArray(player.getExpansions("jilin"));
          gains.removeArray(player.getCards("h"));
          if (!pushs.length || pushs.length != gains.length) {
            return;
          }
          const next = player.addToExpansion(pushs);
          next.gaintag.add("jilin");
          await next;
          await player.gain(gains, "draw");
        }
      }
    }
  },
  yingyou: {
    audio: 4,
    trigger: {
      player: "phaseUseBegin"
    },
    filter(event, player) {
      return player.countCards("h") && player.getExpansions("jilin").some((card) => !card.storage.jilin);
    },
    async cost(event, trigger, player) {
      const hidden = player.getExpansions("jilin").filter((card) => !card.storage.jilin);
      const suits = player.getExpansions("jilin").filter((card) => card.storage.jilin).map((card) => get.suit(card)).toUniqued();
      const { bool, links } = await player.chooseButton(["\u82F1\u7337\uFF1A\u4F60\u53EF\u4EE5\u660E\u5FD7", hidden]).set("ai", (button) => {
        const player2 = get.player(), card = button.link, suits2 = get.event().suits;
        const getNum = (player3) => {
          var list = [];
          for (var i of lib.suit) {
            list.push(player3.countCards("h", { suit: i }) + 3);
          }
          return list.sort((a, b) => b - a)[0];
        };
        if (!suits2.includes(get.suit(card))) {
          return 10;
        }
        if (get.suit(card) == getNum(player2)) {
          return 5;
        }
        return 0;
      }).set("suits", suits).forResult();
      event.result = {
        bool,
        cost_data: links
      };
    },
    logAudio: () => 2,
    async content(event, trigger, player) {
      await player.showCards(event.cost_data, get.translation(player) + "\u53D1\u52A8\u4E86\u3010\u82F1\u7337\u3011");
      event.cost_data[0].storage.jilin = true;
      const num = player.getExpansions("jilin").filter((card) => card.storage.jilin).length;
      await player.draw(num);
    },
    ai: {
      combo: "jilin"
    },
    group: "yingyou_draw",
    subSkill: {
      draw: {
        audio: ["yingyou3.mp3", "yingyou4.mp3"],
        trigger: {
          player: "loseAfter",
          global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
        },
        filter(event, player) {
          const suits = player.getExpansions("jilin").filter((card) => card.storage.jilin).map((card) => get.suit(card)).toUniqued();
          const evt = event.getl(player);
          if (!evt || !evt.cards2 || !evt.cards2.length) {
            return false;
          }
          return evt.cards2.some((card) => {
            return suits.includes(get.suit(card, player));
          });
        },
        forced: true,
        locked: false,
        async content(event, trigger, player) {
          const suits = player.getExpansions("jilin").filter((card) => card.storage.jilin).map((card) => get.suit(card)).toUniqued();
          const num = trigger.getl(player).cards2.filter((card) => {
            return suits.includes(get.suit(card, player));
          }).length;
          await player.draw(num);
        }
      }
    }
  },
  yingtian: {
    audio: 2,
    trigger: { global: "dieAfter" },
    filter(event, player) {
      return game.countGroup() < 3;
    },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "gray",
    async content(event, trigger, player) {
      const skill = event.name;
      player.awakenSkill(skill);
      await player.changeSkills(get.info(skill).derivation, ["yingyou"]);
      player.addSkill(skill + "_effect");
    },
    derivation: ["reguicai", "rewansha", "lianpo"],
    subSkill: {
      effect: {
        mod: {
          targetInRange: () => true
        }
      }
    }
  },
  changandajian_equip5: {
    equipSkill: true,
    mod: { maxHandcard: (player, num) => num + 2 }
  },
  changandajian_destroy: {
    trigger: {
      player: "loseAfter",
      global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
    },
    forced: true,
    charlotte: true,
    equipSkill: true,
    filter(event, player) {
      var evt = event.getl(player);
      if (!evt || !evt.es || !evt.es.length) {
        return false;
      }
      for (var i of evt.es) {
        if (i.name.indexOf("changandajian_equip") == 0) {
          return true;
        }
      }
      return false;
    },
    getEffect(player, target) {
      if (player == target) {
        return 0;
      }
      var getRaw = function() {
        var att = get.attitude(player, target);
        if (att > 0) {
          if (target.countCards("j", function(card) {
            var cardj = card.viewAs ? { name: card.viewAs } : card;
            return get.effect(target, cardj, target, player) < 0;
          }) > 0) {
            return 3;
          }
          if (target.getEquip("baiyin") && target.isDamaged() && get.recoverEffect(target, player, player) > 0) {
            if (target.hp == 1 && !target.hujia) {
              return 1.6;
            }
          }
          if (target.countCards("e", function(card) {
            if (get.position(card) == "e") {
              return get.value(card, target) < 0;
            }
          }) > 0) {
            return 1;
          }
        }
        var es = target.getCards("e");
        var noe = es.length == 0 || target.hasSkillTag("noe");
        var noe2 = es.filter(function(esx) {
          return get.value(esx, target) > 0;
        }).length == 0;
        if (noe || noe2) {
          return 0;
        }
        if (att <= 0 && !target.countCards("e")) {
          return 1.5;
        }
        return -1.5;
      };
      return getRaw() * get.attitude(player, target);
    },
    async content(event, trigger, player) {
      let time = 0;
      let recover = 0;
      const evt = trigger.getl(player);
      for (const card of evt.es) {
        if (card.name.indexOf("changandajian_equip") === 0) {
          time++;
        }
        if (card.name === "changandajian_equip2") {
          recover++;
        }
      }
      if (recover > 0) {
        await player.recover(recover);
      }
      for (let i = 0; i < time && game.hasPlayer((current) => current.countCards("ej") > 0); i++) {
        let result = await player.chooseTarget(true, "\u9009\u62E9\u4E00\u540D\u88C5\u5907\u533A\u6216\u5224\u5B9A\u533A\u6709\u724C\u7684\u89D2\u8272", (card2, player2, target2) => target2.countCards("ej") > 0).set("ai", (target2) => lib.skill.changandajian_destroy.getEffect(_status.event.player, target2)).forResult();
        if (!result.bool) {
          return;
        }
        const target = result.targets[0];
        player.line(target, "green");
        result = await player.choosePlayerCard(target, true, "ej").forResult();
        if (!result.bool) {
          return;
        }
        const card = result.cards[0];
        const num = get.number(card);
        if (typeof get.strNumber(num, false) === "string") {
          if (lib.filter.canBeGained(card, player, target)) {
            await player.gain(card, target, "give", "bySelf");
          }
        } else if (lib.filter.canBeDiscarded(card, player, target)) {
          await target.discard(card);
        }
      }
    }
  },
  dili: {
    audio: 2,
    trigger: {
      global: "phaseBefore",
      player: "enterGame"
    },
    forced: true,
    filter(event, player) {
      if (player.storage.dili) {
        return false;
      }
      if (event.name != "phase") {
        return true;
      }
      if (game.phaseNumber == 0) {
        return true;
      }
      return player.name == "key_shiki";
    },
    async content(event, trigger, player) {
      player.storage.dili = true;
      const skill = ["dili_shengzhi", "dili_chigang", "dili_qionglan", "dili_quandao", "dili_jiaohui", "dili_yuanlv"].randomGet();
      player.addSkill(skill);
      game.log(player, '\u89E3\u9501\u4E86<span style="font-family: yuanli">\u4E1C\u5434\u547D\u8FD0\u7EBF</span>\uFF1A', "#g\u3010" + get.translation(skill) + "\u3011");
    },
    derivation: ["dili_shengzhi", "dili_chigang", "dili_qionglan", "dili_quandao", "dili_jiaohui", "dili_yuanlv", "gzyinghun", "hongde", "rebingyi", "xinfu_guanwei", "bizheng", "xinanguo", "shelie", "wengua", "rebotu", "rezhiheng", "jiexun", "reanxu", "xiashu", "rejieyin", "oldimeng", "xinfu_guanchao", "drlt_jueyan", "lanjiang"],
    subSkill: {
      shengzhi: {
        audio: 2,
        trigger: { player: "useCard" },
        forced: true,
        filter(event, player) {
          var num = get.number(event.card);
          if (typeof num != "number") {
            return false;
          }
          if (num <= 1) {
            return false;
          }
          for (var i = 2; i <= Math.sqrt(num); i++) {
            if (num % i == 0) {
              return false;
            }
          }
          if (!player.storage.yuheng) {
            return false;
          }
          var list = ["gzyinghun", "hongde", "rebingyi"];
          for (var i of list) {
            if (!player.storage.yuheng.includes(i)) {
              return false;
            }
          }
          return true;
        },
        async content(event, trigger, player) {
          trigger.directHit.addArray(game.filterPlayer((current) => current != player));
        },
        init(player, skill) {
          player.markAuto("yuheng_current", ["gzyinghun", "hongde", "rebingyi"]);
        },
        mark: true,
        ai: {
          directHit_ai: true,
          skillTagFilter(player, tag, arg) {
            if (arg && arg.card) {
              var num = get.number(arg.card);
              if (typeof num != "number") {
                return false;
              }
              if (num <= 1) {
                return false;
              }
              for (var i = 2; i <= Math.sqrt(num); i++) {
                if (num % i == 0) {
                  return false;
                }
              }
              return true;
            }
            return false;
          }
        },
        intro: {
          name: "\u547D\u8FD0\u7EBF\uFF1A\u5723\u8D28",
          content(storage, player) {
            var finished = [], unfinished = ["gzyinghun", "hongde", "rebingyi"];
            if (player.storage.yuheng) {
              for (var i = 0; i < unfinished.length; i++) {
                if (player.storage.yuheng.includes(unfinished[i])) {
                  finished.push(unfinished[i]);
                  unfinished.splice(i--, 1);
                }
              }
            }
            var str = "";
            if (unfinished.length) {
              str += "<li>\u672A\u83B7\u5F97\uFF1A" + get.translation(unfinished) + "<br>";
            }
            if (finished.length) {
              str += "<li>\u5DF2\u83B7\u5F97\u8FC7\uFF1A" + get.translation(finished) + "<br>";
            }
            str += "<li>\u9501\u5B9A\u6280\u3002\u82E5\u4F60\u56E0\u3016\u9A6D\u8861\u3017\u83B7\u5F97\u8FC7\u3016\u82F1\u9B42\u3017\u3016\u5F18\u5FB7\u3017\u3016\u79C9\u58F9\u3017\uFF0C\u5219\u5F53\u4F60\u4F7F\u7528\u70B9\u6570\u4E3A\u8D28\u6570\u7684\u724C\u65F6\uFF0C\u6B64\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002";
            return str;
          }
        }
      },
      chigang: {
        audio: 2,
        trigger: { player: "phaseChange" },
        forced: true,
        filter(event, player) {
          var _a;
          if (!((_a = player.storage.yuheng) == null ? void 0 : _a.length)) {
            return false;
          }
          const list = ["xinfu_guanwei", "bizheng", "xinanguo"];
          if (list.some((skill) => !player.storage.yuheng.includes(skill))) {
            return false;
          }
          return event.phaseList[event.num].indexOf("phaseJudge") != -1;
        },
        async content(event, trigger, player) {
          trigger.phaseList[trigger.num] = `phaseDraw|${event.name}`;
          await game.delayx();
        },
        init(player, skill) {
          player.markAuto("yuheng_current", ["xinfu_guanwei", "bizheng", "xinanguo"]);
        },
        ai: {
          effect: {
            target(card) {
              if (get.type(card) == "delay") {
                return "zeroplayertarget";
              }
            }
          }
        },
        mark: true,
        intro: {
          name: "\u547D\u8FD0\u7EBF\uFF1A\u6301\u7EB2",
          content(storage, player) {
            var finished = [], unfinished = ["xinfu_guanwei", "bizheng", "xinanguo"];
            if (player.storage.yuheng) {
              for (var i = 0; i < unfinished.length; i++) {
                if (player.storage.yuheng.includes(unfinished[i])) {
                  finished.push(unfinished[i]);
                  unfinished.splice(i--, 1);
                }
              }
            }
            var str = "";
            if (unfinished.length) {
              str += "<li>\u672A\u83B7\u5F97\uFF1A" + get.translation(unfinished) + "<br>";
            }
            if (finished.length) {
              str += "<li>\u5DF2\u83B7\u5F97\u8FC7\uFF1A" + get.translation(finished) + "<br>";
            }
            str += "<li>\u9501\u5B9A\u6280\u3002\u82E5\u4F60\u56E0\u3016\u9A6D\u8861\u3017\u83B7\u5F97\u8FC7\u3016\u89C2\u5FAE\u3017\u3016\u5F3C\u653F\u3017\u3016\u5B89\u56FD\u3017\uFF0C\u5219\u5F53\u4F60\u7684\u5224\u5B9A\u9636\u6BB5\u5F00\u59CB\u524D\uFF0C\u4F60\u8DF3\u8FC7\u6B64\u9636\u6BB5\u5E76\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\u6478\u724C\u9636\u6BB5\u3002";
            return str;
          }
        }
      },
      qionglan: {
        audio: 2,
        init(player, skill) {
          player.markAuto("yuheng_current", ["shelie", "wengua", "rebotu"]);
        },
        trigger: { player: "useSkillAfter" },
        forced: true,
        limited: true,
        filter(event, player) {
          if (!player.storage.yuheng || event.skill != "yuheng") {
            return false;
          }
          var list = ["shelie", "wengua", "rebotu"];
          for (var i of list) {
            if (!player.storage.yuheng.includes(i)) {
              return false;
            }
          }
          return true;
        },
        async content(event, trigger, player) {
          player.awakenSkill(event.name);
          const list = ["dili_shengzhi", "dili_chigang", "dili_quandao", "dili_jiaohui", "dili_yuanlv"];
          const list2 = list.randomRemove(2);
          if (list2.includes("dili_quandao") && list2.includes("dili_jiaohui")) {
            list2.randomRemove(1);
            list2.push(list.randomGet());
          }
          for (const skill of list2) {
            player.addSkill(skill);
            game.log(player, '\u89E3\u9501\u4E86<span style="font-family: yuanli">\u4E1C\u5434\u547D\u8FD0\u7EBF</span>\uFF1A', "#g\u3010" + get.translation(skill) + "\u3011");
          }
        },
        mark: true,
        intro: {
          name: "\u547D\u8FD0\u7EBF\uFF1A\u7A79\u89C8",
          content(storage, player) {
            var finished = [], unfinished = ["shelie", "wengua", "rebotu"];
            if (player.storage.yuheng) {
              for (var i = 0; i < unfinished.length; i++) {
                if (player.storage.yuheng.includes(unfinished[i])) {
                  finished.push(unfinished[i]);
                  unfinished.splice(i--, 1);
                }
              }
            }
            var str = "";
            if (unfinished.length) {
              str += "<li>\u672A\u83B7\u5F97\uFF1A" + get.translation(unfinished) + "<br>";
            }
            if (finished.length) {
              str += "<li>\u5DF2\u83B7\u5F97\u8FC7\uFF1A" + get.translation(finished) + "<br>";
            }
            str += '<li>\u9501\u5B9A\u6280\uFF0C\u9650\u5B9A\u6280\u3002\u82E5\u4F60\u56E0\u3016\u9A6D\u8861\u3017\u83B7\u5F97\u8FC7\u3016\u6D89\u730E\u3017\u3016\u95EE\u5366\u3017\u3016\u535A\u56FE\u3017\uFF0C\u5219\u5F53\u4F60\u53D1\u52A8\u7684\u3016\u9A6D\u8861\u3017\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u968F\u673A\u83B7\u5F97\u4E24\u6761\u5176\u4ED6<span style="font-family: yuanli">\u4E1C\u5434\u547D\u8FD0\u7EBF</span>\u3002';
            return str;
          }
        }
      },
      quandao: {
        audio: 2,
        mod: {
          cardname(card, player) {
            if (player.storage.yuheng && typeof get.strNumber(card.number, false) === "string") {
              var list = ["rezhiheng", "jiexun", "reanxu"];
              for (var i of list) {
                if (!player.storage.yuheng.includes(i)) {
                  return;
                }
              }
              return "tiaojiyanmei";
            }
          }
        },
        init(player, skill) {
          player.markAuto("yuheng_current", ["rezhiheng", "jiexun", "reanxu"]);
        },
        mark: true,
        intro: {
          name: "\u547D\u8FD0\u7EBF\uFF1A\u6743\u9053",
          content(storage, player) {
            var finished = [], unfinished = ["rezhiheng", "jiexun", "reanxu"];
            if (player.storage.yuheng) {
              for (var i = 0; i < unfinished.length; i++) {
                if (player.storage.yuheng.includes(unfinished[i])) {
                  finished.push(unfinished[i]);
                  unfinished.splice(i--, 1);
                }
              }
            }
            var str = "";
            if (unfinished.length) {
              str += "<li>\u672A\u83B7\u5F97\uFF1A" + get.translation(unfinished) + "<br>";
            }
            if (finished.length) {
              str += "<li>\u5DF2\u83B7\u5F97\u8FC7\uFF1A" + get.translation(finished) + "<br>";
            }
            str += "<li>\u9501\u5B9A\u6280\u3002\u82E5\u4F60\u56E0\u3016\u9A6D\u8861\u3017\u83B7\u5F97\u8FC7\u3016\u5236\u8861\u3017\u3016\u8BEB\u8BAD\u3017\u3016\u5B89\u6064\u3017\uFF0C\u5219\u4F60\u624B\u724C\u533A\u5185\u70B9\u6570\u4E3A\u5B57\u6BCD\u7684\u724C\u7684\u724C\u540D\u89C6\u4E3A\u3010\u8C03\u5242\u76D0\u6885\u3011\u3002";
            return str;
          }
        }
      },
      jiaohui: {
        audio: 2,
        mod: {
          cardname(card, player) {
            if (player.countCards("h") == 1 && player.storage.yuheng) {
              var list = ["xiashu", "rejieyin", "oldimeng"];
              for (var i of list) {
                if (!player.storage.yuheng.includes(i)) {
                  return;
                }
              }
              return "yuanjiao";
            }
          }
        },
        init(player, skill) {
          player.markAuto("yuheng_current", ["xiashu", "rejieyin", "oldimeng"]);
        },
        mark: true,
        intro: {
          name: "\u547D\u8FD0\u7EBF\uFF1A\u4EA4\u8F89",
          content(storage, player) {
            var finished = [], unfinished = ["xiashu", "rejieyin", "oldimeng"];
            if (player.storage.yuheng) {
              for (var i = 0; i < unfinished.length; i++) {
                if (player.storage.yuheng.includes(unfinished[i])) {
                  finished.push(unfinished[i]);
                  unfinished.splice(i--, 1);
                }
              }
            }
            var str = "";
            if (unfinished.length) {
              str += "<li>\u672A\u83B7\u5F97\uFF1A" + get.translation(unfinished) + "<br>";
            }
            if (finished.length) {
              str += "<li>\u5DF2\u83B7\u5F97\u8FC7\uFF1A" + get.translation(finished) + "<br>";
            }
            str += "<li>\u9501\u5B9A\u6280\u3002\u82E5\u4F60\u56E0\u3016\u9A6D\u8861\u3017\u83B7\u5F97\u8FC7\u3016\u4E0B\u4E66\u3017\u3016\u7ED3\u59FB\u3017\u3016\u7F14\u76DF\u3017\uFF0C\u4E14\u4F60\u7684\u624B\u724C\u6570\u4E3A1\uFF0C\u5219\u6B64\u724C\u7684\u724C\u540D\u89C6\u4E3A\u3010\u8FDC\u4EA4\u8FD1\u653B\u3011\u3002";
            return str;
          }
        }
      },
      yuanlv: {
        audio: 2,
        init(player, skill) {
          _status.changandajian_cardcolor = 0;
          player.markAuto("yuheng_current", ["xinfu_guanchao", "drlt_jueyan", "lanjiang"]);
        },
        trigger: { player: "useCardToTargeted" },
        forced: true,
        filter(event, player) {
          if (get.type(event.card, null, false) != "equip" || player != event.target || event.card.name.indexOf("changandajian_equip") == 0) {
            return false;
          }
          if (!player.storage.yuheng) {
            return false;
          }
          var list = ["xinfu_guanchao", "drlt_jueyan", "lanjiang"];
          for (var i of list) {
            if (!player.storage.yuheng.includes(i)) {
              return false;
            }
          }
          var type = get.subtype(event.card);
          if (lib.card["changandajian_" + type] && player.hasEquipableSlot(type)) {
            return true;
          }
          return false;
        },
        async content(event, trigger, player) {
          const cards2 = trigger.cards.filterInD();
          if (cards2.length > 0) {
            await game.cardsDiscard(cards2);
          }
          const type = get.subtype(trigger.card);
          const card = game.createCard("changandajian_" + type, _status.changandajian_cardcolor++ % 2 ? "spade" : "heart", 10);
          await player.useCard(card, player);
        },
        mark: true,
        intro: {
          name: "\u547D\u8FD0\u7EBF\uFF1A\u6E0A\u8651",
          content(storage, player) {
            var finished = [], unfinished = ["xinfu_guanchao", "drlt_jueyan", "lanjiang"];
            if (player.storage.yuheng) {
              for (var i = 0; i < unfinished.length; i++) {
                if (player.storage.yuheng.includes(unfinished[i])) {
                  finished.push(unfinished[i]);
                  unfinished.splice(i--, 1);
                }
              }
            }
            var str = "";
            if (unfinished.length) {
              str += "<li>\u672A\u83B7\u5F97\uFF1A" + get.translation(unfinished) + "<br>";
            }
            if (finished.length) {
              str += "<li>\u5DF2\u83B7\u5F97\u8FC7\uFF1A" + get.translation(finished) + "<br>";
            }
            str += "<li>\u9501\u5B9A\u6280\u3002\u82E5\u4F60\u56E0\u3016\u9A6D\u8861\u3017\u83B7\u5F97\u8FC7\u3016\u89C2\u6F6E\u3017\u3016\u51B3\u5830\u3017\u3016\u6F9C\u7586\u3017\uFF0C\u5219\u5F53\u4F60\u6210\u4E3A\u81EA\u5DF1\u4F7F\u7528\u7684\u88C5\u5907\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u5C06\u6B64\u724C\u7F6E\u4E8E\u5F03\u724C\u5806\uFF0C\u7136\u540E\u4F7F\u7528\u4E00\u5F20\u4E0E\u6B64\u88C5\u5907\u724C\u526F\u7C7B\u522B\u76F8\u540C\u7684\u3010\u957F\u5B89\u5927\u8230\u3011\u3002";
            return str;
          }
        }
      }
    },
    ai: {
      combo: "yuheng"
    }
  },
  yuheng: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    async content(event, trigger, player) {
      let skills2 = player.getSkills(null, false, false).filter((skill) => {
        if (skill == "yuheng") {
          return false;
        }
        const info = get.info(skill);
        return info && !info.charlotte && !get.is.locked(skill);
      });
      if (skills2.length) {
        player.removeSkills(skills2);
      }
      const list1 = ["dili_shengzhi", "dili_chigang", "dili_qionglan", "dili_quandao", "dili_jiaohui", "dili_yuanlv"];
      const list2 = ["gzyinghun", "hongde", "rebingyi", "xinfu_guanwei", "bizheng", "xinanguo", "shelie", "wengua", "rebotu", "rezhiheng", "jiexun", "reanxu", "xiashu", "rejieyin", "oldimeng", "xinfu_guanchao", "drlt_jueyan", "lanjiang"];
      const list3 = [];
      if (!player.storage.yuheng_full) {
        player.storage.yuheng_full = list2.slice(0);
      }
      if (player.getStorage("yuheng_current").length == 0) {
        for (let i = 0; i < list1.length; i++) {
          if (player.hasSkill(list1[i])) {
            for (var j = 0; j < 3; j++) {
              list3.add(list2[i * 3 + j]);
            }
          }
        }
        if (!player.storage.yuheng_current) {
          player.storage.yuheng_current = list3.slice(0);
        }
      }
      let fullskills, currentskills;
      if (player.storage.yuheng_full && player.storage.yuheng_full.length) {
        fullskills = player.storage.yuheng_full;
      } else {
        fullskills = list2.slice(0);
      }
      if (player.storage.yuheng_current && player.storage.yuheng_current.length) {
        currentskills = player.storage.yuheng_current;
      } else {
        currentskills = list3.slice(0);
      }
      skills2 = [];
      const evtx = event.getParent("phaseUse");
      if (currentskills.length > 0 && !player.hasHistory("useSkill", (evt) => {
        if (evt.skill == "yuheng" || evt.type != "player" || !evt.sourceSkill) {
          return false;
        }
        const info1 = get.info(evt.skill);
        if (info1.charlotte) {
          return false;
        }
        const info = get.info(evt.sourceSkill);
        if (info.charlotte || get.is.locked(evt.skill)) {
          return false;
        }
        return evt.event.getParent("phaseUse") == evtx;
      })) {
        fullskills.randomSort();
        currentskills.randomSort();
        for (let i = 0; i < fullskills.length; i++) {
          for (let j2 = 0; j2 < currentskills.length; j2++) {
            if (fullskills[i] != currentskills[j2] || i == fullskills.length - 1 && j2 == currentskills.length - 1) {
              skills2.add(fullskills.splice(i--, 1)[0]);
              skills2.add(currentskills.splice(j2--, 1)[0]);
              break;
            }
          }
          if (skills2.length > 0) {
            break;
          }
        }
      } else {
        skills2.add(fullskills.randomRemove(1)[0]);
      }
      for (const skill of skills2) {
        player.addSkills(skill);
      }
      player.markAuto("yuheng", skills2);
    },
    ai: {
      order(item, player) {
        var evtx = _status.event.getParent("phaseUse");
        if (!player.hasHistory("useSkill", function(evt) {
          if (evt.skill == "yuheng" || evt.type != "player" || !evt.sourceSkill) {
            return false;
          }
          var info1 = get.info(evt.skill);
          if (info1.charlotte) {
            return false;
          }
          var info = get.info(evt.sourceSkill);
          if (info.charlotte || get.is.locked(evt.skill)) {
            return false;
          }
          return evt.event.getParent("phaseUse") == evtx;
        })) {
          return 11;
        }
        return 0.8;
      },
      result: { player: 1 }
    },
    group: "yuheng_losehp",
    subSkill: {
      losehp: {
        audio: "yuheng",
        trigger: { player: "phaseUseEnd" },
        forced: true,
        locked: false,
        filter(event, player) {
          return !player.hasHistory("useSkill", function(evt) {
            if (evt.skill != "yuheng") {
              return false;
            }
            return evt.event.getParent("phaseUse") == event;
          });
        },
        async content(event, trigger, player) {
          await player.loseHp();
        }
      }
    }
  },
  wuhun2: { audio: 2 },
  new_wuhun: {
    audio: "wuhun2",
    audioname2: { sxrm_caocao: "wuhun_sxrm_caocao", tw_sxrm_caocao: "wuhun_sxrm_caocao" },
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return event.source && event.source.isIn();
    },
    forced: true,
    logTarget: "source",
    async content(event, trigger, player) {
      trigger.source.addMark("new_wuhun", trigger.num);
    },
    group: "new_wuhun_die",
    ai: {
      notemp: true,
      effect: {
        target: (card, player, target) => {
          if (!target.hasFriend()) {
            return;
          }
          let rec = get.tag(card, "recover"), damage = get.tag(card, "damage");
          if (!rec && !damage) {
            return;
          }
          if (damage && player.hasSkillTag("jueqing", false, target)) {
            return 1.7;
          }
          let die = [null, 1], temp;
          game.filterPlayer((i) => {
            temp = i.countMark("new_wuhun");
            if (i === player && target.hp + target.hujia > 1) {
              temp++;
            }
            if (temp > die[1]) {
              die = [i, temp];
            } else if (temp === die[1]) {
              if (!die[0]) {
                die = [i, temp];
              } else if (get.attitude(target, i) < get.attitude(target, die[0])) {
                die = [i, temp];
              }
            }
          });
          if (die[0]) {
            if (damage) {
              return [1, 0, 1, -6 * get.sgnAttitude(player, die[0]) / Math.max(1, target.hp)];
            }
            return [1, 6 * get.sgnAttitude(player, die[0]) / Math.max(1, target.hp)];
          }
        }
      }
    },
    marktext: "\u9B47",
    intro: {
      name: "\u68A6\u9B47",
      content: "mark",
      onunmark: true
    },
    subSkill: {
      die: {
        audio: "wuhun2",
        trigger: { player: "die" },
        filter(event, player) {
          return game.hasPlayer(function(current) {
            return current != player && current.hasMark("new_wuhun");
          });
        },
        forced: true,
        direct: true,
        forceDie: true,
        skillAnimation: true,
        animationColor: "soil",
        async content(event, trigger, player) {
          let maxNum = 0;
          for (const current of game.players) {
            if (current === player) {
              continue;
            }
            const markNum = current.countMark("new_wuhun");
            maxNum = Math.max(maxNum, markNum);
          }
          const num = maxNum;
          let result = await player.chooseTarget(true, "\u8BF7\u9009\u62E9\u3010\u6B66\u9B42\u3011\u7684\u76EE\u6807", "\u4EE4\u5176\u8FDB\u884C\u5224\u5B9A\uFF0C\u82E5\u5224\u5B9A\u7ED3\u679C\u4E0D\u4E3A\u3010\u6843\u3011\u6216\u3010\u6843\u56ED\u7ED3\u4E49\u3011\uFF0C\u5219\u5176\u6B7B\u4EA1", (card, player2, target2) => {
            return target2 != player2 && target2.countMark("new_wuhun") == _status.event.num;
          }).set("ai", (target2) => -get.attitude(_status.event.player, target2)).set("forceDie", true).set("num", num).forResult();
          if (!result.bool) {
            return;
          }
          const target = result.targets[0];
          event.target = target;
          player.logSkill("new_wuhun_die", target);
          player.line(target, { color: [255, 255, 0] });
          await game.delay(2);
          result = await target.judge((card) => ["tao", "taoyuan"].includes(card.name) ? 10 : -10).set("judge2", (result2) => !result2.bool).forResult();
          if (!result.bool) {
            await target.die();
          }
        }
      }
    }
  },
  new_guixin: {
    audio: "guixin",
    trigger: {
      player: "damageEnd"
    },
    filter(event, player) {
      return game.hasPlayer((cur) => {
        return cur !== player && cur.countCards("hej") > 0;
      });
    },
    check(event, player) {
      if (player.isTurnedOver() || event.num > 1) {
        return true;
      }
      var num = game.countPlayer(function(current) {
        if (current.countCards("he") && current != player && get.attitude(player, current) <= 0) {
          return true;
        }
        if (current.countCards("j") && current != player && get.attitude(player, current) > 0) {
          return true;
        }
      });
      return num >= 2;
    },
    getIndex(event, player) {
      return event.num;
    },
    async content(event, trigger, player) {
      let targets = game.filterPlayer();
      targets.remove(player);
      targets.sort(lib.sort.seat);
      player.line(targets, "green");
      const control = await player.chooseControl("\u624B\u724C\u533A", "\u88C5\u5907\u533A", "\u5224\u5B9A\u533A").set("ai", function() {
        if (game.hasPlayer(function(current) {
          return current.countCards("j") && current != player && get.attitude(player, current) > 0;
        })) {
          return 2;
        }
        return Math.floor(Math.random() * 3);
      }).set("prompt", "\u8BF7\u9009\u62E9\u4F18\u5148\u83B7\u5F97\u7684\u533A\u57DF").forResult();
      const range = {
        \u624B\u724C\u533A: ["h", "e", "j"],
        \u88C5\u5907\u533A: ["e", "h", "j"],
        \u5224\u5B9A\u533A: ["j", "h", "e"]
      }[control.control || "\u624B\u724C\u533A"];
      while (targets.length > 0) {
        const target = targets.shift();
        for (var i = 0; i < range.length; i++) {
          var cards2 = target.getCards(range[i]);
          if (cards2.length) {
            var card = cards2.randomGet();
            await player.gain(card, target, "giveAuto", "bySelf");
            break;
          }
        }
      }
      await player.turnOver();
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      threaten(player, target) {
        if (target.hp == 1) {
          return 2.5;
        }
        return 1;
      },
      effect: {
        target(card, player, target) {
          if (!target._new_guixin_eff && get.tag(card, "damage") && target.hp > (player.hasSkillTag("damageBonus", true, {
            card,
            target
          }) ? 2 : 1)) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            target._new_guixin_eff = true;
            let gain = game.countPlayer(function(current) {
              if (target == current) {
                return 0;
              }
              if (get.attitude(target, current) > 0) {
                if (current.hasCard((cardx) => lib.filter.canBeGained(cardx, target, current, "new_guixin") && get.effect(current, cardx, current, current) < 0, "j")) {
                  return 1.3;
                }
                return 0;
              }
              if (current.hasCard((cardx) => lib.filter.canBeGained(cardx, target, current, "new_guixin") && get.effect(current, cardx, current, current) > 0, "e")) {
                return 1.1;
              }
              if (current.hasCard((cardx) => lib.filter.canBeGained(cardx, target, current, "new_guixin"), "h")) {
                return 0.9;
              }
              return 0;
            });
            if (target.isTurnedOver()) {
              gain += 2.3;
            } else {
              gain -= 2.3;
            }
            delete target._new_guixin_eff;
            return [1, Math.max(0, gain)];
          }
        }
      }
    }
  },
  ol_shenfen: {
    audio: 2,
    enable: "phaseUse",
    filter(event, player) {
      return player.countMark("baonu") >= 6;
    },
    usable: 1,
    skillAnimation: true,
    animationColor: "metal",
    async content(event, trigger, player) {
      player.removeMark("baonu", 6);
      const targets = game.filterPlayer((target) => target !== player);
      player.line(targets, "green");
      await game.doAsyncInOrder(targets, (target) => target.damage("nocard"));
      await game.doAsyncInOrder(targets, async (target) => {
        const cards2 = target.getCards("e");
        await target.discard(cards2).set("delay", false);
        if (cards2.length) {
          await game.delay(0.5);
        }
      });
      await game.doAsyncInOrder(targets, async (target) => {
        const num = target.countCards("h");
        await target.chooseToDiscard(4, "h", true).set("delay", false);
        if (num > 0) {
          await game.delay(0.5);
        }
      });
      await player.turnOver();
    },
    ai: {
      combo: "baonu",
      order: 10,
      result: {
        player(player) {
          return game.countPlayer(function(current) {
            if (current != player) {
              return get.sgn(get.damageEffect(current, player, player));
            }
          });
        }
      }
    }
  },
  ol_wuqian: {
    audio: 2,
    enable: "phaseUse",
    derivation: "wushuang",
    filter(event, player) {
      return player.countMark("baonu") >= 2 && game.hasPlayer((target) => lib.skill.ol_wuqian.filterTarget(null, player, target));
    },
    filterTarget(card, player, target) {
      return target != player && !target.hasSkill("ol_wuqian_targeted");
    },
    async content(event, trigger, player) {
      const { target } = event;
      player.removeMark("baonu", 2);
      await player.addTempSkills("wushuang");
      player.popup("\u65E0\u53CC");
      target.addTempSkill("ol_wuqian_targeted");
    },
    ai: {
      order: 9,
      result: {
        target(player, target) {
          if (player.countCards("hs", (card) => {
            if (!player.getCardUsable({ name: card.name })) {
              return false;
            }
            if (!player.canUse(card, target)) {
              return false;
            }
            var eff1 = get.effect(target, card, player, player);
            _status.baonuCheck = true;
            var eff2 = get.effect(target, card, player, player);
            delete _status.baonuCheck;
            return eff2 > Math.max(0, eff1);
          })) {
            return -1;
          }
          return 0;
        }
      },
      combo: "baonu"
    },
    global: "ol_wuqian_ai",
    subSkill: {
      targeted: {
        charlotte: true,
        ai: { unequip2: true }
      },
      ai: {
        ai: {
          unequip2: true,
          skillTagFilter(player) {
            if (!_status.baonuCheck) {
              return false;
            }
          }
        }
      }
    }
  },
  wumou: {
    audio: 2,
    trigger: { player: "useCard" },
    forced: true,
    filter(event) {
      return get.type(event.card) == "trick";
    },
    async content(event, trigger, player) {
      if (!player.hasMark("baonu")) {
        await player.loseHp();
        return;
      }
      const result = await player.chooseControlList(["\u79FB\u53BB\u4E00\u679A\u3010\u66B4\u6012\u3011\u6807\u8BB0", "\u5931\u53BB1\u70B9\u4F53\u529B"], true).set("ai", (event2, player2) => {
        if (get.effect(player2, { name: "losehp" }, player2, player2) >= 0) {
          return 1;
        }
        if (player2.countMark("baonu") > 6) {
          return 0;
        }
        if (player2.hp + player2.countCards("h", "tao") > 3) {
          return 1;
        }
        return 0;
      }).forResult();
      if (result.index == 0) {
        player.removeMark("baonu", 1);
      } else {
        await player.loseHp();
      }
    },
    ai: {
      effect: {
        player_use(card, player) {
          if (get.type(card) == "trick" && get.value(card) < 6) {
            return [0, -2];
          }
        }
      },
      neg: true
    }
  },
  qinyin: {
    audio: 2,
    audioname: ["mb_zhouyu"],
    trigger: { player: "phaseDiscardEnd" },
    direct: true,
    logAudio: (index) => typeof index === "number" ? "qinyin" + index + ".mp3" : 2,
    logAudio2: {
      mb_zhouyu: (index) => typeof index === "number" ? `qinyin_mb_zhouyu${index}.mp3` : 2
    },
    filter(event, player) {
      var cards2 = [];
      player.getHistory("lose", function(evt) {
        if (evt.type == "discard" && evt.getParent("phaseDiscard") == event) {
          cards2.addArray(evt.cards2);
        }
      });
      return cards2.length > 1;
    },
    async content(event, trigger, player) {
      event.forceDie = true;
      if (typeof event.count !== "number") {
        event.count = 1;
      }
      for (let time = event.count; time > 0; time--) {
        let recover = 0;
        let lose = 0;
        const players = game.filterPlayer();
        for (const current of players) {
          if (current.hp < current.maxHp) {
            if (get.attitude(player, current) > 0) {
              if (current.hp < 2) {
                lose--;
                recover += 0.5;
              }
              lose--;
              recover++;
            } else if (get.attitude(player, current) < 0) {
              if (current.hp < 2) {
                lose++;
                recover -= 0.5;
              }
              lose++;
              recover--;
            }
          } else {
            if (get.attitude(player, current) > 0) {
              lose--;
            } else if (get.attitude(player, current) < 0) {
              lose++;
            }
          }
        }
        get.prompt("qinyin") + "\uFF08\u5269\u4F59" + get.cnNumber(time) + "\u6B21\uFF09";
        const next = player.chooseControl("\u5931\u53BB\u4F53\u529B", "\u56DE\u590D\u4F53\u529B", "cancel2", ui.create.dialog(get.prompt("qinyin"), "hidden"));
        next.set("ai", () => {
          if (lose > recover && lose > 0) {
            return 0;
          }
          if (lose < recover && recover > 0) {
            return 1;
          }
          return 2;
        });
        const result = await next.forResult();
        if (result.control === "cancel2") {
          return;
        }
        player.logSkill("qinyin", null, null, null, [result.control == "\u56DE\u590D\u4F53\u529B" ? 2 : 1]);
        const bool = result.control === "\u56DE\u590D\u4F53\u529B";
        await game.doAsyncInOrder(game.filterPlayer(), async (target) => {
          if (bool) {
            await target.recover();
          } else {
            await target.loseHp();
          }
        });
      }
    },
    ai: {
      expose: 0.1,
      threaten: 2
    }
  },
  lianpo: {
    audio: 2,
    audioname: ["new_simayi"],
    trigger: { global: "phaseAfter" },
    frequent: true,
    filter(event, player) {
      return player.getStat("kill") > 0;
    },
    async content(event, trigger, player) {
      player.insertPhase();
    }
  },
  baonu: {
    audio: 2,
    marktext: "\u66B4",
    trigger: {
      source: "damageSource",
      player: ["damageEnd", "enterGame"],
      global: "phaseBefore"
    },
    forced: true,
    filter(event) {
      return event.name != "damage" && (event.name != "phase" || game.phaseNumber == 0) || event.num > 0;
    },
    async content(event, trigger, player) {
      player.addMark("baonu", trigger.name == "damage" ? trigger.num : 2);
    },
    intro: {
      name: "\u66B4\u6012",
      content: "mark"
    },
    ai: {
      combo: "ol_shenfen",
      maixie: true,
      maixie_hp: true
    }
  },
  shenfen: {
    audio: 2,
    unique: true,
    enable: "phaseUse",
    filter(event, player) {
      return player.storage.baonu >= 6;
    },
    skillAnimation: true,
    animationColor: "metal",
    limited: true,
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.storage.baonu -= 6;
      player.markSkill("baonu");
      player.syncStorage("baonu");
      event.targets = game.filterPlayer();
      event.targets.remove(player);
      event.targets2 = event.targets.slice(0);
      player.line(event.targets, "green");
      await game.doAsyncInOrder(event.targets, (target) => target.damage());
      await game.doAsyncInOrder(event.targets2, async (target) => {
        if (target && target.countCards("he")) {
          await target.chooseToDiscard("he", true, 4);
        }
      });
    },
    ai: {
      order: 10,
      result: {
        player(player) {
          return game.countPlayer(function(current) {
            if (current != player) {
              return get.sgn(get.damageEffect(current, player, player));
            }
          });
        }
      },
      combo: "baonu"
    }
  },
  wuqian: {
    audio: 2,
    enable: "phaseUse",
    derivation: "wushuang",
    filter(event, player) {
      return player.storage.baonu >= 2 && !player.hasSkill("wushuang");
    },
    async content(event, trigger, player) {
      player.storage.baonu -= 2;
      player.addTempSkill("wushuang");
    },
    ai: {
      order: 5,
      result: {
        player(player) {
          if (!player.storage.shenfen) {
            return 0;
          }
          var cards2 = player.getCards("h", "sha");
          if (cards2.length) {
            if (game.hasPlayer(function(current) {
              return player.canUse("sha", current) && get.effect(current, cards2[0], player, player) > 0 && current.hasShan();
            })) {
              return 1;
            }
          }
          return 0;
        }
      },
      combo: "baonu"
    }
  },
  renjie: {
    audio: "renjie2",
    trigger: { player: "damageEnd" },
    forced: true,
    group: "renjie2",
    filter(event) {
      return event.num > 0;
    },
    async content(event, trigger, player) {
      player.addMark("renjie", trigger.num);
    },
    intro: {
      name2: "\u5FCD",
      content: "mark"
    },
    marktext: "\u5FCD",
    ai: {
      maixie: true,
      maixie_hp: true,
      combo: "jilue",
      effect: {
        target(card, player, target) {
          if (!target.hasSkill("sbaiyin") && !target.hasSkill("jilue") || !target.hasFriend()) {
            return;
          }
          if (player.hasSkillTag("jueqing", false, target)) {
            return [1, -2];
          }
          if (get.tag(card, "damage")) {
            if (target.isHealthy() && target.getHp() > 2) {
              if (!target.hasSkill("jilue")) {
                return [0, 1];
              }
              return [0.7, 1];
            }
            return 0.7;
          }
        }
      }
    }
  },
  renjie2: {
    audio: 2,
    mod: {
      aiOrder: (player, card, num) => {
        if (num <= 0 || typeof card !== "object" || !player.isPhaseUsing() || player.isDying()) {
          return num;
        }
        if (player.hasSkill("sbaiyin")) {
          if (player.countMark("renjie") < 4 && player.getUseValue(card) < Math.min(4, player.hp * player.hp / 4)) {
            return 0;
          }
        } else if (player.hasSkill("jilue")) {
          if (player.countMark("renjie") < 3 && player.getUseValue(card) < Math.min(1.8, 0.18 * player.hp * player.hp)) {
            return 0;
          }
        }
      }
    },
    trigger: {
      player: "loseAfter",
      global: "loseAsyncAfter"
    },
    forced: true,
    sourceSkill: "renjie",
    filter(event, player) {
      if (event.type != "discard" || event.getlx === false) {
        return false;
      }
      var evt = event.getParent("phaseDiscard"), evt2 = event.getl(player);
      return evt && evt2 && evt.name == "phaseDiscard" && evt.player == player && evt2.cards2 && evt2.cards2.length > 0;
    },
    async content(event, trigger, player) {
      player.addMark("renjie", trigger.getl(player).cards2.length);
    }
  },
  sbaiyin: {
    skillAnimation: "epic",
    animationColor: "thunder",
    juexingji: true,
    trigger: { player: "phaseZhunbeiBegin" },
    forced: true,
    audio: 2,
    filter(event, player) {
      return player.countMark("renjie") >= 4;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      await player.loseMaxHp();
      await player.addSkills("jilue");
    },
    derivation: ["jilue", "jilue_guicai", "jilue_fangzhu", "jilue_jizhi", "jilue_zhiheng", "jilue_wansha"],
    ai: { combo: "renjie" }
  },
  jilue: {
    audio: 2,
    group: ["jilue_guicai", "jilue_fangzhu", "jilue_wansha", "jilue_zhiheng", "jilue_jizhi"],
    ai: { combo: "renjie" }
  },
  jilue_guicai: {
    audio: 1,
    trigger: { global: "judge" },
    filter(event, player) {
      return player.countCards("hes") > 0 && player.hasMark("renjie");
    },
    async cost(event, trigger, player) {
      const next = player.chooseCard("\u662F\u5426\u5F03\u7F6E\u4E00\u679A\u201C\u5FCD\u201D\uFF0C\u5E76\u53D1\u52A8\u3016\u9B3C\u624D\u3017\uFF1F", "hes", filterCard);
      next.set("ai", processAI);
      event.result = await next.forResult();
      return;
      function filterCard(card) {
        const player2 = get.player();
        const mod2 = game.checkMod(card, player2, "unchanged", "cardEnabled2", player2);
        if (mod2 != "unchanged") {
          return mod2;
        }
        const mod = game.checkMod(card, player2, "unchanged", "cardRespondable", player2);
        if (mod != "unchanged") {
          return mod;
        }
        return true;
      }
      function processAI(card) {
        const trigger2 = get.event().parent._trigger;
        const player2 = get.event().player;
        const result = trigger2.judge(card) - trigger2.judge(trigger2.player.judging[0]);
        const attitude = get.attitude(player2, trigger2.player);
        let val = get.value(card);
        if (get.subtype(card) == "equip2") {
          val /= 2;
        } else {
          val /= 4;
        }
        if (attitude == 0 || result == 0) {
          return 0;
        }
        if (attitude > 0) {
          return result - val;
        }
        return -result - val;
      }
    },
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      const [card] = cards2;
      player.removeMark("renjie", 1);
      await player.respond(cards2, "highlight", "noOrdering");
      if (trigger.player.judging[0].clone) {
        trigger.player.judging[0].clone.delete();
        game.addVideo("deletenode", player, get.cardsInfo([trigger.player.judging[0].clone]));
      }
      await game.cardsDiscard(trigger.player.judging[0]);
      trigger.player.judging[0] = card;
      trigger.orderingCards.addArray(cards2);
      game.log(trigger.player, "\u7684\u5224\u5B9A\u724C\u6539\u4E3A", card);
      await game.delay(2);
    },
    ai: {
      rejudge: true,
      tag: {
        rejudge: 1
      }
    }
  },
  jilue_fangzhu: {
    audio: 1,
    trigger: { player: "damageEnd" },
    //priority:-1,
    filter(event, player) {
      return player.hasMark("renjie");
    },
    async cost(event, trigger, player) {
      const next = player.chooseTarget("\u662F\u5426\u5F03\u7F6E\u4E00\u679A\u201C\u5FCD\u201D\uFF0C\u5E76\u53D1\u52A8\u3010\u653E\u9010\u3011\uFF1F", (card, player2, target) => player2 !== target);
      next.set("ai", processAI);
      event.result = await next.forResult();
      return;
      function processAI(target) {
        if (target.hasSkillTag("noturn")) {
          return 0;
        }
        const player2 = get.player();
        const current = _status.currentPhase;
        const dis = current ? get.distance(current, target, "absolute") : 1;
        const draw = player2.getDamagedHp();
        const att = get.attitude(player2, target);
        if (att == 0) {
          return target.hasJudge("lebu") ? Math.random() / 3 : Math.sqrt(get.threaten(target)) / 5 + Math.random() / 2;
        }
        if (att > 0) {
          if (target.isTurnedOver()) {
            return att + draw;
          }
          if (draw < 4) {
            return -1;
          }
          if (current && target.getSeatNum() > current.getSeatNum()) {
            return att + draw / 3;
          }
          return 10 * Math.sqrt(Math.max(0.01, get.threaten(target))) / (3.5 - draw) + dis / (2 * game.countPlayer());
        } else {
          if (target.isTurnedOver()) {
            return att - draw;
          }
          if (draw >= 5) {
            return -1;
          }
          if (current && target.getSeatNum() <= current.getSeatNum()) {
            return -att + draw / 3;
          }
          return (4.25 - draw) * 10 * Math.sqrt(Math.max(0.01, get.threaten(target))) + 2 * game.countPlayer() / dis;
        }
      }
    },
    logTarget: "targets",
    async content(event, trigger, player) {
      const { targets } = event;
      const [target] = targets;
      player.removeMark("renjie", 1);
      await target.draw(player.maxHp - player.hp);
      await target.turnOver();
    }
  },
  jilue_wansha: {
    audio: 1,
    enable: "phaseUse",
    usable: 1,
    filter(event, player) {
      return player.hasMark("renjie");
    },
    async content(event, trigger, player) {
      player.removeMark("renjie", 1);
      player.addTempSkill("rewansha");
    },
    ai: {
      order: () => {
        let player = _status.event.player;
        if (game.hasPlayer((current) => {
          if (player === current || current.hp > 1 || get.attitude(player, current) >= 0) {
            return false;
          }
          return player.inRange(current) && player.countCards("hs", "sha") && player.getCardUsable("sha") || player.countCards("hs", (card) => get.name(card) !== "sha" && get.tag(card, "damage")) > 1;
        })) {
          return 9.2;
        }
        return 0;
      },
      result: {
        player: 1
      },
      effect: {
        player(card, player, target) {
          if (target && player.hasSkill("rewansha") && target.hp <= 1 && get.tag(card, "damage")) {
            return [1, 0, 1.5, -1.5];
          }
        }
      }
    }
  },
  jilue_zhiheng: {
    audio: 1,
    audioname2: {},
    inherit: "rezhiheng",
    filter(event, player) {
      return player.hasMark("renjie");
    },
    prompt: "\u5F03\u7F6E\u4E00\u679A\u201C\u5FCD\u201D\uFF0C\u7136\u540E\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u5E76\u6478\u7B49\u91CF\u7684\u724C\u3002\u82E5\u5F03\u7F6E\u4E86\u6240\u6709\u7684\u624B\u724C\uFF0C\u5219\u53EF\u4EE5\u591A\u6478\u4E00\u5F20\u724C\u3002",
    async content(event, trigger, player) {
      const { cards: cards2 } = event;
      player.removeMark("renjie", 1);
      const hs = player.getCards("h");
      const num = hs.length > 0 && hs.every((card) => cards2.includes(card)) ? 1 : 0;
      await player.discard({ cards: cards2 });
      await player.draw(num + cards2.length);
    },
    ai: {
      order(item, player) {
        if (player.hasCard((i) => get.value(i) > Math.max(6, 9 - player.hp), "he")) {
          return 1;
        }
        return 10;
      },
      result: {
        player(player) {
          var cards2 = player.getCards("he");
          for (var i = 0; i < cards2.length; i++) {
            if (get.value(cards2[i]) < 6) ;
          }
          if (cards2.length > 2) {
            return 1;
          }
          return 0;
        }
      },
      nokeep: true,
      skillTagFilter(player, tag, arg) {
        if (tag === "nokeep") {
          return player.isPhaseUsing() && !player.getStat().skill.jilue_zhiheng && player.hasCard((card) => get.name(card) !== "tao", "h");
        }
      }
    }
  },
  jilue_jizhi: {
    audio: 1,
    trigger: { player: "useCard" },
    filter(event, player) {
      return get.type(event.card, "trick") == "trick" && event.card.isCard && player.hasMark("renjie");
    },
    async content(event, trigger, player) {
      player.removeMark("renjie", 1);
      const result = await player.draw("nodelay").forResult();
      event.card = result.cards[0];
      if (get.type(event.card) !== "basic") {
        return;
      }
      const result2 = await player.chooseBool(`\u662F\u5426\u5F03\u7F6E${get.translation(event.card)}\u5E76\u4EE4\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+1\uFF1F`).set("ai", (evt, player2) => _status.currentPhase === player2 && player2.needsToDiscard(-3) && _status.event.value < 6).set("value", get.value(event.card, player)).forResult();
      if (result2.bool) {
        await player.discard(event.card);
        player.addTempSkill("jilue_jizhi_clear");
        player.addMark("jilue_jizhi_clear", 1, false);
      }
    },
    subSkill: {
      clear: {
        charlotte: true,
        onremove: true,
        mod: {
          maxHandcard(player, num) {
            return num + player.countMark("jilue_jizhi_clear");
          }
        },
        intro: { content: "\u624B\u724C\u4E0A\u9650+#" }
      }
    }
  },
  wushen: {
    mod: {
      cardname(card, player, name) {
        if (get.suit(card) == "heart") {
          return "sha";
        }
      },
      cardnature(card, player) {
        if (get.suit(card) == "heart") {
          return false;
        }
      },
      targetInRange(card) {
        if (card.name === "sha") {
          const suit = get.suit(card);
          if (suit === "heart" || suit === "unsure") {
            return true;
          }
        }
      },
      cardUsable(card) {
        if (card.name === "sha") {
          const suit = get.suit(card);
          if (suit === "heart" || suit === "unsure") {
            return Infinity;
          }
        }
      }
    },
    audio: 2,
    trigger: { player: "useCard" },
    forced: true,
    filter(event, player) {
      return event.card.name == "sha" && get.suit(event.card) == "heart";
    },
    async content(event, trigger, player) {
      trigger.directHit.addArray(game.players);
      if (trigger.addCount !== false) {
        trigger.addCount = false;
        if (player.stat[player.stat.length - 1].card.sha > 0) {
          player.stat[player.stat.length - 1].card.sha--;
        }
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "respondSha") && current < 0) {
            return 0.6;
          }
        }
      },
      directHit_ai: true,
      skillTagFilter(player, tag, arg) {
        return arg.card.name == "sha" && get.suit(arg.card) == "heart";
      }
    }
  },
  wuhun: {
    audio: "wuhun2",
    trigger: { player: "die" },
    filter(event) {
      return event.source && event.source.isIn();
    },
    forced: true,
    forceDie: true,
    skillAnimation: true,
    animationColor: "soil",
    logTarget: "source",
    async content(event, trigger, player) {
      const num = trigger.source.getHp();
      if (num > 0) {
        await trigger.source.loseHp(num);
      }
    },
    ai: {
      threaten(player, target) {
        if (target.hp == 1) {
          if (player.getHp() <= 0) {
            return 100;
          }
          return 0.2;
        }
        return 0.8;
      },
      effect: {
        target(card, player, target, current) {
          if (player.getHp() <= 0) {
            return;
          }
          if (!target.hasFriend()) {
            return;
          }
          if (target.hp <= 1 && get.tag(card, "damage")) {
            return [1, 0, 0, -2 * player.getHp()];
          }
        }
      }
    }
  },
  guixin: {
    audio: 2,
    trigger: { player: "damageEnd" },
    filter(event, player) {
      return game.hasPlayer((cur) => {
        return cur !== player && cur.countCards("hej") > 0;
      });
    },
    check(event, player) {
      if (player.isTurnedOver() || event.num > 1) {
        return true;
      }
      var num = game.countPlayer(function(current) {
        if (current.countCards("he") && current != player && get.attitude(player, current) <= 0) {
          return true;
        }
        if (current.countCards("j") && current != player && get.attitude(player, current) > 0) {
          return true;
        }
      });
      return num >= 2;
    },
    getIndex(event, player) {
      return event.num;
    },
    async content(event, trigger, player) {
      let targets = game.filterPlayer((current) => current != player).sortBySeat();
      player.line(targets, "green");
      await player.gainMultiple(targets, "hej");
      await player.turnOver();
    },
    ai: {
      maixie: true,
      maixie_hp: true,
      threaten(player, target) {
        if (target.hp == 1) {
          return 2.5;
        }
        return 0.5;
      },
      effect: {
        target(card, player, target) {
          if (!target._guixin_eff && get.tag(card, "damage") && target.hp > (player.hasSkillTag("damageBonus", true, {
            card,
            target
          }) ? 2 : 1)) {
            if (player.hasSkillTag("jueqing", false, target)) {
              return [1, -2];
            }
            target._guixin_eff = true;
            let gain = game.countPlayer(function(current) {
              if (target == current) {
                return 0;
              }
              if (get.attitude(target, current) > 0) {
                if (current.hasCard((cardx) => lib.filter.canBeGained(cardx, target, current, "guixin") && get.effect(current, cardx, current, current) < 0, "ej")) {
                  return 1.3;
                }
                return 0;
              }
              if (current.hasCard((cardx) => lib.filter.canBeGained(cardx, target, current, "guixin") && get.effect(current, cardx, current, current) > 0, "ej")) {
                return 1.1;
              }
              if (current.hasCard((cardx) => lib.filter.canBeGained(cardx, target, current, "guixin"), "h")) {
                return 0.9;
              }
              return 0;
            });
            if (target.isTurnedOver()) {
              gain += 2.3;
            } else {
              gain -= 2.3;
            }
            delete target._guixin_eff;
            return [1, Math.max(0, gain)];
          }
        }
      }
    }
  },
  qixing: {
    audio: 2,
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
      const getStars = player.addToExpansion(get.cards(7), "draw");
      getStars.gaintag.add("qixing");
      await getStars;
      const expansions = player.getExpansions("qixing");
      const cards2 = player.getCards("h");
      if (!expansions.length || !cards2.length) {
        return;
      }
      const next = player.chooseToMove("\u4E03\u661F\uFF1A\u662F\u5426\u4EA4\u6362\u201C\u661F\u201D\u548C\u624B\u724C\uFF1F");
      next.set("list", [
        [`${get.translation(player)}\uFF08\u4F60\uFF09\u7684\u661F`, expansions],
        ["\u624B\u724C\u533A", cards2]
      ]);
      next.set("filterMove", (from, to) => typeof to != "number");
      next.set("processAI", processAI);
      const result = await next.forResult();
      if (result.bool) {
        const pushs = result.moved[0];
        const gains = result.moved[1];
        pushs.removeArray(expansions);
        gains.removeArray(cards2);
        if (!pushs.length || pushs.length !== gains.length) {
          return;
        }
        player.logSkill("qixing2");
        const addStars = player.addToExpansion(pushs, player, "giveAuto");
        addStars.gaintag.add("qixing");
        await addStars;
        await player.gain(gains, "draw");
      }
      return;
      function processAI(list) {
        const player2 = get.player();
        const cards3 = list[0][1].concat(list[1][1]).sort((a, b) => get.useful(a) - get.useful(b));
        const cards22 = cards3.splice(0, player2.getExpansions("qixing").length);
        return [cards22, cards3];
      }
    },
    intro: {
      markcount: "expansion",
      mark(dialog, content, player) {
        var content = player.getExpansions("qixing");
        if (content && content.length) {
          if (player == game.me || player.isUnderControl()) {
            dialog.addAuto(content);
          } else {
            return "\u5171\u6709" + get.cnNumber(content.length) + "\u5F20\u661F";
          }
        }
      },
      content(content, player) {
        var content = player.getExpansions("qixing");
        if (content && content.length) {
          if (player == game.me || player.isUnderControl()) {
            return get.translation(content);
          }
          return "\u5171\u6709" + get.cnNumber(content.length) + "\u5F20\u661F";
        }
      }
    },
    group: ["qixing2"],
    ai: {
      notemp: true
    }
  },
  qixing2: {
    trigger: { player: "phaseDrawAfter" },
    direct: true,
    sourceSkill: "qixing",
    filter(event, player) {
      return player.getExpansions("qixing").length > 0 && player.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const expansions = player.getExpansions("qixing");
      const cards2 = player.getCards("h");
      if (!expansions.length || !cards2.length) {
        return;
      }
      const next = player.chooseToMove("\u4E03\u661F\uFF1A\u662F\u5426\u4EA4\u6362\u201C\u661F\u201D\u548C\u624B\u724C\uFF1F");
      next.set("list", [
        [`${get.translation(player)}\uFF08\u4F60\uFF09\u7684\u661F`, expansions],
        ["\u624B\u724C\u533A", cards2]
      ]);
      next.set("filterMove", (from, to) => typeof to != "number");
      next.set("processAI", processAI);
      const result = await next.forResult();
      if (result.bool) {
        const pushs = result.moved[0];
        const gains = result.moved[1];
        pushs.removeArray(expansions);
        gains.removeArray(cards2);
        if (!pushs.length || pushs.length !== gains.length) {
          return;
        }
        player.logSkill("qixing2");
        const addStars = player.addToExpansion(pushs, player, "giveAuto");
        addStars.gaintag.add("qixing");
        await addStars;
        await player.gain(gains, "draw");
      }
      return;
      function processAI(list) {
        const player2 = get.player();
        const cards3 = list[0][1].concat(list[1][1]).sort((a, b) => get.value(a) - get.value(b));
        const cards22 = cards3.splice(0, player2.getExpansions("qixing").length);
        return [cards22, cards3];
      }
    }
  },
  dawu: {
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.getExpansions("qixing").length;
    },
    audio: 2,
    async cost(event, trigger, player) {
      const {
        bool,
        targets,
        links: cost_data
      } = await player.chooseButtonTarget({
        createDialog: [get.prompt2(event.skill), player.getExpansions("qixing")],
        selectButton: [1, game.countPlayer()],
        filterTarget: true,
        selectTarget() {
          return ui.selected.buttons.length;
        },
        complexSelect: true,
        ai1(button) {
          const { player: player2, allUse } = get.event();
          const targets2 = game.filterPlayer((target) => {
            if (target.isMin() || target.hasSkill("biantian2") || target.hasSkill("dawu2")) {
              return false;
            }
            let att = get.attitude(player2, target);
            if (att >= 4) {
              if (target.hp > 2 && (target.isHealthy() || target.hasSkillTag("maixie"))) {
                return false;
              }
              if (allUse || target.hp == 1) {
                return true;
              }
              if (target.hp == 2 && target.countCards("he") <= 2) {
                return true;
              }
            }
            return false;
          });
          if (ui.selected.buttons.length < targets2.length) {
            return 1;
          }
          return 0;
        },
        ai2(target) {
          const { player: player2, allUse } = get.event();
          if (target.isMin() || target.hasSkill("biantian2") || target.hasSkill("dawu2")) {
            return 0;
          }
          let att = get.attitude(player2, target);
          if (att >= 4) {
            if (target.hp > 2 && (target.isHealthy() || target.hasSkillTag("maixie"))) {
              return 0;
            }
            if (allUse || target.hp == 1) {
              return att;
            }
            if (target.hp == 2 && target.countCards("he") <= 2) {
              return att * 0.7;
            }
            return 0;
          }
          return -1;
        }
      }).set("allUse", player.getExpansions("qixing").length >= game.countPlayer((current) => get.attitude(player, current) > 4) * 2).forResult();
      event.result = {
        bool,
        targets: targets == null ? void 0 : targets.sortBySeat(),
        cost_data
      };
    },
    async content(event, trigger, player) {
      const { targets, cost_data: cards2 } = event;
      targets.forEach((target) => {
        target.addAdditionalSkill(`dawu_${player.playerid}`, "dawu2");
        target.markAuto("dawu2", [player]);
      });
      player.addTempSkill("dawu3", { player: "phaseBeginStart" });
      await player.loseToDiscardpile(cards2);
    },
    ai: {
      combo: "qixing"
    }
  },
  dawu2: {
    charlotte: true,
    ai: {
      nofire: true,
      nodamage: true,
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "damage") && !get.tag(card, "thunderDamage")) {
            return "zeroplayertarget";
          }
        }
      }
    },
    intro: {
      content(storage) {
        return `\u5171\u6709${storage.length}\u679A\u6807\u8BB0`;
      }
    }
  },
  dawu3: {
    trigger: { global: "damageBegin4" },
    sourceSkill: "dawu",
    filter(event, player) {
      return !event.hasNature("thunder") && event.player.getStorage("dawu2").includes(player);
    },
    forced: true,
    charlotte: true,
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.cancel();
    },
    onremove(player) {
      game.countPlayer2((current) => {
        if (current.getStorage("dawu2").includes(player)) {
          current.unmarkAuto("dawu2", [player]);
          current.removeAdditionalSkill(`dawu_${player.playerid}`);
        }
      }, true);
    }
  },
  kuangfeng: {
    audio: 2,
    trigger: { player: "phaseJieshuBegin" },
    filter(event, player) {
      return player.getExpansions("qixing").length;
    },
    async cost(event, trigger, player) {
      const {
        bool,
        targets,
        links: cost_data
      } = await player.chooseButtonTarget({
        createDialog: [get.prompt2(event.skill), player.getExpansions("qixing")],
        selectButton: 1,
        filterTarget: true,
        ai1(button) {
          const player2 = get.player();
          if (game.hasPlayer((target) => {
            return get.attitude(player2, target) < 0;
          }) && game.hasPlayer((target) => {
            return player2 != target && get.attitude(player2, target) > 0;
          })) {
            return 1;
          }
          return 0;
        },
        ai2(target) {
          return -get.attitude(get.player(), target);
        }
      }).forResult();
      event.result = {
        bool,
        targets: targets == null ? void 0 : targets.sortBySeat(),
        cost_data
      };
    },
    async content(event, trigger, player) {
      const { targets, cost_data: cards2 } = event;
      targets.forEach((target) => {
        target.addAdditionalSkill(`kuangfeng_${player.playerid}`, "kuangfeng2");
        target.markAuto("kuangfeng2", [player]);
      });
      player.addTempSkill("kuangfeng3", { player: "phaseBeginStart" });
      await player.loseToDiscardpile(cards2);
    },
    ai: {
      combo: "qixing"
    }
  },
  kuangfeng2: {
    charlotte: true,
    intro: {
      content(storage) {
        return `\u5171\u6709${storage.length}\u679A\u6807\u8BB0`;
      }
    },
    ai: {
      effect: {
        target(card, player, target, current) {
          if (get.tag(card, "fireDamage") && current < 0) {
            return 1.5;
          }
        }
      }
    }
  },
  kuangfeng3: {
    trigger: { global: "damageBegin3" },
    sourceSkill: "kuangfeng",
    filter(event, player) {
      return event.hasNature("fire") && event.player.getStorage("kuangfeng2").includes(player);
    },
    charlotte: true,
    forced: true,
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.num++;
    },
    onremove(player) {
      game.countPlayer2((current) => {
        if (current.getStorage("kuangfeng2").includes(player)) {
          current.unmarkAuto("kuangfeng2", player);
          current.removeAdditionalSkill(`kuangfeng_${player.playerid}`);
        }
      }, true);
    }
  },
  yeyan: {
    limited: true,
    audio: 2,
    enable: "phaseUse",
    filterCard(card, player) {
      return !ui.selected.cards.some((cardx) => get.suit(cardx, player) == get.suit(card, player));
    },
    selectCard: [0, 4],
    filterTarget(card, player, target) {
      var length = ui.selected.cards.length;
      return length == 0 || length == 4;
    },
    selectTarget() {
      if (ui.selected.cards.length == 4) {
        return [1, 2];
      }
      if (ui.selected.cards.length == 0) {
        return [1, 3];
      }
      game.uncheck("target");
      return [1, 3];
    },
    complexCard: true,
    complexSelect: true,
    line: "fire",
    forceDie: true,
    animationColor: "metal",
    skillAnimation: "legend",
    check(card) {
      if (!lib.skill.yeyan.getBigFire(get.event().player)) {
        return -1;
      }
      return 1 / (get.value(card) || 0.5);
    },
    multitarget: true,
    multiline: true,
    async contentBefore(event, trigger, player) {
      player.awakenSkill(event.skill);
    },
    async content(event, trigger, player) {
      const { cards: cards2, targets } = event;
      if (cards2.length !== 4) {
        await game.doAsyncInOrder(
          targets,
          (target) => target.damage({
            num: 1,
            nature: "fire",
            nocard: true
          })
        );
        return;
      }
      await player.loseHp(3);
      if (targets.length === 1) {
        const result = await player.chooseControl("2\u70B9", "3\u70B9").set("prompt", "\u8BF7\u9009\u62E9\u4F24\u5BB3\u70B9\u6570").set("ai", () => "3\u70B9").set("forceDie", true).forResult();
        await targets[0].damage({
          num: result.control === "2\u70B9" ? 2 : 3,
          nature: "fire",
          nocard: true
        });
      } else {
        const result = await player.chooseTarget("\u8BF7\u9009\u62E9\u53D7\u52302\u70B9\u4F24\u5BB3\u7684\u89D2\u8272", true, (card, player2, target) => {
          return get.event().targets.includes(target);
        }).set("ai", () => 1).set("forceDie", true).set("targets", targets).forResult();
        const target2 = result.targets[0];
        targets.sortBySeat();
        for (const target of targets) {
          let damageNum = 1;
          if (target === target2) {
            damageNum = 2;
          }
          await target.damage({
            num: damageNum,
            nature: "fire",
            nocard: true
          });
        }
      }
    },
    ai: {
      order(item, player) {
        return lib.skill.yeyan.getBigFire(player) ? 10 : 1;
      },
      fireAttack: true,
      result: {
        target(player, target) {
          if (player.hasUnknown()) {
            return 0;
          }
          const att = get.sgn(get.attitude(player, target));
          const targets = game.filterPlayer((target2) => get.damageEffect(target2, player, player, "fire") && (!lib.skill.yeyan.getBigFire(player) || target2.hp <= 3 && !target2.hasSkillTag("filterDamage", null, { player })));
          if (!targets.includes(target)) {
            return 0;
          }
          if (lib.skill.yeyan.getBigFire(player)) {
            if (ui.selected.targets.length) {
              return 0;
            }
            if (!(targets.length == 1 || att < 0 && target.identity && target.identity.indexOf("zhu") != -1)) {
              return 0;
            }
          }
          return att * get.damageEffect(target, player, player, "fire");
        }
      }
    },
    getBigFire(player) {
      if (player.getDiscardableCards(player, "h").reduce((list, card) => list.add(get.suit(card, player)), []).length < 4) {
        return false;
      }
      const targets = game.filterPlayer((target) => get.damageEffect(target, player, player, "fire") && target.hp <= 3 && !target.hasSkillTag("filterDamage", null, { player }));
      if (!targets.length) {
        return false;
      }
      if (targets.length == 1 || targets.some((target) => get.attitude(player, target) < 0 && target.identity && target.identity.indexOf("zhu") != -1)) {
        let suits = player.getDiscardableCards(player, "h").reduce((map, card) => {
          const suit = get.suit(card, player);
          if (!map[suit]) {
            map[suit] = [];
          }
          return map;
        }, {}), cards2 = [];
        Object.keys(suits).forEach((i) => {
          suits[i].addArray(player.getDiscardableCards(player, "h").filter((card) => get.suit(card) == i));
          cards2.add(suits[i].sort((a, b) => get.value(a) - get.value(b))[0]);
        });
        return player.hp + player.countCards("h", (card) => !cards2.includes(card) && player.canSaveCard(card, player)) - 3 > 0;
      }
      return false;
    }
  },
  longhun: {
    audio: 4,
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || !player.isPhaseUsing() || player.needsToDiscard() < 2) {
          return num;
        }
        let suit = get.suit(card, player);
        if (suit === "heart") {
          return num - 3.6;
        }
      },
      aiValue(player, card, num) {
        if (num <= 0) {
          return num;
        }
        let suit = get.suit(card, player);
        if (suit === "heart") {
          return num + 3.6;
        }
        if (suit === "club") {
          return num + 1;
        }
        if (suit === "spade") {
          return num + 1.8;
        }
      },
      aiUseful(player, card, num) {
        if (num <= 0) {
          return num;
        }
        let suit = get.suit(card, player);
        if (suit === "heart") {
          return num + 3;
        }
        if (suit === "club") {
          return num + 1;
        }
        if (suit === "spade") {
          return num + 1;
        }
      }
    },
    locked: false,
    group: ["longhun1", "longhun2", "longhun3", "longhun4"],
    ai: {
      fireAttack: true,
      skillTagFilter(player, tag) {
        switch (tag) {
          case "respondSha": {
            if (player.countCards("he", { suit: "diamond" }) < Math.max(1, player.hp)) {
              return false;
            }
            break;
          }
          case "respondShan": {
            if (player.countCards("he", { suit: "club" }) < Math.max(1, player.hp)) {
              return false;
            }
            break;
          }
          case "save": {
            if (player.countCards("he", { suit: "heart" }) < Math.max(1, player.hp)) {
              return false;
            }
            break;
          }
          default:
            return true;
        }
      },
      maixie: true,
      respondSha: true,
      respondShan: true,
      effect: {
        target(card, player, target) {
          if (get.tag(card, "recover") && target.hp >= 1) {
            return [0, 0];
          }
          if (!target.hasFriend()) {
            return;
          }
          if ((get.tag(card, "damage") == 1 || get.tag(card, "loseHp")) && target.hp > 1) {
            return [0, 1];
          }
        }
      },
      threaten(player, target) {
        if (target.hp == 1) {
          return 2;
        }
        return 0.5;
      }
    }
  },
  longhun1: {
    audio: true,
    enable: ["chooseToUse", "chooseToRespond"],
    sourceSkill: "longhun",
    prompt() {
      return "\u5C06" + get.cnNumber(Math.max(1, _status.event.player.hp)) + "\u5F20\u7EA2\u6843\u724C\u5F53\u4F5C\u6843\u4F7F\u7528";
    },
    position: "hes",
    check(card, event) {
      if (_status.event.player.hp > 1) {
        return 0;
      }
      return 10 - get.value(card);
    },
    selectCard() {
      return Math.max(1, _status.event.player.hp);
    },
    viewAs: { name: "tao" },
    viewAsFilter(player) {
      return player.countCards("hes", { suit: "heart" }) >= player.hp;
    },
    filterCard(card) {
      return get.suit(card) == "heart";
    }
  },
  longhun2: {
    audio: true,
    enable: ["chooseToUse", "chooseToRespond"],
    sourceSkill: "longhun",
    prompt() {
      return "\u5C06" + get.cnNumber(Math.max(1, _status.event.player.hp)) + "\u5F20\u65B9\u7247\u5F53\u4F5C\u706B\u3010\u6740\u3011\u4F7F\u7528\u6216\u6253\u51FA";
    },
    position: "hes",
    check(card, event) {
      if (_status.event.player.hp > 1) {
        return 0;
      }
      return 10 - get.value(card);
    },
    selectCard() {
      return Math.max(1, _status.event.player.hp);
    },
    viewAs: { name: "sha", nature: "fire" },
    viewAsFilter(player) {
      return player.countCards("hes", { suit: "diamond" }) >= player.hp;
    },
    filterCard(card) {
      return get.suit(card) == "diamond";
    }
  },
  longhun3: {
    audio: true,
    enable: ["chooseToUse", "chooseToRespond"],
    sourceSkill: "longhun",
    prompt() {
      return "\u5C06" + get.cnNumber(Math.max(1, _status.event.player.hp)) + "\u5F20\u9ED1\u6843\u724C\u5F53\u4F5C\u65E0\u61C8\u53EF\u51FB\u4F7F\u7528";
    },
    position: "hes",
    check(card, event) {
      if (_status.event.player.hp > 1) {
        return 0;
      }
      return 7 - get.value(card);
    },
    selectCard() {
      return Math.max(1, _status.event.player.hp);
    },
    viewAs: { name: "wuxie" },
    viewAsFilter(player) {
      return player.countCards("hes", { suit: "spade" }) >= player.hp;
    },
    filterCard(card) {
      return get.suit(card) == "spade";
    }
  },
  longhun4: {
    audio: true,
    enable: ["chooseToUse", "chooseToRespond"],
    sourceSkill: "longhun",
    prompt() {
      return "\u5C06" + get.cnNumber(Math.max(1, _status.event.player.hp)) + "\u5F20\u6885\u82B1\u724C\u5F53\u4F5C\u95EA\u4F7F\u7528\u6216\u6253\u51FA";
    },
    position: "hes",
    check(card, event) {
      if (_status.event.player.hp > 1) {
        return 0;
      }
      return 10 - get.value(card);
    },
    selectCard() {
      return Math.max(1, _status.event.player.hp);
    },
    viewAsFilter(player) {
      return player.countCards("hes", { suit: "club" }) >= player.hp;
    },
    viewAs: { name: "shan" },
    filterCard(card) {
      return get.suit(card) == "club";
    }
  },
  juejing: {
    mod: {
      maxHandcard(player, num) {
        return 2 + num;
      },
      aiOrder(player, card, num) {
        if (num <= 0 || !player.isPhaseUsing() || !get.tag(card, "recover")) {
          return num;
        }
        if (player.needsToDiscard() > 1) {
          return num;
        }
        return 0;
      }
    },
    audio: true,
    trigger: { player: "phaseDrawBegin2" },
    //priority:-5,
    filter(event, player) {
      return !event.numFixed && player.hp < player.maxHp;
    },
    forced: true,
    async content(event, trigger, player) {
      trigger.num += player.getDamagedHp();
    }
  },
  relonghun: {
    audio: 2,
    mod: {
      aiOrder(player, card, num) {
        if (num <= 0 || !player.isPhaseUsing() || player.needsToDiscard() < 2) {
          return num;
        }
        let suit = get.suit(card, player);
        if (suit === "heart") {
          return num - 3.6;
        }
      },
      aiValue(player, card, num) {
        if (num <= 0) {
          return num;
        }
        let suit = get.suit(card, player);
        if (suit === "heart") {
          return num + 3.6;
        }
        if (suit === "club") {
          return num + 1;
        }
        if (suit === "spade") {
          return num + 1.8;
        }
      },
      aiUseful(player, card, num) {
        if (num <= 0) {
          return num;
        }
        let suit = get.suit(card, player);
        if (suit === "heart") {
          return num + 3;
        }
        if (suit === "club") {
          return num + 1;
        }
        if (suit === "spade") {
          return num + 1;
        }
      }
    },
    locked: false,
    //技能发动时机
    enable: ["chooseToUse", "chooseToRespond"],
    //发动时提示的技能描述
    prompt: "\u5C06\u2666\u724C\u5F53\u505A\u6740\uFF0C\u2665\u724C\u5F53\u505A\u6843\uFF0C\u2663\u724C\u5F53\u505A\u95EA\uFF0C\u2660\u724C\u5F53\u505A\u65E0\u61C8\u53EF\u51FB\u4F7F\u7528\u6216\u6253\u51FA",
    //动态的viewAs
    viewAs(cards2, player) {
      if (cards2.length) {
        var name = false, nature = null;
        switch (get.suit(cards2[0], player)) {
          case "club":
            name = "shan";
            break;
          case "diamond":
            name = "sha";
            nature = "fire";
            break;
          case "spade":
            name = "wuxie";
            break;
          case "heart":
            name = "tao";
            break;
        }
        if (name) {
          return { name, nature };
        }
      }
      return null;
    },
    //AI选牌思路
    check(card) {
      if (ui.selected.cards.length) {
        return 0;
      }
      var player = _status.event.player;
      if (_status.event.type == "phase") {
        var max = 0;
        var name2;
        var list = ["sha", "tao"];
        var map = { sha: "diamond", tao: "heart" };
        for (var i = 0; i < list.length; i++) {
          var name = list[i];
          if (player.countCards("hes", function(card2) {
            return (name != "sha" || get.value(card2) < 5) && get.suit(card2, player) == map[name];
          }) > 0 && player.getUseValue({ name, nature: name == "sha" ? "fire" : null }) > 0) {
            var temp = get.order({ name, nature: name == "sha" ? "fire" : null });
            if (temp > max) {
              max = temp;
              name2 = map[name];
            }
          }
        }
        if (name2 == get.suit(card, player)) {
          return name2 == "diamond" ? 5 - get.value(card) : 20 - get.value(card);
        }
        return 0;
      }
      return 1;
    },
    //选牌数量
    selectCard: [1, 2],
    //确保选择第一张牌后 重新检测第二张牌的合法性 避免选择两张花色不同的牌
    complexCard: true,
    //选牌范围：手牌区和装备区和木马
    position: "hes",
    //选牌合法性判断
    filterCard(card, player, event) {
      if (ui.selected.cards.length) {
        return get.suit(card, player) == get.suit(ui.selected.cards[0], player);
      }
      event = event || _status.event;
      var filter = event._backup.filterCard;
      var name = get.suit(card, player);
      if (name == "club" && filter(get.autoViewAs({ name: "shan" }, "unsure"), player, event)) {
        return true;
      }
      if (name == "diamond" && filter(get.autoViewAs({ name: "sha", nature: "fire" }, "unsure"), player, event)) {
        return true;
      }
      if (name == "spade" && filter(get.autoViewAs({ name: "wuxie" }, "unsure"), player, event)) {
        return true;
      }
      if (name == "heart" && filter(get.autoViewAs({ name: "tao" }, "unsure"), player, event)) {
        return true;
      }
      return false;
    },
    //判断当前时机能否发动技能
    filter(event, player) {
      var filter = event.filterCard;
      if (filter(get.autoViewAs({ name: "sha", nature: "fire" }, "unsure"), player, event) && player.countCards("hes", { suit: "diamond" })) {
        return true;
      }
      if (filter(get.autoViewAs({ name: "shan" }, "unsure"), player, event) && player.countCards("hes", { suit: "club" })) {
        return true;
      }
      if (filter(get.autoViewAs({ name: "tao" }, "unsure"), player, event) && player.countCards("hes", { suit: "heart" })) {
        return true;
      }
      if (filter(get.autoViewAs({ name: "wuxie" }, "unsure"), player, event) && player.countCards("hes", { suit: "spade" })) {
        return true;
      }
      return false;
    },
    ai: {
      respondSha: true,
      respondShan: true,
      //让系统知道角色“有杀”“有闪”
      skillTagFilter(player, tag) {
        var name;
        switch (tag) {
          case "respondSha":
            name = "diamond";
            break;
          case "respondShan":
            name = "club";
            break;
          case "save":
            name = "heart";
            break;
        }
        if (!player.countCards("hes", { suit: name })) {
          return false;
        }
      },
      //AI牌序
      order(item, player) {
        if (player && _status.event.type == "phase") {
          var max = 0;
          var list = ["sha", "tao"];
          var map = { sha: "diamond", tao: "heart" };
          for (var i = 0; i < list.length; i++) {
            var name = list[i];
            if (player.countCards("hes", function(card) {
              return (name != "sha" || get.value(card) < 5) && get.suit(card, player) == map[name];
            }) > 0 && player.getUseValue({
              name,
              nature: name == "sha" ? "fire" : null
            }) > 0) {
              var temp = get.order({
                name,
                nature: name == "sha" ? "fire" : null
              });
              if (temp > max) {
                max = temp;
              }
            }
          }
          max /= 1.1;
          return max;
        }
        return 2;
      }
    },
    //让系统知道玩家“有无懈”“有桃”
    hiddenCard(player, name) {
      if (name == "wuxie" && _status.connectMode && player.countCards("hs") > 0) {
        return true;
      }
      if (name == "wuxie") {
        return player.countCards("hes", { suit: "spade" }) > 0;
      }
      if (name == "tao") {
        return player.countCards("hes", { suit: "heart" }) > 0;
      }
    },
    group: ["relonghun_num", "relonghun_discard"],
    subSkill: {
      num: {
        trigger: { player: "useCard" },
        forced: true,
        popup: false,
        filter(event) {
          var evt = event;
          return ["sha", "tao"].includes(evt.card.name) && evt.skill == "relonghun" && evt.cards && evt.cards.length == 2;
        },
        async content(event, trigger, player) {
          trigger.baseDamage++;
        }
      },
      discard: {
        trigger: { player: ["useCardAfter", "respondAfter"] },
        forced: true,
        popup: false,
        logTarget() {
          return _status.currentPhase;
        },
        autodelay(event) {
          return event.name == "respond" ? 0.5 : false;
        },
        filter(evt, player) {
          return ["shan", "wuxie"].includes(evt.card.name) && evt.skill == "relonghun" && evt.cards && evt.cards.length == 2 && _status.currentPhase && _status.currentPhase != player && _status.currentPhase.countDiscardableCards(player, "he");
        },
        async content(event, trigger, player) {
          player.line(_status.currentPhase, "green");
          await player.discardPlayerCard(_status.currentPhase, "he", true);
        }
      }
    }
  },
  xinjuejing: {
    mod: {
      maxHandcard(player, num) {
        return 2 + num;
      },
      aiOrder(player, card, num) {
        if (num <= 0 || !player.isPhaseUsing() || !get.tag(card, "recover")) {
          return num;
        }
        if (player.needsToDiscard() > 1) {
          return num;
        }
        return 0;
      }
    },
    audio: 2,
    trigger: { player: ["dying", "dyingAfter"] },
    forced: true,
    async content(event, trigger, player) {
      await player.draw();
    },
    ai: {
      effect: {
        target(card, player, target) {
          if (target.getHp() > 1) {
            return;
          }
          if (get.tag(card, "damage") || get.tag(card, "loseHp")) {
            return [1, 1];
          }
        }
      }
    }
  },
  shelie: {
    audio: 2,
    trigger: { player: "phaseDrawBegin1" },
    frequent: true,
    filter(event, player) {
      return !event.numFixed;
    },
    async content(event, trigger, player) {
      var _a;
      trigger.changeToZero();
      const cards2 = get.cards(5, true);
      await player.showCards(cards2, `${get.translation(player)}\u53D1\u52A8\u4E86\u3010${get.translation(event.name)}\u3011`, true).set("clearArena", false);
      const list = cards2.map((card) => get.suit(card)).unique();
      const result = await player.chooseCardButton(`\u6D89\u730E\uFF1A\u83B7\u53D6\u82B1\u8272\u5404\u4E0D\u76F8\u540C\u7684\u724C`, cards2, list.length, true).set("filterButton", function(button) {
        for (let i = 0; i < ui.selected.buttons.length; i++) {
          if (get.suit(ui.selected.buttons[i].link) == get.suit(button.link)) {
            return false;
          }
        }
        return true;
      }).set("ai", function(button) {
        return get.value(button.link, _status.event.player);
      }).forResult();
      game.broadcastAll(ui.clear);
      if ((_a = result == null ? void 0 : result.links) == null ? void 0 : _a.length) {
        await player.gain(result.links, "gain2");
      }
    },
    ai: {
      threaten: 1.2
    }
  },
  gongxin: {
    audio: 2,
    audioname: ["re_lvmeng"],
    audioname2: { gexuan: "gongxin_gexuan" },
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player && target.countCards("h");
    },
    async content(event, trigger, player) {
      const { target } = event;
      const cards2 = target.getCards("h");
      const result = await player.chooseToMove_new("\u653B\u5FC3").set("list", [
        [get.translation(target) + "\u7684\u624B\u724C", cards2],
        [["\u5F03\u7F6E"], ["\u7F6E\u4E8E\u724C\u5806\u9876"]]
      ]).set("filterOk", (moved) => {
        return moved[1].slice().concat(moved[2]).filter((card) => get.suit(card) == "heart").length == 1;
      }).set("filterMove", (from, to, moved) => {
        if (moved[0].includes(from.link) && moved[1].length + moved[2].length >= 1 && [1, 2].includes(to)) {
          return false;
        }
        return get.suit(from) == "heart";
      }).set("processAI", (list) => {
        let card = list[0][1].slice().filter((card2) => {
          return get.suit(card2) == "heart";
        }).sort((a, b) => {
          return get.value(b) - get.value(a);
        })[0];
        if (!card) {
          return false;
        }
        return [list[0][1].slice().remove(card), [card], []];
      }).forResult();
      if (result.bool) {
        if (result.moved[1].length) {
          await target.discard(result.moved[1]);
        } else {
          await player.showCards(result.moved[2], get.translation(player) + "\u5BF9" + get.translation(target) + "\u53D1\u52A8\u4E86\u3010\u653B\u5FC3\u3011");
          await target.lose(result.moved[2], ui.cardPile, "visible", "insert");
        }
      }
    },
    ai: {
      threaten: 1.5,
      result: {
        target(player, target) {
          return -target.countCards("h");
        }
      },
      order: 10,
      expose: 0.4
    }
  },
  //神刘备
  nzry_longnu: {
    audio: 2,
    zhuanhuanji: true,
    mark: true,
    marktext: "\u262F",
    intro: {
      content(storage, player, skill) {
        if (storage) {
          return "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u4F53\u529B\u503C\u5F20\u724C\uFF0C\u7136\u540E\u672C\u9636\u6BB5\u5185\u4F60\u7684\u9526\u56CA\u724C\u5747\u89C6\u4E3A\u96F7\u3010\u6740\u3011\uFF08\u65E0\u6B21\u6570\u9650\u5236\u4E14\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\uFF09";
        }
        return "\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u6478\u5DF2\u635F\u5931\u4F53\u529B\u503C\u5F20\u724C\uFF0C\u7136\u540E\u672C\u9636\u6BB5\u5185\u4F60\u7684\u7EA2\u8272\u624B\u724C\u5747\u89C6\u4E3A\u706B\u3010\u6740\u3011\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09";
      }
    },
    trigger: {
      player: "phaseUseBegin"
    },
    forced: true,
    async content(event, trigger, player) {
      const storage = player.getStorage(event.name, false);
      player.changeZhuanhuanji(event.name);
      let num;
      if (storage) {
        await player.loseMaxHp();
        num = player.getHp();
      } else {
        await player.loseHp();
        num = player.getDamagedHp();
      }
      if (num > 0) {
        await player.draw({ num });
      }
      if (storage) {
        player.addTempSkill("nzry_longnu_2", "phaseUseAfter");
      } else {
        player.addTempSkill("nzry_longnu_1", "phaseUseAfter");
      }
    },
    subSkill: {
      1: {
        charlotte: true,
        mod: {
          cardname(card, player) {
            if (get.color(card) === "red") {
              return "sha";
            }
          },
          cardnature(card, player) {
            if (get.color(card) === "red") {
              return "fire";
            }
          },
          targetInRange(card) {
            if (get.color(card) === "red") {
              return true;
            }
          }
        },
        ai: {
          effect: {
            target(card, player, target, current) {
              if (get.tag(card, "respondSha") && current < 0) {
                return 0.6;
              }
            }
          },
          respondSha: true
        }
      },
      2: {
        charlotte: true,
        mod: {
          cardname(card, player) {
            if (["trick", "delay"].includes(lib.card[card.name].type)) {
              return "sha";
            }
          },
          cardnature(card, player) {
            if (["trick", "delay"].includes(lib.card[card.name].type)) {
              return "thunder";
            }
          },
          cardUsable(card, player) {
            if (card.name == "sha" && game.hasNature(card, "thunder")) {
              return Infinity;
            }
          }
        },
        trigger: {
          player: "useCard"
        },
        filter(event, player) {
          return event.card.name === "sha" && game.hasNature(event.card, "thunder") && event.addCount !== false;
        },
        forced: true,
        silent: true,
        async content(event, trigger, player) {
          trigger.addCount = false;
          if (player.stat[player.stat.length - 1].card.sha > 0) {
            player.stat[player.stat.length - 1].card.sha--;
          }
        },
        ai: {
          effect: {
            target(card, player, target, current) {
              if (get.tag(card, "respondSha") && current < 0) {
                return 0.6;
              }
            }
          },
          respondSha: true
        }
      }
    },
    ai: {
      fireAttack: true,
      halfneg: true,
      threaten: 1.05
    }
  },
  nzry_jieying: {
    audio: 2,
    trigger: {
      player: ["linkBefore", "enterGame"],
      global: "phaseBefore"
    },
    forced: true,
    filter(event, player) {
      if (event.name === "link") {
        return player.isLinked();
      }
      return (event.name != "phase" || game.phaseNumber === 0) && !player.isLinked();
    },
    async content(event, trigger, player) {
      if (trigger.name != "link") {
        await player.link(true);
      } else {
        trigger.cancel();
      }
    },
    group: "nzry_jieying_phaseJieshu",
    global: "nzry_jieying_global",
    subSkill: {
      phaseJieshu: {
        audio: "nzry_jieying",
        trigger: {
          player: "phaseJieshuBegin"
        },
        filter(event, player) {
          return game.hasPlayer(function(current) {
            return current != player && !current.isLinked();
          });
        },
        async cost(event, trigger, player) {
          event.result = await player.chooseTarget({
            prompt: "\u7ED3\u8425\uFF1A\u8BF7\u9009\u62E9\u6A2A\u7F6E\u7684\u76EE\u6807",
            forced: true,
            filterTarget(card, player2, target) {
              return target != player2 && !target.isLinked();
            },
            ai(target) {
              return get.effect(target, { name: "tiesuo" }, player, player);
            }
          }).forResult();
        },
        async content(event, trigger, player) {
          var _a;
          const { targets } = event;
          await targets[0].link(true);
          const result = await player.chooseTarget({
            prompt: "\u7ED3\u8425\uFF1A\u8BF7\u9009\u62E9\u6478\u724C\u7684\u76EE\u6807",
            forced: true,
            selectTarget: [1, Infinity],
            filterTarget(card, player2, target) {
              return target.isLinked();
            },
            ai(target) {
              return get.effect(target, { name: "draw" }, player, player);
            }
          }).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result.targets) == null ? void 0 : _a.length)) {
            result.targets.sortBySeat(player);
            player.logSkill(event.name, result.targets);
            player.line(result.targets);
            await game.asyncDraw(result.targets);
          }
        }
      },
      global: {
        charlotte: true,
        mod: {
          maxHandcard(player, num) {
            if (game.hasPlayer(function(current) {
              return current.hasSkill("nzry_jieying");
            }) && player.isLinked()) {
              return num + 2;
            }
          }
        }
      }
    },
    ai: {
      noLink: true,
      effect: {
        target(card) {
          if (card.name === "tiesuo") {
            return "zeroplayertarget";
          }
        }
      }
    }
  },
  nzry_junlve: {
    audio: 2,
    intro: { content: "\u5F53\u524D\u6709#\u4E2A\u6807\u8BB0" },
    trigger: {
      player: "damageEnd",
      source: "damageSource"
    },
    filter(event, player) {
      return event.num > 0;
    },
    forced: true,
    async content(event, trigger, player) {
      player.addMark(event.name, trigger.num);
    },
    ai: { combo: "nzry_cuike" }
  },
  nzry_cuike: {
    audio: 2,
    trigger: { player: "phaseUseBegin" },
    async cost(event, trigger, player) {
      const str = player.countMark("nzry_junlve") % 2 == 1 ? "\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3" : "\u6A2A\u7F6E\u4E00\u540D\u89D2\u8272\u5E76\u5F03\u7F6E\u5176\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C";
      event.result = await player.chooseTarget(get.prompt(event.skill), str).set("ai", (target) => {
        const player2 = get.player();
        const num = player2.countMark("nzry_junlve") % 2;
        if (num == 1) {
          return get.damageEffect(target, player2, player2);
        }
        return get.effect(target, { name: "guohe_copy" }, player2, player2) + (!target.isLinked() ? 2 : 0);
      }).forResult();
    },
    async content(event, trigger, player) {
      const { targets } = event;
      const [target] = targets;
      if (player.countMark("nzry_junlve") % 2 == 1) {
        await target.damage();
      } else {
        await target.link(true);
        await player.discardPlayerCard(target, 1, "hej", true);
      }
      if (player.countMark("nzry_junlve") <= 7) {
        return;
      }
      const targetsx = game.filterPlayer((target2) => target2 !== player);
      const result = await player.chooseBool(`\u662F\u5426\u5F03\u7F6E\u6240\u6709\u201C\u519B\u7565\u201D\u6807\u8BB0${targetsx.length ? `\u5E76\u5BF9${get.translation(targetsx)}\u9020\u62101\u70B9\u4F24\u5BB3` : ""}\uFF1F`).set("choice", targetsx.reduce((num, target2) => num + get.damageEffect(target2, player, player), 0) > 0).forResult();
      if (result == null ? void 0 : result.bool) {
        player.line(targetsx);
        player.clearMark("nzry_junlve");
        await game.doAsyncInOrder(targetsx, (target2) => target2.damage());
      }
    },
    ai: {
      notemp: true
    }
  },
  nzry_dinghuo: {
    audio: 2,
    limited: true,
    skillAnimation: true,
    animationColor: "metal",
    enable: "phaseUse",
    filter(event, player) {
      return player.countMark("nzry_junlve") > 0 && game.hasPlayer((current) => current.isLinked());
    },
    check(event, player) {
      const targets = game.filterPlayer((current) => get.attitude(player, current) < 0 && current.isLinked());
      const num = targets.length;
      return player.countMark("nzry_junlve") >= num && (num == game.countPlayer((current) => get.attitude(player, current) < 0) || num <= 2 && targets.filter((current) => current.countCards("e") > 0).length > 0);
    },
    filterTarget(card, player, target) {
      return target.isLinked();
    },
    selectTarget() {
      return [1, _status.event.player.countMark("nzry_junlve")];
    },
    multiline: true,
    multitarget: true,
    async content(event, trigger, player) {
      let { targets } = event;
      player.awakenSkill(event.name);
      player.clearMark("nzry_junlve");
      for (const target of targets.sortBySeat()) {
        await target.discard(target.getCards("e"));
      }
      targets = targets.filter((current) => current.isIn());
      if (!targets.length) {
        return;
      }
      const result = await player.chooseTarget(true, "\u5BF9\u4E00\u540D\u76EE\u6807\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3", (card, player2, target) => {
        return _status.event.targets.includes(target);
      }).set("targets", targets).set("ai", (target) => {
        const player2 = get.player();
        return get.damageEffect(target, player2, player2, "fire");
      }).forResult();
      if (result == null ? void 0 : result.bool) {
        await result.targets[0].damage("fire");
      }
    },
    ai: {
      order: 1,
      fireAttack: true,
      combo: "nzry_junlve",
      result: {
        target(player, target) {
          if (target.hasSkillTag("nofire")) {
            return 0;
          }
          if (lib.config.mode == "versus") {
            return -1;
          }
          if (player.hasUnknown()) {
            return 0;
          }
          return get.damageEffect(target, player) - target.countCards("e");
        }
      }
    }
  },
  drlt_duorui: {
    audio: 2,
    init(player, skill) {
      if (!player.storage.drlt_duorui) {
        player.storage.drlt_duorui = [];
      }
    },
    trigger: {
      source: "damageSource"
    },
    filter(event, player) {
      if (player.storage.drlt_duorui.length || event.player === player) {
        return false;
      }
      return event.player.isIn() && _status.currentPhase == player;
    },
    check(event, player) {
      if (get.attitude(_status.event.player, event.player) >= 0) {
        return false;
      }
      if (player.hasEnabledSlot() && !player.hasEnabledSlot(5)) {
        return false;
      }
      return true;
    },
    bannedList: ["bifa", "buqu", "gzbuqu", "songci", "funan", "xinfu_guhuo", "reguhuo", "huashen", "rehuashen", "old_guhuo", "shouxi", "xinpojun", "taoluan", "xintaoluan", "xinfu_yingshi", "zhenwei", "zhengnan", "xinzhengnan"],
    logTarget: "player",
    async content(event, trigger, player) {
      const skills2 = getFilteredSkills(trigger.player);
      event.skills = skills2;
      if (player.hasEnabledSlot()) {
        const next = player.chooseToDisable();
        next.set("ai", (event2, player2, list) => {
          if (list.includes("equip5")) {
            return "equip5";
          }
          return list.randomGet();
        });
        await next;
      }
      if (!skills2.length) {
        return;
      }
      const result = await player.chooseButton(["\u8BF7\u9009\u62E9\u8981\u83B7\u5F97\u7684\u6280\u80FD", [skills2, "skill"]], true).set("ai", () => Math.random()).forResult();
      player.addTempSkills(result.links, { player: "dieAfter" });
      player.storage.drlt_duorui = result.links;
      player.storage.drlt_duorui_player = trigger.player;
      trigger.player.storage.drlt_duorui = result.links;
      trigger.player.addTempSkill("drlt_duorui1", { player: "phaseAfter" });
      return;
      function getFilteredSkills(player2) {
        const result2 = [];
        if (player2.name1 != null) {
          result2.push(...lib.character[player2.name1][3]);
        } else {
          result2.push(...lib.character[player2.name][3]);
        }
        if (player2.name2 != null) {
          result2.push(...lib.character[player2.name2][3]);
        }
        return result2.filter((skill) => {
          const info = get.info(skill);
          return info && !info.charlotte && !info.persevereSkill && !info.hiddenSkill && !info.zhuSkill && !info.juexingji && !info.limited && !info.dutySkill && !(info.unique && !info.gainable) && !lib.skill.drlt_duorui.bannedList.includes(skill);
        });
      }
    },
    group: ["duorui_clear"]
  },
  duorui_clear: {
    trigger: { global: ["phaseAfter", "dieAfter"] },
    filter(event, player) {
      if (!player.storage.drlt_duorui_player || !player.storage.drlt_duorui) {
        return false;
      }
      return player.storage.drlt_duorui_player == event.player && player.storage.drlt_duorui.length;
    },
    silent: true,
    forced: true,
    popup: false,
    async content(event, trigger, player) {
      player.removeSkills(player.storage.drlt_duorui[0]);
      delete player.storage.drlt_duorui_player;
      player.storage.drlt_duorui = [];
    }
  },
  drlt_duorui1: {
    init(player, skill) {
      player.disableSkill(skill, player.storage.drlt_duorui);
    },
    onremove(player, skill) {
      player.enableSkill(skill);
    },
    locked: true,
    mark: true,
    charlotte: true,
    intro: {
      content(storage, player, skill) {
        var list = [];
        for (var i in player.disabledSkills) {
          if (player.disabledSkills[i].includes(skill)) {
            list.push(i);
          }
        }
        if (list.length) {
          var str = "\u5931\u6548\u6280\u80FD\uFF1A";
          for (var i = 0; i < list.length; i++) {
            if (lib.translate[list[i] + "_info"]) {
              str += get.translation(list[i]) + "\u3001";
            }
          }
          return str.slice(0, str.length - 1);
        }
      }
    }
  },
  drlt_zhiti: {
    audio: 2,
    trigger: {
      global: ["juedouAfter", "chooseToCompareAfter", "compareMultipleAfter"],
      player: "damageEnd"
    },
    filter(event, player) {
      if (!player.hasDisabledSlot()) {
        return false;
      }
      if (event.name == "juedou") {
        if (![event.player, event.target].includes(player)) {
          return false;
        }
        if (!event.turn || event.turn === player) {
          return false;
        }
        const opposite = event.player === player ? event.target : event.player;
        return (opposite == null ? void 0 : opposite.isIn()) && opposite.inRangeOf(player) && opposite.isDamaged();
      } else if (event.name == "damage") {
        const opposite = event.source;
        return (opposite == null ? void 0 : opposite.isIn()) && opposite.inRangeOf(player) && opposite.isDamaged();
      } else {
        if (![event.player, event.target].includes(player)) {
          return false;
        }
        if (event.preserve) {
          return false;
        }
        let opposite;
        if (player === event.player) {
          if (event.num1 > event.num2) {
            opposite = event.target;
          } else {
            return false;
          }
        } else {
          if (event.num1 < event.num2) {
            opposite = event.player;
          } else {
            return false;
          }
        }
        return (opposite == null ? void 0 : opposite.isIn()) && opposite.inRangeOf(player) && opposite.isDamaged();
      }
    },
    forced: true,
    async content(event, trigger, player) {
      await player.chooseToEnable();
    },
    global: "g_drlt_zhiti"
  },
  g_drlt_zhiti: {
    mod: {
      maxHandcard(player, num) {
        if (player.isDamaged()) {
          return num - game.countPlayer(function(current) {
            return current != player && current.hasSkill("drlt_zhiti") && current.inRange(player);
          });
        }
      }
    }
  },
  drlt_poxi: {
    audio: 2,
    enable: "phaseUse",
    usable: 1,
    filterTarget(card, player, target) {
      return target != player && target.countCards("h") > 0;
    },
    async content(event, trigger, player) {
      const { target } = event;
      const playerCards = player.getCards("h");
      const targetCards = target.getCards("h");
      const playerDiscarding = [];
      const targetDiscarding = [];
      event.list1 = playerDiscarding;
      event.list2 = targetDiscarding;
      let next;
      if (playerCards.length > 0) {
        next = player.chooseButton(4, ["\u4F60\u7684\u624B\u724C", playerCards, `${get.translation(target.name)}\u7684\u624B\u724C`, targetCards]);
      } else {
        next = player.chooseButton(4, [`${get.translation(target.name)}\u7684\u624B\u724C`, target.getCards("h")]);
      }
      next.set("target", target);
      next.set("filterButton", filterButton);
      next.set("ai", processAI);
      const result = await next.forResult();
      if (!result.bool) {
        return;
      }
      const cards2 = result.links;
      for (const card of cards2) {
        if (get.owner(card) === player) {
          playerDiscarding.push(card);
        } else {
          targetDiscarding.push(card);
        }
      }
      await discardMultiples([
        [player, playerDiscarding],
        [target, targetDiscarding]
      ]);
      switch (playerDiscarding.length) {
        case 0:
          await player.loseMaxHp();
          break;
        case 1: {
          let evt = get.event();
          const records = /* @__PURE__ */ new Set();
          while (true) {
            if (records.has(evt)) {
              break;
            }
            if (evt && evt.getParent) {
              records.add(evt);
              evt = evt.getParent();
            }
            if (evt.name === "phaseUse") {
              evt.skipped = true;
              break;
            }
          }
          player.addTempSkill("drlt_poxi1", { player: "phaseAfter" });
          break;
        }
        case 3:
          await player.recover();
          break;
        case 4:
          await player.draw(4);
          break;
      }
      return;
      function filterButton(button) {
        const player2 = get.player();
        if (get.owner(button.link) && !lib.filter.canBeDiscarded(button.link, get.owner(button.link), player2)) {
          return false;
        }
        return ui.selected.buttons.every((other) => get.suit(button.link) !== get.suit(other.link));
      }
      function processAI(button) {
        const { player: player2, target: target2 } = get.event();
        const targetCards2 = target2.getCards("h");
        const chosenCards = ui.selected.buttons.map((buttonx) => buttonx.link);
        const targetChosen = chosenCards.filter((card2) => targetCards2.includes(card2));
        const card = button.link;
        const owner = get.owner(card);
        const val = get.value(card) || 1;
        if (owner == target2) {
          if (targetChosen.length > 1) {
            return 0;
          }
          if (targetChosen.length == 0 || player2.hp > 3) {
            return val;
          }
          return 2 * val;
        }
        return 7 - val;
      }
      async function discardMultiples(items) {
        const losingList = items.filter(([_, cards3]) => cards3.length);
        if (losingList.length > 1) {
          return game.loseAsync({
            lose_list: losingList,
            discarder: losingList[0][0]
          }).setContent("discardMultiple");
        } else if (losingList.length === 1) {
          const [loser, cards3] = losingList[0];
          return loser.discard(cards3);
        } else {
          return null;
        }
      }
    },
    ai: {
      order: 6,
      result: {
        target(target, player) {
          return -1;
        }
      }
    }
  },
  drlt_poxi1: {
    mod: {
      maxHandcard(player, num) {
        return num - 1;
      }
    }
  },
  drlt_jieying: {
    audio: 2,
    trigger: { global: "phaseDrawBegin2" },
    filter(event, player) {
      return !event.numFixed && event.player.hasMark("drlt_jieying_mark");
    },
    forced: true,
    locked: false,
    logTarget: "player",
    async content(event, trigger, player) {
      trigger.num++;
    },
    global: "drlt_jieying_mark",
    group: ["drlt_jieying_1", "drlt_jieying_2", "drlt_jieying_3"],
    subSkill: {
      1: {
        audio: "drlt_jieying",
        trigger: { player: "phaseBegin" },
        filter(event, player) {
          return !game.hasPlayer((current) => current.hasMark("drlt_jieying_mark"));
        },
        forced: true,
        async content(event, trigger, player) {
          player.addMark("drlt_jieying_mark", 1);
        }
      },
      2: {
        audio: "drlt_jieying",
        trigger: { player: "phaseJieshuBegin" },
        filter(event, player) {
          return player.hasMark("drlt_jieying_mark") && game.hasPlayer((target) => {
            return target != player && !target.hasMark("drlt_jieying_mark");
          });
        },
        async cost(event, trigger, player) {
          const prompt = get.prompt("drlt_jieying");
          const prompt2 = "\u5C06\u201C\u8425\u201D\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\uFF1B\u5176\u6478\u724C\u9636\u6BB5\u591A\u6478\u4E00\u5F20\u724C\uFF0C\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\u4E14\u624B\u724C\u4E0A\u9650+1\u3002\u8BE5\u89D2\u8272\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u5176\u79FB\u53BB\u201C\u8425\u201D\u6807\u8BB0\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u5176\u6240\u6709\u624B\u724C\u3002";
          const filterTarget = (card, player2, target) => target !== player2 && !target.hasMark("drlt_jieying_mark");
          const next = player.chooseTarget(prompt, prompt2, filterTarget);
          next.set("ai", processAI);
          event.result = await next.forResult();
          return;
          function processAI(target) {
            const th = target.countCards("h");
            const att = get.attitude(_status.event.player, target);
            for (const skill in target.skills) {
              const info = get.info(skill);
              if (!info) {
                continue;
              }
              if (get.skillInfoTranslation(skill, target).includes("\u3010\u6740\u3011")) {
                return Math.abs(att);
              }
            }
            if (att > 0) {
              if (th > 3 && target.hp > 2) {
                return 0.6 * th;
              }
            }
            if (att < 1) {
              if (target.countCards("j", { name: "lebu" })) {
                return 1 + Math.min((1.5 + th) * 0.8, target.getHandcardLimit() * 0.7);
              }
              if (!th || target.getEquip("zhangba") || target.getEquip("guanshi")) {
                return 0;
              }
              if (!target.inRange(player) || player.countCards("hs", { name: "shan" }) > 1) {
                return Math.min((1 + th) * 0.3, target.getHandcardLimit() * 0.2);
              }
            }
            return 0;
          }
        },
        async content(event, trigger, player) {
          const { targets } = event;
          const [target] = targets;
          const mark = player.countMark("drlt_jieying_mark");
          player.removeMark("drlt_jieying_mark", mark);
          target.addMark("drlt_jieying_mark", mark);
        },
        ai: {
          effect: {
            player(card, player, target) {
              if (get.name(card) === "lebu" && get.attitude(player, target) < 0) {
                return 1 + Math.min((target.countCards("h") + 1.5) * 0.8, target.getHandcardLimit() * 0.7);
              }
            }
          }
        }
      },
      3: {
        audio: "drlt_jieying",
        trigger: { global: "phaseEnd" },
        filter(event, player) {
          return player != event.player && event.player.hasMark("drlt_jieying_mark") && event.player.isIn();
        },
        forced: true,
        logTarget: "player",
        async content(event, trigger, player) {
          let next = null;
          if (trigger.player.countCards("h") > 0) {
            next = trigger.player.give(trigger.player.getCards("h"), player);
          }
          trigger.player.clearMark("drlt_jieying_mark");
          if (next) {
            await next;
          }
        }
      },
      mark: {
        marktext: "\u8425",
        intro: {
          name2: "\u8425",
          content: "mark"
        },
        mod: {
          cardUsable(card, player, num) {
            if (player.hasMark("drlt_jieying_mark") && card.name == "sha") {
              return num + game.countPlayer(function(current) {
                return current.hasSkill("drlt_jieying");
              });
            }
          },
          maxHandcard(player, num) {
            if (player.hasMark("drlt_jieying_mark")) {
              return num + game.countPlayer(function(current) {
                return current.hasSkill("drlt_jieying");
              });
            }
          },
          aiOrder(player, card, num) {
            if (player.hasMark("drlt_jieying_mark") && game.hasPlayer((current) => {
              return current.hasSkill("drlt_jieying") && current != player && get.attitude(player, current) <= 0;
            })) {
              return Math.max(num, 0) + 1;
            }
          }
        },
        ai: {
          nokeep: true,
          skillTagFilter(player) {
            return player.hasMark("drlt_jieying_mark") && game.hasPlayer((current) => {
              return current.hasSkill("drlt_jieying") && current != player;
            });
          }
        }
      }
    }
  }
};
const translates = {
  jilin: "\u6222\u9CDE",
  jilin_info: "\u2460\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u724C\u5806\u9876\u4E24\u5F20\u724C\u6697\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E3A\u201C\u5FD7\u201D\u3002\u2461\u5F53\u4F60\u6210\u4E3A\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u724C\u7684\u76EE\u6807\u65F6\uFF0C\u4F60\u53EF\u4EE5\u660E\u7F6E\u4E00\u5F20\u6697\u7F6E\u7684\u201C\u5FD7\u201D\u4EE4\u6B64\u724C\u5BF9\u4F60\u65E0\u6548\u3002\u2462\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u7528\u4EFB\u610F\u5F20\u624B\u724C\u66FF\u6362\u7B49\u91CF\u6697\u7F6E\u7684\u201C\u5FD7\u201D\u3002",
  //孩子，让牢神司马下去陪牢大吧
  yingyou: "\u82F1\u7337",
  yingyou_info: "\u2460\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u660E\u7F6E\u4E00\u5F20\u201C\u5FD7\u201D\u7136\u540E\u6478X\u5F20\u724C\uFF08X\u4E3A\u660E\u7F6E\u7684\u201C\u5FD7\u201D\u7684\u6570\u91CF\uFF09\u3002\u2461\u5F53\u4F60\u5931\u53BB\u4E0E\u660E\u7F6E\u7684\u201C\u5FD7\u201D\u5176\u4E2D\u4E00\u5F20\u82B1\u8272\u76F8\u540C\u7684\u724C\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  yingtian: "\u5E94\u5929",
  yingtian_info: `\u89C9\u9192\u6280\u3002\u4E00\u540D\u89D2\u8272\u6B7B\u4EA1\u540E\uFF0C\u82E5\u573A\u4E0A\u52BF\u529B\u6570\u4E0D\u5927\u4E8E2\uFF0C\u5219\u4F60\u83B7\u5F97${get.poptip("reguicai")}\u3001${get.poptip("rewansha")}\u3001${get.poptip("lianpo")}\u5E76\u5931\u53BB\u3016\u82F1\u7337\u3017\u4E14\u4F60\u672C\u5C40\u6E38\u620F\u4F7F\u7528\u724C\u6CA1\u6709\u8DDD\u79BB\u9650\u5236\u3002`,
  shen_luxun: "\u795E\u9646\u900A",
  shen_luxun_prefix: "\u795E",
  nzry_junlve: "\u519B\u7565",
  nzry_junlve_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u6216\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u83B7\u5F97X\u4E2A\u201C\u519B\u7565\u201D\u6807\u8BB0(X\u4E3A\u4F24\u5BB3\u70B9\u6570)\u3002",
  nzry_cuike: "\u6467\u514B",
  nzry_cuike_info: "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u201C\u519B\u7565\u201D\u6807\u8BB0\u7684\u6570\u91CF\u4E3A\u5947\u6570\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF1B\u82E5\u201C\u519B\u7565\u201D\u6807\u8BB0\u7684\u6570\u91CF\u4E3A\u5076\u6570\uFF0C\u4F60\u53EF\u4EE5\u6A2A\u7F6E\u4E00\u540D\u89D2\u8272\u5E76\u5F03\u7F6E\u5176\u533A\u57DF\u5185\u7684\u4E00\u5F20\u724C\u3002\u7136\u540E\uFF0C\u82E5\u201C\u519B\u7565\u201D\u6807\u8BB0\u7684\u6570\u91CF\u8D85\u8FC77\u4E2A\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u5168\u90E8\u201C\u519B\u7565\u201D\u6807\u8BB0\u5E76\u5BF9\u6240\u6709\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\u3002",
  nzry_dinghuo: "\u7EFD\u706B",
  nzry_dinghuo_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u79FB\u53BB\u5168\u90E8\u201C\u519B\u7565\u201D\u6807\u8BB0\uFF0C\u4EE4\u81F3\u591A\u7B49\u91CF\u7684\u5DF2\u6A2A\u7F6E\u89D2\u8272\u5F03\u7F6E\u6240\u6709\u88C5\u5907\u533A\u5185\u7684\u724C\u3002\u7136\u540E\uFF0C\u4F60\u5BF9\u5176\u4E2D\u4E00\u540D\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\u3002",
  shen_liubei: "\u795E\u5218\u5907",
  shen_liubei_prefix: "\u795E",
  nzry_longnu: "\u9F99\u6012",
  nzry_longnu_info: "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u9633\uFF1A\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u6478\u7B49\u540C\u4E8E\u4F60\u635F\u5931\u4F53\u529B\u503C\u5F20\u724C\uFF0C\u7136\u540E\u672C\u56DE\u5408\u4F60\u7684\u7EA2\u8272\u624B\u724C\u5747\u89C6\u4E3A\u706B\u3010\u6740\u3011\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09\uFF1B\u9634\uFF1A\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u7B49\u540C\u4E8E\u4F60\u4F53\u529B\u503C\u5F20\u724C\uFF0C\u7136\u540E\u672C\u56DE\u5408\u4F60\u7684\u9526\u56CA\u724C\u5747\u89C6\u4E3A\u96F7\u3010\u6740\u3011\uFF08\u65E0\u6B21\u6570\u9650\u5236\u4E14\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\uFF09\u3002",
  nzry_jieying: "\u7ED3\u8425",
  nzry_jieying_info: "\u9501\u5B9A\u6280\uFF0C\u4F60\u59CB\u7EC8\u5904\u4E8E\u6A2A\u7F6E\u72B6\u6001\uFF1B\u5DF2\u6A2A\u7F6E\u7684\u89D2\u8272\u624B\u724C\u4E0A\u9650+2\uFF1B\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u6A2A\u7F6E\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u7136\u540E\u4EE4\u4EFB\u610F\u5DF2\u6A2A\u7F6E\u7684\u89D2\u8272\u5404\u6478\u4E00\u5F20\u724C\u3002",
  shen_ganning: "\u795E\u7518\u5B81",
  shen_ganning_prefix: "\u795E",
  shen_zhangliao: "\u795E\u5F20\u8FBD",
  shen_zhangliao_prefix: "\u795E",
  drlt_poxi: "\u9B44\u88AD",
  drlt_poxi_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u624B\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4F60\u4E0E\u5176\u624B\u724C\u4E2D\u7684\u56DB\u5F20\u82B1\u8272\u4E0D\u540C\u7684\u724C\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u6839\u636E\u6B64\u6B21\u5F03\u7F6E\u4F60\u7684\u724C\u7684\u6570\u91CF\u6267\u884C\u4EE5\u4E0B\u6548\u679C\uFF1A\u96F6\u5F20\uFF0C\u6263\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF1B\u4E00\u5F20\uFF0C\u4F60\u7ED3\u675F\u51FA\u724C\u9636\u6BB5\u4E14\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650-1\uFF1B\u4E09\u5F20\uFF0C\u4F60\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B\u56DB\u5F20\uFF0C\u4F60\u6478\u56DB\u5F20\u724C\u3002",
  drlt_jieying: "\u52AB\u8425",
  drlt_jieying_info: "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u82E5\u573A\u4E0A\u6CA1\u6709\u62E5\u6709\u201C\u8425\u201D\u6807\u8BB0\u7684\u89D2\u8272\uFF0C\u4F60\u83B7\u5F971\u4E2A\u201C\u8425\u201D\u6807\u8BB0\uFF1B\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u4F60\u7684\u4E00\u4E2A\u201C\u8425\u201D\u6807\u8BB0\u4EA4\u7ED9\u4E00\u540D\u89D2\u8272\uFF1B\u6709\u201C\u8425\u201D\u6807\u8BB0\u7684\u89D2\u8272\u6478\u724C\u9636\u6BB5\u591A\u6478\u4E00\u5F20\u724C\uFF0C\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u3010\u6740\u3011\u7684\u6B21\u6570\u4E0A\u9650+1\uFF0C\u624B\u724C\u4E0A\u9650+1\u3002\u6709\u201C\u8425\u201D\u7684\u5176\u4ED6\u89D2\u8272\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u5176\u79FB\u53BB\u201C\u8425\u201D\u6807\u8BB0\uFF0C\u7136\u540E\u4F60\u83B7\u5F97\u5176\u6240\u6709\u624B\u724C\u3002",
  drlt_duorui1: "\u5931\u6548\u6280\u80FD",
  drlt_duorui1_bg: "\u9510",
  drlt_duorui: "\u593A\u9510",
  drlt_duorui_info: "\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u5185\u5BF9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5E9F\u9664\u4F60\u88C5\u5907\u533A\u5185\u7684\u4E00\u4E2A\u88C5\u5907\u680F\uFF08\u82E5\u5DF2\u5168\u90E8\u5E9F\u9664\u5219\u53EF\u4EE5\u8DF3\u8FC7\u6B64\u6B65\u9AA4\uFF09\uFF0C\u7136\u540E\u83B7\u5F97\u8BE5\u89D2\u8272\u7684\u4E00\u4E2A\u6280\u80FD\u76F4\u5230\u5176\u7684\u4E0B\u56DE\u5408\u7ED3\u675F\u6216\u5176\u6B7B\u4EA1(\u89C9\u9192\u6280\uFF0C\u9650\u5B9A\u6280\uFF0C\u4E3B\u516C\u6280\uFF0C\u9690\u533F\u6280\uFF0C\u4F7F\u547D\u6280\u7B49\u7279\u6B8A\u6280\u80FD\u9664\u5916)\u3002\u82E5\u5982\u6B64\u505A\uFF0C\u8BE5\u89D2\u8272\u8BE5\u6280\u80FD\u5931\u6548\u4E14\u4F60\u4E0D\u80FD\u518D\u53D1\u52A8\u3016\u593A\u9510\u3017\u76F4\u5230\u4F60\u5931\u53BB\u4EE5\u6B64\u6CD5\u83B7\u5F97\u7684\u6280\u80FD\u3002",
  drlt_zhiti: "\u6B62\u557C",
  drlt_zhiti_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u653B\u51FB\u8303\u56F4\u5185\u5DF2\u53D7\u4F24\u7684\u5176\u4ED6\u89D2\u8272\u624B\u724C\u4E0A\u9650-1\uFF1B\u2461\u5F53\u4F60\u548C\u5DF2\u53D7\u4F24\u7684\u89D2\u8272\u62FC\u70B9\u6216\u3010\u51B3\u6597\u3011\u80DC\u5229/\u53D7\u5230\u5DF2\u53D7\u4F24\u89D2\u8272\u9020\u6210\u7684\u4F24\u5BB3\u540E\uFF0C\u82E5\u5BF9\u65B9/\u4F24\u5BB3\u6765\u6E90\u5728\u4F60\u7684\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u5219\u4F60\u6062\u590D\u4E00\u4E2A\u88C5\u5907\u680F\u3002",
  shen_zhaoyun: "\u795E\u8D75\u4E91",
  shen_zhaoyun_prefix: "\u795E",
  shen_guanyu: "\u795E\u5173\u7FBD",
  shen_guanyu_prefix: "\u795E",
  shen_lvmeng: "\u795E\u5415\u8499",
  shen_lvmeng_prefix: "\u795E",
  shen_simayi: "\u795E\u53F8\u9A6C\u61FF",
  shen_simayi_prefix: "\u795E",
  shen_caocao: "\u795E\u66F9\u64CD",
  shen_caocao_prefix: "\u795E",
  shen_zhugeliang: "\u795E\u8BF8\u845B\u4EAE",
  shen_zhugeliang_prefix: "\u795E",
  shen_zhouyu: "\u795E\u5468\u745C",
  shen_zhouyu_prefix: "\u795E",
  shen_lvbu: "\u795E\u5415\u5E03",
  shen_lvbu_prefix: "\u795E",
  xinjuejing: "\u7EDD\u5883",
  xinjuejing_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u624B\u724C\u4E0A\u9650+2\u3002\u2461\u5F53\u4F60\u8FDB\u5165\u6216\u8131\u79BB\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C\u3002",
  relonghun: "\u9F99\u9B42",
  relonghun_info: "\u4F60\u53EF\u4EE5\u5C06\u540C\u82B1\u8272\u7684\u4E00\u81F3\u4E24\u5F20\u724C\u6309\u4E0B\u5217\u89C4\u5219\u4F7F\u7528\u6216\u6253\u51FA\uFF1A\u7EA2\u6843\u5F53\u3010\u6843\u3011\uFF0C\u65B9\u5757\u5F53\u706B\u3010\u6740\u3011\uFF0C\u6885\u82B1\u5F53\u3010\u95EA\u3011\uFF0C\u9ED1\u6843\u5F53\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u8F6C\u5316\u4E86\u4E24\u5F20\uFF1A\u7EA2\u8272\u724C\uFF0C\u5219\u6B64\u724C\u56DE\u590D\u503C\u6216\u4F24\u5BB3\u503C+1\uFF1B\u9ED1\u8272\u724C\uFF0C\u5219\u4F60\u5F03\u7F6E\u5F53\u524D\u56DE\u5408\u89D2\u8272\u4E00\u5F20\u724C\u3002",
  xinlonghun: "\u9F99\u9B42",
  xinlonghun_info: "\u4F60\u53EF\u4EE5\u5C06\u4F60\u7684\u624B\u724C\u6309\u4E0B\u5217\u89C4\u5219\u4F7F\u7528\u6216\u6253\u51FA\uFF1A\u7EA2\u6843\u5F53\u3010\u6843\u3011\uFF0C\u65B9\u5757\u5F53\u706B\u3010\u6740\u3011\uFF0C\u6885\u82B1\u5F53\u3010\u95EA\u3011\uFF0C\u9ED1\u6843\u5F53\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u3002",
  longhun: "\u9F99\u9B42",
  longhun1: "\u9F99\u9B42\u2665\uFE0E",
  longhun2: "\u9F99\u9B42\u2666\uFE0E",
  longhun3: "\u9F99\u9B42\u2660\uFE0E",
  longhun4: "\u9F99\u9B42\u2663\uFE0E",
  juejing: "\u7EDD\u5883",
  longhun_info: "\u4F60\u53EF\u4EE5\u5C06\u540C\u82B1\u8272\u7684X\u5F20\u724C\u6309\u4E0B\u5217\u89C4\u5219\u4F7F\u7528\u6216\u6253\u51FA\uFF1A\u7EA2\u6843\u5F53\u3010\u6843\u3011\uFF0C\u65B9\u5757\u5F53\u5177\u706B\u7130\u4F24\u5BB3\u7684\u3010\u6740\u3011\uFF0C\u6885\u82B1\u5F53\u3010\u95EA\u3011\uFF0C\u9ED1\u6843\u5F53\u3010\u65E0\u61C8\u53EF\u51FB\u3011\uFF08X\u4E3A\u4F60\u5F53\u524D\u7684\u4F53\u529B\u503C\u4E14\u81F3\u5C11\u4E3A1\uFF09\u3002",
  juejing_info: "\u9501\u5B9A\u6280\u3002\u2460\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u4EE4\u989D\u5B9A\u6478\u724C\u6570+X\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\u3002\u2461\u4F60\u7684\u624B\u724C\u4E0A\u9650+2\u3002",
  wushen: "\u6B66\u795E",
  wushen_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u7EA2\u6843\u624B\u724C\u5747\u89C6\u4E3A\u3010\u6740\u3011\u3002\u2461\u4F60\u4F7F\u7528\u7EA2\u6843\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u548C\u6B21\u6570\u9650\u5236\u4E14\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002",
  wuhun: "\u6B66\u9B42",
  wuhun_info: "\u9501\u5B9A\u6280\uFF0C\u6740\u6B7B\u4F60\u7684\u89D2\u8272\u7ACB\u5373\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u3002",
  shelie: "\u6D89\u730E",
  gongxin: "\u653B\u5FC3",
  gongxin_discard: "\u5F03\u7F6E",
  gongxin_top: "\u724C\u5806\u9876",
  renjie: "\u5FCD\u6212",
  renjie2: "\u5FCD\u6212",
  renjie_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u83B7\u5F97\u4E00\u679A\u201C\u5FCD\u201D\u6807\u8BB0\uFF1B\u5F53\u4F60\u4E8E\u5F03\u724C\u9636\u6BB5\u5185\u5F03\u7F6E\u724C\u540E\uFF0C\u4F60\u83B7\u5F97\u7B49\u540C\u4E8E\u5931\u53BB\u7684\u724C\u6570\u91CF\u7684\u201C\u5FCD\u201D\u6807\u8BB0\u3002",
  sbaiyin: "\u62DC\u5370",
  sbaiyin_info: `\u89C9\u9192\u6280\uFF0C\u51C6\u5907\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u82E5\u4F60\u7684\u201C\u5FCD\u201D\u6807\u8BB0\u6570\u4E0D\u5C0F\u4E8E4\uFF0C\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\uFF0C\u7136\u540E\u83B7\u5F97${get.poptip("jilue")}\u3002`,
  jilue: "\u6781\u7565",
  jilue_info: `\u5F53\u4E00\u540D\u89D2\u8272\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u5F031\u679A\u201C\u5FCD\u201D\u6807\u8BB0\u5E76\u53D1\u52A8${get.poptip("jilue_guicai")}\uFF1B\u6BCF\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u5F031\u679A\u201C\u5FCD\u201D\u6807\u8BB0\u5E76\u53D1\u52A8${get.poptip("jilue_fangzhu")}\uFF1B\u5F53\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5F031\u679A\u201C\u5FCD\u201D\u6807\u8BB0\u5E76\u53D1\u52A8${get.poptip("jilue_jizhi")}\uFF1B\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F031\u679A\u201C\u5FCD\u201D\u6807\u8BB0\u5E76\u53D1\u52A8${get.poptip("jilue_zhiheng")}\uFF1B\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F031\u679A\u201C\u5FCD\u201D\u6807\u8BB0\u5E76\u83B7\u5F97${get.poptip("jilue_wansha")}\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002`,
  jilue_guicai: "\u9B3C\u624D",
  jilue_fangzhu: "\u653E\u9010",
  jilue_wansha: "\u5B8C\u6740",
  jilue_zhiheng: "\u5236\u8861",
  jilue_jizhi: "\u96C6\u667A",
  jilue_guicai_info: "\u5728\u4EFB\u610F\u89D2\u8272\u7684\u5224\u5B9A\u724C\u751F\u6548\u524D\uFF0C\u4F60\u53EF\u4EE5\u6253\u51FA\u4E00\u5F20\u724C\u4EE3\u66FF\u4E4B\u3002",
  jilue_fangzhu_info: "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u5DF2\u635F\u5931\u7684\u4F53\u529B\u503C\uFF09\uFF0C\u7136\u540E\u8BE5\u89D2\u8272\u5C06\u6B66\u5C06\u724C\u7FFB\u9762\u3002",
  jilue_wansha_info: "\u9501\u5B9A\u6280\u3002\u2460\u4F60\u7684\u56DE\u5408\u5185\uFF0C\u4E0D\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\u7684\u5176\u4ED6\u89D2\u8272\u4E0D\u80FD\u4F7F\u7528\u3010\u6843\u3011\u3002\u2461\u5F53\u6709\u89D2\u8272\u4E8E\u4F60\u7684\u56DE\u5408\u5185\u8FDB\u5165\u6FD2\u6B7B\u72B6\u6001\u65F6\uFF0C\u4F60\u4EE4\u5176\u4EE5\u5916\u7684\u6240\u6709\u5176\u4ED6\u89D2\u8272\u7684\u975E\u9501\u5B9A\u6280\u5931\u6548\u76F4\u5230\u6B64\u6FD2\u6B7B\u72B6\u6001\u7ED3\u7B97\u7ED3\u675F\u3002",
  jilue_zhiheng_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u5E76\u6478\u7B49\u91CF\u7684\u724C\uFF0C\u82E5\u4F60\u5728\u53D1\u52A8\u3016\u5236\u8861\u3017\u65F6\u5F03\u7F6E\u4E86\u6240\u6709\u624B\u724C\uFF0C\u5219\u4F60\u591A\u6478\u4E00\u5F20\u724C\u3002",
  jilue_jizhi_info: "\u5F53\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\u6478\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u4E3A\u57FA\u672C\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E4B\uFF0C\u7136\u540E\u4EE4\u672C\u56DE\u5408\u624B\u724C\u4E0A\u9650+1\u3002",
  lianpo: "\u8FDE\u7834",
  lianpo_info: "\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u56DE\u5408\u5185\u6740\u6B7B\u8FC7\u89D2\u8272\uFF0C\u5219\u4F60\u53EF\u4EE5\u8FDB\u884C\u4E00\u4E2A\u989D\u5916\u7684\u56DE\u5408\u3002",
  guixin: "\u5F52\u5FC3",
  qinyin: "\u7434\u97F3",
  yeyan: "\u4E1A\u708E",
  shelie_info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u6539\u4E3A\u4ECE\u724C\u5806\u9876\u4EAE\u51FA\u4E94\u5F20\u724C\uFF0C\u7136\u540E\u9009\u62E9\u83B7\u5F97\u4E0D\u540C\u82B1\u8272\u7684\u724C\u5404\u4E00\u5F20\u3002",
  gongxin_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u89C2\u770B\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u624B\u724C\uFF0C\u5E76\u53EF\u4EE5\u5C55\u793A\u5176\u4E2D\u4E00\u5F20\u7EA2\u6843\u724C\uFF0C\u7136\u540E\u5C06\u5176\u5F03\u7F6E\u6216\u7F6E\u4E8E\u724C\u5806\u9876\u3002",
  guixin_info: "\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u83B7\u5F97\u6BCF\u540D\u5176\u4ED6\u89D2\u8272\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u7FFB\u9762\u3002",
  qinyin_info: "\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u4E8E\u6B64\u9636\u6BB5\u5185\u5F03\u7F6E\u8FC7\u4E24\u5F20\u6216\u66F4\u591A\u7684\u724C\uFF0C\u5219\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A1. \u4EE4\u6240\u6709\u89D2\u8272\u5404\u56DE\u590D1\u70B9\u4F53\u529B\uFF1B2. \u4EE4\u6240\u6709\u89D2\u8272\u5404\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  yeyan_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5BF9\u4E00\u81F3\u4E09\u540D\u89D2\u8272\u9020\u6210\u81F3\u591A\u51713\u70B9\u706B\u7130\u4F24\u5BB3\uFF08\u4F60\u53EF\u4EE5\u4EFB\u610F\u5206\u914D\u6BCF\u540D\u76EE\u6807\u89D2\u8272\u53D7\u5230\u7684\u4F24\u5BB3\u70B9\u6570\uFF09\uFF0C\u82E5\u4F60\u5C06\u5BF9\u4E00\u540D\u89D2\u8272\u5206\u914D2\u70B9\u6216\u66F4\u591A\u7684\u706B\u7130\u4F24\u5BB3\uFF0C\u4F60\u987B\u5148\u5F03\u7F6E\u56DB\u5F20\u4E0D\u540C\u82B1\u8272\u7684\u624B\u724C\u518D\u5931\u53BB3\u70B9\u4F53\u529B\u3002",
  qixing: "\u4E03\u661F",
  qixing_bg: "\u661F",
  qixing2: "\u4E03\u661F",
  qixing3: "\u4E03\u661F",
  qixing_info: "\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u5C06\u724C\u5806\u9876\u7684\u4E03\u5F20\u724C\u7F6E\u4E8E\u4F60\u7684\u6B66\u5C06\u724C\u4E0A\uFF0C\u79F0\u4E4B\u4E3A\u201C\u661F\u201D\u3002\u7136\u540E/\u6478\u724C\u9636\u6BB5\u7ED3\u675F\u540E\uFF0C\u4F60\u53EF\u7528\u4EFB\u610F\u6570\u91CF\u7684\u624B\u724C\u7B49\u91CF\u4EA4\u6362\u8FD9\u4E9B\u201C\u661F\u201D\u3002",
  dawu: "\u5927\u96FE",
  dawu2_bg: "\u96FE",
  dawu2: "\u5927\u96FE",
  dawu3: "\u5927\u96FE",
  dawu_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6EX\u5F20\u201C\u661F\u201D\u5E76\u6307\u5B9A\u7B49\u91CF\u7684\u89D2\u8272\uFF1A\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\uFF0C\u5F53\u8FD9\u4E9B\u89D2\u8272\u53D7\u5230\u975E\u96F7\u7535\u4F24\u5BB3\u65F6\uFF0C\u9632\u6B62\u6B64\u4F24\u5BB3\u3002",
  kuangfeng: "\u72C2\u98CE",
  kuangfeng2: "\u72C2\u98CE",
  kuangfeng2_bg: "\u98CE",
  kuangfeng3: "\u72C2\u98CE",
  kuangfeng_info: "\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u201C\u661F\u201D\u5E76\u6307\u5B9A\u4E00\u540D\u89D2\u8272\uFF1A\u76F4\u5230\u4F60\u7684\u4E0B\u56DE\u5408\u5F00\u59CB\uFF0C\u8BE5\u89D2\u8272\u53D7\u5230\u706B\u7130\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1\u3002",
  baonu: "\u72C2\u66B4",
  baonu_bg: "\u66B4",
  baonu_info: "\u9501\u5B9A\u6280\uFF0C\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E24\u679A\u201C\u66B4\u6012\u201D\u6807\u8BB0\uFF1B\u5F53\u4F60\u9020\u6210/\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u83B7\u5F971\u679A\u201C\u66B4\u6012\u201D\u6807\u8BB0\u3002",
  shenfen: "\u795E\u6124",
  shenfen_info: "\u9650\u5B9A\u6280\uFF0C\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E6\u679A\u66B4\u6012\u6807\u8BB0\uFF0C\u5BF9\u573A\u4E0A\u6240\u6709\u5176\u4ED6\u89D2\u8272\u9020\u62101\u70B9\u4F24\u5BB3\uFF0C\u7136\u540E\u4EE4\u5176\u5F03\u7F6E\u56DB\u5F20\u724C\u3002",
  wuqian: "\u65E0\u524D",
  wuqian_info: `\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E24\u679A\u66B4\u6012\u6807\u8BB0\u5E76\u83B7\u5F97\u6280\u80FD${get.poptip("wushuang")}\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002`,
  wumou: "\u65E0\u8C0B",
  wumou_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u4F7F\u7528\u666E\u901A\u9526\u56CA\u724C\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6E1\u679A\u201C\u66B4\u6012\u201D\u6807\u8BB0\uFF1B2.\u5931\u53BB1\u70B9\u4F53\u529B\u3002",
  ol_wuqian: "\u65E0\u524D",
  ol_wuqian_info: `\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E2\u679A\u201C\u66B4\u6012\u201D\u6807\u8BB0\u5E76\u9009\u62E9\u4E00\u540D\u672C\u56DE\u5408\u5185\u672A\u9009\u62E9\u8FC7\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u83B7\u5F97\u6280\u80FD${get.poptip("wushuang")}\u5E76\u4EE4\u5176\u9632\u5177\u65E0\u6548\u76F4\u5230\u56DE\u5408\u7ED3\u675F\u3002`,
  ol_shenfen: "\u795E\u6124",
  ol_shenfen_info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E6\u679A\u201C\u66B4\u6012\u201D\u6807\u8BB0\u5E76\u9009\u62E9\u6240\u6709\u5176\u4ED6\u89D2\u8272\uFF0C\u5BF9\u8FD9\u4E9B\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3\u3002\u7136\u540E\u8FD9\u4E9B\u89D2\u8272\u5148\u5404\u5F03\u7F6E\u5176\u88C5\u5907\u533A\u91CC\u7684\u724C\uFF0C\u518D\u5404\u5F03\u7F6E\u56DB\u5F20\u624B\u724C\u3002\u6700\u540E\u4F60\u5C06\u4F60\u7684\u6B66\u5C06\u724C\u7FFB\u9762\u3002",
  new_wuhun: "\u6B66\u9B42",
  new_wuhun_info: "\u9501\u5B9A\u6280\uFF0C\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F24\u5BB3\u6765\u6E90\u83B7\u5F97X\u4E2A\u201C\u68A6\u9B47\u201D\u6807\u8BB0\uFF08X\u4E3A\u4F24\u5BB3\u70B9\u6570\uFF09\u3002\u5F53\u4F60\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u540D\u201C\u68A6\u9B47\u201D\u6807\u8BB0\u6570\u91CF\u6700\u591A\u7684\u5176\u4ED6\u89D2\u8272\u3002\u8BE5\u89D2\u8272\u8FDB\u884C\u5224\u5B9A\uFF1A\u82E5\u5224\u5B9A\u7ED3\u679C\u4E0D\u4E3A\u3010\u6843\u3011\u6216\u3010\u6843\u56ED\u7ED3\u4E49\u3011\uFF0C\u5219\u8BE5\u89D2\u8272\u6B7B\u4EA1\u3002",
  new_guixin: "\u5F52\u5FC3",
  new_guixin_info: "\u5F53\u4F60\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6309\u7167\u4F60\u9009\u62E9\u7684\u533A\u57DF\u4F18\u5148\u5EA6\u968F\u673A\u83B7\u5F97\u6BCF\u540D\u5176\u4ED6\u89D2\u8272\u533A\u57DF\u91CC\u7684\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u7FFB\u9762\u3002",
  dili: "\u5E1D\u529B",
  dili_info: '\u9501\u5B9A\u6280\u3002\u6E38\u620F\u5F00\u59CB\u65F6\uFF0C\u4F60\u968F\u673A\u83B7\u5F97\u4E00\u6761<span style="font-family: yuanli">\u4E1C\u5434\u547D\u8FD0\u7EBF</span>\u3002',
  yuheng: "\u9A6D\u8861",
  yuheng_info: '\u2460\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u5931\u53BB\u6240\u6709\u4E0D\u4E3A\u3016\u9A6D\u8861\u3017\u7684\u975E\u9501\u5B9A\u6280\uFF0C\u7136\u540E\u968F\u673A\u83B7\u5F97\u5168\u90E8<span style="font-family: yuanli">\u4E1C\u5434\u547D\u8FD0\u7EBF</span>\u6D89\u53CA\u7684\u4E00\u4E2A\u6280\u80FD\u3002\u82E5\u4F60\u672C\u9636\u6BB5\u5185\u6CA1\u6709\u53D1\u52A8\u8FC7\u5176\u4ED6\u975E\u9501\u5B9A\u6280\uFF0C\u5219\u4F60\u968F\u673A\u83B7\u5F97\u5F53\u524D<span style="font-family: yuanli">\u4E1C\u5434\u547D\u8FD0\u7EBF</span>\u6D89\u53CA\u7684\u4E00\u4E2A\u5185\u5BB9\u3002\u2461\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672A\u4E8E\u672C\u9636\u6BB5\u5185\u53D1\u52A8\u8FC7\u3016\u9A6D\u8861\u2460\u3017\uFF0C\u5219\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002',
  yuheng_append: '<span style="font-family: yuanli">\u5929\u4E0B\u82F1\u96C4\u8C01\u654C\u624B\uFF1F\u66F9\u5218\u3002\u751F\u5B50\u5F53\u5982\u5B59\u4EF2\u8C0B\uFF01</span>',
  dili_shengzhi: "\u5723\u8D28",
  dili_shengzhi_info: "\u9501\u5B9A\u6280\u3002\u82E5\u4F60\u56E0\u3016\u9A6D\u8861\u3017\u83B7\u5F97\u8FC7\u3016\u82F1\u9B42\u3017\u3016\u5F18\u5FB7\u3017\u3016\u79C9\u58F9\u3017\uFF0C\u5219\u5F53\u4F60\u4F7F\u7528\u70B9\u6570\u4E3A\u8D28\u6570\u7684\u724C\u65F6\uFF0C\u6B64\u724C\u4E0D\u53EF\u88AB\u54CD\u5E94\u3002",
  dili_chigang: "\u6301\u7EB2",
  dili_chigang_info: "\u9501\u5B9A\u6280\u3002\u82E5\u4F60\u56E0\u3016\u9A6D\u8861\u3017\u83B7\u5F97\u8FC7\u3016\u89C2\u5FAE\u3017\u3016\u5F3C\u653F\u3017\u3016\u5B89\u56FD\u3017\uFF0C\u5219\u5F53\u4F60\u7684\u5224\u5B9A\u9636\u6BB5\u5F00\u59CB\u524D\uFF0C\u4F60\u8DF3\u8FC7\u6B64\u9636\u6BB5\u5E76\u83B7\u5F97\u4E00\u4E2A\u989D\u5916\u7684\u6478\u724C\u9636\u6BB5\u3002",
  dili_qionglan: "\u7A79\u89C8",
  dili_qionglan_info: '\u9501\u5B9A\u6280\uFF0C\u9650\u5B9A\u6280\u3002\u82E5\u4F60\u56E0\u3016\u9A6D\u8861\u3017\u83B7\u5F97\u8FC7\u3016\u6D89\u730E\u3017\u3016\u95EE\u5366\u3017\u3016\u535A\u56FE\u3017\uFF0C\u5219\u5F53\u4F60\u53D1\u52A8\u7684\u3016\u9A6D\u8861\u3017\u7ED3\u7B97\u7ED3\u675F\u540E\uFF0C\u4F60\u968F\u673A\u83B7\u5F97\u4E24\u6761\u5176\u4ED6<span style="font-family: yuanli">\u4E1C\u5434\u547D\u8FD0\u7EBF</span>\u3002',
  dili_quandao: "\u6743\u9053",
  dili_quandao_info: "\u9501\u5B9A\u6280\u3002\u82E5\u4F60\u56E0\u3016\u9A6D\u8861\u3017\u83B7\u5F97\u8FC7\u3016\u5236\u8861\u3017\u3016\u8BEB\u8BAD\u3017\u3016\u5B89\u6064\u3017\uFF0C\u5219\u4F60\u624B\u724C\u533A\u5185\u70B9\u6570\u4E3A\u5B57\u6BCD\u7684\u724C\u7684\u724C\u540D\u89C6\u4E3A\u3010\u8C03\u5242\u76D0\u6885\u3011\u3002",
  dili_jiaohui: "\u4EA4\u8F89",
  dili_jiaohui_info: "\u9501\u5B9A\u6280\u3002\u82E5\u4F60\u56E0\u3016\u9A6D\u8861\u3017\u83B7\u5F97\u8FC7\u3016\u4E0B\u4E66\u3017\u3016\u7ED3\u59FB\u3017\u3016\u7F14\u76DF\u3017\uFF0C\u4E14\u4F60\u7684\u624B\u724C\u6570\u4E3A1\uFF0C\u5219\u6B64\u724C\u7684\u724C\u540D\u89C6\u4E3A\u3010\u8FDC\u4EA4\u8FD1\u653B\u3011\u3002",
  dili_yuanlv: "\u6E0A\u8651",
  dili_yuanlv_info: "\u9501\u5B9A\u6280\u3002\u82E5\u4F60\u56E0\u3016\u9A6D\u8861\u3017\u83B7\u5F97\u8FC7\u3016\u89C2\u6F6E\u3017\u3016\u51B3\u5830\u3017\u3016\u6F9C\u7586\u3017\uFF0C\u5219\u5F53\u4F60\u6210\u4E3A\u81EA\u5DF1\u4F7F\u7528\u7684\u4E0D\u4E3A\u3010\u957F\u5B89\u5927\u8230\u3011\u7684\u88C5\u5907\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u5C06\u6B64\u724C\u7F6E\u4E8E\u5F03\u724C\u5806\uFF0C\u7136\u540E\u4F7F\u7528\u4E00\u5F20\u4E0E\u6B64\u88C5\u5907\u724C\u526F\u7C7B\u522B\u76F8\u540C\u7684\u3010\u957F\u5B89\u5927\u8230\u3011\u3002",
  changandajian_equip1: "\u957F\u5B89\u5927\u8230",
  changandajian_equip2: "\u957F\u5B89\u5927\u8230",
  changandajian_equip3: "\u957F\u5B89\u5927\u8230",
  changandajian_equip4: "\u957F\u5B89\u5927\u8230",
  changandajian_equip5: "\u957F\u5B89\u5927\u8230",
  changandajian_equip6: "\u957F\u5B89\u5927\u8230",
  changandajian_destroy: "\u957F\u5B89\u5927\u8230",
  changandajian_equip1_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u5931\u53BB\u88C5\u5907\u533A\u5185\u7684\u3010\u957F\u5B89\u5927\u8230\u3011\u540E\uFF0C\u4F60\u9500\u6BC1\u4E4B\u3002\u7136\u540E\u4F60\u9009\u62E9\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u70B9\u6570\u4E3A\u5B57\u6BCD\uFF0C\u5219\u4F60\u83B7\u5F97\u4E4B\uFF0C\u5426\u5219\u5F03\u7F6E\u4E4B\u3002",
  changandajian_equip2_info: "\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u5931\u53BB\u88C5\u5907\u533A\u5185\u7684\u3010\u957F\u5B89\u5927\u8230\u3011\u540E\uFF0C\u4F60\u9500\u6BC1\u4E4B\u5E76\u56DE\u590D1\u70B9\u4F53\u529B\u3002\u7136\u540E\u4F60\u9009\u62E9\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u70B9\u6570\u4E3A\u5B57\u6BCD\uFF0C\u5219\u4F60\u83B7\u5F97\u4E4B\uFF0C\u5426\u5219\u5F03\u7F6E\u4E4B\u3002",
  changandajian_equip3_info: "\u9501\u5B9A\u6280\u3002\u5176\u4ED6\u89D2\u8272\u81F3\u4F60\u7684\u8DDD\u79BB+2\u3002\u5F53\u4F60\u5931\u53BB\u88C5\u5907\u533A\u5185\u7684\u3010\u957F\u5B89\u5927\u8230\u3011\u540E\uFF0C\u4F60\u9500\u6BC1\u4E4B\u3002\u7136\u540E\u4F60\u9009\u62E9\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u70B9\u6570\u4E3A\u5B57\u6BCD\uFF0C\u5219\u4F60\u83B7\u5F97\u4E4B\uFF0C\u5426\u5219\u5F03\u7F6E\u4E4B\u3002",
  changandajian_equip4_info: "\u9501\u5B9A\u6280\u3002\u4F60\u81F3\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-2\u3002\u5F53\u4F60\u5931\u53BB\u88C5\u5907\u533A\u5185\u7684\u3010\u957F\u5B89\u5927\u8230\u3011\u540E\uFF0C\u4F60\u9500\u6BC1\u4E4B\u3002\u7136\u540E\u4F60\u9009\u62E9\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u70B9\u6570\u4E3A\u5B57\u6BCD\uFF0C\u5219\u4F60\u83B7\u5F97\u4E4B\uFF0C\u5426\u5219\u5F03\u7F6E\u4E4B\u3002",
  changandajian_equip5_info: "\u9501\u5B9A\u6280\u3002\u4F60\u7684\u624B\u724C\u4E0A\u9650+2\u3002\u5F53\u4F60\u5931\u53BB\u88C5\u5907\u533A\u5185\u7684\u3010\u957F\u5B89\u5927\u8230\u3011\u540E\uFF0C\u4F60\u9500\u6BC1\u4E4B\u3002\u7136\u540E\u4F60\u9009\u62E9\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u70B9\u6570\u4E3A\u5B57\u6BCD\uFF0C\u5219\u4F60\u83B7\u5F97\u4E4B\uFF0C\u5426\u5219\u5F03\u7F6E\u4E4B\u3002",
  changandajian_equip6_info: "\u9501\u5B9A\u6280\u3002\u4F60\u81F3\u5176\u4ED6\u89D2\u8272\u7684\u8DDD\u79BB-2\uFF0C\u5176\u4ED6\u89D2\u8272\u81F3\u4F60\u7684\u8DDD\u79BB+2\u3002\u5F53\u4F60\u5931\u53BB\u88C5\u5907\u533A\u5185\u7684\u3010\u957F\u5B89\u5927\u8230\u3011\u540E\uFF0C\u4F60\u9500\u6BC1\u4E4B\u3002\u7136\u540E\u4F60\u9009\u62E9\u573A\u4E0A\u7684\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u724C\u70B9\u6570\u4E3A\u5B57\u6BCD\uFF0C\u5219\u4F60\u83B7\u5F97\u4E4B\uFF0C\u5426\u5219\u5F03\u7F6E\u4E4B\u3002"
};
const characterTitles = {
  shen_liubei: "\u8A93\u5B88\u6843\u56ED\u4E49",
  shen_luxun: "\u7EA2\u83B2\u4E1A\u706B",
  shen_ganning: "\u6C5F\u8868\u4E4B\u529B\u7267",
  shen_zhangliao: "\u96C1\u95E8\u4E4B\u5211\u5929",
  shen_zhaoyun: "\u795E\u5A01\u5982\u9F99",
  shen_guanyu: "\u9B3C\u795E\u518D\u4E34",
  shen_lvmeng: "\u5723\u5149\u4E4B\u56FD\u58EB",
  shen_simayi: "\u664B\u56FD\u4E4B\u7956",
  shen_caocao: "\u8D85\u4E16\u4E4B\u82F1\u6770",
  shen_zhugeliang: "\u8D64\u58C1\u7684\u5996\u672F\u5E08",
  shen_zhouyu: "\u8D64\u58C1\u7684\u706B\u795E",
  shen_lvbu: "\u4FEE\u7F57\u4E4B\u9053"
};
const characterIntro = {
  lijueguosi: "\u8BF7\u5206\u522B\u67E5\u770B\u300C\u674E\u5095\u300D\u548C\u300C\u90ED\u6C5C\u300D\u7684\u6B66\u5C06\u4ECB\u7ECD\u3002",
  shen_guanyu: "\u5173\u7FBD\uFF0C\u5B57\u4E91\u957F\u3002\u66FE\u6C34\u6DF9\u4E03\u519B\u3001\u64D2\u4E8E\u7981\u3001\u65A9\u5E9E\u5FB7\u3001\u5A01\u9707\u534E\u590F\uFF0C\u5413\u5F97\u66F9\u64CD\u5DEE\u70B9\u8FC1\u90FD\u8EB2\u907F\uFF0C\u4F46\u662F\u4E1C\u5434\u5077\u88AD\u8346\u5DDE\uFF0C\u5173\u7FBD\u5175\u8D25\u88AB\u5BB3\u3002\u540E\u4F20\u8BF4\u5415\u8499\u56E0\u5173\u7FBD\u4E4B\u9B42\u7D22\u547D\u800C\u6B7B\u3002",
  shen_lvmeng: "\u5415\u8499\uFF0C\u5B57\u5B50\u660E\uFF0C\u6C5D\u5357\u5BCC\u9642\u4EBA\uFF0C\u4E1C\u5434\u540D\u5C06\uFF0C\u539F\u6709\u201C\u5434\u4E0B\u963F\u8499\u201D\u4E4B\u8D2C\u79F0\uFF0C\u540E\u53D7\u5B59\u6743\u529D\u8BF4\uFF0C\u594B\u53D1\u8BFB\u4E66\uFF0C\u6700\u7EC8\u6210\u5C31\u4E00\u4EE3\u540D\u5C06\u3002",
  shen_zhouyu: "\u5B57\u516C\u747E\uFF0C\u5E90\u6C5F\u8212\u53BF\u4EBA\u3002\u4E1C\u6C49\u672B\u5E74\u540D\u5C06\u3002\u6709\u59FF\u8C8C\u3001\u7CBE\u97F3\u5F8B\uFF0C\u6C5F\u4E1C\u6709\u201C\u66F2\u6709\u8BEF\uFF0C\u5468\u90CE\u987E\u201D\u4E4B\u8BED\u3002\u5468\u745C\u5C11\u4E0E\u5B59\u7B56\u4EA4\u597D\uFF0C\u540E\u5B59\u7B56\u9047\u523A\u8EAB\u4EA1\uFF0C\u5B59\u6743\u7EE7\u4EFB\u3002\u5468\u745C\u5C06\u5175\u8D74\u4E27\uFF0C\u4EE5\u4E2D\u62A4\u519B\u7684\u8EAB\u4EFD\u4E0E\u957F\u53F2\u5F20\u662D\u5171\u638C\u4F17\u4E8B\uFF0C\u5EFA\u5B89\u5341\u4E09\u5E74\uFF08208\u5E74\uFF09\uFF0C\u5468\u745C\u7387\u4E1C\u5434\u519B\u4E0E\u5218\u5907\u519B\u8054\u5408\uFF0C\u5728\u8D64\u58C1\u51FB\u8D25\u66F9\u64CD\u3002\u6B64\u6218\u4E5F\u5960\u5B9A\u4E86\u4E09\u5206\u5929\u4E0B\u7684\u57FA\u7840\u3002",
  shen_zhugeliang: "\u5B57\u5B54\u660E\u3001\u53F7\u5367\u9F99\uFF0C\u6C49\u65CF\uFF0C\u7405\u740A\u9633\u90FD\u4EBA\uFF0C\u4E09\u56FD\u65F6\u671F\u8700\u6C49\u4E1E\u76F8\u3001\u6770\u51FA\u7684\u653F\u6CBB\u5BB6\u3001\u519B\u4E8B\u5BB6\u3001\u53D1\u660E\u5BB6\u3001\u6587\u5B66\u5BB6\u3002\u5728\u4E16\u65F6\u88AB\u5C01\u4E3A\u6B66\u4E61\u4FAF\uFF0C\u6B7B\u540E\u8FFD\u8C25\u5FE0\u6B66\u4FAF\uFF0C\u540E\u6765\u4E1C\u664B\u653F\u6743\u63A8\u5D07\u8BF8\u845B\u4EAE\u519B\u4E8B\u624D\u80FD\uFF0C\u7279\u8FFD\u5C01\u4ED6\u4E3A\u6B66\u5174\u738B\u3002\u8BF8\u845B\u4EAE\u4E3A\u5321\u6276\u8700\u6C49\u653F\u6743\uFF0C\u5455\u5FC3\u6CA5\u8840\u3001\u97A0\u8EAC\u5C3D\u7601\u3001\u6B7B\u800C\u540E\u5DF2\u3002\u5176\u4EE3\u8868\u4F5C\u6709\u300A\u524D\u51FA\u5E08\u8868\u300B\u3001\u300A\u540E\u51FA\u5E08\u8868\u300B\u3001\u300A\u8BEB\u5B50\u4E66\u300B\u7B49\u3002\u66FE\u53D1\u660E\u6728\u725B\u6D41\u9A6C\u7B49\uFF0C\u5E76\u6539\u9020\u8FDE\u5F29\uFF0C\u53EF\u4E00\u5F29\u5341\u77E2\u4FF1\u53D1\u3002\u4E8E234\u5E74\u5728\u5B9D\u9E21\u4E94\u4E08\u539F\u901D\u4E16\u3002"
};
const characterFilters = {};
const dynamicTranslates = {
  nzry_longnu(player) {
    const bool = player.hasSkill("nzry_longnu_2") || player.storage.nzry_longnu;
    let yang = "\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u6478\u7B49\u540C\u4E8E\u4F60\u635F\u5931\u4F53\u529B\u503C\u5F20\u724C\uFF0C\u7136\u540E\u672C\u56DE\u5408\u4F60\u7684\u7EA2\u8272\u624B\u724C\u5747\u89C6\u4E3A\u3010\u706B\u3010\u6740\u3011\u3011\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09", yin = "\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u7B49\u540C\u4E8E\u4F60\u4F53\u529B\u503C\u5F20\u724C\uFF0C\u7136\u540E\u672C\u56DE\u5408\u4F60\u7684\u9526\u56CA\u724C\u5747\u89C6\u4E3A\u3010\u96F7\u3010\u6740\u3011\u3011\uFF08\u65E0\u6B21\u6570\u9650\u5236\u4E14\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\uFF09";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  }
};
const voices = {
  "#jilin1": "\u6222\u9CDE\u6F5C\u7FFC\uFF0C\u84C4\u5FD7\u5F85\u65F6\uFF01",
  "#jilin2": "\u8001\u81E3\u4E00\u5FC3\u4E3A\u56FD\uFF0C\u8FD8\u671B\u965B\u4E0B\u660E\u9274\u3002",
  "#jilin3": "\u5E74\u8001\u610F\u8352\uFF0C\u65E0\u529B\u671D\u4E8B\u3002",
  "#jilin4": "\u5750\u89C2\u6F6E\u8D77\u6F6E\u843D\uFF0C\u7B11\u8C08\u4E91\u5377\u4E91\u8212\u3002",
  "#jilin5": "\u6570\u8F7D\u6625\u53BB\u79CB\u6765\uFF0C\u9759\u770B\u5927\u6C5F\u4E1C\u6D41\uFF01",
  "#yingyou1": "\u541E\u5434\u514B\u8700\uFF0C\u8001\u81E3\u6BD5\u751F\u4E4B\u5FD7\u4E5F\uFF01",
  "#yingyou2": "\u81E3\u5F53\u603B\u9886\u897F\u4E8B\uFF0C\u4E0D\u8D1F\u965B\u4E0B\u6240\u6258\uFF01",
  "#yingyou3": "\u79EF\u8C37\u5C6F\u7530\uFF0C\u4EE5\u4E3A\u706D\u8D3C\u4E4B\u8981\uFF01",
  "#yingyou4": "\u8F7B\u9A91\u795E\u901F\uFF0C\u516B\u65E5\u8DB3\u89E3\u65B0\u57CE\u4E4B\u53DB\uFF01",
  "#yingtian1": "\u592A\u767D\u88AD\u6708\u77E5\u4F55\u6545\uFF0C\u5929\u72FC\u63A9\u65E5\u6B32\u541E\u5929\uFF01",
  "#yingtian2": "\u85CF\u950B\u56DB\u5341\u8F7D\uFF0C\u7EC8\u662D\u543E\u4EAE\u5251\u4E4B\u65F6\uFF01",
  "#wushen1": "\u53D6\u6C5D\u72D7\u5934\uFF0C\u72B9\u5982\u63A2\u56CA\u53D6\u7269\u3002",
  "#wushen2": "\u8FD8\u4E0D\u901F\u901F\u9886\u6B7B\uFF01",
  "#shelie1": "\u7565\u61C2\uFF0C\u7565\u61C2\u3002",
  "#shelie2": "\u4EC0\u4E48\u90FD\u7565\u61C2\u4E00\u70B9\uFF0C\u751F\u6D3B\u66F4\u591A\u5F69\u4E00\u4E9B\u3002",
  "#gongxin1": "\u653B\u57CE\u4E3A\u4E0B\uFF0C\u653B\u5FC3\u4E3A\u4E0A\u3002",
  "#gongxin2": "\u6211\u66FF\u65BD\u4E3B\u628A\u628A\u8109\u3002",
  "#wuhun21": "\u62FF\u547D\u6765\uFF01",
  "#wuhun22": "\u8C01\u6765\u4E0E\u6211\u540C\u53BB\uFF1F\uFF01",
  "#shen_guanyu:die": "\u5927\u4EC7\u5F97\u62A5\uFF0C\u53EF\u4EE5\u79BB\u5F00\u4E86\u2026\u2026",
  "#xinjuejing1": "\u80CC\u6C34\u4E00\u6218\uFF0C\u4E0D\u80DC\u4FBF\u6B7B\uFF01",
  "#xinjuejing2": "\u7F6E\u4E8E\u6B7B\u5730\uFF0C\u65B9\u80FD\u540E\u751F\uFF01",
  "#relonghun1": "\u80FD\u5C48\u80FD\u4F38\uFF0C\u624D\u662F\u5927\u4E08\u592B\uFF01",
  "#relonghun2": "\u5E38\u5C71\u8D75\u5B50\u9F99\u5728\u6B64\uFF01",
  "#shen_zhaoyun:die": "\u9F99\u8EAB\u867D\u6B7B\uFF0C\u9B42\u9B44\u4E0D\u706D\uFF01",
  "#qixing1": "\u4F0F\u671B\u5929\u6069\uFF0C\u8A93\u8BA8\u6C49\u8D3C\uFF01",
  "#qixing2": "\u7948\u661F\u8FB0\u4E4B\u529B\uFF0C\u4F51\u6211\u8700\u6C49\uFF01",
  "#kuangfeng1": "\u4E07\u4E8B\u4FF1\u5907\uFF0C\u53EA\u6B20\u4E1A\u706B\u3002",
  "#kuangfeng2": "\u98CE~~\u8D77~~",
  "#dawu1": "\u6B64\u8BA1\u53EF\u4FDD\u4F60\u4E00\u65F6\u5E73\u5B89\u3002",
  "#dawu2": "\u6B64\u975E\u4E07\u5168\u4E4B\u7B56\uFF0C\u552F\u60E7\u5929\u96F7\u3002",
  "#shen_zhugeliang:die": "\u4ECA\u5F53\u8FDC\u79BB\uFF0C\u4E34\u8868\u6D95\u96F6\uFF0C\u4E0D\u77E5\u6240\u8A00\u2026\u2026",
  "#shen_lvmeng:die": "\u52AB\u6570\u96BE\u9003\uFF0C\u6211\u4EEC\u522B\u65E0\u9009\u62E9\u2026\u2026",
  "#yeyan1": "\uFF08\u71C3\u70E7\u58F0\uFF09\u8BA9\u8FD9\u718A\u718A\u4E1A\u706B\uFF0C\u711A\u5C3D\u4F60\u7684\u7F6A\u6076\uFF01",
  "#yeyan2": "\uFF08\u71C3\u70E7\u58F0\uFF09\u8046\u542C\u5427\uFF0C\u8FD9\u732E\u7ED9\u4F60\u7684\u9547\u9B42\u66F2\uFF01",
  "#qinyin1": "\uFF08\u6025\u4FC3\u7684\u7434\u58F0\u3001\u71C3\u70E7\u58F0\uFF09",
  "#qinyin2": "\uFF08\u8212\u7F13\u7684\u7434\u58F0\uFF09",
  "#shen_zhouyu:die": "\u901D\u8005\u4E0D\u6B7B\uFF0C\u6D74\u706B\u2026\u2026\u91CD\u751F\u2026\u2026",
  "#renjie21": "\u5FCD\u4E00\u65F6\uFF0C\u98CE\u5E73\u6D6A\u9759\u3002",
  "#renjie22": "\u9000\u4E00\u6B65\uFF0C\u6D77\u9614\u5929\u7A7A\u3002",
  "#sbaiyin1": "\u8001\u9AA5\u4F0F\u67A5\uFF0C\u5FD7\u5728\u5343\u91CC\uFF01",
  "#sbaiyin2": "\u70C8\u58EB\u66AE\u5E74\uFF0C\u58EE\u5FC3\u4E0D\u5DF2\uFF01",
  "#lianpo1": "\u53D7\u547D\u4E8E\u5929\uFF0C\u65E2\u5BFF\u6C38\u660C\uFF01",
  "#lianpo2": "\u4E00\u9F13\u4F5C\u6C14\uFF0C\u7834\u654C\u81F4\u80DC\uFF01",
  "#shen_simayi:die": "\u9F0E\u8DB3\u4E09\u5206\u5DF2\u6210\u68A6\uFF0C\u4E00\u5207\u90FD\u7ED3\u675F\u4E86\u2026\u2026",
  "#guixin1": "\u5C71\u4E0D\u538C\u9AD8\uFF0C\u6D77\u4E0D\u538C\u6DF1\uFF01",
  "#guixin2": "\u5468\u516C\u5410\u54FA\uFF0C\u5929\u4E0B\u5F52\u5FC3\uFF01",
  "#shen_caocao:die": "\u817E\u86C7\u4E58\u96FE\uFF0C\u7EC8\u4E3A\u571F\u7070\u2026\u2026",
  "#baonu1": "\u55EF~~~~~\uFF01",
  "#baonu2": "\u54FC\uFF01",
  "#wumou1": "\u54EA\u4E2A\u8BF4\u6211\u6709\u52C7\u65E0\u8C0B\uFF1F\uFF01",
  "#wumou2": "\u4E0D\u7BA1\u8FD9\u4E9B\u4E86\uFF01",
  "#ol_wuqian1": "\u770B\u6211\u795E\u5A01\uFF0C\u65E0\u575A\u4E0D\u6467\uFF01",
  "#ol_wuqian2": "\u5929\u738B\u8001\u5B50\u4E5F\u4FDD\u4E0D\u4F4F\u4F60\uFF01",
  "#ol_shenfen1": "\u51E1\u4EBA\u4EEC\uFF0C\u98A4\u6296\u5427\uFF01\u8FD9\u662F\u795E\u4E4B\u6012\u706B\uFF01",
  "#ol_shenfen2": "\u8FD9\uFF0C\u624D\u662F\u6D3B\u751F\u751F\u7684\u5730\u72F1\uFF01",
  "#shen_lvbu:die": "\u6211\u5728\u4FEE\u7F57\u70BC\u72F1\uFF0C\u7B49\u7740\u4F60\u4EEC\uFF0C\u5443\u54C8\u54C8\u54C8\u54C8\u54C8~",
  "#nzry_longnu1": "\u9F99\u6012\u964D\u4E34\uFF0C\u5C82\u662F\u5C14\u7B49\u51E1\u4EBA\u53EF\u6297\uFF1F",
  "#nzry_longnu2": "\u9F99\u610F\u6012\u706B\uFF0C\u6C5D\u7686\u4E0D\u80FD\u9003\u8131\u3002",
  "#nzry_jieying1": "\u6843\u56ED\u7ED3\u4E49\uFF0C\u8425\u4E00\u4E16\u4E4B\u4EA4\u3002",
  "#nzry_jieying2": "\u7ED3\u8349\u8854\u73AF\uFF0C\u62A5\u5144\u5F1F\u5927\u6069\u3002",
  "#shen_liubei:die": "\u6843\u56ED\u4F9D\u65E7\uFF0C\u6765\u4E16\u518D\u7ED3\u2026\u2026",
  "#nzry_junlve1": "\u6587\u97EC\u6B66\u7565\u517C\u5907\uFF0C\u65B9\u53EF\u7834\u654C\u5982\u7834\u7AF9\u3002",
  "#nzry_junlve2": "\u519B\u7565\u7EF5\u8179\uFF0C\u5236\u654C\u5343\u91CC\u3002",
  "#nzry_cuike1": "\u6467\u654C\u5FC3\u795E\uFF0C\u514B\u654C\u8BA1\u8C0B\u3002",
  "#nzry_cuike2": "\u514B\u9669\u6467\u96BE\uFF0C\u519B\u7565\u5F53\u5148\u3002",
  "#nzry_dinghuo1": "\u7EFD\u4E1C\u5434\u4E1A\u706B\uFF0C\u70E7\u654C\u519B\u6570\u5343\uFF01",
  "#nzry_dinghuo2": "\u4E1A\u706B\u6620\u4E1C\u6C34\uFF0C\u5434\u5FD7\u7EFD\u654C\u8425\uFF01",
  "#shen_luxun:die": "\u4E1C\u5434\u4E1A\u706B\uFF0C\u7EC8\u7A76\u7184\u706D\u2026\u2026",
  "#drlt_duorui1": "\u593A\u654C\u519B\u9510\u6C14\uFF0C\u6740\u654C\u65B9\u58EB\u6C14\u3002",
  "#drlt_duorui2": "\u5C16\u9510\u4E4B\u52BF\uFF0C\u543E\u4EA6\u53EF\u4E00\u4EBA\u593A\u4E4B\uFF01",
  "#drlt_zhiti1": "\u5A03\u95FB\u540D\u6B62\u557C\uFF0C\u5B59\u635F\u5341\u4E07\u4F11\u3002",
  "#drlt_zhiti2": "\u6C5F\u4E1C\u5C0F\u513F\uFF0C\u5B89\u6562\u557C\u54ED\uFF1F",
  "#shen_zhangliao:die": "\u6211\u4E5F\u6709\u2026\u2026\u88AB\u5B59\u4EF2\u8C0B\u6240\u4F24\u4E4B\u65F6\uFF1F",
  "#drlt_poxi1": "\u591C\u88AD\u654C\u519B\uFF0C\u632B\u5176\u9510\u6C14\u3002",
  "#drlt_poxi2": "\u53D7\u4E3B\u77E5\u9047\uFF0C\u88AD\u654C\u4E0D\u60E7\u3002",
  "#drlt_jieying1": "\u52AB\u8425\u901F\u6218\uFF0C\u63AA\u624B\u4E0D\u53CA\u3002",
  "#drlt_jieying2": "\u88F9\u7532\u8854\u679A\uFF0C\u52AB\u8425\u5982\u5165\u65E0\u4EBA\u4E4B\u5883\u3002",
  "#shen_ganning:die": "\u543E\u4E0D\u80FD\u5949\u4E3B\uFF0C\u8C01\u8F85\u4E3B\u57FA\u4E1A\uFF1F",
  "#boss_zhaoyun:die": "\u8840\u67D3\u9CDE\u7532\uFF0C\u9F99\u5760\u4E5D\u5929\u2026\u2026",
  "#dili_shengzhi1": "\u4F4D\u7EE7\u7236\u5144\uFF0C\u627F\u5F18\u5FB7\u4EE5\u7EE7\u5F80\u3002",
  "#dili_shengzhi2": "\u82F1\u9B42\u72B9\u5728\uFF0C\u5C65\u529F\u4E1A\u800C\u5F00\u6765\u3002",
  "#dili_chigang1": "\u79C9\u627F\u4F26\u5E38\uFF0C\u6276\u6811\u7EB2\u7EAA\u3002",
  "#dili_chigang2": "\u81F3\u5C0A\u4E34\u4F4D\uFF0C\u5219\u671D\u91CE\u81EA\u8083\u3002",
  "#dili_qionglan1": "\u4E8B\u65E0\u5DE8\u7EC6\uFF0C\u54B8\u5373\u95EE\u8BE2\u3002",
  "#dili_qionglan2": "\u7EB5\u89C8\u5168\u5C40\uFF0C\u4EE5\u5C0F\u89C1\u5927\u3002",
  "#dili_quandao1": "\u7EE7\u7B56\u638C\u6743\uFF0C\u7B26\u4EE4\u5434\u4F1A\u3002",
  "#dili_quandao2": "\u4EE5\u6743\u9A6D\u8861\uFF0C\u8C0B\u5B9A\u5929\u4E0B\u3002",
  "#dili_jiaohui1": "\u65E5\u6708\u4EA4\u8F89\uFF0C\u5929\u4E0B\u5927\u767D\u3002",
  "#dili_jiaohui2": "\u96C4\u9E21\u5F15\u9888\uFF0C\u751F\u6C11\u767D\u4E5F\u3002",
  "#dili_yuanlv1": "\u4E34\u6C5F\u800C\u773A\uFF0C\u9759\u89C2\u6C5F\u6C34\u4E1C\u6D41\u3002",
  "#dili_yuanlv2": "\u5C79\u7ACB\u5C71\u5DC5\uFF0C\u7B11\u770B\u5927\u6C5F\u6F6E\u6765\u3002",
  "#jilue_guicai1": "\u8001\u592B\uFF0C\u5373\u662F\u5929\u547D\uFF01",
  "#jilue_fangzhu1": "\u8D66\u4F60\u6B7B\u7F6A\uFF0C\u4F60\u53BB\u5427\uFF01",
  "#jilue_wansha1": "\u5929\u8981\u4EA1\u4F60\uFF0C\u8C01\u4EBA\u80FD\u6551\uFF1F",
  "#jilue_zhiheng1": "\u5929\u4E4B\u9053\uFF0C\u8F6E\u56DE\u4E5F\u3002",
  "#jilue_jizhi1": "\u987A\u5E94\u5929\u610F\uFF0C\u5F97\u9053\u591A\u52A9\u3002",
  "#wushuang_shen_lvbu1": "\u71CE\u539F\u5343\u91CC\uFF0C\u51F6\u540D\u8FDC\u626C\uFF01",
  "#wushuang_shen_lvbu2": "\u94C1\u8E44\u594B\u8FDB\uFF0C\u6240\u5411\u62AB\u9761\uFF01"
};
const characterSort = {
  extra_feng: ["shen_guanyu", "shen_lvmeng"],
  extra_huo: ["shen_zhugeliang", "shen_zhouyu"],
  extra_lin: ["shen_caocao", "shen_lvbu"],
  extra_shan: ["shen_zhaoyun", "shen_simayi"],
  extra_yin: ["shen_liubei", "shen_luxun"],
  extra_lei: ["shen_ganning", "shen_zhangliao"]
};
const characterSortTranslate = {
  extra_feng: "\u795E\u8BDD\u518D\u4E34\xB7\u98CE",
  extra_huo: "\u795E\u8BDD\u518D\u4E34\xB7\u706B",
  extra_lin: "\u795E\u8BDD\u518D\u4E34\xB7\u6797",
  extra_shan: "\u795E\u8BDD\u518D\u4E34\xB7\u5C71",
  extra_yin: "\u795E\u8BDD\u518D\u4E34\xB7\u9634",
  extra_lei: "\u795E\u8BDD\u518D\u4E34\xB7\u96F7",
  extra_key: "\u8BBA\u5916",
  extra_offlineDecade: "\u795E\xB7\u6B66\xB7\u7EBF\u4E0B"
};
game.import("character", function() {
  return {
    name: "extra",
    connect: true,
    connectBanned: ["shen_diaochan"],
    character: { ...characters },
    characterSort: {
      extra: characterSort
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
