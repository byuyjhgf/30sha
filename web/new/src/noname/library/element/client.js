function _defineProperty(e, r, t) {return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e;}function _toPropertyKey(t) {var i = _toPrimitive(t, "string");return "symbol" == typeof i ? i : i + "";}function _toPrimitive(t, e) {if ("object" != typeof t && "function" != typeof t || !t) return t;for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");}import { _status, game, get, lib, ui } from "../../../../noname.js";
import { security } from "@/util/sandbox.js";

/**
* @typedef {import("../index.js").Library["message"]["client"]} ClientMsgs
*/
/**
* @template THIS
* @typedef {<P extends any[], K extends keyof ClientMsgs>(
* ...args:
* | [func: (...args: P) => any, ...P]
* | [msg: K , ...Parameters<ClientMsgs[K]>, ...any[]]
* ) => THIS
* } ClientSend
*/
export class Client {
	/**
	* @param {import('../index.js').NodeWS | InstanceType<typeof import('ws').WebSocket> | Client} ws
	* @param {boolean} temp
	*/
	constructor(ws, temp = false) {
















































		/**
		* @type {boolean | undefined}
		*/_defineProperty(this, "inited", void 0);if (ws instanceof Client) {throw new Error("Client cannot copy.");}this.ws = ws; /**
		* @type { string }
		*/ // @ts-expect-error ignore
		this.id = ws.wsid || get.id();this.closed = false;if (!temp) {this.sandbox = security.createSandbox(this.id);if (this.sandbox) {Reflect.defineProperty(this, "sandbox", { value: this.sandbox, writable: false, configurable: false });Reflect.defineProperty(this.sandbox, "client", { value: this, writable: false, configurable: false });}}} /**
	* @type {ClientSend<this>}
	*/send() {if (this.closed) {return this;}var args = Array.from(arguments);if (typeof args[0] == "function") {args.unshift("exec");}for (var i = 1; i < args.length; i++) {args[i] = get.stringifiedResult(args[i]);}try {this.ws.send(JSON.stringify(args));} catch (e) {this.ws.close();}return this;}close() {lib.node.clients.remove(this);lib.node.observing.remove(this);if (ui.removeObserve && !lib.node.observing.length) {
			ui.removeObserve.remove();
			delete ui.removeObserve;
		}
		this.closed = true;
		if (_status.waitingForPlayer) {
			for (var i = 0; i < game.connectPlayers.length; i++) {
				if (game.connectPlayers[i].playerid == this.id) {
					game.connectPlayers[i].uninitOL();
					delete game.connectPlayers[i].playerid;
				}
			}
			if (game.onlinezhu == this.id) {
				game.onlinezhu = null;
			}
			game.updateWaiting();
		} else if (lib.playerOL[this.id]) {
			var player = lib.playerOL[this.id];
			player.setNickname(player.nickname + " - 离线");
			// @ts-expect-error ignore
			game.broadcast(function (player) {
				player.setNickname(player.nickname + " - 离线");
			}, player);
			player.unwait("ai");
		}
		return this;
	}
}