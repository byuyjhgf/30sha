function _classPrivateFieldInitSpec(e, t, a) {_checkPrivateRedeclaration(e, t), t.set(e, a);}function _checkPrivateRedeclaration(e, t) {if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");}function _classPrivateFieldGet(s, a) {return s.get(_assertClassBrand(s, a));}function _classPrivateFieldSet(s, a, r) {return s.set(_assertClassBrand(s, a), r), r;}function _assertClassBrand(e, t, n) {if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;throw new TypeError("Private element is not present on this object");} // TODO: 补充一点描述

/**
* @type {WeakMap<AnnounceSubscriber, EventTarget>}
*/
const vm = new WeakMap();
/**
* 发布-订阅者模式
* 使用方法
* @example
* //使用前先实例化一个announce实例，本体的lib.announce为已经实例化好的一个Announce实例，我们可以直接用
* const eventTarget = new EventTarget();
* const records = new WeakMap();
* const announce = new Announce(eventTarget, records);
* 
* //订阅一个事件，直接使用lib.annouce也行
* announce.subscribe('newEvent', data => {
	console.log('Received:', data.message);
});

//发布事件，发布事件时，会执行所有订阅了这个事件的回调
announce.publish('newEvent', { message: 'Hello World!' });

//取消订阅，method是之前注册时的回调函数
announce.unsubscribe('newEvent', method);


*/var _eventTarget = /*#__PURE__*/new WeakMap();var _records = /*#__PURE__*/new WeakMap();var _SubscriberType = /*#__PURE__*/new WeakMap();
export class Announce {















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
	*/
	publish(name, values) {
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
}

/**
* @template T
*/
/**
*
* 订阅者类，该类的构造函数需要一个处理函数和一个事件目标对象作为参数
* @example
* let subscriber = new AnnounceSubscriber(()=>{console.log('我被点击了')},div)
* subscriber.subscribe('click') //即当点击这个div时，会执行传入的回调。
*/var _content = /*#__PURE__*/new WeakMap();var _listening = /*#__PURE__*/new WeakMap();
export class AnnounceSubscriber {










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
		// @ts-expect-error MustHave
		vm.get(this).addEventListener(name, _classPrivateFieldGet(_content, this));
		_classPrivateFieldGet(_listening, this).add(name);
	}

	/**
	* @param {string} name
	*/
	unsubscribe(name) {
		// @ts-expect-error MustHave
		vm.get(this).removeEventListener(name, _classPrivateFieldGet(_content, this));
		_classPrivateFieldGet(_listening, this).remove(name);
	}
}