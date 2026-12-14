# V21 基准快照（2026-12-15，热修 14）

本提交是「30杀」网页版、APK 壳工程与服务端程序的**代码基准备份**，用于后续改动回档。
对应线上网页版本标记 `20261215-v21-hotfix14-hostpick-2`，云更清单 `manifest.json.gz` 时间戳 `20261215004951`。

> 本仓库不是完整美术资源包：图片、音频、视频等媒体按体积策略未纳入；字体与全部代码、配置、武将数据、运行时依赖均保留。

## 一、目录与线上映射

| 仓库目录 | 线上位置 / 说明 |
| --- | --- |
| `web/new/` | 静态根 `WMX-1.11.6/`（新版入口，公网根路径） |
| `web/old/` | `WMX-1.11.6/legacy2/`（旧版联机） |
| `web/old_single/` | `WMX-1.11.6/single-legacy/`（旧版单机） |
| `web/shared/` | 共享字体等（图片/音频未纳入，仅保留字体与少量配置） |
| `server/noname-vanilla/` | 6070 静态/网关服务 `static-server.js` |
| `server/noname-server/` | 6071 大厅与房间服务（`lobby.js`、`server.js`、`room-service.py`、`core-agent.js`、`client-sdk.js` 等） |
| `server/noname-hub/` | 6072 管理 Hub（`hub.js`、`online-admin.js`、`online-account.js`、`online-room.js`） |
| `host/online-admin.js` | 与 `server/noname-hub/online-admin.js` 同源的管理员脚本副本 |
| `apk/` | APK 壳工程：`java/`、`res/`、`plugin-src/`、`build-shell/`、`tools/`、`docs/`、`adaptive-build/`、构建脚本、`shell-assets/` |

## 二、关键文件校验值（SHA-256 前 16 位 / 完整值）

- 管理员脚本（静态根、Hub、`web/new/__online-admin.js`、`host/` 一致）：
  `b821c385df5a7709…`，完整
  `b821c385df5a7709d59436f1adb5f0189bf01d910b0d5cabcb6ae460cb4b5230`
- 单挑逻辑 `web/old/mode/single.js` 与 `web/old_single/mode/single.js`：
  `11cd2feb5552f367…`，大小 106034 字节
- 入口 HTML：
  - `web/new/index.html`：`e8541ecd6c3d03d2e76caa8437a1290049674c0071c770c297f10878c3375d3d`
  - `web/old/index.html`：`28e77258ce4373abaf0f05e9095e81a10aa5c38374aca1cd566610390a5450ac`
  - `web/old_single/index.html`：`e3f533bf01e43397b555b9b73e749abdf0980cae234abe868c4fea6d62f5436e`
  - `web/new/admin.html`：`8fbf82965b2e1440556e65e439eb581862750f5b25a8ecf5c9ba563e50463c56`

本次快照与线上静态根比对：`old`、`old_single` 非媒体文件数量与大小全部一致；
`new` 抽查的入口、管理员、公告、`core-agent.js`、`connect.js`、`service-worker.js` 等关键文件哈希一致。

## 三、服务端快照说明

- `server/` 于 2026-12-15 从线上 `/root/noname-vanilla`、`/root/noname-server`、`/root/noname-hub`
  打包当前生效文件，排除了 `node_modules`、`*.bak*`、日志、历史撤回发布目录。
- **未纳入**：`data/`（账号、`admin.auth.json`、`admin.token`、玩家数据、录像）、
  TLS 证书与私钥（`cert.pem`、`key.pem`）、`launcher.json`、账号清理备份压缩包。
- 唯一有意的源码差异：`server/noname-server/server.js` 首次初始化管理员账号处，
  开源版本不再内置固定口令，改为读取 `INIT_ADMIN_USER` / `INIT_ADMIN_PASSWORD`，
  未提供时生成一次性随机密码。线上已存在 `data/admin.auth.json`，该初始化分支不会再执行，
  因此不影响现网运行；如需与线上逐字节一致的私有副本，请使用未脱敏的服务器原文件。

## 四、APK 工程说明

- 包名 `com.noname.sgs`，versionCode 26，versionName `v21 30杀网页稳定版`，应用名「30杀」。
- `apk/adaptive-build/` 为旧 WebView 语法适配与转译工具链（含其 `node_modules` 锁定依赖）。
- **未纳入**：所有成品/历史 APK、`.idsig`、`build/` 与 `build-shell` 编译产物（`.class/.dex`）、
  旧版内置资源 `assets/`、`assets-v17~v20/`、签名密钥（`*.keystore`、`*.jks`）、
  含服务器登录信息的部署/上传脚本。
- 签名口令通过构建脚本环境变量 `KS_PASS` 传入，仓库不含口令与密钥库。

## 五、已知限制与待验证项

1. `web/bundled.json` 最后成功生成于热修 13（`v21-30sha-full-20261215003804`，16888 文件）；
   热修 14 后未重新生成内置清单，因此**当前仓库的 APK 内置清单不包含热修 14**，热修 14 依赖云更生效。
2. 最新现成成品 APK 为热修 8（约 1.43 GB），未放入本仓库；热修 9–14 未重打 APK。
3. 热修 14（联机管理员房主本人点将）已经真机验收；热修 12 单挑候选池兜底、热修 9–11
   的控制/重连/等待房改动仍待真机回归。等待房座位踢人入口（红叉）尚未修复。
4. 图片、音频、视频等媒体未纳入；完整运行需从完整网页包、APK 内置资源或服务器静态目录恢复。
5. 6071 的 systemd 实际启动入口（`lobby.js` 或 `server.js`）未在本次快照中核验，回档重启前以服务器 unit 的 `ExecStart` 为准。

## 六、回档要点

- 网页：按第一节映射，将 `web/new`、`web/old`、`web/old_single` 覆盖到静态根对应目录；
  服务器另有按时间戳的整目录备份（如 `/mnt/sdcard/_rollback-backups/`）。
- 服务端：覆盖 `/root/noname-vanilla`、`/root/noname-server`、`/root/noname-hub` 后重启对应服务；
  `data/`、证书、`launcher.json` 不在仓库，回档时不得用仓库空目录覆盖线上数据。
- APK：用 `apk/` 工程与 `web/` 资源重新生成清单、构建并签名；签名密钥需使用私有备份。
