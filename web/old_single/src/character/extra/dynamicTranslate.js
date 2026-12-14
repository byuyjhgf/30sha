import { lib, game, ui, get, ai, _status } from "noname";
const dynamicTranslates = {
  nzry_longnu(player) {
    const bool = player.hasSkill("nzry_longnu_2") || player.storage.nzry_longnu;
    let yang = "\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u5E76\u6478\u7B49\u540C\u4E8E\u4F60\u635F\u5931\u4F53\u529B\u503C\u5F20\u724C\uFF0C\u7136\u540E\u672C\u56DE\u5408\u4F60\u7684\u7EA2\u8272\u624B\u724C\u5747\u89C6\u4E3A\u3010\u706B\u3010\u6740\u3011\u3011\uFF08\u65E0\u8DDD\u79BB\u9650\u5236\uFF09", yin = "\u4F60\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478\u7B49\u540C\u4E8E\u4F60\u4F53\u529B\u503C\u5F20\u724C\uFF0C\u7136\u540E\u672C\u56DE\u5408\u4F60\u7684\u9526\u56CA\u724C\u5747\u89C6\u4E3A\u3010\u96F7\u3010\u6740\u3011\u3011\uFF08\u65E0\u6B21\u6570\u9650\u5236\u4E14\u4E0D\u8BA1\u5165\u6B21\u6570\u9650\u5236\uFF09";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\uFF0C", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  }
};
var dynamicTranslate_default = dynamicTranslates;
export {
  dynamicTranslate_default as default
};
