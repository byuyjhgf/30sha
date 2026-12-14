import { lib, game, ui, get, ai, _status } from "noname";
const dynamicTranslates = {
  jsrgshichong(player) {
    const bool = player.storage.jsrgshichong;
    let yang = "\u4F60\u53EF\u4EE5\u83B7\u5F97\u76EE\u6807\u89D2\u8272\u4E00\u5F20\u624B\u724C", yin = "\u76EE\u6807\u89D2\u8272\u53EF\u4EE5\u4EA4\u7ED9\u4F60\u4E00\u5F20\u624B\u724C";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002\u5F53\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u5176\u4ED6\u89D2\u8272\u4E3A\u552F\u4E00\u76EE\u6807\u540E\uFF0C", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  jsrgdangren(player) {
    const bool = player.storage.jsrgdangren;
    let yang = "\u5F53\u4F60\u9700\u8981\u5BF9\u81EA\u5DF1\u4F7F\u7528\u3010\u6843\u3011\u65F6\uFF0C\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u4E4B", yin = "\u5F53\u4F60\u53EF\u4EE5\u5BF9\u5176\u4ED6\u89D2\u8272\u4F7F\u7528\u3010\u6843\u3011\u65F6\uFF0C\u4F60\u987B\u89C6\u4E3A\u4F7F\u7528\u4E4B";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  }
};
var dynamicTranslate_default = dynamicTranslates;
export {
  dynamicTranslate_default as default
};
