import { lib, game, ui, get, ai, _status } from "noname";
const dynamicTranslates = {
  spzhenting(player, skill) {
    if (player.hasSkill("spjincui_delete")) {
      return "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u5F53\u4F60\u6216\u4F60\u653B\u51FB\u8303\u56F4\u5185\u7684\u89D2\u8272\u6210\u4E3A\u3010\u6740\u3011\u6216\u5EF6\u65F6\u9526\u56CA\u7684\u76EE\u6807\u65F6\uFF0C\u82E5\u4F60\u4E0D\u662F\u6B64\u724C\u7684\u4F7F\u7528\u8005\uFF0C\u4F60\u53EF\u9009\u62E9\u4E00\u9879\uFF1A\u2460\u5F03\u7F6E\u4F7F\u7528\u8005\u7684\u4E00\u5F20\u624B\u724C\uFF1B\u2461\u6478\u4E00\u5F20\u724C\u3002";
    }
    return lib.translate[`${skill}_info`];
  }
};
var dynamicTranslate_default = dynamicTranslates;
export {
  dynamicTranslate_default as default
};
