import { lib, game, ui, get, ai, _status } from "noname";
const characterFilters = {
  re_zuoci(mode) {
    return mode != "guozhan";
  }
};
var characterFilter_default = characterFilters;
export {
  characterFilter_default as default
};
