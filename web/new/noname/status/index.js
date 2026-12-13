function _defineProperty(e, r, t) {return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e;}function _toPropertyKey(t) {var i = _toPrimitive(t, "string");return "symbol" == typeof i ? i : i + "";}function _toPrimitive(t, e) {if ("object" != typeof t && "function" != typeof t || !t) return t;for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");}import "../../noname.js";
import PauseManager from "../game/PauseManager.js";
import "../library/element/gameEvent.js";
import GameEventManager from "../library/element/GameEvent/GameEventManager.js";
import { lib } from "../library/index.js";
class status {constructor() {_defineProperty(this, "imchoosing",
    false);_defineProperty(this, "auto",
    false);_defineProperty(this, "eventManager",
    new GameEventManager());_defineProperty(this, "ai",









    {});_defineProperty(this, "lastdragchange",
    []);
    /**
     * @type { string[] }
     */_defineProperty(this, "skillaudio",
    []);_defineProperty(this, "dieClose",
    []);_defineProperty(this, "dragline",
    []);_defineProperty(this, "dying",
    []);
    /**
     * @type { GameHistory[] }
     */_defineProperty(this, "globalHistory",
    [
    {
      cardMove: [],
      custom: [],
      useCard: [],
      changeHp: [],
      everything: []
    }]);_defineProperty(this, "cardtag",

    {
      yingbian_zhuzhan: [],
      yingbian_kongchao: [],
      yingbian_fujia: [],
      yingbian_canqu: [],
      yingbian_force: []
    });_defineProperty(this, "renku",
    []);_defineProperty(this, "sxrmConnectCards",
    []);_defineProperty(this, "prehidden_skills",
    []);_defineProperty(this, "postReconnect",
    {});
    /**
     * @type { string | undefined }
     */_defineProperty(this, "extension",
    void 0);
    /**
     * @type { boolean }
     */_defineProperty(this, "importingExtension",
    false);
    /**
     * @type { Promise<any>[] | undefined }
     */_defineProperty(this, "extensionLoading",
    void 0);
    /**
     * @type { string[] | undefined }
     */_defineProperty(this, "extensionLoaded",
    void 0);
    /**
     * @type { { [key: string]: Promise<any>[] } | undefined }
     */_defineProperty(this, "importing",
    void 0);_defineProperty(this, "clicked",
    false);
    /**
     * @type { boolean | undefined }
     */_defineProperty(this, "dragged",
    void 0);
    /**
     * @type { boolean | undefined }
     */_defineProperty(this, "touchconfirmed",
    void 0);_defineProperty(this, "connectMode",
    false);
    /**
     * @type { boolean | undefined }
     */_defineProperty(this, "video",
    void 0);
    /**
     * @type { Function | boolean | undefined }
     */_defineProperty(this, "new_tutorial",
    void 0);
    /**
     * @type { Player | undefined }
     */_defineProperty(this, "roundStart",
    void 0);
    /**
     * @type { boolean }
     */_defineProperty(this, "roundSkipped", void 0);

    /**
     * @type { string | undefined }
     */_defineProperty(this, "mode",
    void 0);
    /**
     * @type { { [key: string]: any } | undefined }
     */_defineProperty(this, "brawl",
    void 0);
    /**
     * @type { string | undefined }
     */_defineProperty(this, "playback",
    void 0);
    /**
     * @type { number | undefined }
     */_defineProperty(this, "coinCoeff",
    void 0);_defineProperty(this, "pauseManager",
    new PauseManager());








































    /**
     * 当前回合角色
     * @type { Player }
     */_defineProperty(this, "currentPhase", void 0);

    /**
     * 当前回合弃牌堆（沟槽的中央区）
     * @type { Card[] }
     */_defineProperty(this, "discarded",
    []);
    /**
     * 当前武将牌堆
     * @type { string[] }
     */_defineProperty(this, "characterlist", void 0);

    /**
     * 点击count节点打开的对话框
     * @type { Record<string, Dialog> }
     */_defineProperty(this, "countDialogs",
    {});} /**
   * @type { GameEvent }
   */get event() {return this.eventManager.getStatusEvent();}set event(event) {this.eventManager.setStatusEvent(event);}get paused() {return this.pauseManager.pause.isStarted;}set paused(bool) {if (bool) {this.pauseManager.pause.start();} else {this.pauseManager.pause.resolve();}}get paused2() {return this.pauseManager.pause2.isStarted;}set paused2(bool) {if (bool) {this.pauseManager.pause2.start();} else {this.pauseManager.pause2.resolve();}}get paused3() {return this.pauseManager.pause3.isStarted;}set paused3(bool) {if (bool) {this.pauseManager.pause3.start();} else {this.pauseManager.pause3.resolve();}}get over() {return this.pauseManager.over.isStarted;}set over(bool) {if (bool) {this.pauseManager.over.start();} else {this.pauseManager.over.resolve();}}}let _status = new status();
let setStatus = (instance) => {
  _status = instance || new status();
  if (lib.config.dev) {
    window._status = _status;
  }
};
export {
  _status,
  setStatus,
  status };