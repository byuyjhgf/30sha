import { lib, game, ui, get, ai, _status } from "noname";
const characterFilters = {
  simashi(mode) {
    if (["boss", "chess", "tafang", "stone"].includes(mode)) {
      return false;
    }
    if (mode == "versus") {
      return _status.mode != "three";
    }
    return true;
  }
};
var characterFilter_default = characterFilters;
export {
  characterFilter_default as default
};
