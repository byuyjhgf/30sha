import normal from "./normal.js";
import zhen from "./zhen.js";
import shi from "./shi.js";
import bian from "./bian.js";
import quan from "./quan.js";
import yingbian from "./yingbian.js";
import wushuang from "./wushuang.js";
import rest from "./rest.js";
var character_default = {
  ...rest,
  ...normal,
  ...zhen,
  ...shi,
  ...bian,
  ...quan,
  ...yingbian,
  ...wushuang
};
export {
  character_default as default
};
