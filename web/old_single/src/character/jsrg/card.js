import { lib, game, ui, get, ai, _status } from "noname";
const cards = {
  xumou_jsrg: {
    type: "special_delay",
    allowDuplicate: true,
    blankCard: true,
    fullimage: true,
    wuxieable: false,
    async effect(event, trigger, player) {
      const card = get.autoViewAs(event.cards[0]);
      card.storage.xumou_jsrg = true;
      const result = await player.chooseUseTarget(card, event.cards, `\u84C4\u8C0B:\u662F\u5426\u4F7F\u7528${get.translation(card)}\uFF1F`, `\u8BF7\u9009\u62E9\u8981\u4F7F\u7528\u7684\u76EE\u6807\u3002\u82E5\u4E0D\u4F7F\u7528\u6B64\u724C\uFF0C\u5219\u5224\u5B9A\u533A\u5185\u7684\u6240\u6709"\u84C4\u8C0B"\u724C\u90FD\u5C06\u88AB\u7F6E\u5165\u5F03\u724C\u5806\u3002`).forResult();
      if (!result.bool) {
        const cards2 = player.getCards("j", (card2) => (card2.viewAs || card2.name) == "xumou_jsrg");
        if (cards2.length > 0) {
          await player.loseToDiscardpile(cards2);
        }
      } else {
        player.addTempSkill("xumou_jsrg_temp", "phaseChange");
        player.markAuto("xumou_jsrg_temp", [event.cards[0].name]);
      }
    }
  },
  ying: {
    audio: true,
    fullskin: true,
    type: "basic",
    cardcolor: "spade",
    enable: false,
    destroy: "discardPile",
    getYing(count) {
      var cards2 = [];
      if (typeof count != "number") {
        count = 1;
      }
      while (count--) {
        let card = game.createCard("ying", "spade", 1);
        cards2.push(card);
      }
      return cards2;
    },
    ai: {
      basic: {
        useful: 0,
        value: 0
      }
    }
  }
};
var card_default = cards;
export {
  card_default as default
};
