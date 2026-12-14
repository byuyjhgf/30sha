# 无名杀 v13 启动修复版 · 构建说明

- 输出：`无名杀-v13-启动修复版.apk`
- 包名：`com.noname.sgs`
- versionCode：`16`
- versionName：`v13 启动修复版`
- minSdk：24（Android 7.0+）
- targetSdk：34
- 大小：1,426,827,574 字节（约 1.43 GB / 1.33 GiB）
- SHA-256：`d0b0cdeb60ecf560424543e1601961653d518d589e9d63801d26c77e5e3058d4`
- 签名：APK Signature Scheme v2 + v3；证书 CN=Noname APK，SHA-256 `ed0c9244dd1dbf7b89d47c355d5cf04a5673b85099a8ef2014f72674e60e625a`（与上传的 v8 稳定壳测试包一致）

## v13 本次变更

- 在 `MainActivity.intercept()` 中新增只读文件系统接口：
  - `/checkFile`：返回 `file` / `directory` / `null`
  - `/getFileList`：返回 `{ folders, files }`
  - `/readFile`：读取 assets 或覆盖层，NMF1 文件先解密，再以 Base64 返回
- 新增 `handleFsApi()`、`cleanFsPath()`、`overlayFsFile()`、`fsType()`、`collectFsEntries()`、`readFsFile()` 等实现。
- 修复 `browserReady()` 的 `fs.stat("noname.js")` 初始化链；新版 `loadConfig()` 的 `game.checkFile` 不再缺失。
- 入口注入 `window.__NONAME_APK_NO_EXT__=true`，并写入 `noname_0.9_disable_extension=true`，让新旧版 `getExtensionList()` 直接返回空数组，避免旧版继续加载已删除的 7 个扩展。
- WebView UA 追加标识改为 `NonameAPK/13`。

## v12 历史内容（保留）

- 从 APK 中移除了全部 `extension` 目录，不保留任何扩展：
  - `assets/web/new/extension`（3 个文件）
  - `assets/web/old/extension`（159 个文件）
  - `assets/web/old_single/extension`（159 个文件）
  - `assets/web/shared/extension`（4,167 个文件，约 420 MB）
- 共移除 4,488 个 ZIP 条目，APK 从 v11 的 1,863,971,389 字节降到 1,426,827,574 字节，减少约 437 MB。
- `assets/web/bundled.json` 已重新生成，条目从 21,360 降到 16,872，不再包含任何扩展路径。
- 保留 6070 网页主体、图片、音频、字体、新版/旧版入口，以及 v11 的官方联机校验能力。
- 注意：6070 原包自带的 8 个基础扩展也一并移除，因此游戏内扩展菜单为空，依赖这些基础扩展的模式/内容不会出现。这是“删除所有扩展”的字面结果。

## 资源

- `assets/web/new`：6070 新版网页主体（1,064 项）
- `assets/web/shared`：图片/音频/字体（13,690 项，无 extension）
- `assets/web/old`、`assets/web/old_single`：历史兼容资源（无 extension）
- `assets/web/bundled.json`：16,872 条内置资源哈希清单，版本 `final-20261213222725`
- APK 总计 16,879 个 ZIP 条目

## 加密

- 范围：`assets/web/new`、`old`、`old_single`、`shared` 下的 `.js/.mjs/.cjs/.html/.htm/.css/.json/.map/.ts/.vue`
- 算法：AES-256-GCM；文件头 `NMF1` + 12 字节随机 IV
- 统计：删除扩展后剩余 2,885 个代码/配置文件，当前密文字节 187,065,779；本次构建未改动已加密文件的内容
- 图片/音频/字体不加密，保持原字节
- `assets/launcher.html`、`assets/update.html` 是 APK 壳层入口页，保持明文，避免 WebView `file://` 直读无法解密
- 密钥保存在原生层 `MainActivity.ENC_KEY`；这是提高逆向门槛，不是不可破解的 DRM

## 运行

- 启动页“新版”走 `new/index.html`（资源根 `new`），“旧版”走 `old/index.html`（资源根 `old`，URL 前缀 `/legacy2/`）
- `allowNetwork=false`，有网/无网都读本地 assets 或本地覆盖层
- 旧 v8 测试壳的 `SHELL_ONLY=true` 与 `online2` 自动旧版分支未沿用；保留其包名、签名、启动入口
- `UpdateManager` 已加保护：远端清单没有 `format=encrypted-v1` 时提示“已是最新（内置加密资源）”，不会用明文旧资源覆盖加密包

## 官方联机校验（沿用 v11）

- APK 的 WebView UA 追加 ` NonameAPK/13`
- APK 内置 HMAC-SHA256 客户端密钥；`MainActivity.Bridge.clientToken()` 每次建立 `/ws`、`/ws/`、`/lobby` WebSocket 时动态生成短令牌，页面脚本把令牌追加到查询参数 `__apk=1&__apk_token=<ts>.<nonce>.<sig>`
- 服务端 `lobby.js` 的 `officialClientGate()` 规则：
  - 带 `NonameAPK/<数字>` UA：必须带有效 `__apk_token`，否则 403
  - 普通 Web UA：`Origin` 或 `Referer` 必须是官方外网主机，否则 403
  - 通过上述校验后，仍走原有 `noname_player` 账号 Cookie 校验，未登录返回 401
- 官方主机：`www.rhfjmqsvd.nyat.app`、`rhfjmqsvd.nyat.app`、`appassets.androidplatform.net`；可用 `LOBBY_OFFICIAL_HOSTS` 追加
- 令牌时间窗口 ±300 秒；nonce 8 位十六进制；签名 64 位十六进制
- 应急旁路：`LOBBY_SKIP_OFFICIAL_CHECK=1`
- 这是轻校验，不是强身份认证：Origin 可被原生客户端伪造，令牌/密钥也可从 APK 或流量中提取；强认证需要账号级服务器下发凭据或设备证书

## 构建

`./build-formal.sh`：加密资源 → 生成 bundled.json → `build.sh` 打包/签名。
`build.sh` 签名阶段使用 `java -Xmx2g -jar apksigner.jar` 的 v2/v3 模式，避免大包默认 v1 签名时内存不足。

## 加密云更新（2026-12-14）

- 已部署 `encrypted-v1` 清单：`https://www.rhfjmqsvd.nyat.app:62464/apk/manifest.json.gz`
- 当前清单版本：`20261214001327`，发布文件：`new/index.html`
- 更新包目录：`/mnt/sdcard/WMX-1.11.6-online/apk/encrypted-v1/`
- 发布脚本：`tools/make_encrypted_release.py`
- 发布说明：`docs/加密云更新部署.md`
- 本次为单文件入口加密更新测试，用于验证 v13 的下载、SHA-256 校验、覆盖层写入和 NMF1 解密链路；未直接发布全部线上/APK 差异文件。

## v14 大厅修复版（2026-12-14）

- versionCode 17 / versionName `v14 大厅修复版`
- 交付：`/home/user/Doubao/chats/38443931363053314/无名杀-v14-大厅修复版.apk`
- SHA-256：`5a69c26aa1a632702c7dcf9d76fbc051ffd46875954ed35b38ccf6a21ce6e91c`
- 大小：`1,426,831,748` 字节；ZIP 条目 `16,880`；扩展目录 `0`
- 旧版入口 `old/index.html`：删除强制进入联机连接页的 auto-connect / splash-filter；新增 30杀公告覆盖层（读取 `old/announcement.json`）。
- 旧版 `old/noname/init/index.js`：`getExtensionList()` 直接识别 `window.__NONAME_APK_NO_EXT__`，不再依赖会被 `onfree` 删除的 localStorage 标记；`lib.extensions` 在 APK 下不加载。
- Java：WebSocket 包装会把官方裸地址补成 `wss://www.rhfjmqsvd.nyat.app:62464/ws`，追加 `__apk_token` 与 `__apk_device`；新增稳定设备 ID。
- 联机大厅服务端：官方 APK 通过 HMAC 校验但没有玩家 Cookie 时，分配稳定的设备访客身份；网页端仍要求登录玩家账号。
- 加密云更新清单：`20261214003100`，3 个文件（`old/index.html`、`old/noname/init/index.js`、`old/announcement.json`）。

## v15 大厅直连版（2026-12-14）

- versionCode 18 / versionName `v15 大厅直连版`
- 交付：`/home/user/Doubao/chats/38443931363053314/无名杀-v15-大厅直连版.apk`
- SHA-256：`48ec558d1028e9ef53bb85e1c0f78e0abd7a09a35c9430cd39026fe1ffb0660a`
- 旧版 `mode/connect.js` 改为与网页版一致的“启动即验证账号并直连大厅”，不再显示输入联机地址页。
- 旧版 `default-splash.js` 使用内置 `.noname-announcement-screen` 公告组件读取 `announcement.json`；删除自绘 `#noname-apk-announcement`。
- 旧版入口补账号门禁样式；`/__online-account.js`、`/__online-room.js` 两个 404 脚本已移除。
- 新旧连接页都会把 `__apk_token`/`__apk_device` 直接写进大厅 URL，避免 WebSocket 包装层漏加导致 403 apk-token。
- Java WebSocket 包装改为令牌为空时使用注入令牌，已有令牌不重复追加；UA 升为 `NonameAPK/15`。
- 加密云更新版本：`20261214010500`，6 个文件；清单与 APK 内密文同哈希。
