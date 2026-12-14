import { lib, game, ui, get, ai, _status } from "noname";
const cards = {
  gongqiao_equip: {
    type: "equip",
    derivation: "yj_majun",
    fullskin: true,
    image: "image/card/majun_gongqiao.png",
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
  gongqiao_trick: {
    type: "trick",
    derivation: "yj_majun",
    fullskin: true,
    image: "image/card/majun_gongqiao.png",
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
  gongqiao_basic: {
    type: "basic",
    derivation: "yj_majun",
    fullskin: true,
    image: "image/card/majun_gongqiao.png",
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
  lukai_spade: {
    fullskin: true,
    noname: true
  },
  lukai_heart: {
    fullskin: true,
    noname: true
  },
  lukai_diamond: {
    fullskin: true,
    noname: true
  },
  lukai_club: {
    fullskin: true,
    noname: true
  }
};
var card_default = cards;
export {
  card_default as default
};
