function _defineProperty(e, r, t) {return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e;}function _toPropertyKey(t) {var i = _toPrimitive(t, "string");return "symbol" == typeof i ? i : i + "";}function _toPrimitive(t, e) {if ("object" != typeof t && "function" != typeof t || !t) return t;for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");}import "../../../../noname.js";
import { GameEvent } from "../gameEvent.js";
import { lib } from "../../index.js";
class GameEventManager {constructor() {_defineProperty(this, "eventStack",



    []);_defineProperty(this, "rootEvent", void 0);_defineProperty(this, "tempEvent", void 0);}get [Symbol.toStringTag]() {return "GameEventManager";}


  get event() {
    return this.getStatusEvent();
  }
  getStartedEvent() {
    return this.tempEvent || this.eventStack.at(-1);
  }
  getStatusEvent() {
    return this.tempEvent || this.eventStack.at(-1) || this.rootEvent;
  }
  setStatusEvent(event, internal = false) {
    if (!(event instanceof GameEvent)) {
      return;
    }
    const oldEvent = this.getStatusEvent();
    if (this.eventStack.length === 0) {
      this.rootEvent = event;
      if (internal) {
        this.eventStack.push(event);
      }
    } else if (internal) {
      this.eventStack.push(event);
    } else if (this.eventStack.includes(event)) {
      this.tempEvent = event;
    } else {
      throw new Error("Cannot assign a value to _status.event that is not in eventStack.");
    }
    if (oldEvent == null || event !== oldEvent) {
      lib.announce.publish("Noname.Game.Event.Changed", [event, oldEvent]);
    }
  }
  popStatusEvent() {
    const lastEvent = this.eventStack.pop();
    const now = this.getStatusEvent();
    if (lastEvent == null || lastEvent !== now) {
      lib.announce.publish("Noname.Game.Event.Changed", [now, lastEvent]);
    }
  }
}
export {
  GameEventManager as default };