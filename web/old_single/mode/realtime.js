import { lib, game, ui, get, ai, _status } from "noname";
const type = "mode";
var realtime_default = () => {
  return {
    name: "realtime",
    start() {
    },
    game: {}
  };
};
export {
  realtime_default as default,
  type
};
