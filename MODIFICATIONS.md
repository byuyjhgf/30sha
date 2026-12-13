# 30杀 修改记录

本文件记录相对上游无名杀的主要修改。详细构建和运行说明见 `README.md`。

## 联机生命周期与退出

- 房主退出或掉线时，大厅向客机发送空 `roomlist`，不再发送 `selfclose`，避免客机反复重连旧房。
- 客户端共享桥增加统一退出流程 `softLeave()`，清理 `tmp_user_roomId`、`tmp_owner_roomId`、`reconnect_info`、`directstart` 等旧房状态。
- 等待室/对局中退出时先发送 `server leave`，再回到联机大厅；对局结束后优先原地清理。
- 新版/旧版 `browser.js` 的 `game.exit` 增加联机兜底，支持从旧内核返回联机大厅，而不是关闭网页。
- 原生快捷栏“退出”被共享桥捕获，联机状态下回到大厅。
- 客机在对局结束、等待室或对局中收到 `roomlist` 时回到大厅；房主对局结束保留原地回大厅，以支持重新开始。
- `room-service.py` 的 `/api/host/close` 删除房间后回收对应内核池；房间对象已不存在时也尝试回收旧池。

## 联机大厅与房间服务

- `lobby.js` 在转发 `server leave` 给房主前优先处理客机离开。
- `close(id)` 先向客机发送 `roomlist`，再断开连接。
- 旧版房间服务与内核池的生命周期做了回收处理。

## 联机菜单

- 联机页标准“开始”菜单只显示“联机”，隐藏身份、国战、对决、挑战、斗地主等模式入口。
- 不修改房间内的“模式/武将/卡牌”菜单，房主仍可选择具体玩法。

## APK 壳与云更新

- APK v5 稳定壳：包名 `com.noname.sgs`，Android 7.0+，targetSdk 34。
- 资源增量云更新、版本化资源包、签名插件三层更新。
- 启动页/更新页竖屏，进入游戏横屏，回首页恢复竖屏。
- 玩家账号登录、昵称同步、战绩和录像跟随账号。
- 首页管理员登录按钮移除；更新页保留管理员入口。
- 联机牌堆按 `configOL.cardPack` 重建，修复房主建房后修改卡包不同步。
- APK 首页公告从 `/__launcher/config` 读取，提供公告栏和弹窗，与网页公告同步；拉取失败不影响四入口。

## 单文件兼容版与 APK

- 852 个新版 JS 全部做旧语法适配：optional chaining、nullish、class field、private、logical assignment、optional catch、`export * as` 等清零；保留原 import/export 和缩进风格。
- 裸模块导入改为相对路径，移除对 import map 的依赖；`index.html` 的 `vue` 裸路径改为实际 `vue.esm-browser.js`。
- 新增 `web/new/__noname_compat.js` ES5 兼容层，补齐 `globalThis`、`Promise.allSettled/any`、`Array.flat/flatMap/at`、`Object.fromEntries/hasOwn` 等旧 WebView 缺失 API。
- APK 统一读取 `new/index.html`，`openMode("new"/"old")` 只注入不同标签，不再切换资源目录；`rootForPath`/`rootFromReferer`/`prefixForRoot` 统一到 `new` 与 `/single2/`。
- `UpdateManager` 清单地址改为 `/apk/manifest.json.gz`，新增 `adaptive-unified-1` schema，首次启动清理旧 `files/web` 覆盖层，避免旧目录优先。
- APK 资源根仍为 `assets/web/new` + `assets/web/shared`，内置 `bundled.json` SHA-256 清单；云更新按清单增量下载、删除墓碑，离线直接读本地。
- 服务器静态根统一为 `/mnt/sdcard/WMX-1.11.6`，远程清单前缀统一 `/`，目标前缀 `new/` 与 `shared/`。

## 说明

- 本仓库不包含 APK 成品、签名密钥、服务器密码、玩家数据、第三方扩展资源或图片/音频/字体资源。
- 上游无名杀代码仍受 GPL-3.0 约束；本仓库按 GPL-3.0 提供对应源码。
