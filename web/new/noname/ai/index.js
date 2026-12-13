function _defineProperty(e, r, t) {return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e;}function _toPropertyKey(t) {var i = _toPrimitive(t, "string");return "symbol" == typeof i ? i : i + "";}function _toPrimitive(t, e) {if ("object" != typeof t && "function" != typeof t || !t) return t;for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");}import "../../noname.js";
import { Basic } from "./basic.js";
import { get } from "../get/index.js";
import { _status } from "../status/index.js";
import { lib } from "../library/index.js";
class AI {constructor() {_defineProperty(this, "basic",
        new Basic());}
    get get() {
        return get;
    }
    /**
    * @param { any } obj
    * @param { boolean } [similar] true伪equals, false统一前缀
    * @returns { string } cacheKey
    */
    getCacheKey(obj, similar) {
        let str = "[" + typeof obj + ":";
        if (typeof obj !== "object" || obj === null) {
            return str + String(obj) + "]";
        }
        if (Array.isArray(obj)) {
            return "[array:[" + obj.map((i) => {
                return this.getCacheKey(i, similar);
            }).join("-") + "]]";
        }
        if (typeof obj.getCacheKey === "function") {
            return obj.getCacheKey(similar);
        }
        if (similar !== false) {
            if (get.itemtype(obj)) {
                str = "[" + get.itemtype(obj) + ":";
            } else if (!similar) {
                str = "[undefined:";
            }
        }
        try {
            return str + JSON.stringify(obj) + "]";
        } catch (error) {
            return str + get.translation(obj) + "]";
        }
    }
    /**
    * 获取viewer视角下target手牌的点数、最大值和最小值
    * @param { Player } target
    * @param { Player | true } [viewer] 视角，true则透视
    * @param { function (Card): boolean | Card[] } [cards] 枚举的卡牌或卡牌筛选条件
    * @param { string } [access] Cache存取，默认"11"。第一位为"1"存入，第二位为"1"读取
    * @param { number } r 最大值限制，默认13
    * @param { number } l 最小值限制，默认1
    * @returns { { nums: number[], max: number, min: number } }
    */
    guessTargetPoints(target, viewer, cards, access = "11", r = 13, l = 1) {
        if (viewer === true) {
            viewer = target;
        }
        let filter = typeof cards === "function" ? cards : () => true;
        if (!Array.isArray(cards)) {
            cards = target.getCards("h", filter);
        }
        if (!cards.length) {
            return {
                nums: [],
                max: l,
                min: r
            };
        }
        let key = "",cache;
        if (access[1] === "1") {var _status$event;
            key = this.getCacheKey([viewer, target, cards], true);
            cache = (_status$event = _status.event) === null || _status$event === void 0 ? void 0 : _status$event.getTempCache("guessTargetPoints", key);
            if (cache) {
                return cache;
            }
        }
        let nums = [];
        const known = target.getKnownCards(viewer, filter),unknown = cards.length - known.length;
        known.forEach((card) => {
            nums.push(get.number(card, target));
        });
        if (unknown) {
            cache = {
                nums,
                max: Math.min(r, Math.max(...nums, r), (r + l) / 2 + (r - l) / 2 * (1 - 1 / unknown)),
                min: Math.max(l, Math.min(...nums, l), (r + l) / 2 - (r - l) / 2 * (1 - 1 / unknown))
            };
        } else {
            cache = {
                nums,
                max: Math.min(r, Math.max(...nums)),
                min: Math.max(l, Math.min(...nums))
            };
        }
        if (access[0] === "1") {var _status$event2;
            (_status$event2 = _status.event) === null || _status$event2 === void 0 || _status$event2.putTempCache("guessTargetPoints", key, cache);
        }
        return cache;
    }
}
let ai = new AI();
let setAI = (instance) => {
    ai = instance || new AI();
    if (lib.config.dev) {
        window.nonameAI = ai;
    }
};
export {
    AI,
    Basic,
    ai,
    setAI };