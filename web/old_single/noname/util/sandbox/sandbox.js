var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _domain, _allowMarshal, _allowMarshalTo, _disallowMarshalTo, _permissions, _accessControl, _Rule_static, assertOperator_fn, _domainMonitors, _targetMonitorsMap, _monitorsMap, _DomainMonitors_static, installMonitor_fn, uninstallMonitor_fn, getMonitorsBy_fn, handleNewDomain_fn, _monitorSet, _domain2, _allowDomains, _disallowDomains, _actions, _checkInfo, _filter, _handler, _Monitor_static, assertOperator_fn2, exposeInfo_fn, check_fn, handle_fn, _revertTarget, _sourceDomain, _marshalRules, _marshalledProxies, _Marshal_static, shouldMarshal_fn, strictMarshal_fn, revertProxy_fn, cacheProxy_fn, ensureRuleRef_fn, trapDomain_fn, marshalArray_fn, marshalObject_fn, clonePureObject_fn, marshal_fn, _hasInstance, _domainStack, _currentDomain, _topDomain, _domainLinks, _domainName, _domainObject, _domainError, _domainPromise, _domainIFrame, _domainNavigator, _domainServiceWorker, _domainLocation, _domainOpen, _domainClose, _domainWorker, _domainCSS, _domainSharedWorker, _domainRoot, _marshalledCached, _Domain_static, enterDomain_fn, exitDomain_fn, listDomain_fn, _topWindow, _topWindowHTMLElement, _domainMap, _executingScope, _functionRefCodes, _persistId, _proxyStorage, _scope, _scopeStack, _sourceDomain2, _domain3, _domainWindow, _domainDocument, _domainObject2, _domainFunction, _freeAccess, _domAccess, _Sandbox_static, assertOperator_fn3, initDomainFunctions_fn, wrappedEval_fn, compileCore_fn, createScope_fn, makeName_fn, _Sandbox_instances, createSandboxStorage_fn, createSandboxStorageProxy_fn;
import { isSandboxEnabled, SANDBOX_EXPORT } from "./initRealms.js";
const SANDBOX_ENABLED = isSandboxEnabled();
const SandboxExposer = /* @__PURE__ */ Symbol("Sandbox.Exposer");
const SandboxExposer2 = /* @__PURE__ */ Symbol("Sandbox.Exposer2");
const SandboxSignal_InitDomain = /* @__PURE__ */ Symbol("InitDomain");
const SandboxSignal_GetMarshalledProxy = /* @__PURE__ */ Symbol("GetMarshalledProxy");
const SandboxSignal_SetMarshalledProxy = /* @__PURE__ */ Symbol("SetMarshalledProxy");
const SandboxSignal_GetWindow = /* @__PURE__ */ Symbol("GetWindow");
const SandboxSignal_GetPromise = /* @__PURE__ */ Symbol("GetPromise");
const SandboxSignal_EnterDomain = /* @__PURE__ */ Symbol("EnterDomain");
const SandboxSignal_ExitDomain = /* @__PURE__ */ Symbol("ExitDomain");
const SandboxSignal_ListDomain = /* @__PURE__ */ Symbol("ListDomain");
const SandboxSignal_UnpackProxy = /* @__PURE__ */ Symbol("UnpackProxy");
const SandboxSignal_Marshal = /* @__PURE__ */ Symbol("Marshal");
const SandboxSignal_MarshalArray = /* @__PURE__ */ Symbol("MarshalArray");
const SandboxSignal_TrapDomain = /* @__PURE__ */ Symbol("TrapDomain");
const SandboxSignal_DiapatchMonitor = /* @__PURE__ */ Symbol("DiapatchMonitor");
const SandboxSignal_ListMonitor = /* @__PURE__ */ Symbol("ListMonitor");
const SandboxSignal_ExposeInfo = /* @__PURE__ */ Symbol("ExposeInfo");
const SandboxSignal_TryFunctionRefs = /* @__PURE__ */ Symbol("TryFunctionRefs");
let CodeSnippet;
let ErrorReporter;
let ErrorManager;
const WeakRef = window.WeakRef || class WeakRef2 {
  /**
   * @param {any} target
   */
  constructor(target) {
    this.target = target;
  }
  /**
   * @returns {any}
   */
  deref() {
    return this.target;
  }
  /**
   * @type {"WeakRef"}
   */
  [Symbol.toStringTag] = "WeakRef";
};
const GeneratorFunction = function* () {
}.constructor;
const AsyncFunction = async function() {
}.constructor;
const AsyncGeneratorFunction = async function* () {
}.constructor;
function isPrimitive(obj) {
  return Object(obj) !== obj;
}
class AccessAction {
  // static CALL     = 0;  // apply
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
  /** ```Reflect.apply``` */
  static CALL = 0;
  /** ```Reflect.construct``` */
  static NEW = 1;
  /** ```Reflect.get``` */
  static READ = 2;
  /** ```Reflect.set ``` */
  static WRITE = 3;
  /** ```Reflect.getOwnPropertyDescriptor``` */
  static DESCRIBE = 4;
  /** ```Reflect.defineProperty``` */
  static DEFINE = 5;
  /** ```Reflect.getPrototypeOf``` */
  static TRACE = 6;
  /** ```Reflect.setPrototypeOf``` */
  static META = 7;
  /** ```Reflect.preventExtensions``` */
  static SEAL = 8;
  /** ```Reflect.has``` */
  static EXISTS = 9;
  /** ```Reflect.ownKeys``` */
  static LIST = 10;
  /** ```Reflect.delete``` */
  static DELETE = 11;
  /**
   * 判断给定的action是否是AccessAction
   *
   * @param {number} action
   * @returns
   */
  static isAccessAction(action) {
    return typeof action == "number" && action >= 0 && action < 12;
  }
}
const _Rule = class _Rule2 {
  /**
   * ```plain
   * 创建一个封送规则
   * ```
   *
   * @param {Rule?} rule
   */
  constructor(rule = null) {
    __privateAdd(this, _domain);
    __privateAdd(this, _allowMarshal, true);
    __privateAdd(this, _allowMarshalTo, null);
    __privateAdd(this, _disallowMarshalTo, null);
    __privateAdd(this, _permissions, new Array(12).fill(true));
    __privateAdd(this, _accessControl, null);
    __privateSet(this, _domain, Domain.current);
    if (rule instanceof _Rule2) {
      __privateSet(this, _allowMarshal, __privateGet(rule, _allowMarshal));
      __privateSet(this, _allowMarshalTo, __privateGet(rule, _allowMarshalTo));
      __privateSet(this, _disallowMarshalTo, __privateGet(rule, _disallowMarshalTo));
      __privateSet(this, _permissions, __privateGet(rule, _permissions).slice());
      __privateSet(this, _accessControl, __privateGet(rule, _accessControl));
    }
  }
  /**
   * ```plain
   * 是否允许对象进行封送
   * ```
   *
   * @type {boolean}
   */
  get canMarshal() {
    var _a;
    __privateMethod(_a = _Rule2, _Rule_static, assertOperator_fn).call(_a, this);
    return __privateGet(this, _allowMarshal);
  }
  /**
   * ```plain
   * 是否允许对象进行封送
   * ```
   *
   * @type {boolean}
   */
  set canMarshal(newValue) {
    var _a;
    __privateMethod(_a = _Rule2, _Rule_static, assertOperator_fn).call(_a, this);
    __privateSet(this, _allowMarshal, !!newValue);
  }
  /**
   * ```plain
   * 检查当前的规则是否允许封送到指定的运行域
   * ```
   *
   * @param {Domain} domain
   * @returns {boolean}
   */
  canMarshalTo(domain) {
    var _a;
    __privateMethod(_a = _Rule2, _Rule_static, assertOperator_fn).call(_a, this);
    if (!__privateGet(this, _allowMarshal)) {
      return false;
    }
    if (__privateGet(this, _allowMarshalTo)) {
      return __privateGet(this, _allowMarshalTo).has(domain);
    } else if (__privateGet(this, _disallowMarshalTo)) {
      return !__privateGet(this, _disallowMarshalTo).has(domain);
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
  allowMarshalTo(domain) {
    var _a;
    __privateMethod(_a = _Rule2, _Rule_static, assertOperator_fn).call(_a, this);
    if (!__privateGet(this, _allowMarshalTo)) {
      if (__privateGet(this, _disallowMarshalTo)) {
        throw new TypeError("\u5C01\u9001\u9ED1\u540D\u5355\u4E0E\u5C01\u9001\u767D\u540D\u5355\u4E0D\u80FD\u540C\u65F6\u5B58\u5728");
      }
      __privateSet(this, _allowMarshalTo, /* @__PURE__ */ new WeakSet());
    }
    __privateGet(this, _allowMarshalTo).add(domain);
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
  disallowMarshalTo(domain) {
    var _a;
    __privateMethod(_a = _Rule2, _Rule_static, assertOperator_fn).call(_a, this);
    if (!__privateGet(this, _disallowMarshalTo)) {
      if (__privateGet(this, _allowMarshalTo)) {
        throw new TypeError("\u5C01\u9001\u9ED1\u540D\u5355\u4E0E\u5C01\u9001\u767D\u540D\u5355\u4E0D\u80FD\u540C\u65F6\u5B58\u5728");
      }
      __privateSet(this, _disallowMarshalTo, /* @__PURE__ */ new WeakSet());
    }
    __privateGet(this, _disallowMarshalTo).add(domain);
  }
  /**
   * ```plain
   * 检查给定的AccessAction是否被允许
   * ```
   *
   * @param {number} action
   * @returns {boolean}
   */
  isGranted(action) {
    var _a;
    __privateMethod(_a = _Rule2, _Rule_static, assertOperator_fn).call(_a, this);
    if (!AccessAction.isAccessAction(action)) {
      throw new TypeError("\u53C2\u6570 action \u4E0D\u662F\u4E00\u4E2A\u6709\u6548\u7684\u64CD\u4F5C");
    }
    return __privateGet(this, _permissions)[action];
  }
  /**
   * ```plain
   * 指定给定的AccessAction是否被允许
   * ```
   *
   * @param {number} action
   * @param {boolean} granted
   */
  setGranted(action, granted) {
    var _a;
    __privateMethod(_a = _Rule2, _Rule_static, assertOperator_fn).call(_a, this);
    if (!AccessAction.isAccessAction(action)) {
      throw new TypeError("\u53C2\u6570 action \u4E0D\u662F\u4E00\u4E2A\u6709\u6548\u7684\u64CD\u4F5C");
    }
    __privateGet(this, _permissions)[action] = !!granted;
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
  canAccess(action, ...args) {
    var _a;
    __privateMethod(_a = _Rule2, _Rule_static, assertOperator_fn).call(_a, this);
    if (!this.isGranted(action)) {
      return false;
    }
    if (__privateGet(this, _accessControl) && !__privateGet(this, _accessControl).call(this, action, ...args)) {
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
  setAccessControl(accessControl) {
    var _a;
    __privateMethod(_a = _Rule2, _Rule_static, assertOperator_fn).call(_a, this);
    if (typeof accessControl != "function") {
      throw new TypeError("\u65E0\u6548\u7684\u6743\u9650\u63A7\u5236\u5668");
    }
    if (__privateGet(this, _accessControl)) {
      throw new TypeError("\u6743\u9650\u63A7\u5236\u5668\u5DF2\u7ECF\u88AB\u8BBE\u7F6E");
    }
    __privateSet(this, _accessControl, accessControl);
  }
};
_domain = /* @__PURE__ */ new WeakMap();
_allowMarshal = /* @__PURE__ */ new WeakMap();
_allowMarshalTo = /* @__PURE__ */ new WeakMap();
_disallowMarshalTo = /* @__PURE__ */ new WeakMap();
_permissions = /* @__PURE__ */ new WeakMap();
_accessControl = /* @__PURE__ */ new WeakMap();
_Rule_static = /* @__PURE__ */ new WeakSet();
assertOperator_fn = function(thiz) {
  if (__privateGet(thiz, _domain) !== Domain.current) {
    throw new Error("\u5F53\u524D\u4E0D\u662F Rule \u6240\u5C5E\u7684\u8FD0\u884C\u57DF");
  }
};
__privateAdd(_Rule, _Rule_static);
let Rule = _Rule;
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
  ...Reflect.ownKeys(globalThis).filter((key) => typeof key == "string").filter((key) => /^\w*?Event$/.test(key)).map((key) => `/${key}`)
]);
class Globals {
  /** @type {[WeakMap, Object, Object]} */
  static #topGlobals;
  /** @type {WeakMap<Domain, [WeakMap, Object]>} */
  static #globals = /* @__PURE__ */ new WeakMap();
  /** @type {Record<string|symbol, true>} */
  static #builtinKeys = {};
  /**
   * ```plain
   * 判断是否是顶级域的内建对象
   * ```
   *
   * @param {string|symbol} key
   * @returns {boolean}
   */
  static isBuiltinKey(key) {
    return key in Globals.#builtinKeys;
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
    if (!Globals.#globals.has(domain)) {
      const window2 = domain[SandboxExposer](SandboxSignal_GetWindow);
      const globals = [/* @__PURE__ */ new WeakMap(), {}];
      Globals.#globals.set(domain, globals);
      if (Globals.#topGlobals) {
        const marshalleds = Globals.#topGlobals[2];
        for (const path of MARSHALLED_LIST) {
          const [obj, key] = Globals.parseIndex(path, window2);
          obj[key] = trapMarshal(Domain.topDomain, domain, marshalleds[path]);
        }
      } else {
        Globals.#topGlobals = globals;
        globals.push({});
        for (const path of MARSHALLED_LIST) {
          const [key, obj] = Globals.parseFrom(path, window2);
          if (obj == null) {
            continue;
          }
          globals[2][key] = obj;
        }
        for (const key of Reflect.ownKeys(window2)) {
          Globals.#builtinKeys[key] = true;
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
    const globals = Globals.#globals.get(domain);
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
    const globals = Globals.#globals.get(domain);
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
}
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
  static #unboxedFunction = /* @__PURE__ */ Symbol("NativeWrapper.unboxedFunction");
  /** @type {WeakMap<Proxy, Function>} */
  static #boxedMap = /* @__PURE__ */ new WeakMap();
  /** @type {WeakSet<Function>} */
  static #boxedSet = /* @__PURE__ */ new WeakSet();
  /** @type {typeof Function?} */
  static #topFunction = null;
  /** @type {typeof Function?} */
  static #currentFunction = null;
  /**
   * ```plain
   * 初始化顶级运行域的Function
   * ```
   *
   * @param {Window} topGlobal
   */
  static initTopDomain(topGlobal) {
    if (NativeWrapper.#topFunction) {
      throw new Error("NativeWrapper \u5DF2\u7ECF\u521D\u59CB\u5316\u8FC7\u4E86");
    }
    NativeWrapper.#topFunction = topGlobal.Function;
  }
  /**
   * ```plain
   * 对某个域的原生函数进行封装
   * ```
   *
   * @param {Window} global
   */
  static wrapInDomains(global) {
    NativeWrapper.#currentFunction = global.Function;
    for (const selector of WRAPPING_LIST) {
      NativeWrapper.wrapFunctions(global, selector);
    }
    NativeWrapper.#currentFunction = null;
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
        throw new TypeError("\u4E0D\u652F\u6301\u7684HTML\u5B9E\u73B0");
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
    const prototype = NativeWrapper.#currentFunction.prototype;
    const wrapped = flags & 2 ? function(...args) {
      const list = args.map((a) => NativeWrapper.boxCallback(a, prototype));
      return ContextInvoker1(func, this, list);
    } : function(...args) {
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
    const prototype = NativeWrapper.#currentFunction.prototype;
    const wrapped = flags & 2 ? function(...args) {
      const list = args.map((a) => NativeWrapper.boxCallback(a, prototype));
      return ContextInvoker2(func, list, new.target);
    } : function(...args) {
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
    const prototype = NativeWrapper.#currentFunction.prototype;
    const wrapped = function() {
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
    const prototype = NativeWrapper.#currentFunction.prototype;
    const wrapped = function(value) {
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
    let wrapped = NativeWrapper.#boxedMap.get(unboxed);
    if (!wrapped) {
      wrapped = ContextInvokerCreator(
        {
          unboxed
          // 向封装函数提供unboxed函数
        },
        function(thiz, args, newTarget) {
          return newTarget ? (
            // @ts-expect-error Sandbox
            Reflect.construct(this.unboxed, args, newTarget)
          ) : (
            // @ts-expect-error Sandbox
            Reflect.apply(this.unboxed, thiz, args)
          );
        }
      );
      wrapped[SandboxExposer] = (signal) => {
        if (signal === NativeWrapper.#unboxedFunction) {
          return unboxed;
        }
      };
      Reflect.setPrototypeOf(wrapped, prototype);
      NativeWrapper.#boxedMap.set(unboxed, wrapped);
    }
    NativeWrapper.#boxedSet.add(wrapped);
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
    if (!NativeWrapper.#boxedSet.has(boxed)) {
      return boxed;
    }
    return boxed[SandboxExposer](NativeWrapper.#unboxedFunction);
  }
}
const ContextInvoker1 = window.replacedCI1;
const ContextInvoker2 = window.replacedCI2;
const ContextInvokerCreator = window.replacedCIC;
const _DomainMonitors = class _DomainMonitors2 {
  constructor() {
    __privateAdd(this, _targetMonitorsMap, /* @__PURE__ */ new WeakMap());
    __privateAdd(this, _monitorsMap, /* @__PURE__ */ new WeakMap());
  }
  /**
   * ```plain
   * 处理新的运行域
   * ```
   *
   * @param {Domain} newDomain
   */
  static handleNewDomain(newDomain) {
    var _a;
    const totalDomains = new Set(Domain[SandboxExposer2](SandboxSignal_ListDomain));
    for (const domain of totalDomains) {
      const instance = __privateGet(_DomainMonitors2, _domainMonitors).get(domain);
      if (!instance) {
        continue;
      }
      __privateMethod(_a = _DomainMonitors2, _DomainMonitors_static, handleNewDomain_fn).call(_a, instance, newDomain);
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
    var _a;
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
        throw new TypeError("\u4E0D\u652F\u6301\u7684\u8BBF\u95EE\u64CD\u4F5C");
    }
    for (const key in indexMap) {
      nameds[key] = args[indexMap[key]];
    }
    Object.freeze(indexMap);
    Object.freeze(nameds);
    const monitorMap = __privateMethod(_a = _DomainMonitors2, _DomainMonitors_static, getMonitorsBy_fn).call(_a, sourceDomain, targetDomain, action, args[0]);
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
          throw new TypeError(`\u53C2\u6570 ${name} \u6CA1\u6709\u627E\u5230`);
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
        throw new RangeError(message || "\u5C01\u9001\u5BF9\u8C61\u7684\u6E90\u8FD0\u884C\u57DF\u7981\u6B62\u4E86\u6B64\u9879\u64CD\u4F5C");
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
    var _a;
    const domain = monitor.domain;
    let instance = __privateGet(_DomainMonitors2, _domainMonitors).get(domain);
    if (!instance) {
      __privateGet(_DomainMonitors2, _domainMonitors).set(domain, instance = new _DomainMonitors2());
    }
    __privateMethod(_a = _DomainMonitors2, _DomainMonitors_static, installMonitor_fn).call(_a, instance, monitor);
  }
  /**
   * ```plain
   * 卸载一个 Monitor 监控
   * ```
   *
   * @param {Monitor} monitor
   */
  static uninstallMonitor(monitor) {
    var _a;
    const domain = monitor.domain;
    const instance = __privateGet(_DomainMonitors2, _domainMonitors).get(domain);
    if (instance) {
      __privateMethod(_a = _DomainMonitors2, _DomainMonitors_static, uninstallMonitor_fn).call(_a, instance, monitor);
    }
  }
};
_domainMonitors = /* @__PURE__ */ new WeakMap();
_targetMonitorsMap = /* @__PURE__ */ new WeakMap();
_monitorsMap = /* @__PURE__ */ new WeakMap();
_DomainMonitors_static = /* @__PURE__ */ new WeakSet();
installMonitor_fn = function(thiz, monitor) {
  const [actions, allowDomains, disallowDomains, targets] = Monitor[SandboxExposer2](SandboxSignal_ExposeInfo, monitor);
  function addToActionMap(actionMap) {
    for (const action of actions) {
      let monitorMap = actionMap[action];
      if (!monitorMap) {
        monitorMap = actionMap[action] = /* @__PURE__ */ new Set();
      }
      monitorMap.add(monitor);
    }
  }
  if (targets) {
    for (const target of targets) {
      let actionMap = __privateGet(thiz, _targetMonitorsMap).get(target);
      if (!actionMap) {
        __privateGet(thiz, _targetMonitorsMap).set(target, actionMap = {});
      }
      addToActionMap(actionMap);
    }
    return;
  }
  const domainList = [];
  if (!allowDomains) {
    const totalDomains = new Set(Domain[SandboxExposer2](SandboxSignal_ListDomain));
    totalDomains.delete(monitor.domain);
    if (disallowDomains) {
      for (const domain of disallowDomains) {
        totalDomains.delete(domain);
      }
    }
    domainList.push(...totalDomains);
  } else {
    domainList.push(...allowDomains);
  }
  for (const domain of domainList) {
    let actionMap = __privateGet(thiz, _monitorsMap).get(domain);
    if (!actionMap) {
      __privateGet(thiz, _monitorsMap).set(domain, actionMap = {});
    }
    addToActionMap(actionMap);
  }
};
uninstallMonitor_fn = function(thiz, monitor) {
  const [actions, allowDomains, disallowDomains, targets] = Monitor[SandboxExposer2](SandboxSignal_ExposeInfo, monitor);
  function removeFromActionMap(actionMap) {
    for (const action of actions) {
      const monitorMap = actionMap[action];
      if (!monitorMap) {
        continue;
      }
      monitorMap.delete(monitor);
    }
  }
  if (targets) {
    for (const target of targets) {
      const actionMap = __privateGet(thiz, _targetMonitorsMap).get(target);
      if (!actionMap) {
        continue;
      }
      removeFromActionMap(actionMap);
    }
    return;
  }
  const domainList = [];
  if (!allowDomains) {
    const totalDomains = new Set(Domain[SandboxExposer2](SandboxSignal_ListDomain));
    if (disallowDomains) {
      for (const domain of disallowDomains) {
        totalDomains.delete(domain);
      }
    }
    domainList.push(...totalDomains);
  } else {
    domainList.push(...allowDomains);
  }
  for (const domain of domainList) {
    const actionMap = __privateGet(thiz, _monitorsMap).get(domain);
    if (!actionMap) {
      continue;
    }
    removeFromActionMap(actionMap);
  }
};
getMonitorsBy_fn = function(sourceDomain, targetDomain, action, target) {
  const instance = __privateGet(_DomainMonitors, _domainMonitors).get(sourceDomain);
  if (!instance) {
    return null;
  }
  const targetActionMap = __privateGet(instance, _targetMonitorsMap).get(target);
  const targetMonitors = targetActionMap && targetActionMap[action];
  const actionMap = __privateGet(instance, _monitorsMap).get(targetDomain);
  const actionMonitors = actionMap && actionMap[action];
  let array = null;
  if (targetMonitors) {
    array = [...targetMonitors];
  }
  if (actionMonitors) {
    if (!array) {
      array = [...actionMonitors];
    } else {
      array.push(...actionMonitors);
    }
  }
  return array;
};
handleNewDomain_fn = function(thiz, domain) {
  let actionMap = __privateGet(thiz, _monitorsMap).get(domain);
  for (const monitor of Monitor[SandboxExposer2](SandboxSignal_ListMonitor)) {
    if (monitor.domain === domain) {
      continue;
    }
    const [actions, allowDomains, disallowDomains, targets] = Monitor[SandboxExposer2](SandboxSignal_ExposeInfo, monitor);
    if (targets) {
      continue;
    }
    if (allowDomains && !allowDomains.has(domain)) {
      continue;
    }
    if (disallowDomains && disallowDomains.has(domain)) {
      continue;
    }
    if (!actionMap) {
      __privateGet(thiz, _monitorsMap).set(domain, actionMap = {});
    }
    for (const action of actions) {
      let monitors = actionMap[action];
      if (!monitors) {
        monitors = actionMap[action] = /* @__PURE__ */ new Set();
      }
      monitors.add(monitor);
    }
  }
};
__privateAdd(_DomainMonitors, _DomainMonitors_static);
__privateAdd(_DomainMonitors, _domainMonitors, /* @__PURE__ */ new WeakMap());
let DomainMonitors = _DomainMonitors;
const _Monitor = class _Monitor2 {
  constructor() {
    __privateAdd(this, _domain2);
    __privateAdd(this, _allowDomains, null);
    __privateAdd(this, _disallowDomains, null);
    __privateAdd(this, _actions, /* @__PURE__ */ new Set());
    __privateAdd(this, _checkInfo, {});
    __privateAdd(this, _filter, null);
    __privateAdd(this, _handler, null);
    __privateSet(this, _domain2, Domain.current);
  }
  /**
   * ```plain
   * 获取 Monitor 所属的运行域
   * ```
   */
  get domain() {
    return __privateGet(this, _domain2);
  }
  /**
   * ```plain
   * 指定 Monitor 可以监听的运行域
   * 默认监听封送到的所有运行域
   * ```
   *
   * @param  {...Domain} domains
   * @returns {this}
   */
  allow(...domains) {
    var _a;
    __privateMethod(_a = _Monitor2, _Monitor_static, assertOperator_fn2).call(_a, this);
    if (this.isStarted) {
      throw new Error("Monitor \u5728\u542F\u52A8\u671F\u95F4\u4E0D\u80FD\u4FEE\u6539");
    }
    if (!domains.length) {
      throw new TypeError("\u8FD0\u884C\u57DF\u81F3\u5C11\u8981\u6709\u4E00\u4E2A");
    }
    for (const domain of domains) {
      if (!(domain instanceof Domain)) {
        throw new TypeError("\u65E0\u6548\u7684\u8FD0\u884C\u57DF");
      }
      if (domain === __privateGet(this, _domain2)) {
        throw new TypeError("Monitor \u4E0D\u80FD\u76D1\u542C\u81EA\u5DF1");
      }
    }
    if (__privateGet(this, _allowDomains)) {
      for (const domain of domains) {
        __privateGet(this, _allowDomains).add(domain);
      }
    } else if (__privateGet(this, _disallowDomains)) {
      for (const domain of domains) {
        __privateGet(this, _disallowDomains).delete(domain);
      }
    } else {
      __privateSet(this, _allowDomains, new Set(domains));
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
  disallow(...domains) {
    var _a;
    __privateMethod(_a = _Monitor2, _Monitor_static, assertOperator_fn2).call(_a, this);
    if (this.isStarted) {
      throw new Error("Monitor \u5728\u542F\u52A8\u671F\u95F4\u4E0D\u80FD\u4FEE\u6539");
    }
    if (!domains.length) {
      throw new TypeError("\u8FD0\u884C\u57DF\u81F3\u5C11\u8981\u6709\u4E00\u4E2A");
    }
    for (const domain of domains) {
      if (!(domain instanceof Domain)) {
        throw new TypeError("\u65E0\u6548\u7684\u8FD0\u884C\u57DF");
      }
    }
    if (__privateGet(this, _disallowDomains)) {
      for (const domain of domains) {
        __privateGet(this, _disallowDomains).add(domain);
      }
    } else if (__privateGet(this, _allowDomains)) {
      for (const domain of domains) {
        __privateGet(this, _allowDomains).delete(domain);
      }
    } else {
      __privateSet(this, _disallowDomains, new Set(domains));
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
  action(...action) {
    var _a;
    __privateMethod(_a = _Monitor2, _Monitor_static, assertOperator_fn2).call(_a, this);
    if (this.isStarted) {
      throw new Error("Monitor \u5728\u542F\u52A8\u671F\u95F4\u4E0D\u80FD\u4FEE\u6539");
    }
    if (action.length == 0 || !action.every(AccessAction.isAccessAction)) {
      throw new TypeError("\u65E0\u6548\u7684\u8BBF\u95EE\u52A8\u4F5C");
    }
    for (const item of action) {
      __privateGet(this, _actions).add(item);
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
  require(name, ...values) {
    var _a;
    __privateMethod(_a = _Monitor2, _Monitor_static, assertOperator_fn2).call(_a, this);
    if (this.isStarted) {
      throw new Error("Monitor \u5728\u542F\u52A8\u671F\u95F4\u4E0D\u80FD\u4FEE\u6539");
    }
    if (typeof name != "string") {
      throw new TypeError("\u65E0\u6548\u7684\u68C0\u67E5\u540D\u79F0");
    }
    if (!values.length) {
      return this;
    }
    let info = __privateGet(this, _checkInfo)[name];
    if (!info) {
      info = __privateGet(this, _checkInfo)[name] = /* @__PURE__ */ new Set();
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
  filter(filter) {
    var _a;
    __privateMethod(_a = _Monitor2, _Monitor_static, assertOperator_fn2).call(_a, this);
    if (this.isStarted) {
      throw new Error("Monitor \u5728\u542F\u52A8\u671F\u95F4\u4E0D\u80FD\u4FEE\u6539");
    }
    if (typeof filter != "function") {
      throw new TypeError("\u65E0\u6548\u7684\u8FC7\u6EE4\u5668");
    }
    __privateSet(this, _filter, filter);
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
  then(handler) {
    var _a;
    __privateMethod(_a = _Monitor2, _Monitor_static, assertOperator_fn2).call(_a, this);
    if (this.isStarted) {
      throw new Error("Monitor \u5728\u542F\u52A8\u671F\u95F4\u4E0D\u80FD\u4FEE\u6539");
    }
    if (typeof handler != "function") {
      throw new TypeError("\u65E0\u6548\u7684\u56DE\u8C03");
    }
    __privateSet(this, _handler, handler);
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
    return __privateGet(_Monitor2, _monitorSet).has(this);
  }
  /**
   * ```plain
   * 启动 Monitor
   * ```
   */
  start() {
    var _a;
    __privateMethod(_a = _Monitor2, _Monitor_static, assertOperator_fn2).call(_a, this);
    if (this.isStarted) {
      throw new Error("Monitor \u5DF2\u7ECF\u542F\u52A8");
    }
    if (typeof __privateGet(this, _handler) != "function") {
      throw new Error("Monitor \u672A\u6307\u5B9A\u56DE\u8C03\u51FD\u6570");
    }
    __privateGet(_Monitor2, _monitorSet).add(this);
    DomainMonitors.installMonitor(this);
  }
  /**
   * ```plain
   * 停止 Monitor
   * ```
   */
  stop() {
    var _a;
    __privateMethod(_a = _Monitor2, _Monitor_static, assertOperator_fn2).call(_a, this);
    if (!this.isStarted) {
      throw new Error("Monitor \u8FD8\u672A\u542F\u52A8");
    }
    DomainMonitors.uninstallMonitor(this);
    __privateGet(_Monitor2, _monitorSet).delete(this);
  }
  /**
   * @param {Symbol} signal
   * @param  {...any} args
   */
  static [SandboxExposer2](signal, ...args) {
    var _a, _b;
    switch (signal) {
      case SandboxSignal_DiapatchMonitor:
        return __privateMethod(_a = _Monitor2, _Monitor_static, handle_fn).call(_a, ...args);
      case SandboxSignal_ListMonitor:
        return __privateGet(_Monitor2, _monitorSet);
      case SandboxSignal_ExposeInfo:
        return __privateMethod(_b = _Monitor2, _Monitor_static, exposeInfo_fn).call(_b, ...args);
    }
  }
};
_monitorSet = /* @__PURE__ */ new WeakMap();
_domain2 = /* @__PURE__ */ new WeakMap();
_allowDomains = /* @__PURE__ */ new WeakMap();
_disallowDomains = /* @__PURE__ */ new WeakMap();
_actions = /* @__PURE__ */ new WeakMap();
_checkInfo = /* @__PURE__ */ new WeakMap();
_filter = /* @__PURE__ */ new WeakMap();
_handler = /* @__PURE__ */ new WeakMap();
_Monitor_static = /* @__PURE__ */ new WeakSet();
assertOperator_fn2 = function(thiz) {
  if (__privateGet(thiz, _domain2) !== Domain.current) {
    throw new Error("\u5F53\u524D\u4E0D\u662F Monitor \u6240\u5C5E\u7684\u8FD0\u884C\u57DF");
  }
};
exposeInfo_fn = function(thiz) {
  return [__privateGet(thiz, _actions), __privateGet(thiz, _allowDomains), __privateGet(thiz, _disallowDomains), __privateGet(thiz, _checkInfo)["target"]];
};
check_fn = function(nameds, checkInfo) {
  for (const [key, value] of Object.entries(nameds)) {
    if (key in checkInfo) {
      if (!checkInfo[key].has(value)) {
        return false;
      }
    }
  }
  return true;
};
handle_fn = function(thiz, access, nameds, control) {
  var _a, _b;
  if (!__privateMethod(_a = _Monitor, _Monitor_static, check_fn).call(_a, nameds, __privateGet(thiz, _checkInfo))) {
    return;
  }
  const filter = __privateGet(thiz, _filter);
  if (typeof filter === "function" && !filter(access, nameds)) {
    return;
  }
  if (typeof __privateGet(thiz, _handler) !== "function") {
    throw new TypeError("Monitor \u672A\u6307\u5B9A\u56DE\u8C03\u51FD\u6570");
  }
  __privateGet(_b = thiz, _handler).call(_b, access, nameds, control);
};
__privateAdd(_Monitor, _Monitor_static);
__privateAdd(_Monitor, _monitorSet, /* @__PURE__ */ new Set());
let Monitor = _Monitor;
const _Marshal = class _Marshal2 {
  constructor() {
    throw new TypeError("Marshal \u7C7B\u65E0\u6CD5\u88AB\u6784\u9020");
  }
  /**
   * ```plain
   * 判断某个对象是否指定了封送规则
   * ```
   *
   * @param {Object} obj
   * @returns {boolean}
   */
  static hasRule(obj) {
    return __privateGet(_Marshal2, _marshalRules).has(obj);
  }
  /**
   * ```plain
   * 指定某个对象的封送规则
   * ```
   *
   * @param {Object} obj
   * @param {Rule} rule
   */
  static setRule(obj, rule) {
    var _a;
    if (__privateGet(_Marshal2, _marshalledProxies).has(obj)) {
      throw new ReferenceError("\u65E0\u6CD5\u4E3A\u5C01\u9001\u5BF9\u8C61\u8BBE\u7F6E\u5C01\u9001\u89C4\u5219");
    }
    const ref = __privateMethod(_a = _Marshal2, _Marshal_static, ensureRuleRef_fn).call(_a, obj);
    if (ref.rule) {
      throw new ReferenceError("\u5BF9\u8C61\u7684\u5C01\u9001\u89C4\u5219\u5DF2\u7ECF\u88AB\u8BBE\u7F6E");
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
    return __privateGet(_Marshal2, _marshalledProxies).has(obj);
  }
  /**
   * ```plain
   * 获取封送对象的源运行域
   * ```
   *
   * @param {Object} obj
   * @returns {Domain?}
   */
  static getMarshalledDomain(obj) {
    var _a;
    if (!__privateGet(_Marshal2, _marshalledProxies).has(obj)) {
      return null;
    }
    const [domain] = __privateMethod(_a = _Marshal2, _Marshal_static, revertProxy_fn).call(_a, obj);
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
    var _a;
    if (typeof func !== "function") {
      throw new TypeError("\u65E0\u6548\u7684\u51FD\u6570\u5BF9\u8C61");
    }
    if (__privateGet(_Marshal2, _marshalledProxies).has(func)) {
      [, func] = __privateMethod(_a = _Marshal2, _Marshal_static, revertProxy_fn).call(_a, func);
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
      return ["async", "generator", "agenerator", null].some((t) => _Marshal2.canCreateFunction(t, paramList, funcBody));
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
   * @param {Symbol} signal
   * @param {...any} args
   */
  static [SandboxExposer2](signal, ...args) {
    var _a, _b, _c, _d;
    switch (signal) {
      case SandboxSignal_Marshal:
        return __privateMethod(_a = _Marshal2, _Marshal_static, marshal_fn).call(_a, ...args);
      case SandboxSignal_MarshalArray:
        return __privateMethod(_b = _Marshal2, _Marshal_static, marshalArray_fn).call(_b, ...args);
      case SandboxSignal_UnpackProxy:
        return __privateMethod(_c = _Marshal2, _Marshal_static, revertProxy_fn).call(_c, ...args);
      case SandboxSignal_TrapDomain:
        return __privateMethod(_d = _Marshal2, _Marshal_static, trapDomain_fn).call(_d, ...args);
    }
  }
};
_revertTarget = /* @__PURE__ */ new WeakMap();
_sourceDomain = /* @__PURE__ */ new WeakMap();
_marshalRules = /* @__PURE__ */ new WeakMap();
_marshalledProxies = /* @__PURE__ */ new WeakMap();
_Marshal_static = /* @__PURE__ */ new WeakSet();
shouldMarshal_fn = function(obj) {
  if (obj === _Marshal || obj === Rule || obj === AccessAction || obj === Domain || obj === Sandbox || obj instanceof Domain) {
    return false;
  }
  return true;
};
strictMarshal_fn = function(obj) {
  return obj instanceof Sandbox || obj instanceof Rule || obj instanceof Monitor;
};
revertProxy_fn = function(proxy) {
  return [proxy[__privateGet(_Marshal, _sourceDomain)], proxy[__privateGet(_Marshal, _revertTarget)]];
};
cacheProxy_fn = function(obj, domain) {
  return domain[SandboxExposer](SandboxSignal_GetMarshalledProxy, obj);
};
ensureRuleRef_fn = function(obj) {
  let rule = __privateGet(_Marshal, _marshalRules).get(obj);
  if (!rule) {
    __privateGet(_Marshal, _marshalRules).set(obj, rule = { rule: null });
  }
  return rule;
};
trapDomain_fn = function(domain, action) {
  var _a;
  const prevDomain = Domain.current;
  if (prevDomain === domain) {
    return console.warn("trapDomain \u5904\u4E8E\u76F8\u540C domain"), action();
  }
  Domain[SandboxExposer2](SandboxSignal_EnterDomain, domain);
  try {
    return action();
  } catch (e) {
    throw __privateMethod(_a = _Marshal, _Marshal_static, marshal_fn).call(_a, e, prevDomain);
  } finally {
    Domain[SandboxExposer2](SandboxSignal_ExitDomain);
  }
};
marshalArray_fn = function(array, targetDomain) {
  var _a;
  if (isPrimitive(array)) {
    return array;
  }
  const window2 = targetDomain[SandboxExposer](SandboxSignal_GetWindow);
  const newArray = new window2.Array(array.length);
  for (let i = 0; i < newArray.length; i++) {
    newArray[i] = __privateMethod(_a = _Marshal, _Marshal_static, marshal_fn).call(_a, array[i], targetDomain);
  }
  return newArray;
};
marshalObject_fn = function(object, targetDomain) {
  var _a;
  if (isPrimitive(object)) {
    return object;
  }
  const window2 = targetDomain[SandboxExposer](SandboxSignal_GetWindow);
  const newObject = new window2.Object();
  for (const key of Reflect.ownKeys(object)) {
    newObject[key] = __privateMethod(_a = _Marshal, _Marshal_static, marshal_fn).call(_a, object[key], targetDomain);
  }
  return newObject;
};
clonePureObject_fn = function(src) {
  let cloned;
  if (typeof src === "function") {
    const descriptor = Reflect.getOwnPropertyDescriptor(src, "prototype");
    if (descriptor && descriptor.value && !descriptor.enumerable && !descriptor.configurable) {
      cloned = function() {
      };
    } else {
      cloned = () => {
      };
    }
  } else if (Array.isArray(src)) {
    cloned = [];
  } else {
    cloned = {};
  }
  Reflect.setPrototypeOf(cloned, null);
  return cloned;
};
marshal_fn = function(obj, targetDomain) {
  var _a, _b, _c, _d, _e, _f;
  if (isPrimitive(obj)) {
    return obj;
  }
  let [sourceDomain, target] = __privateGet(_Marshal, _marshalledProxies).has(obj) ? __privateMethod(_a = _Marshal, _Marshal_static, revertProxy_fn).call(_a, obj) : [Domain.current, obj];
  if (sourceDomain === targetDomain) {
    return target;
  }
  if (__privateMethod(_b = _Marshal, _Marshal_static, strictMarshal_fn).call(_b, target) || sourceDomain.isUnsafe(target)) {
    throw new TypeError("\u5BF9\u8C61\u65E0\u6CD5\u5C01\u9001");
  }
  if (!__privateMethod(_c = _Marshal, _Marshal_static, shouldMarshal_fn).call(_c, target)) {
    return target;
  }
  const mapped = Globals.mapTo(target, sourceDomain, targetDomain);
  if (mapped != null) {
    return mapped;
  }
  if (sourceDomain.isError(target)) {
    const errorCtor = target.constructor;
    const mappedCtor = Globals.mapTo(errorCtor, sourceDomain, targetDomain);
    if (mappedCtor) {
      const newError = new mappedCtor();
      const silentAccess = (o, p, d) => {
        try {
          if (typeof p == "function") {
            return p(o);
          } else {
            return o[p];
          }
        } catch (e) {
          return d;
        }
      };
      const pinValue = (o, p, v) => {
        Reflect.defineProperty(o, p, {
          get: () => v,
          set: () => {
          },
          configurable: false
        });
      };
      const name = String(silentAccess(target, "name", "#\u65E0\u6CD5\u83B7\u53D6\u9519\u8BEF\u540D#"));
      const message = String(silentAccess(target, "message", "#\u65E0\u6CD5\u83B7\u53D6\u9519\u8BEF\u6D88\u606F#"));
      const stack = String(silentAccess(target, "stack", "#\u65E0\u6CD5\u83B7\u53D6\u8C03\u7528\u6808#"));
      const string = silentAccess(target, String, "#\u65E0\u6CD5\u83B7\u53D6\u9519\u8BEF\u4FE1\u606F#");
      pinValue(newError, "name", name);
      pinValue(newError, "message", message);
      pinValue(newError, "stack", stack);
      pinValue(newError, "toString", () => string);
      const errorReporter = ErrorManager.getErrorReporter(target);
      ErrorManager.setErrorReporter(newError, errorReporter || new ErrorReporter(target));
      return newError;
    }
  }
  const ruleRef = __privateMethod(_d = _Marshal, _Marshal_static, ensureRuleRef_fn).call(_d, target);
  const rule = ruleRef.rule;
  if (rule && !rule.canMarshalTo(targetDomain)) {
    throw new TypeError("\u65E0\u6CD5\u5C06\u5BF9\u8C61\u5C01\u9001\u5230\u76EE\u6807\u8FD0\u884C\u57DF");
  }
  const cached = __privateMethod(_e = _Marshal, _Marshal_static, cacheProxy_fn).call(_e, target, targetDomain);
  if (cached) {
    return cached;
  }
  const pure = __privateMethod(_f = _Marshal, _Marshal_static, clonePureObject_fn).call(_f, target);
  const proxy = new Proxy(pure, {
    // 设置属性方便调试
    // @ts-expect-error Sandbox
    $target: target,
    $sourceDomain: sourceDomain,
    $targetDomain: targetDomain,
    apply(_, thisArg, argArray) {
      var _a2;
      const defaultApply = () => {
        var _a3, _b2, _c2;
        const marshalledThis = __privateMethod(_a3 = _Marshal, _Marshal_static, marshal_fn).call(_a3, thisArg, sourceDomain);
        const marshalledArgs = __privateMethod(_b2 = _Marshal, _Marshal_static, marshalArray_fn).call(_b2, argArray, sourceDomain);
        return __privateMethod(_c2 = _Marshal, _Marshal_static, trapDomain_fn).call(_c2, sourceDomain, () => {
          var _a4, _b3;
          const rule2 = ruleRef.rule;
          if (rule2 && !rule2.canAccess(AccessAction.CALL, target, marshalledThis, marshalledArgs)) {
            throw new ReferenceError("\u5C01\u9001\u5BF9\u8C61\u7684\u6E90\u8FD0\u884C\u57DF\u7981\u6B62\u4E86\u6B64\u9879\u64CD\u4F5C");
          }
          const args = [target, marshalledThis, marshalledArgs];
          const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.CALL, args);
          if (dispatched.preventDefault) {
            return __privateMethod(_a4 = _Marshal, _Marshal_static, marshal_fn).call(_a4, dispatched.returnValue, targetDomain);
          }
          const result = Reflect.apply(...args);
          return __privateMethod(_b3 = _Marshal, _Marshal_static, marshal_fn).call(_b3, result, targetDomain);
        });
      };
      if (Domain.current !== targetDomain) {
        return __privateMethod(_a2 = _Marshal, _Marshal_static, trapDomain_fn).call(_a2, targetDomain, defaultApply);
      }
      return defaultApply();
    },
    construct(_, argArray, newTarget) {
      var _a2, _b2, _c2;
      const marshalledArgs = __privateMethod(_a2 = _Marshal, _Marshal_static, marshalArray_fn).call(_a2, argArray, sourceDomain);
      const marshalledNewTarget = __privateMethod(_b2 = _Marshal, _Marshal_static, marshal_fn).call(_b2, newTarget, sourceDomain);
      return __privateMethod(_c2 = _Marshal, _Marshal_static, trapDomain_fn).call(_c2, sourceDomain, () => {
        var _a3, _b3;
        const rule2 = ruleRef.rule;
        if (rule2 && !rule2.canAccess(AccessAction.NEW, target, argArray, newTarget)) {
          throw new ReferenceError("\u5C01\u9001\u5BF9\u8C61\u7684\u6E90\u8FD0\u884C\u57DF\u7981\u6B62\u4E86\u6B64\u9879\u64CD\u4F5C");
        }
        const args = [target, marshalledArgs, marshalledNewTarget];
        const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.NEW, args);
        if (dispatched.preventDefault) {
          return __privateMethod(_a3 = _Marshal, _Marshal_static, marshal_fn).call(_a3, dispatched.returnValue, targetDomain);
        }
        const result = Reflect.construct(...args);
        return __privateMethod(_b3 = _Marshal, _Marshal_static, marshal_fn).call(_b3, result, targetDomain);
      });
    },
    defineProperty(_, property, attributes) {
      var _a2, _b2, _c2, _d2;
      const isSourceDomain = sourceDomain === Domain.current;
      if (!isSourceDomain) {
        let getter = attributes.get;
        let setter = attributes.set;
        if (typeof getter == "function") {
          getter = __privateMethod(_a2 = _Marshal, _Marshal_static, marshal_fn).call(_a2, getter, sourceDomain);
        }
        if (typeof setter == "function") {
          setter = __privateMethod(_b2 = _Marshal, _Marshal_static, marshal_fn).call(_b2, setter, sourceDomain);
        }
        const window2 = sourceDomain[SandboxExposer](SandboxSignal_GetWindow);
        const descriptor = new window2.Object();
        if ("value" in attributes) {
          descriptor.value = __privateMethod(_c2 = _Marshal, _Marshal_static, marshal_fn).call(_c2, attributes.value, sourceDomain);
        }
        if ("get" in attributes) {
          descriptor.get = getter;
        }
        if ("set" in attributes) {
          descriptor.set = setter;
        }
        if ("writable" in attributes) {
          descriptor.writable = !!attributes.writable;
        }
        if ("enumerable" in attributes) {
          descriptor.enumerable = !!attributes.enumerable;
        }
        if ("configurable" in attributes) {
          descriptor.configurable = !!attributes.configurable;
        }
        attributes = descriptor;
      }
      const domainTrapAction = () => {
        const rule2 = ruleRef.rule;
        if (rule2 && !rule2.canAccess(AccessAction.DEFINE, target, property, attributes)) {
          throw new ReferenceError("\u5C01\u9001\u5BF9\u8C61\u7684\u6E90\u8FD0\u884C\u57DF\u7981\u6B62\u4E86\u6B64\u9879\u64CD\u4F5C");
        }
        const args = [target, property, attributes];
        const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.DEFINE, args);
        if (dispatched.preventDefault) {
          return !!dispatched.returnValue;
        }
        const success = Reflect.defineProperty(...args);
        if (success && target === args[0]) {
          attributes = Reflect.getOwnPropertyDescriptor(...args);
          if (!attributes.configurable) {
            Reflect.defineProperty(pure, args[1], attributes);
          }
        }
        return success;
      };
      return isSourceDomain ? domainTrapAction() : __privateMethod(_d2 = _Marshal, _Marshal_static, trapDomain_fn).call(_d2, sourceDomain, domainTrapAction);
    },
    deleteProperty(_, p) {
      var _a2;
      return __privateMethod(_a2 = _Marshal, _Marshal_static, trapDomain_fn).call(_a2, sourceDomain, () => {
        const rule2 = ruleRef.rule;
        if (rule2 && !rule2.canAccess(AccessAction.DELETE, target, p)) {
          throw new ReferenceError("\u5C01\u9001\u5BF9\u8C61\u7684\u6E90\u8FD0\u884C\u57DF\u7981\u6B62\u4E86\u6B64\u9879\u64CD\u4F5C");
        }
        const args = [target, p];
        const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.DELETE, args);
        if (dispatched.preventDefault) {
          return !!dispatched.returnValue;
        }
        return Reflect.deleteProperty(...args);
      });
    },
    get(_, p, receiver) {
      var _a2, _b2;
      switch (p) {
        case __privateGet(_Marshal, _revertTarget):
          return target;
        case __privateGet(_Marshal, _sourceDomain):
          return sourceDomain;
      }
      const marshalledReceiver = __privateMethod(_a2 = _Marshal, _Marshal_static, marshal_fn).call(_a2, receiver, sourceDomain);
      return __privateMethod(_b2 = _Marshal, _Marshal_static, trapDomain_fn).call(_b2, sourceDomain, () => {
        var _a3, _b3;
        const rule2 = ruleRef.rule;
        if (rule2 && !rule2.canAccess(AccessAction.READ, target, p, marshalledReceiver)) {
          throw new ReferenceError("\u5C01\u9001\u5BF9\u8C61\u7684\u6E90\u8FD0\u884C\u57DF\u7981\u6B62\u4E86\u6B64\u9879\u64CD\u4F5C");
        }
        const args = [target, p, marshalledReceiver];
        const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.READ, args);
        if (dispatched.preventDefault) {
          return __privateMethod(_a3 = _Marshal, _Marshal_static, marshal_fn).call(_a3, dispatched.returnValue, targetDomain);
        }
        const result = Reflect.get(...args);
        return __privateMethod(_b3 = _Marshal, _Marshal_static, marshal_fn).call(_b3, result, targetDomain);
      });
    },
    getOwnPropertyDescriptor(_, p) {
      var _a2;
      const isSourceDomain = Domain.current === sourceDomain;
      const domainTrapAction = () => {
        const rule2 = ruleRef.rule;
        if (rule2 && !rule2.canAccess(AccessAction.DESCRIBE, target, p)) {
          throw new ReferenceError("\u5C01\u9001\u5BF9\u8C61\u7684\u6E90\u8FD0\u884C\u57DF\u7981\u6B62\u4E86\u6B64\u9879\u64CD\u4F5C");
        }
        const args = [target, p];
        const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.DESCRIBE, args);
        if (dispatched.preventDefault) {
          return dispatched.returnValue;
        }
        return Reflect.getOwnPropertyDescriptor(...args);
      };
      if (isSourceDomain) {
        return domainTrapAction();
      }
      return __privateMethod(_a2 = _Marshal, _Marshal_static, trapDomain_fn).call(_a2, sourceDomain, () => {
        var _a3;
        const descriptor = domainTrapAction();
        return __privateMethod(_a3 = _Marshal, _Marshal_static, marshalObject_fn).call(_a3, descriptor, targetDomain);
      });
    },
    getPrototypeOf(_) {
      var _a2;
      return __privateMethod(_a2 = _Marshal, _Marshal_static, trapDomain_fn).call(_a2, sourceDomain, () => {
        var _a3, _b2;
        const rule2 = ruleRef.rule;
        if (rule2 && !rule2.canAccess(AccessAction.TRACE, target)) {
          throw new ReferenceError("\u5C01\u9001\u5BF9\u8C61\u7684\u6E90\u8FD0\u884C\u57DF\u7981\u6B62\u4E86\u6B64\u9879\u64CD\u4F5C");
        }
        const args = [target];
        const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.TRACE, args);
        if (dispatched.preventDefault) {
          return __privateMethod(_a3 = _Marshal, _Marshal_static, marshal_fn).call(_a3, dispatched.returnValue, targetDomain);
        }
        const result = Reflect.getPrototypeOf(...args);
        const marshalledResult = __privateMethod(_b2 = _Marshal, _Marshal_static, marshal_fn).call(_b2, result, targetDomain);
        if (__privateGet(_Marshal, _marshalledProxies).has(marshalledResult)) {
          return null;
        }
        return marshalledResult;
      });
    },
    has(_, p) {
      var _a2;
      const isSourceDomain = Domain.current === sourceDomain;
      const domainTrapAction = () => {
        const rule2 = ruleRef.rule;
        if (rule2 && !rule2.canAccess(AccessAction.EXISTS, target, p)) {
          throw new ReferenceError("\u5C01\u9001\u5BF9\u8C61\u7684\u6E90\u8FD0\u884C\u57DF\u7981\u6B62\u4E86\u6B64\u9879\u64CD\u4F5C");
        }
        const args = [target, p];
        const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.EXISTS, args);
        if (dispatched.preventDefault) {
          return !!dispatched.returnValue;
        }
        return Reflect.has(...args);
      };
      if (isSourceDomain) {
        return domainTrapAction();
      }
      return __privateMethod(_a2 = _Marshal, _Marshal_static, trapDomain_fn).call(_a2, sourceDomain, domainTrapAction);
    },
    isExtensible(_) {
      return Reflect.isExtensible(target);
    },
    ownKeys(_) {
      var _a2;
      return __privateMethod(_a2 = _Marshal, _Marshal_static, trapDomain_fn).call(_a2, sourceDomain, () => {
        var _a3;
        const rule2 = ruleRef.rule;
        if (rule2 && !rule2.canAccess(AccessAction.LIST, target)) {
          throw new ReferenceError("\u5C01\u9001\u5BF9\u8C61\u7684\u6E90\u8FD0\u884C\u57DF\u7981\u6B62\u4E86\u6B64\u9879\u64CD\u4F5C");
        }
        const args = [target];
        const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.LIST, args);
        let keys;
        if (dispatched.preventDefault) {
          if (!Array.isArray(dispatched.returnValue)) {
            throw new TypeError("`Reflect.ownKeys` \u5FC5\u987B\u8FD4\u56DE\u4E00\u4E2A\u6570\u7EC4");
          }
          keys = dispatched.returnValue;
        } else {
          keys = Reflect.ownKeys(...args);
        }
        return __privateMethod(_a3 = _Marshal, _Marshal_static, marshalArray_fn).call(_a3, keys, targetDomain);
      });
    },
    preventExtensions(_) {
      var _a2;
      return __privateMethod(_a2 = _Marshal, _Marshal_static, trapDomain_fn).call(_a2, sourceDomain, () => {
        const rule2 = ruleRef.rule;
        if (rule2 && !rule2.canAccess(AccessAction.SEAL, target)) {
          throw new ReferenceError("\u5C01\u9001\u5BF9\u8C61\u7684\u6E90\u8FD0\u884C\u57DF\u7981\u6B62\u4E86\u6B64\u9879\u64CD\u4F5C");
        }
        const args = [target];
        const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.SEAL, args);
        if (dispatched.preventDefault) {
          return !!dispatched.returnValue;
        }
        const success = Reflect.preventExtensions(...args);
        if (success && target === args[0]) {
          Reflect.ownKeys(target).forEach((key) => {
            pure[key] = void 0;
          });
          Reflect.preventExtensions(pure);
        }
        return success;
      });
    },
    set(_, p, newValue, receiver) {
      var _a2, _b2, _c2;
      const marshalledNewValue = __privateMethod(_a2 = _Marshal, _Marshal_static, marshal_fn).call(_a2, newValue, sourceDomain);
      const marshalledReceiver = __privateMethod(_b2 = _Marshal, _Marshal_static, marshal_fn).call(_b2, receiver, sourceDomain);
      return __privateMethod(_c2 = _Marshal, _Marshal_static, trapDomain_fn).call(_c2, sourceDomain, () => {
        const rule2 = ruleRef.rule;
        if (rule2 && !rule2.canAccess(AccessAction.WRITE, target, p, marshalledNewValue, marshalledReceiver)) {
          throw new ReferenceError("\u5C01\u9001\u5BF9\u8C61\u7684\u6E90\u8FD0\u884C\u57DF\u7981\u6B62\u4E86\u6B64\u9879\u64CD\u4F5C");
        }
        const args = [target, p, marshalledNewValue, marshalledReceiver];
        const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.WRITE, args);
        if (dispatched.preventDefault) {
          return !!dispatched.returnValue;
        }
        return Reflect.set(...args);
      });
    },
    setPrototypeOf(_, v) {
      var _a2, _b2;
      const marshalledV = __privateMethod(_a2 = _Marshal, _Marshal_static, marshal_fn).call(_a2, v, sourceDomain);
      if (__privateGet(_Marshal, _marshalledProxies).has(marshalledV)) {
        return false;
      }
      return __privateMethod(_b2 = _Marshal, _Marshal_static, trapDomain_fn).call(_b2, sourceDomain, () => {
        const rule2 = ruleRef.rule;
        if (rule2 && !rule2.canAccess(AccessAction.META, target, marshalledV)) {
          throw new ReferenceError("\u5C01\u9001\u5BF9\u8C61\u7684\u6E90\u8FD0\u884C\u57DF\u7981\u6B62\u4E86\u6B64\u9879\u64CD\u4F5C");
        }
        const args = [target, marshalledV];
        const dispatched = DomainMonitors.dispatch(sourceDomain, targetDomain, AccessAction.META, args);
        if (dispatched.preventDefault) {
          return !!dispatched.returnValue;
        }
        return Reflect.setPrototypeOf(...args);
      });
    }
  });
  __privateGet(_Marshal, _marshalledProxies).add(proxy);
  targetDomain[SandboxExposer](SandboxSignal_SetMarshalledProxy, target, proxy);
  return proxy;
};
__privateAdd(_Marshal, _Marshal_static);
__privateAdd(_Marshal, _revertTarget, /* @__PURE__ */ Symbol("Marshal.revertTarget"));
__privateAdd(_Marshal, _sourceDomain, /* @__PURE__ */ Symbol("Marshal.sourceDomain"));
__privateAdd(_Marshal, _marshalRules, /* @__PURE__ */ new WeakMap());
__privateAdd(_Marshal, _marshalledProxies, /* @__PURE__ */ new WeakSet());
let Marshal = _Marshal;
const _Domain = class _Domain2 {
  /**
   * ```plain
   * 创建运行域
   *
   * 一般不直接使用，
   * 请考虑使用直接创建沙盒
   * ```
   */
  constructor() {
    __privateAdd(this, _domainName, "top");
    __privateAdd(this, _domainObject);
    __privateAdd(this, _domainError);
    __privateAdd(this, _domainPromise);
    __privateAdd(this, _domainIFrame);
    __privateAdd(this, _domainNavigator);
    __privateAdd(this, _domainServiceWorker);
    __privateAdd(this, _domainLocation);
    __privateAdd(this, _domainOpen);
    __privateAdd(this, _domainClose);
    __privateAdd(this, _domainWorker);
    __privateAdd(this, _domainCSS);
    __privateAdd(this, _domainSharedWorker);
    __privateAdd(this, _domainRoot);
    __privateAdd(this, _marshalledCached, /* @__PURE__ */ new WeakMap());
    let global = window.replacedGlobal || window;
    if (__privateGet(_Domain2, _currentDomain)) {
      if (!window.createRealms) {
        throw new ReferenceError("Sandbox \u8F7D\u5165\u65F6\u5904\u4E8E\u4E0D\u5B89\u5168\u8FD0\u884C\u57DF");
      }
      global = createRealms();
      __privateSet(this, _domainName, Math.random().toString(36).slice(2));
    } else {
      NativeWrapper.initTopDomain(global);
    }
    __privateSet(this, _domainRoot, global);
    __privateSet(this, _domainObject, global.Object);
    __privateSet(this, _domainError, global.Error);
    __privateSet(this, _domainPromise, global.Promise);
    __privateSet(this, _domainIFrame, global.HTMLIFrameElement);
    __privateSet(this, _domainNavigator, global.navigator);
    __privateSet(this, _domainServiceWorker, global.navigator.serviceWorker);
    __privateSet(this, _domainLocation, global.location);
    __privateSet(this, _domainOpen, global.open);
    __privateSet(this, _domainClose, global.close);
    __privateSet(this, _domainWorker, global.Worker);
    __privateSet(this, _domainCSS, global.CSS);
    __privateSet(this, _domainSharedWorker, global.SharedWorker);
    NativeWrapper.wrapInDomains(global);
    Globals.ensureDomainGlobals(this);
    DomainMonitors.handleNewDomain(this);
    __privateGet(_Domain2, _domainLinks).push(new WeakRef(this));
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
    return __privateGet(_Domain2, _hasInstance).call(__privateGet(this, _domainObject), obj);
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
    return __privateGet(_Domain2, _hasInstance).call(__privateGet(this, _domainPromise), promise);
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
    return __privateGet(_Domain2, _hasInstance).call(__privateGet(this, _domainError), error);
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
    if (obj === __privateGet(this, _domainRoot)) {
      return true;
    }
    if (__privateGet(_Domain2, _hasInstance).call(__privateGet(this, _domainIFrame), obj)) {
      return true;
    }
    if (obj === __privateGet(this, _domainNavigator)) {
      return true;
    }
    if (obj === __privateGet(this, _domainServiceWorker)) {
      return true;
    }
    if (obj === __privateGet(this, _domainLocation)) {
      return true;
    }
    if (obj === __privateGet(this, _domainOpen)) {
      return true;
    }
    if (obj === __privateGet(this, _domainClose)) {
      return true;
    }
    if (__privateGet(_Domain2, _hasInstance).call(__privateGet(this, _domainWorker), obj)) {
      return true;
    }
    if (obj === __privateGet(this, _domainCSS)) {
      return true;
    }
    if (__privateGet(_Domain2, _hasInstance).call(__privateGet(this, _domainSharedWorker), obj)) {
      return true;
    }
    return false;
  }
  toString() {
    return `[Domain ${__privateGet(this, _domainName)}]`;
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
      return _Domain2.current.isError(error);
    }
    const [domain, target] = Marshal[SandboxExposer2](SandboxSignal_UnpackProxy, error);
    return target instanceof Error || domain.isError(target);
  }
  /**
   * ```plain
   * 获取当前运行域
   * ```
   *
   * @type {Domain}
   */
  static get current() {
    return __privateGet(_Domain2, _currentDomain);
  }
  /**
   * ```plain
   * 获取调用链中上一个运行域
   * ```
   *
   * @type {Domain?}
   */
  static get caller() {
    for (let i = __privateGet(_Domain2, _domainStack).length; i >= 0; i--) {
      const domain = __privateGet(_Domain2, _domainStack)[i];
      if (domain !== __privateGet(_Domain2, _currentDomain)) {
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
    return __privateGet(_Domain2, _topDomain);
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
    if (domain === __privateGet(_Domain2, _topDomain)) {
      return !__privateGet(_Domain2, _domainStack).length;
    }
    return __privateGet(_Domain2, _domainStack).concat([__privateGet(_Domain2, _currentDomain)]).every((d) => d === __privateGet(_Domain2, _topDomain) || d === domain);
  }
  /**
   * @param {Symbol} signal
   * @param {...any} args
   */
  [SandboxExposer](signal, ...args) {
    switch (signal) {
      case SandboxSignal_GetMarshalledProxy:
        return __privateGet(this, _marshalledCached).get(...args);
      case SandboxSignal_SetMarshalledProxy:
        return void __privateGet(this, _marshalledCached).set(...args);
      case SandboxSignal_GetWindow:
        return __privateGet(this, _domainRoot);
      case SandboxSignal_GetPromise:
        return __privateGet(this, _domainPromise);
    }
  }
  /**
   * @param {Symbol} signal
   * @param {...any} args
   */
  static [SandboxExposer2](signal, ...args) {
    var _a, _b, _c;
    switch (signal) {
      case SandboxSignal_InitDomain:
        if (__privateGet(_Domain2, _currentDomain)) {
          throw new TypeError("\u9876\u7EA7\u8FD0\u884C\u57DF\u5DF2\u7ECF\u88AB\u521D\u59CB\u5316");
        }
        __privateSet(_Domain2, _currentDomain, new _Domain2());
        __privateSet(_Domain2, _topDomain, __privateGet(_Domain2, _currentDomain));
        return;
      case SandboxSignal_EnterDomain:
        return __privateMethod(_a = _Domain2, _Domain_static, enterDomain_fn).call(_a, ...args);
      case SandboxSignal_ExitDomain:
        return __privateMethod(_b = _Domain2, _Domain_static, exitDomain_fn).call(_b);
      case SandboxSignal_ListDomain:
        return __privateMethod(_c = _Domain2, _Domain_static, listDomain_fn).call(_c);
    }
  }
};
_hasInstance = /* @__PURE__ */ new WeakMap();
_domainStack = /* @__PURE__ */ new WeakMap();
_currentDomain = /* @__PURE__ */ new WeakMap();
_topDomain = /* @__PURE__ */ new WeakMap();
_domainLinks = /* @__PURE__ */ new WeakMap();
_domainName = /* @__PURE__ */ new WeakMap();
_domainObject = /* @__PURE__ */ new WeakMap();
_domainError = /* @__PURE__ */ new WeakMap();
_domainPromise = /* @__PURE__ */ new WeakMap();
_domainIFrame = /* @__PURE__ */ new WeakMap();
_domainNavigator = /* @__PURE__ */ new WeakMap();
_domainServiceWorker = /* @__PURE__ */ new WeakMap();
_domainLocation = /* @__PURE__ */ new WeakMap();
_domainOpen = /* @__PURE__ */ new WeakMap();
_domainClose = /* @__PURE__ */ new WeakMap();
_domainWorker = /* @__PURE__ */ new WeakMap();
_domainCSS = /* @__PURE__ */ new WeakMap();
_domainSharedWorker = /* @__PURE__ */ new WeakMap();
_domainRoot = /* @__PURE__ */ new WeakMap();
_marshalledCached = /* @__PURE__ */ new WeakMap();
_Domain_static = /* @__PURE__ */ new WeakSet();
enterDomain_fn = function(domain) {
  __privateGet(_Domain, _domainStack).push(__privateGet(_Domain, _currentDomain));
  __privateSet(_Domain, _currentDomain, domain);
};
exitDomain_fn = function() {
  if (__privateGet(_Domain, _domainStack).length < 1) {
    throw new ReferenceError("\u65E0\u6CD5\u5F39\u51FA\u66F4\u591A\u7684\u8FD0\u884C\u57DF");
  }
  __privateSet(_Domain, _currentDomain, __privateGet(_Domain, _domainStack).pop());
};
listDomain_fn = function() {
  const links = __privateGet(_Domain, _domainLinks);
  const list = [];
  for (let i = links.length - 1; i >= 0; i--) {
    const link = links[i].deref();
    if (!link) {
      links.splice(i, 1);
    }
    list.push(link);
  }
  return list;
};
__privateAdd(_Domain, _Domain_static);
__privateAdd(_Domain, _hasInstance, Object[Symbol.hasInstance]);
__privateAdd(_Domain, _domainStack, []);
__privateAdd(_Domain, _currentDomain);
__privateAdd(_Domain, _topDomain);
__privateAdd(_Domain, _domainLinks, []);
let Domain = _Domain;
function trapMarshal(srcDomain, dstDomain, obj) {
  if (srcDomain === dstDomain) {
    return obj;
  }
  const domain = Domain.current;
  if (domain === srcDomain) {
    return Marshal[SandboxExposer2](SandboxSignal_Marshal, obj, dstDomain);
  }
  return Marshal[SandboxExposer2](SandboxSignal_TrapDomain, srcDomain, () => {
    return Marshal[SandboxExposer2](SandboxSignal_Marshal, obj, dstDomain);
  });
}
const _Sandbox = class _Sandbox2 {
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
  constructor(persistId) {
    __privateAdd(this, _Sandbox_instances);
    __privateAdd(this, _persistId);
    __privateAdd(this, _proxyStorage);
    __privateAdd(this, _scope);
    __privateAdd(this, _scopeStack, []);
    __privateAdd(this, _sourceDomain2);
    __privateAdd(this, _domain3);
    __privateAdd(this, _domainWindow);
    __privateAdd(this, _domainDocument);
    __privateAdd(this, _domainObject2);
    __privateAdd(this, _domainFunction);
    __privateAdd(this, _freeAccess, false);
    __privateAdd(this, _domAccess, false);
    var _a, _b;
    __privateSet(this, _persistId, typeof persistId == "string" && persistId.length > 0 ? persistId : null);
    __privateSet(this, _sourceDomain2, Domain.current);
    __privateSet(this, _domain3, new Domain());
    __privateSet(this, _domainWindow, __privateGet(this, _domain3)[SandboxExposer](SandboxSignal_GetWindow));
    __privateSet(this, _domainDocument, null);
    __privateSet(this, _domainObject2, __privateGet(this, _domainWindow).Object);
    __privateSet(this, _domainFunction, __privateGet(this, _domainWindow).Function);
    __privateGet(_Sandbox2, _domainMap).set(__privateGet(this, _domain3), this);
    __privateSet(this, _proxyStorage, persistId ? __privateMethod(this, _Sandbox_instances, createSandboxStorage_fn).call(this) : null);
    __privateMethod(_a = _Sandbox2, _Sandbox_static, initDomainFunctions_fn).call(_a, this, __privateGet(this, _domainWindow));
    __privateMethod(_b = _Sandbox2, _Sandbox_static, createScope_fn).call(_b, this);
  }
  /**
   * ```plain
   * 获取当前的scope
   * ```
   *
   * @type {Object}
   */
  get scope() {
    var _a;
    __privateMethod(_a = _Sandbox2, _Sandbox_static, assertOperator_fn3).call(_a, this);
    return trapMarshal(__privateGet(this, _domain3), Domain.current, __privateGet(this, _scope));
  }
  /**
   * ```plain
   * 获取当前沙盒内的运行域
   * ```
   *
   * @type {Domain}
   */
  get domain() {
    return __privateGet(this, _domain3);
  }
  /**
   * ```plain
   * 获取当前沙盒内的document对象
   * ```
   *
   * @type {Document}
   */
  get document() {
    var _a;
    __privateMethod(_a = _Sandbox2, _Sandbox_static, assertOperator_fn3).call(_a, this);
    return trapMarshal(__privateGet(this, _domain3), Domain.current, __privateGet(this, _domainDocument));
  }
  /**
   * ```plain
   * 设置当前沙盒内的document对象
   * ```
   *
   * @type {Document}
   */
  set document(value) {
    var _a;
    __privateMethod(_a = _Sandbox2, _Sandbox_static, assertOperator_fn3).call(_a, this);
    __privateSet(this, _domainDocument, Marshal[SandboxExposer2](SandboxSignal_Marshal, value, __privateGet(this, _domain3)));
  }
  /**
   * ```plain
   * 当在当前scope中访问不到变量时，
   * 是否允许沙盒代码可以穿透到顶级域的全局变量域中
   * 去读取部分非内建的全局变量（仅读取）
   *
   * 此开关有风险，请谨慎使用
   * ```
   *
   * @type {boolean}
   */
  get freeAccess() {
    var _a;
    __privateMethod(_a = _Sandbox2, _Sandbox_static, assertOperator_fn3).call(_a, this);
    return __privateGet(this, _freeAccess);
  }
  /**
   * ```plain
   * 当在当前scope中访问不到变量时，
   * 是否允许沙盒代码可以穿透到顶级域的全局变量域中
   * 去读取部分非内建的全局变量（仅读取）
   *
   * 此开关有风险，请谨慎使用
   * ```
   *
   * @type {boolean}
   */
  set freeAccess(value) {
    var _a;
    __privateMethod(_a = _Sandbox2, _Sandbox_static, assertOperator_fn3).call(_a, this);
    __privateSet(this, _freeAccess, !!value);
  }
  /**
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
   */
  get domAccess() {
    var _a;
    __privateMethod(_a = _Sandbox2, _Sandbox_static, assertOperator_fn3).call(_a, this);
    return __privateGet(this, _domAccess);
  }
  /**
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
   */
  set domAccess(value) {
    var _a;
    __privateMethod(_a = _Sandbox2, _Sandbox_static, assertOperator_fn3).call(_a, this);
    __privateSet(this, _domAccess, !!value);
  }
  /**
   * ```plain
   * 向当前域注入内建对象
   *
   * 如果使用在使用了 `initBuiltins` 之后进行 `pushScope`，
   * 则将自动继承前面的内建对象，无需再次调用 `initBuiltins`
   * ```
   */
  initBuiltins() {
    var _a;
    __privateMethod(_a = _Sandbox2, _Sandbox_static, assertOperator_fn3).call(_a, this);
    const builtins = {
      Object: __privateGet(this, _domainWindow).Object,
      Function: __privateGet(this, _domainWindow).Function,
      Array: __privateGet(this, _domainWindow).Array,
      Math: __privateGet(this, _domainWindow).Math,
      Date: __privateGet(this, _domainWindow).Date,
      String: __privateGet(this, _domainWindow).String,
      Number: __privateGet(this, _domainWindow).Number,
      Boolean: __privateGet(this, _domainWindow).Boolean,
      RegExp: __privateGet(this, _domainWindow).RegExp,
      Error: __privateGet(this, _domainWindow).Error,
      TypeError: __privateGet(this, _domainWindow).TypeError,
      RangeError: __privateGet(this, _domainWindow).RangeError,
      SyntaxError: __privateGet(this, _domainWindow).RangeError,
      EvalError: __privateGet(this, _domainWindow).EvalError,
      ReferenceError: __privateGet(this, _domainWindow).ReferenceError,
      Promise: __privateGet(this, _domainWindow).Promise,
      Map: __privateGet(this, _domainWindow).Map,
      Set: __privateGet(this, _domainWindow).Set,
      WeakMap: __privateGet(this, _domainWindow).WeakMap,
      WeakSet: __privateGet(this, _domainWindow).WeakSet,
      WeakRef: __privateGet(this, _domainWindow).WeakRef,
      Symbol: __privateGet(this, _domainWindow).Symbol,
      Proxy: __privateGet(this, _domainWindow).Proxy,
      Reflect: __privateGet(this, _domainWindow).Reflect,
      BigInt: __privateGet(this, _domainWindow).BigInt,
      JSON: __privateGet(this, _domainWindow).JSON,
      // eval: this.#domainWindow.eval, // 我们另外定义 `eval` 函数
      setTimeout: __privateGet(this, _domainWindow).setTimeout,
      clearTimeout: __privateGet(this, _domainWindow).clearTimeout,
      setInterval: __privateGet(this, _domainWindow).setInterval,
      clearInterval: __privateGet(this, _domainWindow).clearInterval,
      setImmediate: __privateGet(this, _domainWindow).setImmediate,
      clearImmediate: __privateGet(this, _domainWindow).clearImmediate,
      requestAnimationFrame: __privateGet(this, _domainWindow).requestAnimationFrame,
      cancelAnimationFrame: __privateGet(this, _domainWindow).cancelAnimationFrame,
      requestIdleCallback: __privateGet(this, _domainWindow).requestIdleCallback,
      cancelIdleCallback: __privateGet(this, _domainWindow).cancelIdleCallback,
      queueMicrotask: __privateGet(this, _domainWindow).queueMicrotask,
      MutationObserver: __privateGet(this, _domainWindow).MutationObserver,
      alert: __privateGet(this, _domainWindow).alert,
      confirm: __privateGet(this, _domainWindow).confirm,
      console: __privateGet(this, _domainWindow).console,
      parseInt: __privateGet(this, _domainWindow).parseInt,
      parseFloat: __privateGet(this, _domainWindow).parseFloat,
      isFinite: __privateGet(this, _domainWindow).isFinite,
      isNaN: __privateGet(this, _domainWindow).isNaN,
      ArrayBuffer: __privateGet(this, _domainWindow).ArrayBuffer,
      performance: __privateGet(this, _domainWindow).performance,
      localStorage: __privateMethod(this, _Sandbox_instances, createSandboxStorageProxy_fn).call(this),
      Domain
    };
    const patternBuiltins = [
      /^\w*?Event$/
      // 让模拟window里面可以访问上面封送过来的事件类型
    ];
    const hardBuiltins = {
      NaN: NaN,
      Infinity: Infinity,
      undefined: void 0
    };
    const globalKeys = Reflect.ownKeys(__privateGet(this, _domainWindow)).filter((key) => typeof key == "string");
    for (const key of globalKeys) {
      for (const pattern of patternBuiltins) {
        if (pattern.test(key)) {
          builtins[key] = __privateGet(this, _domainWindow)[key];
          break;
        }
      }
    }
    Marshal[SandboxExposer2](SandboxSignal_TrapDomain, __privateGet(this, _domain3), () => {
      for (const [k, v] of Object.entries(builtins)) {
        if (!v) {
          delete builtins[k];
        }
        if (typeof v == "function" && !("prototype" in v)) {
          builtins[k] = v.bind(null);
        }
      }
    });
    builtins.exports = void 0;
    builtins.define = void 0;
    Object.assign(__privateGet(this, _scope), builtins);
    for (const [k, v] of Object.entries(hardBuiltins)) {
      Reflect.defineProperty(__privateGet(this, _scope), k, {
        value: v,
        writable: false,
        enumerable: false,
        configurable: false
      });
    }
  }
  /**
   * ```plain
   * 基于当前的scope克隆一个新的scope
   * 然后将原本的scope压入栈中
   * ```
   */
  pushScope() {
    var _a, _b;
    __privateMethod(_a = _Sandbox2, _Sandbox_static, assertOperator_fn3).call(_a, this);
    __privateGet(this, _scopeStack).push(__privateGet(this, _scope));
    __privateMethod(_b = _Sandbox2, _Sandbox_static, createScope_fn).call(_b, this);
  }
  /**
   * ```plain
   * 丢弃当前的scope并从栈中弹出原本的scope
   * ```
   */
  popScope() {
    var _a;
    __privateMethod(_a = _Sandbox2, _Sandbox_static, assertOperator_fn3).call(_a, this);
    if (!__privateGet(this, _scopeStack)) {
      throw new ReferenceError("\u6CA1\u6709\u66F4\u591A\u7684scope\u53EF\u4EE5\u5F39\u51FA");
    }
    __privateSet(this, _scope, __privateGet(this, _scopeStack).pop());
  }
  /**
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
   */
  compile(code, context = null) {
    var _a;
    return __privateMethod(_a = _Sandbox2, _Sandbox_static, compileCore_fn).call(_a, this, code, context);
  }
  /**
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
   */
  exec(code, context = null) {
    return this.compile(code, context)();
  }
  /**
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
   */
  exec2(code, context = null, readonly = true) {
    var _a;
    if (isPrimitive(context)) {
      context = {};
    }
    const compiled = __privateMethod(_a = _Sandbox2, _Sandbox_static, compileCore_fn).call(_a, this, code, context, null, false, readonly ? "all" : "extend");
    return [compiled(), context];
  }
  /**
   * ```plain
   * 根据运行域获取沙盒对象
   * ```
   *
   * @param {Domain} domain
   * @returns {Sandbox?}
   */
  static from(domain) {
    const sandbox = __privateGet(_Sandbox2, _domainMap).get(domain);
    if (!sandbox) {
      return null;
    }
    if (__privateGet(sandbox, _sourceDomain2) !== Domain.current) {
      throw new TypeError("\u5F53\u524D\u8FD0\u884C\u57DF\u4E0D\u662F\u6C99\u76D2\u7684\u6240\u6709\u8FD0\u884C\u57DF");
    }
    return sandbox;
  }
  /**
   * @param {Symbol} signal
   * @param  {...any} args
   * @returns
   */
  static [SandboxExposer2](signal, ...args) {
    switch (signal) {
      case SandboxSignal_TryFunctionRefs:
        return __privateGet(_Sandbox2, _functionRefCodes).get(args[0]);
    }
  }
};
_topWindow = /* @__PURE__ */ new WeakMap();
_topWindowHTMLElement = /* @__PURE__ */ new WeakMap();
_domainMap = /* @__PURE__ */ new WeakMap();
_executingScope = /* @__PURE__ */ new WeakMap();
_functionRefCodes = /* @__PURE__ */ new WeakMap();
_persistId = /* @__PURE__ */ new WeakMap();
_proxyStorage = /* @__PURE__ */ new WeakMap();
_scope = /* @__PURE__ */ new WeakMap();
_scopeStack = /* @__PURE__ */ new WeakMap();
_sourceDomain2 = /* @__PURE__ */ new WeakMap();
_domain3 = /* @__PURE__ */ new WeakMap();
_domainWindow = /* @__PURE__ */ new WeakMap();
_domainDocument = /* @__PURE__ */ new WeakMap();
_domainObject2 = /* @__PURE__ */ new WeakMap();
_domainFunction = /* @__PURE__ */ new WeakMap();
_freeAccess = /* @__PURE__ */ new WeakMap();
_domAccess = /* @__PURE__ */ new WeakMap();
_Sandbox_static = /* @__PURE__ */ new WeakSet();
assertOperator_fn3 = function(thiz) {
  if (__privateGet(thiz, _sourceDomain2) !== Domain.current) {
    throw new TypeError("\u5F53\u524D\u8FD0\u884C\u57DF\u4E0D\u662F\u6C99\u76D2\u7684\u6240\u6709\u8FD0\u884C\u57DF");
  }
};
initDomainFunctions_fn = function(thiz, global) {
  const defaultFunction = global.Function;
  const defaultGeneratorFunction = global.eval("(function*(){}).constructor");
  const defaultAsyncFunction = global.eval("(async function(){}).constructor");
  const defaultAsyncGeneratorFunction = global.eval("(async function*(){}).constructor");
  function functionCtor(target, argArray) {
    var _a;
    if (!argArray.length) {
      return new target();
    }
    argArray = Array.from(argArray);
    const code = argArray.slice(-1)[0];
    const params = argArray.slice(0, -1);
    const compiled = __privateMethod(_a = _Sandbox, _Sandbox_static, compileCore_fn).call(_a, thiz, code, null, params, true);
    __privateGet(_Sandbox, _functionRefCodes).set(compiled, `function (${params.join(", ")}) {
${code}
}`);
    return compiled;
  }
  const handler = {
    /**
     * @param {FunctionConstructor} target
     * @param {any} thisArg
     * @param {any[]} argArray
     */
    apply(target, thisArg, argArray) {
      return functionCtor(target, argArray);
    },
    /**
     * @param {FunctionConstructor} target
     * @param {any[]} argArray
     * @param {any} newTarget
     */
    construct(target, argArray, newTarget) {
      return functionCtor(target, argArray);
    }
  };
  function rewriteCtor(prototype, newCtor) {
    const descriptor = Object.getOwnPropertyDescriptor(prototype, "constructor") || { configurable: true, writable: true, enumerable: false };
    if (!descriptor.configurable) {
      throw new TypeError("\u65E0\u6CD5\u8986\u76D6\u4E0D\u53EF\u914D\u7F6E\u7684\u6784\u9020\u51FD\u6570");
    }
    descriptor.value = newCtor;
    Reflect.defineProperty(prototype, "constructor", descriptor);
  }
  rewriteCtor(defaultFunction.prototype, global.Function = new Proxy(defaultFunction, handler));
  rewriteCtor(defaultGeneratorFunction.prototype, new Proxy(defaultGeneratorFunction, handler));
  rewriteCtor(defaultAsyncFunction.prototype, new Proxy(defaultAsyncFunction, handler));
  rewriteCtor(defaultAsyncGeneratorFunction.prototype, new Proxy(defaultAsyncGeneratorFunction, handler));
};
wrappedEval_fn = function(thiz, x) {
  let code = String(x).trim();
  while (code.endsWith(";")) {
    code = code.slice(0, -1);
  }
  if (!/[;\n\r]$/.test(code)) {
    const newCode = `return (${code})`;
    try {
      new Function(newCode);
      code = newCode;
    } catch {
    }
  }
  return thiz.exec(code);
};
compileCore_fn = function(thiz, code, context = null, paramList = null, inheritScope = false, writeContext = "exists") {
  var _a, _b, _c;
  if (typeof code != "string") {
    throw new TypeError("\u4EE3\u7801\u9700\u8981\u662F\u4E00\u4E2A\u5B57\u7B26\u4E32");
  }
  if (isPrimitive(context)) {
    context = {};
  }
  new (__privateGet(thiz, _domainFunction))(code);
  const passThis = !("this" in context);
  const executingScope = __privateGet(_Sandbox, _executingScope)[__privateGet(_Sandbox, _executingScope).length - 1];
  const scope = inheritScope && executingScope || __privateGet(thiz, _scope);
  const contextName = __privateMethod(_a = _Sandbox, _Sandbox_static, makeName_fn).call(_a, "_", scope);
  const argsName = __privateMethod(_b = _Sandbox, _Sandbox_static, makeName_fn).call(_b, "_", scope);
  const applyName = __privateMethod(_c = _Sandbox, _Sandbox_static, makeName_fn).call(_c, "_", scope);
  const parameters = paramList ? paramList.join(", ") : "";
  const writeContextAction = { exists: 0, extend: 1, all: 2 }[writeContext] || 0;
  let argumentList;
  let wrappedEval;
  const raw = new (__privateGet(thiz, _domainFunction))("_", `with(_){with(window){with(${contextName}){return(${applyName}(function(${parameters}){"use strict";// \u6C99\u76D2\u4EE3\u7801\u8D77\u59CB
${code}
// \u6C99\u76D2\u4EE3\u7801\u7ED3\u675F
},${contextName}.this,${argsName}))}}}`);
  const snippet = new CodeSnippet(code, 5);
  const domain = __privateGet(thiz, _domain3);
  const domainWindow = __privateGet(thiz, _domainWindow);
  const marshalledContext = Marshal[SandboxExposer2](SandboxSignal_Marshal, context, domain);
  const intercepter = new Proxy(scope, {
    has() {
      return true;
    },
    get(target, p) {
      switch (p) {
        case contextName:
          return marshalledContext;
        case argsName:
          return argumentList;
        case applyName:
          return Reflect.apply;
      }
      if (p === Symbol.unscopables) {
        return void 0;
      }
      if (!(p in target)) {
        if (p === "eval") {
          return wrappedEval;
        }
        throw new domainWindow.ReferenceError(`${String(p)} is not defined`);
      }
      return target[p];
    },
    set(target, p, v) {
      if (writeContextAction == 2 || writeContextAction == 1 && !(p in target)) {
        return Reflect.set(marshalledContext, p, v);
      }
      return Reflect.set(target, p, v);
    }
  });
  wrappedEval = __privateMethod(_Sandbox, _Sandbox_static, wrappedEval_fn).bind(null, thiz);
  return (
    /** @this {any} */
    (function(...args) {
      const prevDomain = Domain.current;
      const domainAction = () => {
        __privateGet(_Sandbox, _executingScope).push(scope);
        CodeSnippet.pushSnippet(snippet);
        try {
          if (passThis) {
            context.this = Marshal[SandboxExposer2](SandboxSignal_Marshal, this, domain);
          }
          argumentList = Marshal[SandboxExposer2](SandboxSignal_MarshalArray, args, domain);
          const result = raw.call(null, intercepter);
          return Marshal[SandboxExposer2](SandboxSignal_Marshal, result, prevDomain);
        } catch (e) {
          if (!Domain.isError(e)) {
            throw e;
          }
          ErrorManager.setErrorReporter(e);
          throw e;
        } finally {
          CodeSnippet.popSnippet();
          __privateGet(_Sandbox, _executingScope).pop();
        }
      };
      if (prevDomain === domain) {
        return domainAction();
      }
      return Marshal[SandboxExposer2](SandboxSignal_TrapDomain, domain, domainAction);
    })
  );
};
createScope_fn = function(thiz) {
  let baseScope = __privateGet(thiz, _scope);
  const rawScope = new (__privateGet(thiz, _domainObject2))();
  __privateSet(thiz, _scope, new Proxy(rawScope, {
    get(target, p, receiver) {
      if (p in target) {
        return Reflect.get(target, p, receiver);
      }
      if (__privateGet(thiz, _freeAccess) && !Globals.isBuiltinKey(p)) {
        const topWindow = __privateGet(_Sandbox, _topWindow);
        if (p in topWindow) {
          return trapMarshal(Domain.topDomain, __privateGet(thiz, _domain3), topWindow[p]);
        }
      } else if (__privateGet(thiz, _domAccess)) {
        const topWindow = __privateGet(_Sandbox, _topWindow);
        const accessTarget = topWindow[p];
        if (typeof accessTarget == "function" && "prototype" in accessTarget && accessTarget.prototype instanceof __privateGet(_Sandbox, _topWindowHTMLElement)) {
          return trapMarshal(Domain.topDomain, __privateGet(thiz, _domain3), accessTarget);
        }
      }
      return void 0;
    },
    has(target, p) {
      if (p in target) {
        return true;
      }
      if (__privateGet(thiz, _freeAccess) && !Globals.isBuiltinKey(p)) {
        const topWindow = Domain.topDomain[SandboxExposer](SandboxSignal_GetWindow);
        return p in topWindow;
      } else if (__privateGet(thiz, _domAccess)) {
        const topWindow = __privateGet(_Sandbox, _topWindow);
        const accessTarget = topWindow[p];
        if (typeof accessTarget == "function" && "prototype" in accessTarget && accessTarget.prototype instanceof __privateGet(_Sandbox, _topWindowHTMLElement)) {
          return true;
        }
      }
      return false;
    }
  }));
  Reflect.defineProperty(rawScope, "window", {
    get: function() {
      return this;
    }.bind(__privateGet(thiz, _scope)),
    enumerable: false,
    configurable: false
  });
  Reflect.defineProperty(rawScope, "self", {
    get: function() {
      return this;
    }.bind(__privateGet(thiz, _scope)),
    enumerable: false,
    configurable: false
  });
  Reflect.defineProperty(rawScope, "document", {
    get: function() {
      return __privateGet(this, _domainDocument);
    }.bind(thiz),
    enumerable: false,
    configurable: false
  });
  if (!baseScope) {
    return;
  }
  const descriptors = Object.getOwnPropertyDescriptors(baseScope);
  delete descriptors.window;
  delete descriptors.self;
  delete descriptors.document;
  Object.defineProperties(rawScope, descriptors);
};
makeName_fn = function(prefix, conflict) {
  let builtName;
  do {
    builtName = prefix + Math.random().toString(36).slice(2);
  } while (builtName in conflict);
  return builtName;
};
_Sandbox_instances = /* @__PURE__ */ new WeakSet();
createSandboxStorage_fn = function() {
  const prototype = new (__privateGet(this, _domainObject2))();
  const prefix = `SANDBOX[${__privateGet(this, _persistId)}]_`;
  const localStorage = __privateGet(_Sandbox, _topWindow).localStorage;
  const keys = Object.keys(localStorage).filter((key) => key.startsWith(prefix));
  __privateGet(_Sandbox, _topWindow).addEventListener("storage", function(e) {
    if (e.storageArea !== localStorage) {
      return;
    }
    if (e.key == null) {
      keys.length = 0;
      return;
    }
    if (!e.key.startsWith(prefix)) {
      return;
    }
    const adding = e.oldValue == null;
    const removing = e.newValue == null;
    if (adding === removing) {
      return;
    }
    if (adding) {
      keys.push(e.key);
    } else {
      delete keys[keys.indexOf(e.key)];
    }
  });
  prototype.clear = function() {
    const removingKeys = Object.assign([], keys);
    keys.length = 0;
    for (const key of removingKeys) {
      delete localStorage[key];
    }
  };
  prototype.getItem = function(key) {
    return localStorage[prefix + key];
  };
  prototype.key = function(index) {
    return keys[index] || null;
  };
  prototype.removeItem = function(key) {
    delete localStorage[prefix + key];
  };
  prototype.setItem = function(key, value) {
    localStorage[prefix + key] = value;
  };
  Object.defineProperty(prototype, "length", {
    get() {
      return keys.length;
    },
    enumerable: false
  });
  Object.freeze(prototype);
  return prototype;
};
createSandboxStorageProxy_fn = function() {
  const prototype = __privateGet(this, _proxyStorage);
  if (prototype == null) {
    return null;
  }
  const storage = __privateGet(this, _domainObject2).create(prototype);
  return new Proxy(storage, {
    get(target, p, receiver) {
      if (typeof p != "string") {
        return void 0;
      }
      if (p in prototype) {
        return prototype[p];
      }
      return prototype.getItem(p);
    },
    set(target, p, newValue, receiver) {
      if (typeof p != "string") {
        return true;
      }
      if (p in prototype) {
        return true;
      }
      prototype.setItem(p, String(newValue));
      return true;
    },
    deleteProperty(target, p) {
      if (typeof p != "string") {
        return true;
      }
      prototype.removeItem(p);
      return true;
    }
  });
};
__privateAdd(_Sandbox, _Sandbox_static);
__privateAdd(_Sandbox, _topWindow, window.replacedGlobal || window);
__privateAdd(_Sandbox, _topWindowHTMLElement, (window.replacedGlobal || window).HTMLElement);
__privateAdd(_Sandbox, _domainMap, /* @__PURE__ */ new WeakMap());
__privateAdd(_Sandbox, _executingScope, []);
__privateAdd(_Sandbox, _functionRefCodes, /* @__PURE__ */ new WeakMap());
let Sandbox = _Sandbox;
function sealClass(clazz) {
  sealObjectTree(clazz);
  if (typeof clazz == "function") {
    sealObjectTree(clazz.prototype);
  } else if (clazz.constructor) {
    sealObjectTree(clazz.constructor);
  }
}
function sealObjectTree(obj) {
  sealObject(obj, (o) => {
    if (!Reflect.isExtensible(o)) {
      return;
    }
    if (o === obj) {
      return void Object.freeze(o);
    }
    sealObjectTree(o);
  });
}
function sealObject(obj, freeze = Object.freeze) {
  if (isPrimitive(obj)) {
    return;
  }
  const descriptors = Object.getOwnPropertyDescriptors(obj);
  freeze(obj);
  for (const [key, descriptor] of Object.entries(descriptors)) {
    if (descriptor.get) {
      freeze(descriptor.get);
    }
    if (descriptor.set) {
      freeze(descriptor.set);
    }
    if (!isPrimitive(descriptor.value)) {
      freeze(descriptor.value);
    }
  }
}
if (SANDBOX_ENABLED) {
  if (window.top === window) {
    ({
      // @ts-expect-error Sandbox
      AccessAction,
      // @ts-expect-error Sandbox
      Rule,
      // @ts-expect-error Sandbox
      Monitor,
      // @ts-expect-error Sandbox
      Marshal,
      // @ts-expect-error Sandbox
      Domain,
      // @ts-expect-error Sandbox
      Sandbox
    } = SANDBOX_EXPORT);
  } else {
    sealClass(AccessAction);
    sealClass(Rule);
    sealClass(Globals);
    sealClass(DomainMonitors);
    sealClass(Monitor);
    sealClass(Marshal);
    sealClass(Domain);
    sealClass(Sandbox);
    sealClass(Object);
    sealClass(Array);
    sealClass(Function);
    sealClass(Promise);
    sealClass(RegExp);
    sealClass(String);
    sealClass(Number);
    sealClass(Boolean);
    sealClass(Symbol);
    sealClass(Reflect);
    sealClass(Proxy);
    sealClass(Date);
    sealClass(Math);
    sealClass(Error);
    sealClass(TypeError);
    sealClass(ReferenceError);
    sealClass(RangeError);
    sealClass(EvalError);
    sealClass(SyntaxError);
    sealClass(function* () {
    }.constructor);
    sealClass(async function() {
    }.constructor);
    sealClass(async function* () {
    }.constructor);
    Domain[SandboxExposer2](SandboxSignal_InitDomain);
    ({ CodeSnippet, ErrorReporter, ErrorManager } = // @ts-expect-error Sandbox
    window.replacedErrors);
    window.SANDBOX_EXPORT = {
      AccessAction,
      Rule,
      Monitor,
      Marshal,
      Domain,
      Sandbox
    };
  }
}
export {
  AccessAction,
  Domain,
  Marshal,
  Monitor,
  Rule,
  SANDBOX_ENABLED,
  Sandbox
};
