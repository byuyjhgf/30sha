import { lib, game, ui, get, ai, _status } from "noname";
const cards = {
  kano_paibingbuzhen: {
    fullskin: true,
    type: "trick",
    enable: true,
    filterTarget: true,
    selectTarget: [1, 3],
    derivation: "key_kano",
    async content(event, trigger, player) {
      const { target } = event;
      await target.draw();
      const hs = target.getCards("he");
      if (!hs.length) {
        return;
      }
      let result;
      if (hs.length == 1) {
        result = { bool: true, cards: hs };
      } else {
        result = await target.chooseCard("he", true, "\u9009\u62E9\u4E00\u5F20\u724C\u7F6E\u5165\u4EC1\u5E93").forResult();
      }
      if (result.bool) {
        const card = result.cards[0];
        target.$throw(card, 1e3);
        await target.lose(card, "toRenku");
      }
    },
    async contentAfter(event, trigger, player) {
      const cards2 = event.cards;
      if (player.isIn() && cards2.length && (() => {
        if (cards2.length == 1) {
          return true;
        }
        let color = get.color(cards2[0], false);
        let type = get.type(cards2[0], false);
        for (let i = 1; i < cards2.length; i++) {
          if (color && get.color(cards2[i], false) != color) {
            color = false;
          }
          if (type && get.type(cards2[i], false) != type) {
            type = false;
          }
          if (!color && !type) {
            return false;
          }
        }
        return true;
      })()) {
        await player.draw();
      }
    },
    ai: {
      order: 1,
      result: {
        player(player, target) {
          if (player.hasSkill("kano_poyu")) {
            return 2;
          }
          return 0;
        },
        target: 0.1
      }
    }
  },
  kamome_suitcase: {
    fullskin: true,
    type: "equip",
    subtype: "equip5",
    derivation: "key_kamome",
    skills: ["kamome_suitcase"],
    ai: {
      equipValue(card) {
        return 7;
      },
      basic: {
        equipValue: 7
      }
    }
  },
  miki_hydrogladiator: {
    fullskin: true,
    type: "equip",
    subtype: "equip1",
    derivation: "key_miki",
    skills: ["miki_hydrogladiator_skill"],
    distance: {
      attackFrom: -5
    },
    ai: {
      equipValue(card) {
        return 7;
      },
      basic: {
        equipValue: 7
      }
    }
  },
  miki_binoculars: {
    fullskin: true,
    type: "equip",
    subtype: "equip5",
    derivation: "key_miki",
    skills: ["miki_binoculars"],
    ai: {
      equipValue(card) {
        return 7;
      },
      basic: {
        equipValue: 7
      }
    }
  }
};
var card_default = cards;
export {
  card_default as default
};
