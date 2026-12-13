function _defineProperty(e, r, t) {return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e;}function _toPropertyKey(t) {var i = _toPrimitive(t, "string");return "symbol" == typeof i ? i : i + "";}function _toPrimitive(t, e) {if ("object" != typeof t && "function" != typeof t || !t) return t;for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");}import { AsyncFunction } from "../../../../util/index.js";
import compiler from "./ContentCompiler.js";
import ContentCompilerBase from "./ContentCompilerBase.js";
class AsyncCompiler extends ContentCompilerBase {constructor(...args) {super(...args);_defineProperty(this, "type",
    "async");}
  filter(content) {
    return typeof content === "function" && content instanceof AsyncFunction;
  }
  compile(content) {
    return compiler.compile([content]);
  }
}
export {
  AsyncCompiler as default };