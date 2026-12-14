import sort from "./sort.js";
import normal from "./normal.js";
import zhen from "./zhen.js";
import yingbian from "./yingbian.js";
import wushuang from "./wushuang.js";
var character_default = {
  ...sort,
  ...normal,
  ...zhen,
  ...yingbian,
  ...wushuang
};
export {
  character_default as default
};
