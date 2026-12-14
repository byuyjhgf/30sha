# v21-hotfix8

发布时间：2026-12-14（本地构建时间，UTC+8）

## 产物

- APK：`30杀-v21-hotfix8.apk`
- 网页静态资源：`30sha-web-v21-hotfix8.zip`
- 网页资源条目：18848 个 ZIP 条目；`bundled.json` 版本 `v21-30sha-full-20261214204955`

## SHA-256

```text
0952ac1330d62fed4080fc4147e4abb3d1833db439f1e02ad42639ea9a454bc3  30杀-v21-hotfix8.apk
46701e35c26a077cebde15cf285d5be1aa68bf490e3cd3f7a1c88db8024aa891  30sha-web-v21-hotfix8.zip
```

APK 大小：1431031017 字节。  
网页 ZIP 大小：1203838532 字节。

## 包含修复

- 修复旧版连接模块具名导出缺失与 StepCompiler 正则重编译错误。
- 等待房移除调试 WSS 地址条，支持房主添加 AI、移除 AI 和关闭真人座位。
- 短路旧剪贴板邀请弹窗。
- 修复客机重连后 `game.onlineID` 未恢复而进入观战的问题。
- 管理员远程控制增加中继校验、观战/连接/令牌错误提示和房主执行结果回包。

## 部署映射

网页 ZIP 按 APK 云更目标目录打包，根目录包含：

- `new/`：新版资源目标目录。
- `old/`：旧版联机资源目标目录，对应公网 `legacy2/`。
- `old_single/`：低版本 WebView 单机资源目标目录，对应公网 `single-legacy/`。
- `shared/`：图片、音频、字体等共享资源。
- `__online-admin.js`：管理员中继脚本。
- `bundled.json`：APK 增量更新 SHA-256 清单。

## 验收状态

已确定：

- APK 签名校验通过，包名为 `com.noname.sgs`，versionCode 26，应用名为“30杀”。
- 网页 ZIP 完整性测试通过，关键热修文件和 `bundled.json` 均在包内。
- 关键文件 SHA-256 与部署后的本地 `assets-v21` 一致。

仍需真机验证：

- 双真人建房、加入、踢人、添加 AI 后开局。
- 弱网切后台后的重连座位恢复。
- 非房主管理员远程控制的成功回执和失败提示。
- 白屏问题根因仍未确认；本版本只改进连接/控制链路的可观察错误，不能宣称已修复所有白屏。
