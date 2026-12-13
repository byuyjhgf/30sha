var _Monitor10, _Marshal49, _Sandbox18;function _classPrivateMethodInitSpec(e, a) {_checkPrivateRedeclaration(e, a), a.add(e);}function _classPrivateFieldInitSpec(e, t, a) {_checkPrivateRedeclaration(e, t), t.set(e, a);}function _checkPrivateRedeclaration(e, t) {if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");}function _classPrivateFieldGet(s, a) {return s.get(_assertClassBrand(s, a));}function _classPrivateFieldSet(s, a, r) {return s.set(_assertClassBrand(s, a), r), r;}function _assertClassBrand(e, t, n) {if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;throw new TypeError("Private element is not present on this object");}function _defineProperty(e, r, t) {return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e;}function _toPropertyKey(t) {var i = _toPrimitive(t, "string");return "symbol" == typeof i ? i : i + "";}function _toPrimitive(t, e) {if ("object" != typeof t && "function" != typeof t || !t) return t;for (var i, o, r = _toPrimitive.call, n = "undefined" != typeof Symbol && null != (i = t[Symbol.toPrimitive]), f = n ? 1 : 2; f--;) if ((n || "function" == typeof (i = "string" === e == !f ? t.valueOf : t.toString)) && ("object" != typeof (o = n ? r.call(i, t, e || "default") : r.call(i, t)) && "function" != typeof o || !o)) return o;throw new TypeError(n ? "@@toPrimitive must return a primitive value." : "Cannot convert object to primitive value");}import { isSandboxEnabled, SANDBOX_EXPORT } from "./initRealms.js";
const SANDBOX_ENABLED = isSandboxEnabled();
const SandboxExposer = /* @__PURE__ */Symbol("Sandbox.Exposer");
const SandboxExposer2 = /* @__PURE__ */Symbol("Sandbox.Exposer2");
const SandboxSignal_InitDomain = /* @__PURE__ */Symbol("InitDomain");
const SandboxSignal_GetMarshalledProxy = /* @__PURE__ */Symbol("GetMarshalledProxy");
const SandboxSignal_SetMarshalledProxy = /* @__PURE__ */Symbol("SetMarshalledProxy");
const SandboxSignal_GetWindow = /* @__PURE__ */Symbol("GetWindow");
const SandboxSignal_GetPromise = /* @__PURE__ */Symbol("GetPromise");
const SandboxSignal_EnterDomain = /* @__PURE__ */Symbol("EnterDomain");
const SandboxSignal_ExitDomain = /* @__PURE__ */Symbol("ExitDomain");
const SandboxSignal_ListDomain = /* @__PURE__ */Symbol("ListDomain");
const SandboxSignal_UnpackProxy = /* @__PURE__ */Symbol("UnpackProxy");
const SandboxSignal_Marshal = /* @__PURE__ */Symbol("Marshal");
const SandboxSignal_MarshalArray = /* @__PURE__ */Symbol("MarshalArray");
const SandboxSignal_TrapDomain = /* @__PURE__ */Symbol("TrapDomain");
const SandboxSignal_DiapatchMonitor = /* @__PURE__ */Symbol("DiapatchMonitor");
const SandboxSignal_ListMonitor = /* @__PURE__ */Symbol("ListMonitor");
const SandboxSignal_ExposeInfo = /* @__PURE__ */Symbol("ExposeInfo");
const SandboxSignal_TryFunctionRefs = /* @__PURE__ */Symbol("TryFunctionRefs");
let CodeSnippet;
let ErrorReporter;
let ErrorManager;
const WeakRef = window.WeakRef || class WeakRef2 {
  /**
   * @param {any} target
   */
  constructor(target) {








    /**
     * @type {"WeakRef"}
     */_defineProperty(this,
    Symbol.toStringTag, "WeakRef");this.target = target;} /**
   * @returns {any}
   */deref() {return this.target;}};const GeneratorFunction = function* () {
}.constructor;
const AsyncFunction = async function () {
}.constructor;
const AsyncGeneratorFunction = async function* () {
}.constructor;
function isPrimitive(obj) {
  return Object(obj) !== obj;
}
class AccessAction {




































  /**
   * 判断给定的action是否是AccessAction
   *
   * @param {number} action
   * @returns
   */
  static isAccessAction(action) {
    return typeof action == "number" && action >= 0 && action < 12;
  }
} // static CALL     = 0;  // apply
// static NEW      = 1;  // construct
// static READ     = 2;  // get
// static WRITE    = 3;  // set
// static DESCRIBE = 4;  // getOwnPropertyDescriptor
// static DEFINE   = 5;  // defineProperty
// static TRACE    = 6;  // getPrototypeOf
// static META     = 7;  // setPrototypeOf
// static SEAL     = 8;  // preventExtensions
// static EXISTS   = 9;  // has
// static LIST     = 10; // ownKeys
// static DELETE   = 11; // delete
/** ```Reflect.apply``` */_defineProperty(AccessAction, "CALL", 0); /** ```Reflect.construct``` */_defineProperty(AccessAction, "NEW", 1); /** ```Reflect.get``` */_defineProperty(AccessAction, "READ", 2); /** ```Reflect.set ``` */_defineProperty(AccessAction, "WRITE", 3); /** ```Reflect.getOwnPropertyDescriptor``` */_defineProperty(AccessAction, "DESCRIBE", 4); /** ```Reflect.defineProperty``` */_defineProperty(AccessAction, "DEFINE", 5); /** ```Reflect.getPrototypeOf``` */_defineProperty(AccessAction, "TRACE", 6); /** ```Reflect.setPrototypeOf``` */_defineProperty(AccessAction, "META", 7); /** ```Reflect.preventExtensions``` */_defineProperty(AccessAction, "SEAL", 8); /** ```Reflect.has``` */_defineProperty(AccessAction, "EXISTS", 9); /** ```Reflect.ownKeys``` */_defineProperty(AccessAction, "LIST", 10); /** ```Reflect.delete``` */_defineProperty(AccessAction, "DELETE", 11);var _domain = /*#__PURE__*/new WeakMap();var _allowMarshal = /*#__PURE__*/new WeakMap();var _allowMarshalTo = /*#__PURE__*/new WeakMap();var _disallowMarshalTo = /*#__PURE__*/new WeakMap();var _permissions = /*#__PURE__*/new WeakMap();var _accessControl = /*#__PURE__*/new WeakMap();class Rule {

  /**
   * ```plain
   * 创建一个封送规则
   * ```
   *
   * @param {Rule?} rule
   */
  constructor(rule = null) {/** @type {Domain} */_classPrivateFieldInitSpec(this, _domain, void 0); /** @type {boolean} */_classPrivateFieldInitSpec(this, _allowMarshal, true); /** @type {WeakSet<Domain>?} */_classPrivateFieldInitSpec(this, _allowMarshalTo, null); /** @type {WeakSet<Domain>?} */_classPrivateFieldInitSpec(this, _disallowMarshalTo, null); /** @type {boolean[]} */_classPrivateFieldInitSpec(this, _permissions, new Array(12).fill(true)); /** @type {((...args: any[]) => boolean)?} */_classPrivateFieldInitSpec(this, _accessControl, null);
    _classPrivateFieldSet(_domain, this, Domain.current);
    if (rule instanceof Rule) {
      _classPrivateFieldSet(_allowMarshal, this, _classPrivateFieldGet(_allowMarshal, rule));
      _classPrivateFieldSet(_allowMarshalTo, this, _classPrivateFieldGet(_allowMarshalTo, rule));
      _classPrivateFieldSet(_disallowMarshalTo, this, _classPrivateFieldGet(_disallowMarshalTo, rule));
      _classPrivateFieldSet(_permissions, this, _classPrivateFieldGet(_permissions, rule).slice());
      _classPrivateFieldSet(_accessControl, this, _classPrivateFieldGet(_accessControl, rule));
    }
  }
  /**
   * ```plain
   * 检查当前是否是 Rule 所属的运行域
   * ```
   *
   * @param {Rule} thiz
   */





  /**
   * ```plain
   * 是否允许对象进行封送
   * ```
   *
   * @type {boolean}
   */
  get canMarshal() {var _Rule;
    _assertClassBrand(Rule, _Rule = Rule, _assertOperator).call(_Rule, this);
    return _classPrivateFieldGet(_allowMarshal, this);
  }
  /**
   * ```plain
   * 是否允许对象进行封送
   * ```
   *
   * @type {boolean}
   */
  set canMarshal(newValue) {var _Rule2;
    _assertClassBrand(Rule, _Rule2 = Rule, _assertOperator).call(_Rule2, this);
    _classPrivateFieldSet(_allowMarshal, this, !!newValue);
  }
  /**
   * ```plain
   * 检查当前的规则是否允许封送到指定的运行域
   * ```
   *
   * @param {Domain} domain
   * @returns {boolean}
   */
  canMarshalTo(domain) {var _Rule3;
    _assertClassBrand(Rule, _Rule3 = Rule, _assertOperator).call(_Rule3, this);
    if (!_classPrivateFieldGet(_allowMarshal, this)) {
      return false;
    }
    if (_classPrivateFieldGet(_allowMarshalTo, this)) {
      return _classPrivateFieldGet(_allowMarshalTo, this).has(domain);
    } else if (_classPrivateFieldGet(_disallowMarshalTo, this)) {
      return !_classPrivateFieldGet(_disallowMarshalTo, this).has(domain);
    }
    return true;
  }
  /**
   * ```plain
   * 将特定的运行域添加到当前对象的封送白名单
   *
   * 请注意，封送白名单与黑名单不能同时指定
   * ```
   *
   * @param {Domain} domain
   */
  allowMarshalTo(domain) {var _Rule4;
    _assertClassBrand(Rule, _Rule4 = Rule, _assertOperator).call(_Rule4, this);
    if (!_classPrivateFieldGet(_allowMarshalTo, this)) {
      if (_classPrivateFieldGet(_disallowMarshalTo, this)) {
        throw new TypeError("封送黑名单与封送白名单不能同时存在");
      }
      _classPrivateFieldSet(_allowMarshalTo, this, /* @__PURE__ */new WeakSet());
    }
    _classPrivateFieldGet(_allowMarshalTo, this).add(domain);
  }
  /**
   * ```plain
   * 将特定的运行域添加到当前对象的封送黑名单
   *
   * 请注意，封送白名单与黑名单不能同时指定
   * ```
   *
   * @param {Domain} domain
   */
  disallowMarshalTo(domain) {var _Rule5;
    _assertClassBrand(Rule, _Rule5 = Rule, _assertOperator).call(_Rule5, this);
    if (!_classPrivateFieldGet(_disallowMarshalTo, this)) {
      if (_classPrivateFieldGet(_allowMarshalTo, this)) {
        throw new TypeError("封送黑名单与封送白名单不能同时存在");
      }
      _classPrivateFieldSet(_disallowMarshalTo, this, /* @__PURE__ */new WeakSet());
    }
    _classPrivateFieldGet(_disallowMarshalTo, this).add(domain);
  }
  /**
   * ```plain
   * 检查给定的AccessAction是否被允许
   * ```
   *
   * @param {number} action
   * @returns {boolean}
   */
  isGranted(action) {var _Rule6;
    _assertClassBrand(Rule, _Rule6 = Rule, _assertOperator).call(_Rule6, this);
    if (!AccessAction.isAccessAction(action)) {
      throw new TypeError("参数 action 不是一个有效的操作");
    }
    return _classPrivateFieldGet(_permissions, this)[action];
  }
  /**
   * ```plain
   * 指定给定的AccessAction是否被允许
   * ```
   *
   * @param {number} action
   * @param {boolean} granted
   */
  setGranted(action, granted) {var _Rule7;
    _assertClassBrand(Rule, _Rule7 = Rule, _assertOperator).call(_Rule7, this);
    if (!AccessAction.isAccessAction(action)) {
      throw new TypeError("参数 action 不是一个有效的操作");
    }
    _classPrivateFieldGet(_permissions, this)[action] = !!granted;
  }
  /**
   * ```plain
   * 判断在给定的AccessAction与指定的参数下是否允许访问
   * ```
   *
   * @param {number} action
   * @param  {...any} args
   * @returns {boolean}
   */
  canAccess(action, ...args) {var _Rule8;
    _assertClassBrand(Rule, _Rule8 = Rule, _assertOperator).call(_Rule8, this);
    if (!this.isGranted(action)) {
      return false;
    }
    if (_classPrivateFieldGet(_accessControl, this) && !_classPrivateFieldGet(_accessControl, this).call(this, action, ...args)) {
      return false;
    }
    return true;
  }
  /**
   * ```plain
   * 设置当前的权限控制器
   *
   * 权限控制器形参是拦截器的对应参数
   * 返回值则控制本次访问是否允许
   * ```
   *
   * @param {(action: number, ...args: any[]) => boolean} accessControl
   */
  setAccessControl(accessControl) {var _Rule9;
    _assertClassBrand(Rule, _Rule9 = Rule, _assertOperator).call(_Rule9, this);
    if (typeof accessControl != "function") {
      throw new TypeError("无效的权限控制器");
    }
    if (_classPrivateFieldGet(_accessControl, this)) {
      throw new TypeError("权限控制器已经被设置");
    }
    _classPrivateFieldSet(_accessControl, this, accessControl);
  }
}function _assertOperator(thiz) {if (_classPrivateFieldGet(_domain, thiz) !== Domain.current) {throw new Error("当前不是 Rule 所属的运行域");}}
function buildGlobalIndexes(window2, selector) {
  const items = Array.isArray(selector) ? selector : selector.split("/").filter(Boolean);
  items.unshift(window2);
  const pathes = [items];
  const indexes = [];
  while (pathes.length) {
    const path = pathes.shift();
    if (path.length == 2) {
      if (!(path[1] instanceof RegExp)) {
        if (path[1] in path[0]) {
          indexes.push(path);
        }
        continue;
      }
      const root2 = path[0];
      const pattern2 = path[1];
      indexes.push(
        ...Reflect.ownKeys(root2).filter((k) => k in root2 && pattern2.test(typeof k == "string" ? k : `@${k.description}`)).map((k) => [root2, k])
      );
      continue;
    }
    if (!(path[1] instanceof RegExp)) {
      const root2 = path.shift();
      if (path[0] === "__proto__") {
        path[0] = Reflect.getPrototypeOf(root2);
      } else {
        path[0] = root2[path[0]];
      }
      if (!path[0]) {
        continue;
      }
      pathes.push(path);
      continue;
    }
    const root = path.shift();
    const pattern = path.shift();
    const keys = Reflect.ownKeys(root).filter((k) => k in root && pattern.test(typeof k == "string" ? k : `@${k.description}`));
    if (!keys.length) {
      continue;
    }
    pathes.push(...keys.map((k) => [root[k], ...path]));
  }
  return indexes;
}
const MAPPING_GLOBALS = Object.freeze([
"/Object",
"/Array",
"/Promise",
"/Date",
"/String",
"/Number",
"/Boolean",
"/BigInt",
"/RegExp",
"/Symbol",
"/Error",
"/TypeError",
"/SyntaxError",
"/RangeError",
"/EvalError",
"/ReferenceError",
"/Map",
"/Set",
"/WeakRef",
"/WeakMap",
"/WeakSet",
["/Object/Symbol(Symbol.hasInstance)", "Object[Symbol.hasInstance]"],
"/Object/prototype",
"/Array/prototype",
"/Function/prototype",
"/Promise/prototype",
"/Date/prototype",
"/String/prototype",
"/Number/prototype",
"/Boolean/prototype",
"/BigInt/prototype",
"/RegExp/prototype",
"/Symbol/prototype",
"/Error/prototype",
"/TypeError/prototype",
"/SyntaxError/prototype",
"/RangeError/prototype",
"/EvalError/prototype",
"/ReferenceError/prototype",
"/Map/prototype",
"/Set/prototype",
"/WeakRef/prototype",
"/WeakMap/prototype",
"/WeakSet/prototype",
["/Generator", "(function*(){})().constructor"],
["/AsyncGenerator", "(async function*(){})().constructor"],
["/Generator/prototype", "(function*(){})().constructor.prototype"],
["/AsyncGenerator/prototype", "(async function*(){})().constructor.prototype"],
["/GeneratorFunction/prototype", "(function*(){}).constructor.prototype"],
["/AsyncFunction/prototype", "(async()=>{}).constructor.prototype"],
["/AsyncGeneratorFunction/prototype", "(async function*(){}).constructor.prototype"],
"/JSON",
"/Proxy",
"/Math",
"/Reflect",
"/parseInt",
"/parseFloat",
"/isNaN",
"/isFinite"
// 危险对象不传递
// "/Function",
// ["/GeneratorFunction", "(function*(){}).constructor"],
// ["/AsyncFunction", "(async()=>{}).constructor"],
// ["/AsyncGeneratorFunction", "(async function*(){}).constructor"],
// "/eval",
]);
const MARSHALLED_LIST = Object.freeze([
"/setTimeout",
"/clearTimeout",
"/setInterval",
"/clearInterval",
"/setImmediate",
"/clearImmediate",
"/requestAnimationFrame",
"/cancelAnimationFrame",
"/requestIdleCallback",
"/cancelIdleCallback",
"/queueMicrotask",
"/MutationObserver",
// 根据狂神喵提供的问题
// 我们对console进行迁移
...Object.keys(console).map((key) => `/console/${key}`),
// 另外补充这两个可能的函数哦
"/alert",
"/confirm",
// 补充所有的事件喵
// 因为需要判断原型链，所以这里要让顶级域把它的事件类传过来喵
...Reflect.ownKeys(window).filter((key) => typeof key == "string").filter((key) => /^\w*?Event$/.test(key)).map((key) => `/${key}`)]
);
class Globals {






  /**
   * ```plain
   * 判断是否是顶级域的内建对象
   * ```
   *
   * @param {string|symbol} key
   * @returns {boolean}
   */
  static isBuiltinKey(key) {
    return key in _builtinKeys._;
  }
  /**
   * ```plain
   * 解析映射路径
   *
   * 如: /a/b/c => ["/a/b/c", window.a.b.c]
   * ```
   *
   * @param {string|string[]} path
   * @param {Window} window
   * @returns {[string, any]} [映射键名, 映射值]
   */
  static parseFrom(path, window2) {
    if (typeof path == "string") {
      const items = path.split("/").filter(Boolean);
      let obj = window2;
      for (const item of items) {
        if (!(obj = obj[item])) {
          break;
        }
      }
      return [path, obj];
    } else {
      return [path[0], window2.eval(path[1])];
    }
  }
  /**
   * ```plain
   * 解析映射路径为索引
   *
   * 如: /a/b/c => [window.a.b, "c"]
   * ```
   *
   * @param {string} path
   * @param {Window} window
   * @returns {[Object, string]} [索引对象, 索引键名]
   */
  static parseIndex(path, window2) {
    const items = path.split("/").filter(Boolean);
    const last = items.pop();
    let obj = window2;
    for (const item of items) {
      if (!(obj = obj[item])) {
        break;
      }
    }
    return [obj, last];
  }
  /**
   * ```plain
   * 初始化运行域的全局对象映射
   * ```
   *
   * @param {Domain} domain
   */
  static ensureDomainGlobals(domain) {
    if (!_globals._.has(domain)) {
      const window2 = domain[SandboxExposer](SandboxSignal_GetWindow);
      const globals = [/* @__PURE__ */new WeakMap(), {}];
      _globals._.set(domain, globals);
      if (_topGlobals._) {
        const marshalleds = _topGlobals._[2];
        for (const path of MARSHALLED_LIST) {
          const [obj, key] = Globals.parseIndex(path, window2);
          obj[key] = trapMarshal(Domain.topDomain, domain, marshalleds[path]);
        }
      } else {
        _topGlobals._ = globals;
        globals.push({});
        for (const path of MARSHALLED_LIST) {
          const [key, obj] = Globals.parseFrom(path, window2);
          if (obj == null) {
            continue;
          }
          globals[2][key] = obj;
        }
        for (const key of Reflect.ownKeys(window2)) {
          _builtinKeys._[key] = true;
        }
      }
      for (const path of MAPPING_GLOBALS) {
        const [key, obj] = Globals.parseFrom(path, window2);
        if (obj == null) {
          continue;
        }
        globals[0].set(obj, key);
        globals[1][key] = obj;
      }
    }
  }
  /**
   * ```plain
   * 将一个对象映射为全局键
   * ```
   *
   * @param {Domain} domain
   * @param {Object} obj
   */
  static findGlobalKey(domain, obj) {
    Globals.ensureDomainGlobals(domain);
    const globals = _globals._.get(domain);
    return globals[0].get(obj);
  }
  /**
   * ```plain
   * 将一个全局键映射为对象
   * ```
   *
   * @param {Domain} domain
   * @param {string} key
   */
  static findGlobalObject(domain, key) {
    Globals.ensureDomainGlobals(domain);
    const globals = _globals._.get(domain);
    return globals[1][key];
  }
  /**
   * ```plain
   * 将一个运行域的全局对象映射为另一个运行域的全局对象
   * ```
   *
   * @param {Object} obj
   * @param {Domain} sourceDomain
   * @param {Domain} targetDomain
   */
  static mapTo(obj, sourceDomain, targetDomain) {
    const key = Globals.findGlobalKey(sourceDomain, obj);
    if (!key) {
      return void 0;
    }
    return Globals.findGlobalObject(targetDomain, key);
  }
} /** @type {[WeakMap, Object, Object]} */var _topGlobals = { _: void 0 }; /** @type {WeakMap<Domain, [WeakMap, Object]>} */var _globals = { _: /* @__PURE__ */new WeakMap() }; /** @type {Record<string|symbol, true>} */var _builtinKeys = { _: {} };
const WRAPPING_LIST = [
"/setTimeout",
"/setInterval",
"/setImmediate",
"/requestAnimationFrame",
"/requestIdleCallback",
"/queueMicrotask",
"/EventTarget/prototype/addEventListener",
"/EventTarget/prototype/removeEventListener",
[/^HTML\w*?Element$/, "prototype", /^on[a-z0-9]+$/, "*"],
["IDBRequest", "prototype", /^on[a-z0-9]+$/, "*"],
["XMLHttpRequestEventTarget", "prototype", /^on[a-z0-9]+$/, "*"],
"/MutationObserver",
// 对于 cordova 的特殊处理
"/document/addEventListener",
"/document/removeEventListener",
"/window/addEventListener",
"/window/removeEventListener"
// "/HTMLCanvasElement/prototype/toBlob",
// "/DataTransferItem/prototype/getAsString",
// "/LaunchQueue/prototype/setConsumer",
// "/ResizeObserver",
// "/ReportingObserver",
// "/PerformanceObserver",
// "/IntersectionObserver",
];
class NativeWrapper {









  /**
   * ```plain
   * 初始化顶级运行域的Function
   * ```
   *
   * @param {Window} topGlobal
   */
  static initTopDomain(topGlobal) {
    if (_topFunction._) {
      throw new Error("NativeWrapper 已经初始化过了");
    }
    _topFunction._ = topGlobal.Function;
  }
  /**
   * ```plain
   * 对某个域的原生函数进行封装
   * ```
   *
   * @param {Window} global
   */
  static wrapInDomains(global) {
    _currentFunction._ = global.Function;
    for (const selector of WRAPPING_LIST) {
      NativeWrapper.wrapFunctions(global, selector);
    }
    _currentFunction._ = null;
  }
  /**
   * ```plain
   * 根据选择器对原生函数进行封装
   * ```
   *
   * @param {Window} global
   * @param {string|Array<string|symbol|RegExp>} selector
   */
  static wrapFunctions(global, selector) {
    let flags = 2;
    if (Array.isArray(selector)) {
      if (selector.length > 1 && selector[selector.length - 1] === "*") {
        flags |= 1;
        selector.splice(selector.length - 1, 1);
      }
    } else if (selector.length > 2 && selector.slice(-2) === "/*") {
      flags |= 1;
      selector = selector.slice(0, -2);
    }
    const indexes = buildGlobalIndexes(global, selector);
    for (const index of indexes) {
      NativeWrapper.wrapFunction(global, ...index, flags);
    }
  }
  /**
   * ```plain
   * 对于具体的原生函数进行封装
   * ```
   *
   * @param {Window} global
   * @param {Object} parent
   * @param {string|symbol} name
   * @param {number} flags
   */
  static wrapFunction(global, parent, name, flags) {
    if (flags & 1) {
      const descriptor = Reflect.getOwnPropertyDescriptor(parent, name);
      if (!descriptor || typeof descriptor.get != "function" || typeof descriptor.set != "function") {
        throw new TypeError("不支持的HTML实现");
      }
      descriptor.get = NativeWrapper.wrapGetter(descriptor.get);
      descriptor.set = NativeWrapper.wrapSetter(descriptor.set);
      Reflect.defineProperty(parent, name, descriptor);
    } else {
      const defaultFunction = parent[name];
      if (!defaultFunction) {
        return;
      }
      if (defaultFunction.prototype) {
        const wrappedApply = NativeWrapper.wrapApply(defaultFunction, flags);
        const wrappedConstruct = NativeWrapper.wrapConstruct(defaultFunction, flags);
        parent[name] = new Proxy(defaultFunction, {
          apply(target, thisArg, argArray) {
            return Reflect.apply(wrappedApply, thisArg, argArray);
          },
          construct(target, argArray, newTarget) {
            return Reflect.construct(wrappedConstruct, argArray, newTarget);
          }
        });
      } else {
        parent[name] = NativeWrapper.wrapApply(global === parent ? defaultFunction.bind(null) : defaultFunction, flags);
      }
    }
  }
  /**
   * ```plain
   * 将原生函数进行调用封装
   * ```
   *
   * @param {Function} func
   * @param {number} flags
   * @returns {Function}
   */
  static wrapApply(func, flags = 0) {
    const prototype = _currentFunction._.prototype;
    const wrapped = flags & 2 ? function (...args) {
      const list = args.map((a) => NativeWrapper.boxCallback(a, prototype));
      return ContextInvoker1(func, this, list);
    } : function (...args) {
      return ContextInvoker1(func, this, args);
    };
    Reflect.setPrototypeOf(wrapped, prototype);
    return wrapped;
  }
  /**
   * ```plain
   * 将原生函数进行构造封装
   * ```
   *
   * @param {Function} func
   * @param {number} flags
   * @returns {Function}
   */
  static wrapConstruct(func, flags = 0) {
    const prototype = _currentFunction._.prototype;
    const wrapped = flags & 2 ? function (...args) {
      const list = args.map((a) => NativeWrapper.boxCallback(a, prototype));
      return ContextInvoker2(func, list, new.target);
    } : function (...args) {
      return ContextInvoker2(func, args, new.target);
    };
    Reflect.setPrototypeOf(wrapped, prototype);
    return wrapped;
  }
  /**
   * ```plain
   * 将原生GETTER进行调用封装
   * ```
   *
   * @param {Function} func
   * @returns {(...args: any[]) => any}
   */
  static wrapGetter(func) {
    const prototype = _currentFunction._.prototype;
    const wrapped = function () {
      return NativeWrapper.unboxCallback(ContextInvoker1(func, this, []));
    };
    Reflect.setPrototypeOf(wrapped, prototype);
    return wrapped;
  }
  /**
   * ```plain
   * 将原生SETTER进行调用封装
   * ```
   *
   * @param {Function} func
   * @returns {(...args: any[]) => any}
   */
  static wrapSetter(func) {
    const prototype = _currentFunction._.prototype;
    const wrapped = function (value) {
      return ContextInvoker1(func, this, [NativeWrapper.boxCallback(value, prototype)]);
    };
    Reflect.setPrototypeOf(wrapped, prototype);
    return wrapped;
  }
  /**
   * ```plain
   * 将回调函数进行装箱
   * ```
   *
   * @param {Proxy} unboxed
   * @param {Function} prototype
   * @returns
   */
  static boxCallback(unboxed, prototype) {
    if (typeof unboxed != "function") {
      return unboxed;
    }
    let wrapped = _boxedMap._.get(unboxed);
    if (!wrapped) {
      wrapped = ContextInvokerCreator(
        {
          unboxed
          // 向封装函数提供unboxed函数
        },
        function (thiz, args, newTarget) {
          return newTarget ?
          // @ts-expect-error Sandbox
          Reflect.construct(this.unboxed, args, newTarget) :

          // @ts-expect-error Sandbox
          Reflect.apply(this.unboxed, thiz, args);

        }
      );
      wrapped[SandboxExposer] = (signal) => {
        if (signal === _unboxedFunction._) {
          return unboxed;
        }
      };
      Reflect.setPrototypeOf(wrapped, prototype);
      _boxedMap._.set(unboxed, wrapped);
    }
    _boxedSet._.add(wrapped);
    return wrapped;
  }
  /**
   * ```plain
   * 将回调函数进行拆箱
   * ```
   *
   * @param {Function} boxed
   * @returns
   */
  static unboxCallback(boxed) {
    if (!_boxedSet._.has(boxed)) {
      return boxed;
    }
    return boxed[SandboxExposer](_unboxedFunction._);
  }
}var _unboxedFunction = { _: /* @__PURE__ */Symbol("NativeWrapper.unboxedFunction") }; /** @type {WeakMap<Proxy, Function>} */var _boxedMap = { _: /* @__PURE__ */new WeakMap() }; /** @type {WeakSet<Function>} */var _boxedSet = { _: /* @__PURE__ */new WeakSet() }; /** @type {typeof Function?} */var _topFunction = { _: null }; /** @type {typeof Function?} */var _currentFunction = { _: null };
const ContextInvoker1 = window.replacedCI1;
const ContextInvoker2 = window.replacedCI2;
const ContextInvokerCreator = window.replacedCIC;var _targetMonitorsMap = /*#__PURE__*/new WeakMap();var _monitorsMap = /*#__PURE__*/new WeakMap();
class DomainMonitors {constructor() {


    /** @type {WeakMap<Object, Record<number, Set<Monitor>>>} */
    _classPrivateFieldInitSpec(this, _targetMonitorsMap, /* @__PURE__ */new WeakMap());
    /** @type {WeakMap<Domain, Record<number, Set<Monitor>>>} */
    _classPrivateFieldInitSpec(this, _monitorsMap, /* @__PURE__ */new WeakMap());}








































































































































































  /**
   * ```plain
   * 处理新的运行域
   * ```
   *
   * @param {Domain} newDomain
   */
  static handleNewDomain(newDomain) {
    const totalDomains = new Set(Domain[SandboxExposer2](SandboxSignal_ListDomain));
    for (const domain of totalDomains) {
      const instance = _domainMonitors._.get(domain);
      if (!instance) {
        continue;
      }
      _handleNewDomain.call(DomainMonitors, instance, newDomain);
    }
  }
  /**
   * ```plain
   * 分发 Monitor 监听事件
   * ```
   *
   * @param {Domain} sourceDomain
   * @param {Domain} targetDomain
   * @param {number} action
   * @param {Array} args
   * @returns
   */
  static dispatch(sourceDomain, targetDomain, action, args) {
    const nameds = {};
    let indexMap;
    switch (action) {
      case AccessAction.CALL:
        indexMap = {
          target: 0,
          thisArg: 1,
          arguments: 2
        };
        break;
      case AccessAction.NEW:
        indexMap = {
          target: 0,
          arguments: 1,
          newTarget: 2
        };
        break;
      case AccessAction.DEFINE:
        indexMap = {
          target: 0,
          property: 1,
          descriptor: 2
        };
        break;
      case AccessAction.DELETE:
      case AccessAction.DESCRIBE:
      case AccessAction.EXISTS:
        indexMap = {
          target: 0,
          property: 1
        };
        break;
      case AccessAction.READ:
        indexMap = {
          target: 0,
          property: 1,
          receiver: 2
        };
        break;
      case AccessAction.TRACE:
      case AccessAction.LIST:
      case AccessAction.SEAL:
        indexMap = {
          target: 0
        };
        break;
      case AccessAction.WRITE:
        indexMap = {
          target: 0,
          property: 1,
          value: 2,
          receiver: 3
        };
        break;
      case AccessAction.META:
        indexMap = {
          target: 0,
          prototype: 1
        };
        break;
      default:
        throw new TypeError("不支持的访问操作");
    }
    for (const key in indexMap) {
      nameds[key] = args[indexMap[key]];
    }
    Object.freeze(indexMap);
    Object.freeze(nameds);
    const monitorMap = _getMonitorsBy.call(DomainMonitors, sourceDomain, targetDomain, action, args[0]);
    const result = {
      preventDefault: false,
      stopPropagation: false,
      returnValue: void 0
    };
    if (!monitorMap || !monitorMap.length) {
      return result;
    }
    const access = {
      domain: targetDomain,
      action
    };
    const control = Object.freeze({
      preventDefault() {
        result.preventDefault = true;
      },
      stopPropagation() {
        result.stopPropagation = true;
      },
      /**
       * @param {string} name
       * @param {any} value
       */
      overrideParameter(name, value) {
        if (!(name in indexMap)) {
          throw new TypeError(`参数 ${name} 没有找到`);
        }
        args[indexMap[name]] = value;
      },
      /**
       * @param {undefined} value
       */
      setReturnValue(value) {
        result.returnValue = value;
      },
      throwDenied(message = null) {
        throw new RangeError(message || "封送对象的源运行域禁止了此项操作");
      }
    });
    for (const monitor of monitorMap) {
      Monitor[SandboxExposer2](SandboxSignal_DiapatchMonitor, monitor, access, nameds, control);
      if (result.stopPropagation) {
        break;
      }
    }
    return result;
  }
  /**
   * ```plain
   * 安装一个 Monitor 监控
   * ```
   *
   * @param {Monitor} monitor
   */
  static installMonitor(monitor) {
    const domain = monitor.domain;
    let instance = _domainMonitors._.get(domain);
    if (!instance) {
      _domainMonitors._.set(domain, instance = new DomainMonitors());
    }
    _installMonitor.call(DomainMonitors, instance, monitor);
  }
  /**
   * ```plain
   * 卸载一个 Monitor 监控
   * ```
   *
   * @param {Monitor} monitor
   */
  static uninstallMonitor(monitor) {
    const domain = monitor.domain;
    const instance = _domainMonitors._.get(domain);
    if (instance) {
      _uninstallMonitor.call(DomainMonitors, instance, monitor);
    }
  }
} /**
 * ```plain
 * 在当前运行域安装一个 Monitor
 * ```
 *
 * @param {DomainMonitors} thiz
 * @param {Monitor} monitor
 */function _installMonitor(thiz, monitor) {const [actions, allowDomains, disallowDomains, targets] = Monitor[SandboxExposer2](SandboxSignal_ExposeInfo, monitor);function addToActionMap(actionMap) {for (const action of actions) {let monitorMap = actionMap[action];if (!monitorMap) {monitorMap = actionMap[action] = /* @__PURE__ */new Set();}monitorMap.add(monitor);}}if (targets) {for (const target of targets) {let actionMap = _classPrivateFieldGet(_targetMonitorsMap, thiz).get(target);if (!actionMap) {_classPrivateFieldGet(_targetMonitorsMap, thiz).set(target, actionMap = {});}addToActionMap(actionMap);}return;}const domainList = [];if (!allowDomains) {const totalDomains = new Set(Domain[SandboxExposer2](SandboxSignal_ListDomain));totalDomains.delete(monitor.domain);if (disallowDomains) {for (const domain of disallowDomains) {totalDomains.delete(domain);}}domainList.push(...totalDomains);} else {domainList.push(...allowDomains);}for (const domain of domainList) {let actionMap = _classPrivateFieldGet(_monitorsMap, thiz).get(domain);if (!actionMap) {_classPrivateFieldGet(_monitorsMap, thiz).set(domain, actionMap = {});}addToActionMap(actionMap);}} /**
 * ```plain
 * 从当前运行域卸载一个 Monitor
 * ```
 *
 * @param {DomainMonitors} thiz
 * @param {Monitor} monitor
 */function _uninstallMonitor(thiz, monitor) {const [actions, allowDomains, disallowDomains, targets] = Monitor[SandboxExposer2](SandboxSignal_ExposeInfo, monitor);function removeFromActionMap(actionMap) {for (const action of actions) {const monitorMap = actionMap[action];if (!monitorMap) {continue;}monitorMap.delete(monitor);}}if (targets) {for (const target of targets) {const actionMap = _classPrivateFieldGet(_targetMonitorsMap, thiz).get(target);if (!actionMap) {continue;}removeFromActionMap(actionMap);}return;}const domainList = [];if (!allowDomains) {const totalDomains = new Set(Domain[SandboxExposer2](SandboxSignal_ListDomain));if (disallowDomains) {for (const domain of disallowDomains) {totalDomains.delete(domain);}}domainList.push(...totalDomains);} else {domainList.push(...allowDomains);}for (const domain of domainList) {const actionMap = _classPrivateFieldGet(_monitorsMap, thiz).get(domain);if (!actionMap) {continue;}removeFromActionMap(actionMap);}} /**
 * ```plain
 * 获取当前运行域封送到目标运行域的所有符合条件的 Monitor
 * ```
 *
 * @param {Domain} sourceDomain
 * @param {Domain} targetDomain
 * @param {number} action
 * @param {Object} target
 * @returns {Array<Monitor>?}
 */function _getMonitorsBy(sourceDomain, targetDomain, action, target) {const instance = _domainMonitors._.get(sourceDomain);if (!instance) {return null;}const targetActionMap = _classPrivateFieldGet(_targetMonitorsMap, instance).get(target);const targetMonitors = targetActionMap && targetActionMap[action];const actionMap = _classPrivateFieldGet(_monitorsMap, instance).get(targetDomain);const actionMonitors = actionMap && actionMap[action];let array = null;if (targetMonitors) {array = [...targetMonitors];}if (actionMonitors) {if (!array) {array = [...actionMonitors];} else {array.push(...actionMonitors);}}return array;} /**
 * ```plain
 * 对新的运行域进行 Monitor 安装
 * ```
 *
 * @param {DomainMonitors} thiz
 * @param {Domain} domain
 */function _handleNewDomain(thiz, domain) {let actionMap = _classPrivateFieldGet(_monitorsMap, thiz).get(domain);for (const monitor of Monitor[SandboxExposer2](SandboxSignal_ListMonitor)) {if (monitor.domain === domain) {continue;}const [actions, allowDomains, disallowDomains, targets] = Monitor[SandboxExposer2](SandboxSignal_ExposeInfo, monitor);if (targets) {continue;}if (allowDomains && !allowDomains.has(domain)) {continue;}if (disallowDomains && disallowDomains.has(domain)) {continue;}if (!actionMap) {_classPrivateFieldGet(_monitorsMap, thiz).set(domain, actionMap = {});}for (const action of actions) {let monitors = actionMap[action];if (!monitors) {monitors = actionMap[action] = /* @__PURE__ */new Set();}monitors.add(monitor);}}} /** @type {WeakMap<Domain, DomainMonitors>} */var _domainMonitors = { _: /* @__PURE__ */new WeakMap() };var _domain2 = /*#__PURE__*/new WeakMap();var _allowDomains = /*#__PURE__*/new WeakMap();var _disallowDomains = /*#__PURE__*/new WeakMap();var _actions = /*#__PURE__*/new WeakMap();var _checkInfo = /*#__PURE__*/new WeakMap();var _filter = /*#__PURE__*/new WeakMap();var _handler = /*#__PURE__*/new WeakMap();class Monitor {constructor() {/** @type {Domain} */_classPrivateFieldInitSpec(this, _domain2, void 0); /** @type {Set<Domain>?} */_classPrivateFieldInitSpec(this, _allowDomains, null); /** @type {Set<Domain>?} */_classPrivateFieldInitSpec(this, _disallowDomains, null); /** @type {Set<number>} */_classPrivateFieldInitSpec(this, _actions, /* @__PURE__ */new Set()); /** @type {Record<string, Set>} */_classPrivateFieldInitSpec(this, _checkInfo, {}); /** @type {Function?} */_classPrivateFieldInitSpec(this, _filter, null); /** @type {Function?} */_classPrivateFieldInitSpec(this, _handler, null);_classPrivateFieldSet(_domain2, this, Domain.current);} /**
   * ```plain
   * 检查当前是否是 Monitor 所属的运行域
   * ```
   *
   * @param {Monitor} thiz
   */ /**
   * ```plain
   * 获取 Monitor 所属的运行域
   * ```
   */get domain() {return _classPrivateFieldGet(_domain2, this);} /**
   * ```plain
   * 指定 Monitor 可以监听的运行域
   * 默认监听封送到的所有运行域
   * ```
   *
   * @param  {...Domain} domains
   * @returns {this}
   */
  allow(...domains) {var _Monitor;
    _assertClassBrand(Monitor, _Monitor = Monitor, _assertOperator3).call(_Monitor, this);
    if (this.isStarted) {
      throw new Error("Monitor 在启动期间不能修改");
    }
    if (!domains.length) {
      throw new TypeError("运行域至少要有一个");
    }
    for (const domain of domains) {
      if (!(domain instanceof Domain)) {
        throw new TypeError("无效的运行域");
      }
      if (domain === _classPrivateFieldGet(_domain2, this)) {
        throw new TypeError("Monitor 不能监听自己");
      }
    }
    if (_classPrivateFieldGet(_allowDomains, this)) {
      for (const domain of domains) {
        _classPrivateFieldGet(_allowDomains, this).add(domain);
      }
    } else if (_classPrivateFieldGet(_disallowDomains, this)) {
      for (const domain of domains) {
        _classPrivateFieldGet(_disallowDomains, this).delete(domain);
      }
    } else {
      _classPrivateFieldSet(_allowDomains, this, new Set(domains));
    }
    return this;
  }
  /**
   * ```plain
   * 指定 Monitor 不可监听的运行域
   * 默认监听封送到的所有运行域
   * ```
   *
   * @param  {...Domain} domains
   * @returns {this}
   */
  disallow(...domains) {var _Monitor2;
    _assertClassBrand(Monitor, _Monitor2 = Monitor, _assertOperator3).call(_Monitor2, this);
    if (this.isStarted) {
      throw new Error("Monitor 在启动期间不能修改");
    }
    if (!domains.length) {
      throw new TypeError("运行域至少要有一个");
    }
    for (const domain of domains) {
      if (!(domain instanceof Domain)) {
        throw new TypeError("无效的运行域");
      }
    }
    if (_classPrivateFieldGet(_disallowDomains, this)) {
      for (const domain of domains) {
        _classPrivateFieldGet(_disallowDomains, this).add(domain);
      }
    } else if (_classPrivateFieldGet(_allowDomains, this)) {
      for (const domain of domains) {
        _classPrivateFieldGet(_allowDomains, this).delete(domain);
      }
    } else {
      _classPrivateFieldSet(_disallowDomains, this, new Set(domains));
    }
    return this;
  }
  /**
   * ```plain
   * 指定 Monitor 监听的访问动作
   * ```
   *
   * @param  {...number} action
   * @returns {this}
   */
  action(...action) {var _Monitor3;
    _assertClassBrand(Monitor, _Monitor3 = Monitor, _assertOperator3).call(_Monitor3, this);
    if (this.isStarted) {
      throw new Error("Monitor 在启动期间不能修改");
    }
    if (action.length == 0 || !action.every(AccessAction.isAccessAction)) {
      throw new TypeError("无效的访问动作");
    }
    for (const item of action) {
      _classPrivateFieldGet(_actions, this).add(item);
    }
    return this;
  }
  /**
   *
   * @typedef {"target" | "thisArg" | "arguments"
   *     | "newTarget" | "property" | "descriptor"
   *     | "receiver" | "prototype" | "value"
   * } PropertyKey
   *
   * @typedef {{
   *     domain: Domain,
   *     action: number,
   * }} Access
   *
   * @typedef {{
   *     target: Object,
   *     thisArg?: Object,
   *     arguments?: Array<any>,
   *     newTarget?: Function,
   *     property?: string | symbol,
   *     descriptor?: {
   *         value?: any,
   *         writable?: boolean,
   *         get?: () => any,
   *         set?: (value: any) => void,
   *         enumerable?: boolean,
   *         configurable?: boolean,
   *     },
   *     receiver?: Object,
   *     prototype?: Object,
   *     value?: any,
   * }} Nameds
   *
   * @typedef {{
   *     preventDefault: () => void,
   *     stopPropagation: () => void,
   *     overrideParameter: (name: PropertyKey, value: any) => void,
   *     setReturnValue: (value: any) => void,
   *     throwDenied: (message?: string) => never,
   * }} Control
   *
   */
  /**
   * ```plain
   * 指定 Monitor 监听的命名参数
   *
   * 命名参数可能如下:
   * target: 监听的对象，访问动作：所有
   * thisArg: 调用的this对象，访问动作：CALL
   * arguments: 调用的参数，访问动作：CALL, NEW
   * newTarget: 构造的new.target，访问动作：NEW
   * property: 访问的属性，访问动作：DEFINE, DELETE, DESCRIBE, EXISTS, READ, WRITE
   * descriptor: 定义的属性描述符，访问动作：DEFINE
   * receiver: 设置或读取的this对象，访问动作：READ, WRITE
   * prototype: 定义的原型，访问动作：META
   * value: 设置的新值，访问动作：WRITE
   * ```
   *
   * @param {PropertyKey} name 命名参数名称
   * @param  {...any} values 命名参数可能的值
   * @returns {this}
   */
  require(name, ...values) {var _Monitor4;
    _assertClassBrand(Monitor, _Monitor4 = Monitor, _assertOperator3).call(_Monitor4, this);
    if (this.isStarted) {
      throw new Error("Monitor 在启动期间不能修改");
    }
    if (typeof name != "string") {
      throw new TypeError("无效的检查名称");
    }
    if (!values.length) {
      return this;
    }
    let info = _classPrivateFieldGet(_checkInfo, this)[name];
    if (!info) {
      info = _classPrivateFieldGet(_checkInfo, this)[name] = /* @__PURE__ */new Set();
    }
    for (const value of values) {
      info.add(value);
    }
    return this;
  }
  /**
   * ```plain
   * 指定 Monitor 监听的过滤器
   *
   * 回调参数 nameds 是一个对象，包含了 Monitor 监听的命名参数
   * ```
   *
   * @param {(access: Access, nameds: Nameds) => boolean} filter 要指定的过滤器
   * @returns {this}
   */
  filter(filter) {var _Monitor5;
    _assertClassBrand(Monitor, _Monitor5 = Monitor, _assertOperator3).call(_Monitor5, this);
    if (this.isStarted) {
      throw new Error("Monitor 在启动期间不能修改");
    }
    if (typeof filter != "function") {
      throw new TypeError("无效的过滤器");
    }
    _classPrivateFieldSet(_filter, this, filter);
    return this;
  }
  /**
   * ```plain
   * 指定 Monitor 监听的回调函数
   *
   * 回调参数 nameds 是一个对象，包含了 Monitor 监听的命名参数
   * 回调参数 control 是一个对象，提供本次监听的控制函数
   * control.preventDefault(value) 阻止默认的行为，并将设定的返回值作为本次代理访问的返回值
   * control.stopPropagation() 阻断后续的监听器，但不会阻止默认行为
   * control.overrideParameter(name, value) 覆盖本次监听的命名参数
   * control.setReturnValue(value) 设置本次代理访问的返回值，可以覆盖之前监听器设置的返回值
   * ```
   *
   * @param {(access: Access, nameds: Nameds, control: Control) => void} handler
   * @returns {this}
   */
  then(handler) {var _Monitor6;
    _assertClassBrand(Monitor, _Monitor6 = Monitor, _assertOperator3).call(_Monitor6, this);
    if (this.isStarted) {
      throw new Error("Monitor 在启动期间不能修改");
    }
    if (typeof handler != "function") {
      throw new TypeError("无效的回调");
    }
    _classPrivateFieldSet(_handler, this, handler);
    return this;
  }
  /**
   * ```plain
   * 判断 Monitor 是否已经启动
   * ```
   *
   * @type {boolean}
   */
  get isStarted() {
    return _monitorSet._.has(this);
  }
  /**
   * ```plain
   * 启动 Monitor
   * ```
   */
  start() {var _Monitor7;
    _assertClassBrand(Monitor, _Monitor7 = Monitor, _assertOperator3).call(_Monitor7, this);
    if (this.isStarted) {
      throw new Error("Monitor 已经启动");
    }
    if (typeof _classPrivateFieldGet(_handler, this) != "function") {
      throw new Error("Monitor 未指定回调函数");
    }
    _monitorSet._.add(this);
    DomainMonitors.installMonitor(this);
  }
  /**
   * ```plain
   * 停止 Monitor
   * ```
   */
  stop() {var _Monitor8;
    _assertClassBrand(Monitor, _Monitor8 = Monitor, _assertOperator3).call(_Monitor8, this);
    if (!this.isStarted) {
      throw new Error("Monitor 还未启动");
    }
    DomainMonitors.uninstallMonitor(this);
    _monitorSet._.delete(this);
  }
  /**
   * ```plain
   * 向外暴露 Monitor 监听的相关数据
   * ```
   *
   * @param {Monitor} thiz
   */












































  /**
   * @param {Symbol} signal
   * @param  {...any} args
   */
  static [SandboxExposer2](signal, ...args) {var _Monitor0, _Monitor1;
    switch (signal) {
      case SandboxSignal_DiapatchMonitor:
        return _assertClassBrand(Monitor, _Monitor0 = Monitor, _handle).call(_Monitor0, ...args);
      case SandboxSignal_ListMonitor:
        return _monitorSet._;
      case SandboxSignal_ExposeInfo:
        return _assertClassBrand(Monitor, _Monitor1 = Monitor, _exposeInfo).call(_Monitor1, ...args);
    }
  }
}_Monitor10 = Monitor;function _assertOperator3(thiz) {if (_classPrivateFieldGet(_domain2, thiz) !== Domain.current) {throw new Error("当前不是 Monitor 所属的运行域");}}function _exposeInfo(thiz) {return [_classPrivateFieldGet(_actions, thiz), _classPrivateFieldGet(_allowDomains, thiz), _classPrivateFieldGet(_disallowDomains, thiz), _classPrivateFieldGet(_checkInfo, thiz)["target"]];} /**
 * ```plain
 * 检查 Monitor 监听的命名参数是否符合要求
 * ```
 *
 * @param {Record<string, any>} nameds
 * @param {Record<string, Set>} checkInfo
 */function _check(nameds, checkInfo) {for (const [key, value] of Object.entries(nameds)) {if (key in checkInfo) {if (!checkInfo[key].has(value)) {return false;}}}return true;} /**
 * ```plain
 * 处理 Monitor 监听事件
 * ```
 *
 * @param {Monitor} thiz
 * @param {number} access
 * @param {Nameds} nameds
 * @param {Control} control
 */function _handle(thiz, access, nameds, control) {var _Monitor9;if (!_assertClassBrand(_Monitor10, _Monitor9 = _Monitor10, _check).call(_Monitor9, nameds, _classPrivateFieldGet(_checkInfo, thiz))) {return;}const filter = _classPrivateFieldGet(_filter, thiz);if (typeof filter === "function" && !filter(access, nameds)) {return;}if (typeof _classPrivateFieldGet(_handler, thiz) !== "function") {throw new TypeError("Monitor 未指定回调函数");}_classPrivateFieldGet(_handler, thiz).call(thiz, access, nameds, control);} /** @type {Set<Monitor>} */var _monitorSet = { _: /* @__PURE__ */new Set() };class Marshal {constructor() {throw new TypeError("Marshal 类无法被构造");} /**
   * ```plain
   * 判断是否应该封送
   * ```
   *
   * @param {any} obj
   * @returns {boolean}
   */





















































  /**
   * ```plain
   * 判断某个对象是否指定了封送规则
   * ```
   *
   * @param {Object} obj
   * @returns {boolean}
   */
  static hasRule(obj) {
    return _marshalRules._.has(obj);
  }
  /**
   * ```plain
   * 指定某个对象的封送规则
   * ```
   *
   * @param {Object} obj
   * @param {Rule} rule
   */
  static setRule(obj, rule) {var _Marshal;
    if (_marshalledProxies._.has(obj)) {
      throw new ReferenceError("无法为封送对象设置封送规则");
    }
    const ref = _assertClassBrand(Marshal, _Marshal = Marshal, _ensureRuleRef).call(_Marshal, obj);
    if (ref.rule) {
      throw new ReferenceError("对象的封送规则已经被设置");
    }
    ref.rule = rule;
  }
  /**
   * ```plain
   * 判断某个对象是否是其他运行域被封送的对象
   * ```
   *
   * @param {Object} obj
   * @returns {boolean}
   */
  static isMarshalled(obj) {
    return _marshalledProxies._.has(obj);
  }
  /**
   * ```plain
   * 获取封送对象的源运行域
   * ```
   *
   * @param {Object} obj
   * @returns {Domain?}
   */
  static getMarshalledDomain(obj) {var _Marshal2;
    if (!_marshalledProxies._.has(obj)) {
      return null;
    }
    const [domain] = _assertClassBrand(Marshal, _Marshal2 = Marshal, _revertProxy).call(_Marshal2, obj);
    return domain;
  }
  /**
   * ```plain
   * 对于封送或未封送的函数执行转字符串操作
   * ```
   *
   * @param {Function} func
   */
  static decompileFunction(func) {
    if (typeof func !== "function") {
      throw new TypeError("无效的函数对象");
    }
    if (_marshalledProxies._.has(func)) {var _Marshal3;
      [, func] = _assertClassBrand(Marshal, _Marshal3 = Marshal, _revertProxy).call(_Marshal3, func);
    }
    const refs = Sandbox[SandboxExposer2](SandboxSignal_TryFunctionRefs, func);
    if (refs) {
      return refs;
    }
    return Function.prototype.toString.call(func);
  }
  /**
   * ```plain
   * 判断给定的参数列表和函数体字符串是否可以构造一个合法的函数
   * ```
   *
   * @typedef {"async"|"generator"|"agenerator"|"any"|null} FunctionType
   *
   * @param {string|string[]} paramList
   * @param {string} funcBody
   * @param {FunctionType} [type = null]
   */
  static canCreateFunction(paramList, funcBody, type = null) {
    if (Array.isArray(paramList)) {
      paramList = paramList.join(",");
    }
    if (type == "any") {
      return ["async", "generator", "agenerator", null].some((t) => Marshal.canCreateFunction(t, paramList, funcBody));
    }
    try {
      switch (type) {
        default:
          new Function(paramList, funcBody);
          break;
        case "generator":
          new GeneratorFunction(paramList, funcBody);
          break;
        case "async":
          new AsyncFunction(paramList, funcBody);
          break;
        case "agenerator":
          new AsyncGeneratorFunction(paramList, funcBody);
          break;
      }
    } catch (e) {
      return false;
    }
    return true;
  }
  /**
   * ```plain
   * 陷入某个运行域并执行代码
   * ```
   *
   * @param {Domain} domain
   * @param {() => any} action
   */


















































































































































































































































































































































































































































  /**
   * @param {Symbol} signal
   * @param {...any} args
   */
  static [SandboxExposer2](signal, ...args) {var _Marshal45, _Marshal46, _Marshal47, _Marshal48;
    switch (signal) {
      case SandboxSignal_Marshal:
        return _assertClassBrand(Marshal, _Marshal45 = Marshal, _marshal).call(_Marshal45, ...args);
      case SandboxSignal_MarshalArray:
        return _assertClassBrand(Marshal, _Marshal46 = Marshal, _marshalArray).call(_Marshal46, ...args);
      case SandboxSignal_UnpackProxy:
        return _assertClassBrand(Marshal, _Marshal47 = Marshal, _revertProxy).call(_Marshal47, ...args);
      case SandboxSignal_TrapDomain:
        return _assertClassBrand(Marshal, _Marshal48 = Marshal, _trapDomain).call(_Marshal48, ...args);
    }
  }
}_Marshal49 = Marshal;function _shouldMarshal(obj) {if (obj === _Marshal49 || obj === Rule || obj === AccessAction || obj === Domain || obj === Sandbox || obj instanceof Domain) {return false;}return true;} /**
 * ```plain
 * 判断是否禁止封送
 * ```
 *
 * @param {any} obj
 * @returns {boolean}
 */function _strictMarshal(obj) {return obj instanceof Sandbox || obj instanceof Rule || obj instanceof Monitor;} /**
 * ```plain
 * 拆除封送代理
 * ```
 *
 * @typedef {[
 *     Domain,
 *     Object,
 * ]} Reverted
 *
 * @param {any} proxy
 * @returns {Reverted}
 */function _revertProxy(proxy) {return [proxy[_sourceDomain._], proxy[_revertTarget._]];} /**
 * ```plain
 * 检查封送缓存
 * ```
 *
 * @param {Object} obj
 * @param {Domain} domain
 * @returns {Object?}
 */function _cacheProxy(obj, domain) {return domain[SandboxExposer](SandboxSignal_GetMarshalledProxy, obj);} /**
 * ```plain
 * 获取指定对象的封送规则引用
 * ```
 *
 * @param {Object} obj
 * @returns {{rule: Rule}}
 */function _ensureRuleRef(obj) {let rule = _marshalRules._.get(obj);if (!rule) {_marshalRules._.set(obj, rule = { rule: null });}return rule;}function _trapDomain(domain, action) {const prevDomain = Domain.current;if (prevDomain === domain) {return console.warn("trapDomain 处于相同 domain"), action();}Domain[SandboxExposer2](SandboxSignal_EnterDomain, domain);try {return action();} catch (e) {var _Marshal4;throw _assertClassBrand(_Marshal49, _Marshal4 = _Marshal49, _marshal).call(_Marshal4, e, prevDomain);} finally {Domain[SandboxExposer2](SandboxSignal_ExitDomain);}} /**
 * ```plain
 * 封送数组
 * ```
 *
 * @param {Array} array
 * @param {Domain} targetDomain
 * @returns {Array}
 */function _marshalArray(array, targetDomain) {if (isPrimitive(array)) {return array;}const window2 = targetDomain[SandboxExposer](SandboxSignal_GetWindow);const newArray = new window2.Array(array.length);for (let i = 0; i < newArray.length; i++) {var _Marshal5;newArray[i] = _assertClassBrand(_Marshal49, _Marshal5 = _Marshal49, _marshal).call(_Marshal5, array[i], targetDomain);}return newArray;} /**
 * ```plain
 * 封送对象
 * ```
 *
 * @param {Object} object
 * @param {Domain} targetDomain
 * @returns {Object}
 */function _marshalObject(object, targetDomain) {if (isPrimitive(object)) {return object;}const window2 = targetDomain[SandboxExposer](SandboxSignal_GetWindow);const newObject = new window2.Object();for (const key of Reflect.ownKeys(object)) {var _Marshal6;newObject[key] = _assertClassBrand(_Marshal49, _Marshal6 = _Marshal49, _marshal).call(_Marshal6, object[key], targetDomain);}return newObject;} /**
 * ```plain
 * 根据目标对象的特征复制一个基本对象
 * ```
 *
 * @param {Object} src
 * @returns {any}
 */function _clonePureObject(src) {let cloned;if (typeof src === "function") {const descriptor = Reflect.getOwnPropertyDescriptor(src, "prototype");if (descriptor && descriptor.value && !descriptor.enumerable && !descriptor.configurable) {cloned = function () {};} else {cloned = () => {};}} else if (Array.isArray(src)) {cloned = [];} else {cloned = {};}Reflect.setPrototypeOf(cloned, null);return cloned;} /**
 * ```plain
 * 封送核心函数
 * ```
 *
 * @param {Object} obj
 * @param {Domain} targetDomain
 * @returns {Object}
 */function _marshal(obj, targetDomain) {var _Marshal7, _Marshal8, _Marshal9, _Marshal0, _Marshal1, _Marshal10;if (isPrimitive(obj)) {return obj;}let [sourceDomain, target] = _marshalledProxies._.has(obj) ? _assertClassBrand(_Marshal49, _Marshal7 = _Marshal49, _revertProxy).call(_Marshal7, obj) : [Domain.current, obj];if (sourceDomain === targetDomain) {return target;}if (_assertClassBrand(_Marshal49, _Marshal8 = _Marshal49, _strictMarshal).call(_Marshal8, target) || sourceDomain.isUnsafe(target)) {throw new TypeError("对象无法封送");}if (!_assertClassBrand(_Marshal49, _Marshal9 = _Marshal49, _shouldMarshal).call(_Marshal9, target)) {return target;}const mapped = Globals.mapTo(target, sourceDomain, targetDomain);if (mapped != null) {return mapped;}if (sourceDomain.isError(target)) {const errorCtor = target.constructor;const mappedCtor = Globals.mapTo(errorCtor, sourceDomain, targetDomain);if (mappedCtor) {const newError = new mappedCtor();const silentAccess = (o, p, d) => {try {if (typeof p == "function") {return p(o);} else {return o[p];}} catch (e) {return d;}};const pinValue = (o, p, v) => {Reflect.defineProperty(o, p, { get: () => v, set: () => {}, configurable: false });};const name = String(silentAccess(target, "name", "#无法获取错误名#"));const message = String(silentAccess(target, "message", "#无法获取错误消息#"));const stack = String(silentAccess(target, "stack", "#无法获取调用栈#"));const string = silentAccess(target, String, "#无法获取错误信息#");pinValue(newError, "name", name);pinValue(newError, "message", message);pinValue(newError, "stack", stack);pinValue(newError, "toString", () => string);const errorReporter = ErrorManager.getErrorReporter(target);ErrorManager.setErrorReporter(newError, errorReporter || new ErrorReporter(target));return newError;}}const ruleRef = _assertClassBrand(_Marshal49, _Marshal0 = _Marshal49, _ensureRuleRef).call(_Marshal0, target);const rule = ruleRef.rule;if (rule && !rule.canMarshalTo(targetDomain)) {throw new TypeError("无法将对象封送到目标运行域");}const cached = _assertClassBrand(_Marshal49, _Marshal1 = _Marshal49, _cacheProxy).call(_Marshal1, target, targetDomain);if (cached) {return cached;}const pure = _assertClassBrand(_Marshal49, _Marshal10 = _Marshal49, _clonePureObject).call(_Marshal10, target);const proxy = new Proxy(pure, { // 设置属性方便调试
      // @ts-expect-error Sandbox
      $target: target, $sourceDomain: sourceDomain, $targetDomain: targetDomain, apply(_, thisArg, argArray) {const defaultApply = () => {var _Marshal11, _Marshal12, _Marshal13;const marshalledThis = _assertClassBrand(_Marshal49, _Marshal11 = _Marshal49, _marshal).call(_Marshal11, thisArg, sourceDomain);const marshalledArgs = _assertClassBrand(_Marshal49, _Marshal12 = _Marshal49, _marshalArray).call(_Marshal12, argArray, sourceDomain);return _assertClassBrand(_Marshal49, _Marshal13 = _Marshal49, _trapDomain).call(_Marshal13, sourceDomain, () => {var _Marshal15;const rule2 = ruleRef.rule;if (rule2 && !rule2.canAccess(AccessAction.CALL, target, marshalledThis, marshalledArgs)) {throw new ReferenceError("封送对象的源运行域禁止了此项操作");}const args = [target, marshalledThis, marshalledArgs];const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.CALL, args);if (dispatched.preventDefault) {var _Marshal14;return _assertClassBrand(_Marshal49, _Marshal14 = _Marshal49, _marshal).call(_Marshal14, dispatched.returnValue, targetDomain);}const result = Reflect.apply(...args);return _assertClassBrand(_Marshal49, _Marshal15 = _Marshal49, _marshal).call(_Marshal15, result, targetDomain);});};if (Domain.current !== targetDomain) {var _Marshal16;return _assertClassBrand(_Marshal49, _Marshal16 = _Marshal49, _trapDomain).call(_Marshal16, targetDomain, defaultApply);}return defaultApply();}, construct(_, argArray, newTarget) {var _Marshal17, _Marshal18, _Marshal19;const marshalledArgs = _assertClassBrand(_Marshal49, _Marshal17 = _Marshal49, _marshalArray).call(_Marshal17, argArray, sourceDomain);const marshalledNewTarget = _assertClassBrand(_Marshal49, _Marshal18 = _Marshal49, _marshal).call(_Marshal18, newTarget, sourceDomain);return _assertClassBrand(_Marshal49, _Marshal19 = _Marshal49, _trapDomain).call(_Marshal19, sourceDomain, () => {var _Marshal21;const rule2 = ruleRef.rule;if (rule2 && !rule2.canAccess(AccessAction.NEW, target, argArray, newTarget)) {throw new ReferenceError("封送对象的源运行域禁止了此项操作");}const args = [target, marshalledArgs, marshalledNewTarget];const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.NEW, args);if (dispatched.preventDefault) {var _Marshal20;return _assertClassBrand(_Marshal49, _Marshal20 = _Marshal49, _marshal).call(_Marshal20, dispatched.returnValue, targetDomain);}const result = Reflect.construct(...args);return _assertClassBrand(_Marshal49, _Marshal21 = _Marshal49, _marshal).call(_Marshal21, result, targetDomain);});}, defineProperty(_, property, attributes) {var _Marshal25;const isSourceDomain = sourceDomain === Domain.current;if (!isSourceDomain) {let getter = attributes.get;let setter = attributes.set;if (typeof getter == "function") {var _Marshal22;getter = _assertClassBrand(_Marshal49, _Marshal22 = _Marshal49, _marshal).call(_Marshal22, getter, sourceDomain);}if (typeof setter == "function") {var _Marshal23;setter = _assertClassBrand(_Marshal49, _Marshal23 = _Marshal49, _marshal).call(_Marshal23, setter, sourceDomain);}const window2 = sourceDomain[SandboxExposer](SandboxSignal_GetWindow);const descriptor = new window2.Object();if ("value" in attributes) {var _Marshal24;descriptor.value = _assertClassBrand(_Marshal49, _Marshal24 = _Marshal49, _marshal).call(_Marshal24, attributes.value, sourceDomain);}if ("get" in attributes) {descriptor.get = getter;}if ("set" in attributes) {descriptor.set = setter;}if ("writable" in attributes) {descriptor.writable = !!attributes.writable;}if ("enumerable" in attributes) {descriptor.enumerable = !!attributes.enumerable;}if ("configurable" in attributes) {descriptor.configurable = !!attributes.configurable;}attributes = descriptor;}const domainTrapAction = () => {const rule2 = ruleRef.rule;if (rule2 && !rule2.canAccess(AccessAction.DEFINE, target, property, attributes)) {throw new ReferenceError("封送对象的源运行域禁止了此项操作");}const args = [target, property, attributes];const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.DEFINE, args);if (dispatched.preventDefault) {return !!dispatched.returnValue;}const success = Reflect.defineProperty(...args);if (success && target === args[0]) {attributes = Reflect.getOwnPropertyDescriptor(...args);if (!attributes.configurable) {Reflect.defineProperty(pure, args[1], attributes);}}return success;};return isSourceDomain ? domainTrapAction() : _assertClassBrand(_Marshal49, _Marshal25 = _Marshal49, _trapDomain).call(_Marshal25, sourceDomain, domainTrapAction);}, deleteProperty(_, p) {var _Marshal26;return _assertClassBrand(_Marshal49, _Marshal26 = _Marshal49, _trapDomain).call(_Marshal26, sourceDomain, () => {const rule2 = ruleRef.rule;if (rule2 && !rule2.canAccess(AccessAction.DELETE, target, p)) {throw new ReferenceError("封送对象的源运行域禁止了此项操作");}const args = [target, p];const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.DELETE, args);if (dispatched.preventDefault) {return !!dispatched.returnValue;}return Reflect.deleteProperty(...args);});}, get(_, p, receiver) {var _Marshal27, _Marshal28;switch (p) {case _revertTarget._:return target;case _sourceDomain._:return sourceDomain;}const marshalledReceiver = _assertClassBrand(_Marshal49, _Marshal27 = _Marshal49, _marshal).call(_Marshal27, receiver, sourceDomain);return _assertClassBrand(_Marshal49, _Marshal28 = _Marshal49, _trapDomain).call(_Marshal28, sourceDomain, () => {var _Marshal30;const rule2 = ruleRef.rule;if (rule2 && !rule2.canAccess(AccessAction.READ, target, p, marshalledReceiver)) {throw new ReferenceError("封送对象的源运行域禁止了此项操作");}const args = [target, p, marshalledReceiver];const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.READ, args);if (dispatched.preventDefault) {var _Marshal29;return _assertClassBrand(_Marshal49, _Marshal29 = _Marshal49, _marshal).call(_Marshal29, dispatched.returnValue, targetDomain);}const result = Reflect.get(...args);return _assertClassBrand(_Marshal49, _Marshal30 = _Marshal49, _marshal).call(_Marshal30, result, targetDomain);});}, getOwnPropertyDescriptor(_, p) {var _Marshal31;const isSourceDomain = Domain.current === sourceDomain;const domainTrapAction = () => {const rule2 = ruleRef.rule;if (rule2 && !rule2.canAccess(AccessAction.DESCRIBE, target, p)) {throw new ReferenceError("封送对象的源运行域禁止了此项操作");}const args = [target, p];const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.DESCRIBE, args);if (dispatched.preventDefault) {return dispatched.returnValue;}return Reflect.getOwnPropertyDescriptor(...args);};if (isSourceDomain) {return domainTrapAction();}return _assertClassBrand(_Marshal49, _Marshal31 = _Marshal49, _trapDomain).call(_Marshal31, sourceDomain, () => {var _Marshal32;const descriptor = domainTrapAction();return _assertClassBrand(_Marshal49, _Marshal32 = _Marshal49, _marshalObject).call(_Marshal32, descriptor, targetDomain);});}, getPrototypeOf(_) {var _Marshal33;return _assertClassBrand(_Marshal49, _Marshal33 = _Marshal49, _trapDomain).call(_Marshal33, sourceDomain, () => {var _Marshal35;const rule2 = ruleRef.rule;if (rule2 && !rule2.canAccess(AccessAction.TRACE, target)) {throw new ReferenceError("封送对象的源运行域禁止了此项操作");}const args = [target];const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.TRACE, args);if (dispatched.preventDefault) {var _Marshal34;return _assertClassBrand(_Marshal49, _Marshal34 = _Marshal49, _marshal).call(_Marshal34, dispatched.returnValue, targetDomain);}const result = Reflect.getPrototypeOf(...args);const marshalledResult = _assertClassBrand(_Marshal49, _Marshal35 = _Marshal49, _marshal).call(_Marshal35, result, targetDomain);if (_marshalledProxies._.has(marshalledResult)) {return null;}return marshalledResult;});}, has(_, p) {var _Marshal36;const isSourceDomain = Domain.current === sourceDomain;const domainTrapAction = () => {const rule2 = ruleRef.rule;if (rule2 && !rule2.canAccess(AccessAction.EXISTS, target, p)) {throw new ReferenceError("封送对象的源运行域禁止了此项操作");}const args = [target, p];const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.EXISTS, args);if (dispatched.preventDefault) {return !!dispatched.returnValue;}return Reflect.has(...args);};if (isSourceDomain) {return domainTrapAction();}return _assertClassBrand(_Marshal49, _Marshal36 = _Marshal49, _trapDomain).call(_Marshal36, sourceDomain, domainTrapAction);}, isExtensible(_) {return Reflect.isExtensible(target);}, ownKeys(_) {var _Marshal37;return _assertClassBrand(_Marshal49, _Marshal37 = _Marshal49, _trapDomain).call(_Marshal37, sourceDomain, () => {var _Marshal38;const rule2 = ruleRef.rule;if (rule2 && !rule2.canAccess(AccessAction.LIST, target)) {throw new ReferenceError("封送对象的源运行域禁止了此项操作");}const args = [target];const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.LIST, args);let keys;if (dispatched.preventDefault) {if (!Array.isArray(dispatched.returnValue)) {throw new TypeError("`Reflect.ownKeys` 必须返回一个数组");}keys = dispatched.returnValue;} else {keys = Reflect.ownKeys(...args);}return _assertClassBrand(_Marshal49, _Marshal38 = _Marshal49, _marshalArray).call(_Marshal38, keys, targetDomain);});}, preventExtensions(_) {var _Marshal39;return _assertClassBrand(_Marshal49, _Marshal39 = _Marshal49, _trapDomain).call(_Marshal39, sourceDomain, () => {const rule2 = ruleRef.rule;if (rule2 && !rule2.canAccess(AccessAction.SEAL, target)) {throw new ReferenceError("封送对象的源运行域禁止了此项操作");}const args = [target];const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.SEAL, args);if (dispatched.preventDefault) {return !!dispatched.returnValue;}const success = Reflect.preventExtensions(...args);if (success && target === args[0]) {Reflect.ownKeys(target).forEach((key) => {pure[key] = void 0;});Reflect.preventExtensions(pure);}return success;});}, set(_, p, newValue, receiver) {var _Marshal40, _Marshal41, _Marshal42;const marshalledNewValue = _assertClassBrand(_Marshal49, _Marshal40 = _Marshal49, _marshal).call(_Marshal40, newValue, sourceDomain);const marshalledReceiver = _assertClassBrand(_Marshal49, _Marshal41 = _Marshal49, _marshal).call(_Marshal41, receiver, sourceDomain);return _assertClassBrand(_Marshal49, _Marshal42 = _Marshal49, _trapDomain).call(_Marshal42, sourceDomain, () => {const rule2 = ruleRef.rule;if (rule2 && !rule2.canAccess(AccessAction.WRITE, target, p, marshalledNewValue, marshalledReceiver)) {throw new ReferenceError("封送对象的源运行域禁止了此项操作");}const args = [target, p, marshalledNewValue, marshalledReceiver];const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.WRITE, args);if (dispatched.preventDefault) {return !!dispatched.returnValue;}return Reflect.set(...args);});}, setPrototypeOf(_, v) {var _Marshal43, _Marshal44;const marshalledV = _assertClassBrand(_Marshal49, _Marshal43 = _Marshal49, _marshal).call(_Marshal43, v, sourceDomain);if (_marshalledProxies._.has(marshalledV)) {return false;}return _assertClassBrand(_Marshal49, _Marshal44 = _Marshal49, _trapDomain).call(_Marshal44, sourceDomain, () => {const rule2 = ruleRef.rule;if (rule2 && !rule2.canAccess(AccessAction.META, target, marshalledV)) {throw new ReferenceError("封送对象的源运行域禁止了此项操作");}const args = [target, marshalledV];const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.META, args);if (dispatched.preventDefault) {return !!dispatched.returnValue;}return Reflect.setPrototypeOf(...args);});} });_marshalledProxies._.add(proxy);targetDomain[SandboxExposer](SandboxSignal_SetMarshalledProxy, target, proxy);return proxy;}var _revertTarget = { _: /* @__PURE__ */Symbol("Marshal.revertTarget") };var _sourceDomain = { _: /* @__PURE__ */Symbol("Marshal.sourceDomain") };var _marshalRules = { _: /* @__PURE__ */new WeakMap() };var _marshalledProxies = { _: /* @__PURE__ */new WeakSet() };var _domainName = /*#__PURE__*/new WeakMap();var _domainObject = /*#__PURE__*/new WeakMap();var _domainError = /*#__PURE__*/new WeakMap();var _domainPromise = /*#__PURE__*/new WeakMap();var _domainIFrame = /*#__PURE__*/new WeakMap();var _domainNavigator = /*#__PURE__*/new WeakMap();var _domainServiceWorker = /*#__PURE__*/new WeakMap();var _domainLocation = /*#__PURE__*/new WeakMap();var _domainOpen = /*#__PURE__*/new WeakMap();var _domainClose = /*#__PURE__*/new WeakMap();var _domainWorker = /*#__PURE__*/new WeakMap();var _domainCSS = /*#__PURE__*/new WeakMap();var _domainSharedWorker = /*#__PURE__*/new WeakMap();var _domainRoot = /*#__PURE__*/new WeakMap();var _marshalledCached = /*#__PURE__*/new WeakMap();class Domain {/**
   * ```plain
   * 创建运行域
   *
   * 一般不直接使用，
   * 请考虑使用直接创建沙盒
   * ```
   */constructor() {_classPrivateFieldInitSpec(this, _domainName, "top"); /** @type {typeof Object} */_classPrivateFieldInitSpec(this, _domainObject, void 0); /** @type {typeof Error} */_classPrivateFieldInitSpec(this, _domainError, void 0); /** @type {typeof Promise} */_classPrivateFieldInitSpec(this, _domainPromise, void 0); /** @type {typeof HTMLIFrameElement} */_classPrivateFieldInitSpec(this, _domainIFrame, void 0); /** @type {Navigator} */_classPrivateFieldInitSpec(this, _domainNavigator, void 0); /** @type {ServiceWorker} */_classPrivateFieldInitSpec(this, _domainServiceWorker, void 0); /** @type {Location} */_classPrivateFieldInitSpec(this, _domainLocation, void 0); /** @type {Function} */_classPrivateFieldInitSpec(this, _domainOpen, void 0); /** @type {Function} */_classPrivateFieldInitSpec(this, _domainClose, void 0); /** @type {typeof Worker} */_classPrivateFieldInitSpec(this, _domainWorker, void 0); /** @type {Object} */_classPrivateFieldInitSpec(this, _domainCSS, void 0); /** @type {typeof SharedWorker} */_classPrivateFieldInitSpec(this, _domainSharedWorker, void 0); /** @type {Window} */_classPrivateFieldInitSpec(this, _domainRoot, void 0); /** @type {WeakMap<Object, Proxy>} */_classPrivateFieldInitSpec(this, _marshalledCached, /* @__PURE__ */new WeakMap());let global = window.replacedGlobal || window;if (_currentDomain._) {if (!window.createRealms) {throw new ReferenceError("Sandbox 载入时处于不安全运行域");}global = createRealms();_classPrivateFieldSet(_domainName, this, Math.random().toString(36).slice(2));} else {NativeWrapper.initTopDomain(global);}_classPrivateFieldSet(_domainRoot, this, global);_classPrivateFieldSet(_domainObject, this, global.Object);_classPrivateFieldSet(_domainError, this, global.Error);_classPrivateFieldSet(_domainPromise, this, global.Promise);_classPrivateFieldSet(_domainIFrame, this, global.HTMLIFrameElement);_classPrivateFieldSet(_domainNavigator, this, global.navigator);_classPrivateFieldSet(_domainServiceWorker, this, global.navigator.serviceWorker);_classPrivateFieldSet(_domainLocation, this, global.location);_classPrivateFieldSet(_domainOpen, this, global.open);_classPrivateFieldSet(_domainClose, this, global.close);_classPrivateFieldSet(_domainWorker, this, global.Worker);_classPrivateFieldSet(_domainCSS, this, global.CSS);_classPrivateFieldSet(_domainSharedWorker, this, global.SharedWorker);NativeWrapper.wrapInDomains(global);Globals.ensureDomainGlobals(this);DomainMonitors.handleNewDomain(this);
    _domainLinks._.push(new WeakRef(this));
    sealObjectTree(this);
  }
  // 实装这个要代理Object喵
  // static #hasInstanceMarshalled(obj) {
  //     if (Marshal.isMarshalled(obj))
  //         [, obj] = Marshal[SandboxExposer2]
  //             (SandboxSignal_UnpackProxy, obj);
  //     return Domain.#hasInstance.call(this, obj);
  // }
  /**
   * ```plain
   * 检查对象是否来自于当前的运行域
   * ```
   *
   * @param {Object?} obj
   * @returns {boolean}
   */
  isFrom(obj) {
    if (Marshal.isMarshalled(obj)) {
      const [domain] = Marshal[SandboxExposer2](SandboxSignal_UnpackProxy, obj);
      return domain === this;
    }
    return _hasInstance._.call(_classPrivateFieldGet(_domainObject, this), obj);
  }
  /**
   * ```plain
   * 检查对象是否来自于当前的运行域的Promise
   * ```
   *
   * @param {Promise?} promise
   * @returns {boolean}
   */
  isPromise(promise) {
    if (Marshal.isMarshalled(promise)) {
      [, promise] = Marshal[SandboxExposer2](SandboxSignal_UnpackProxy, promise);
    }
    return _hasInstance._.call(_classPrivateFieldGet(_domainPromise, this), promise);
  }
  /**
   * ```plain
   * 检查对象是否来自于当前的运行域的Error
   * ```
   *
   * @param {Error?} error
   * @returns {boolean}
   */
  isError(error) {
    if (Marshal.isMarshalled(error)) {
      [, error] = Marshal[SandboxExposer2](SandboxSignal_UnpackProxy, error);
    }
    return _hasInstance._.call(_classPrivateFieldGet(_domainError, this), error);
  }
  /**
   * ```plain
   * 检查对象是否来自于当前的运行域的危险对象
   * ```
   *
   * @param {Object?} obj
   * @returns {boolean}
   */
  isUnsafe(obj) {
    if (Marshal.isMarshalled(obj)) {
      [, obj] = Marshal[SandboxExposer2](SandboxSignal_UnpackProxy, obj);
    }
    if (obj === _classPrivateFieldGet(_domainRoot, this)) {
      return true;
    }
    if (_hasInstance._.call(_classPrivateFieldGet(_domainIFrame, this), obj)) {
      return true;
    }
    if (obj === _classPrivateFieldGet(_domainNavigator, this)) {
      return true;
    }
    if (obj === _classPrivateFieldGet(_domainServiceWorker, this)) {
      return true;
    }
    if (obj === _classPrivateFieldGet(_domainLocation, this)) {
      return true;
    }
    if (obj === _classPrivateFieldGet(_domainOpen, this)) {
      return true;
    }
    if (obj === _classPrivateFieldGet(_domainClose, this)) {
      return true;
    }
    if (_hasInstance._.call(_classPrivateFieldGet(_domainWorker, this), obj)) {
      return true;
    }
    if (obj === _classPrivateFieldGet(_domainCSS, this)) {
      return true;
    }
    if (_hasInstance._.call(_classPrivateFieldGet(_domainSharedWorker, this), obj)) {
      return true;
    }
    return false;
  }
  toString() {
    return `[Domain ${_classPrivateFieldGet(_domainName, this)}]`;
  }
  /**
   * ```plain
   * 检查对象是否是Promise对象
   * ```
   *
   * @param {Error?} error
   * @returns {boolean}
   */
  static isError(error) {
    if (error instanceof Error) {
      return true;
    }
    if (!Marshal.isMarshalled(error)) {
      return Domain.current.isError(error);
    }
    const [domain, target] = Marshal[SandboxExposer2](SandboxSignal_UnpackProxy, error);
    return target instanceof Error || domain.isError(target);
  }
  /**
   * @param {Domain} domain
   */

























  /**
   * ```plain
   * 获取当前运行域
   * ```
   *
   * @type {Domain}
   */
  static get current() {
    return _currentDomain._;
  }
  /**
   * ```plain
   * 获取调用链中上一个运行域
   * ```
   *
   * @type {Domain?}
   */
  static get caller() {
    for (let i = _domainStack._.length; i >= 0; i--) {
      const domain = _domainStack._[i];
      if (domain !== _currentDomain._) {
        return domain;
      }
    }
    return null;
  }
  /**
   * ```plain
   * 获取顶级运行域
   * ```
   *
   * @type {Domain}
   */
  static get topDomain() {
    return _topDomain._;
  }
  /**
   * ```plain
   * 检查当前的调用是否来自可信的运行域
   *
   * 如果检查顶级运行域，则要求没有进行任何其他运行域的陷入
   * 如果检查非顶级运行域，则要求只有顶级运行域与给定运行域的陷入
   * ```
   *
   * @param {Domain} domain
   */
  static isBelievable(domain) {
    if (domain === _topDomain._) {
      return !_domainStack._.length;
    }
    return _domainStack._.concat([_currentDomain._]).every((d) => d === _topDomain._ || d === domain);
  }
  /**
   * @param {Symbol} signal
   * @param {...any} args
   */
  [SandboxExposer](signal, ...args) {
    switch (signal) {
      case SandboxSignal_GetMarshalledProxy:
        return _classPrivateFieldGet(_marshalledCached, this).get(...args);
      case SandboxSignal_SetMarshalledProxy:
        return void _classPrivateFieldGet(_marshalledCached, this).set(...args);
      case SandboxSignal_GetWindow:
        return _classPrivateFieldGet(_domainRoot, this);
      case SandboxSignal_GetPromise:
        return _classPrivateFieldGet(_domainPromise, this);
    }
  }
  /**
   * @param {Symbol} signal
   * @param {...any} args
   */
  static [SandboxExposer2](signal, ...args) {var _Domain, _Domain2, _Domain3;
    switch (signal) {
      case SandboxSignal_InitDomain:
        if (_currentDomain._) {
          throw new TypeError("顶级运行域已经被初始化");
        }
        _currentDomain._ = new Domain();
        _topDomain._ = _currentDomain._;
        return;
      case SandboxSignal_EnterDomain:
        return _assertClassBrand(Domain, _Domain = Domain, _enterDomain).call(_Domain, ...args);
      case SandboxSignal_ExitDomain:
        return _assertClassBrand(Domain, _Domain2 = Domain, _exitDomain).call(_Domain2);
      case SandboxSignal_ListDomain:
        return _assertClassBrand(Domain, _Domain3 = Domain, _listDomain).call(_Domain3);
    }
  }
}function _enterDomain(domain) {_domainStack._.push(_currentDomain._);_currentDomain._ = domain;}function _exitDomain() {if (_domainStack._.length < 1) {throw new ReferenceError("无法弹出更多的运行域");}_currentDomain._ = _domainStack._.pop();} /**
 * @returns {Array<Domain>}
 */function _listDomain() {const links = _domainLinks._;const list = [];for (let i = links.length - 1; i >= 0; i--) {const link = links[i].deref();if (!link) {links.splice(i, 1);}list.push(link);}return list;}var _hasInstance = { _: Object[Symbol.hasInstance] }; /** @type {Array<Domain>} */var _domainStack = { _: [] }; /** @type {Domain} */var _currentDomain = { _: void 0 }; /** @type {Domain} */var _topDomain = { _: void 0 }; /** @type {Array<WeakRef<Domain>>} */var _domainLinks = { _: [] };function trapMarshal(srcDomain, dstDomain, obj) {if (srcDomain === dstDomain) {
    return obj;
  }
  const domain = Domain.current;
  if (domain === srcDomain) {
    return Marshal[SandboxExposer2](SandboxSignal_Marshal, obj, dstDomain);
  }
  return Marshal[SandboxExposer2](SandboxSignal_TrapDomain, srcDomain, () => {
    return Marshal[SandboxExposer2](SandboxSignal_Marshal, obj, dstDomain);
  });
}var _persistId = /*#__PURE__*/new WeakMap();var _proxyStorage = /*#__PURE__*/new WeakMap();var _scope = /*#__PURE__*/new WeakMap();var _scopeStack = /*#__PURE__*/new WeakMap();var _sourceDomain2 = /*#__PURE__*/new WeakMap();var _domain3 = /*#__PURE__*/new WeakMap();var _domainWindow = /*#__PURE__*/new WeakMap();var _domainDocument = /*#__PURE__*/new WeakMap();var _domainObject2 = /*#__PURE__*/new WeakMap();var _domainFunction = /*#__PURE__*/new WeakMap();var _freeAccess = /*#__PURE__*/new WeakMap();var _domAccess = /*#__PURE__*/new WeakMap();var _Sandbox_brand = /*#__PURE__*/new WeakSet();
class Sandbox {























































  /**
   * ```plain
   * 创建一个新的沙盒
   * 
   * 并指定沙盒使用的持久化ID
   * 当服务器需要使用`localStorage`时必须指定持久化ID来确保每次访问的持久化数据的一致性
   * ```
   * 
   * @param {string} persistId 
   */
  constructor(persistId) {var _Sandbox, _Sandbox2;














































































































































































































































































































































































































































































































































































































































    /**
     * 创建沙盒的`localStorage`原型
     * 
     * @returns {Storage}
     */_classPrivateMethodInitSpec(this, _Sandbox_brand); /** @type {string?} */_classPrivateFieldInitSpec(this, _persistId, void 0); /** @type {Storage?} */_classPrivateFieldInitSpec(this, _proxyStorage, void 0); /** @type {Object} */_classPrivateFieldInitSpec(this, _scope, void 0); /** @type {Array<Object>} */_classPrivateFieldInitSpec(this, _scopeStack, []); /** @type {Domain} */_classPrivateFieldInitSpec(this, _sourceDomain2, void 0); /** @type {Domain} */_classPrivateFieldInitSpec(this, _domain3, void 0); /** @type {Window} */_classPrivateFieldInitSpec(this, _domainWindow, void 0); /** @type {Document?} */_classPrivateFieldInitSpec(this, _domainDocument, void 0); /** @type {typeof Object} */_classPrivateFieldInitSpec(this, _domainObject2, void 0); /** @type {typeof Function} */_classPrivateFieldInitSpec(this, _domainFunction, void 0); /**
     * ```plain
     * 当在当前scope中访问不到变量时，
     * 是否允许沙盒代码可以穿透到顶级域的全局变量域中
     * 去读取部分非内建的全局变量（仅读取）
     *
     * 此开关有风险，请谨慎使用
     * ```
     *
     * @type {boolean}
     */_classPrivateFieldInitSpec(this, _freeAccess, false); /**
     * ```plain
     * 当在当前scope中访问不到变量时，
     * 是否允许沙盒代码可以穿透到顶级域的全局变量域中
     * 去读取DOM类型的构造函数（仅读取）
     * （包括Image、Audio等）
     *
     * 此开关有风险，请谨慎使用
     * ```
     *
     * @type {boolean}
     */_classPrivateFieldInitSpec(this, _domAccess, false);_classPrivateFieldSet(_persistId, this, typeof persistId == "string" && persistId.length > 0 ? persistId : null);_classPrivateFieldSet(_sourceDomain2, this, Domain.current);_classPrivateFieldSet(_domain3, this, new Domain());_classPrivateFieldSet(_domainWindow, this, _classPrivateFieldGet(_domain3, this)[SandboxExposer](SandboxSignal_GetWindow));_classPrivateFieldSet(_domainDocument, this, null);_classPrivateFieldSet(_domainObject2, this, _classPrivateFieldGet(_domainWindow, this).Object);_classPrivateFieldSet(_domainFunction, this, _classPrivateFieldGet(_domainWindow, this).Function);_domainMap._.set(_classPrivateFieldGet(_domain3, this), this);_classPrivateFieldSet(_proxyStorage, this, persistId ? _assertClassBrand(_Sandbox_brand, this, _createSandboxStorage).call(this) : null);_assertClassBrand(Sandbox, _Sandbox = Sandbox, _initDomainFunctions).call(_Sandbox, this, _classPrivateFieldGet(_domainWindow, this));_assertClassBrand(Sandbox, _Sandbox2 = Sandbox, _createScope).call(_Sandbox2, this);} /**
   * ```plain
   * 检查沙盒操作运行域
   * ```
   *
   * @param {Sandbox} thiz
   */ /**
   * ```plain
   * 获取当前的scope
   * ```
   *
   * @type {Object}
   */get scope() {var _Sandbox4;_assertClassBrand(Sandbox, _Sandbox4 = Sandbox, _assertOperator5).call(_Sandbox4, this);return trapMarshal(_classPrivateFieldGet(_domain3, this), Domain.current, _classPrivateFieldGet(_scope, this));} /**
   * ```plain
   * 获取当前沙盒内的运行域
   * ```
   *
   * @type {Domain}
   */get domain() {return _classPrivateFieldGet(_domain3, this);} /**
   * ```plain
   * 获取当前沙盒内的document对象
   * ```
   *
   * @type {Document}
   */get document() {var _Sandbox5;_assertClassBrand(Sandbox, _Sandbox5 = Sandbox, _assertOperator5).call(_Sandbox5, this);return trapMarshal(_classPrivateFieldGet(_domain3, this), Domain.current, _classPrivateFieldGet(_domainDocument, this));} /**
   * ```plain
   * 设置当前沙盒内的document对象
   * ```
   *
   * @type {Document}
   */set document(value) {var _Sandbox6;_assertClassBrand(Sandbox, _Sandbox6 = Sandbox, _assertOperator5).call(_Sandbox6, this);_classPrivateFieldSet(_domainDocument, this, Marshal[SandboxExposer2](SandboxSignal_Marshal, value, _classPrivateFieldGet(_domain3, this)));} /**
   * ```plain
   * 当在当前scope中访问不到变量时，
   * 是否允许沙盒代码可以穿透到顶级域的全局变量域中
   * 去读取部分非内建的全局变量（仅读取）
   *
   * 此开关有风险，请谨慎使用
   * ```
   *
   * @type {boolean}
   */get freeAccess() {var _Sandbox7;_assertClassBrand(Sandbox, _Sandbox7 = Sandbox, _assertOperator5).call(_Sandbox7, this);return _classPrivateFieldGet(_freeAccess, this);} /**
   * ```plain
   * 当在当前scope中访问不到变量时，
   * 是否允许沙盒代码可以穿透到顶级域的全局变量域中
   * 去读取部分非内建的全局变量（仅读取）
   *
   * 此开关有风险，请谨慎使用
   * ```
   *
   * @type {boolean}
   */set freeAccess(value) {var _Sandbox8;_assertClassBrand(Sandbox, _Sandbox8 = Sandbox, _assertOperator5).call(_Sandbox8, this);_classPrivateFieldSet(_freeAccess, this, !!value);} /**
   * ```plain
   * 当在当前scope中访问不到变量时，
   * 是否允许沙盒代码可以穿透到顶级域的全局变量域中
   * 去读取DOM类型的构造函数（仅读取）
   * （包括Image、Audio等）
   *
   * 此开关有风险，请谨慎使用
   * ```
   *
   * @type {boolean}
   */get domAccess() {var _Sandbox9;_assertClassBrand(Sandbox, _Sandbox9 = Sandbox, _assertOperator5).call(_Sandbox9, this);return _classPrivateFieldGet(_domAccess, this);} /**
   * ```plain
   * 当在当前scope中访问不到变量时，
   * 是否允许沙盒代码可以穿透到顶级域的全局变量域中
   * 去读取DOM类型的构造函数（仅读取）
   * （包括Image、Audio等）
   *
   * 此开关有风险，请谨慎使用
   * ```
   *
   * @type {boolean}
   */set domAccess(value) {var _Sandbox0;_assertClassBrand(Sandbox, _Sandbox0 = Sandbox, _assertOperator5).call(_Sandbox0, this);_classPrivateFieldSet(_domAccess, this, !!value);} /**
   * ```plain
   * 向当前域注入内建对象
   *
   * 如果使用在使用了 `initBuiltins` 之后进行 `pushScope`，
   * 则将自动继承前面的内建对象，无需再次调用 `initBuiltins`
   * ```
   */initBuiltins() {var _Sandbox1;_assertClassBrand(Sandbox, _Sandbox1 = Sandbox, _assertOperator5).call(_Sandbox1, this);const builtins = { Object: _classPrivateFieldGet(_domainWindow, this).Object, Function: _classPrivateFieldGet(_domainWindow, this).Function, Array: _classPrivateFieldGet(_domainWindow, this).Array, Math: _classPrivateFieldGet(_domainWindow, this).Math, Date: _classPrivateFieldGet(_domainWindow, this).Date, String: _classPrivateFieldGet(_domainWindow, this).String, Number: _classPrivateFieldGet(_domainWindow, this).Number, Boolean: _classPrivateFieldGet(_domainWindow, this).Boolean, RegExp: _classPrivateFieldGet(_domainWindow, this).RegExp, Error: _classPrivateFieldGet(_domainWindow, this).Error, TypeError: _classPrivateFieldGet(_domainWindow, this).TypeError, RangeError: _classPrivateFieldGet(_domainWindow, this).RangeError, SyntaxError: _classPrivateFieldGet(_domainWindow, this).RangeError, EvalError: _classPrivateFieldGet(_domainWindow, this).EvalError, ReferenceError: _classPrivateFieldGet(_domainWindow, this).ReferenceError, Promise: _classPrivateFieldGet(_domainWindow, this).Promise, Map: _classPrivateFieldGet(_domainWindow, this).Map, Set: _classPrivateFieldGet(_domainWindow, this).Set, WeakMap: _classPrivateFieldGet(_domainWindow, this).WeakMap, WeakSet: _classPrivateFieldGet(_domainWindow, this).WeakSet, WeakRef: _classPrivateFieldGet(_domainWindow, this).WeakRef, Symbol: _classPrivateFieldGet(_domainWindow, this).Symbol, Proxy: _classPrivateFieldGet(_domainWindow, this).Proxy, Reflect: _classPrivateFieldGet(_domainWindow, this).Reflect, BigInt: _classPrivateFieldGet(_domainWindow, this).BigInt, JSON: _classPrivateFieldGet(_domainWindow, this).JSON, // eval: this.#domainWindow.eval, // 我们另外定义 `eval` 函数
      setTimeout: _classPrivateFieldGet(_domainWindow, this).setTimeout, clearTimeout: _classPrivateFieldGet(_domainWindow, this).clearTimeout, setInterval: _classPrivateFieldGet(_domainWindow, this).setInterval, clearInterval: _classPrivateFieldGet(_domainWindow, this).clearInterval, setImmediate: _classPrivateFieldGet(_domainWindow, this).setImmediate, clearImmediate: _classPrivateFieldGet(_domainWindow, this).clearImmediate, requestAnimationFrame: _classPrivateFieldGet(_domainWindow, this).requestAnimationFrame, cancelAnimationFrame: _classPrivateFieldGet(_domainWindow, this).cancelAnimationFrame, requestIdleCallback: _classPrivateFieldGet(_domainWindow, this).requestIdleCallback, cancelIdleCallback: _classPrivateFieldGet(_domainWindow, this).cancelIdleCallback, queueMicrotask: _classPrivateFieldGet(_domainWindow, this).queueMicrotask, MutationObserver: _classPrivateFieldGet(_domainWindow, this).MutationObserver, alert: _classPrivateFieldGet(_domainWindow, this).alert, confirm: _classPrivateFieldGet(_domainWindow, this).confirm, console: _classPrivateFieldGet(_domainWindow, this).console, parseInt: _classPrivateFieldGet(_domainWindow, this).parseInt, parseFloat: _classPrivateFieldGet(_domainWindow, this).parseFloat, isFinite: _classPrivateFieldGet(_domainWindow, this).isFinite, isNaN: _classPrivateFieldGet(_domainWindow, this).isNaN, ArrayBuffer: _classPrivateFieldGet(_domainWindow, this).ArrayBuffer, performance: _classPrivateFieldGet(_domainWindow, this).performance, localStorage: _assertClassBrand(_Sandbox_brand, this, _createSandboxStorageProxy).call(this), Domain };const patternBuiltins = [/^\w*?Event$/ // 让模拟window里面可以访问上面封送过来的事件类型
    ];const hardBuiltins = { NaN: NaN, Infinity: Infinity, undefined: void 0 };const globalKeys = Reflect.ownKeys(_classPrivateFieldGet(_domainWindow, this)).filter((key) => typeof key == "string");for (const key of globalKeys) {for (const pattern of patternBuiltins) {if (pattern.test(key)) {builtins[key] = _classPrivateFieldGet(_domainWindow, this)[key];break;}}}Marshal[SandboxExposer2](SandboxSignal_TrapDomain, _classPrivateFieldGet(_domain3, this), () => {for (const [k, v] of Object.entries(builtins)) {if (!v) {delete builtins[k];}if (typeof v == "function" && !("prototype" in v)) {builtins[k] = v.bind(null);}}});builtins.exports = void 0;builtins.define = void 0;Object.assign(_classPrivateFieldGet(_scope, this), builtins);for (const [k, v] of Object.entries(hardBuiltins)) {Reflect.defineProperty(_classPrivateFieldGet(_scope, this), k, { value: v, writable: false, enumerable: false, configurable: false });}} /**
   * ```plain
   * 基于当前的scope克隆一个新的scope
   * 然后将原本的scope压入栈中
   * ```
   */pushScope() {var _Sandbox10, _Sandbox11;_assertClassBrand(Sandbox, _Sandbox10 = Sandbox, _assertOperator5).call(_Sandbox10, this);_classPrivateFieldGet(_scopeStack, this).push(_classPrivateFieldGet(_scope, this));_assertClassBrand(Sandbox, _Sandbox11 = Sandbox, _createScope).call(_Sandbox11, this);} /**
   * ```plain
   * 丢弃当前的scope并从栈中弹出原本的scope
   * ```
   */popScope() {var _Sandbox12;_assertClassBrand(Sandbox, _Sandbox12 = Sandbox, _assertOperator5).call(_Sandbox12, this);if (!_classPrivateFieldGet(_scopeStack, this)) {throw new ReferenceError("没有更多的scope可以弹出");}_classPrivateFieldSet(_scope, this, _classPrivateFieldGet(_scopeStack, this).pop());} /**
   * ```plain
   * 核心编译函数
   * ```
   *
   * @param {Sandbox} thiz 当前沙盒实例
   * @param {string} code 代码字符串
   * @param {Object?} context 额外的执行上下文
   * @param {Array<string>?} paramList 参数名列表，以此来创建可以传递参数的函数
   * @param {boolean?} inheritScope 是否继承当前正在执行的scope而不是当前沙盒的scope（为封装Function类型而提供的参数）
   * @param {"exists"|"extend"|"all"} writeContext 当执行的代码尝试为未声明的变量赋值时，应该 根据context与window的变量写入(默认行为)|默认行为并且新的变量写入context|全部写入context
   * @returns
   */ /**
   * ```plain
   * 基于给定的代码与当前的scope来构造一个闭包函数
   *
   * 参数context指定临时上下文，类似与scope但是里面的变量优先级高于scope
   * 另外可以通过context.this属性来指定函数的this
   *
   * 请注意，当沙盒闭包函数构造后，scope将被闭包固定
   * 这意味着pushScope与popScope不会影响到构造好的函数
   * ```
   *
   * @param {string} code 沙盒闭包函数的代码
   * @param {Object?} context 临时上下文
   * @returns {(...args: any[]) => any} 构造的沙盒闭包函数
   */compile(code, context = null) {var _Sandbox16;return _assertClassBrand(Sandbox, _Sandbox16 = Sandbox, _compileCore).call(_Sandbox16, this, code, context);} /**
   * ```plain
   * 基于当前的scope在沙盒环境下执行给定的代码
   *
   * 参数context指定临时上下文，类似与scope但是里面的变量优先级高于scope
   * 另外可以通过context.this属性来指定函数的this
   * ```
   *
   * @param {string} code 沙盒闭包函数的代码
   * @param {Object?} context 临时上下文
   * @returns 执行代码的返回值
   */exec(code, context = null) {return this.compile(code, context)();} /**
   * ```plain
   * 基于当前的scope在沙盒环境下执行给定的代码
   *
   * 参数context指定临时上下文，类似与scope但是里面的变量优先级高于scope
   * 另外可以通过context.this属性来指定函数的this
   *
   * 与exec的区别在于，此函数可以指定未定义变量赋值行为
   * 当 `readonly` 为false时，不存在的全局变量的赋值行为将被转移到context里面
   * 当 `readonly` 为true(默认)时，任何全局变量的赋值行为将被转移到context里面
   * ```
   *
   * @param {string} code 沙盒闭包函数的代码
   * @param {Object?} context 临时上下文(没有给出将自动创建)
   * @param {boolean} readonly 是否拦截所有全局变量的赋值
   * @returns {[any, Object]} [执行代码的返回值, 参数context]
   */exec2(code, context = null, readonly = true) {var _Sandbox17;if (isPrimitive(context)) {context = {};}const compiled = _assertClassBrand(Sandbox, _Sandbox17 = Sandbox, _compileCore).call(_Sandbox17, this, code, context, null, false, readonly ? "all" : "extend");return [compiled(), context];} /**
   * ```plain
   * 根据运行域获取沙盒对象
   * ```
   *
   * @param {Domain} domain
   * @returns {Sandbox?}
   */static from(domain) {const sandbox = _domainMap._.get(domain);if (!sandbox) {return null;}if (_classPrivateFieldGet(_sourceDomain2, sandbox) !== Domain.current) {throw new TypeError("当前运行域不是沙盒的所有运行域");}return sandbox;} /**
   * ```plain
   * 创建一个被代理的 Window 对象
   *
   * （为什么一定要指名道姓选window的东西喵）
   * ```
   *
   * @param {Sandbox} thiz
   */ /**
   * @param {Symbol} signal
   * @param  {...any} args
   * @returns
   */static [SandboxExposer2](signal, ...args) {switch (signal) {case SandboxSignal_TryFunctionRefs:return _functionRefCodes._.get(args[0]);}}}_Sandbox18 = Sandbox;function _assertOperator5(thiz) {if (_classPrivateFieldGet(_sourceDomain2, thiz) !== Domain.current) {throw new TypeError("当前运行域不是沙盒的所有运行域");}} /**
 * ```plain
 * 封装沙盒的 Function 函数
 * ```
 *
 * @param {Sandbox} thiz
 * @param {Window} global
 */function _initDomainFunctions(thiz, global) {const defaultFunction = global.Function;const defaultGeneratorFunction = global.eval("(function*(){}).constructor");const defaultAsyncFunction = global.eval("(async function(){}).constructor");const defaultAsyncGeneratorFunction = global.eval("(async function*(){}).constructor");function functionCtor(target, argArray) {var _Sandbox3;if (!argArray.length) {return new target();}argArray = Array.from(argArray);const code = argArray.slice(-1)[0];const params = argArray.slice(0, -1);const compiled = _assertClassBrand(_Sandbox18, _Sandbox3 = _Sandbox18, _compileCore).call(_Sandbox3, thiz, code, null, params, true);_functionRefCodes._.set(compiled, `function (${params.join(", ")}) {
${code}
}`);return compiled;}const handler = { /**
     * @param {FunctionConstructor} target
     * @param {any} thisArg
     * @param {any[]} argArray
     */apply(target, thisArg, argArray) {return functionCtor(target, argArray);}, /**
     * @param {FunctionConstructor} target
     * @param {any[]} argArray
     * @param {any} newTarget
     */construct(target, argArray, newTarget) {return functionCtor(target, argArray);} };function rewriteCtor(prototype, newCtor) {const descriptor = Object.getOwnPropertyDescriptor(prototype, "constructor") || { configurable: true, writable: true, enumerable: false };if (!descriptor.configurable) {throw new TypeError("无法覆盖不可配置的构造函数");}descriptor.value = newCtor;Reflect.defineProperty(prototype, "constructor", descriptor);}rewriteCtor(defaultFunction.prototype, global.Function = new Proxy(defaultFunction, handler));rewriteCtor(defaultGeneratorFunction.prototype, new Proxy(defaultGeneratorFunction, handler));rewriteCtor(defaultAsyncFunction.prototype, new Proxy(defaultAsyncFunction, handler));rewriteCtor(defaultAsyncGeneratorFunction.prototype, new Proxy(defaultAsyncGeneratorFunction, handler));} // /**
//  * ```plain
//  * 替代原本的eval函数，阻止访问原生的 window 对象
//  * ```
//  *
//  * @param {Window} trueWindow
//  * @param {(x: string) => any} _eval
//  * @param {Proxy} intercepter
//  * @param {Window} global
//  * @param {any} x
//  */
// static #wrappedEval(trueWindow, _eval, intercepter, global, x) {
// 	const intercepterName = Sandbox.#makeName("_", trueWindow);
// 	const evalName = Sandbox.#makeName("_", global);
// 	const codeName = Sandbox.#makeName("_", global);
// 	trueWindow[intercepterName] = intercepter;
// 	global[evalName] = _eval;
// 	global[codeName] = x;
// 	const result = _eval(`with(${intercepterName}){with(window){${evalName}(\`"use strict";\${${codeName}}\`)}}`);
// 	delete global[codeName];
// 	delete global[evalName];
// 	delete trueWindow[intercepterName];
// 	return result;
// }
/**
 * ```plain
 * 替代原本的eval函数，阻止访问原生的 window 对象
 * ```
 *
 * @param {Sandbox} thiz
 * @param {any} x
 * @returns
 */function _wrappedEval(thiz, x) {let code = String(x).trim();while (code.endsWith(";")) {code = code.slice(0, -1);}if (!/[;\n\r]$/.test(code)) {const newCode = `return (${code})`;try {new Function(newCode);code = newCode;} catch (_unused) {}}return thiz.exec(code);}function _compileCore(thiz, code, context = null, paramList = null, inheritScope = false, writeContext = "exists") {var _Sandbox13, _Sandbox14, _Sandbox15;if (typeof code != "string") {throw new TypeError("代码需要是一个字符串");}if (isPrimitive(context)) {context = {};}new (_classPrivateFieldGet(_domainFunction, thiz))(code);const passThis = !("this" in context);const executingScope = _executingScope._[_executingScope._.length - 1];const scope = inheritScope && executingScope || _classPrivateFieldGet(_scope, thiz);const contextName = _assertClassBrand(_Sandbox18, _Sandbox13 = _Sandbox18, _makeName).call(_Sandbox13, "_", scope);const argsName = _assertClassBrand(_Sandbox18, _Sandbox14 = _Sandbox18, _makeName).call(_Sandbox14, "_", scope);const applyName = _assertClassBrand(_Sandbox18, _Sandbox15 = _Sandbox18, _makeName).call(_Sandbox15, "_", scope);const parameters = paramList ? paramList.join(", ") : "";const writeContextAction = { exists: 0, extend: 1, all: 2 }[writeContext] || 0;let argumentList;let wrappedEval;const raw = new (_classPrivateFieldGet(_domainFunction, thiz))("_", `with(_){with(window){with(${contextName}){return(${applyName}(function(${parameters}){"use strict";// 沙盒代码起始
${code}
// 沙盒代码结束
},${contextName}.this,${argsName}))}}}`);const snippet = new CodeSnippet(code, 5);const domain = _classPrivateFieldGet(_domain3, thiz);const domainWindow = _classPrivateFieldGet(_domainWindow, thiz);const marshalledContext = Marshal[SandboxExposer2](SandboxSignal_Marshal, context, domain);const intercepter = new Proxy(scope, { has() {return true;}, get(target, p) {switch (p) {case contextName:return marshalledContext;case argsName:return argumentList;case applyName:return Reflect.apply;}if (p === Symbol.unscopables) {return void 0;}if (!(p in target)) {if (p === "eval") {return wrappedEval;}throw new domainWindow.ReferenceError(`${String(p)} is not defined`);}return target[p];}, set(target, p, v) {if (writeContextAction == 2 || writeContextAction == 1 && !(p in target)) {return Reflect.set(marshalledContext, p, v);}return Reflect.set(target, p, v);} });wrappedEval = _wrappedEval.bind(null, thiz);return /** @this {any} */function (...args) {const prevDomain = Domain.current;const domainAction = () => {_executingScope._.push(scope);CodeSnippet.pushSnippet(snippet);try {if (passThis) {context.this = Marshal[SandboxExposer2](SandboxSignal_Marshal, this, domain);}argumentList = Marshal[SandboxExposer2](SandboxSignal_MarshalArray, args, domain);const result = raw.call(null, intercepter);return Marshal[SandboxExposer2](SandboxSignal_Marshal, result, prevDomain);} catch (e) {if (!Domain.isError(e)) {throw e;}ErrorManager.setErrorReporter(e);throw e;} finally {CodeSnippet.popSnippet();_executingScope._.pop();}};if (prevDomain === domain) {return domainAction();}return Marshal[SandboxExposer2](SandboxSignal_TrapDomain, domain, domainAction);};}function _createScope(thiz) {let baseScope = _classPrivateFieldGet(_scope, thiz);const rawScope = new (_classPrivateFieldGet(_domainObject2, thiz))();_classPrivateFieldSet(_scope, thiz, new Proxy(rawScope, { get(target, p, receiver) {if (p in target) {return Reflect.get(target, p, receiver);}if (_classPrivateFieldGet(_freeAccess, thiz) && !Globals.isBuiltinKey(p)) {const topWindow = _topWindow._;if (p in topWindow) {return trapMarshal(Domain.topDomain, _classPrivateFieldGet(_domain3, thiz), topWindow[p]);}} else if (_classPrivateFieldGet(_domAccess, thiz)) {const topWindow = _topWindow._;const accessTarget = topWindow[p];if (typeof accessTarget == "function" && "prototype" in accessTarget && accessTarget.prototype instanceof _topWindowHTMLElement._) {return trapMarshal(Domain.topDomain, _classPrivateFieldGet(_domain3, thiz), accessTarget);}}return void 0;}, has(target, p) {if (p in target) {return true;}if (_classPrivateFieldGet(_freeAccess, thiz) && !Globals.isBuiltinKey(p)) {const topWindow = Domain.topDomain[SandboxExposer](SandboxSignal_GetWindow);return p in topWindow;} else if (_classPrivateFieldGet(_domAccess, thiz)) {const topWindow = _topWindow._;const accessTarget = topWindow[p];if (typeof accessTarget == "function" && "prototype" in accessTarget && accessTarget.prototype instanceof _topWindowHTMLElement._) {return true;}}return false;} }));Reflect.defineProperty(rawScope, "window", { get: function () {return this;}.bind(_classPrivateFieldGet(_scope, thiz)), enumerable: false, configurable: false });Reflect.defineProperty(rawScope, "self", { get: function () {return this;}.bind(_classPrivateFieldGet(_scope, thiz)), enumerable: false, configurable: false });Reflect.defineProperty(rawScope, "document", { get: function () {return _classPrivateFieldGet(_domainDocument, this);}.bind(thiz), enumerable: false, configurable: false });if (!baseScope) {return;}const descriptors = Object.getOwnPropertyDescriptors(baseScope);delete descriptors.window;delete descriptors.self;delete descriptors.document;Object.defineProperties(rawScope, descriptors);}function _makeName(prefix, conflict) {let builtName;do {builtName = prefix + Math.random().toString(36).slice(2);} while (builtName in conflict);return builtName;}function _createSandboxStorage() {const prototype = new (_classPrivateFieldGet(_domainObject2, this))();const prefix = `SANDBOX[${_classPrivateFieldGet(_persistId, this)}]_`;const localStorage = _topWindow._.localStorage;const keys = Object.keys(localStorage).filter((key) => key.startsWith(prefix));_topWindow._.addEventListener("storage", function (e) {if (e.storageArea !== localStorage) {return;}if (e.key == null) {keys.length = 0;return;}if (!e.key.startsWith(prefix)) {return;}const adding = e.oldValue == null;const removing = e.newValue == null;if (adding === removing) {return;}if (adding) {keys.push(e.key);} else {delete keys[keys.indexOf(e.key)];}});prototype.clear = function () {const removingKeys = Object.assign([], keys);keys.length = 0;for (const key of removingKeys) {delete localStorage[key];}};prototype.getItem = function (key) {return localStorage[prefix + key];};prototype.key = function (index) {return keys[index] || null;};prototype.removeItem = function (key) {delete localStorage[prefix + key];};prototype.setItem = function (key, value) {localStorage[prefix + key] = value;};Object.defineProperty(prototype, "length", { get() {return keys.length;}, enumerable: false });Object.freeze(prototype);return prototype;} /**
 * 创建`localStorage`实例 (简单模拟了一下`localStorage`)
 * 
 * @returns {Storage?}
 */function _createSandboxStorageProxy() {const prototype = _classPrivateFieldGet(_proxyStorage, this);if (prototype == null) {return null;}const storage = _classPrivateFieldGet(_domainObject2, this).create(prototype);return new Proxy(storage, { get(target, p, receiver) {if (typeof p != "string") {return void 0;}if (p in prototype) {return prototype[p];}return prototype.getItem(p);}, set(target, p, newValue, receiver) {if (typeof p != "string") {return true;}if (p in prototype) {return true;}prototype.setItem(p, String(newValue));return true;}, deleteProperty(target, p) {if (typeof p != "string") {return true;}prototype.removeItem(p);return true;} });} // @ts-expect-error Sandbox
var _topWindow = { _: window.replacedGlobal || window }; // @ts-expect-error Sandbox
var _topWindowHTMLElement = { _: (window.replacedGlobal || window).HTMLElement }; /** @type {WeakMap<Domain, Sandbox>} */var _domainMap = { _: /* @__PURE__ */new WeakMap() }; /** @type {Array} */var _executingScope = { _: [] }; /** @type {WeakMap<Function, string>} */var _functionRefCodes = { _: /* @__PURE__ */new WeakMap() };function sealClass(clazz) {sealObjectTree(clazz);if (typeof clazz == "function") {sealObjectTree(clazz.prototype);} else if (clazz.constructor) {sealObjectTree(clazz.constructor);}}function sealObjectTree(obj) {sealObject(obj, (o) => {if (!Reflect.isExtensible(o)) {return;}if (o === obj) {return void Object.freeze(o);}sealObjectTree(o);});}function sealObject(obj, freeze = Object.freeze) {if (isPrimitive(obj)) {return;}const descriptors = Object.getOwnPropertyDescriptors(obj);freeze(obj);for (const [key, descriptor] of Object.entries(descriptors)) {if (descriptor.get) {freeze(descriptor.get);}if (descriptor.set) {freeze(descriptor.set);}if (!isPrimitive(descriptor.value)) {freeze(descriptor.value);}}}if (SANDBOX_ENABLED) {if (window.top === window) {({ // @ts-expect-error Sandbox
      AccessAction, // @ts-expect-error Sandbox
      Rule, // @ts-expect-error Sandbox
      Monitor, // @ts-expect-error Sandbox
      Marshal, // @ts-expect-error Sandbox
      Domain, // @ts-expect-error Sandbox
      Sandbox } = SANDBOX_EXPORT);} else {sealClass(AccessAction);sealClass(Rule);sealClass(Globals);sealClass(DomainMonitors);sealClass(Monitor);sealClass(Marshal);sealClass(Domain);sealClass(Sandbox);sealClass(Object);sealClass(Array);sealClass(Function);sealClass(Promise);sealClass(RegExp);sealClass(String);sealClass(Number);sealClass(Boolean);sealClass(Symbol);sealClass(Reflect);sealClass(Proxy);sealClass(Date);sealClass(Math);sealClass(Error);sealClass(TypeError);sealClass(ReferenceError);sealClass(RangeError);sealClass(EvalError);sealClass(SyntaxError);sealClass(function* () {}.constructor);sealClass(async function () {}.constructor);sealClass(async function* () {}.constructor);Domain[SandboxExposer2](SandboxSignal_InitDomain);({ CodeSnippet, ErrorReporter, ErrorManager } = // @ts-expect-error Sandbox
    window.replacedErrors);window.SANDBOX_EXPORT = { AccessAction, Rule, Monitor, Marshal, Domain, Sandbox };}}export { AccessAction, Domain, Marshal, Monitor, Rule, SANDBOX_ENABLED, Sandbox };