import { lib, game, ui, get, ai, _status } from "noname";
import characters from "./character.js";
import cards from "./card.js";
import pinyins from "./pinyin.js";
import skills from "./skill.js";
import translates from "./translate.js";
import voices from "./voices.js";
import { characterSort, characterSortTranslate } from "./sort.js";
game.import("character", function() {
  if (lib.config.characters.includes("key")) {
    lib.group.add("key");
  }
  return {
    name: "key",
    connect: true,
    character: { ...characters },
    characterSort: {
      key: characterSort
    },
    characterFilter: {
      key_jojiro(mode) {
        return mode == "chess" || mode == "tafang";
      },
      key_yuu(mode) {
        return mode == "identity" || mode == "doudizhu" || mode == "single" || mode == "versus" && _status.mode != "standard" && _status.mode != "three";
      },
      key_tomoya(mode) {
        return mode != "chess" && mode != "tafang" && mode != "stone";
      },
      key_sunohara(mode) {
        return mode != "guozhan";
      }
    },
    characterTitle: {
      key_kotomi: "#g\u843D\u82F1\u9010\u7D2B\u88D9",
      key_jojiro: "\u6218\u68CB\u4E13\u5C5E\u89D2\u8272",
      key_kud: "#b\u5343\u591C",
      key_misuzu: "#b\u957F\u53D1\u53CA\u8170\u9ED1\u957F\u76F4",
      key_kamome: "#b\u4EFF\u751F\u7EB1",
      key_nao: "#b\u6F6E\u9E23",
      key_kyou: "#b\u957F\u53D1\u53CA\u8170\u9ED1\u957F\u76F4",
      key_yuuki: "#b4399\u53F8\u547D",
      key_kyouko: "#b\u963F\u963F\u963F687",
      key_tenzen: "#b\u768B\u8033\u51FB",
      key_kotarou: "#bb1154486224",
      key_seira: "#b\u963F\u5F00\u6728\u6728W\u{1F340}",
      key_kiyu: "#b\u65E0\u9762\u25CE\u9690\u8005",
      key_tomoyo: "#b\u957F\u53D1\u53CA\u8170\u9ED1\u957F\u76F4",
      key_minagi: "#b\u65E0\u9762\u25CE\u9690\u8005"
    },
    card: { ...cards },
    skill: { ...skills },
    translate: { ...translates, ...voices, ...characterSortTranslate },
    pinyins: { ...pinyins }
  };
});
