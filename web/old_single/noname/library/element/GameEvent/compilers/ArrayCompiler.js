import ContentCompilerBase from "./ContentCompilerBase.js";
class ArrayCompiler extends ContentCompilerBase {
  type = "array";
  filter(content) {
    return Array.isArray(content) && content.every((item) => typeof item === "function");
  }
  compile(content) {
    if (!Array.isArray(content)) {
      throw new ReferenceError("content\u5FC5\u987B\u662F\u4E00\u4E2A\u6570\u7EC4");
    }
    const compiler = this;
    return async function(event) {
      var _a;
      if (!Number.isInteger(event.step)) {
        event.step = 0;
      }
      while (!event.finished) {
        if (event.step >= content.length) {
          event.finish();
          break;
        }
        compiler.beforeExecute(event);
        event.step++;
        let result;
        if (!compiler.isPrevented(event)) {
          const original = content[event.step];
          result = await Reflect.apply(original, this, [event, event._trigger, event.player, event._result]);
        }
        const nextResult = await event.waitNext();
        event._result = (_a = result != null ? result : nextResult) != null ? _a : event._result;
        compiler.afterExecute(event);
      }
    };
  }
}
export {
  ArrayCompiler as default
};
