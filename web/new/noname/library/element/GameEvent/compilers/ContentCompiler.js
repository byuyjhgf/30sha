function _classPrivateFieldInitSpec(e, t, a) {_checkPrivateRedeclaration(e, t), t.set(e, a);}function _checkPrivateRedeclaration(e, t) {if (t.has(e)) throw new TypeError("Cannot initialize the same private elements twice on an object");}function _classPrivateFieldGet(s, a) {return s.get(_assertClassBrand(s, a));}function _assertClassBrand(e, t, n) {if ("function" == typeof e ? e === t : e.has(t)) return arguments.length < 3 ? t : n;throw new TypeError("Private element is not present on this object");}import "../../../../../noname.js";
import StepCompiler from "./StepCompiler.js";
import AsyncCompiler from "./AsyncCompiler.js";
import ArrayCompiler from "./ArrayCompiler.js";
import { lib } from "../../../index.js";var _compilerTypes = /*#__PURE__*/new WeakMap();var _compilers = /*#__PURE__*/new WeakMap();var _compiledContent = /*#__PURE__*/new WeakMap();
class ContentCompiler {constructor() {
    _classPrivateFieldInitSpec(this, _compilerTypes, /* @__PURE__ */new Set());
    _classPrivateFieldInitSpec(this, _compilers, /* @__PURE__ */new Set());
    _classPrivateFieldInitSpec(this, _compiledContent, /* @__PURE__ */new WeakMap());}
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
      throw new TypeError("content编译器没有明确的类型");
    }
    if (_classPrivateFieldGet(_compilerTypes, this).has(type)) {
      throw new TypeError("相同的content编译器类型不能重复注册");
    }
    _classPrivateFieldGet(_compilerTypes, this).add(type);
    _classPrivateFieldGet(_compilers, this).add(compiler2);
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
    if (typeof content === "string") {var _lib$element$content$;
      return (_lib$element$content$ = lib.element.content[content]) !== null && _lib$element$content$ !== void 0 ? _lib$element$content$ : lib.element.contents[content];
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
    const cached = _classPrivateFieldGet(_compiledContent, this).get(target);
    if (cached) {
      return cached;
    }
    for (const compiler2 of _classPrivateFieldGet(_compilers, this)) {
      if (!compiler2.filter(target)) {
        continue;
      }
      const compiled = compiler2.compile(target);
      compiled.compiled = true;
      compiled.type = compiler2.type;
      compiled.original = content;
      _classPrivateFieldGet(_compiledContent, this).set(target, compiled);
      return compiled;
    }
    throw new Error(`不受支持的content: 
 ${String(target)}`);
  }
}
const compiler = new ContentCompiler();
compiler.addCompiler(new ArrayCompiler());
compiler.addCompiler(new AsyncCompiler());
compiler.addCompiler(new StepCompiler());
export {
  compiler as default };