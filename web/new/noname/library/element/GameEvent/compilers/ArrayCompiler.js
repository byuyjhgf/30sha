function _defineProperty(e, r, t) {return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e;}function _toPropertyKey(t) {var i = _toPrimitive(t, "string");return "symbol" == typeof i ? i : i + "";}function _toPrimitive(t, e) {if ("object" != typeof t && "function" != typeof t || !t) return t;for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");}import ContentCompilerBase from "./ContentCompilerBase.js";
class ArrayCompiler extends ContentCompilerBase {constructor(...args) {super(...args);_defineProperty(this, "type",
        "array");}
    filter(content) {
        return Array.isArray(content) && content.every((item) => typeof item === "function");
    }
    compile(content) {
        if (!Array.isArray(content)) {
            throw new ReferenceError("content必须是一个数组");
        }
        const compiler = this;
        return async function (event) {
            if (!Number.isInteger(event.step)) {
                event.step = 0;
            }
            while (!event.finished) {var _ref;
                if (event.step >= content.length) {
                    event.finish();
                    break;
                }
                compiler.beforeExecute(event);
                event.step++;
                let result;
                if (!compiler.isPrevented(event)) {
                    const original = content[event.step];
                    result = await Reflect.apply(original, this, [event, event._trigger, event.player, event._result]);
                }
                const nextResult = await event.waitNext();
                event._result = (_ref = result !== null && result !== void 0 ? result : nextResult) !== null && _ref !== void 0 ? _ref : event._result;
                compiler.afterExecute(event);
            }
        };
    }
}
export {
    ArrayCompiler as default };