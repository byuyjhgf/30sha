import { lib, game, ui, get, ai, _status } from "noname";
const cards = {
  xuanhuafu: {
    fullskin: true,
    derivation: "std_zhengcong",
    cardcolor: "diamond",
    type: "equip",
    subtype: "equip1",
    distance: { attackFrom: -2 },
    skills: ["xuanhuafu_skill"],
    ai: {
      basic: {
        equipValue: 4.5
      }
    },
    enable: true,
    selectTarget: -1,
    filterTarget: (card, player, target) => player === target && target.canEquip(card, true),
    modTarget: true,
    allowMultiple: false,
    content: async ({ card, target }) => {
      if (card == null ? void 0 : card.cards.some((physicalCard) => get.position(physicalCard, true) !== "o")) {
        return;
      }
      await target.equip(card);
    },
    toself: true
  },
  baipishuangbi: {
    fullskin: true,
    derivation: "std_jiangjie",
    cardcolor: "spade",
    type: "equip",
    subtype: "equip1",
    skills: ["baipishuangbi_skill"],
    ai: {
      basic: {
        equipValue: 4.5
      }
    },
    enable: true,
    selectTarget: -1,
    filterTarget: (card, player, target) => player === target && target.canEquip(card, true),
    modTarget: true,
    allowMultiple: false,
    content: async ({ card, target }) => {
      if (card == null ? void 0 : card.cards.some((physicalCard) => get.position(physicalCard, true) !== "o")) {
        return;
      }
      await target.equip(card);
    },
    toself: true
  }
};
var card_default = cards;
export {
  card_default as default
};
