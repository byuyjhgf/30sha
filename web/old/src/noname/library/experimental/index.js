import { lib } from "../index.js";
import * as ExperimentalSymbol from "./symbol.js";
class Experimental {
  symbol = ExperimentalSymbol;
  symbols = ExperimentalSymbol;
  /**
   * @type {boolean}
   */
  get enable() {
    return Reflect.get(lib.config, "experimental_enable");
  }
}
let experimental = new Experimental();
export {
  Experimental,
  experimental
};
