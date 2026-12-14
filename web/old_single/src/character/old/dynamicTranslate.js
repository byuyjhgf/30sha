import { lib, game, ui, get, ai, _status } from "noname";
const dynamicTranslates = {
  chegu(player, skill) {
    const info = lib.translate[`${skill}_info`], num = 2 + player.countMark(`${skill}_effect`);
    return info.replaceAll("[2]", `[${num}]`);
  },
  yao_chenwei(player, skill) {
    const bool = player.storage[skill];
    let str1 = "\u9633\uFF1A\u4EE4\u4E00\u540D\u89D2\u8272\u5C06\u4F60\u7684\u4E00\u5F20\u624B\u724C\u7FFB\u9762";
    let str2 = "\u83B7\u5F97\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u7684\u4E00\u5F20\u724C\u5E76\u5C06\u6B64\u724C\u80CC\u7F6E";
    if (bool) {
      str2 = `<span class="bluetext">${str2}</span>`;
    } else {
      str1 = `<span class="firetext">${str1}</span>`;
    }
    return `\u8F6C\u6362\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u80CC\u7F6E\u724C\u65F6\uFF0C\u4F60\u53EF\u4EE5\uFF0C${str1}\uFF1B\u9634\uFF1A${str2}\u3002`;
  }
};
var dynamicTranslate_default = dynamicTranslates;
export {
  dynamicTranslate_default as default
};
