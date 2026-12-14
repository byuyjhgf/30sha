import { lib, game, ui, get, ai, _status } from "noname";
const dynamicTranslates = {
  xiangxue(player, skill) {
    const bool1 = player.storage.xiangxue1, bool2 = player.storage.xiangxue2;
    return `\u9501\u5B9A\u6280\uFF0C\u4F60\u6BCF\u4F7F\u7528${bool1 ? "\u4E00" : "\u4E24"}\u5F20${bool2 ? "" : "\u672A"}\u4F7F\u7528\u8FC7\u7684\u724C\u540D\u7684\u724C\uFF0C\u83B7\u5F97\u7B49\u91CF\u4E2A\u201C\u60D8\u201D\u6807\u8BB0\u5E76\u6478${bool1 ? "\u4E24" : "\u4E00"}\u5F20\u724C\uFF0C\u7136\u540E\u82E5\u201C\u60D8\u201D\u6570\u4E3A\uFF1A6\uFF0C\u4EA4\u6362\u4E0A\u6587\u4E2D\u7684\u4E24\u4E2A\u6570\u5B57\uFF1B9\uFF0C\u5220\u9664\u4E0A\u6587\u4E2D\u7684\u672A\uFF1B12\uFF0C\u5931\u53BB\u6B64\u6280\u80FD\u3002`;
  },
  oldianzan(player) {
    const targets = player.getStorage("oldianzan").filter((target) => target == null ? void 0 : target.isIn());
    let str = "\u5218\u7985";
    if (targets == null ? void 0 : targets.length) {
      str = targets.map((target) => get.rawName(target.name)).join("\u3001");
      if (targets.length > 1) {
        str += "\u4E2D\u7684\u4E00\u4EBA";
      }
    }
    return `\u70B9\u51FB\u6B64\u6280\u80FD\u4E3A${str}\u52A9\u529B\u3002`;
  },
  renneyan(player) {
    const bool = player.getStorage("renneyan", false);
    let yang = "\u5F03\u7F6E\u4E00\u5F20\u724C\u5E76\u4EE4\u6B64\u724C\u989D\u5916\u7ED3\u7B97\u4E00\u6B21\uFF0C\u5426\u5219\u6B64\u724C\u65E0\u6548", yin = "\u6B64\u724C\u65E0\u6B21\u6570\u9650\u5236";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\uFF0C\u4F60\u4F7F\u7528\u975E\u88C5\u5907\u724C\u65F6", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  dcjianxiong(player) {
    return "\u5F53\u4F60\u53D7\u5230\u4F24\u5BB3\u540E\uFF0C\u4F60\u53EF\u4EE5\u6478" + get.cnNumber(player.countMark("dcjianxiong") + 1) + "\u5F20\u724C\u5E76\u83B7\u5F97\u5BF9\u4F60\u9020\u6210\u4F24\u5BB3\u7684\u724C\uFF0C\u7136\u540E\u4F60\u4EE4\u6B64\u6280\u80FD\u6478\u724C\u6570+1\uFF08\u81F3\u591A\u4E3A5\uFF09\u3002";
  },
  dcbenxi(player) {
    const bool = player.storage.dcbenxi;
    let yang = "\u7CFB\u7EDF\u968F\u673A\u68C0\u7D22\u51FA\u4E00\u53E5\u8F6C\u6362\u4E3A\u62FC\u97F3\u540E\u5305\u542B\u201Cwu,yi\u201D\u7684\u6280\u80FD\u53F0\u8BCD\uFF0C\u7136\u540E\u4F60\u5FF5\u51FA\u6B64\u53F0\u8BCD", yin = "\u4F60\u83B7\u5F97\u4E0A\u6B21\u6240\u5FF5\u51FA\u7684\u53F0\u8BCD\u5BF9\u5E94\u7684\u6280\u80FD\u76F4\u5230\u4F60\u7684\u4E0B\u4E2A\u56DE\u5408\u5F00\u59CB\uFF1B\u82E5\u4F60\u5DF2\u62E5\u6709\u8BE5\u6280\u80FD\uFF0C\u5219\u6539\u4E3A\u5BF9\u5176\u4ED6\u89D2\u8272\u5404\u9020\u62101\u70B9\u4F24\u5BB3";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\uFF0C\u9501\u5B9A\u6280\u3002\u5F53\u4F60\u5931\u53BB\u624B\u724C\u540E\uFF0C", end = "\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  dcqixin(player) {
    const banned = player.storage.dcqixin_die;
    if (banned) {
      return '<span style="opacity:0.5">' + lib.translate.dcqixin_info + "</span>";
    }
    const bool = player.storage.dcqixin;
    let yang = "\u5973\uFF08\u66F9\u8282\uFF09", yin = "\u7537\uFF08\u5218\u534F\uFF09";
    if (bool) {
      yin = `<span class='bluetext'>${yin}</span>`;
    } else {
      yang = `<span class='firetext'>${yang}</span>`;
    }
    let start = "\u8F6C\u6362\u6280\u3002\u2460\u51FA\u724C\u9636\u6BB5\uFF0C\u4F60\u53EF\u4EE5\u5C06\u6027\u522B\u53D8\u66F4\u4E3A\uFF1A", end = "\u3002\u2461\u5F53\u4F60\u5373\u5C06\u6B7B\u4EA1\u65F6\uFF0C\u4F60\u53D6\u6D88\u4E4B\u5E76\u5C06\u6027\u522B\u53D8\u66F4\u4E3A\u3016\u9F50\u5FC3\u2460\u3017\u7684\u8F6C\u6362\u72B6\u6001\uFF0C\u5C06\u4F53\u529B\u8C03\u6574\u81F3\u6B64\u72B6\u6001\u7684\u4F53\u529B\uFF0C\u7136\u540E\u4F60\u672C\u5C40\u6E38\u620F\u4E0D\u80FD\u53D1\u52A8\u3016\u9F50\u5FC3\u3017\u3002";
    return `${start}\u9633\uFF1A${yang}\uFF1B\u9634\uFF1A${yin}${end}`;
  },
  olshouhun(player) {
    const storage = player.storage.olshouhun;
    const str = lib.translate.olshouhun_info;
    if (!storage) {
      return str;
    }
    const regex = /\[\d+\]/g;
    let match, result = str, index = 0;
    while ((match = regex.exec(str)) !== null) {
      if (index < storage.length) {
        result = result.replace(match[0], `[${storage[index]}]`);
      }
      index++;
    }
    return result;
  }
};
var dynamicTranslate_default = dynamicTranslates;
export {
  dynamicTranslate_default as default
};
