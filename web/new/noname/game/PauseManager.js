function _toSetter(t, e, n) {e || (e = []);var r = e.length++;return Object.defineProperty({}, "_", { set: function (o) {e[r] = o, t.apply(n, e);} });}function _classPrivateFieldSet(s, a, r) {return s.set(_assertClassBrand(s, a), r), r;}function _classPrivateFieldInitSpec(e, t, a) {_checkPrivateRedeclaration(e, t), t.set(e, a);}function _checkPrivateRedeclaration(e, t) {if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");}function _defineProperty(e, r, t) {return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e;}function _toPropertyKey(t) {var i = _toPrimitive(t, "string");return "symbol" == typeof i ? i : i + "";}function _toPrimitive(t, e) {if ("object" != typeof t && "function" != typeof t || !t) return t;for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");}function _classPrivateFieldGet(s, a) {return s.get(_assertClassBrand(s, a));}function _assertClassBrand(e, t, n) {if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;throw new TypeError("Private element is not present on this object");}import "../../noname.js";
import { _status } from "../status/index.js";
import { lib } from "../library/index.js";var _delayList = /*#__PURE__*/new WeakMap();
class PauseManager {constructor() {_defineProperty(this, "pause",
    new Deferred());_defineProperty(this, "pause2",
    new Deferred());_defineProperty(this, "pause3",
    new Deferred());_defineProperty(this, "over",
    new Deferred());_defineProperty(this, "delay",
    new Deferred());
    _classPrivateFieldInitSpec(this, _delayList, []);}
  setDelay(promise) {
    if (!this.delay.isStarted) {
      this.delay.start();
    }
    const newValue = promise.then(() => {
      if (!_classPrivateFieldGet(_delayList, this).includes(newValue)) {
        return;
      }
      _classPrivateFieldGet(_delayList, this).remove(newValue);
      if (_classPrivateFieldGet(_delayList, this).length === 0) {
        this.delay.resolve();
      }
    });
    _classPrivateFieldGet(_delayList, this).push(newValue);
    return newValue;
  }
  async waitPause() {
    if (_status.paused2 || _status.imchoosing) {
      if (!lib.status.dateDelaying) {
        lib.status.dateDelaying = /* @__PURE__ */new Date();
      }
    }
    await Promise.all([this.pause, this.pause2, this.pause3, this.over, this.delay].filter((i) => i.isStarted));
    if (lib.status.dateDelaying) {
      lib.status.dateDelayed += lib.getUTC(/* @__PURE__ */new Date()) - lib.getUTC(lib.status.dateDelaying);
      delete lib.status.dateDelaying;
    }
  }
}var _promise = /*#__PURE__*/new WeakMap();var _resolver = /*#__PURE__*/new WeakMap();
class Deferred {constructor() {
    _classPrivateFieldInitSpec(this, _promise, void 0);
    _classPrivateFieldInitSpec(this, _resolver, void 0);}
  get isStarted() {
    return !!_classPrivateFieldGet(_promise, this);
  }
  start() {
    if (this.isStarted) {
      return;
    }
    ({ promise: _toSetter(_classPrivateFieldSet, [_promise, this])._, resolve: _toSetter(_classPrivateFieldSet, [_resolver, this])._ } = Promise.withResolvers());
  }
  resolve() {
    if (!this.isStarted) {
      return;
    }
    Promise.resolve().then(() => _classPrivateFieldGet(_resolver, this) && _classPrivateFieldGet(_resolver, this).call(this)).then(() => {
      _classPrivateFieldSet(_promise, this, null);
      _classPrivateFieldSet(_resolver, this, null);
    });
  }
  then(onfulfilled, onrejected) {
    if (!_classPrivateFieldGet(_promise, this)) {
      return Promise.resolve().then(onfulfilled, onrejected);
    }
    return _classPrivateFieldGet(_promise, this).then(onfulfilled, onrejected);
  }
}
export {
  PauseManager as default };