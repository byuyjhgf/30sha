import { lib, game, ui, get, ai, _status } from "noname";
const cards = {
  //神肘不疑的五灵卡牌
  //何意味，不是手刹神华佗吗
  wuqinxi_hu: {
    fullskin: true,
    noname: true
  },
  wuqinxi_lu: {
    fullskin: true,
    noname: true
  },
  wuqinxi_xiong: {
    fullskin: true,
    noname: true
  },
  wuqinxi_yuan: {
    fullskin: true,
    noname: true
  },
  wuqinxi_he: {
    fullskin: true,
    noname: true
  },
  hefei_xianjian: {
    derivation: "hefei_yuejin",
    fullskin: true,
    image: "image/card/hefei_xianjian.png",
    type: "equip"
  },
  cz_liulongcanjia: {
    fullskin: true,
    cardimage: "liulongcanjia",
    derivation: "mb_caozhi",
    cardcolor: "heart",
    type: "equip",
    subtype: "equip5",
    skills: ["cz_liulongcanjia_skill"]
  },
  ly_piliche: {
    fullskin: true,
    //vanish:true,
    derivation: "liuye",
    cardcolor: "diamond",
    type: "equip",
    subtype: "equip1",
    distance: { attackFrom: -8 },
    skills: ["ly_piliche"]
    //destroy:'polu'
  },
  wolong_card: {
    type: "takaramono",
    fullskin: true
    //derivation:"pangdegong",
  },
  fengchu_card: {
    type: "takaramono",
    fullskin: true
    //derivation:"pangdegong",
  },
  xuanjian_card: {
    fullskin: true,
    type: "takaramono"
    //derivation:"pangdegong",
  },
  shuijing_card: {
    fullskin: true,
    type: "takaramono"
    //derivation:"pangdegong",
  },
  rewrite_bagua: {
    derivation: "majun",
    //cardimage:"bagua",
    fullskin: true,
    type: "equip",
    subtype: "equip2",
    ai: {
      basic: {
        equipValue: 7.5
      }
    },
    skills: ["rw_bagua_skill"]
  },
  rewrite_baiyin: {
    derivation: "majun",
    fullskin: true,
    //cardimage:"baiyin",
    type: "equip",
    subtype: "equip2",
    loseDelay: false,
    async onLose({ player }) {
      player.addTempSkill("rw_baiyin_skill_lose");
    },
    skills: ["rw_baiyin_skill"],
    tag: {
      recover: 1
    },
    ai: {
      order: 9.5,
      equipValue(card, player) {
        if (player.hp == player.maxHp) {
          return 5;
        }
        if (player.countCards("h", "rewrite_baiyin")) {
          return 6;
        }
        return 0;
      },
      basic: {
        equipValue: 5
      }
    }
  },
  rewrite_lanyinjia: {
    derivation: "majun",
    //cardimage:"lanyinjia",
    fullskin: true,
    type: "equip",
    subtype: "equip2",
    skills: ["rw_lanyinjia", "lanyinjia2"],
    ai: {
      equipValue: 6,
      basic: {
        equipValue: 1
      }
    }
  },
  rewrite_renwang: {
    derivation: "majun",
    //cardimage:"renwang",
    fullskin: true,
    type: "equip",
    subtype: "equip2",
    skills: ["rw_renwang_skill"],
    ai: {
      basic: {
        equipValue: 7.5
      }
    }
  },
  rewrite_tengjia: {
    derivation: "majun",
    //cardimage:"tengjia",
    fullskin: true,
    type: "equip",
    subtype: "equip2",
    ai: {
      equipValue(card, player) {
        if (player.hasSkillTag("maixie") && player.hp > 1) {
          return 0;
        }
        if (player.hasSkillTag("noDirectDamage")) {
          return 10;
        }
        if (get.damageEffect(player, player, player, "fire") >= 0) {
          return 10;
        }
        var num = 3 - game.countPlayer(function(current) {
          return get.attitude(current, player) < 0;
        });
        if (player.hp == 1) {
          num += 4;
        }
        if (player.hp == 2) {
          num += 1;
        }
        if (player.hp == 3) {
          num--;
        }
        if (player.hp > 3) {
          num -= 4;
        }
        return num;
      },
      basic: {
        equipValue: 3
      }
    },
    skills: ["rw_tengjia1", "rw_tengjia2", "rw_tengjia3", "rw_tengjia4"]
  },
  rewrite_zhuge: {
    derivation: "majun",
    //cardimage:"zhuge",
    distance: {
      attackFrom: -2
    },
    fullskin: true,
    type: "equip",
    subtype: "equip1",
    ai: {
      equipValue(card, player) {
        if (player._rewrite_zhuge_temp) {
          return 1;
        }
        player._rewrite_zhuge_temp = true;
        const result = (function() {
          if (!game.hasPlayer(function(current) {
            return player.canUse("sha", current) && get.effect(current, { name: "sha" }, player, player) > 0;
          })) {
            return 1;
          }
          if (player.hasSha() && _status.currentPhase == player) {
            if (player.getEquip("zhuge") || player.getCardUsable("sha") == 0) {
              return 10;
            }
          }
          var num = player.countCards("h", "sha");
          if (num > 1) {
            return 6 + num;
          }
          return 3 + num;
        })();
        delete player._rewrite_zhuge_temp;
        return result;
      },
      basic: {
        equipValue: 5
      },
      tag: {
        valueswap: 1
      }
    },
    skills: ["rw_zhuge_skill"]
  },
  //大攻车
  dagongche_attack: {
    cardimage: "dagongche",
    fullskin: true,
    derivation: "mb_zhangfen",
    type: "equip",
    subtype: "equip1",
    destroyLog: false,
    distance: { attackFrom: -8 },
    ai: {
      equipValue: 10,
      basic: {
        equipValue: 10
      }
    },
    cardPrompt(card) {
      if (!card.storage || typeof card.storage.mbquchong != "number") {
        return lib.translate["dagongche_attack_info"];
      }
      let str = "\u2461\u6B64\u724C\u5269\u4F59" + parseFloat(card.storage.mbquchong) + "\u70B9\u8010\u4E45\u5EA6\uFF0C\u8010\u4E45\u5EA6\u4E3A0\u65F6\u9500\u6BC1\u6B64\u724C\u3002";
      return str + "\u2460\u5F53\u6B64\u724C\u8FDB\u5165\u4F60\u7684\u88C5\u5907\u533A\u65F6\uFF0C\u5F03\u7F6E\u4F60\u88C5\u5907\u533A\u91CC\u7684\u5176\u4ED6\u724C\u3002\u2461\u5176\u4ED6\u88C5\u5907\u533A\u8FDB\u5165\u4F60\u7684\u88C5\u5907\u533A\u524D\uFF0C\u6539\u4E3A\u5C06\u8FD9\u4E9B\u724C\u7F6E\u4E8E\u5F03\u724C\u5806\u3002\u2462\u5F53\u4F60\u5BF9\u4E00\u540D\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u53EF\u51CF\u5C111\u70B9\u6B64\u724C\u7684\u8010\u4E45\u5EA6\uFF0C\u4EE4\u6B64\u4F24\u5BB3+X\uFF08X\u4E3A\u6E38\u620F\u8F6E\u6570\u4E14\u81F3\u591A\u4E3A3\uFF09\u3002\u2463\u5F53\u6B64\u724C\u4E0D\u56E0\u3016\u6E20\u51B2\u3017\u79BB\u5F00\u88C5\u5907\u533A\u65F6\uFF0C\u51CF\u5C111\u70B9\u6B64\u724C\u7684\u8010\u4E45\u5EA6\u5E76\u9632\u6B62\u4E4B\u3002";
    },
    skills: ["dagongche_attack_skill", "mbquchong_effect"]
  },
  dagongche_defend: {
    cardimage: "dagongche",
    fullskin: true,
    derivation: "mb_zhangfen",
    type: "equip",
    subtype: "equip1",
    destroyLog: false,
    distance: { attackFrom: -8 },
    ai: {
      equipValue: 10,
      basic: {
        equipValue: 10
      }
    },
    cardPrompt(card) {
      if (!card.storage || typeof card.storage.mbquchong != "number") {
        return lib.translate["dagongche_defend_info"];
      }
      let str = "\u2461\u6B64\u724C\u5269\u4F59" + parseFloat(card.storage.mbquchong) + "\u70B9\u8010\u4E45\u5EA6\uFF0C\u8010\u4E45\u5EA6\u4E3A0\u65F6\u9500\u6BC1\u6B64\u724C\u3002";
      return str + "\u2460\u5F53\u6B64\u724C\u8FDB\u5165\u4F60\u7684\u88C5\u5907\u533A\u65F6\uFF0C\u5F03\u7F6E\u4F60\u88C5\u5907\u533A\u91CC\u7684\u5176\u4ED6\u724C\u3002\u2461\u5176\u4ED6\u88C5\u5907\u533A\u8FDB\u5165\u4F60\u7684\u88C5\u5907\u533A\u524D\uFF0C\u6539\u4E3A\u5C06\u8FD9\u4E9B\u724C\u7F6E\u4E8E\u5F03\u724C\u5806\u3002\u2462\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u65F6\uFF0C\u51CF\u5C11X\u70B9\u6B64\u724C\u7684\u8010\u4E45\u5EA6\uFF0C\u4EE4\u6B64\u4F24\u5BB3-X\uFF08X\u4E3A\u4F24\u5BB3\u503C\u4E14\u81F3\u591A\u4E3A\u6B64\u724C\u8010\u4E45\u5EA6\uFF09\u3002\u2463\u5F53\u6B64\u724C\u4E0D\u56E0\u3016\u6E20\u51B2\u3017\u79BB\u5F00\u88C5\u5907\u533A\u65F6\uFF0C\u51CF\u5C111\u70B9\u6B64\u724C\u7684\u8010\u4E45\u5EA6\u5E76\u9632\u6B62\u4E4B\u3002";
    },
    skills: ["dagongche_defend_skill", "mbquchong_effect"]
  },
  xuanjian: {
    derivation: "friend_xushu",
    distance: { attackFrom: -2 },
    fullskin: true,
    type: "equip",
    subtype: "equip1",
    ai: {
      equipValue(card, player) {
        return 4;
      },
      basic: { equipValue: 5 },
      tag: { valueswap: 1 }
    },
    cardPrompt(card, player) {
      if (!(player == null ? void 0 : player.hasSkill("friendxushugongli"))) {
        return lib.translate.xuanjian_info;
      }
      return (() => {
        if (!get.info("friendgongli").isFriendOf(player, "friend_zhugeliang")) {
          return lib.translate.xuanjian_info;
        }
        return "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u624B\u724C\u5F53\u4F5C\u3010\u6740\u3011\u4F7F\u7528\u3002";
      })().slice(0, -1) + (get.info("friendgongli").isFriendOf(player, "friend_pangtong") ? "\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09" : "") + "\u3002";
    },
    skills: ["xuanjian_skill"]
  },
  mbjianji_card: {
    ai: {
      basic: {
        value: 1
      }
    }
    //image: 'image/card/mbjianji_card.png',
    //fullimage: true,
  }
};
var card_default = cards;
export {
  card_default as default
};
