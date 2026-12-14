import { lib, game, ui, get, ai, _status } from "noname";
const cards = {
  dchuashang_equip: {
    type: "equip",
    derivation: "cuilingyi",
    fullskin: true,
    image: "image/card/cuilingyi_huashang.png",
    cardPrompt(card) {
      let str = `\u539F\u672C\u662F\u4E00\u5F20\u88C5\u5907\u724C\u3002`, subtypes = get.subtypes(card);
      if (subtypes == null ? void 0 : subtypes.length) {
        str = `${str.slice(0, -1)}\uFF0C\u88AB\u7F6E\u5165\u4E86${subtypes.map((i) => `${get.translation(i)}\u680F`).join("\u3001")}\u3002`;
      }
      return str;
    },
    ai: { basic: { equipValue: 0.1 } },
    async onLose(event, trigger, player) {
      event.cards.forEach((card) => {
        card.fix();
        ui.discardPile.appendChild(card);
        game.log(card, "\u88AB\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
      });
      if (event.getParent(2).name == "gain") {
        const remove = event.getParent(2).cards.filter((card) => card[card.cardSymbol] == event.card);
        event.getParent(2).cards.removeArray(remove);
      }
    }
  },
  dchuashang_trick: {
    type: "trick",
    derivation: "cuilingyi",
    fullskin: true,
    image: "image/card/cuilingyi_huashang.png",
    cardPrompt(card) {
      let str = `\u539F\u672C\u662F\u4E00\u5F20\u9526\u56CA\u724C\u3002`, subtypes = get.subtypes(card);
      if (subtypes == null ? void 0 : subtypes.length) {
        str = `${str.slice(0, -1)}\uFF0C\u88AB\u7F6E\u5165\u4E86${subtypes.map((i) => `${get.translation(i)}\u680F`).join("\u3001")}\u3002`;
      }
      return str;
    },
    ai: { basic: { equipValue: 4 } },
    async onLose(event, trigger, player) {
      event.cards.forEach((card) => {
        card.fix();
        ui.discardPile.appendChild(card);
        game.log(card, "\u88AB\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
      });
      if (event.getParent(2).name == "gain") {
        const remove = event.getParent(2).cards.filter((card) => card[card.cardSymbol] == event.card);
        event.getParent(2).cards.removeArray(remove);
      }
    }
  },
  dchuashang_basic: {
    type: "basic",
    derivation: "cuilingyi",
    fullskin: true,
    image: "image/card/cuilingyi_huashang.png",
    cardPrompt(card) {
      let str = `\u539F\u672C\u662F\u4E00\u5F20\u57FA\u672C\u724C\u3002`, subtypes = get.subtypes(card);
      if (subtypes == null ? void 0 : subtypes.length) {
        str = `${str.slice(0, -1)}\uFF0C\u88AB\u7F6E\u5165\u4E86${subtypes.map((i) => `${get.translation(i)}\u680F`).join("\u3001")}\u3002`;
      }
      return str;
    },
    ai: { basic: { equipValue: 3 } },
    async onLose(event, trigger, player) {
      event.cards.forEach((card) => {
        card.fix();
        ui.discardPile.appendChild(card);
        game.log(card, "\u88AB\u7F6E\u5165\u4E86\u5F03\u724C\u5806");
      });
      if (event.getParent(2).name == "gain") {
        const remove = event.getParent(2).cards.filter((card) => card[card.cardSymbol] == event.card);
        event.getParent(2).cards.removeArray(remove);
      }
    }
  },
  //武关羽的兵临城下水淹七军
  shuiyanqijuny: {
    audio: "shuiyanqijunx",
    fullskin: true,
    cardimage: "shuiyanqijunx",
    enable: true,
    filterTarget: true,
    type: "trick",
    selectTarget: [1, 2],
    targetprompt: ["\u53D7\u4F24\u5F03\u724C", "\u53D7\u4F24\u6478\u724C"],
    async contentBefore(event, trigger, player) {
      const evt = event.getParent();
      const target = evt.stocktargets[0];
      evt.shuiyanqijun_target = target;
    },
    async content(event, trigger, player) {
      const { target } = event;
      target.damage("thunder");
      if (target != event.getParent().shuiyanqijun_target) {
        await target.draw();
      } else {
        await target.chooseToDiscard("he", true);
      }
    },
    ai: {
      order: 6,
      value: 4,
      useful: 2,
      tag: {
        damage: 1,
        thunderDamage: 1,
        natureDamage: 1,
        loseCard: 1
      },
      result: {
        target(player, target) {
          if (!ui.selected.targets.length) {
            return -1.5;
          }
          return -0.5;
        }
      }
    }
  },
  pyzhuren_heart: {
    fullskin: true,
    derivation: "puyuan",
    cardcolor: "heart",
    type: "equip",
    subtype: "equip1",
    distance: { attackFrom: -2 },
    skills: ["pyzhuren_heart"],
    onDestroy(card) {
      if (_status.pyzhuren && _status.pyzhuren[card.name]) {
        delete _status.pyzhuren[card.name];
      }
    },
    ai: { basic: { equipValue: 4 } },
    async onLose({ player }) {
      var _a;
      if (((_a = player.storage.counttrigger) == null ? void 0 : _a.pyzhuren_heart) > 0) {
        delete player.storage.counttrigger.pyzhuren_heart;
      }
    }
  },
  pyzhuren_diamond: {
    fullskin: true,
    derivation: "puyuan",
    cardcolor: "diamond",
    type: "equip",
    subtype: "equip1",
    distance: { attackFrom: -1 },
    skills: ["pyzhuren_diamond"],
    onDestroy(card) {
      if (_status.pyzhuren && _status.pyzhuren[card.name]) {
        delete _status.pyzhuren[card.name];
      }
    },
    async onLose({ player }) {
      var _a;
      if (((_a = player.storage.counttrigger) == null ? void 0 : _a.pyzhuren_diamond) > 0) {
        delete player.storage.counttrigger.pyzhuren_diamond;
      }
    },
    ai: { basic: { equipValue: 3 } }
  },
  pyzhuren_club: {
    fullskin: true,
    derivation: "puyuan",
    cardcolor: "club",
    type: "equip",
    subtype: "equip1",
    distance: { attackFrom: -1 },
    skills: ["pyzhuren_club"],
    onDestroy(card) {
      if (_status.pyzhuren && _status.pyzhuren[card.name]) {
        delete _status.pyzhuren[card.name];
      }
    },
    ai: { basic: { equipValue: 5 } },
    loseDelay: false,
    async onLose({ player }) {
      var _a;
      if (((_a = player.storage.counttrigger) == null ? void 0 : _a.pyzhuren_club) > 0) {
        delete player.storage.counttrigger.pyzhuren_club;
      }
      player.addTempSkill("pyzhuren_club_lose");
    }
  },
  pyzhuren_spade: {
    fullskin: true,
    derivation: "puyuan",
    cardcolor: "spade",
    type: "equip",
    subtype: "equip1",
    skills: ["pyzhuren_spade"],
    onDestroy(card) {
      if (_status.pyzhuren && _status.pyzhuren[card.name]) {
        delete _status.pyzhuren[card.name];
      }
    },
    ai: {
      basic: {
        equipValue: 3
      }
    }
  },
  pyzhuren_shandian: {
    fullskin: true,
    derivation: "puyuan",
    cardcolor: "spade",
    type: "equip",
    subtype: "equip1",
    distance: { attackFrom: -3 },
    skills: ["pyzhuren_shandian"],
    onDestroy(card) {
      if (_status.pyzhuren && _status.pyzhuren[card.name]) {
        delete _status.pyzhuren[card.name];
      }
    },
    ai: {
      basic: {
        equipValue: 3
      }
    }
  },
  dagongche: {
    fullskin: true,
    derivation: "zhangfen",
    cardcolor: "spade",
    type: "equip",
    subtype: "equip5",
    skills: ["dagongche_skill"],
    cardPrompt(card) {
      if (!card.storage) {
        return "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u6740\u3011\uFF0C\u4E14\u5F53\u6B64\u3010\u6740\u3011\u56E0\u6267\u884C\u6548\u679C\u800C\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u5F03\u7F6E\u5176\u4E00\u5F20\u724C\u3002\u82E5\u6B64\u3010\u5927\u653B\u8F66\u3011\u672A\u88AB\u5F3A\u5316\uFF0C\u5219\u5176\u4ED6\u89D2\u8272\u65E0\u6CD5\u5F03\u7F6E\u4F60\u88C5\u5907\u533A\u5185\u7684\u3010\u5927\u653B\u8F66\u3011\u3002\u5F53\u6B64\u724C\u79BB\u5F00\u4F60\u7684\u88C5\u5907\u533A\u540E\uFF0C\u9500\u6BC1\u4E4B\u3002";
      }
      var str = "\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20";
      if (card.storage.\u5927\u653B\u8F66\u9009\u9879\u4E00) {
        str += "\u65E0\u8DDD\u79BB\u9650\u5236\u4E14\u65E0\u89C6\u9632\u5177\u7684";
      }
      str += "\u3010\u6740\u3011";
      if (card.storage.\u5927\u653B\u8F66\u9009\u9879\u4E8C) {
        str += "\uFF08\u6B64\u3010\u6740\u3011\u7684\u76EE\u6807\u4E0A\u9650+" + card.storage.\u5927\u653B\u8F66\u9009\u9879\u4E8C + "\uFF09";
      }
      str += "\uFF0C\u4E14\u5F53\u6B64\u3010\u6740\u3011\u56E0\u6267\u884C\u6548\u679C\u800C\u5BF9\u76EE\u6807\u89D2\u8272\u9020\u6210\u4F24\u5BB3\u540E\uFF0C\u4F60\u5F03\u7F6E\u5176";
      var num = 1;
      if (card.storage.\u5927\u653B\u8F66\u9009\u9879\u4E09) {
        num += card.storage.\u5927\u653B\u8F66\u9009\u9879\u4E09;
      }
      str += get.cnNumber(num);
      str += "\u5F20\u724C\u3002\u5F53\u6B64\u724C\u79BB\u5F00\u4F60\u7684\u88C5\u5907\u533A\u540E\uFF0C\u9500\u6BC1\u4E4B\u3002";
      return str;
    },
    destroy: true,
    ai: {
      basic: {
        equipValue: 3
      }
    }
  },
  pilitoushiche: {
    fullskin: true,
    derivation: "dc_liuye",
    cardimage: "ly_piliche",
    cardcolor: "diamond",
    type: "equip",
    subtype: "equip5",
    skills: ["pilitoushiche"],
    destroy: true,
    ai: {
      basic: {
        equipValue: 3
      }
    }
  }
};
var card_default = cards;
export {
  card_default as default
};
