import { lib, game, ui, get, ai, _status } from "noname";
const dynamicTranslates = {
  clanfuyao(player, skill) {
    const bool = player.storage[skill];
    let yang = "\u5C55\u793A\u672A\u5C55\u793A\u8FC7\u7684\u624B\u724C\u81F3\u4E24\u8005\u6570\u91CF\u76F8\u540C", yin = "\u5F03\u7F6E\u4EFB\u610F\u624B\u724C\u81F3\u4E24\u8005\u6570\u91CF\u76F8\u540C";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u4E2D\u5C55\u793A\u8FC7\u548C\u672A\u5C55\u793A\u8FC7\u7684\u724C\uFF1A", end = "\u3002\u7136\u540E\u4F60\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u672C\u9636\u6BB5\u672A\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7\u7684\u5355\u76EE\u6807\u666E\u901A\u9526\u56CA\u724C\u3002";
    return `${start}\u9633\uFF0C${yang}\uFF1B\u9634\uFF0C${yin}${end}`;
  },
  clanchengwang(player, skill) {
    const bool = player.storage[skill];
    let yang = "\u6478\u81F3\u5168\u573A\u6700\u591A\uFF0C\u7136\u540E\u82E5\u4F60\u4F7F\u7528\u4E86\u724C\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u89D2\u8272\u5F03\u7F6E\u4E24\u5F20\u724C", yin = "\u5F03\u81F3\u5168\u573A\u6700\u5C11\uFF0C\u7136\u540E\u82E5\u4F60\u4F7F\u7528\u4E86\u724C\uFF0C\u4F60\u53EF\u4EE4\u4E00\u540D\u89D2\u8272\u6478\u4E24\u5F20\u724C";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\uFF0C\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u9700\u8981\u4F7F\u7528\u724C\u65F6\uFF08\u65E0\u61C8\u53EF\u51FB\u9664\u5916\uFF09\uFF0C\u4F60\u53EF\u5C06\u624B\u724C\uFF1A", end = "\u3002\u82E5\u4F60\u672A\u4F7F\u7528\u724C\uFF0C\u4F60\u4E0E\u5F53\u524D\u56DE\u5408\u89D2\u8272\u5404\u5931\u53BB1\u70B9\u4F53\u529B\u3002";
    return `${start}\u9633\uFF0C${yang}\uFF1B\u9634\uFF0C${yin}${end}`;
  },
  clandongxu(player, skill) {
    const bool = player.storage[skill];
    let yang = "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u88C5\u5907\u724C\u7F6E\u4E8E\u5176\u4ED6\u89D2\u8272\u88C5\u5907\u533A\uFF08\u66FF\u6362\u539F\u88C5\u5907\uFF09", yin = "\u4F60\u53EF\u4EE5\u5C06\u624B\u724C\u6478\u81F3X\uFF08X\u4E3A\u4F60\u7684\u653B\u51FB\u8303\u56F4\u4E14\u81F3\u591A\u4E3A5\uFF09";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280,", end = "\u3002\u7136\u540E\u89C6\u4E3A\u4F7F\u7528\u4E00\u5F20\u3010\u95EA\u3011\u6216\u4EE4\u4F60\u88AB\u62B5\u6D88\u7684\u3010\u6740\u3011\u4F9D\u7136\u9020\u6210\u4F24\u5BB3\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  clanlianzhu(player) {
    const bool = player.storage.clanlianzhu;
    let yang = "\uFF21\u53EF\u4EE5\u91CD\u94F8\u4E00\u5F20\u724C\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u91CD\u94F8\u4E00\u5F20\u724C\u3002\u82E5\u8FD9\u4E24\u5F20\u724C\u989C\u8272\u76F8\u540C\uFF0C\u5219\u4F60\u7684\u624B\u724C\u4E0A\u9650+1", yin = "\uFF21\u53EF\u4EE5\u4EE4\u4F60\u9009\u62E9\u53E6\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF22\uFF0C\u7136\u540E\uFF21\u548C\u4F60\u53EF\u4F9D\u6B21\u9009\u62E9\u662F\u5426\u5BF9\uFF22\u4F7F\u7528\u4E00\u5F20\u65E0\u8DDD\u79BB\u9650\u5236\u7684\u3010\u6740\u3011\u3002\u82E5\u8FD9\u4E24\u5F20\u3010\u6740\u3011\u989C\u8272\u4E0D\u540C\uFF0C\u5219\u4F60\u7684\u624B\u724C\u4E0A\u9650-1";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002\u6BCF\u540D\u89D2\u8272\uFF21\u7684\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  clanguangu(player) {
    const bool = player.storage.clanguangu;
    let yang = "\u4F60\u53EF\u4EE5\u89C2\u770B\u724C\u5806\u9876\u7684\u81F3\u591A\u56DB\u5F20\u724C", yin = "\u4F60\u53EF\u4EE5\u89C2\u770B\u4E00\u540D\u89D2\u8272\u7684\u81F3\u591A\u56DB\u5F20\u624B\u724C";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C", end = "\uFF0C\u7136\u540E\u4F60\u53EF\u4EE5\u4F7F\u7528\u5176\u4E2D\u7684\u4E00\u5F20\u724C\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  clanjiexuan(player) {
    var _a;
    const bool = (((_a = player.storage) == null ? void 0 : _a.clanjiexuan) || 0) % 2;
    let yang = "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u3010\u987A\u624B\u7275\u7F8A\u3011\u4F7F\u7528", yin = "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u4F7F\u7528";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u9650\u5B9A\u6280\uFF0C\u8F6C\u6362\u6280\u3002", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  }
};
var dynamicTranslate_default = dynamicTranslates;
export {
  dynamicTranslate_default as default
};
