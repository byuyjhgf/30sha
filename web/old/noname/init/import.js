import "../../noname.js";
import { game } from "../game/index.js";
import { lib } from "../library/index.js";
import { _status } from "../status/index.js";
async function importCardPack(name) {
  await importFunction("card", `/card/${name}`);
}
async function importCharacterPack(name) {
  const path = false ? `/character/${name}/index` : `/character/${name}`;
  await importFunction("character", path).catch((e) => {
    console.error(`\u6B66\u5C06\u5305\u300A${name}\u300B\u52A0\u8F7D\u5931\u8D25`, e);
  });
}
async function importExtension(name) {
  if (!game.hasExtension(name) && !lib.config.all.stockextension.includes(name)) {
    await game.import("extension", await createEmptyExtension(name));
    return;
  }
  if (lib.config.fuck_sojson && !_status.connectMode) {
    await checkExtensionSojson(name);
  }
  try {
    await importFunction("extension", `/extension/${name}/extension`);
  } catch (e) {
    console.error(`\u6269\u5C55\u300A${name}\u300B\u52A0\u8F7D\u5931\u8D25`, e);
    let close = confirm(`\u6269\u5C55\u300A${name}\u300B\u52A0\u8F7D\u5931\u8D25\uFF0C\u662F\u5426\u5173\u95ED\u6B64\u6269\u5C55\uFF1F\u9519\u8BEF\u4FE1\u606F: 
${e instanceof Error ? e.stack : String(e)}`);
    if (close) {
      game.saveConfig(`extension_${name}_enable`, false);
      await game.import("extension", await createEmptyExtension(name));
    }
  }
}
async function importMode(name) {
  if (lib.mode[name] && lib.mode[name].fromextension) {
    let loadModeMethod = lib.init["setMode_" + name];
    if (typeof loadModeMethod === "function") {
      await Promise.resolve(loadModeMethod());
      return;
    }
  }
  const alreadyModernMode = lib.config.moderned_modes || [];
  const path = alreadyModernMode.includes(name) ? `/mode/${name}/index` : `/mode/${name}`;
  await importFunction("mode", path);
}
async function importFunction(type, path) {
  const relativePath = String(path).replace(/^\/+/, "");
  /* [ops] 旧版页面用 es-module-shims 加载模块时，模块自身的动态 import()
     在部分旧 WebView 里会按 blob: 基址解析，表现为
     “Failed to fetch dynamically imported module: .../extension.js”。
     这里先按 import.meta.url 解析成绝对 URL；原生 import 失败时回退 importShim。 */
  const jsUrl = new URL(`../../${relativePath}.js`, import.meta.url).href;
  const tsUrl = new URL(`../../${relativePath}.ts`, import.meta.url).href;
  let modeContent;
  try {
    modeContent = await import(/* @vite-ignore */ jsUrl);
  } catch (e) {
    if (typeof window.importShim === "function") {
      try { modeContent = await window.importShim(jsUrl); }
      catch (e2) { throw e; }
    } else if (window.isSecureContext) {
      try { modeContent = await import(/* @vite-ignore */ tsUrl); }
      catch (e3) { throw e; }
    } else { throw e; }
  }
  if (!modeContent.type) return;
  if (modeContent.type !== type) {
    throw new Error(`Loaded Content doesn't match "${type}" (received "${modeContent.type}").`);
  }
  await game.import(type, modeContent.default);
}
async function checkExtensionSojson(name) {
  const suffixes = window.isSecureContext ? [".js", ".ts"] : [".js"];
  for (const suffix of suffixes) {
    const file = `extension/${name}/extension${suffix}`;
    try {
      const code = await game.promises.readFileAsText(file);
      if (code.includes("sojson") || code.includes("jsjiami") || code.includes("var _0x")) {
        alert(`\u68C0\u6D4B\u5230\u60A8\u5B89\u88C5\u4E86\u4F7F\u7528\u514D\u8D39\u7248sojson\u8FDB\u884C\u52A0\u5BC6\u7684\u6269\u5C55\u3002\u8BF7\u8C28\u614E\u4F7F\u7528\u8FD9\u4E9B\u6269\u5C55\uFF0C\u907F\u514D\u6E38\u620F\u6570\u636E\u906D\u5230\u7834\u574F\u3002
\u6269\u5C55\u540D\u79F0\uFF1A${name}`);
        return;
      }
    } catch {
    }
  }
}
async function createEmptyExtension(name) {
  var _a, _b, _c, _d;
  const extensionInfo = await lib.init.promises.json(`${lib.assetURL}extension/${name}/info.json`).then(
    (info) => info,
    () => {
      return {
        name,
        intro: `\u6269\u5C55<b>\u300A${name}\u300B</b>\u5C1A\u672A\u5F00\u542F\uFF0C\u8BF7\u5F00\u542F\u540E\u67E5\u770B\u4FE1\u606F\u3002\uFF08\u5EFA\u8BAE\u6269\u5C55\u6DFB\u52A0info.json\u4EE5\u5728\u5173\u95ED\u65F6\u67E5\u770B\u4FE1\u606F\uFF09`,
        author: "\u672A\u77E5",
        diskURL: "",
        forumURL: "",
        version: "1.0.0"
      };
    }
  );
  return {
    name: extensionInfo.name,
    editable: false,
    arenaReady() {
    },
    content(config, pack) {
    },
    prepare() {
    },
    precontent() {
    },
    config: {},
    help: {},
    package: {
      translation: extensionInfo.translation,
      nopack: true,
      intro: extensionInfo.intro ? extensionInfo.intro.replace("${assetURL}", lib.assetURL) : "",
      author: (_a = extensionInfo.author) != null ? _a : "\u672A\u77E5",
      diskURL: (_b = extensionInfo.diskURL) != null ? _b : "",
      forumURL: (_c = extensionInfo.forumURL) != null ? _c : "",
      version: (_d = extensionInfo.version) != null ? _d : "1.0.0"
    },
    files: {
      character: [],
      card: [],
      skill: [],
      audio: []
    }
  };
}
export {
  createEmptyExtension,
  importCardPack,
  importCharacterPack,
  importExtension,
  importMode
};
