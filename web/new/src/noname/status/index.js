function _defineProperty(e, r, t) {return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e;}function _toPropertyKey(t) {var i = _toPrimitive(t, "string");return "symbol" == typeof i ? i : i + "";}function _toPrimitive(t, e) {if ("object" != typeof t && "function" != typeof t || !t) return t;for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");}import { lib } from "../../../noname.js";
import PauseManager from "@/game/PauseManager.ts";
import { GameEventManager } from "@/library/element/gameEvent.js";

export class status {constructor() {_defineProperty(this, "imchoosing",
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
		undefined);
		/**
		* @type { boolean }
		*/_defineProperty(this, "importingExtension",
		false);
		/**
		* @type { Promise<any>[] | undefined }
		*/_defineProperty(this, "extensionLoading",
		undefined);
		/**
		* @type { string[] | undefined }
		*/_defineProperty(this, "extensionLoaded",
		undefined);
		/**
		* @type { { [key: string]: Promise<any>[] } | undefined }
		*/_defineProperty(this, "importing",
		undefined);_defineProperty(this, "clicked",
		false);
		/**
		* @type { boolean | undefined }
		*/_defineProperty(this, "dragged",
		undefined);
		/**
		* @type { boolean | undefined }
		*/_defineProperty(this, "touchconfirmed",
		undefined);_defineProperty(this, "connectMode",
		false);
		/**
		* @type { boolean | undefined }
		*/_defineProperty(this, "video",
		undefined);
		/**
		* @type { Function | boolean | undefined }
		*/_defineProperty(this, "new_tutorial",
		undefined);
		/**
		* @type { Player | undefined }
		*/_defineProperty(this, "roundStart",
		undefined);
		/**
		* @type { boolean }
		*/_defineProperty(this, "roundSkipped", void 0);

		/**
		* @type { string | undefined }
		*/_defineProperty(this, "mode",
		undefined);
		/**
		* @type { { [key: string]: any } | undefined }
		*/_defineProperty(this, "brawl",
		undefined);
		/**
		* @type { string | undefined }
		*/_defineProperty(this, "playback",
		undefined);
		/**
		* @type { number | undefined }
		*/_defineProperty(this, "coinCoeff",
		undefined);_defineProperty(this, "pauseManager",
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
	*/get event() {// @ts-expect-error 除开局外，必然存在当前事件
		return this.eventManager.getStatusEvent();}set event(event) {this.eventManager.setStatusEvent(event);}get paused() {return this.pauseManager.pause.isStarted;}set paused(bool) {if (bool) {this.pauseManager.pause.start();} else {this.pauseManager.pause.resolve();}}get paused2() {return this.pauseManager.pause2.isStarted;}set paused2(bool) {if (bool) {this.pauseManager.pause2.start();} else {this.pauseManager.pause2.resolve();}}get paused3() {return this.pauseManager.pause3.isStarted;}set paused3(bool) {if (bool) {this.pauseManager.pause3.start();} else {this.pauseManager.pause3.resolve();}}get over() {return this.pauseManager.over.isStarted;}set over(bool) {if (bool) {this.pauseManager.over.start();} else {this.pauseManager.over.resolve();}}}export let _status = new status();

/**
* @param { InstanceType<typeof status> } [instance]
*/
export let setStatus = (instance) => {
	_status = instance || new status();
	if (lib.config.dev) {
		window._status = _status;
	}
};