import StackFrame from "../../_virtual/stackframe.js";
import ErrorStackParser from "../../_virtual/error-stack-parser.js";
import StackTraceGPS from "../../_virtual/stacktrace-gps.js";
import "./sandbox.js";
import { ErrorManager } from "./sandbox/error.js";
function getStatusInfo({ lib, get, _status }) {
  if (!(_status == null ? void 0 : _status.event)) return "";
  let str = "";
  const evt = _status.event;
  str += `
event.name: ${evt.name}
event.step: ${evt.step}`;
  if (evt.parent) {
    str += `
event.parent.name: ${evt.parent.name}
event.parent.step: ${evt.parent.step}`;
  }
  if (evt.parent && evt.parent.parent) {
    str += `
event.parent.parent.name: ${evt.parent.parent.name}
event.parent.parent.step: ${evt.parent.parent.step}`;
  }
  if (evt.player || evt.target || evt.source || evt.skill || evt.card) {
    str += "\n-------------";
  }
  if (evt.player) {
    if (lib.translate[evt.player.name]) {
      str += `
player: ${lib.translate[evt.player.name]}[${evt.player.name}]`;
    } else {
      str += "\nplayer: " + evt.player.name;
    }
    let distance = get.distance(_status.roundStart, evt.player, "absolute");
    if (distance != Infinity) {
      str += `
\u5EA7\u4F4D\u53F7: ${distance + 1}`;
    }
  }
  if (evt.target) {
    if (lib.translate[evt.target.name]) {
      str += `
target: ${lib.translate[evt.target.name]}[${evt.target.name}]`;
    } else {
      str += "\ntarget: " + evt.target.name;
    }
  }
  if (evt.source) {
    if (lib.translate[evt.source.name]) {
      str += `
source: ${lib.translate[evt.source.name]}[${evt.source.name}]`;
    } else {
      str += "\nsource: " + evt.source.name;
    }
  }
  if (evt.skill) {
    if (lib.translate[evt.skill]) {
      str += `
skill: ${lib.translate[evt.skill]}[${evt.skill}]`;
    } else {
      str += "\nskill: " + evt.skill;
    }
  }
  if (evt.card) {
    if (lib.translate[evt.card.name]) {
      str += `
card: ${lib.translate[evt.card.name]}[${evt.card.name}]`;
    } else {
      str += "\ncard: " + evt.card.name;
    }
  }
  return str;
}
function normalizeError(reason) {
  if (reason instanceof Error) return reason;
  if (typeof reason === "string") {
    return new Error(reason);
  }
  try {
    return new Error(JSON.stringify(reason));
  } catch {
    return new Error(String(reason));
  }
}
async function fromError(error, opts) {
  try {
    const gps = new StackTraceGPS(opts);
    const stackframes = ErrorStackParser.parse(error);
    return Promise.all(
      stackframes.map(async (sf) => {
        try {
          const source = await gps.pinpoint(sf);
          return { origin: sf, source };
        } catch {
          return { origin: sf };
        }
      })
    );
  } catch (e) {
    return [{ origin: new StackFrame({}) }];
  }
}
function setOnError({ lib, game, get, _status }) {
  window.onunhandledrejection = async (event) => {
    var _a;
    const error = normalizeError(event.reason);
    (_a = window.onerror) == null ? void 0 : _a.call(window, error.message, void 0, void 0, void 0, error);
  };
  window.onerror = async (_msg, _src, _line, _column, err) => {
    var _a;
    if (!err) return;
    const stackframes = await fromError(err);
    const frame = stackframes[0].source || stackframes[0].origin;
    const msg = err.message;
    const src = frame.fileName;
    const log = [];
    log.push(`\u9519\u8BEF\u6587\u4EF6: ${typeof src == "string" ? decodeURI(src).replace(lib.assetURL, "") : "\u672A\u77E5\u6587\u4EF6"}`);
    log.push(`\u9519\u8BEF\u4FE1\u606F: ${msg}`);
    const tip = lib.getErrorTip(msg);
    if (tip) {
      log.push(`\u9519\u8BEF\u63D0\u793A: ${tip}`);
    }
    log.push(`\u884C\u53F7: ${frame.lineNumber}`);
    log.push(`\u5217\u53F7: ${frame.columnNumber}`);
    const version = typeof lib.version != "undefined" ? lib.version : "";
    const match = version.match(/[^\d.]/) != null;
    log.push(`${match ? "\u6E38\u620F" : "\u65E0\u540D\u6740"}\u7248\u672C: ${version || "\u672A\u77E5\u7248\u672C"}`);
    if (lib.buildInfo == null) {
      log.push("\u6784\u5EFA\u4FE1\u606F: unknown");
    } else {
      const { channel, commit, builtAt } = lib.buildInfo;
      log.push(`\u6784\u5EFA\u901A\u9053: ${channel}`);
      log.push(`\u6784\u5EFA\u63D0\u4EA4: ${commit}`);
      if (channel === "nightly") {
        log.push(`\u6784\u5EFA\u65F6\u95F4: ${builtAt}`);
      }
    }
    if (match) {
      log.push("\u26A0\uFE0F\u60A8\u4F7F\u7528\u7684\u6E38\u620F\u4EE3\u7801\u4E0D\u662F\u6E90\u4E8Elibnoname/noname\u65E0\u540D\u6740\u5B98\u65B9\u4ED3\u5E93\uFF0C\u8BF7\u81EA\u884C\u5BFB\u627E\u60A8\u6240\u4F7F\u7528\u7684\u6E38\u620F\u7248\u672C\u5F00\u53D1\u8005\u53CD\u9988\uFF01");
    }
    log.push(getStatusInfo({ lib, get, _status }));
    log.push("-------------");
    const errorReporter = ErrorManager.getErrorReporter(err);
    if (errorReporter) {
      game.print(errorReporter.report(log.join("\n") + "\n\u4EE3\u7801\u51FA\u73B0\u9519\u8BEF"));
    } else {
      if (typeof frame.lineNumber == "number" && (typeof game.readFile == "function" || location.origin != "file://")) {
        const createShowCode = (code, line) => {
          const lines = code.split("\n");
          const showCode = [];
          for (let i = Math.max(0, line - 5); i < line + 6 && i < lines.length; i++) {
            showCode.push(`${i + 1}| ${line == i + 1 ? "\u26A0\uFE0F" : ""}${lines[i]}`);
          }
          showCode.push("-------------");
          return showCode;
        };
        if (frame.functionName === "packStep") {
          const codes = _status.event.content.originals[_status.event.step];
          if (typeof codes == "function") {
            const regex = /<anonymous>:(\d+):\d+/;
            const match2 = (_a = err.stack) == null ? void 0 : _a.split("\n")[1].match(regex);
            if (match2) {
              log.push(...createShowCode(codes.toString(), parseInt(match2[1])));
            }
          }
        } else if (typeof src == "string" && src.startsWith(location.protocol) && src.endsWith(".js")) {
          try {
            let relativeUrl = function(from, to) {
              try {
                const fromUrl = new URL(from);
                const toUrl = new URL(to);
                if (fromUrl.origin !== toUrl.origin) {
                  return to;
                }
                const fromParts = fromUrl.pathname.split("/").filter(Boolean);
                const toParts = toUrl.pathname.split("/").filter(Boolean);
                let i = 0;
                while (i < fromParts.length && i < toParts.length && fromParts[i] === toParts[i]) {
                  i++;
                }
                const backSteps = fromParts.length - i;
                const relativeParts = [...Array(backSteps).fill(".."), ...toParts.slice(i)];
                return relativeParts.join("/") || toParts[toParts.length - 1];
              } catch {
                return to;
              }
            };
            const source = stackframes[0].source;
            if (!(source == null ? void 0 : source.fileName)) throw new Error();
            let rawSourceMap = await lib.init.promises.req(src + ".map");
            if (!rawSourceMap) throw new Error();
            const sourceMap = JSON.parse(rawSourceMap);
            const file = relativeUrl(src, source.fileName);
            const content = sourceMap.sourcesContent[sourceMap.sources.indexOf(file)];
            log.push(...createShowCode(content, frame.lineNumber || 0));
          } catch (e) {
            let code = await lib.init.promises.req(src);
            if (code) log.push(...createShowCode(code, frame.lineNumber || 0));
          }
        }
      }
      if (err && err.stack) {
        log.push(`${err.name}: ${err.message}`);
        log.push(
          ...stackframes.map((frame2) => {
            const f = frame2.source || frame2.origin;
            return `    at ${f.functionName || "(anonymous)"} (${decodeURI(f.fileName || "").replace(new RegExp(lib.assetURL, "g"), "")}:${f.lineNumber}:${f.columnNumber})`;
          })
        );
      }
      alert(log.join("\n"));
      game.print(log.join("\n"));
    }
  };
}
export {
  setOnError
};
