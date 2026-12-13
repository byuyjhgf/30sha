var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var _zhanfa2;
import "../../noname.js";
import { get } from "../get/index.js";
import { game } from "../game/index.js";
import { _status } from "../status/index.js";
import { lib } from "./index.js";
const _zhanfa = {
  /*zf_: {
  		rarity: "",
  		translate: "",
  		info: "",
  		card: {
  			ai: { basic: { value: } }
  		},
  		skill: {
  
  		}
  	},*/
  //两个乐诸葛亮专属战法
  //东风
  zf_dongfeng: {
    rarity: "common",
    translate: "\u4E1C\u98CE",
    info: "\u5F53\u4F60\u9020\u6210\u5C5E\u6027\u4F24\u5BB3\u540E\uFF0C\u672C\u8F6E\u4F60\u9020\u6210\u7684\u5C5E\u6027\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 7.2 } }
    },
    skill: {
      trigger: {
        source: "damageSource"
      },
      filter(event, player) {
        return event.hasNature();
      },
      async content(event, trigger, player) {
        player.addTempSkill(`${event.name}_damage`, "roundStart");
        player.addMark(`${event.name}_damage`, 1, false);
      },
      subSkill: {
        damage: {
          inherit: "zf_anyDamage",
          filter(event, player) {
            return event.hasNature();
          },
          num(event, trigger, player) {
            return player.countMark(event.name);
          },
          onremove: true,
          markimage: "image/zhanfa/zf_dongfeng.png",
          intro: {
            content: "\u9020\u6210\u7684\u5C5E\u6027\u4F24\u5BB3+#"
          }
        }
      }
    },
    filterBan: () => true
  },
  //巧器
  zf_qiaoqi: {
    rarity: "common",
    translate: "\u5DE7\u5668",
    info: "\u4F60\u6BCF\u56DE\u5408\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u666E\u901A\u9526\u56CA\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21",
    card: {
      ai: { basic: { value: 7.5 } }
    },
    skill: {
      inherit: "zf_extraEff",
      filter(event, player) {
        return get.type(event.card) == "trick" && player.getHistory("useCard", (evt) => get.type(evt.card) == "trick").indexOf(event) == 0;
      }
    },
    filterBan: () => true
  },
  //勤勉
  zf_qinmian: {
    rarity: "rare",
    translate: "\u52E4\u52C9",
    info: "\u8DF3\u8FC7\u4F60\u7684\u5224\u5B9A\u9636\u6BB5",
    card: {
      ai: { basic: { value: 6.1 } }
    },
    skill: {
      trigger: { player: "phaseJudgeBefore" },
      async content(event, trigger, player) {
        game.log(player, "\u8DF3\u8FC7\u4E86\u5224\u5B9A\u9636\u6BB5");
        trigger.cancel();
      }
    }
  },
  //天人合一
  zf_tianrenheyi: {
    rarity: "epic",
    translate: "\u5929\u4EBA\u5408\u4E00",
    info: "\u82E5\u4F60\u4F7F\u7528\u7684\u724C\u4E0E\u4F60\u5224\u5B9A\u533A\u7684\u67D0\u5F20\u724C\u82B1\u8272\u76F8\u540C\uFF0C\u6B64\u724C\u9020\u6210\u7684\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 5.7 } }
    },
    skill: {
      inherit: "zf_cardDamage",
      filter(event, player) {
        return player.hasCard((card) => get.suit(card) == get.suit(event.card), "j") && get.is.damageCard(event.card);
      }
    }
  },
  //全力
  zf_quanli: {
    rarity: "rare",
    translate: "\u5168\u529B",
    info: "\u4F60\u6BCF\u56DE\u5408\u4F7F\u7528\u7684\u524DX\u5F20\u666E\u901A\u9526\u56CA\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\uFF08X\u4E3A\u4F60\u6709\u724C\u7684\u533A\u57DF\u6570\uFF09",
    card: {
      ai: { basic: { value: 6.6 } }
    },
    skill: {
      inherit: "zf_extraEff",
      filter(event, player) {
        if (get.type(event.card) != "trick") {
          return false;
        }
        const index = player.getHistory("useCard", (evt) => get.type(evt.card) == "trick").indexOf(event);
        const num = ["h", "e", "j"].filter((pos) => player.countCards(pos) > 0).length;
        return index < num;
      }
    }
  },
  //喜从天降
  zf_xicongtianjiang: {
    rarity: "common",
    translate: "\u559C\u4ECE\u5929\u964D",
    info: "\u7ACB\u5373\u83B7\u5F971\u4E2A\u864E\u7B26",
    card: {
      ai: { basic: { value: 5 } }
    },
    skill: {
      init(player, skill) {
        player.addMark("danqi_hufu");
      }
    }
  },
  //喜从天降Ⅱ
  zf_xicongtianjiang2: {
    rarity: "common",
    translate: "\u559C\u4ECE\u5929\u964D\u2161",
    info: "\u7ACB\u5373\u83B7\u5F972\u4E2A\u864E\u7B26",
    card: {
      ai: { basic: { value: 6 } }
    },
    skill: {
      init(player, skill) {
        player.addMark("danqi_hufu", 2);
      }
    }
  },
  //拔刀术
  zf_badaoshu: {
    rarity: "epic",
    translate: "\u62D4\u5200\u672F",
    info: "\u82E5\u4E0A\u4E00\u8F6E\u4F60\u672A\u9020\u6210\u4EFB\u4F55\u4F24\u5BB3\uFF0C\u5219\u4F60\u672C\u8F6E\u9020\u6210\u7684\u6240\u6709\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 5.8 } }
    },
    skill: {
      inherit: "zf_anyDamage",
      filter(event, player) {
        if (game.roundNumber < 2) {
          return false;
        }
        return !player.getRoundHistory("sourceDamage", (evt) => evt.num > 0, 1).length;
      }
    }
  },
  //拔刀术Ⅱ
  zf_badaoshu2: {
    rarity: "legend",
    translate: "\u62D4\u5200\u672F\u2161",
    info: "\u82E5\u4E0A\u4E00\u8F6E\u9020\u6210\u7684\u4F24\u5BB3\u5C0F\u4E8E3\uFF0C\u5219\u4F60\u672C\u8F6E\u9020\u6210\u7684\u6240\u6709\u4F24\u5BB3+1",
    card: {
      cardimage: "zf_badaoshu",
      ai: { basic: { value: 8.2 } }
    },
    skill: {
      inherit: "zf_anyDamage",
      filter(event, player) {
        if (game.roundNumber < 2) {
          return false;
        }
        return player.getRoundHistory("sourceDamage", (evt) => evt.num > 0, 1).reduce((sum, evt) => sum + evt.num, 0) < 3;
      }
    }
  },
  //搬运
  zf_banyun: {
    rarity: "rare",
    translate: "\u642C\u8FD0",
    info: "\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4ECE\u968F\u673A\u654C\u65B9\u624B\u724C\u533A\u83B7\u5F971\u5F20\u724C",
    card: {
      ai: { basic: { value: 6 } }
    },
    skill: {
      trigger: { player: "phaseBegin" },
      filter(event, player) {
        return player.getEnemies((target) => target.countGainableCards(player, "h"), false).length;
      },
      async content(event, trigger, player) {
        const target = player.getEnemies((target2) => target2.countGainableCards(player, "h"), false).randomGet();
        const card = target.getGainableCards(player, "h").randomGet();
        await player.gain(card, target, "giveAuto", "bySelf");
      }
    }
  },
  //博闻Ⅰ
  zf_bowen: {
    rarity: "epic",
    translate: "\u535A\u95FB\u2160",
    info: "\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E00\u5F20\u968F\u673A\u9526\u56CA\u724C",
    card: {
      ai: { basic: { value: 7 } }
    },
    skill: {
      inherit: "zf_anyGain",
      cardFilter: { type2: "trick" },
      num: 1
    }
  },
  //博闻Ⅱ
  zf_bowen2: {
    rarity: "legend",
    translate: "\u535A\u95FB\u2161",
    info: "\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E24\u5F20\u968F\u673A\u9526\u56CA\u724C",
    card: {
      cardimage: "zf_bowen",
      ai: { basic: { value: 8 } }
    },
    skill: {
      inherit: "zf_bowen",
      num: 2
    }
  },
  //博闻Ⅲ
  zf_bowen3: {
    rarity: "legend",
    translate: "\u535A\u95FB\u2162",
    info: "\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4ECE\u724C\u5806\u4E2D\u83B7\u5F97\u4E09\u5F20\u968F\u673A\u9526\u56CA\u724C",
    card: {
      cardimage: "zf_bowen",
      ai: { basic: { value: 10 } }
    },
    skill: {
      inherit: "zf_bowen",
      num: 3
    }
  },
  //搏命
  zf_boming: {
    rarity: "common",
    translate: "\u640F\u547D",
    info: "\u624B\u724C\u4E0A\u9650-2\uFF0C\u51FA\u6740\u6B21\u6570+1",
    card: {
      ai: { basic: { value: 4 } }
    },
    skill: {
      mod: {
        cardUsable(card, player, num) {
          if (card.name == "sha") {
            return num + 1;
          }
        },
        maxHandcard(player, num) {
          return num - 2;
        }
      }
    }
  },
  //布阵Ⅱ
  zf_buzhen2: {
    rarity: "common",
    translate: "\u5E03\u9635\u2161",
    info: "\u4ECE\u7B2C5\u8F6E\u5F00\u59CB\uFF0C\u4F60\u7684\u6478\u724C\u6570+1",
    card: {
      cardimage: "zf_buzhen",
      ai: { basic: { value: 4.8 } }
    },
    skill: {
      inherit: "zf_phaseDraw",
      filter(event, player) {
        return !event.numFixed && game.roundNumber >= 5;
      }
    }
  },
  //布阵Ⅲ
  zf_buzhen3: {
    rarity: "common",
    translate: "\u5E03\u9635\u2162",
    info: "\u4ECE\u7B2C7\u8F6E\u5F00\u59CB\uFF0C\u4F60\u7684\u6478\u724C\u6570+1",
    card: {
      cardimage: "zf_buzhen",
      ai: { basic: { value: 4 } }
    },
    skill: {
      inherit: "zf_phaseDraw",
      filter(event, player) {
        return !event.numFixed && game.roundNumber >= 7;
      }
    }
  },
  //布阵
  zf_buzhen: {
    rarity: "rare",
    translate: "\u5E03\u9635",
    info: "\u4ECE\u7B2C3\u8F6E\u5F00\u59CB\uFF0C\u4F60\u7684\u6478\u724C\u6570+1",
    card: {
      ai: { basic: { value: 5.4 } }
    },
    skill: {
      inherit: "zf_phaseDraw",
      filter(event, player) {
        return !event.numFixed && game.roundNumber >= 3;
      }
    }
  },
  //藏桃户
  zf_cangtaohu: {
    rarity: "common",
    translate: "\u85CF\u6843\u6237",
    info: "\u3010\u6843\u3011\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650",
    card: {
      ai: { basic: { value: 5.3 } }
    },
    skill: {
      mod: {
        ignoredHandcard(card, player) {
          if (get.name(card) == "tao") {
            return true;
          }
        },
        cardDiscardable(card, player, name) {
          if (name === "phaseDiscard" && get.name(card) == "tao") {
            return false;
          }
        }
      }
    }
  },
  //草船借箭
  zf_caochuanjiejian: {
    rarity: "common",
    translate: "\u8349\u8239\u501F\u7BAD",
    info: "\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u83B7\u5F97\u62B5\u6D88\u7684\u9526\u56CA\u724C",
    card: {
      ai: { basic: { value: 4.9 } }
    },
    skill: {
      trigger: {
        global: ["eventNeutralized"],
        player: ["wuxieAfter"]
      },
      filter(event, player) {
        var _a;
        if (event.name == "wuxie") {
          const trigger = event.getParent(2)._trigger;
          return trigger.name == "phaseJudge" && trigger.cancelled && trigger.card[trigger.card.cardSymbol].cards.someInD();
        }
        const evt = event._neutralize_event;
        if (evt.name != "wuxie" || evt.player != player) {
          return false;
        }
        return (_a = event.cards) == null ? void 0 : _a.someInD();
      },
      async content(event, trigger, player) {
        if (trigger.name == "wuxie") {
          const evt = trigger.getParent(2)._trigger;
          await player.gain(evt.card[evt.card.cardSymbol].cards.filterInD(), "gain2");
          return;
        }
        await player.gain(trigger.cards.filterInD(), "gain2");
      }
    }
  },
  //策定天下
  zf_cedingtianxia: {
    rarity: "common",
    translate: "\u7B56\u5B9A\u5929\u4E0B",
    info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u6478\u4E00\u5F20\u724C",
    card: {
      ai: { basic: { value: 5.6 } }
    },
    skill: {
      inherit: "zf_anyDraw",
      filter(event, player) {
        return event.card && get.type2(event.card) == "trick" && player.isPhaseUsing();
      },
      usable: 1
    }
  },
  //策定天下Ⅱ
  zf_cedingtianxia2: {
    rarity: "rare",
    translate: "\u7B56\u5B9A\u5929\u4E0B\u2161",
    info: "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u4F7F\u7528\u9526\u56CA\u724C\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u6478\u4E24\u5F20\u724C",
    card: {
      cardimage: "zf_cedingtianxia",
      ai: { basic: { value: 7.2 } }
    },
    skill: {
      inherit: "zf_cedingtianxia",
      num: 2
    }
  },
  //趁其不备
  zf_chenqibubei: {
    rarity: "epic",
    translate: "\u8D81\u5176\u4E0D\u5907",
    info: "\u4F60\u4F7F\u7528\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u65F6\uFF0C\u81F3\u591A\u5F03\u7F6E\u76EE\u6807\u4E24\u5F20\u724C",
    card: {
      ai: { basic: { value: 5.5 } }
    },
    skill: {
      trigger: { player: "discardPlayerCardBegin" },
      filter(event, player) {
        var _a;
        return ((_a = event.getParent()) == null ? void 0 : _a.name) == "guohe";
      },
      num: 2,
      async content(event, trigger, player) {
        const num = get.info(event.name).num;
        const range = get.select(trigger.selectButton);
        if (range[1] < num && range[1] > 0) {
          range[1] = num;
          trigger.selectButton = range;
        }
      }
    }
  },
  //趁其不备Ⅱ
  zf_chenqibubei2: {
    rarity: "legend",
    translate: "\u8D81\u5176\u4E0D\u5907\u2161",
    info: "\u4F60\u4F7F\u7528\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u65F6\uFF0C\u81F3\u591A\u5F03\u7F6E\u76EE\u6807\u4E09\u5F20\u724C",
    card: {
      cardimage: "zf_chenqibubei",
      ai: { basic: { value: 7.5 } }
    },
    skill: {
      inherit: "zf_chenqibubei",
      num: 3
    }
  },
  //持久战Ⅰ
  zf_chijiuzhan: {
    rarity: "common",
    translate: "\u6301\u4E45\u6218\u2160",
    info: "\u864E\u7B26\u6570\u91CF\u8FBE\u52303\u540E\uFF0C\u624B\u724C\u4E0A\u9650+1",
    card: {
      ai: { basic: { value: 5.7 } }
    },
    skill: {
      inherit: "zf_maxHandcard",
      modNum: (player, num) => {
        if (player.countMark("danqi_hufu") >= 3) {
          return num + 1;
        }
      }
    }
  },
  //持久战Ⅳ
  zf_chijiuzhan4: {
    rarity: "rare",
    translate: "\u6301\u4E45\u6218\u2163",
    info: "\u864E\u7B26\u6570\u91CF\u8FBE\u52303\u540E\uFF0C\u51FA\u6740\u6B21\u6570+1",
    card: {
      ai: { basic: { value: 6.3 } }
    },
    skill: {
      inherit: "zf_cardUsable",
      modNum(card, player, num) {
        if (card.name == "sha" && player.countMark("danqi_hufu") >= 3) {
          return num + 1;
        }
      }
    }
  },
  //持久战Ⅲ
  zf_chijiuzhan3: {
    rarity: "rare",
    translate: "\u6301\u4E45\u6218\u2162",
    info: "\u864E\u7B26\u6570\u91CF\u8FBE\u52307\u540E\uFF0C\u6478\u724C\u6570+1",
    card: {
      ai: { basic: { value: 5.3 } }
    },
    skill: {
      inherit: "zf_phaseDraw",
      filter(event, player) {
        return player.countMark("danqi_hufu") >= 7;
      }
    }
  },
  //淬血
  zf_cuixue: {
    rarity: "rare",
    translate: "\u6DEC\u8840",
    info: "\u4F60\u6BCF\u8F6E\u3010\u6740\u3011\u9996\u6B21\u9020\u6210\u4F24\u5BB3\u540E\u6478\u4E00\u5F20\u724C",
    card: {
      ai: { basic: { value: 6.1 } }
    },
    skill: {
      inherit: "zf_anyDraw",
      filter(event, player) {
        return player.getRoundHistory("sourceDamage", (evt) => {
          var _a;
          return ((_a = evt.card) == null ? void 0 : _a.name) == "sha";
        }).indexOf(event) == 0;
      }
    }
  },
  //淬血Ⅱ
  zf_cuixue2: {
    rarity: "epic",
    translate: "\u6DEC\u8840\u2161",
    info: "\u4F60\u6BCF\u8F6E\u3010\u6740\u3011\u9996\u6B21\u9020\u6210\u4F24\u5BB3\u540E\u6478\u4E24\u5F20\u724C",
    card: {
      cardimage: "zf_cuixue",
      ai: { basic: { value: 7.6 } }
    },
    skill: {
      inherit: "zf_cuixue",
      num: 2
    }
  },
  //胆量剥夺
  zf_danliangboduo: {
    rarity: "epic",
    translate: "\u80C6\u91CF\u5265\u593A",
    info: "\u654C\u65B9\u7684\u51FA\u6740\u6B21\u6570-1\uFF0C\u6700\u4F4E\u4E3A1",
    card: {
      ai: { basic: { value: 6.7 } }
    },
    skill: {
      global: "zf_danliangboduo_global",
      subSkill: {
        global: {
          charlotte: true,
          mod: {
            cardUsable(card, player, num) {
              if (card.name == "sha") {
                const count = player.getEnemies((target) => target.hasSkill("zf_danliangboduo", null, null, false), false).length;
                if (count) {
                  return Math.max(1, num - count);
                }
              }
            }
          }
        }
      }
    }
  },
  //当头一棒
  zf_dangtouyibang: {
    rarity: "epic",
    translate: "\u5F53\u5934\u4E00\u68D2",
    info: "\u6BCF\u8F6E\uFF0C\u4F60\u7684\u9996\u5F20\u3010\u6740\u3011\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 7.5 } }
    },
    skill: {
      inherit: "zf_cardDamage",
      filter(event, player) {
        return player.getRoundHistory("useCard", (evt) => evt.card.name == "sha").indexOf(event) == 0;
      }
    }
  },
  //当头一棒Ⅱ
  zf_dangtouyibang2: {
    rarity: "legend",
    translate: "\u5F53\u5934\u4E00\u68D2\u2161",
    info: "\u6BCF\u8F6E\uFF0C\u4F60\u7684\u9996\u5F20\u3010\u6740\u3011\u4F24\u5BB3+2",
    card: {
      cardimage: "zf_dangtouyibang",
      ai: { basic: { value: 8.5 } }
    },
    skill: {
      inherit: "zf_dangtouyibang",
      num: 2
    }
  },
  //赌术
  zf_dushu: {
    rarity: "common",
    translate: "\u8D4C\u672F",
    info: "	\u4F60\u7684\u62FC\u70B9\u724C\u70B9\u6570+3\uFF08\u6700\u5927\u4E3AK\uFF09",
    card: {
      ai: { basic: { value: 4.5 } }
    },
    skill: {
      trigger: {
        player: "compare",
        target: "compare"
      },
      filter(event, player) {
        if (event.player == player) {
          return !event.iwhile;
        }
        return true;
      },
      num: 3,
      async content(event, trigger, player) {
        const { num } = get.info(event.name);
        if (player == trigger.player) {
          trigger.num1 += num;
          if (trigger.num1 > 13) {
            trigger.num1 = 13;
          }
        } else {
          trigger.num2 += num;
          if (trigger.num2 > 13) {
            trigger.num2 = 13;
          }
        }
        game.log(player, `\u7684\u62FC\u70B9\u724C\u70B9\u6570+${num}`);
      }
    }
  },
  //赌术Ⅱ
  zf_dushu2: {
    rarity: "rare",
    translate: "\u8D4C\u672F\u2161",
    info: "	\u4F60\u7684\u62FC\u70B9\u724C\u70B9\u6570+6\uFF08\u6700\u5927\u4E3AK\uFF09",
    card: {
      ai: { basic: { value: 4.8 } }
    },
    skill: {
      inherit: "zf_dushu",
      num: 6
    }
  },
  //断粮草Ⅱ
  zf_duanliangcao2: {
    rarity: "epic",
    translate: "\u65AD\u7CAE\u8349\u2161",
    info: "\u654C\u65B9\u6478\u724C\u6570-1\uFF0C\u6700\u4F4E\u4E3A2",
    card: {
      ai: { basic: { value: 6.2 } }
    },
    skill: {
      global: "zf_duanliangcao2_global",
      subSkill: {
        global: {
          silent: true,
          trigger: { player: "phaseDrawBegin2" },
          filter(event, player) {
            return !event.numFixed;
          },
          async content(event, trigger, player) {
            const num = player.getEnemies((target) => target.hasSkill("zf_duanliangcao2", null, null, false), false).length;
            trigger.num = Math.max(2, trigger.num - num);
          }
        }
      }
    }
  },
  //多多益善
  zf_duoduoyishan: {
    rarity: "common",
    translate: "\u591A\u591A\u76CA\u5584",
    info: "\u6BCF\u56DE\u5408\u4F60\u7B2C5\u6B21\u6478\u724C\u540E,\u4F60\u6478\u4E00\u5F20\u724C",
    card: {
      ai: { basic: { value: 5.8 } }
    },
    skill: {
      inherit: "zf_anyDraw",
      trigger: { player: "drawEnd" },
      filter(event, player) {
        return player.getHistory("gain", (evt) => {
          var _a;
          return ((_a = evt.getParent()) == null ? void 0 : _a.name) == "draw";
        }).map((evt) => evt.getParent()).indexOf(event) == 4;
      }
    }
  },
  //多多益善Ⅱ
  zf_duoduoyishan2: {
    rarity: "rare",
    translate: "\u591A\u591A\u76CA\u5584\u2161",
    info: "\u6BCF\u56DE\u5408\u4F60\u7B2C3\u6B21\u6478\u724C\u540E,\u4F60\u6478\u4E00\u5F20\u724C",
    card: {
      cardimage: "zf_duoduoyishan",
      ai: { basic: { value: 6.7 } }
    },
    skill: {
      inherit: "zf_duoduoyishan",
      filter(event, player) {
        return player.getHistory("gain", (evt) => {
          var _a;
          return ((_a = evt.getParent()) == null ? void 0 : _a.name) == "draw";
        }).map((evt) => evt.getParent()).indexOf(event) == 2;
      }
    }
  },
  //多多益善Ⅲ
  zf_duoduoyishan3: {
    rarity: "legend",
    translate: "\u591A\u591A\u76CA\u5584\u2162",
    info: "\u6BCF\u56DE\u5408\u4F60\u7B2C3\u6B21\u6478\u724C\u540E,\u4F60\u6478\u4E24\u5F20\u724C",
    card: {
      cardimage: "zf_duoduoyishan",
      ai: { basic: { value: 7.4 } }
    },
    skill: {
      inherit: "zf_duoduoyishan2",
      num: 2
    }
  },
  //二连击
  zf_erlianji: {
    rarity: "rare",
    translate: "\u4E8C\u8FDE\u51FB",
    info: "\u4F60\u7684\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u7684\u51FA\u6740\u6B21\u6570+1",
    card: {
      ai: { basic: { value: 7 } }
    },
    skill: {
      inherit: "zf_cardUsable",
      cardFilter: "sha"
    }
  },
  //三连击
  zf_sanlianji: {
    rarity: "legend",
    translate: "\u4E09\u8FDE\u51FB",
    info: "\u4F60\u7684\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u7684\u51FA\u6740\u6B21\u6570+2",
    card: {
      cardimage: "zf_erlianji",
      ai: { basic: { value: 8.6 } }
    },
    skill: {
      inherit: "zf_erlianji",
      modNum: 2
    }
  },
  //二生三
  zf_ershengsan: {
    rarity: "common",
    translate: "\u4E8C\u751F\u4E09",
    info: "\u3010\u65E0\u4E2D\u751F\u6709\u3011\u989D\u5916\u64781\u5F20\u724C",
    card: {
      ai: { basic: { value: 5.2 } }
    },
    skill: {
      trigger: { player: "drawBegin" },
      filter(event, player) {
        var _a;
        return ((_a = event.getParent()) == null ? void 0 : _a.name) == "wuzhong";
      },
      async content(event, trigger, player) {
        trigger.num++;
      }
    }
  },
  //反刺
  zf_fanci: {
    rarity: "legend",
    translate: "\u53CD\u523A",
    info: "\u6BCF\u56DE\u5408\u9996\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\u5BF9\u6240\u6709\u654C\u65B9\u9020\u62101\u70B9\u4F24\u5BB3",
    card: {
      ai: { basic: { value: 8.7 } }
    },
    skill: {
      inherit: "zf_directDamage",
      filter(event, player) {
        return player.getHistory("damage", (evt) => evt.num > 0).indexOf(event) == 0 && player.getEnemies(() => true, false).length;
      },
      select: "all"
    }
  },
  //奋进
  zf_fenjin: {
    rarity: "common",
    translate: "\u594B\u8FDB",
    info: "\u5F53\u4F53\u529B\u5927\u4E8E2\u70B9\uFF0C\u56DE\u5408\u5F00\u59CB\u65F6\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u6478\u4E24\u5F20\u724C",
    card: {
      ai: { basic: { value: 4.2 } }
    },
    skill: {
      trigger: { player: "phaseBegin" },
      filter(event, player) {
        return player.getHp() > 2;
      },
      async content(event, trigger, player) {
        await player.loseHp();
        await player.draw({ num: 2 });
      }
    }
  },
  //丰收年
  zf_fengshounian: {
    rarity: "rare",
    translate: "\u4E30\u6536\u5E74",
    info: "\u4F60\u4F7F\u7528\u7684\u3010\u4E94\u8C37\u4E30\u767B\u3011\u4EC5\u53CB\u65B9\u89D2\u8272\u53EF\u4EE5\u83B7\u5F97\u724C",
    card: {
      ai: { basic: { value: 5.1 } }
    },
    skill: {
      trigger: { player: "useCard" },
      filter(event, player) {
        return event.card.name == "wugu";
      },
      async content(event, trigger, player) {
        const targets = player.getEnemies((target) => trigger.targets.includes(target), false);
        trigger.excluded.addArray(targets);
      }
    }
  },
  //拂衣去杀
  zf_fuyiqusha: {
    rarity: "rare",
    translate: "\u62C2\u8863\u53BB\xB7\u6740",
    info: "\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E00\u5F20\u3010\u6740\u3011",
    card: {
      ai: { basic: { value: 5.9 } }
    },
    skill: {
      inherit: "zf_anyGain",
      cardFilter: "sha"
    }
  },
  //拂衣去火
  zf_fuyiquhuo: {
    rarity: "rare",
    translate: "\u62C2\u8863\u53BB\xB7\u706B",
    info: "\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E00\u5F20\u3010\u706B\u653B\u3011",
    card: {
      cardimage: "zf_fuyiqusha",
      ai: { basic: { value: 5 } }
    },
    skill: {
      inherit: "zf_anyGain",
      cardFilter: "huogong"
    }
  },
  //拂衣去闪
  zf_fuyiqushan: {
    rarity: "rare",
    translate: "\u62C2\u8863\u53BB\xB7\u95EA",
    info: "\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E00\u5F20\u3010\u95EA\u3011",
    card: {
      cardimage: "zf_fuyiqusha",
      ai: { basic: { value: 6.2 } }
    },
    skill: {
      inherit: "zf_anyGain",
      cardFilter: "shan"
    }
  },
  //拂衣去桃
  zf_fuyiqutao: {
    rarity: "epic",
    translate: "\u62C2\u8863\u53BB\xB7\u6843",
    info: "\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E00\u5F20\u3010\u6843\u3011",
    card: {
      cardimage: "zf_fuyiqusha",
      ai: { basic: { value: 9 } }
    },
    skill: {
      inherit: "zf_anyGain",
      cardFilter: "tao"
    }
  },
  //拂衣去拆
  zf_fuyiquchai: {
    rarity: "epic",
    translate: "\u62C2\u8863\u53BB\xB7\u62C6",
    info: "\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E00\u5F20\u3010\u8FC7\u6CB3\u62C6\u6865\u3011",
    card: {
      cardimage: "zf_fuyiqusha",
      ai: { basic: { value: 8.1 } }
    },
    skill: {
      inherit: "zf_anyGain",
      cardFilter: "guohe"
    }
  },
  //拂衣去决
  zf_fuyiqujue: {
    rarity: "epic",
    translate: "\u62C2\u8863\u53BB\xB7\u51B3",
    info: "\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E00\u5F20\u3010\u51B3\u6597\u3011",
    card: {
      cardimage: "zf_fuyiqusha",
      ai: { basic: { value: 8 } }
    },
    skill: {
      inherit: "zf_anyGain",
      cardFilter: "juedou"
    }
  },
  //拂衣去锁
  zf_fuyiqusuo: {
    rarity: "epic",
    translate: "\u62C2\u8863\u53BB\xB7\u9501",
    info: "\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E00\u5F20\u3010\u94C1\u7D22\u8FDE\u73AF\u3011",
    card: {
      cardimage: "zf_fuyiqusha",
      ai: { basic: { value: 7.8 } }
    },
    skill: {
      inherit: "zf_anyGain",
      cardFilter: "tiesuo"
    }
  },
  //拂衣去顺
  zf_fuyiqushun: {
    rarity: "legend",
    translate: "\u62C2\u8863\u53BB\xB7\u987A",
    info: "\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F97\u4E00\u5F20\u3010\u987A\u624B\u7275\u7F8A\u3011",
    card: {
      cardimage: "zf_fuyiqusha",
      ai: { basic: { value: 9.2 } }
    },
    skill: {
      inherit: "zf_anyGain",
      cardFilter: "shunshou"
    }
  },
  //隔山打牛
  zf_geshandaniu: {
    rarity: "common",
    translate: "\u9694\u5C71\u6253\u725B",
    info: "\u4F60\u5BF9\u5176\u4ED6\u4EBA\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u65E0\u89C6\u5176\u62A4\u7532",
    card: {
      ai: { basic: { value: 6.3 } }
    },
    skill: {
      trigger: { source: "damageBegin" },
      filter(event, player) {
        return event.player != player;
      },
      async content(event, trigger, player) {
        trigger.set("nohujia", true);
      }
    }
  },
  //关刀之脊
  zf_guandaozhiji: {
    rarity: "common",
    translate: "\u5173\u5200\u4E4B\u810A",
    info: "\u65B9\u7247\u3010\u6740\u3011\u65E0\u8DDD\u79BB\u9650\u5236",
    card: {
      ai: { basic: { value: 4.5 } }
    },
    skill: {
      mod: {
        targetInRange(card) {
          if (get.suit(card) == "diamond" && get.name(card) == "sha") {
            return true;
          }
        }
      }
    }
  },
  //关公刃
  zf_guangongren: {
    rarity: "rare",
    translate: "\u5173\u516C\u5203",
    info: "	\u7EA2\u6843\u3010\u6740\u3011\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 7.5 } }
    },
    skill: {
      inherit: "zf_cardDamage",
      filter(event, player) {
        return event.card.name == "sha" && get.suit(event.card) == "heart";
      }
    }
  },
  //酣战
  zf_hanzhan: {
    rarity: "common",
    translate: "\u9163\u6218",
    info: "\u4F60\u4F7F\u7528/\u53D7\u5230\u7684\u3010\u51B3\u6597\u3011\u5BF9\u65B9\u9700\u8981\u4E24\u5F20\u6740",
    card: {
      ai: { basic: { value: 5.7 } }
    },
    skill: {
      trigger: {
        player: "useCardToPlayered",
        target: "useCardToTargeted"
      },
      filter(event, player) {
        return event.card.name == "juedou";
      },
      async content(event, trigger, player) {
        var _a;
        const id = (player == trigger.player ? trigger.target : trigger.player)["playerid"];
        const idt = trigger.target.playerid;
        const map = (_a = trigger.getParent()) == null ? void 0 : _a.customArgs;
        if (!map[idt]) {
          map[idt] = {};
        }
        if (!map[idt].shaReq) {
          map[idt].shaReq = {};
        }
        if (!map[idt].shaReq[id]) {
          map[idt].shaReq[id] = 1;
        }
        map[idt].shaReq[id]++;
      },
      ai: {
        directHit_ai: true,
        skillTagFilter(player, tag, arg) {
          if (arg.card.name != "juedou" || Math.floor(arg.target.countCards("h", "sha") / 2) > player.countCards("h", "sha")) {
            return false;
          }
        }
      }
    }
  },
  //好身法
  zf_haoshenfa: {
    rarity: "epic",
    translate: "\u597D\u8EAB\u6CD5",
    info: "\u3010\u95EA\u3011\u4E0D\u8BA1\u5165\u624B\u724C\u4E0A\u9650",
    card: {
      ai: { basic: { value: 6.8 } }
    },
    skill: {
      mod: {
        ignoredHandcard(card, player) {
          if (get.name(card) == "shan") {
            return true;
          }
        },
        cardDiscardable(card, player, name) {
          if (name === "phaseDiscard" && get.name(card) == "shan") {
            return false;
          }
        }
      }
    }
  },
  //横江锁
  zf_hengjiangsuo: {
    rarity: "epic",
    translate: "\u6A2A\u6C5F\u9501",
    info: "\u3010\u94C1\u7D22\u8FDE\u73AF\u3011\u80FD\u6307\u5B9A\u4EFB\u610F\u4E2A\u76EE\u6807",
    card: {
      ai: { basic: { value: 6.1 } }
    },
    skill: {
      mod: {
        selectTarget(card, player, range) {
          if (get.name(card) == "tiesuo" && range[1] > 0) {
            range[1] = Infinity;
          }
        }
      }
    }
  },
  //衡锋Ⅰ
  zf_hengfeng: {
    rarity: "rare",
    translate: "\u8861\u950B\u2160",
    info: "\u56DE\u5408\u5185\u9996\u6B21\u9020\u6210\u7684\u4F24\u5BB3+1\uFF0C\u56DE\u5408\u5916\u9996\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 7.2 } }
    },
    skill: {
      num: 1,
      trigger: {
        player: "damageBegin3",
        source: "damageBegin1"
      },
      filter(event, player, name) {
        if (name == "damageBegin1") {
          return _status.currentPhase == player && game.getGlobalHistory("everything", (evt) => evt.name == "damage" && evt.source == player).indexOf(event) == 0;
        } else {
          return _status.currentPhase != player && !player.hasSkill("zf_hengfeng_triggered");
        }
      },
      async content(event, trigger, player) {
        if (event.triggername == "damageBegin3") {
          player.addTempSkill(`${event.name}_triggered`, { player: "phaseBeginStart" });
        }
        trigger.num += get.info(event.name).num;
      },
      init(player, skill) {
        const histories = player.actionHistory.slice();
        for (const history of histories.reverse()) {
          if (history.isMe) {
            break;
          }
          if (history["damage"].length) {
            player.addTempSkill(`${skill}_triggered`, { player: "phaseBeginStart" });
            break;
          }
        }
      },
      subSkill: {
        triggered: {
          charlotte: true
        }
      }
    }
  },
  //衡锋Ⅱ
  zf_hengfeng2: {
    rarity: "epic",
    translate: "\u8861\u950B\u2161",
    info: "\u56DE\u5408\u5185\u9996\u6B21\u9020\u6210\u7684\u4F24\u5BB3+2\uFF0C\u56DE\u5408\u5916\u9996\u6B21\u53D7\u5230\u7684\u4F24\u5BB3+2",
    card: {
      cardimage: "zf_hengfeng",
      ai: { basic: { value: 8.3 } }
    },
    skill: {
      inherit: "zf_hengfeng",
      num: 2,
      filter(event, player, name) {
        if (name == "damageBegin1") {
          return _status.currentPhase == player && game.getGlobalHistory("everything", (evt) => evt.name == "damage" && evt.source == player).indexOf(event) == 0;
        } else {
          return _status.currentPhase != player && !player.hasSkill("zf_hengfeng2_triggered");
        }
      }
    }
  },
  //后发先至
  zf_houfaxianzhi: {
    rarity: "rare",
    translate: "\u540E\u53D1\u5148\u81F3",
    info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u7684\u6478\u724C\u6570-1\uFF1B\u4F60\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u64783\u5F20\u724C",
    card: {
      ai: { basic: { value: 7.35 } }
    },
    skill: {
      trigger: {
        player: ["phaseDrawBegin2", "phaseEnd"]
      },
      filter(event, player) {
        if (event.name == "phase") {
          return true;
        }
        return !event.numFixed;
      },
      async content(event, trigger, player) {
        if (trigger.name == "phase") {
          await player.draw({ num: 3 });
        } else {
          trigger.num--;
        }
      }
    }
  },
  //厚实Ⅰ
  zf_houshi: {
    rarity: "epic",
    translate: "\u539A\u5B9E\u2160",
    info: "\u6BCF\u8F6E\u4F60\u53D7\u5230\u7684\u9996\u6B21\u4F24\u5BB3-1",
    card: {
      ai: { basic: { value: 7.5 } }
    },
    skill: {
      trigger: { player: "damageBegin3" },
      filter(event, player, name) {
        const index = game.getRoundHistory("everything", (evt) => evt.name == "damage" && evt.player == player).indexOf(event);
        return index == 0;
      },
      async content(event, trigger, player) {
        trigger.num--;
      }
    }
  },
  //厚实Ⅱ
  zf_houshi2: {
    rarity: "legend",
    translate: "\u539A\u5B9E\u2161",
    info: "\u6BCF\u8F6E\u4F60\u524D\u4E24\u6B21\u53D7\u5230\u7684\u4F24\u5BB3-1",
    card: {
      cardimage: "zf_houshi",
      ai: { basic: { value: 9.5 } }
    },
    skill: {
      inherit: "zf_houshi",
      filter(event, player, name) {
        const index = game.getRoundHistory("everything", (evt) => evt.name == "damage" && evt.player == player).indexOf(event);
        return index >= 0 && index < 2;
      }
    }
  },
  //虎骨酒
  zf_hugujiu: {
    rarity: "common",
    translate: "\u864E\u9AA8\u9152",
    info: "\u6BCF\u56DE\u5408\uFF0C\u4F60\u53EF\u4EE5\u989D\u5916\u4F7F\u75281\u6B21\u3010\u9152\u3011",
    card: {
      ai: { basic: { value: 6 } }
    },
    skill: {
      inherit: "zf_cardUsable",
      cardFilter: "jiu"
    }
  },
  //虎骨酒Ⅱ
  zf_hugujiu2: {
    rarity: "legend",
    translate: "\u864E\u9AA8\u9152\u2161",
    info: "\u6BCF\u56DE\u5408\uFF0C\u4F60\u53EF\u4EE5\u989D\u5916\u4F7F\u75282\u6B21\u3010\u9152\u3011",
    card: {
      cardimage: "zf_hugujiu",
      ai: { basic: { value: 7.5 } }
    },
    skill: {
      inherit: "zf_hugujiu",
      modNum: 2
    }
  },
  //护甲Ⅰ
  zf_hujia: {
    rarity: "epic",
    translate: "\u62A4\u7532\u2160",
    info: "\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F971\u70B9\u62A4\u7532",
    card: {
      ai: { basic: { value: 6.9 } }
    },
    skill: {
      trigger: { global: "roundStart" },
      num: 1,
      async content(event, trigger, player) {
        await player.changeHujia(get.info(event.name).num);
      }
    }
  },
  //护甲Ⅱ
  zf_hujia2: {
    rarity: "legend",
    translate: "\u62A4\u7532\u2161",
    info: "\u6BCF\u8F6E\u5F00\u59CB\u65F6\uFF0C\u4F60\u83B7\u5F972\u70B9\u62A4\u7532",
    card: {
      cardimage: "zf_hujia",
      ai: { basic: { value: 8.9 } }
    },
    skill: {
      inherit: "zf_hujia",
      num: 2
    }
  },
  //及时雨
  zf_jishiyu: {
    rarity: "common",
    translate: "\u53CA\u65F6\u96E8",
    info: "\u56DE\u5408\u5916\u5931\u53BB\u6700\u540E\u4E00\u5F20\u624B\u724C\u540E\uFF0C\u6478\u4E24\u5F20\u724C",
    card: {
      ai: { basic: { value: 4.9 } }
    },
    skill: {
      trigger: {
        player: "loseAfter",
        global: ["equipAfter", "addJudgeAfter", "gainAfter", "loseAsyncAfter", "addToExpansionAfter"]
      },
      filter(event, player) {
        if (player.countCards("h")) {
          return false;
        }
        const evt = event.getl(player);
        return evt && evt.player == player && evt.hs && evt.hs.length > 0 && _status.currentPhase != player;
      },
      async content(event, trigger, player) {
        await player.draw({ num: 2 });
      }
    }
  },
  //技艺Ⅰ
  zf_jiyi: {
    rarity: "rare",
    translate: "\u6280\u827A\u2160",
    info: "\u5F53\u4F60\u7684\u6280\u80FD\u76F4\u63A5\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 5.6 } }
    },
    skill: {
      inherit: "zf_anyDamage",
      filter(event, player) {
        return !event.card && !!game.findSkill(event);
      }
    }
  },
  //技艺Ⅱ
  zf_jiyi2: {
    rarity: "legend",
    translate: "\u6280\u827A\u2161",
    info: "\u5F53\u4F60\u7684\u6280\u80FD\u76F4\u63A5\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u6B64\u4F24\u5BB3+2",
    card: {
      cardimage: "zf_jiyi",
      ai: { basic: { value: 6.6 } }
    },
    skill: {
      inherit: "zf_jiyi",
      num: 2
    }
  },
  //结盟
  zf_jiemeng: {
    rarity: "rare",
    translate: "\u7ED3\u76DF",
    info: "\u4F60\u4F7F\u7528\u7684\u3010\u6843\u56ED\u7ED3\u4E49\u3011\u53CB\u65B9\u89D2\u8272\u56DE\u590D\u53CC\u500D\u4F53\u529B",
    card: {
      ai: { basic: { value: 4 } }
    },
    skill: {
      trigger: { global: "recoverBegin" },
      filter(event, player) {
        var _a;
        return event.player.isFriendsOf(player, false) && ((_a = event.getParent()) == null ? void 0 : _a.name) == "taoyuan" && event.getParent().player == player;
      },
      async content(event, trigger, player) {
        trigger.num *= 2;
      }
    }
  },
  //锦囊计
  zf_jinnangji: {
    rarity: "rare",
    translate: "\u9526\u56CA\u8BA1",
    info: "\u624B\u724C\u4E0A\u9650+X\uFF08X\u4E3A\u672C\u56DE\u5408\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570\u7684\u4E00\u534A\uFF09",
    card: {
      ai: { basic: { value: 5.9 } }
    },
    skill: {
      silent: true,
      trigger: { player: "phaseDrawAfter" },
      async content(event, trigger, player) {
        const num = player.getHistory("gain", (evt) => {
          var _a;
          return ((_a = evt.getParent()) == null ? void 0 : _a.name) == "draw" && evt.getParent("phaseDraw") == trigger;
        }).reduce((sum, evt) => sum + evt.cards.length, 0);
        if (num) {
          player.addMark(event.name, Math.ceil(num / 2), false);
          player.when({ global: "phaseAfter" }).step(async (event2, trigger2, player2) => {
            player2.clearMark("zf_jinnangji", false);
          });
        }
      },
      mod: {
        maxHandcard(player, num) {
          return num + player.countMark("zf_jinnangji");
        }
      }
    }
  },
  //荆棘甲
  zf_jingjijia: {
    rarity: "legend",
    translate: "\u8346\u68D8\u7532",
    info: "\u6BCF\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\u5BF9\u4F24\u5BB3\u6765\u6E90\u9020\u62101\u70B9\u4F24\u5BB3",
    card: {
      ai: { basic: { value: 9.1 } }
    },
    skill: {
      inherit: "zf_directDamage",
      select: "source",
      filter(event, player) {
        var _a;
        return ((_a = event.source) == null ? void 0 : _a.isIn()) && event.num > 0;
      }
    }
  },
  //精于谋略
  zf_jingyumoulve: {
    rarity: "rare",
    translate: "\u7CBE\u4E8E\u8C0B\u7565",
    info: "\u4F60\u624B\u724C\u6570\u91CF\u5C11\u4E8E4\uFF0C\u4F60\u7684\u3010\u6740\u3011\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 5.8 } }
    },
    skill: {
      inherit: "zf_cardDamage",
      filter(event, player) {
        return event.card.name == "sha" && player.countCards("h") < 4;
      }
    }
  },
  //精于谋略Ⅱ
  zf_jingyumoulve2: {
    rarity: "epic",
    translate: "\u7CBE\u4E8E\u8C0B\u7565\u2161",
    info: "\u4F60\u624B\u724C\u6570\u91CF\u5C11\u4E8E6\uFF0C\u4F60\u7684\u3010\u6740\u3011\u4F24\u5BB3+1",
    card: {
      cardimage: "zf_jingyumoulve",
      ai: { basic: { value: 6.8 } }
    },
    skill: {
      inherit: "zf_cardDamage",
      filter(event, player) {
        return event.card.name == "sha" && player.countCards("h") < 6;
      }
    }
  },
  //绝对无懈
  zf_jueduiwuxie: {
    rarity: "common",
    translate: "\u7EDD\u5BF9\u65E0\u61C8",
    info: "\u5176\u4ED6\u89D2\u8272\u65E0\u6CD5\u54CD\u5E94\u4F60\u7684\u3010\u65E0\u61C8\u53EF\u51FB\u3011",
    card: {
      ai: { basic: { value: 5.2 } }
    },
    skill: {
      trigger: { player: "useCard" },
      filter(event, player) {
        return event.card.name == "wuxie";
      },
      async content(event, trigger, player) {
        trigger.directHit.addArray(game.filterPlayer((target) => target != player));
      }
    }
  },
  //狂暴
  zf_kuangbao: {
    rarity: "common",
    translate: "\u72C2\u66B4",
    info: "\u5F53\u4F60\u7684\u4F53\u529B\u503C\u4E0D\u5927\u4E8E2\u65F6\uFF0C\u4F60\u9020\u6210\u7684\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 6.5 } }
    },
    skill: {
      inherit: "zf_anyDamage",
      filter(event, player) {
        return player.getHp() <= 2;
      }
    }
  },
  //狂暴Ⅲ
  zf_kuangbao3: {
    rarity: "common",
    translate: "\u72C2\u66B4\u2162",
    info: "\u5F53\u4F60\u7684\u4F53\u529B\u503C\u4E0D\u5927\u4E8E3\u65F6\uFF0C\u4F60\u6478\u724C\u6570+1",
    card: {
      cardimage: "zf_kuangbao",
      ai: { basic: { value: 6.6 } }
    },
    skill: {
      inherit: "zf_phaseDraw",
      filter(event, player) {
        return !event.numFixed && player.getHp() <= 3;
      }
    }
  },
  //狂暴Ⅳ
  zf_kuangbao4: {
    rarity: "rare",
    translate: "\u72C2\u66B4\u2163",
    info: "\u5F53\u4F60\u7684\u4F53\u529B\u503C\u4E0D\u5927\u4E8E5\u65F6\uFF0C\u4F60\u6478\u724C\u6570+1",
    card: {
      cardimage: "zf_kuangbao",
      ai: { basic: { value: 7.3 } }
    },
    skill: {
      inherit: "zf_phaseDraw",
      filter(event, player) {
        return !event.numFixed && player.getHp() <= 5;
      }
    }
  },
  //狂暴Ⅱ
  zf_kuangbao2: {
    rarity: "epic",
    translate: "\u72C2\u66B4\u2161",
    info: "\u5F53\u4F60\u7684\u4F53\u529B\u503C\u4E0D\u5927\u4E8E3\u65F6\uFF0C\u4F60\u9020\u6210\u7684\u4F24\u5BB3+1",
    card: {
      cardimage: "zf_kuangbao",
      ai: { basic: { value: 7.2 } }
    },
    skill: {
      inherit: "zf_anyDamage",
      filter(event, player) {
        return player.getHp() <= 3;
      }
    }
  },
  //牢固装备
  zf_laoguzhuangbei: {
    rarity: "common",
    translate: "\u7262\u56FA\u88C5\u5907",
    info: "\u4F60\u7684\u88C5\u5907\u4E0D\u80FD\u88AB\u5F03\u7F6E",
    card: {
      ai: { basic: { value: 5.5 } }
    },
    skill: {
      mod: {
        canBeDiscarded(card) {
          if (get.position(card) == "e" && get.type(card) == "equip") {
            return false;
          }
        },
        cardDiscardable(card) {
          if (get.position(card) == "e" && get.type(card) == "equip") {
            return false;
          }
        }
      }
    }
  },
  //雷火势Ⅰ（雷火剑！）
  zf_leihuoshi: {
    rarity: "rare",
    translate: "\u96F7\u706B\u52BF\u2160",
    info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u5C5E\u6027\u3010\u6740\u3011\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 5.9 } }
    },
    skill: {
      inherit: "zf_cardDamage",
      filter(event, player) {
        return player.getHistory("useCard", (evt) => evt.card.name == "sha" && !!evt.card.nature).indexOf(event) == 0;
      },
      usable: 1
    }
  },
  //雷火势Ⅱ（雷火剑！）
  zf_leihuoshi2: {
    rarity: "legend",
    translate: "\u96F7\u706B\u52BF\u2161",
    info: "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF0C\u4F60\u4F7F\u7528\u7684\u7B2C\u4E00\u5F20\u5C5E\u6027\u3010\u6740\u3011\u4F24\u5BB3+2",
    card: {
      cardimage: "zf_leihuoshi",
      ai: { basic: { value: 7 } }
    },
    skill: {
      inherit: "zf_leihuoshi",
      num: 2
    }
  },
  //雷鸣
  zf_leiming: {
    rarity: "common",
    translate: "\u96F7\u9E23",
    info: "\u6240\u6709\u89D2\u8272\u5728\u5224\u5B9A\u9636\u6BB5\u90FD\u8981\u8FDB\u884C\u4E00\u6B21\u3010\u95EA\u7535\u3011\u5224\u5B9A",
    card: {
      ai: { basic: { value: 5.6 } }
    },
    skill: {
      global: "zf_leiming_global",
      subSkill: {
        global: {
          silent: true,
          trigger: { player: "phaseJudgeBegin" },
          async content(event, trigger, player) {
            await player.executeDelayCardEffect("shandian");
          }
        }
      }
    }
  },
  //烈变
  zf_liebian: {
    rarity: "rare",
    translate: "\u70C8\u53D8",
    info: "\u4ECE\u7B2C6\u8F6E\u5F00\u59CB\uFF0C\u4F60\u7684\u9526\u56CA\u548C\u6280\u80FD\u9020\u6210\u7684\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 5.8 } }
    },
    skill: {
      inherit: "zf_anyDamage",
      filter(event, player) {
        if (game.roundNumber < 6) {
          return false;
        }
        return event.card ? get.type2(event.card) === "trick" : !!game.findSkill(event);
      }
    }
  },
  //烈变Ⅱ
  zf_liebian2: {
    rarity: "epic",
    translate: "\u70C8\u53D8\u2161",
    info: "\u4ECE\u7B2C4\u8F6E\u5F00\u59CB\uFF0C\u4F60\u7684\u9526\u56CA\u548C\u6280\u80FD\u9020\u6210\u7684\u4F24\u5BB3+1",
    card: {
      cardimage: "zf_liebian",
      ai: { basic: { value: 6.8 } }
    },
    skill: {
      inherit: "zf_anyDamage",
      filter(event, player) {
        if (game.roundNumber < 4) {
          return false;
        }
        return event.card ? get.type2(event.card) === "trick" : !!game.findSkill(event);
      }
    }
  },
  //烈变Ⅲ
  zf_liebian3: {
    rarity: "legend",
    translate: "\u70C8\u53D8\u2162",
    info: "\u4ECE\u7B2C2\u8F6E\u5F00\u59CB\uFF0C\u4F60\u7684\u9526\u56CA\u548C\u6280\u80FD\u9020\u6210\u7684\u4F24\u5BB3+1",
    card: {
      cardimage: "zf_liebian",
      ai: { basic: { value: 7.8 } }
    },
    skill: {
      inherit: "zf_anyDamage",
      filter(event, player) {
        if (game.roundNumber < 2) {
          return false;
        }
        return event.card ? get.type2(event.card) === "trick" : !!game.findSkill(event);
      }
    }
  },
  //妙技Ⅰ
  zf_miaoji: {
    rarity: "epic",
    translate: "\u5999\u6280\u2160",
    info: "\u6BCF\u56DE\u5408\u9996\u5F20\u9526\u56CA\u9020\u6210\u7684\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 6.3 } }
    },
    skill: {
      inherit: "zf_cardDamage",
      filter(event, player) {
        return player.getHistory("useCard", (evt) => get.type2(evt.card) == "trick").indexOf(event) == 0 && get.is.damageCard(event.card);
      }
    }
  },
  //妙技Ⅱ
  zf_miaoji2: {
    rarity: "legend",
    translate: "\u5999\u6280\u2161",
    info: "\u6BCF\u56DE\u5408\u524D\u4E24\u5F20\u9526\u56CA\u9020\u6210\u7684\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 7.6 } }
    },
    skill: {
      inherit: "zf_cardDamage",
      filter(event, player) {
        const index = player.getHistory("useCard", (evt) => get.type2(evt.card) == "trick").indexOf(event);
        return index >= 0 && index < 2 && get.is.damageCard(event.card);
      }
    }
  },
  //妙手空空
  zf_miaoshoukongkong: {
    rarity: "rare",
    translate: "\u5999\u624B\u7A7A\u7A7A",
    info: "\u4F60\u4F7F\u7528\u7684\u3010\u987A\u624B\u7275\u7F8A\u3011\u65E0\u8DDD\u79BB\u9650\u5236",
    card: {
      ai: { basic: { value: 5 } }
    },
    skill: {
      mod: {
        targetInRange(card, player) {
          if (get.name(card) == "shunshou") {
            return true;
          }
        }
      }
    }
  },
  //摸牌Ⅰ
  zf_mopai: {
    rarity: "rare",
    translate: "\u6478\u724C\u2160",
    info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u7684\u6478\u724C\u6570+1",
    card: {
      ai: { basic: { value: 6.2 } }
    },
    skill: {
      inherit: "zf_phaseDraw"
    }
  },
  //摸牌Ⅱ
  zf_mopai2: {
    rarity: "legend",
    translate: "\u6478\u724C\u2161",
    info: "\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u7684\u6478\u724C\u6570+2",
    card: {
      cardimage: "zf_mopai",
      ai: { basic: { value: 8.2 } }
    },
    skill: {
      inherit: "zf_phaseDraw",
      num: 2
    }
  },
  //木牛流马
  zf_muniuliuma: {
    rarity: "epic",
    translate: "\u6728\u725B\u6D41\u9A6C",
    info: "\u4F60\u7684\u6478\u724C\u9636\u6BB5\uFF0C\u4F60\u989D\u5916\u6478\u4E24\u5F20\u724C,\u624B\u724C\u4E0A\u9650-1",
    card: {
      ai: { basic: { value: 7.2 } }
    },
    skill: {
      inherit: "zf_phaseDraw",
      num: 2,
      mod: {
        maxHandcard(player, num) {
          return num - 1;
        }
      }
    }
  },
  //皮囊
  zf_pinang: {
    rarity: "common",
    translate: "\u76AE\u56CA",
    info: "\u624B\u724C\u4E0A\u9650+1",
    card: {
      ai: { basic: { value: 5.7 } }
    },
    skill: {
      inherit: "zf_maxHandcard"
    }
  },
  //皮囊Ⅱ
  zf_pinang2: {
    rarity: "rare",
    translate: "\u76AE\u56CA\u2161",
    info: "\u624B\u724C\u4E0A\u9650+2",
    card: {
      cardimage: "zf_pinang",
      ai: { basic: { value: 6.5 } }
    },
    skill: {
      inherit: "zf_maxHandcard",
      modNum: 2
    }
  },
  //皮囊Ⅲ
  zf_pinang3: {
    rarity: "epic",
    translate: "\u76AE\u56CA\u2162",
    info: "\u624B\u724C\u4E0A\u9650+5",
    card: {
      cardimage: "zf_pinang",
      ai: { basic: { value: 7.7 } }
    },
    skill: {
      inherit: "zf_maxHandcard",
      modNum: 5
    }
  },
  //偏转甲
  zf_pianzhuanjia: {
    rarity: "legend",
    translate: "\u504F\u8F6C\u7532",
    info: "\u6BCF\u6B21\u53D7\u5230\u4F24\u5BB3\u540E\u5BF9\u968F\u673A\u654C\u65B9\u9020\u62101\u70B9\u4F24\u5BB3",
    card: {
      ai: { basic: { value: 8 } }
    },
    skill: {
      inherit: "zf_directDamage"
    }
  },
  //破釜沉舟
  zf_pofuchenzhou: {
    rarity: "common",
    translate: "\u7834\u91DC\u6C89\u821F",
    info: "\u56DE\u5408\u5916\u53D7\u5230\u4F24\u5BB3\u4E00\u6B21\u5927\u4E8E\u7B49\u4E8E3\u70B9\u65F6\uFF0C\u5BF9\u4F24\u5BB3\u6765\u6E90\u9020\u6210\u7B49\u91CF\u540C\u5C5E\u6027\u4F24\u5BB3",
    card: {
      ai: { basic: { value: 4.5 } }
    },
    skill: {
      inherit: "zf_directDamage",
      filter(event, player) {
        var _a;
        return _status.currentPhase != player && event.num >= 3 && ((_a = event.source) == null ? void 0 : _a.isIn());
      },
      num: "event",
      nature: "event",
      select: "source"
    }
  },
  //强取豪夺
  zf_qiangquhaoduo: {
    rarity: "common",
    translate: "\u5F3A\u53D6\u8C6A\u593A",
    info: "\u3010\u987A\u624B\u7275\u7F8A\u3011\u65F6\u76EE\u6807\u624B\u724C\u53EF\u89C1",
    card: {
      ai: { basic: { value: 5.4 } }
    },
    skill: {
      trigger: { player: "gainPlayerCardBegin" },
      filter(event, player) {
        var _a;
        return ((_a = event.getParent()) == null ? void 0 : _a.name) == "shunshou";
      },
      async content(event, trigger, player) {
        trigger.set("visible", true);
      }
    }
  },
  //巧取豪夺
  zf_qiaoquhaoduo: {
    rarity: "rare",
    translate: "\u5DE7\u53D6\u8C6A\u593A",
    info: "\u4F60\u7684\u3010\u501F\u5200\u6740\u4EBA\u3011\u6210\u529F\u65F6\uFF0C\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 4.3 } }
    },
    skill: {
      inherit: "zf_cardDamage",
      trigger: { global: "useCard" },
      filter(event, player) {
        var _a, _b;
        return event.card.name == "sha" && ((_a = event.respondTo) == null ? void 0 : _a[0]) == player && ((_b = event.respondTo) == null ? void 0 : _b[1].name) == "jiedao";
      }
    }
  },
  //弱反馈
  zf_ruofankui: {
    rarity: "epic",
    translate: "\u5F31\u53CD\u9988",
    info: "\u53D7\u52301\u70B9\u4F24\u5BB3\u540E\uFF0C\u6478\u4E00\u5F20\u724C",
    card: {
      ai: { basic: { value: 6.3 } }
    },
    skill: {
      inherit: "zf_anyDraw",
      trigger: { player: "damageEnd" },
      getIndex(event, player) {
        return event.num;
      }
    }
  },
  //弱袭
  zf_ruoxi: {
    rarity: "legend",
    translate: "\u5F31\u88AD",
    info: "\u4F60\u7684\u624B\u724C\u5C0F\u4E8E\u5F53\u524D\u4F53\u529B\u65F6\uFF0C\u4F60\u9020\u6210\u7684\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 7.8 } }
    },
    skill: {
      inherit: "zf_anyDamage",
      filter(event, player) {
        return player.countCards("h") < player.getHp();
      }
    }
  },
  //三板斧
  zf_sanbanfu: {
    rarity: "rare",
    translate: "\u4E09\u677F\u65A7",
    info: "\u4F60\u7684\u6BCF\u7B2C\u4E09\u5F20\u3010\u6740\u3011\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 6.7 } }
    },
    skill: {
      inherit: "zf_cardDamage",
      filter(event, player) {
        if (event.card.name != "sha") {
          return false;
        }
        const index = player.getAllHistory("useCard", (evt) => evt.card.name == "sha").indexOf(event) + 1;
        return index > 0 && index % 3 == 0;
      }
    }
  },
  //三板斧Ⅱ
  zf_sanbanfu2: {
    rarity: "legend",
    translate: "\u4E09\u677F\u65A7\u2161",
    info: "\u4F60\u7684\u6BCF\u7B2C\u4E09\u5F20\u3010\u6740\u3011\u4F24\u5BB3+2",
    card: {
      cardimage: "zf_sanbanfu",
      ai: { basic: { value: 8.7 } }
    },
    skill: {
      inherit: "zf_sanbanfu",
      num: 2
    }
  },
  //神龙摆尾
  zf_shenlongbaiwei: {
    rarity: "rare",
    translate: "\u795E\u9F99\u6446\u5C3E",
    info: "\u4F60\u6BCF\u6478\u4E5D\u5F20\u5361\u724C\uFF0C\u4F60\u5BF9\u968F\u673A\u654C\u65B9\u9020\u62101\u70B9\u4F24\u5BB3",
    card: {
      ai: { basic: { value: 6.1 } }
    },
    skill: {
      inherit: "zf_directDamage",
      trigger: { player: "gainAfter" },
      getIndex(event, player) {
        var _a;
        if (((_a = event.getParent()) == null ? void 0 : _a.name) != "draw") {
          return 0;
        }
        const prev = player.getAllHistory("gain", (evt) => {
          var _a2;
          return ((_a2 = evt.getParent()) == null ? void 0 : _a2.name) == "draw";
        }, event).reduce((sum, evt) => sum + evt.cards.length, 0);
        const cur = prev + event.cards.length;
        return Math.floor(cur / 9) - Math.floor(prev / 9);
      }
    }
  },
  //神龙摆尾Ⅱ
  zf_shenlongbaiwei2: {
    rarity: "legend",
    translate: "\u795E\u9F99\u6446\u5C3E\u2161",
    info: "\u4F60\u6BCF\u6478\u516D\u5F20\u5361\u724C\uFF0C\u4F60\u5BF9\u968F\u673A\u654C\u65B9\u9020\u62101\u70B9\u4F24\u5BB3",
    card: {
      cardimage: "zf_shenlongbaiwei",
      ai: { basic: { value: 8.1 } }
    },
    skill: {
      inherit: "zf_shenlongbaiwei",
      getIndex(event, player) {
        var _a;
        if (((_a = event.getParent()) == null ? void 0 : _a.name) != "draw") {
          return 0;
        }
        const prev = player.getAllHistory("gain", (evt) => {
          var _a2;
          return ((_a2 = evt.getParent()) == null ? void 0 : _a2.name) == "draw";
        }, event).reduce((sum, evt) => sum + evt.cards.length, 0);
        const cur = prev + event.cards.length;
        return Math.floor(cur / 6) - Math.floor(prev / 6);
      }
    }
  },
  //士气剥夺
  zf_shiqiboduo: {
    rarity: "epic",
    translate: "\u58EB\u6C14\u5265\u593A",
    info: "\u6240\u6709\u654C\u65B9\u7684\u4F53\u529B\u4E0A\u9650-1\uFF0C\u6700\u4F4E\u4E3A1",
    card: {
      ai: { basic: { value: 7.3 } }
    },
    skill: {
      inherit: "zf_loseMaxHp",
      getTargets: (event, player) => player.getEnemies()
    }
  },
  //噬血I
  zf_shixue: {
    rarity: "legend",
    translate: "\u566C\u8840I",
    info: "\u56DE\u590D1\u70B9\u4F53\u529B\u540E\uFF0C\u6478\u4E00\u5F20\u724C",
    card: {
      ai: { basic: { value: 7.2 } }
    },
    skill: {
      inherit: "zf_anyDraw",
      trigger: { player: "recoverEnd" },
      getIndex(event, player) {
        return event.num;
      }
    }
  },
  //手到擒来
  zf_shoudaoqinlai: {
    rarity: "common",
    translate: "\u624B\u5230\u64D2\u6765",
    info: "\u6BCF\u56DE\u5408\u4F60\u4F7F\u7528\u7B2C\u4E03\u5F20\u724C\u540E,\u4F60\u6478\u4E00\u5F20\u724C",
    card: {
      ai: { basic: { value: 5.6 } }
    },
    skill: {
      inherit: "zf_anyDraw",
      trigger: { player: "useCardAfter" },
      filter(event, player) {
        return player.getHistory("useCard").indexOf(event) == 6;
      }
    }
  },
  //手到擒来Ⅱ
  zf_shoudaoqinlai2: {
    rarity: "common",
    translate: "\u624B\u5230\u64D2\u6765\u2161",
    info: "\u6BCF\u56DE\u5408\u4F60\u4F7F\u7528\u7B2C\u4E94\u5F20\u724C\u540E,\u4F60\u6478\u4E00\u5F20\u724C",
    card: {
      cardimage: "zf_shoudaoqinlai",
      ai: { basic: { value: 6.5 } }
    },
    skill: {
      inherit: "zf_shoudaoqinlai",
      filter(event, player) {
        return player.getHistory("useCard").indexOf(event) == 4;
      }
    }
  },
  //手到擒来Ⅲ
  zf_shoudaoqinlai3: {
    rarity: "common",
    translate: "\u624B\u5230\u64D2\u6765\u2162",
    info: "\u6BCF\u56DE\u5408\u4F60\u4F7F\u7528\u7B2C\u516D\u5F20\u724C\u540E,\u4F60\u6478\u4E24\u5F20\u724C",
    card: {
      cardimage: "zf_shoudaoqinlai",
      ai: { basic: { value: 7.1 } }
    },
    skill: {
      inherit: "zf_shoudaoqinlai",
      filter(event, player) {
        return player.getHistory("useCard").indexOf(event) == 5;
      },
      num: 2
    }
  },
  //双掠
  zf_shuanglve: {
    rarity: "rare",
    translate: "\u53CC\u63A0",
    info: "\u4F60\u4F7F\u7528\u7684\u3010\u987A\u624B\u7275\u7F8A\u3011\u53EF\u989D\u5916\u7ED3\u7B97\u4E00\u6B21",
    card: {
      ai: { basic: { value: 6 } }
    },
    skill: {
      inherit: "zf_extraEff",
      filter(event, player) {
        return event.card.name == "shunshou";
      }
    }
  },
  //双刃
  zf_shuangren: {
    rarity: "rare",
    translate: "\u53CC\u5203",
    info: "\u6BCF\u8F6E\uFF0C\u4F60\u7684\u9996\u5F20\u3010\u6740\u3011\u81F3\u591A\u80FD\u989D\u5916\u9009\u62E91\u4E2A\u76EE\u6807",
    card: {
      ai: { basic: { value: 6.7 } }
    },
    skill: {
      trigger: { player: "useCard2" },
      select: 1,
      filter(event, player) {
        if (event.card.name != "sha") {
          return false;
        }
        return player.getRoundHistory("useCard", (evt) => evt.card.name == "sha").indexOf(event) == 0 && game.hasPlayer(
          (target) => !event.targets.includes(target) && lib.filter.targetEnabled2(event.card, player, target) && lib.filter.targetInRange(event.card, player, target)
        );
      },
      forced: false,
      async cost(event, trigger, player) {
        const select = get.info(event.skill).select;
        event.result = await player.chooseTarget(get.prompt2(event.skill), select, (card, player2, target) => {
          const cardx = get.event().getTrigger().card;
          return !get.event().getTrigger().targets.includes(target) && lib.filter.targetEnabled2(cardx, player2, target) && lib.filter.targetInRange(cardx, player2, target);
        }).set("ai", (target) => get.effect(target, get.event().getTrigger().card, get.player(), get.player())).forResult();
      },
      async content(event, trigger, player) {
        const { targets } = event;
        game.log(targets, "\u4E5F\u6210\u4E3A", trigger.card, "\u7684\u76EE\u6807");
        trigger.targets.addArray(targets);
      }
    }
  },
  //双刃Ⅱ
  zf_shuangren2: {
    rarity: "epic",
    translate: "\u53CC\u5203\u2161",
    info: "\u6BCF\u8F6E\uFF0C\u4F60\u7684\u9996\u5F20\u3010\u6740\u3011\u81F3\u591A\u80FD\u989D\u5916\u9009\u62E92\u4E2A\u76EE\u6807",
    card: {
      cardimage: "zf_shuangren",
      ai: { basic: { value: 7.7 } }
    },
    skill: {
      inherit: "zf_shuangren",
      select: [1, 2]
    }
  },
  //剔甲术
  zf_tijiashu: {
    rarity: "epic",
    translate: "\u5254\u7532\u672F",
    info: "\u5BF9\u62A4\u7532\u9020\u6210\u53CC\u500D\u4F24\u5BB3",
    card: {
      ai: { basic: { value: 6.9 } }
    },
    skill: {
      inherit: "zf_anyDamage",
      filter(event, player) {
        return event.player.hujia > 0 && !event.nohujia && !player.hasSkillTag("nohujia");
      },
      num: (event, trigger, player) => Math.min(Math.floor(trigger.player.hujia / 2), trigger.num)
    }
  },
  //体魄
  zf_tipo: {
    rarity: "epic",
    translate: "\u4F53\u9B44",
    info: "\u589E\u52A01\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D\u7B49\u91CF\u4F53\u529B",
    card: {
      ai: { basic: { value: 6 } }
    },
    skill: {
      num: 1,
      inherit: "zf_onAdd",
      async callback(event, trigger, player) {
        const { num } = get.info(event.name);
        await player.gainMaxHp({ num });
        await player.recover({ num });
      }
    }
  },
  //体魄Ⅱ
  zf_tipo2: {
    rarity: "legend",
    translate: "\u4F53\u9B44\u2161",
    info: "\u589E\u52A02\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D\u7B49\u91CF\u4F53\u529B",
    card: {
      cardimage: "zf_tipo",
      ai: { basic: { value: 7.5 } }
    },
    skill: {
      inherit: "zf_tipo",
      num: 2
    }
  },
  //体魄Ⅲ
  zf_tipo3: {
    rarity: "legend",
    translate: "\u4F53\u9B44\u2162",
    info: "\u589E\u52A03\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u56DE\u590D\u7B49\u91CF\u4F53\u529B",
    card: {
      cardimage: "zf_tipo",
      ai: { basic: { value: 9 } }
    },
    skill: {
      inherit: "zf_tipo",
      num: 3
    }
  },
  //天降锦囊
  zf_tianjiangjinnang: {
    rarity: "rare",
    translate: "\u5929\u964D\u9526\u56CA",
    info: "\u83B7\u5F97\u4E09\u5F20\u9526\u56CA\u724C",
    card: {
      ai: { basic: { value: 7.2 } }
    },
    skill: {
      inherit: "zf_directGain",
      cardFilter: { type2: "trick" },
      num: 3
    }
  },
  //天降横财
  zf_tianjianghengcai: {
    rarity: "rare",
    translate: "\u5929\u964D\u6A2A\u8D22",
    info: "\u83B7\u5F97\u56DB\u5F20\u57FA\u672C\u724C",
    card: {
      ai: { basic: { value: 7.2 } }
    },
    skill: {
      inherit: "zf_directGain",
      cardFilter: { type2: "basic" },
      num: 4
    }
  },
  //天降装备
  zf_tianjiangzhuangbei: {
    rarity: "rare",
    translate: "\u5929\u964D\u88C5\u5907",
    info: "\u83B7\u5F97\u56DB\u5F20\u88C5\u5907\u724C",
    card: {
      ai: { basic: { value: 7.2 } }
    },
    skill: {
      inherit: "zf_directGain",
      cardFilter: { type2: "equip" },
      num: 4
    }
  },
  //天降卡牌
  zf_tianjiangkapai: {
    rarity: "rare",
    translate: "\u5929\u964D\u5361\u724C",
    info: "\u83B7\u5F97\u4E09\u5F20\u724C",
    card: {
      ai: { basic: { value: 7.5 } }
    },
    skill: {
      inherit: "zf_directGain",
      num: 3
    }
  },
  //铁布衫
  zf_tiebushan: {
    rarity: "common",
    translate: "\u94C1\u5E03\u886B",
    info: "\u83B7\u5F971\u70B9\u62A4\u7532",
    card: {
      ai: { basic: { value: 6 } }
    },
    skill: {
      num: 1,
      inherit: "zf_onAdd",
      async callback(event, trigger, player) {
        const { num } = get.info(event.name);
        await player.changeHujia(num);
      }
    }
  },
  //铁布衫Ⅱ
  zf_tiebushan2: {
    rarity: "rare",
    translate: "\u94C1\u5E03\u886B\u2161",
    info: "\u83B7\u5F972\u70B9\u62A4\u7532",
    card: {
      cardimage: "zf_tiebushan",
      ai: { basic: { value: 7 } }
    },
    skill: {
      num: 2,
      inherit: "zf_tiebushan"
    }
  },
  //铁布衫Ⅲ
  zf_tiebushan3: {
    rarity: "legend",
    translate: "\u94C1\u5E03\u886B\u2162",
    info: "\u83B7\u5F974\u70B9\u62A4\u7532",
    card: {
      cardimage: "zf_tiebushan",
      ai: { basic: { value: 9 } }
    },
    skill: {
      num: 4,
      inherit: "zf_tiebushan"
    }
  },
  //偷袭
  zf_touxi: {
    rarity: "rare",
    translate: "\u5077\u88AD",
    info: "\u9ED1\u6843\u3010\u6740\u3011\u65E0\u6B21\u6570\u9650\u5236",
    card: {
      ai: { basic: { value: 7 } }
    },
    skill: {
      inherit: "zf_cardUsable",
      modNum: Infinity,
      cardFilter: { name: "sha", suit: "spade" }
    }
  },
  //稳定体质
  zf_wendingtizhi: {
    rarity: "common",
    translate: "\u7A33\u5B9A\u4F53\u8D28",
    info: "\u4F60\u7684\u4F53\u529B\u4E0A\u9650\u56FA\u5B9A\u4E3A7\uFF0C\u65E0\u6CD5\u901A\u8FC7\u4EFB\u4F55\u9014\u5F84\u6539\u53D8\u4F53\u529B\u503C\u4E0A\u9650",
    card: {
      ai: { basic: { value: 7.3 } }
    },
    skill: {
      inherit: "zf_onAdd",
      async callback(event, trigger, player) {
        const num = 7 - player.maxHp;
        await player[num > 0 ? "gainMaxHp" : "loseMaxHp"]({ num: Math.abs(num) });
        await player.recover({ num: Math.abs(num) });
      },
      group: "zf_wendingtizhi_effect",
      subSkill: {
        effect: {
          charlotte: true,
          trigger: { player: ["gainMaxHpBefore", "loseMaxHpBefore"] },
          filter(event, player) {
            var _a;
            return ((_a = event.parent) == null ? void 0 : _a.name) !== "zf_wendingtizhi";
          },
          async content(event, trigger, player) {
            trigger.cancel();
          }
        }
      }
    }
  },
  //稳定后勤
  zf_wendinghouqin: {
    rarity: "legend",
    translate: "\u7A33\u5B9A\u540E\u52E4",
    info: "\u6478\u724C\u9636\u6BB5\u6478\u724C\u6570\u56FA\u5B9A\u4E3A5",
    card: {
      ai: { basic: { value: 7.3 } }
    },
    skill: {
      inherit: "zf_phaseDraw",
      lastDo: true,
      async content(event, trigger, player) {
        trigger.num = 5;
        trigger.set("numFixed", true);
      }
    }
  },
  //稳定进攻
  zf_wendingjingong: {
    rarity: "legend",
    translate: "\u7A33\u5B9A\u8FDB\u653B",
    info: "\u56DE\u5408\u5185\u51FA\u6740\u6B21\u6570\u56FA\u5B9A\u4E3A5",
    card: {
      ai: { basic: { value: 7.5 } }
    },
    skill: {
      inherit: "zf_cardUsable",
      cardFilter: "sha",
      modNum: () => 5
    }
  },
  //稳定承载
  zf_wendingchengzai: {
    rarity: "legend",
    translate: "\u7A33\u5B9A\u627F\u8F7D",
    info: "\u624B\u724C\u4E0A\u9650\u56FA\u5B9A\u4E3A8",
    card: {
      ai: { basic: { value: 7.9 } }
    },
    skill: {
      mod: {
        maxHandcardFinal(player, num) {
          return 8;
        }
      }
    }
  },
  //稳定士气
  zf_wendingshiqi: {
    rarity: "legend",
    translate: "\u7A33\u5B9A\u58EB\u6C14",
    info: "\u60A8\u7684\u6240\u6709\u4F24\u5BB3\u503C\u56FA\u5B9A\u4E3A2",
    card: {
      ai: { basic: { value: 8 } }
    },
    skill: {
      trigger: { source: "damageBegin4" },
      lastDo: true,
      async content(event, trigger, player) {
        trigger.num = 2;
      }
    }
  },
  //卧薪尝胆
  zf_woxinchangdan: {
    rarity: "epic",
    translate: "\u5367\u85AA\u5C1D\u80C6",
    info: "\u56DE\u5408\u5916\u6BCF\u53D7\u52301\u6B21\u4F24\u5BB3\uFF0C\u4E0B\u56DE\u5408\u51FA\u6740\u6B21\u6570+1",
    card: {
      ai: { basic: { value: 7.4 } }
    },
    skill: {
      trigger: { player: "damageEnd" },
      filter(event, player) {
        return _status.currentPhase !== player;
      },
      async content(event, trigger, player) {
        player.addMark(event.name + "_effect", 1, false);
        player.addTempSkill(event.name + "_effect", { player: "phaseAfter" });
      },
      subSkill: {
        effect: {
          charlotte: true,
          onremove: true,
          mod: {
            cardUsable(card, player, num) {
              if (card.name == "sha" && player === _status.currentPhase) {
                return num + player.countMark("zf_woxinchangdan_effect");
              }
            }
          }
        }
      }
    }
  },
  //狭路相逢
  zf_xialuxiangfeng: {
    rarity: "common",
    translate: "\u72ED\u8DEF\u76F8\u9022",
    info: "\u53D7\u5230\u3010\u51B3\u6597\u3011\u4F24\u5BB3\u540E\u56DE\u590D1\u70B9\u4F53\u529B",
    card: {
      ai: { basic: { value: 5 } }
    },
    skill: {
      trigger: { player: "damageEnd" },
      filter(event, player) {
        var _a;
        return ((_a = event.card) == null ? void 0 : _a.name) == "juedou";
      },
      async content(event, trigger, player) {
        await player.recover();
      }
    }
  },
  //信手拈来
  zf_xinshounianlai: {
    rarity: "rare",
    translate: "\u4FE1\u624B\u62C8\u6765",
    info: "\u4F60\u7684\u624B\u724C\u4E0A\u9650\u4E0D\u56E0\u4F53\u529B\u503C\u6539\u53D8\u800C\u6539\u53D8",
    card: {
      ai: { basic: { value: 6.5 } }
    },
    skill: {
      mod: {
        maxHandcardBase(player, num) {
          return player.maxHp;
        }
      }
    }
  },
  //虚焰
  zf_xuyan: {
    rarity: "common",
    translate: "\u865A\u7130",
    info: "\u3010\u706B\u653B\u3011\u5F03\u7F6E\u6539\u4E3A\u5C55\u793A",
    card: {
      ai: { basic: { value: 5.8 } }
    },
    skill: {
      trigger: { player: "huogongBegin" },
      async content(event, trigger, player) {
        trigger.set("chooseToDiscard", async (event2, player2, target) => {
          var _a;
          const { discardPosition = "h", cards2, filterDiscard = { suit: get.suit(cards2[0]) } } = event2;
          const result = await player2.chooseCard(`\u8BF7\u9009\u62E9\u706B\u653B\u8981\u5C55\u793A\u7684\u724C`, discardPosition, filterDiscard).set("ai", () => Math.random()).forResult();
          if ((result == null ? void 0 : result.bool) && ((_a = result.cards) == null ? void 0 : _a.length)) {
            await player2.showCards(
              result.cards,
              `${get.translation(player2)}\u56E0<span class = bluetext>\u865A\u7130</span>\u4FEE\u6539\u8FC7\u7684\u3010\u706B\u653B\u3011\u5C55\u793A\u7684\u724C`
            );
          }
          return result;
        });
      }
      /*trigger: { player: "chooseToDiscardBegin" },
      filter(event, player) {
      	return (event.getParent() ? event.getParent().name : null) == "huogong";
      },
      async content(event, trigger, player) {
      	trigger.chooseonly = true;
      	player
      		.when("chooseToDiscardAfter")
      		.filter(evt => evt == trigger)
      		.step(async (event, trigger, player) => {
      			if ((trigger.result && trigger.result.cards ? trigger.result.cards.length : 0)) {
      				const { cards } = trigger.result;
      				await player.showCards(cards, `${get.translation(player)}【火攻】展示的牌`);
      			}
      		});
      },*/
    }
  },
  //蓄力箭
  zf_xulijian: {
    rarity: "common",
    translate: "\u84C4\u529B\u7BAD",
    info: "\u4F60\u4F7F\u7528\u7684\u3010\u4E07\u7BAD\u9F50\u53D1\u3011\u5176\u4ED6\u89D2\u8272\u9700\u8981\u4F7F\u75282\u5F20\u3010\u95EA\u3011\u6765\u54CD\u5E94",
    card: {
      ai: { basic: { value: 4.2 } }
    },
    skill: {
      trigger: { player: "useCard" },
      filter(event, player) {
        return event.card.name == "wanjian";
      },
      async content(event, trigger, player) {
        game.filterPlayer((target) => target != player).forEach((target) => {
          var _a;
          const id = target.playerid;
          const map = trigger.customArgs;
          (_a = map[id]) != null ? _a : map[id] = {};
          if (typeof map[id].shanRequired == "number") {
            map[id].shanRequired++;
          } else {
            map[id].shanRequired = 2;
          }
        });
      },
      ai: {
        directHit_ai: true,
        skillTagFilter(player, tag, arg) {
          if (arg.card.name != "wanjian" || arg.target.countCards("h", "shan") > 1) {
            return false;
          }
        }
      }
    }
  },
  //蓄势
  zf_xushi: {
    rarity: "rare",
    translate: "\u84C4\u52BF",
    info: "\u672C\u56DE\u5408\u6CA1\u51FA\u6740\uFF0C\u5219\u4E0B\u56DE\u5408\u6740\u4F24\u5BB3+1\uFF08\u6700\u591A+1\uFF09",
    card: {
      ai: { basic: { value: 6 } }
    },
    skill: {
      inherit: "zf_cardDamage",
      filter(event, player) {
        var _a, _b;
        if (event.card.name != "sha" || _status.currentPhase != player || player.actionHistory.length < 2) {
          return false;
        }
        let history = false;
        for (let i = player.actionHistory.length - 2; i >= 0; i--) {
          if ((_a = player.actionHistory[i]) == null ? void 0 : _a.isMe) {
            history = player.actionHistory[i];
            break;
          }
        }
        return history && !((_b = history["useCard"]) == null ? void 0 : _b.some((evt) => evt.card.name == "sha"));
      }
    }
  },
  //血战Ⅰ
  zf_xuezhan: {
    rarity: "common",
    translate: "\u8840\u6218\u2160",
    info: "\u4F53\u529B\u4E0A\u9650-1\uFF08\u6700\u4F4E\u4E3A1\uFF09\uFF0C\u6BCF\u8F6E\u5F00\u59CB\u65F6\u56DE\u590D1\u70B9\u4F53\u529B",
    card: {
      ai: { basic: { value: 6.3 } }
    },
    skill: {
      inherit: "zf_loseMaxHp",
      onremove(player, skill) {
        player.addTempSkill(`${skill}_onremove`);
        player.removeSkill(`${skill}_effect`);
      },
      getNum(event, player, target) {
        const { num } = get.info(event.name);
        return Math.min(target.maxHp - 1, num);
      },
      async callback(event, player, target) {
        target.addSkill(`${event.name}_effect`);
        target.setMark(`${event.name}_effect`, get.info(event.name).num, false);
      },
      num: 1,
      subSkill: {
        effect: {
          charlotte: true,
          onremove: true,
          trigger: { global: "roundStart" },
          async content(event, trigger, player) {
            await player.recover({ num: player.countMark(event.name) });
          }
        },
        onremove: {
          inherit: "zf_loseMaxHp_onremove"
        }
      }
    }
  },
  //血战Ⅱ
  zf_xuezhan2: {
    rarity: "rare",
    translate: "\u8840\u6218\u2161",
    info: "\u4F53\u529B\u4E0A\u9650-2\uFF08\u6700\u4F4E\u4E3A1\uFF09\uFF0C\u6BCF\u8F6E\u5F00\u59CB\u65F6\u56DE\u590D2\u70B9\u4F53\u529B",
    card: {
      cardimage: "zf_xuezhan",
      ai: { basic: { value: 5.6 } }
    },
    skill: {
      inherit: "zf_xuezhan",
      num: 2
    }
  },
  //血战Ⅲ
  zf_xuezhan3: {
    rarity: "legend",
    translate: "\u8840\u6218\u2162",
    info: "\u4F53\u529B\u4E0A\u9650-3\uFF08\u6700\u4F4E\u4E3A1\uFF09\uFF0C\u6BCF\u8F6E\u5F00\u59CB\u65F6\u56DE\u590D3\u70B9\u4F53\u529B",
    card: {
      cardimage: "zf_xuezhan",
      ai: { basic: { value: 4.3 } }
    },
    skill: {
      inherit: "zf_xuezhan",
      num: 3
    }
  },
  //眼线
  zf_yanxian: {
    rarity: "common",
    translate: "\u773C\u7EBF",
    info: "\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u65F6\u76EE\u6807\u624B\u724C\u53EF\u89C1",
    card: {
      ai: { basic: { value: 6.2 } }
    },
    skill: {
      trigger: { player: "discardPlayerCardBegin" },
      filter(event, player) {
        var _a;
        return ((_a = event.getParent()) == null ? void 0 : _a.name) == "guohe";
      },
      async content(event, trigger, player) {
        trigger.set("visible", true);
      }
    }
  },
  //药理
  zf_yaoli: {
    rarity: "epic",
    translate: "\u836F\u7406",
    info: "\u6BCF\u56DE\u5408\u9996\u6B21\u56DE\u590D\u4F53\u529B\u65F6\uFF0C\u989D\u5916\u56DE\u590D1\u70B9",
    card: {
      ai: { basic: { value: 6.5 } }
    },
    skill: {
      trigger: { player: "recoverBegin" },
      filter(event, player) {
        return game.getGlobalHistory("everything", (evt) => evt.name == "recover" && evt.player == player).indexOf(event) == 0;
      },
      num: 1,
      async content(event, trigger, player) {
        trigger.num += get.info(event.name).num;
      }
    }
  },
  //药理
  zf_yaoli3: {
    rarity: "epic",
    translate: "\u836F\u7406",
    info: "\u56DE\u590D\u4F53\u529B\u65F6\uFF0C\u989D\u5916\u56DE\u590D1\u70B9",
    card: {
      cardimage: "zf_yaoli",
      ai: { basic: { value: 7.5 } }
    },
    skill: {
      inherit: "zf_yaoli",
      filter(event, player) {
        return true;
      }
    }
  },
  //药理
  zf_yaoli4: {
    rarity: "legend",
    translate: "\u836F\u7406",
    info: "\u6BCF\u56DE\u5408\u524D3\u6B21\u56DE\u590D\u4F53\u529B\u65F6\uFF0C\u989D\u5916\u56DE\u590D1\u70B9",
    card: {
      cardimage: "zf_yaoli",
      ai: { basic: { value: 7.2 } }
    },
    skill: {
      inherit: "zf_yaoli",
      filter(event, player) {
        const index = game.getGlobalHistory("everything", (evt) => evt.name == "recover" && evt.player == player).indexOf(event);
        return index >= 0 && index < 3;
      }
    }
  },
  //药理Ⅱ
  zf_yaoli2: {
    rarity: "legend",
    translate: "\u836F\u7406\u2161",
    info: "\u56DE\u590D\u4F53\u529B\u65F6\uFF0C\u989D\u5916\u56DE\u590D2\u70B9",
    card: {
      cardimage: "zf_yaoli",
      ai: { basic: { value: 8.5 } }
    },
    skill: {
      inherit: "zf_yaoli",
      filter(event, player) {
        return true;
      },
      num: 2
    }
  },
  //阴阳术法
  zf_yinyangshufa: {
    rarity: "legend",
    translate: "\u9634\u9633\u672F\u6CD5",
    info: "\u654C\u65B9\u65E0\u6CD5\u54CD\u5E94\u4F60\u7684\u4F24\u5BB3\u578B\u9526\u56CA\u724C",
    card: {
      ai: { basic: { value: 9.5 } }
    },
    skill: {
      trigger: { player: "useCard" },
      filter(event, player) {
        return get.type(event.card) == "trick" && get.is.damageCard(event.card);
      },
      async content(event, trigger, player) {
        trigger.directHit.addArray(player.getEnemies(() => true, false));
      }
    }
  },
  //应急方案
  zf_yingjifangan: {
    rarity: "epic",
    translate: "\u5E94\u6025\u65B9\u6848",
    info: "\u56DE\u5408\u5916\u6210\u4E3A\u654C\u65B9\u89D2\u8272\u57FA\u672C\u724C\u552F\u4E00\u76EE\u6807\uFF0C\u968F\u673A\u5F03\u7F6E\u6765\u6E90\u4E00\u5F20\u724C",
    card: {
      ai: { basic: { value: 7.5 } }
    },
    skill: {
      trigger: { target: "useCardToTarget" },
      filter(event, player) {
        if (_status.currentPhase == player || event.targets.length != 1) {
          return false;
        }
        return get.type2(event.card) == "basic" && event.player.isEnemiesOf(player, false) && event.player.countDiscardableCards(player, "he") > 0;
      },
      logTarget: "player",
      async content(event, trigger, player) {
        const {
          targets: [target]
        } = event;
        await target.randomDiscard({ discarder: player, position: "he" });
      }
    }
  },
  //应急战术
  zf_yingjizhanshu: {
    rarity: "epic",
    translate: "\u5E94\u6025\u6218\u672F",
    info: "\u56DE\u5408\u5916\u6210\u4E3A\u654C\u65B9\u89D2\u8272\u9526\u56CA\u724C\u552F\u4E00\u76EE\u6807\uFF0C\u968F\u673A\u5F03\u7F6E\u6765\u6E90\u4E00\u5F20\u724C",
    card: {
      ai: { basic: { value: 7.5 } }
    },
    skill: {
      inherit: "zf_yingjifangan",
      filter(event, player) {
        if (_status.currentPhase == player || event.targets.length != 1) {
          return false;
        }
        return get.type2(event.card) == "trick" && event.player.isEnemiesOf(player, false) && event.player.countDiscardableCards(player, "he") > 0;
      }
    }
  },
  //应急战略
  zf_yingjizhanlve: {
    rarity: "legend",
    translate: "\u5E94\u6025\u6218\u7565",
    info: "\u56DE\u5408\u5916\u6210\u4E3A\u654C\u65B9\u89D2\u8272\u4F7F\u7528\u724C\u552F\u4E00\u76EE\u6807\uFF0C\u968F\u673A\u5F03\u7F6E\u6765\u6E90\u4E00\u5F20\u724C",
    card: {
      ai: { basic: { value: 9.5 } }
    },
    skill: {
      inherit: "zf_yingjifangan",
      filter(event, player) {
        if (_status.currentPhase == player || event.targets.length != 1) {
          return false;
        }
        return event.player.isEnemiesOf(player, false) && event.player.countDiscardableCards(player, "he") > 0;
      }
    }
  },
  //勇战Ⅰ
  zf_yongzhan: {
    rarity: "epic",
    translate: "\u52C7\u6218\u2160",
    info: "	\u4F60\u79BB\u5F00\u6FD2\u6B7B\u65F6\uFF0C\u5BF9\u6240\u6709\u654C\u65B9\u9020\u62101\u70B9\u4F24\u5BB3",
    card: {
      ai: { basic: { value: 7 } }
    },
    skill: {
      inherit: "zf_directDamage",
      trigger: { player: "dyingAfter" },
      select: "all"
    }
  },
  //勇战Ⅱ
  zf_yongzhan2: {
    rarity: "legend",
    translate: "\u52C7\u6218\u2161",
    info: "	\u4F60\u79BB\u5F00\u6FD2\u6B7B\u65F6\uFF0C\u5BF9\u6240\u6709\u654C\u65B9\u9020\u62102\u70B9\u4F24\u5BB3",
    card: {
      cardimage: "zf_yongzhan",
      ai: { basic: { value: 9 } }
    },
    skill: {
      inherit: "zf_yongzhan",
      num: 2
    }
  },
  //愈战愈勇Ⅲ
  zf_yuzhanyuyong3: {
    rarity: "common",
    translate: "\u6108\u6218\u6108\u52C7\u2162",
    info: "\u4ECE\u7B2C7\u8F6E\u5F00\u59CB\uFF0C\u4F60\u7684\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1",
    card: {
      cardimage: "zf_yuzhanyuyong",
      ai: { basic: { value: 5.5 } }
    },
    skill: {
      inherit: "zf_cardDamage",
      filter(event, player) {
        return event.card.name == "sha" && game.roundNumber >= 7;
      }
    }
  },
  //愈战愈勇Ⅱ
  zf_yuzhanyuyong2: {
    rarity: "rare",
    translate: "\u6108\u6218\u6108\u52C7\u2161",
    info: "\u4ECE\u7B2C5\u8F6E\u5F00\u59CB\uFF0C\u4F60\u7684\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1",
    card: {
      cardimage: "zf_yuzhanyuyong",
      ai: { basic: { value: 6.5 } }
    },
    skill: {
      inherit: "zf_cardDamage",
      filter(event, player) {
        return event.card.name == "sha" && game.roundNumber >= 5;
      }
    }
  },
  //愈战愈勇
  zf_yuzhanyuyong: {
    rarity: "epic",
    translate: "\u6108\u6218\u6108\u52C7",
    info: "\u4ECE\u7B2C3\u8F6E\u5F00\u59CB\uFF0C\u4F60\u7684\u3010\u6740\u3011\u9020\u6210\u7684\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 7.5 } }
    },
    skill: {
      inherit: "zf_cardDamage",
      filter(event, player) {
        return event.card.name == "sha" && game.roundNumber >= 3;
      }
    }
  },
  //援助
  zf_yuanzhu: {
    rarity: "rare",
    translate: "\u63F4\u52A9",
    info: "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u6478\u4E00\u5F20\u724C",
    card: {
      ai: { basic: { value: 6 } }
    },
    skill: {
      inherit: "zf_anyDraw",
      trigger: { player: "phaseEnd" }
    }
  },
  //援助Ⅱ
  zf_yuanzhu2: {
    rarity: "legend",
    translate: "\u63F4\u52A9\u2161",
    info: "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u6478\u4E24\u5F20\u724C",
    card: {
      cardimage: "zf_yuanzhu",
      ai: { basic: { value: 7 } }
    },
    skill: {
      inherit: "zf_yuanzhu",
      num: 2
    }
  },
  //援助Ⅲ
  zf_yuanzhu3: {
    rarity: "legend",
    translate: "\u63F4\u52A9\u2162",
    info: "\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u6478\u4E09\u5F20\u724C",
    card: {
      cardimage: "zf_yuanzhu",
      ai: { basic: { value: 8 } }
    },
    skill: {
      inherit: "zf_yuanzhu",
      num: 3
    }
  },
  //远击技
  zf_yuanjiji: {
    rarity: "common",
    translate: "\u8FDC\u51FB\u6280",
    info: "\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u82E5\u4F60\u4E0E\u5176\u8DDD\u79BB\u5927\u4E8E1\uFF0C\u6B64\u4F24\u5BB3+1",
    card: {
      ai: { basic: { value: 6.7 } }
    },
    skill: {
      inherit: "zf_anyDamage",
      filter(event, player) {
        return get.distance(player, event.player) > 1;
      }
    }
  },
  //远谋Ⅰ
  zf_yuanmou: {
    rarity: "common",
    translate: "\u8FDC\u8C0B\u2160",
    info: "\u7B2C3\u8F6E\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u56DE\u590D2\u70B9\u4F53\u529B",
    card: {
      ai: { basic: { value: 6 } }
    },
    skill: {
      num: 2,
      trigger: { player: "phaseBegin" },
      filter(event, player) {
        return game.roundNumber == 3;
      },
      async content(event, trigger, player) {
        await player.recover(get.info(event.name).num);
      }
    }
  },
  //远谋Ⅲ
  zf_yuanmou3: {
    rarity: "common",
    translate: "\u8FDC\u8C0B\u2162",
    info: "\u7B2C2\u8F6E\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u56DE\u590D2\u70B9\u4F53\u529B",
    card: {
      cardimage: "zf_yuanmou",
      ai: { basic: { value: 6.5 } }
    },
    skill: {
      inherit: "zf_yuanmou",
      num: 2,
      filter(event, player) {
        return game.roundNumber == 2;
      }
    }
  },
  //远谋Ⅱ
  zf_yuanmou2: {
    rarity: "rare",
    translate: "\u8FDC\u8C0B\u2161",
    info: "\u7B2C3\u8F6E\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u56DE\u590D3\u70B9\u4F53\u529B",
    card: {
      cardimage: "zf_yuanmou",
      ai: { basic: { value: 7 } }
    },
    skill: {
      inherit: "zf_yuanmou",
      num: 3,
      filter(event, player) {
        return game.roundNumber == 3;
      }
    }
  },
  //增寿Ⅰ
  zf_zengshou: {
    rarity: "rare",
    translate: "\u589E\u5BFF\u2160",
    info: "\u4F53\u529B\u4E0A\u9650+1\uFF08\u4E0D\u6539\u53D8\u5F53\u524D\u4F53\u529B) ",
    card: {
      ai: { basic: { value: 6 } }
    },
    skill: {
      num: 1,
      inherit: "zf_onAdd",
      async callback(event, trigger, player) {
        const { num } = get.info(event.name);
        await player.gainMaxHp(num);
      }
    }
  },
  //增寿Ⅱ
  zf_zengshou2: {
    rarity: "legend",
    translate: "\u589E\u5BFF\u2161",
    info: "\u4F53\u529B\u4E0A\u9650+2\uFF08\u4E0D\u6539\u53D8\u5F53\u524D\u4F53\u529B) ",
    card: {
      ai: { basic: { value: 7 } }
    },
    skill: {
      inherit: "zf_zengshou",
      num: 2
    }
  },
  //战斗学习Ⅱ
  zf_zhandouxuexi2: {
    rarity: "common",
    translate: "\u6218\u6597\u5B66\u4E60\u2161",
    info: "\u4ECE\u7B2C4\u8F6E\u5F00\u59CB\uFF0C\u4F60\u7684\u51FA\u6740+1",
    card: {
      cardimage: "zf_zhandouxuexi",
      ai: { basic: { value: 6.2 } }
    },
    skill: {
      inherit: "zf_cardUsable",
      modNum(card, player, num) {
        if (card.name == "sha" && game.roundNumber >= 4) {
          return num + 1;
        }
      }
    }
  },
  //战斗学习Ⅲ
  zf_zhandouxuexi3: {
    rarity: "common",
    translate: "\u6218\u6597\u5B66\u4E60\u2162",
    info: "\u4ECE\u7B2C7\u8F6E\u5F00\u59CB\uFF0C\u4F60\u7684\u51FA\u6740+1",
    card: {
      cardimage: "zf_zhandouxuexi",
      ai: { basic: { value: 5.3 } }
    },
    skill: {
      inherit: "zf_cardUsable",
      modNum(card, player, num) {
        if (card.name == "sha" && game.roundNumber >= 7) {
          return num + 1;
        }
      }
    }
  },
  //战斗学习
  zf_zhandouxuexi: {
    rarity: "rare",
    translate: "\u6218\u6597\u5B66\u4E60",
    info: "\u4ECE\u7B2C3\u8F6E\u5F00\u59CB\uFF0C\u4F60\u7684\u51FA\u6740+1",
    card: {
      ai: { basic: { value: 6.7 } }
    },
    skill: {
      inherit: "zf_cardUsable",
      modNum(card, player, num) {
        if (card.name == "sha" && game.roundNumber >= 3) {
          return num + 1;
        }
      }
    }
  },
  //重击技
  zf_zhongjiji: {
    rarity: "common",
    translate: "\u91CD\u51FB\u6280",
    info: "\u5BF9\u654C\u65B9\u9020\u6210\u4F24\u5BB3\u4E00\u6B21\u5927\u4E8E\u7B49\u4E8E3\u70B9\u65F6\uFF0C\u6478\u4E00\u5F20\u724C",
    card: {
      ai: { basic: { value: 6.3 } }
    },
    skill: {
      inherit: "zf_anyDraw",
      filter(event, player) {
        return event.player.isEnemiesOf(player, false) && event.num >= 3;
      }
    }
  },
  //铸刀
  zf_zhudao: {
    rarity: "rare",
    translate: "\u94F8\u5200",
    info: "	\u4F60\u4F7F\u7528\u3010\u6740\u3011\u540E\u53EF\u4EE5\u81F3\u591A\u91CD\u94F8\u4E00\u5F20\u724C",
    card: {
      ai: { basic: { value: 7.2 } }
    },
    skill: {
      select: 1,
      trigger: { player: "useCardAfter" },
      filter(event, player) {
        return event.card.name == "sha" && player.hasCard((card) => player.canRecast(card), "he");
      },
      forced: false,
      async cost(event, trigger, player) {
        const { select } = get.info(event.skill);
        event.result = await player.chooseCard({
          prompt: get.prompt2(event.skill),
          selectCard: select,
          filterCard: (card, player2) => player2.canRecast(card),
          position: "he"
        }).set("ai", (card) => 6 - get.value(card)).forResult();
      },
      async content(event, trigger, player) {
        const { cards } = event;
        await player.recast(cards);
      }
    }
  },
  //铸刀Ⅱ
  zf_zhudao2: {
    rarity: "epic",
    translate: "\u94F8\u5200\u2161",
    info: "	\u4F60\u4F7F\u7528\u3010\u6740\u3011\u540E\u53EF\u4EE5\u81F3\u591A\u91CD\u94F8\u4E24\u5F20\u724C",
    card: {
      cardimage: "zf_zhudao",
      ai: { basic: { value: 7.7 } }
    },
    skill: {
      inherit: "zf_zhudao",
      select: [1, 2]
    }
  },
  //醉拳
  zf_zuiquan: {
    rarity: "epic",
    translate: "\u9189\u62F3",
    info: "\u3010\u9152\u3011\u3010\u6740\u3011\u4E0D\u80FD\u88AB\u62B5\u6D88",
    card: {
      ai: { basic: { value: 6.8 } }
    },
    skill: {
      trigger: { player: "useCard" },
      filter(event, player) {
        return event.card.name == "sha" && event.jiu;
      },
      async content(event, trigger, player) {
        trigger.customArgs.default.directHit2 = true;
      }
    }
  }
};
class ZhanfaManager {
  /**
   * @param {Library} lib
   */
  constructor(lib2) {
    __privateAdd(this, _zhanfa2, {});
    __publicField(this, "danqiList", [
      "zf_xicongtianjiang",
      "zf_xicongtianjiang2",
      "zf_badaoshu",
      "zf_badaoshu2",
      "zf_banyun",
      "zf_bowen",
      "zf_bowen2",
      "zf_bowen3",
      "zf_boming",
      "zf_buzhen2",
      "zf_buzhen3",
      "zf_buzhen",
      "zf_cangtaohu",
      "zf_caochuanjiejian",
      "zf_cedingtianxia",
      "zf_cedingtianxia2",
      "zf_chenqibubei",
      "zf_chenqibubei2",
      "zf_chijiuzhan",
      "zf_chijiuzhan4",
      "zf_chijiuzhan3",
      "zf_cuixue",
      "zf_cuixue2",
      "zf_danliangboduo",
      "zf_dangtouyibang",
      "zf_dangtouyibang2",
      "zf_dushu",
      "zf_dushu2",
      "zf_duanliangcao2",
      "zf_duoduoyishan",
      "zf_duoduoyishan2",
      "zf_duoduoyishan3",
      "zf_erlianji",
      "zf_sanlianji",
      "zf_ershengsan",
      "zf_fanci",
      "zf_fenjin",
      "zf_fengshounian",
      "zf_fuyiqusha",
      "zf_fuyiquhuo",
      "zf_fuyiqushan",
      "zf_fuyiqutao",
      "zf_fuyiquchai",
      "zf_fuyiqujue",
      "zf_fuyiqusuo",
      "zf_fuyiqushun",
      "zf_geshandaniu",
      "zf_guandaozhiji",
      "zf_guangongren",
      "zf_hanzhan",
      "zf_haoshenfa",
      "zf_hengjiangsuo",
      "zf_hengfeng",
      "zf_hengfeng2",
      "zf_houfaxianzhi",
      "zf_houshi",
      "zf_houshi2",
      "zf_hugujiu",
      "zf_hugujiu2",
      "zf_hujia",
      "zf_hujia2",
      "zf_jishiyu",
      "zf_jiyi",
      "zf_jiyi2",
      "zf_jiemeng",
      "zf_jinnangji",
      "zf_jingjijia",
      "zf_jingyumoulve",
      "zf_jingyumoulve2",
      "zf_jueduiwuxie",
      "zf_kuangbao",
      "zf_kuangbao3",
      "zf_kuangbao4",
      "zf_kuangbao2",
      "zf_laoguzhuangbei",
      "zf_leihuoshi",
      "zf_leihuoshi2",
      "zf_leiming",
      "zf_liebian",
      "zf_liebian2",
      "zf_liebian3",
      "zf_miaoji",
      "zf_miaoji2",
      "zf_miaoshoukongkong",
      "zf_mopai",
      "zf_mopai2",
      "zf_muniuliuma",
      "zf_pinang",
      "zf_pinang2",
      "zf_pinang3",
      "zf_pianzhuanjia",
      "zf_pofuchenzhou",
      "zf_qiangquhaoduo",
      "zf_qiaoquhaoduo",
      "zf_ruofankui",
      "zf_ruoxi",
      "zf_sanbanfu",
      "zf_sanbanfu2",
      "zf_shenlongbaiwei",
      "zf_shenlongbaiwei2",
      "zf_shiqiboduo",
      "zf_shixue",
      "zf_shoudaoqinlai",
      "zf_shoudaoqinlai2",
      "zf_shoudaoqinlai3",
      "zf_shuanglve",
      "zf_shuangren",
      "zf_shuangren2",
      "zf_tijiashu",
      "zf_tipo",
      "zf_tipo2",
      "zf_tipo3",
      "zf_tianjiangjinnang",
      "zf_tianjianghengcai",
      "zf_tianjiangzhuangbei",
      "zf_tianjiangkapai",
      "zf_tiebushan",
      "zf_tiebushan2",
      "zf_tiebushan3",
      "zf_touxi",
      "zf_wendingtizhi",
      "zf_wendinghouqin",
      "zf_wendingjingong",
      "zf_wendingchengzai",
      "zf_wendingshiqi",
      "zf_woxinchangdan",
      "zf_xialuxiangfeng",
      "zf_xinshounianlai",
      "zf_xuyan",
      "zf_xulijian",
      "zf_xushi",
      "zf_xuezhan",
      "zf_xuezhan2",
      "zf_xuezhan3",
      "zf_yanxian",
      "zf_yaoli",
      "zf_yaoli3",
      "zf_yaoli4",
      "zf_yaoli2",
      "zf_yinyangshufa",
      "zf_yingjifangan",
      "zf_yingjizhanshu",
      "zf_yingjizhanlve",
      "zf_yongzhan",
      "zf_yongzhan2",
      "zf_yuzhanyuyong3",
      "zf_yuzhanyuyong2",
      "zf_yuzhanyuyong",
      "zf_yuanzhu",
      "zf_yuanzhu2",
      "zf_yuanzhu3",
      "zf_yuanjiji",
      "zf_yuanmou",
      "zf_yuanmou3",
      "zf_yuanmou2",
      "zf_zengshou",
      "zf_zengshou2",
      "zf_zhandouxuexi2",
      "zf_zhandouxuexi3",
      "zf_zhandouxuexi",
      "zf_zhongjiji",
      "zf_zhudao",
      "zf_zhudao2",
      "zf_zuiquan"
    ]);
    __publicField(this, "shanhetuList", ["zf_qinmian", "zf_tianrenheyi", "zf_quanli"]);
    this.lib = lib2;
    lib2.cardPack["zhanfa"] = [];
    lib2.translate["zhanfa_card_config"] = "\u6218\u6CD5";
    lib2.translate["zhanfa_cardsInfo"] = "\u8FD9\u91CC\u662F\u7528\u6765\u6D4F\u89C8\u6218\u6CD5\u7684\uFF0C\u8FD9\u4E9B\u4E0D\u662F\u5361\u724C\uFF01";
    let templateSkill = Object.keys(lib2.skill).filter((i) => i.startsWith("zf_"));
    templateSkill.forEach((i) => {
      var _a;
      const info = lib2.skill[i];
      (_a = info.priority) != null ? _a : info.priority = 0.99;
      if (info.subSkill) {
        Object.keys(info.subSkill).forEach((j) => lib2.skill[i + "_" + j] = info.subSkill[j]);
      }
    });
    for (const id in _zhanfa) {
      this.add({ id, ..._zhanfa[id] });
    }
  }
  /**
   * 添加新战法
   * @param {object} zhanfa 要添加的战法
   * @param {string} zhanfa.id
   * @param {Skill | string} zhanfa.skill 战法的对应效果
   * @param {string} [zhanfa.rarity] 战法的稀有度
   * @param {string} zhanfa.translate 战法的翻译
   * @param {string} zhanfa.info 战法的说明
   * @param {object} [zhanfa.card] 战法的对应类似卡牌的信息（包括战法的ai），扩展可以在这里添加路径（image属性）或者直接引用已有的卡牌图片（cardimage）
   * @param {object} [pack] 战法分包，允许自定义用来浏览的分包
   * @param {string} pack.id 分包的id
   * @param {string} pack.name 分包id的翻译
   * @param {string} [pack.info] 分包的简介
   * @returns {Record<string, { skill: string, rarity: string | undefined, [p: string]: any }> | undefined}
   */
  add(zhanfa, pack) {
    var _a, _b, _c, _d, _e, _f, _g, _h, _i;
    const lib2 = this.lib;
    let { id, skill, rarity, translate, info, card, ...args } = zhanfa;
    if (!id || this.get(id)) {
      return;
    }
    if (typeof skill != "string") {
      skill != null ? skill : skill = {};
      (_a = skill.nopop) != null ? _a : skill.nopop = true;
      const setAtt = (skill2) => {
        var _a2, _b2;
        if (skill2.inherit) {
          let skillx = lib2.skill[skill2.inherit];
          if (skillx) {
            skill2 = { ...skillx, ...skill2 };
            delete skill2.inherit;
          }
        }
        (_a2 = skill2.charlotte) != null ? _a2 : skill2.charlotte = true;
        (_b2 = skill2.priority) != null ? _b2 : skill2.priority = 0.99;
        if (!("silent" in skill2)) {
          skill2.silent = true;
          skill2.popup = true;
        }
        return skill2;
      };
      skill = setAtt(skill);
      if ("subSkill" in skill) {
        for (const i in skill.subSkill) {
          skill.subSkill[i] = setAtt(skill.subSkill[i]);
        }
      }
      lib2.skill[id] = skill;
      skill = id;
    } else {
      translate != null ? translate : translate = lib2.translate[skill];
      info != null ? info : info = lib2.translate[skill + "_info"];
    }
    lib2.translate[id] = translate;
    lib2.translate[id + "_info"] = info;
    if (!card || typeof card !== "object") {
      card = {};
    }
    if (!card.fullskin && !card.fullimage) {
      card.fullskin = true;
    }
    if (!card.cardimage && !card.image) {
      card.image = `image/zhanfa/${id}.png`;
    }
    card.type = "zhanfa";
    rarity != null ? rarity : rarity = "common";
    card.subtype = `zf_${rarity}`;
    lib2.card[id] = card;
    if (pack && pack.id) {
      let { id: packId, name, info: info2 } = pack;
      packId = `zf_${packId}`;
      (_c = (_b = lib2.cardPack)[packId]) != null ? _c : _b[packId] = [];
      (_f = (_d = lib2.translate)[_e = `${packId}_card_config`]) != null ? _f : _d[_e] = name || packId;
      (_i = (_g = lib2.translate)[_h = `${packId}_cardsInfo`]) != null ? _i : _g[_h] = info2 || "";
      lib2.cardPack[packId].push(id);
    } else {
      lib2.cardPack["zhanfa"].push(id);
    }
    __privateGet(this, _zhanfa2)[id] = { skill, rarity, ...args };
    return { ...__privateGet(this, _zhanfa2)[id] };
  }
  /**
   * 获取所有战法的id
   * @param {boolean} [includeBan] 获取所有战法，包括被ban的战法
   * @param {Player} [player] 有可能作为filterBan参数的player
   * @returns {string[]}
   */
  getList(includeBan, player) {
    let list = [...Object.keys(__privateGet(this, _zhanfa2))];
    if (!includeBan) {
      list = list.filter((i) => {
        var _a, _b;
        return !((_b = (_a = this.get(i)) == null ? void 0 : _a.filterBan) == null ? void 0 : _b.call(_a, player));
      });
    }
    return list;
  }
  /**
   * 获取对应战法的Object
   * @param {string} id 战法的id
   * @returns {Record<string, { skill: string, rarity: string | undefined, [p: string]: any }>  | undefined}
   */
  get(id) {
    if (__privateGet(this, _zhanfa2)[id]) {
      return { ...__privateGet(this, _zhanfa2)[id] };
    }
    return;
  }
  /**
   * 修改对应战法的Object
   * @param {string} id 要修改的战法的id
   * @param {object} zhanfa 要修改的内容，覆盖已有属性或添加没有的属性
   * @returns {Record<string, { skill: string, rarity: string | undefined, [p: string]: any }>}
   */
  set(id, zhanfa) {
    if (!__privateGet(this, _zhanfa2)[id]) {
      console.warn(`\u4E0D\u5B58\u5728\u6218\u6CD5: ${id}`);
      return {};
    }
    for (const i in zhanfa) {
      __privateGet(this, _zhanfa2)[id][i] = zhanfa[i];
    }
    return { ...__privateGet(this, _zhanfa2)[id] };
  }
  /**
   * 获取对应战法的skill
   * @param {string} id 战法的id
   * @returns {string | undefined}
   */
  getSkill(id) {
    var _a;
    return (_a = this.get(id)) == null ? void 0 : _a.skill;
  }
  /**
   * 获取对应战法的稀有度
   * @param {string} id 战法的id
   * @param {boolean} [raw] 是否返回不带zf_前缀的格式
   * @returns {string}
   */
  getRarity(id, raw) {
    var _a;
    const str = ((_a = this.get(id)) == null ? void 0 : _a.rarity) || "common";
    return raw ? str : `zf_${str}`;
  }
  /**
   * 设置对应战法的稀有度
   * @param {string} id 战法的id
   * @param {string} rarity 要设置的稀有度
   */
  setRarity(id, rarity) {
    if (!__privateGet(this, _zhanfa2)[id]) {
      console.warn(`\u4E0D\u5B58\u5728\u6218\u6CD5: ${id}`);
      return;
    }
    __privateGet(this, _zhanfa2)[id].rarity = rarity;
  }
  /**
   * 获取战法所在的分包
   * @param {string} id 战法的id
   * @returns {string | null}
   */
  getPack(id) {
    for (const pack in lib.cardPack) {
      if (pack == "zhanfa" || pack.startsWith("zf_")) {
        if (lib.cardPack[pack].includes(id)) {
          return pack;
        }
      }
    }
    return null;
  }
}
_zhanfa2 = /* @__PURE__ */ new WeakMap();
export {
  ZhanfaManager
};
