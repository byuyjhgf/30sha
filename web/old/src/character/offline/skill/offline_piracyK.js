import { lib, game, ui, get, ai, _status } from "noname";
import html from "dedent";
const skills = {
  //官盗K系列杜预
  pkwuku: {
    audio: "spwuku",
    trigger: { global: "useCard" },
    forced: true,
    preHidden: true,
    filter(event, player) {
      if (get.type(event.card) !== "equip") {
        return false;
      }
      return player.countMark("pkwuku") < 3;
    },
    async content(event, trigger, player) {
      player.addMark("pkwuku", 1);
    },
    marktext: "\u5E93",
    intro: {
      content: "mark"
    },
    ai: {
      combo: "pkmiewu",
      threaten: 3.6
    }
  },
  pksanchen: {
    audio: "spsanchen",
    trigger: { player: "phaseJieshuBegin" },
    forced: true,
    juexingji: true,
    skillAnimation: true,
    animationColor: "gray",
    filter(event, player) {
      return player.countMark("pkwuku") > 2;
    },
    async content(event, trigger, player) {
      player.awakenSkill(event.name);
      player.gainMaxHp();
      player.recover();
      player.addSkills("pkmiewu");
    },
    ai: {
      combo: "pkwuku"
    },
    derivation: "pkmiewu"
  },
  pkmiewu: {
    audio: "spmiewu",
    enable: ["chooseToUse", "chooseToRespond"],
    filter(event, player) {
      if (!player.countMark("pkwuku") || player.hasSkill("pkmiewu_used")) {
        return false;
      }
      return get.inpileVCardList((info) => {
        if (!["basic", "trick"].includes(info[0])) {
          return false;
        }
        return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
      }).length;
    },
    chooseButton: {
      dialog(event, player) {
        const list = get.inpileVCardList((info) => {
          if (!["basic", "trick"].includes(info[0])) {
            return false;
          }
          return event.filterCard(get.autoViewAs({ name: info[2], nature: info[3] }, "unsure"), player, event);
        });
        return ui.create.dialog("\u706D\u5434", [list, "vcard"]);
      },
      check(button) {
        if (_status.event.getParent().type !== "phase") {
          return 1;
        }
        const player = get.player();
        if (["wugu", "zhulu_card", "yiyi", "lulitongxin", "lianjunshengyan", "diaohulishan"].includes(button.link[2])) {
          return 0;
        }
        return player.getUseValue({
          name: button.link[2],
          nature: button.link[3]
        });
      },
      backup(links, player) {
        return {
          audio: "spmiewu",
          filterCard: () => false,
          selectCard: -1,
          popname: true,
          viewAs: { name: links[0][2], nature: links[0][3], isCard: true },
          log: false,
          async precontent(event, trigger, player2) {
            player2.when({ player: ["useCardAfter", "respondAfter"] }).filter((evt) => evt.getParent() === event.getParent()).step(async (event2, trigger2, player3) => {
              player3.removeSkill(event2.name);
              await player3.draw();
            });
            player2.addTempSkill("pkmiewu_used");
            player2.logSkill("pkmiewu");
            player2.removeMark("pkwuku", 1);
          }
        };
      },
      prompt(links, player) {
        return `\u89C6\u4E3A\u4F7F\u7528${get.translation(links[0][3]) || ""}${get.translation(links[0][2])}\u5E76\u6478\u4E00\u5F20\u724C`;
      }
    },
    hiddenCard(player, name) {
      if (!lib.inpile.includes(name)) {
        return false;
      }
      const type = get.type(name);
      return ["basic", "trick"].includes(type) && player.countMark("pkwuku") > 0 && !player.hasSkill("pkmiewu_used");
    },
    ai: {
      combo: "pkwuku",
      fireAttack: true,
      respondSha: true,
      respondShan: true,
      skillTagFilter(player) {
        if (!player.countMark("pkwuku") || player.hasSkill("pkmiewu_used")) {
          return false;
        }
      },
      order: 7,
      result: {
        player(player) {
          if (_status.event.dying) {
            return get.attitude(player, _status.event.dying);
          }
          return 1;
        }
      }
    },
    subSkill: {
      backup: {},
      used: { charlotte: true }
    }
  }
};
var offline_piracyK_default = skills;
export {
  offline_piracyK_default as default
};
