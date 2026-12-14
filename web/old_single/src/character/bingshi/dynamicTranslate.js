import { lib, game, ui, get, ai, _status } from "noname";
const dynamicTranslates = {
  potchiyun(player, skill) {
    let s1 = player.storage[skill + "1"], s2 = player.storage[skill + "2"], t1 = "1.\u5C55\u793A\u6240\u6709\u4E0E\u8FD9\u4E9B\u724C\u989C\u8272\u76F8\u540C\u7684\u624B\u724C\uFF0C\u4F60\u5BF9\u5176\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\uFF1B", t2 = "2.\u4F60\u6478\u4E24\u5F20\u724C\uFF0C\u5176\u8FDB\u5165\u8FDE\u73AF\u72B6\u6001";
    if (s1) {
      t1 = `<span style="text-decoration: line-through;">${t1}</span>`;
    }
    if (s2) {
      t2 = `<span style="text-decoration: line-through;">${t2}</span>`;
    }
    return `\u4F60\u6BCF\u9636\u6BB5\u9996\u6B21\u83B7\u5F97\u724C\u540E\uFF0C\u53EF\u4EA4\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\u4EFB\u610F\u5F20\u624B\u724C\uFF0C\u5176\u9009\u62E9\u4E00\u9879\uFF1A${t1}${t2}\u3002`;
  },
  potyanhui(player, skill) {
    let s1 = player.storage[skill + "1"], s2 = player.storage[skill + "2"], t1 = "1.\u5BF9\u4E00\u540D\u56E0\u6B64\u5F03\u7F6E\u8FC7\u724C\u7684\u89D2\u8272\u9020\u62101\u70B9\u706B\u7130\u4F24\u5BB3\uFF1B", t2 = "2.\u6478X\u5F20\u724C\uFF08X\u4E3A\u672C\u56DE\u5408\u5C55\u793A\u8FC7\u724C\u7684\u89D2\u8272\u6570\uFF09";
    if (s1) {
      t1 = `<span style="text-decoration: line-through;">${t1}</span>`;
    }
    if (s2) {
      t2 = `<span style="text-decoration: line-through;">${t2}</span>`;
    }
    return `\u4F60\u4F7F\u7528\u724C\u6307\u5B9A\u76EE\u6807\u540E\uFF0C\u53EF\u5C55\u793A\u4E00\u540D\u76EE\u6807\u89D2\u8272\u7684\u4E00\u5F20\u624B\u724C\uFF0C\u82E5\u6B64\u724C\u672C\u56DE\u5408\u5DF2\u88AB\u5C55\u793A\u8FC7\uFF0C\u4F60\u5F03\u7F6E\u4E4B\u3002\u6B64\u9636\u6BB5\u7ED3\u675F\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A${t1}${t2}\u3002`;
  },
  potfentao(player, skill) {
    let s1 = player.storage[skill + "1"], s2 = player.storage[skill + "2"], t1 = "1.\u6B64\u6B21\u4F20\u5BFC\u4E2D\u7684\u4F24\u5BB3+1\uFF1B", t2 = "2.\u5F03\u7F6E\u4E00\u534A\u724C\uFF08\u5411\u4E0A\u53D6\u6574\uFF09\uFF0C\u6B64\u4F24\u5BB3\u7ED3\u7B97\u540E\u5176\u8FDB\u5165\u8FDE\u73AF\u72B6\u6001";
    if (s1) {
      t1 = `<span style="text-decoration: line-through;">${t1}</span>`;
    }
    if (s2) {
      t2 = `<span style="text-decoration: line-through;">${t2}</span>`;
    }
    return `\u9501\u5B9A\u6280\uFF0C\u6709\u8FDE\u73AF\u72B6\u6001\u7684\u5176\u4ED6\u89D2\u8272\u53D7\u5230\u706B\u7130\u4F24\u5BB3\u65F6\uFF0C\u5176\u9009\u62E9\u4E00\u9879\uFF1A${t1}${t2}\u3002`;
  },
  mbkechang(player, skill) {
    if (player.getStorage(skill, false)) {
      return lib.translate[`${skill}_rewrite_info`];
    }
    return lib.translate[`${skill}_info`];
  },
  potkuanggu(player) {
    if (player.getStorage("potkuanggu", 0)) {
      return lib.translate["potkuanggu_pot_weiyan_achieve_info"];
    }
    return lib.translate["potkuanggu_info"];
  },
  pothanzhan(player) {
    let str = lib.translate.pothanzhan_info;
    if (!player.storage.pothanzhan) {
      return str;
    }
    return str.replace(
      "X\u4E3A\u5404\u81EA\u4F53\u529B\u4E0A\u9650",
      "X\u4E3A" + {
        hp: "\u5404\u81EA\u4F53\u529B\u503C",
        damagedHp: "\u5404\u81EA\u635F\u5931\u4F53\u529B\u503C",
        countplayer: "\u573A\u4E0A\u5B58\u6D3B\u89D2\u8272\u6570"
      }[player.storage.pothanzhan]
    );
  },
  potzhanlie(player) {
    let str = lib.translate.potzhanlie_info;
    if (!player.storage.potzhanlie) {
      return str;
    }
    return str.replace(
      "X\u4E3A\u4F60\u7684\u653B\u51FB\u8303\u56F4",
      "X\u4E3A" + {
        hp: "\u4F60\u7684\u4F53\u529B\u503C",
        damagedHp: "\u4F60\u7684\u635F\u5931\u4F53\u529B\u503C",
        countplayer: "\u573A\u4E0A\u5B58\u6D3B\u89D2\u8272\u6570"
      }[player.storage.potzhanlie]
    );
  }
};
var dynamicTranslate_default = dynamicTranslates;
export {
  dynamicTranslate_default as default
};
