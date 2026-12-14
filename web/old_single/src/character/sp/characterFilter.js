import { lib, game, ui, get, ai, _status } from "noname";
const characterFilters = {
  tianyu(mode) {
    return mode != "chess" && mode != "tafang" && mode != "stone";
  },
  ol_mengda(mode) {
    return mode !== "guozhan";
  }
};
var characterFilter_default = characterFilters;
export {
  characterFilter_default as default
};
