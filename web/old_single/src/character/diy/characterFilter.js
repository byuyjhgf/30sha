import { lib, game, ui, get, ai, _status } from "noname";
const characterFilters = {
  ns_duangui(mode) {
    return mode === "identity" && _status.mode === "normal";
  }
};
var characterFilter_default = characterFilters;
export {
  characterFilter_default as default
};
