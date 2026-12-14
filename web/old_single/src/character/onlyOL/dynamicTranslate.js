import { lib, game, ui, get, ai, _status } from "noname";
const dynamicTranslates = {
  olzhuohun(player, skill) {
    const bool = player.storage[skill];
    if (bool) {
      return `\u4F60\u7684\u56DE\u5408\u5185\uFF1A\u4F60\u7684\u3010\u95EA\u3011\u5747\u89C6\u4E3A\u3010\u6740\u3011\uFF1B\u4E00\u540D\u89D2\u8272\u7684\u52FE\u7389\u9996\u6B21\u53D8\u4E3A\u4E00\u4E2A\u989C\u8272\u540E\uFF0C\u4F60\u5C06\u624B\u724C\u6478\u81F3\u4F53\u529B\u4E0A\u9650\uFF0C\u5E76\u6267\u884C\u5BF9\u5E94\u6548\u679C\uFF1A\u7EFF\u8272\uFF0C\u5176\u672C\u56DE\u5408\u6478\u724C\u6539\u4E3A\u4ECE\u724C\u5806\u83B7\u5F97\u7B49\u91CF\u3010\u6740\u3011\uFF1B\u9EC4\u8272\uFF0C\u5176\u672C\u56DE\u5408\u975E\u9501\u5B9A\u6280\u5931\u6548\uFF1B\u7EA2\u8272\uFF0C\u82E5\u65E0\u89D2\u8272\u5904\u4E8E\u6FD2\u6B7B\u72B6\u6001\uFF0C\u5176\u5931\u53BB\u6240\u6709\u4F53\u529B\u3002`;
    }
    return lib.translate[skill + "_info"];
  },
  olsblixian(player) {
    let names = player.getStorage("olsblixian_names").map((name, i, arr) => `${i == arr.length - 1 ? "\u6216" : "\u3001"}\u3010${get.translation(name)}\u3011`).join("") || "";
    let triggers = player.getStorage("olsblixian_triggers").map((i) => get.translation(i)).join("\u3001") + "\u6216";
    if (triggers.length < 2) {
      triggers = "";
    }
    return `${triggers}\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u5C06\u4E00\u5F20\u724C\u5F53\u3010\u65E0\u4E2D\u751F\u6709\u3011${names}\u4F7F\u7528\u3002\u5F53\u4F60\u4EE5\u6B64\u6CD5\u4F7F\u7528\u8FC7\u4E09\u79CD\u4E0D\u540C\u724C\u540D\u7684\u9526\u56CA\u724C\u540E\uFF0C\u6B64\u6280\u80FD\u4E8E\u4F60\u7684\u7ED3\u675F\u9636\u6BB5\u4E5F\u53EF\u53D1\u52A8\u3002`;
  },
  olsbqianfu(player) {
    const bool = player.storage.olsbqianfu;
    let yang = "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u9ED1\u8272\u724C\u5F53\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u4F7F\u7528", yin = "\u4F60\u53EF\u4EE5\u5C06\u4E00\u5F20\u7EA2\u8272\u724C\u5F53\u3010\u706B\u653B\u3011\u4F7F\u7528";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = `\u8F6C\u6362\u6280\uFF0C\u51FA\u724C\u9636\u6BB5${player.hasSkill("olsbqianfu_remove") ? "\u5404\u9650\u4E00\u6B21" : ""}\uFF0C`, end = "\u3002\u7ED3\u7B97\u540E\uFF0C\u4F60\u53EF\u5C06\u56E0\u6B64\u5F03\u7F6E\u7684\u724C\u7F6E\u4E8E\u724C\u5806\u9876\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  olsbzhijue(player) {
    const bool = player.storage.olsbzhijue;
    let yang = "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u5C06\u724C\u5806\u9876\u7684\u4E00\u5F20\u724C\u5F53\u3010\u706B\u653B\u3011\u4F7F\u7528", yin = "\u5C06\u4E00\u79CD\u989C\u8272\u7684\u624B\u724C\u7F6E\u5165\u5F03\u724C\u5806\uFF08\u6BCF\u79CD\u989C\u8272\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\uFF09\uFF0C\u7136\u540E\u53EF\u89C6\u4E3A\u4F7F\u7528\u5176\u4E2D\u4E00\u5F20\u57FA\u672C\u724C\u6216\u666E\u901A\u9526\u56CA\u724C";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\uFF0C", end = "\u3002\u82E5\u4F60\u4EE5\u6B64\u6CD5\u672A\u9020\u6210\u4F24\u5BB3\uFF0C\u4F60\u4EE4\u3016\u77E5\u5929\u3017\u53EF\u89C1\u724C\u4E0E\u89C2\u770B\u724C\u6570-1\uFF08\u81F3\u5C11\u51CF\u81F31\uFF09\uFF0C\u7136\u540E\u4F60\u6478\u4E24\u5F20\u724C\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  olsbjinming(player) {
    let str = "\u56DE\u5408\u5F00\u59CB\u65F6\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u9879\uFF1A";
    for (let i of ["1.\u56DE\u590D\u8FC71\u70B9\u4F53\u529B\uFF1B", "2.\u5F03\u7F6E\u8FC7\u4E24\u5F20\u724C\uFF1B", "3.\u4F7F\u7528\u8FC7\u4E09\u79CD\u7C7B\u578B\u7684\u724C\uFF1B", "4.\u9020\u6210\u8FC74\u70B9\u4F24\u5BB3\u3002"]) {
      if (!player.getStorage("olsbjinming").includes(parseInt(i.slice(0, 1)))) {
        i = `<span style="text-decoration: line-through;">${i}</span>`;
      }
      str += i;
    }
    str += "\u7136\u540E\u672C\u56DE\u5408\u7ED3\u675F\u65F6\u4F60\u6478X\u5F20\u724C\uFF0C\u82E5\u672A\u6EE1\u8DB3\u9009\u62E9\u7684\u6761\u4EF6\uFF0C\u5219\u5220\u9664\u6B64\u9009\u9879\uFF08X\u4E3A\u4F60\u6700\u540E\u4E00\u6B21\u53D1\u52A8\u3016\u77DC\u540D\u3017\u9009\u62E9\u7684\u9009\u9879\u5E8F\u53F7\uFF09\u3002";
    return str;
  },
  old_oljiaozhao(player) {
    if (player.countMark("old_oldanxin")) {
      return lib.translate[`old_oljiaozhao_lv${player.countMark("old_oldanxin")}_info`];
    }
    return lib.translate["old_oljiaozhao_info"];
  },
  oljiaozhao(player) {
    if (player.countMark("oldanxin")) {
      return lib.translate[`oljiaozhao_lv${player.countMark("oldanxin")}_info`];
    }
    return lib.translate["oljiaozhao_info"];
  }
};
var dynamicTranslate_default = dynamicTranslates;
export {
  dynamicTranslate_default as default
};
