var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var _inited, _poptip, _customPoptip, _inited2;
import "../../noname.js";
import { lib } from "./index.js";
import { get } from "../get/index.js";
import { game } from "../game/index.js";
const _poptipMap = /* @__PURE__ */ new Map([
  ["rule_hujia", { name: "\u62A4\u7532", info: "\u548C\u4F53\u529B\u7C7B\u4F3C\uFF0C\u6BCF\u70B9\u62A4\u7532\u53EF\u62B5\u63211\u70B9\u4F24\u5BB3\uFF0C\u4F46\u4E0D\u5F71\u54CD\u624B\u724C\u4E0A\u9650\u3002" }],
  ["rule_suicong", { name: "\u968F\u4ECE", info: "\u901A\u8FC7\u6280\u80FD\u83B7\u5F97\uFF0C\u62E5\u6709\u72EC\u7ACB\u7684\u6280\u80FD\u3001\u624B\u724C\u533A\u548C\u88C5\u5907\u533A\uFF08\u5171\u4EAB\u5224\u5B9A\u533A\uFF09\uFF0C\u51FA\u573A\u65F6\u66FF\u4EE3\u4E3B\u6B66\u5C06\u7684\u4F4D\u7F6E\uFF1B\u968F\u4ECE\u6B7B\u4EA1\u65F6\u81EA\u52A8\u5207\u6362\u56DE\u4E3B\u6B66\u5C06\u3002" }],
  ["rule_faxian", { name: "\u53D1\u73B0", info: "\u4ECE\u4E09\u5F20\u968F\u673A\u4EAE\u51FA\u7684\u724C\u4E2D\u9009\u62E9\u4E00\u5F20\uFF0C\u82E5\u65E0\u7279\u6B8A\u8BF4\u660E\uFF0C\u5219\u83B7\u5F97\u6B64\u724C\u3002" }],
  ["rule_xunengji", { name: "\u84C4\u80FD\u6280", info: "\u53D1\u52A8\u65F6\u53EF\u4EE5\u589E\u5927<span class='yellowtext'>\u9EC4\u8272</span>\u7684\u6570\u5B57\u3002\u82E5\u5982\u6B64\u505A\uFF0C<span class='firetext'>\u7EA2\u8272</span>\u6570\u5B57\u4E8E\u6280\u80FD\u7684\u7ED3\u7B97\u8FC7\u7A0B\u4E2D\u6539\u4E3A\u539F\u6765\u7684\u4E24\u500D\u3002" }],
  ["rule_zhinang", { name: "\u667A\u56CA", info: "\u65E0\u540D\u6740\u9ED8\u8BA4\u4E3A\u3010\u8FC7\u6CB3\u62C6\u6865\u3011\u3010\u65E0\u61C8\u53EF\u51FB\u3011\u3010\u65E0\u4E2D\u751F\u6709\u3011\u3010\u6D1E\u70DB\u5148\u673A\u3011\u3002\u724C\u5806\u4E2D\u6CA1\u6709\u7684\u667A\u56CA\u724C\u4F1A\u88AB\u8FC7\u6EE4\u3002\u53EF\u5728\u5361\u724C\u8BBE\u7F6E\u4E2D\u81EA\u884C\u589E\u51CF\u3002\u82E5\u6CA1\u6709\u53EF\u7528\u7684\u667A\u56CA\uFF0C\u5219\u6539\u4E3A\u968F\u673A\u9009\u53D6\u7684\u4E09\u79CD\u9526\u56CA\u724C\u7684\u724C\u540D\u3002" }],
  ["rule_renku", { name: "\u4EC1\u5E93", info: "\u90E8\u5206\u6B66\u5C06\u4F7F\u7528\u7684\u6E38\u620F\u5916\u5171\u901A\u533A\u57DF\u3002\u81F3\u591A\u5305\u542B\u516D\u5F20\u724C\u3002\u5F53\u6709\u65B0\u724C\u6CE8\u5165\u540E\uFF0C\u82E5\u724C\u6570\u8D85\u8FC7\u4E0A\u9650\uFF0C\u5219\u5C06\u6700\u65E9\u8FDB\u5165\u4EC1\u5E93\u7684\u6EA2\u51FA\u724C\u7F6E\u5165\u5F03\u724C\u5806\u3002" }],
  ["rule_chihengji", { name: "\u6301\u6052\u6280", info: "\u62E5\u6709\u6B64\u6807\u7B7E\u7684\u6280\u80FD\u4E0D\u4F1A\u88AB\u5176\u4ED6\u6280\u80FD\u65E0\u6548\u3002" }],
  ["rule_chengshi", { name: "\u4E58\u52BF", info: "\u4E58\u52BF\u662F\u4E00\u79CD\u7279\u6B8A\u7684\u9644\u52A0\u6548\u679C\uFF0C\u5728\u6280\u80FD\u7684\u591A\u5206\u652F\u6548\u679C\u4E2D\uFF0C\u82E5\u6EE1\u8DB3\u4E86\u6240\u6709\u5176\u4ED6\u9009\u9879\u7684\u89E6\u53D1\u6761\u4EF6\uFF0C\u4F60\u5728\u5C1D\u8BD5\u6267\u884C\u8FD9\u4E9B\u9009\u9879\u540E\u89E6\u53D1\u201C\u4E58\u52BF\u201D\u6548\u679C\u3002" }],
  ["rule_beishui", { name: "\u80CC\u6C34", info: "\u80CC\u6C34\u662F\u4E00\u79CD\u7279\u6B8A\u7684\u9009\u9879\u3002\u53D1\u52A8\u6280\u80FD\u65F6\uFF0C\u82E5\u65E0\u6CD5\u6267\u884C\u80CC\u6C34\u7684\u540E\u679C\uFF0C\u5219\u65E0\u6CD5\u9009\u62E9\u80CC\u6C34\u3002\u9009\u62E9\u80CC\u6C34\u65F6\uFF0C\u53EF\u5C06\u8BE5\u6280\u80FD\u7684\u5176\u4F59\u9009\u9879\u4F9D\u6B21\u6267\u884C\uFF0C\u518D\u6267\u884C\u80CC\u6C34\u7684\u540E\u679C\u3002" }],
  ["rule_zhengsu", { name: "\u6574\u8083", info: "\u6280\u80FD\u53D1\u52A8\u8005\u4ECE\u64C2\u8FDB\u3001\u53D8\u9635\u3001\u9E23\u6B62\u4E2D\u9009\u62E9\u4E00\u9879\u4EE4\u76EE\u6807\u6267\u884C\uFF0C\u82E5\u5176\u4E8E\u5176\u56DE\u5408\u5F03\u724C\u9636\u6BB5\u7ED3\u675F\u540E\u672A\u6574\u8083\u5931\u8D25\uFF0C\u5219\u83B7\u5F97\u201C\u6574\u8083\u5956\u52B1\u201D\u3002<br><li>\u6574\u8083\u5956\u52B1\uFF1A\u9009\u62E9\u4E00\u9879\uFF1A1. \u6478\u4E24\u5F20\u724C\uFF1B2.\u56DE\u590D1\u70B9\u4F53\u529B\u3002<br><li>\u64C2\u8FDB\uFF1A\u51FA\u724C\u9636\u6BB5\u5185\uFF0C\u4F7F\u7528\u8FC7\u81F3\u5C11\u4E09\u5F20\u724C\uFF0C\u4E14\u8FD9\u4E9B\u724C\u7684\u70B9\u6570\u5747\u4E25\u683C\u9012\u589E\u3002<br><li>\u53D8\u9635\uFF1A\u51FA\u724C\u9636\u6BB5\u5185\uFF0C\u4F7F\u7528\u8FC7\u81F3\u5C11\u4E24\u5F20\u724C\uFF0C\u4E14\u8FD9\u4E9B\u724C\u7684\u82B1\u8272\u5747\u76F8\u540C\u3002<br><li>\u9E23\u6B62\uFF1A\u5F03\u724C\u9636\u6BB5\u5185\uFF0C\u5F03\u7F6E\u8FC7\u81F3\u5C11\u4E24\u5F20\u724C\uFF0C\u4E14\u8FD9\u4E9B\u724C\u7684\u82B1\u8272\u5747\u4E0D\u76F8\u540C\u3002" }],
  ["rule_xieli", { name: "\u534F\u529B", info: "\u6280\u80FD\u53D1\u52A8\u8005\u4ECE\u540C\u4EC7\u3001\u5E76\u8FDB\u3001\u758F\u8D22\u3001\u52E0\u529B\u4E2D\u9009\u62E9\u4E00\u9879\uFF0C\u7136\u540E\u76F4\u5230\u6280\u80FD\u65F6\u673A\u7ED3\u675F\uFF0C\u82E5\u4F60\u4E0E\u9009\u62E9\u7684\u89D2\u8272\u5747\u5B8C\u6210\u4E86\u201C\u534F\u529B\u201D\uFF0C\u6839\u636E\u6280\u80FD\u6267\u884C\u534F\u529B\u5956\u52B1\u3002<br><li>\u540C\u4EC7\uFF1A\u4F60\u4E0E\u5176\u9020\u6210\u7684\u4F24\u5BB3\u503C\u4E4B\u548C\u4E0D\u5C0F\u4E8E4\u3002<br><li>\u5E76\u8FDB\uFF1A\u4F60\u4E0E\u5176\u603B\u8BA1\u6478\u8FC7\u81F3\u5C118\u5F20\u724C\u3002<br><li>\u758F\u8D22\uFF1A\u4F60\u4E0E\u5176\u5F03\u7F6E\u7684\u724C\u4E2D\u5305\u542B4\u79CD\u82B1\u8272\u3002<br><li>\u52E0\u529B\uFF1A\u4F60\u4E0E\u5176\u4F7F\u7528\u6216\u6253\u51FA\u7684\u724C\u4E2D\u5305\u542B4\u79CD\u82B1\u8272\u3002" }],
  ["rule_rumo", { name: "\u5165\u9B54", info: "\u6BCF\u5C40\u6E38\u620F\u9650\u4E00\u6B21\uFF0C\u5F53\u4F60\u6EE1\u8DB3\u6761\u4EF6\u540E\uFF0C\u53EF\u5165\u9B54\u3002\u5165\u9B54\u540E\uFF0C\u6BCF\u8F6E\u7ED3\u675F\u65F6\uFF0C\u82E5\u672C\u8F6E\u4F60\u672A\u9020\u6210\u8FC7\u4F24\u5BB3\uFF0C\u4F60\u5931\u53BB1\u70B9\u4F53\u529B\u3002" }],
  ["rule_bianshenji", { name: "\u53D8\u8EAB\u6280", info: `\u5F53\u4F60\u6EE1\u8DB3\u6280\u80FD\u63CF\u8FF0\u7684\u6761\u4EF6\u65F6\uFF0C\u4F60\u83B7\u5F97\u5BF9\u5E94\u6307\u793A\u7269\u3002\u5F53\u8BE5\u6307\u793A\u7269\u8FBE\u5230\u4E0A\u9650\u65F6\uFF0C\u4F60\u53EF\u4EE5\u5728\u5BF9\u5E94\u7684\u65F6\u95F4\u70B9\u8FDB\u5165\u53D8\u8EAB\u72B6\u6001\uFF1B\u5F53\u8BE5\u6307\u793A\u7269\u6D88\u8017\u81F30\u65F6\uFF0C\u4F60\u9000\u51FA\u53D8\u8EAB\u72B6\u6001\u3002` }],
  ["rule_bianshen", { name: "\u53D8\u8EAB", info: "\u8FDB\u5165\u53D8\u8EAB\u72B6\u6001\u65F6\uFF0C\u5F03\u7F6E\u5224\u5B9A\u533A\u91CC\u7684\u6240\u6709\u724C\u3002\u53D8\u8EAB\u72B6\u6001\u4E0B\u66FF\u6362\u6B66\u5C06\u724C\uFF0C\u4E24\u5F20\u6B66\u5C06\u724C\u8840\u91CF\u5355\u72EC\u8BA1\u7B97" }],
  ["rule_shifa", { name: "\u65BD\u6CD5", info: "\u82E5\u6280\u80FD\u7684\u62E5\u6709\u8005\u672A\u62E5\u6709\u7B49\u5F85\u6267\u884C\u7684\u540C\u540D\u201C\u65BD\u6CD5\u201D\u6548\u679C\uFF0C\u5219\u5176\u53EF\u4EE5\u53D1\u52A8\u201C\u65BD\u6CD5\u201D\u6280\u80FD\u3002\u5176\u987B\u9009\u62E9\u58F0\u660E\u4E00\u4E2A\u6570\u5B57X\uFF08X\u2208[1, 3]\uFF09\uFF0C\u5728\u6B64\u4E4B\u540E\u7684\u7B2CX\u4E2A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u5176\u6267\u884C\u201C\u65BD\u6CD5\u201D\u6548\u679C\uFF0C\u4E14\u6548\u679C\u4E2D\u7684\u6570\u5B57X\u89C6\u4E3A\u4E0E\u6280\u80FD\u53D1\u52A8\u8005\u58F0\u660E\u7684X\u76F8\u540C\u3002" }],
  ["rule_gongtongpindian", { name: "\u5171\u540C\u62FC\u70B9", info: "\u4E00\u79CD\u7279\u6B8A\u7684\u62FC\u70B9\u7ED3\u7B97\u3002\u53D1\u8D77\u8005\u4E0E\u88AB\u6307\u5B9A\u7684\u62FC\u70B9\u76EE\u6807\u540C\u65F6\u4EAE\u51FA\u62FC\u70B9\u724C\uFF0C\u8FDB\u884C\u4E00\u6B21\u7ED3\u7B97\uFF1A\u5176\u4E2D\u62FC\u70B9\u724C\u70B9\u6570\u552F\u4E00\u6700\u5927\u7684\u89D2\u8272\u8D62\uFF0C\u5176\u4ED6\u89D2\u8272\u5747\u6CA1\u8D62\uFF1B\u82E5\u6CA1\u6709\u70B9\u6570\u552F\u4E00\u6700\u5927\u7684\u62FC\u70B9\u724C\uFF0C\u5219\u6240\u6709\u89D2\u8272\u62FC\u70B9\u5747\u6CA1\u8D62\u3002" }],
  ["rule_qiangling", { name: "\u5F3A\u4EE4", info: "\u82E5\u4E00\u540D\u89D2\u8272\u62E5\u6709\u5E26\u6709\u201C\u5F3A\u4EE4\u201D\u7684\u6280\u80FD\uFF0C\u5219\u8BE5\u6280\u80FD\u7684\u53D1\u52A8\u65F6\u673A\u4E3A\u201C\u51FA\u724C\u9636\u6BB5\u5F00\u59CB\u65F6\u201D\u3002\u82E5\u6280\u80FD\u62E5\u6709\u8005\u53D1\u52A8\u8BE5\u6280\u80FD\uFF0C\u5176\u987B\u53D1\u5E03\u201C\u5F3A\u4EE4\u201D\u7ED9\u4E00\u540D\u5176\u4ED6\u89D2\u8272\uFF0C\u5E76\u5728\u5BF9\u5E94\u6280\u80FD\u7684\u65F6\u95F4\u8282\u70B9\u52A0\u4EE5\u5224\u65AD\u76EE\u6807\u89D2\u8272\u662F\u5426\u6210\u529F\u5B8C\u6210\u8BE5\u5F3A\u4EE4\u6240\u8981\u6C42\u7684\u4EFB\u52A1\u6761\u4EF6\u3002\u6210\u529F\u6216\u5931\u8D25\u5219\u4F1A\u6839\u636E\u6280\u80FD\u6548\u679C\u6267\u884C\u4E0D\u540C\u7ED3\u7B97\u6D41\u7A0B\u3002" }],
  ["rule_cuijian", { name: "\u6467\u575A", info: "\u82E5\u4E00\u540D\u89D2\u8272\u62E5\u6709\u5E26\u6709\u201C\u6467\u575A\u201D\u7684\u6280\u80FD\uFF0C\u5219\u8BE5\u6280\u80FD\u7684\u53D1\u52A8\u65F6\u673A\u4E3A\u201C\u5F53\u4F60\u4F7F\u7528\u4F24\u5BB3\u724C\u6307\u5B9A\u7B2C\u4E00\u4E2A\u76EE\u6807\u540E\u201D\u3002\u4F60\u53EF\u4EE5\u5BF9\u5176\u4E2D\u4E00\u4E2A\u76EE\u6807\u53D1\u52A8\u201C\u6467\u575A\u201D\u6280\u80FD\uFF0C\u7136\u540E\u6267\u884C\u540E\u7EED\u6548\u679C\u3002\u5176\u4E2D\uFF0C\u540E\u7EED\u6548\u679C\u91CC\u7684X\u7B49\u4E8E\u8BE5\u76EE\u6807\u7684\u975Echarlotte\u6280\u80FD\u7684\u6570\u91CF\u3002" }],
  ["rule_wangxing", { name: "\u5984\u884C", info: "\u4E00\u79CD\u7279\u6B8A\u7684\u9009\u9879\u3002\u82E5\u4E00\u540D\u89D2\u8272\u62E5\u6709\u5E26\u6709\u201C\u5984\u884C\u201D\u7684\u6280\u80FD\uFF0C\u5219\u8BE5\u6280\u80FD\u89E6\u53D1\u65F6\uFF0C\u4F60\u987B\u9009\u62E9\u58F0\u660E\u4E00\u4E2A\u6570\u5B57X\uFF08X\u2208{1,2,3,4}\uFF09\uFF0C\u6280\u80FD\u540E\u7EED\u4E2D\u7684X\u5373\u4E3A\u4F60\u9009\u62E9\u7684\u6570\u5B57\u3002\u9009\u62E9\u5B8C\u6BD5\u540E\uFF0C\u4F60\u83B7\u5F97\u5982\u4E0B\u6548\u679C\uFF1A\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u4F60\u9009\u62E9\u4E00\u9879\uFF1A1.\u5F03\u7F6EX\u5F20\u724C\uFF1B2.\u51CF1\u70B9\u4F53\u529B\u4E0A\u9650\u3002" }],
  ["rule_boji", { name: "\u640F\u51FB", info: "\u82E5\u4E00\u540D\u89D2\u8272\u62E5\u6709\u5E26\u6709\u201C\u640F\u51FB\u201D\u7684\u6280\u80FD\uFF0C\u5219\u5F53\u8BE5\u640F\u51FB\u6280\u80FD\u89E6\u53D1\u65F6\uFF0C\u82E5\u672C\u6B21\u6280\u80FD\u7684\u76EE\u6807\u89D2\u8272\u5728\u4F60\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u4E14\u4F60\u5728\u5176\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u5219\u4F60\u6267\u884C\u6280\u80FD\u4E3B\u4F53\u6548\u679C\u65F6\uFF0C\u540C\u65F6\u989D\u5916\u6267\u884C\u201C\u640F\u51FB\u201D\u540E\u7684\u989D\u5916\u6548\u679C\u3002" }],
  ["rule_youji", { name: "\u6E38\u51FB", info: "\u82E5\u4E00\u540D\u89D2\u8272\u62E5\u6709\u5E26\u6709\u201C\u6E38\u51FB\u201D\u7684\u6280\u80FD\uFF0C\u5219\u5F53\u8BE5\u6E38\u51FB\u6280\u80FD\u6267\u884C\u81F3\u201C\u6E38\u51FB\u201D\u5904\u65F6\uFF0C\u82E5\u672C\u6B21\u6280\u80FD\u7684\u76EE\u6807\u89D2\u8272\u5728\u4F60\u7684\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u4E14\u4F60\u4E0D\u5728\u5176\u653B\u51FB\u8303\u56F4\u5185\uFF0C\u5219\u4F60\u53EF\u4EE5\u6267\u884C\u201C\u6E38\u51FB\u201D\u540E\u7684\u989D\u5916\u6548\u679C\u3002" }],
  ["rule_jiang", { name: "\u6FC0\u6602", info: "\u4E00\u540D\u89D2\u8272\u53D1\u52A8\u201C\u6602\u626C\u6280\u201D\u6807\u7B7E\u6280\u80FD\u540E\uFF0C\u6B64\u6280\u80FD\u5931\u6548\uFF0C\u76F4\u81F3\u4ECE\u6B64\u523B\u81F3\u6EE1\u8DB3\u6B64\u6280\u80FD\u201C\u6FC0\u6602\u201D\u6761\u4EF6\u540E\u3002" }],
  ["rule_lizhan", { name: "\u5386\u6218", info: "\u4E00\u540D\u89D2\u8272\u7684\u56DE\u5408\u7ED3\u675F\u65F6\uFF0C\u82E5\u672C\u56DE\u5408\u53D1\u52A8\u8FC7\u62E5\u6709\u5386\u6218\u6548\u679C\u7684\u6280\u80FD\uFF0C\u5219\u5BF9\u6B64\u6280\u80FD\u6548\u679C\u7684\u8FDB\u884C\u7B49\u540C\u4E8E\u53D1\u52A8\u6B21\u6570\u7684\u6C38\u4E45\u53EF\u53E0\u52A0\u5F0F\u5347\u7EA7\u6216\u4FEE\u6539\u3002" }],
  ["rule_tongxin", { name: "\u540C\u5FC3", info: "\u82E5\u6280\u80FD\u62E5\u6709\u540C\u5FC3\u6548\u679C\uFF0C\u5219\u62E5\u6709\u8BE5\u6280\u80FD\u7684\u89D2\u8272\u53EF\u5728\u56DE\u5408\u5F00\u59CB\u65F6\u4E0E\u5176\u4ED6\u89D2\u8272\u540C\u5FC3\u76F4\u5230\u81EA\u5DF1\u4E0B\u56DE\u5408\u5F00\u59CB\uFF08\u9ED8\u8BA4\u4E3A\u9009\u62E9\u4E00\u540D\u89D2\u8272\u540C\u5FC3\uFF09\uFF0C\u9009\u62E9\u7684\u89D2\u8272\u79F0\u4E3A\u201C\u540C\u5FC3\u89D2\u8272\u201D\u3002\u62E5\u6709\u540C\u5FC3\u6548\u679C\u7684\u6280\u80FD\u53D1\u52A8\u540E\uFF0C\u6280\u80FD\u53D1\u52A8\u8005\u5148\u6267\u884C\u540C\u5FC3\u6548\u679C\u3002\u7136\u540E\u82E5\u6709\u4E0E\u5176\u540C\u5FC3\u7684\u89D2\u8272\uFF0C\u8FD9\u4E9B\u89D2\u8272\u4E5F\u4F9D\u6B21\u6267\u884C\u540C\u5FC3\u6548\u679C\u3002" }],
  ["sxrm_connect", { name: "\u8FDE\u63A5", info: `\u4E00\u79CD\u5BF9\u624B\u724C\u7684\u52A8\u4F5C\uFF1A<br><li>\u88AB\u8FDE\u63A5\u7684\u624B\u724C\u5BF9\u6240\u6709\u89D2\u8272\u53EF\u89C1<br><li>\u4E00\u540D\u89D2\u8272\u56E0\u4E3A\u4F7F\u7528\u3001\u6253\u51FA\u3001\u5F03\u7F6E\u800C\u5931\u53BB\u8FDE\u63A5\u724C\u65F6\uFF0C\u6240\u6709\u89D2\u8272\u4F9D\u6B21\u5F03\u7F6E\u88AB\u8FDE\u63A5\u7684\u624B\u724C\uFF08\u4E0D\u53EF\u5D4C\u5957\uFF09<br><li>\u4E00\u5F20\u8FDE\u63A5\u724C\u518D\u6B21\u88AB\u8FDE\u63A5\u6216\u79BB\u5F00\u624B\u724C\u533A\u65F6\uFF0C\u91CD\u7F6E\u4E3A\u6B63\u5E38\u72B6\u6001` }],
  ["sxrm_compare", { name: "\u5EF6\u65F6\u62FC\u70B9", info: "\u62FC\u70B9\u7684\u5B50\u7C7B\uFF0C\u62FC\u70B9\u7ED3\u675F\u540E\u4E0D\u4F1A\u7ACB\u523B\u516C\u5E03\u7ED3\u679C\uFF0C\u6539\u4E3A\u5C06\u4E24\u5F20\u62FC\u70B9\u724C\u6263\u7F6E\u5E76\u79FB\u51FA\u6E38\u620F\uFF1B\u6EE1\u8DB3\u4E00\u5B9A\u6761\u4EF6\u65F6\u516C\u5F00\u7ED3\u679C\uFF0C\u6B64\u56DE\u5408\u7ED3\u675F\u540E\uFF0C\u82E5\u4ECD\u672A\u6EE1\u8DB3\u516C\u5F00\u6761\u4EF6\uFF0C\u5C06\u6E38\u620F\u5916\u7684\u62FC\u70B9\u724C\u79FB\u56DE\u5F03\u724C\u5806\uFF0C\u5E76\u4E14\u4E0D\u518D\u6267\u884C\u62FC\u70B9\u7684\u540E\u7EED\u6548\u679C\u3002" }],
  ["sxrm_qidingSkill", { name: "\u5951\u5B9A\u6280", info: "\u4E00\u79CD\u6280\u80FD\u6807\u7B7E\u3002\u53D1\u52A8\u4E00\u6B21\u540E\uFF0C\u6B64\u6280\u80FD\u201C\u5951\u5B9A\u6280\u201D\u7684\u6807\u7B7E\u6539\u4E3A\u201C\u9501\u5B9A\u6280\u201D\u5E76\u5220\u9664\u6280\u80FD\u63CF\u8FF0\u4E2D\u7684\u201C\u53EF\u4EE5\u201D\u3002" }],
  ["rule_mamba", { name: "\u7262\u5927", info: "Man! What can I say? Mamba out!" }]
]);
class PoptipManager {
  constructor() {
    __privateAdd(this, _inited, false);
    __privateAdd(this, _poptip, {});
    __privateAdd(this, _customPoptip, /* @__PURE__ */ new Map());
    __publicField(this, "createDialog", /* @__PURE__ */ new Map([
      [
        "cardDialog",
        (dialog, poptip) => {
          dialog.addSmall([[poptip], "vcard"]);
          const node = dialog.buttons[0];
          get.nodeintro(node, null, null, dialog);
          return dialog;
        }
      ],
      [
        "characterDialog",
        (dialog, poptip) => {
          const name = poptip.startsWith("character_") ? poptip.slice(10) : poptip;
          if (name.startsWith("characterx_")) {
            dialog.addSmall([[name.slice(11)], "character"]);
          } else {
            dialog.addSmall([[name], "character"]);
            const node = dialog.buttons[0];
            get.nodeintro(node, null, null, dialog);
          }
          return dialog;
        }
      ]
    ]));
    __privateGet(this, _poptip)["rule"] = {
      idList: Array.from(_poptipMap.keys())
    };
    __privateGet(this, _poptip)["card"] = {
      get idList() {
        return Object.keys(lib.card);
      }
    };
    __privateGet(this, _poptip)["skill"] = {
      get idList() {
        return Object.keys(lib.skill);
      }
    };
    __privateGet(this, _poptip)["character"] = {
      idList: []
    };
  }
  init() {
    if (__privateGet(this, _inited)) {
      return;
    }
    __privateSet(this, _inited, true);
    window.customElements.define("noname-poptip", HTMLPoptipElement);
    _poptipMap.forEach((value, key) => {
      lib.translate[key] = value.name;
      lib.translate[key + "_info"] = value.info;
    });
  }
  /**
   * 获取指定类别所有具有id的poptip id
   * 目前的类别有：rule
   * @param {string} type
   * @returns {string[]}
   */
  getIdList(type) {
    if (!__privateGet(this, _poptip)[type]) {
      return [];
    }
    return __privateGet(this, _poptip)[type].idList.filter((i) => !__privateGet(this, _customPoptip).has(i));
  }
  /**
   * @overload
   * @param {string} poptip 特殊名词的id
   * @returns {string}
   */
  /**
   * @overload
   * @param {object} poptip
   * @param {string} [poptip.type] 类型
   * @param {string} poptip.name 特殊名词
   * @param {string} poptip.info 对应解释
   * @returns {string}
   */
  /**
   * 生成一个超链接格式用于dialog中点击查看解释
   * @param {string | object} poptip
   * @returns {string}
   */
  getElement(poptip) {
    let id;
    if (typeof poptip === "object") {
      id = lib.poptip.add(poptip);
    } else {
      id = poptip;
    }
    return `<noname-poptip poptip = ${id}></noname-poptip>`;
  }
  /**
   * 获取id对应的类型
   * @param {string} id
   * @returns {string | undefined}
   */
  getType(id) {
    var _a;
    if (__privateGet(this, _customPoptip).has(id)) {
      return (_a = __privateGet(this, _customPoptip).get(id)) == null ? void 0 : _a.type;
    }
    for (const type in __privateGet(this, _poptip)) {
      if (type === "skill") {
        if (id in lib.skill) {
          return type;
        }
        continue;
      }
      if (type === "card") {
        if (id in lib.card) {
          return type;
        }
        continue;
      }
      if (__privateGet(this, _poptip)[type].idList.includes(id)) {
        return type;
      }
    }
    return void 0;
  }
  /**
   * 获取一个特殊名词的名字
   * @param {string} id
   */
  getName(id) {
    var _a;
    return ((_a = __privateGet(this, _customPoptip).get(id)) == null ? void 0 : _a.name) || get.translation(id);
  }
  /**
   * 获取一个特殊名词的解释
   * @param {string} id
   */
  getInfo(id) {
    var _a;
    return ((_a = __privateGet(this, _customPoptip).get(id)) == null ? void 0 : _a.info) || get.translation(id + "_info");
  }
  /**
   * 添加名词解释
   * @param {object} poptip
   * @param {string} [poptip.type] 名词类型
   * @param {string} [poptip.id]
   * @param {string} poptip.name 名字，最终显示在translate上的文字
   * @param {string} [poptip.info] 解释，最终显示在弹窗里的文字
   * @param {(dialog: Dialog, poptip: string) => Dialog} [poptip.dialog] 自定义显示框
   * @returns {string} 生成的id
   */
  add(poptip) {
    let { type = "rule", id, name, info = "", dialog } = poptip;
    if (!__privateGet(this, _poptip)[type]) {
      throw new Error(`\u672A\u6CE8\u518C\u7684poptip\u7C7B\u578B: ${type}`);
    } else if (id && (type === "skill" || type === "card")) {
      console.warn("\u8BF7\u4E8Elib.skill/lib.card\u4E2D\u663E\u5F0F\u6CE8\u518C\u6280\u80FD/\u5361\u724C\u3002");
    }
    if (id) {
      lib.translate[id] = name;
      lib.translate[id + "_info"] = info;
      if (dialog) {
        this.createDialog.set(id, dialog);
      }
      __privateGet(this, _poptip)[type].idList.add(id);
    } else {
      do {
        id = Math.random().toString(36).slice(-8);
      } while (__privateGet(this, _customPoptip).has(id));
      if (dialog) {
        this.createDialog.set(id, dialog);
      }
      __privateGet(this, _customPoptip).set(id, { name, info, type });
    }
    return id;
  }
  /**
   * 注册poptip类型
   * @param {string} type 名词类型
   */
  addType(type) {
    var _a, _b;
    (_b = (_a = __privateGet(this, _poptip))[type]) != null ? _b : _a[type] = {
      idList: []
    };
    return type;
  }
  // /**
  //  * @param {string} id
  //  */
  // remove(id) {
  // 	this.#poptipMap.delete(id);
  // }
}
_inited = /* @__PURE__ */ new WeakMap();
_poptip = /* @__PURE__ */ new WeakMap();
_customPoptip = /* @__PURE__ */ new WeakMap();
class HTMLPoptipElement extends HTMLElement {
  constructor() {
    super(...arguments);
    __privateAdd(this, _inited2, false);
  }
  connectedCallback() {
    if (__privateGet(this, _inited2)) {
      return;
    }
    __privateSet(this, _inited2, true);
    this.createdCallback();
    this.addEventListener(lib.config.touchscreen ? "touchstart" : "click", (e) => {
      game.closePoptipDialog();
      return get.poptipIntro(this.dialog, this.getAttribute("poptip") || "", e);
    });
  }
  createdCallback() {
    this.innerHTML = this.name;
  }
  /**
   * @todo
   * 根据类型接口显示名称（技能〖name〗，卡牌【name】）
   */
  get name() {
    const name = lib.poptip.getName(this.getAttribute("poptip") || "");
    switch (this.type) {
      case "skill":
        return "\u3016" + name + "\u3017";
      case "card":
        return "\u3010" + name + "\u3011";
      default:
        return name;
    }
  }
  /**
   * @return {string | ((dialog: Dialog, poptip: string) => Dialog)}
   */
  get dialog() {
    const poptip = this.getAttribute("poptip");
    let dialog;
    if (this.type == "card") {
      dialog = lib.poptip.createDialog.get("cardDialog");
    }
    if (poptip && lib.poptip.createDialog.has(poptip)) {
      dialog = lib.poptip.createDialog.get(poptip);
      if (typeof dialog == "string" && lib.poptip.createDialog.has(dialog)) {
        dialog = lib.poptip.createDialog.get(dialog);
      }
    }
    return dialog || this.info;
  }
  get info() {
    return lib.poptip.getInfo(this.getAttribute("poptip") || "");
  }
  get type() {
    return lib.poptip.getType(this.getAttribute("poptip") || "") || "rule";
  }
}
_inited2 = /* @__PURE__ */ new WeakMap();
export {
  HTMLPoptipElement,
  PoptipManager
};
