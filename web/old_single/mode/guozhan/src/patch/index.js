import { GameGuozhan } from "./game.js";
import { GetGuozhan } from "./get.js";
import { PlayerGuozhan } from "./player.js";
import ContentGuozhan from "./content.js";
const gamePatch = _generateExtraFunctions(GameGuozhan.prototype);
const getPatch = _generateExtraFunctions(GetGuozhan.prototype);
const playerPatch = _generateExtraFunctions(PlayerGuozhan.prototype);
const contentPatch = ContentGuozhan;
function _generateExtraFunctions(prototype) {
  const result = {};
  const names = Object.getOwnPropertyNames(prototype);
  if (names[0] === "constructor") {
    names.shift();
  } else if (names[names.length - 1] === "constructor") {
    names.pop();
  } else {
    names.remove("constructor");
  }
  for (const name of names) {
    result[name] = prototype[name];
  }
  return result;
}
export {
  contentPatch,
  gamePatch,
  getPatch,
  playerPatch
};
