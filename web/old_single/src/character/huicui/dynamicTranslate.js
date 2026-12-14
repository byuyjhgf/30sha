import { lib, game, ui, get, ai, _status } from "noname";
const dynamicTranslates = {
  dcyanxi(player) {
    return lib.translate["dcyanxi_info"].replace(/零/, get.cnNumber(player.countMark("dcyanxi")));
  },
  dcboxuan(player) {
    if (player.storage.dcboxuan) {
      return lib.translate["dcboxuan_rewrite_info"];
    }
    return lib.translate["dcboxuan_info"];
  },
  cuijian(player) {
    return "\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u4EE5\u9009\u62E9\u4E00\u540D\u6709\u624B\u724C\u7684\u5176\u4ED6\u89D2\u8272\u3002\u82E5\u5176\u624B\u724C\u4E2D\u6709\u3010\u95EA\u3011\uFF0C\u5219\u5176\u5C06\u6240\u6709\u3010\u95EA\u3011\u548C\u9632\u5177\u724C\u4EA4\u7ED9\u4F60" + (player.hasMark("zhtongyuan_basic") ? "" : "\uFF0C\u7136\u540E\u4F60\u4EA4\u7ED9\u5176\u7B49\u91CF\u7684\u724C") + "\u3002" + (player.hasMark("zhtongyuan_trick") ? "\u82E5\u5176\u624B\u724C\u4E2D\u6CA1\u6709\u3010\u95EA\u3011\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\u3002" : "");
  },
  dunshi(player) {
    var info = player.storage.dunshi;
    var str = "\u6BCF\u56DE\u5408\u9650\u4E00\u6B21\u3002\u4F60\u53EF\u4EE5\u89C6\u4E3A\u4F7F\u7528\u6216\u6253\u51FA\u4E00\u5F20";
    var list = ["sha", "shan", "tao", "jiu"];
    for (var i of list) {
      var strx = "\u3010" + get.translation(i) + "\u3011";
      if (info && !info[0].includes(i)) {
        strx = '<span style="text-decoration:line-through;">' + strx + "</span>";
      }
      str += strx;
      if (i != "jiu") {
        str += "/";
      }
    }
    str += "\uFF0C\u7136\u540E\u5F53\u524D\u56DE\u5408\u89D2\u8272\u4E8E\u672C\u56DE\u5408\u5185\u4E0B\u4E00\u6B21\u9020\u6210\u4F24\u5BB3\u65F6\uFF0C\u4F60\u9009\u62E9\u4E24\u9879\uFF1A\u2488\u9632\u6B62\u6B64\u4F24\u5BB3\u3002\u7CFB\u7EDF\u4ECE\u6280\u80FD\u540D\u4E2D\u5305\u542B\u201C\u4EC1/\u4E49/\u793C/\u667A/\u4FE1\u201D\u5B57\u6837\u7684\u6280\u80FD\u4E2D\u968F\u673A\u9009\u62E9\u4E09\u4E2A\u5176\u672A\u62E5\u6709\u7684\u6280\u80FD\uFF0C\u7136\u540E\u4F60\u4EE4\u5F53\u524D\u56DE\u5408\u89D2\u8272\u83B7\u5F97\u5176\u4E2D\u4E00\u4E2A\u6280\u80FD\u3002\u2489\u4ECE\u3016\u9041\u4E16\u3017\u4E2D\u5220\u9664\u4F60\u672C\u6B21\u4F7F\u7528\u6216\u6253\u51FA\u7684\u724C\u5E76\u83B7\u5F97\u4E00\u4E2A\u201C\u5E2D\u201D\u3002\u248A\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u5E76\u6478X\u5F20\u724C\uFF08X\u4E3A\u4F60\u7684\u201C\u5E2D\u201D\u6570\uFF09\u3002";
    return str;
  },
  dcporui(player) {
    return "\u6BCF\u8F6E\u9650" + (player.hasMark("dcgonghu_basic") ? "\u4E24" : "\u4E00") + "\u6B21\u3002\u5176\u4ED6\u89D2\u8272\u7684\u7ED3\u675F\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u9009\u62E9\u53E6\u4E00\u540D\u4E8E\u6B64\u56DE\u5408\u5185\u5931\u53BB\u8FC7\u724C\u7684\u5176\u4ED6\u89D2\u8272\uFF0C\u4F60\u89C6\u4E3A\u5BF9\u5176\u4F9D\u6B21\u4F7F\u7528X+1\u5F20\u3010\u6740\u3011" + (player.hasMark("dcgonghu_damage") ? "" : "\uFF0C\u7136\u540E\u4F60\u4EA4\u7ED9\u5176X\u5F20\u624B\u724C") + "\uFF08X\u4E3A\u5176\u672C\u56DE\u5408\u5931\u53BB\u7684\u724C\u6570\u4E14\u81F3\u591A\u4E3A5\uFF09\u3002";
  },
  dcmanwang(player) {
    var num = 4 - player.countMark("dcmanwang");
    var str = "\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5F03\u7F6E\u4EFB\u610F\u5F20\u724C\u3002\u7136\u540E\u4F60\u4F9D\u6B21\u6267\u884C\u4EE5\u4E0B\u9009\u9879\u4E2D\u7684\u524D\u7B49\u91CF\u9879\uFF1A";
    var list = [`\u2488\u83B7\u5F97${get.poptip("dcpanqin")}\u3002`, "\u2489\u6478\u4E00\u5F20\u724C\u3002", "\u248A\u56DE\u590D1\u70B9\u4F53\u529B\u3002", `\u248B\u6478\u4E24\u5F20\u724C\u5E76\u5931\u53BB${get.poptip("dcpanqin")}\u3002`];
    for (var i = 0; i < 4; i++) {
      if (i == num) {
        str += '<span style="text-decoration: line-through;">';
      }
      str += list[i];
    }
    if (num < 4) {
      str += "</span>";
    }
    return str;
  },
  dcjianzhuan(player) {
    let str = "\u9501\u5B9A\u6280\u3002\u2460\u5F53\u4F60\u4E8E\u51FA\u724C\u9636\u6BB5\u4F7F\u7528\u724C\u65F6\uFF0C\u4F60\u9009\u62E9\u6B64\u9636\u6BB5\u672A\u6267\u884C\u8FC7\u7684\u4E00\u9879\u6267\u884C\uFF1A";
    const list = ["\u2488\u4EE4\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u5F03\u7F6EX\u5F20\u724C", "\uFF1B", "\u2489\u6478X\u5F20\u724C", "\uFF1B", "\u248A\u91CD\u94F8X\u5F20\u724C", "\uFF1B", "\u248B\u5F03\u7F6EX\u5F20\u724C"], info = get.info("dcjianzhuan").choices, storage = player.getStorage("dcjianzhuan");
    let choices = [];
    for (const k in info) {
      choices.push(k);
    }
    for (let i = 0; i < list.length; i++) {
      const j = i / 2, goon = Array.from({ length: list.length }).map((_, i2) => i2).includes(j);
      if (goon && storage.includes(choices[j])) {
        str += '<span style="text-decoration: line-through;">';
      }
      str += list[i];
      if (goon && storage.includes(choices[j])) {
        str += "</span>";
      }
    }
    return str + "\uFF08X\u4E3A\u6B64\u6280\u80FD\u4E8E\u672C\u9636\u6BB5\u7684\u53D1\u52A8\u6B21\u6570\uFF09\u3002\u2461\u51FA\u724C\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u82E5\u4F60\u672C\u9636\u6BB5\u6267\u884C\u8FC7\u3016\u6E10\u4E13\u2460\u3017\u7684\u6240\u6709\u9009\u9879\u4E14\u3016\u6E10\u4E13\u2460\u3017\u5269\u4F59\u9009\u9879\u6570\u5927\u4E8E1\uFF0C\u5219\u4F60\u968F\u673A\u79FB\u9664\u3016\u6E10\u4E13\u2460\u3017\u7684\u4E00\u9879\u3002";
  },
  dcpingzhi(player) {
    const bool = player.storage.dcpingzhi;
    let yang = "\u4F60\u5F03\u7F6E\u6B64\u724C\uFF0C\u7136\u540E\u5176\u89C6\u4E3A\u5BF9\u4F60\u4F7F\u7528\u4E00\u5F20\u3010\u706B\u653B\u3011\uFF0C\u82E5\u5176\u672A\u56E0\u6B64\u9020\u6210\u4F24\u5BB3\u5219\u6B64\u6280\u80FD\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7", yin = "\u7136\u540E\u5176\u4F7F\u7528\u6B64\u724C\uFF0C\u82E5\u6B64\u724C\u9020\u6210\u4F24\u5BB3\u5219\u6B64\u6280\u80FD\u89C6\u4E3A\u672A\u53D1\u52A8\u8FC7";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002\u51FA\u724C\u9636\u6BB5\u9650\u4E00\u6B21\uFF0C\u4F60\u53EF\u89C2\u770B\u4E00\u540D\u89D2\u8272\u7684\u624B\u724C\u5E76\u5C55\u793A\u5176\u4E2D\u4E00\u5F20\u724C\uFF0C", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  dcmurui: (player) => {
    let filters = [
      { key: "roundStart", text: "1\u3001\u6BCF\u8F6E\u5F00\u59CB\u65F6;" },
      { key: "phaseAfter", text: "2\u3001\u6709\u89D2\u8272\u6B7B\u4EA1\u7684\u56DE\u5408\u7ED3\u675F\u540E;" },
      { key: "phaseBegin", text: "3\u3001\u4F60\u7684\u56DE\u5408\u5F00\u59CB\u65F6\u3002" }
    ];
    let storage = player.getStorage("dcmurui_filter");
    let str = filters.filter((f) => !storage.includes(f.key)).map((f) => f.text).join("");
    return `\u4F60\u53EF\u4E8E\u4EE5\u4E0B\u65F6\u673A\u70B9\u4F7F\u7528\u4E00\u5F20\u724C:${str || "\u65E0\u65F6\u673A\u3002"}\u82E5\u6B64\u724C\u9020\u6210\u4E86\u4F24\u5BB3\uFF0C\u5219\u4F60\u6478\u4E24\u5F20\u724C\u5E76\u5220\u9664\u5BF9\u5E94\u9009\u9879\u3002`;
  }
};
var dynamicTranslate_default = dynamicTranslates;
export {
  dynamicTranslate_default as default
};
