# 30杀

30杀是基于[无名杀](https://github.com/libnoname/noname)（Noname）的修改版联机项目。本仓库公开可开源部分的完整源码，包括新版/旧版网页运行时、APK 壳、联机大厅、房间服务和共享客户端桥。

> 完整源码打包在根目录的 `30sha-source-20261212.tar.gz`（10,714,391 bytes，约 1,400 个文件）；解压后得到下表中的目录。根目录同时保留说明、许可证和归档校验信息。
>
> SHA-256：`0c315fce67f22c0bb86f9365321660ccd8508dc660c61d84503fa7c5c6ea5ce9`

## 上游与署名

- 上游项目：https://github.com/libnoname/noname
- 无名杀作者：水乎
- 上游许可证：GNU General Public License v3.0（GPL-3.0）
- 本项目同样按 **GPL-3.0** 开源；`LICENSE` 为完整许可证文本。

## 解压后的目录

| 路径 | 内容 |
| --- | --- |
| `web/new/` | 新版网页源码（`src/`）和可运行构建（`noname/`） |
| `web/old/` | 旧版网页源码（`src/`）和可运行构建（`noname/`） |
| `server/` | 联机大厅 `lobby.js`、旧房间服务 `room-service.py`、共享客户端桥 `online-room.js` |
| `apk/` | Android 壳源码、Manifest、构建脚本、插件源码与资源 |
| `host/` | 启动器/更新页及其构建工具 |
| `docs/` | 开发工具包说明和构建信息 |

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
