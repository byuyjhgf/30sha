import { lib, game, ui, get, ai, _status } from "noname";
const characterFilters = {
  nashime(mode) {
    return mode != "guozhan";
  },
  tw_xiahouba(mode) {
    return mode != "guozhan";
  }
};
var characterFilter_default = characterFilters;
export {
  characterFilter_default as default
};
