var _ErrorManager;function _classPrivateFieldInitSpec(e, t, a) {_checkPrivateRedeclaration(e, t), t.set(e, a);}function _checkPrivateRedeclaration(e, t) {if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");}function _classPrivateFieldGet(s, a) {return s.get(_assertClassBrand(s, a));}function _classPrivateFieldSet(s, a, r) {return s.set(_assertClassBrand(s, a), r), r;}function _assertClassBrand(e, t, n) {if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;throw new TypeError("Private element is not present on this object");}var _code = /*#__PURE__*/new WeakMap();var _erroff = /*#__PURE__*/new WeakMap();class CodeSnippet {



  /**
   * ```plain
   * 构造一个代码片段对象
   *
   * 通过 `erroff` 指定在发生错误时，错误信息指出的行与实际代码行的偏移量
   * ```
   */
  constructor(code, erroff = 0) {_classPrivateFieldInitSpec(this, _code, void 0);_classPrivateFieldInitSpec(this, _erroff, void 0);
    _classPrivateFieldSet(_code, this, String(code));
    _classPrivateFieldSet(_erroff, this, parseInt(String(erroff)) || 0);
  }
  get code() {
    return _classPrivateFieldGet(_code, this);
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
      throw new TypeError("错误行号必须是一个整数");
    }
    const index = lineno - _classPrivateFieldGet(_erroff, this);
    const lines = this.lines;
    const width = String(index + range).length;
    let codeView = "";
    for (let i = index - range; i < index + range + 1; i++) {
      if (i < 0 || i >= lines.length) {
        continue;
      }
      codeView += String(i + 1).padStart(width, "0");
      codeView += `|${i == index ? "⚠️" : "    "}${lines[i]}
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
    if (!_assertClassBrand(CodeSnippet, this, _snippetStack)._.length) {
      return null;
    }
    return _assertClassBrand(CodeSnippet, this, _snippetStack)._[_assertClassBrand(CodeSnippet, this, _snippetStack)._.length - 1];
  }
  /**
   * ```plain
   * 压入一个代码片段作为当前代码片段
   * ```
   */
  static pushSnippet(snippet) {
    if (!(snippet instanceof CodeSnippet)) {
      throw new TypeError("参数必须是一个代码片段对象");
    }
    _assertClassBrand(CodeSnippet, this, _snippetStack)._.push(snippet);
  }
  /**
   * ```plain
   * 弹出当前代码片段
   * ```
   */
  static popSnippet() {
    if (!_assertClassBrand(CodeSnippet, this, _snippetStack)._.length) {
      throw new Error("代码片段栈为空");
    }
    return _assertClassBrand(CodeSnippet, this, _snippetStack)._.pop();
  }
}var _snippetStack = { _: [] };var _snippet = /*#__PURE__*/new WeakMap();var _message = /*#__PURE__*/new WeakMap();var _stack = /*#__PURE__*/new WeakMap();
class ErrorReporter {





  /**
   * ```plain
   * 构造一个错误报告对象
   * 以此来保存错误相关信息
   * ```
   */
  constructor(error, snippet = CodeSnippet.currentSnippet) {_classPrivateFieldInitSpec(this, _snippet, void 0);_classPrivateFieldInitSpec(this, _message, void 0);_classPrivateFieldInitSpec(this, _stack, void 0);
    if (!("stack" in error)) {
      throw new TypeError("传入的对象不是一个错误对象");
    }
    _classPrivateFieldSet(_snippet, this, snippet);
    _classPrivateFieldSet(_message, this, String(error));
    _classPrivateFieldSet(_stack, this, String(error.stack));
  }
  get message() {
    return _classPrivateFieldGet(_message, this);
  }
  get stack() {
    return _classPrivateFieldGet(_stack, this);
  }









  viewCode() {
    if (!_classPrivateFieldGet(_snippet, this)) {
      return null;
    }
    const stack = _classPrivateFieldGet(_stack, this);
    const line = stack.split("\n")[1];
    const lineno = _findLineNo.call(ErrorReporter, line);
    if (!isNaN(lineno)) {
      return _classPrivateFieldGet(_snippet, this).viewCode(lineno);
    }
    return null;
  }
  /**
   * ```plain
   * 向用户报告错误信息
   * ```
   */
  report(title) {
    const codeView = this.viewCode() || "#没有代码预览#";
    let errorInfo = `${title}:
	${_classPrivateFieldGet(_message, this)}
`;
    errorInfo += `-------------
${codeView.trim()}
`;
    errorInfo += `-------------
调用堆栈:
${_classPrivateFieldGet(_stack, this)}`;
    _topAlert._.call(ErrorReporter, errorInfo);
    return errorInfo;
  }
  /**
   * ```plain
   * 向用户报告错误信息
   * ```
   */
  static reportError(error, title = "发生错误") {
    new ErrorReporter(error).report(title);
  }
}function _findLineNo(line) {for (const pattern of _errorLineNoPatterns._) {const match = pattern.exec(line);if (match) {return parseInt(match[1]);}}return NaN;}var _topAlert = { _: window.alert.bind(null) };var _errorLineNoPatterns = { _: [/<anonymous>:(\d+):\d+\)/, /at <anonymous>:(\d+):\d+/, /eval:(\d+):\d+/, /Function:(\d+):\d+/, /:(\d+):\d+/] };
class ErrorManager {


  /**
   * ```plain
   * 获取函数对应的代码片段
   * ```
   */
  static getCodeSnippet(func) {
    if (typeof func !== "function") {
      throw new TypeError("参数func必须是一个function");
    }
    return _assertClassBrand(ErrorManager, this, _codeSnippets)._.get(func) || null;
  }
  /**
   * ```plain
   * 设置函数对应的代码片段
   * ```
   */
  static setCodeSnippet(func, snippet) {
    if (typeof func !== "function") {
      throw new TypeError("参数func必须是一个function");
    }
    if (!(snippet instanceof CodeSnippet)) {
      throw new TypeError("参数snippet必须是一个CodeSnippet");
    }
    return _assertClassBrand(ErrorManager, this, _codeSnippets)._.set(func, snippet);
  }
  /**
   * ```plain
   * 获取错误堆栈中与行列无关的错误信息
   * ```
   */

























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
    const snippet = ErrorManager.getCodeSnippet(body);
    try {
      action();
    } catch (e) {
      if (!(e instanceof Error)) {
        throw e;
      }
      if (snippet) {
        const diff = _compareStackLevel.call(ErrorManager, e, new Error());
        if (diff && diff == 2 + extraLevel) {
          ErrorManager.setErrorReporter(e, snippet);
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
      throw new TypeError("参数必须是一个对象");
    }
    if (!(reporter instanceof ErrorReporter)) {
      if (reporter instanceof CodeSnippet) {
        reporter = new ErrorReporter(obj, reporter);
      } else {
        reporter = new ErrorReporter(obj);
      }
    }
    _errorReporters._.set(obj, reporter);
  }
  /**
   * ```plain
   * 获取设置的错误报告器
   * ```
   */
  static getErrorReporter(obj) {
    return _errorReporters._.get(obj) || null;
  }
}_ErrorManager = ErrorManager;function _getFramesHead(error) {var _error$stack;return ((_error$stack = error.stack) === null || _error$stack === void 0 ? void 0 : _error$stack.slice(String(error).length + 1).split("\n").map((line) => {line = line.trim();const match = /^\s*(.+?):\d+:\d+/.exec(line);return match ? match[1] : line;})) || null;} /**
 * ```plain
 * 计算错误A比错误B多的堆栈层数
 * ```
 */function _compareStackLevel(errorA, errorB) {const stackA = _getFramesHead.call(_ErrorManager, errorA);const stackB = _getFramesHead.call(_ErrorManager, errorB);if (!stackA || !stackB || stackA.length < stackB.length) {return null;}const lastFrameA = stackA[stackA.length - 1];const indexInB = stackB.lastIndexOf(lastFrameA);if (indexInB === -1) {return stackA.length - stackB.length;}return stackA.length - indexInB - 1;}var _codeSnippets = { _: /* @__PURE__ */new WeakMap() };var _errorReporters = { _: /* @__PURE__ */new WeakMap() };export { CodeSnippet, ErrorManager, ErrorReporter };