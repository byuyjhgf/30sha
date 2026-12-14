import { lib, game, ui, get, ai, _status } from "noname";
const dynamicTranslates = {
  sxrmdancui(player, skill) {
    const bool = player.getStorage(skill, false);
    let type = !bool ? get.poptip("sxrm_qidingSkill") : "\u9501\u5B9A\u6280";
    let forced = !bool ? "\u53EF\u4EE5" : "\u987B";
    return `${type}\u3002\u5F53\u4F60\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60${forced}\u5F03\u7F6E\u4E24\u5F20\u724C\uFF08\u65E0\u724C\u5219\u4E0D\u5F03\uFF0C\u4E0D\u8DB3\u5219\u5168\u5F03\uFF09\uFF0C\u4EE4\u6B64\u4F24\u5BB3+1\u3002`;
  },
  sxrmqishi(player, skill) {
    const bool = player.getStorage(skill, false);
    let type = !bool ? get.poptip("sxrm_qidingSkill") : "\u9501\u5B9A\u6280";
    let forced = !bool ? "\u53EF\u4EE5" : "";
    return `${type}\u3002\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60${forced}\u83B7\u5F97\u672C\u56DE\u5408\u5176\u4ED6\u89D2\u8272\u8FDB\u5165\u5F03\u724C\u5806\u7684\u81F3\u591A\u4E94\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u8DF3\u8FC7\u4E0B\u4E2A\u6478\u724C\u9636\u6BB5\u3002`;
  },
  sxrmbiyi(player, skill) {
    const storage = player.storage[skill];
    const skills = player.getStorage("sxrmbiyi_skill");
    let yang = skills.length ? `${skills.map((skill2) => get.poptip(skill2)).join("\u3001")}` : "\u65E0\u6280\u80FD", yin = `${get.poptip("xiaoji")}`;
    if (storage) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002\u4F60\u89C6\u4E3A\u62E5\u6709\uFF1A", end = "\u3002\u5F53\u4F60\u53D1\u52A8\u5F53\u524D\u5206\u652F\u7684\u5BF9\u5E94\u6280\u80FD\u65F6\uFF0C\u5207\u6362\u672C\u6280\u80FD\u72B6\u6001\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  sxrmcongfeng(player, skill) {
    const bool = player.getStorage(skill, false);
    let yang = "\u4E0E\u4F7F\u7528\u8005\u5404\u6478\u4E00\u5F20\u724C", yin = "\u5F03\u7F6E\u4F7F\u7528\u8005\u4E24\u5F20\u724C";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\uFF0C\u4F60\u4F7F\u7528\u724C\u6216\u6210\u4E3A\u724C\u7684\u76EE\u6807\u540E\uFF0C\u4F60\u53EF\u4EE5", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  sxrmweiwo_rende(player, skill) {
    const targets = player.getStorage(skill);
    let info = lib.translate[`${skill}_info`];
    if (!(targets == null ? void 0 : targets.length)) {
      return info;
    }
    let str = `${get.translation(targets)}${targets.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""}`;
    return info.replace("\u5176\u4ED6\u89D2\u8272", str);
  },
  sxrmweiwo_qingnang(player, skill) {
    const targets = player.getStorage(skill);
    let info = lib.translate[`${skill}_info`];
    if (!(targets == null ? void 0 : targets.length)) {
      return info;
    }
    let str = `${get.translation(targets)}${targets.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""}`;
    return info.replace("\u4E00\u540D\u89D2\u8272", str);
  },
  sxrmweiwo_longyin(player, skill) {
    const targets = player.getStorage(skill);
    let info = lib.translate[`${skill}_info`];
    if (!(targets == null ? void 0 : targets.length)) {
      return info;
    }
    let str = `${get.translation(targets)}${targets.length > 1 ? "\u4E2D\u7684\u4E00\u4EBA" : ""}`;
    return info.replace("\u4E00\u540D\u89D2\u8272", str);
  }
};
var dynamicTranslate_default = dynamicTranslates;
export {
  dynamicTranslate_default as default
};
