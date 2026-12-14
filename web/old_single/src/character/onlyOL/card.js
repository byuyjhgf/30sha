import { lib, game, ui, get, ai, _status } from "noname";
const cards = {
  chixueren: {
    derivation: "ol_shen_huangzhong",
    cardcolor: "heart",
    type: "equip",
    subtype: "equip1",
    distance: {
      attackFrom: -2,
      attackRange(card, player) {
        if (!player.hasSkill("shenyu", null, false, false)) {
          return 0;
        }
        return 3;
      }
    },
    loseDelay: false,
    cardPrompt(card, player) {
      var _a, _b;
      let str = lib.translate[card.name + "_info"];
      const vcard = card[card.cardSymbol];
      if (vcard) {
        const storage = (_b = (_a = vcard.storage) == null ? void 0 : _a.chixueren) == null ? void 0 : _b.filter((i) => get.translation(i) != i);
        if (storage == null ? void 0 : storage.length) {
          str += `<br><span class="yellowtext"><li>\u5DF2\u541E\u566C\u6280\u80FD\uFF1A${storage.map((i) => get.poptip(i)).join("\u3001")}</span>`;
        }
      }
      return str;
    },
    async onLose(event, trigger, player) {
      const { cards: cards2 } = event;
      if ((!event.getParent(2) || event.getParent(2).name != "swapEquip") && (event.getParent().type != "equip" || event.getParent().swapEquip)) {
        game.log(cards2, "\u88AB\u9500\u6BC1");
        await game.cardsGotoSpecial(cards2, false);
        if (event.getParent().type == "gain") {
          event.getParent(2).cards.removeArray(cards2);
        }
      }
    },
    ai: {
      equipValue(card, player) {
        if (!player.hasSkill("shenyu", null, false, false)) {
          return 0;
        }
        return 5;
      },
      basic: { equipValue: 5 }
    },
    skills: ["chixueren_skill"]
  },
  lusu_phaseZhunbei: {
    fullskin: true,
    noname: true
  },
  lusu_phaseJudge: {
    fullskin: true,
    noname: true
  },
  lusu_phaseDraw: {
    fullskin: true,
    noname: true
  },
  lusu_phaseUse: {
    fullskin: true,
    noname: true
  },
  lusu_phaseDiscard: {
    fullskin: true,
    noname: true
  },
  lusu_phaseJieshu: {
    fullskin: true,
    noname: true
  },
  sizhaojian: {
    derivation: "ol_sb_yuanshao",
    cardcolor: "diamond",
    fullskin: true,
    type: "equip",
    subtype: "equip1",
    async onLose(event, trigger, player) {
      const { cards: cards2 } = event;
      if (!lib.card.sizhaojian.inShanShanFestival() && (!event.getParent(2) || event.getParent(2).name != "swapEquip") && (event.getParent().type != "equip" || event.getParent().swapEquip)) {
        cards2.forEach((card) => {
          card.fix();
          card.remove();
          card.destroyed = true;
          game.log(card, "\u88AB\u9500\u6BC1\u4E86");
        });
      }
    },
    inShanShanFestival() {
      const date = /* @__PURE__ */ new Date();
      return date.getMonth() + 1 == 3 && date.getDate() >= 2 && date.getDate() <= 15;
    },
    distance: { attackFrom: -1 },
    ai: { basic: { equipValue: 7 } },
    skills: ["sizhaojian_skill"]
  }
};
var card_default = cards;
export {
  card_default as default
};
