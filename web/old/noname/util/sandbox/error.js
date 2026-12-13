var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var __privateSet = (obj, member, value, setter) => (__accessCheck(obj, member, "write to private field"), setter ? setter.call(obj, value) : member.set(obj, value), value);
var __privateMethod = (obj, member, method) => (__accessCheck(obj, member, "access private method"), method);
var _snippetStack, _code, _erroff, _topAlert, _errorLineNoPatterns, _snippet, _message, _stack, _ErrorReporter_static, findLineNo_fn, _codeSnippets, _errorReporters, _ErrorManager_static, getFramesHead_fn, compareStackLevel_fn;
const _CodeSnippet = class _CodeSnippet2 {
  /**
   * ```plain
   * 构造一个代码片段对象
   *
   * 通过 `erroff` 指定在发生错误时，错误信息指出的行与实际代码行的偏移量
   * ```
   */
  constructor(code, erroff = 0) {
    __privateAdd(this, _code);
    __privateAdd(this, _erroff);
    __privateSet(this, _code, String(code));
    __privateSet(this, _erroff, parseInt(String(erroff)) || 0);
  }
  get code() {
    return __privateGet(this, _code);
  }
  get lines() {
    return this.code.split(/\r?\n/);
  }
  /**
   * ```plain
   * 给定错误行号来获取错误代码片段
   * ```
   */
  viewCode(lineno) {
    const range = 5;
    if (!Number.isInteger(lineno)) {
      throw new TypeError("\u9519\u8BEF\u884C\u53F7\u5FC5\u987B\u662F\u4E00\u4E2A\u6574\u6570");
    }
    const index = lineno - __privateGet(this, _erroff);
    const lines = this.lines;
    const width = String(index + range).length;
    let codeView = "";
    for (let i = index - range; i < index + range + 1; i++) {
      if (i < 0 || i >= lines.length) {
        continue;
      }
      codeView += String(i + 1).padStart(width, "0");
      codeView += `|${i == index ? "\u26A0\uFE0F" : "    "}${lines[i]}
`;
    }
    return codeView;
  }
  /**
   * ```plain
   * 获取当前代码片段
   * ```
   */
  static get currentSnippet() {
    if (!__privateGet(this, _snippetStack).length) {
      return null;
    }
    return __privateGet(this, _snippetStack)[__privateGet(this, _snippetStack).length - 1];
  }
  /**
   * ```plain
   * 压入一个代码片段作为当前代码片段
   * ```
   */
  static pushSnippet(snippet) {
    if (!(snippet instanceof _CodeSnippet2)) {
      throw new TypeError("\u53C2\u6570\u5FC5\u987B\u662F\u4E00\u4E2A\u4EE3\u7801\u7247\u6BB5\u5BF9\u8C61");
    }
    __privateGet(this, _snippetStack).push(snippet);
  }
  /**
   * ```plain
   * 弹出当前代码片段
   * ```
   */
  static popSnippet() {
    if (!__privateGet(this, _snippetStack).length) {
      throw new Error("\u4EE3\u7801\u7247\u6BB5\u6808\u4E3A\u7A7A");
    }
    return __privateGet(this, _snippetStack).pop();
  }
};
_snippetStack = /* @__PURE__ */ new WeakMap();
_code = /* @__PURE__ */ new WeakMap();
_erroff = /* @__PURE__ */ new WeakMap();
__privateAdd(_CodeSnippet, _snippetStack, []);
let CodeSnippet = _CodeSnippet;
const _ErrorReporter = class _ErrorReporter2 {
  /**
   * ```plain
   * 构造一个错误报告对象
   * 以此来保存错误相关信息
   * ```
   */
  constructor(error, snippet = CodeSnippet.currentSnippet) {
    __privateAdd(this, _snippet);
    __privateAdd(this, _message);
    __privateAdd(this, _stack);
    if (!("stack" in error)) {
      throw new TypeError("\u4F20\u5165\u7684\u5BF9\u8C61\u4E0D\u662F\u4E00\u4E2A\u9519\u8BEF\u5BF9\u8C61");
    }
    __privateSet(this, _snippet, snippet);
    __privateSet(this, _message, String(error));
    __privateSet(this, _stack, String(error.stack));
  }
  get message() {
    return __privateGet(this, _message);
  }
  get stack() {
    return __privateGet(this, _stack);
  }
  viewCode() {
    var _a;
    if (!__privateGet(this, _snippet)) {
      return null;
    }
    const stack = __privateGet(this, _stack);
    const line = stack.split("\n")[1];
    const lineno = __privateMethod(_a = _ErrorReporter2, _ErrorReporter_static, findLineNo_fn).call(_a, line);
    if (!isNaN(lineno)) {
      return __privateGet(this, _snippet).viewCode(lineno);
    }
    return null;
  }
  /**
   * ```plain
   * 向用户报告错误信息
   * ```
   */
  report(title) {
    var _a;
    const codeView = this.viewCode() || "#\u6CA1\u6709\u4EE3\u7801\u9884\u89C8#";
    let errorInfo = `${title}:
	${__privateGet(this, _message)}
`;
    errorInfo += `-------------
${codeView.trim()}
`;
    errorInfo += `-------------
\u8C03\u7528\u5806\u6808:
${__privateGet(this, _stack)}`;
    __privateGet(_a = _ErrorReporter2, _topAlert).call(_a, errorInfo);
    return errorInfo;
  }
  /**
   * ```plain
   * 向用户报告错误信息
   * ```
   */
  static reportError(error, title = "\u53D1\u751F\u9519\u8BEF") {
    new _ErrorReporter2(error).report(title);
  }
};
_topAlert = /* @__PURE__ */ new WeakMap();
_errorLineNoPatterns = /* @__PURE__ */ new WeakMap();
_snippet = /* @__PURE__ */ new WeakMap();
_message = /* @__PURE__ */ new WeakMap();
_stack = /* @__PURE__ */ new WeakMap();
_ErrorReporter_static = /* @__PURE__ */ new WeakSet();
findLineNo_fn = function(line) {
  for (const pattern of __privateGet(_ErrorReporter, _errorLineNoPatterns)) {
    const match = pattern.exec(line);
    if (match) {
      return parseInt(match[1]);
    }
  }
  return NaN;
};
__privateAdd(_ErrorReporter, _ErrorReporter_static);
__privateAdd(_ErrorReporter, _topAlert, window.alert.bind(null));
__privateAdd(_ErrorReporter, _errorLineNoPatterns, [/<anonymous>:(\d+):\d+\)/, /at <anonymous>:(\d+):\d+/, /eval:(\d+):\d+/, /Function:(\d+):\d+/, /:(\d+):\d+/]);
let ErrorReporter = _ErrorReporter;
const _ErrorManager = class _ErrorManager2 {
  /**
   * ```plain
   * 获取函数对应的代码片段
   * ```
   */
  static getCodeSnippet(func) {
    if (typeof func !== "function") {
      throw new TypeError("\u53C2\u6570func\u5FC5\u987B\u662F\u4E00\u4E2Afunction");
    }
    return __privateGet(this, _codeSnippets).get(func) || null;
  }
  /**
   * ```plain
   * 设置函数对应的代码片段
   * ```
   */
  static setCodeSnippet(func, snippet) {
    if (typeof func !== "function") {
      throw new TypeError("\u53C2\u6570func\u5FC5\u987B\u662F\u4E00\u4E2Afunction");
    }
    if (!(snippet instanceof CodeSnippet)) {
      throw new TypeError("\u53C2\u6570snippet\u5FC5\u987B\u662F\u4E00\u4E2ACodeSnippet");
    }
    return __privateGet(this, _codeSnippets).set(func, snippet);
  }
  /**
   * ```plain
   * 封装被设定了代码片段函数的错误捕获调用
   *
   * 当 `body` 函数在它这一层调用栈中出现错误时
   * 此函数将自动记录此次错误信息并整理相关代码片段
   * ```
   * @example
   * ```javascript
   * ErrorManager.errorHandle(() => {
   *     event.content(...);
   * }, event.content);
   * ```
   *
   * @param action 调用函数的闭包
   * @param body 实际被调用的函数，同时也是持有代码片段的函数
   * @param extraLevel action调用到body的间隔调用栈层数
   */
  static errorHandle(action, body, extraLevel = 0) {
    var _a;
    const snippet = _ErrorManager2.getCodeSnippet(body);
    try {
      action();
    } catch (e) {
      if (!(e instanceof Error)) {
        throw e;
      }
      if (snippet) {
        const diff = __privateMethod(_a = _ErrorManager2, _ErrorManager_static, compareStackLevel_fn).call(_a, e, new Error());
        if (diff && diff == 2 + extraLevel) {
          _ErrorManager2.setErrorReporter(e, snippet);
        }
      }
      throw e;
    }
  }
  /**
   * ```plain
   * 设置错误报告器
   *
   * 在报告错误时可以从此处获取错误报告器来直接报告错误
   * ```
   */
  static setErrorReporter(obj, reporter = null) {
    if (obj !== Object(obj)) {
      throw new TypeError("\u53C2\u6570\u5FC5\u987B\u662F\u4E00\u4E2A\u5BF9\u8C61");
    }
    if (!(reporter instanceof ErrorReporter)) {
      if (reporter instanceof CodeSnippet) {
        reporter = new ErrorReporter(obj, reporter);
      } else {
        reporter = new ErrorReporter(obj);
      }
    }
    __privateGet(_ErrorManager2, _errorReporters).set(obj, reporter);
  }
  /**
   * ```plain
   * 获取设置的错误报告器
   * ```
   */
  static getErrorReporter(obj) {
    return __privateGet(_ErrorManager2, _errorReporters).get(obj) || null;
  }
};
_codeSnippets = /* @__PURE__ */ new WeakMap();
_errorReporters = /* @__PURE__ */ new WeakMap();
_ErrorManager_static = /* @__PURE__ */ new WeakSet();
getFramesHead_fn = function(error) {
  var _a;
  return ((_a = error.stack) == null ? void 0 : _a.slice(String(error).length + 1).split("\n").map((line) => {
    line = line.trim();
    const match = /^\s*(.+?):\d+:\d+/.exec(line);
    return match ? match[1] : line;
  })) || null;
};
compareStackLevel_fn = function(errorA, errorB) {
  var _a, _b;
  const stackA = __privateMethod(_a = _ErrorManager, _ErrorManager_static, getFramesHead_fn).call(_a, errorA);
  const stackB = __privateMethod(_b = _ErrorManager, _ErrorManager_static, getFramesHead_fn).call(_b, errorB);
  if (!stackA || !stackB || stackA.length < stackB.length) {
    return null;
  }
  const lastFrameA = stackA[stackA.length - 1];
  const indexInB = stackB.lastIndexOf(lastFrameA);
  if (indexInB === -1) {
    return stackA.length - stackB.length;
  }
  return stackA.length - indexInB - 1;
};
__privateAdd(_ErrorManager, _ErrorManager_static);
__privateAdd(_ErrorManager, _codeSnippets, /* @__PURE__ */ new WeakMap());
__privateAdd(_ErrorManager, _errorReporters, /* @__PURE__ */ new WeakMap());
let ErrorManager = _ErrorManager;
export {
  CodeSnippet,
  ErrorManager,
  ErrorReporter
};
