var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var _eventTarget, _records, _SubscriberType, _content, _listening;
const vm = /* @__PURE__ */ new WeakMap();
class Announce {
  /**
   *
   * @param {EventTarget} eventTarget
   * @param {WeakMap<function(any): void, IAnnounceSubscriber>} records
   * @param {AnnounceSubscriberType<any>} [SubscriberType]
   */
  constructor(eventTarget, records, SubscriberType = AnnounceSubscriber) {
    __privateAdd(this, _eventTarget);
    __privateAdd(this, _records);
    __privateAdd(this, _SubscriberType);
    __privateSet(this, _eventTarget, eventTarget);
    __privateSet(this, _records, records);
    __privateSet(this, _SubscriberType, SubscriberType);
  }
  /**
   * 推送任意数据给所有监听了指定事件的订阅者，并返回给定的数据
   *
   * 若不存在订阅指定事件的订阅者，则推送的数据将无意义
   *
   * @template T
   * @param {string} name - 要推送事件的名称
   * @param {T} values - 要推送的数据
   * @returns {T}
   */
  publish(name, values) {
    __privateGet(this, _eventTarget).dispatchEvent(
      new CustomEvent(name, {
        detail: [values, name]
      })
    );
    return values;
  }
  /**
   * 订阅给定名字的事件，并返回给定的函数
   *
   * 在事件触发时执行给定的函数
   *
   * 给定的函数将被存储至当前实例中，用于取消订阅时获取
   *
   * @template T
   * @param {string} name - 要订阅事件的名称
   * @param {(values: T) => void} method - 事件触发时执行的函数
   * @returns {(values: T) => void}
   */
  subscribe(name, method) {
    let subscriber;
    if (__privateGet(this, _records).has(method)) {
      subscriber = __privateGet(this, _records).get(method);
    } else {
      subscriber = new (__privateGet(this, _SubscriberType))(method, __privateGet(this, _eventTarget));
      __privateGet(this, _records).set(method, subscriber);
    }
    if (!subscriber) {
      throw new Error();
    }
    subscriber.subscribe(name);
    return method;
  }
  /**
   * 取消指定事件某一个函数的订阅，并返回该函数
   *
   * 给定的函数将不再于事件触发时执行，其余同事件需触发的函数不受限制
   *
   * @template T
   * @param {string} name - 要取消订阅事件的名称
   * @param {(values: T) => void} method - 订阅指定事件的函数
   * @returns {(values: T) => void}
   */
  unsubscribe(name, method) {
    if (__privateGet(this, _records).has(method)) {
      const subscriber = __privateGet(this, _records).get(method);
      if (!subscriber) {
        throw new Error();
      }
      subscriber.unsubscribe(name);
      if (subscriber.isEmpty) {
        __privateGet(this, _records).delete(method);
      }
    }
    return method;
  }
}
_eventTarget = /* @__PURE__ */ new WeakMap();
_records = /* @__PURE__ */ new WeakMap();
_SubscriberType = /* @__PURE__ */ new WeakMap();
class AnnounceSubscriber {
  /**
   *
   * @param {function(T, string): void} content
   * @param {EventTarget} target
   */
  constructor(content, target) {
    __privateAdd(this, _content);
    __privateAdd(this, _listening);
    __privateSet(this, _content, function(event) {
      content(event.detail[0], event.detail[1]);
    });
    __privateSet(this, _listening, []);
    vm.set(this, target);
  }
  get isEmpty() {
    return __privateGet(this, _listening).length <= 0;
  }
  /**
   * @param {string} name
   */
  subscribe(name) {
    vm.get(this).addEventListener(name, __privateGet(this, _content));
    __privateGet(this, _listening).add(name);
  }
  /**
   * @param {string} name
   */
  unsubscribe(name) {
    vm.get(this).removeEventListener(name, __privateGet(this, _content));
    __privateGet(this, _listening).remove(name);
  }
}
_content = /* @__PURE__ */ new WeakMap();
_listening = /* @__PURE__ */ new WeakMap();
export {
  Announce,
  AnnounceSubscriber
};
