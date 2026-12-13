function _classPrivateFieldInitSpec(e, t, a) {_checkPrivateRedeclaration(e, t), t.set(e, a);}function _checkPrivateRedeclaration(e, t) {if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");}function _classPrivateFieldGet(s, a) {return s.get(_assertClassBrand(s, a));}function _classPrivateFieldSet(s, a, r) {return s.set(_assertClassBrand(s, a), r), r;}function _assertClassBrand(e, t, n) {if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;throw new TypeError("Private element is not present on this object");}const vm = /* @__PURE__ */new WeakMap();var _eventTarget = /*#__PURE__*/new WeakMap();var _records = /*#__PURE__*/new WeakMap();var _SubscriberType = /*#__PURE__*/new WeakMap();
class Announce {












  /**
   *
   * @param {EventTarget} eventTarget
   * @param {WeakMap<function(any): void, IAnnounceSubscriber>} records
   * @param {AnnounceSubscriberType<any>} [SubscriberType]
   */
  constructor(eventTarget, records, SubscriberType = AnnounceSubscriber) {/**
     * @type {EventTarget}
     */_classPrivateFieldInitSpec(this, _eventTarget, void 0); /**
     * @type {WeakMap<function(any): void, IAnnounceSubscriber>}
     */_classPrivateFieldInitSpec(this, _records, void 0); /**
     * @type {AnnounceSubscriberType<any>}
     */_classPrivateFieldInitSpec(this, _SubscriberType, void 0);_classPrivateFieldSet(_eventTarget, this, eventTarget);_classPrivateFieldSet(_records, this, records);_classPrivateFieldSet(_SubscriberType, this, SubscriberType);} /**
   * 推送任意数据给所有监听了指定事件的订阅者，并返回给定的数据
   *
   * 若不存在订阅指定事件的订阅者，则推送的数据将无意义
   *
   * @template T
   * @param {string} name - 要推送事件的名称
   * @param {T} values - 要推送的数据
   * @returns {T}
   */publish(name, values) {
    _classPrivateFieldGet(_eventTarget, this).dispatchEvent(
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
    if (_classPrivateFieldGet(_records, this).has(method)) {
      subscriber = _classPrivateFieldGet(_records, this).get(method);
    } else {
      subscriber = new (_classPrivateFieldGet(_SubscriberType, this))(method, _classPrivateFieldGet(_eventTarget, this));
      _classPrivateFieldGet(_records, this).set(method, subscriber);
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
    if (_classPrivateFieldGet(_records, this).has(method)) {
      const subscriber = _classPrivateFieldGet(_records, this).get(method);
      if (!subscriber) {
        throw new Error();
      }
      subscriber.unsubscribe(name);
      if (subscriber.isEmpty) {
        _classPrivateFieldGet(_records, this).delete(method);
      }
    }
    return method;
  }
}var _content = /*#__PURE__*/new WeakMap();var _listening = /*#__PURE__*/new WeakMap();
class AnnounceSubscriber {








  /**
   *
   * @param {function(T, string): void} content
   * @param {EventTarget} target
   */
  constructor(content, target) {/**
     * @type {function(CustomEvent): void}
     */_classPrivateFieldInitSpec(this, _content, void 0); /**
     * @type {string[]}
     */_classPrivateFieldInitSpec(this, _listening, void 0);_classPrivateFieldSet(_content, this, function (event) {content(event.detail[0], event.detail[1]);});_classPrivateFieldSet(_listening, this, []);
    vm.set(this, target);
  }
  get isEmpty() {
    return _classPrivateFieldGet(_listening, this).length <= 0;
  }
  /**
   * @param {string} name
   */
  subscribe(name) {
    vm.get(this).addEventListener(name, _classPrivateFieldGet(_content, this));
    _classPrivateFieldGet(_listening, this).add(name);
  }
  /**
   * @param {string} name
   */
  unsubscribe(name) {
    vm.get(this).removeEventListener(name, _classPrivateFieldGet(_content, this));
    _classPrivateFieldGet(_listening, this).remove(name);
  }
}
export {
  Announce,
  AnnounceSubscriber };