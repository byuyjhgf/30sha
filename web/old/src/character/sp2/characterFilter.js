import { lib, game, ui, get, ai, _status } from "noname";
const characterFilters = {
  chunyuqiong(mode) {
    return mode != "identity" && mode != "guozhan";
  },
  sp_xuyou(mode) {
    return mode == "versus" && ["guandu", "4v4", "four"].includes(_status.mode);
  }
};
var characterFilter_default = characterFilters;
export {
  characterFilter_default as default
};
