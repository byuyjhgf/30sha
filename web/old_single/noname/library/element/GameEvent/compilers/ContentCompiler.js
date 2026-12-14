var __typeError = (msg) => {
  throw TypeError(msg);
};
var __accessCheck = (obj, member, msg) => member.has(obj) || __typeError("Cannot " + msg);
var __privateGet = (obj, member, getter) => (__accessCheck(obj, member, "read from private field"), getter ? getter.call(obj) : member.get(obj));
var __privateAdd = (obj, member, value) => member.has(obj) ? __typeError("Cannot add the same private member more than once") : member instanceof WeakSet ? member.add(obj) : member.set(obj, value);
var _compilerTypes, _compilers, _compiledContent;
import "../../../../../noname.js";
import StepCompiler from "./StepCompiler.js";
import AsyncCompiler from "./AsyncCompiler.js";
import ArrayCompiler from "./ArrayCompiler.js";
import { lib } from "../../../index.js";
class ContentCompiler {
  constructor() {
    __privateAdd(this, _compilerTypes, /* @__PURE__ */ new Set());
    __privateAdd(this, _compilers, /* @__PURE__ */ new Set());
    __privateAdd(this, _compiledContent, /* @__PURE__ */ new WeakMap());
  }
  /**
   * ```plain
   * 注册一个编译器实例
   *
   * 如果后面开始全面迁移到 TypeScript，那么请使用依赖注入代替这个方法喵
   * ```
   *
   * @todo 应该使用依赖注入替代
   * @param compiler 编译器实例对象
   */
  addCompiler(compiler2) {
    const type = compiler2.constructor;
    if (typeof type !== "function") {
      throw new TypeError("content\u7F16\u8BD1\u5668\u6CA1\u6709\u660E\u786E\u7684\u7C7B\u578B");
    }
    if (__privateGet(this, _compilerTypes).has(type)) {
      throw new TypeError("\u76F8\u540C\u7684content\u7F16\u8BD1\u5668\u7C7B\u578B\u4E0D\u80FD\u91CD\u590D\u6CE8\u518C");
    }
    __privateGet(this, _compilerTypes).add(type);
    __privateGet(this, _compilers).add(compiler2);
  }
  /**
   * ```plain
   * 对无法直接编译的数据做处理
   * ```
   *
   * @param content
   * @returns
   */
  regularize(content) {
    var _a;
    if (typeof content === "string") {
      return (_a = lib.element.content[content]) != null ? _a : lib.element.contents[content];
    } else if (Symbol.iterator in content) {
      return Array.from(content);
    }
    return content;
  }
  /**
   * ```plain
   * 集成的编译函数
   * 通过责任链模式将content分发给所有注册的编译器喵
   * ```
   *
   * @param content
   */
  compile(content) {
    if (content.compiled) {
      return content;
    }
    const target = this.regularize(content);
    const cached = __privateGet(this, _compiledContent).get(target);
    if (cached) {
      return cached;
    }
    for (const compiler2 of __privateGet(this, _compilers)) {
      if (!compiler2.filter(target)) {
        continue;
      }
      const compiled = compiler2.compile(target);
      compiled.compiled = true;
      compiled.type = compiler2.type;
      compiled.original = content;
      __privateGet(this, _compiledContent).set(target, compiled);
      return compiled;
    }
    throw new Error(`\u4E0D\u53D7\u652F\u6301\u7684content: 
 ${String(target)}`);
  }
}
_compilerTypes = /* @__PURE__ */ new WeakMap();
_compilers = /* @__PURE__ */ new WeakMap();
_compiledContent = /* @__PURE__ */ new WeakMap();
const compiler = new ContentCompiler();
compiler.addCompiler(new ArrayCompiler());
compiler.addCompiler(new AsyncCompiler());
compiler.addCompiler(new StepCompiler());
export {
  compiler as default
};
