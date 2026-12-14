import normalVoice from "./normal.js";
import zhenVoice from "./zhen.js";
import shiVoice from "./shi.js";
import bianVoice from "./bian.js";
import quanVoice from "./quan.js";
var character_default = {
  ...normalVoice,
  ...zhenVoice,
  ...shiVoice,
  ...bianVoice,
  ...quanVoice
};
export {
  character_default as default
};
