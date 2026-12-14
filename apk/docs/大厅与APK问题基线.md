# 联机大厅正常基线与 APK 问题记录

记录时间：2026-12-13

## 正常大厅基线

正常大厅以桌面浏览器访问根地址为准：

`https://www.rhfjmqsvd.nyat.app:62464`

基线截图：

- 公告页：https://aka.doubaocdn.com/s/M3ttsewQ66
- 模式页：https://aka.doubaocdn.com/s/grhpk59mLo

正常大厅应包含：

- 首次进入显示“30杀公告”，底部有“修改公告”和“进入游戏”按钮。
- 公告内容包含无名杀来源、GPLv3 说明、资源与扩展不在源码仓库、官方渠道说明等。
- 进入后显示模式选择宫格，至少包含：身份、国战、对决、联机、挑战、斗地主、单挑、战棋、塔防。
- 这是网页根地址的正常大厅，不是 APK 的 `/single2/` 或 `/legacy2/` 入口页面。

## 当前 APK 问题

### 新版

- 报错：`TypeError: game.checkFile is not a function`
- 位置：`/game/promises.js:181:12`，向上经过 `/noname/init/index.js` 的 `loadConfig`、`boot`
- 设备 UA：Android 16，Chrome/138，`NonameAPK/12`
- 初步判断：APK 本地文件系统桥没有提供 `/checkFile` 等 backend 接口，`browserReady()` 初始化失败后没有安装 `game.checkFile`，但新版 `loadConfig()` 仍直接调用 `game.promises.checkFile()`，导致启动中断。

### 旧版

- 报错：多个扩展 404，例如：
  - `/legacy2/extension/圣神包/extension.js`
  - `/legacy2/extension/极略三国/extension.js`
  - `/legacy2/extension/火影忍者/extension.js`
  - `/legacy2/extension/金庸群侠传/extension.js`
  - `/legacy2/extension/玄武江湖/extension.js`
  - `/legacy2/extension/血色衣冠/extension.js`
  - `/legacy2/extension/呼风唤雨/extension.js`
- 初步判断：v12 已删除 APK 内所有 `extension` 目录，但旧版本地配置仍保留已启用扩展列表，启动时继续导入这些扩展，因此 404 并弹确认框。

### 大厅不对版

- APK 当前入口页面与网页根地址的正常大厅不一致。
- 需要以本文件记录的公告页、模式宫格为视觉与功能基线，后续统一 APK 大厅入口。

## 2026-12-13 复核结论

- 线上正常大厅 `https://www.rhfjmqsvd.nyat.app:62464/index.html` 为 31,304 字节。
- APK 内 `assets/web/new/index.html` 解密后同为 31,304 字节，SHA-256 完全一致。
- 进一步逐字节比对以下文件，APK `assets/web/new` 与线上 6070 均完全一致：
  - `index.html`
  - `__noname_compat.js`
  - `noname/entry.js`
  - `noname.js`
  - `noname/init/index.js`
  - `noname/init/browser.js`
  - `noname/game/promises.js`
- 因此“大厅不对版”不是 APK 缺少 6070 代码，也不需要再复制一份约 1.3 GB 的完整根目录；真正缺的是 APK 原生层没有实现 6070 `BrowserAdapter` 需要的 `/checkFile`、`/getFileList`、`/readFile` 后端接口，导致新版启动失败，页面根本没走到正常大厅。
- 旧版 `/legacy2/` 是面向旧设备的兼容入口，本身就不等同于线上 6070 正常大厅；正常大厅验收应进入“新版”。

## 状态

- 已记录，不再重复搬运 6070 代码。
- v13 已实现只读文件系统桥，并注入 `disable_extension` 标记；新版启动与旧版扩展 404 等待实机验收。
