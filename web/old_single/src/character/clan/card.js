import { lib, game, ui, get, ai, _status } from "noname";
const cards = {
  huntianyi: {
    fullskin: true,
    type: "equip",
    subtype: "equip5",
    derivation: "clan_luji",
    cardcolor: "diamond",
    ai: {
      order: 9.5,
      equipValue(card, player) {
        if (player.hp === 1) {
          return 5;
        }
        return 0;
      },
      basic: {
        equipValue: 2
      }
    },
    async onLose(event, trigger, player) {
      var _a;
      const { cards: cards2 } = event;
      player.addTempSkill("huntianyi_skill_lose");
      if (((_a = event.getParent(2)) == null ? void 0 : _a.name) !== "huntianyi_skill") {
        return;
      }
      cards2.forEach((card) => {
        card.fix();
        card.remove();
        card.destroyed = true;
        game.log(card, "\u88AB\u9500\u6BC1\u4E86");
      });
    },
    skills: ["huntianyi_skill"]
  }
};
var card_default = cards;
export {
  card_default as default
};
