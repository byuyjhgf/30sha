# v21-hotfix14

发布时间：2026-12-15（UTC+8）

## 定位

本提交是 v21 网页运行时的源码/覆盖文件备份，用于后续回档和继续修改；不包含新的 APK 成品、完整网页 ZIP 或签名产物。

云端 manifest：`20261215004951`，共 16883 个静态文件。

## 本次关键文件 SHA-256

```text
b821c385df5a7709d59436f1adb5f0189bf01d910b0d5cabcb6ae460cb4b5230  host/online-admin.js
b821c385df5a7709d59436f1adb5f0189bf01d910b0d5cabcb6ae460cb4b5230  web/new/__online-admin.js
11cd2feb5552f3678ebec8945a29f9e10ceb587a01feba3330c9058bfc84a82a  web/old/mode/single.js
11cd2feb5552f3678ebec8945a29f9e10ceb587a01feba3330c9058bfc84a82a  web/old_single/mode/single.js
```

入口缓存标记：`20261215-v21-hotfix14-hostpick-2`。

## 包含的累计运行时修复

### 管理员控制与诊断（热修 9–11）

- 管理员控制指令的布尔参数序列化修正。
- 增加发送、房主执行、WebSocket、relay token、观战状态等诊断信息。
- 补充房主身份和建房标记，便于区分房主、客机、观战和中继会话。

### 单挑候选武将池兜底（热修 12）

- 非联机初始化时避免残留 `game.online=true` 导致 `game.broadcastAll()` 直接返回。
- `chooseCharacter` 发现 `_status.characterlist` 不是数组时，按当前模式和武将过滤表重建。
- `web/old/mode/single.js` 与 `web/old_single/mode/single.js` 保持一致。

该部分已通过语法、manifest 和公网哈希校验，但单挑 APK 真机回归仍需单独确认。

### 联机管理员点将（热修 13–14）

热修 14 修正房主本地点将路径：

- 房主本人的选将由原版 `game.pause()` 和 `ui.click.ok()` 恢复，不依赖 `lib.node.torespond`。
- 仅当目标玩家确实存在于 `torespond` 时使用 `unwait()`。
- 选将子步骤尚未可提交时保留指令并周期重试，不再写入无法消费的等待队列。
- 校验当前事件和武将按钮，避免对局开始后的残留 DOM 被误判为选将中。
- 诊断字段包含 `ev`、`step`、`paused`、`characterEvent`、`torespond` 和 `host-pick-result`。

用户已确认该联机管理员点将修复真机验收通过。

## 仓库目录映射

- `web/new/`：新版静态根覆盖文件，对应公网根路径。
- `web/old/`：旧版联机覆盖文件，对应公网 `legacy2/`。
- `web/old_single/`：旧单机/WebView 覆盖文件，对应公网 `single-legacy/`。
- `host/online-admin.js`：Hub 侧管理员脚本备份；运行时同时复制到 `/root/noname-hub/online-admin.js`。

## 未包含

- APK、ZIP、签名密钥、服务器密码、Cookie、账号 token 和玩家数据。
- 图片、音频、字体等大体量共享资源。
- 热修 9–14 的完整服务器部署脚本；这些脚本保留在部署工作目录，不属于游戏运行源码。
