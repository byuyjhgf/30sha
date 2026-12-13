var __defProp = Object.defineProperty;
var __typeError = (msg) => {
  throw TypeError(msg);
};
var __defNormalProp = (obj, key, value) => key in obj ? __defProp(obj, key, { enumerable: true, configurable: true, writable: true, value }) : obj[key] = value;
var __publicField = (obj, key, value) => __defNormalProp(obj, typeof key !== "symbol" ? key + "" : key, value);
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateWrapper = (obj, member, setter, getter) => ({
  set _(value) {
    __privateSet(obj, member, value, setter);
  },
  get _() {
    return __privateGet(obj, member, getter);
  }
});
var _delayList, _promise, _resolver;
import "../../noname.js";
import { _status } from "../status/index.js";
import { lib } from "../library/index.js";
class PauseManager {
  constructor() {
    __publicField(this, "pause", new Deferred());
    __publicField(this, "pause2", new Deferred());
    __publicField(this, "pause3", new Deferred());
    __publicField(this, "over", new Deferred());
    __publicField(this, "delay", new Deferred());
    __privateAdd(this, _delayList, []);
  }
  setDelay(promise) {
    if (!this.delay.isStarted) {
      this.delay.start();
    }
    const newValue = promise.then(() => {
      if (!__privateGet(this, _delayList).includes(newValue)) {
        return;
      }
      __privateGet(this, _delayList).remove(newValue);
      if (__privateGet(this, _delayList).length === 0) {
        this.delay.resolve();
      }
    });
    __privateGet(this, _delayList).push(newValue);
    return newValue;
  }
  async waitPause() {
    if (_status.paused2 || _status.imchoosing) {
      if (!lib.status.dateDelaying) {
        lib.status.dateDelaying = /* @__PURE__ */ new Date();
      }
    }
    await Promise.all([this.pause, this.pause2, this.pause3, this.over, this.delay].filter((i) => i.isStarted));
    if (lib.status.dateDelaying) {
      lib.status.dateDelayed += lib.getUTC(/* @__PURE__ */ new Date()) - lib.getUTC(lib.status.dateDelaying);
      delete lib.status.dateDelaying;
    }
  }
}
_delayList = /* @__PURE__ */ new WeakMap();
class Deferred {
  constructor() {
    __privateAdd(this, _promise);
    __privateAdd(this, _resolver);
  }
  get isStarted() {
    return !!__privateGet(this, _promise);
  }
  start() {
    if (this.isStarted) {
      return;
    }
    ({ promise: __privateWrapper(this, _promise)._, resolve: __privateWrapper(this, _resolver)._ } = Promise.withResolvers());
  }
  resolve() {
    if (!this.isStarted) {
      return;
    }
    Promise.resolve().then(() => __privateGet(this, _resolver) && __privateGet(this, _resolver).call(this)).then(() => {
      __privateSet(this, _promise, null);
      __privateSet(this, _resolver, null);
    });
  }
  then(onfulfilled, onrejected) {
    if (!__privateGet(this, _promise)) {
      return Promise.resolve().then(onfulfilled, onrejected);
    }
    return __privateGet(this, _promise).then(onfulfilled, onrejected);
  }
}
_promise = /* @__PURE__ */ new WeakMap();
_resolver = /* @__PURE__ */ new WeakMap();
export {
  PauseManager as default
};
