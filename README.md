# 30杀

30杀是基于[无名杀](https://github.com/libnoname/noname)（Noname）的修改版联机项目。本仓库公开可开源部分的完整源码，包括新版/旧版网页运行时、APK 壳、联机大厅、房间服务和共享客户端桥。

## 上游与署名

- 上游项目：https://github.com/libnoname/noname
- 无名杀作者：水乎
- 上游许可证：GNU General Public License v3.0（GPL-3.0）
- 本项目同样按 **GPL-3.0** 开源；`LICENSE` 为完整许可证文本。

## 目录

| 路径 | 内容 |
| --- | --- |
| `web/new/` | 单文件兼容版网页源码（`src/`）和可运行构建（`noname/`）；同一份 JS 同时服务新旧 Android |
| `web/old/` | 历史旧版源码，仅作存档；当前运行入口不再使用 |
| `server/` | 联机大厅 `lobby.js`、旧房间服务 `room-service.py`、共享客户端桥 `online-room.js` |
| `apk/` | Android 壳源码、Manifest、构建脚本、插件源码与资源 |
| `host/` | 启动器/更新页及其构建工具 |
| `docs/` | 开发工具包说明和构建信息 |
| `source/` | 完整源码归档（便于一次下载核对） |

## 单文件兼容版（新旧 Android）

- 每个新版 JS 只保留一个路径：检测到新语法时向下编译到 Chrome 64，旧设备由 `web/new/__noname_compat.js` 补齐 API。
- 兼容层按以下优先级打标签：`sessionStorage.__NONAME_FORCE_LEGACY__` / `?legacy=1` > APK 注入的 `__NONAME_APK_TAG__`（`new` / `old`）> 网页 UA（Android 且 Chrome 主版本 < 80 判旧）。
- 网页版按 UA 自动分流；APK 启动页的“新版 / 旧版”两个入口手动给本次访问打标签，同一个 `web/new` 资源根，不再有 `old` / `old_single` 运行目录。
- 新版代码出现 `SyntaxError`、`Unexpected token`、`is not a function` 等错误时，自动写入强制旧版标记并重载；APK 优先调用 `Android.openMode("old")`，网页带 `?legacy=1`。
- APK 内置全部 JS 与资源，`shouldInterceptRequest` 优先本地覆盖层/资源包/APK 内置，离线不依赖网络；`UpdateManager` 每次按 SHA-256 清单与网页文件对比，支持增删墓碑。
- Service Worker 在兼容版中关闭，统一走 HTTP `no-cache`，避免旧 SW 缓存把新旧 JS 混在一起。

## 构建与运行

- 网页端需要 Node.js/pnpm 和上游无名杀的静态资源；本仓库只保存源码，不包含上游图片、音频、字体和第三方扩展资源。
- APK 需要 Android SDK build-tools 34.0.0、platforms/android-24、JDK 17。
- 构建 APK 前请提供你自己的签名密钥；本仓库不包含任何 `.keystore`、私钥或签名密码。
- 联机服务需要 Node.js、Python 3，以及一个可用的反向代理/HTTPS 入口；生产地址和凭据不写入仓库。

## 修改说明

本仓库保留了对无名杀前端、联机生命周期、退出流程、菜单显示、APK 云更新和房间服务所做的修改。具体条目见 `MODIFICATIONS.md`。

## 许可证与第三方内容

除明确标注的第三方内容外，本仓库代码按 GPL-3.0 提供。上游第三方扩展、武将包、图片、音频、字体等资源不包含在本仓库中，使用时请遵守其各自许可证。`lobby.js`、`room-service.py`、`online-room.js` 由本项目维护，并按 GPL-3.0 开源。

如果你再分发本项目的修改版，请保留本 README、`LICENSE`、上游署名和完整对应源码。
