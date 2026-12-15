# v21-hotfix15

发布时间：2026-12-15（UTC+8）

## 定位

旧 Android WebView 兼容修复的网页运行时/源码备份，用于回档与继续修改；不包含新的 APK 成品、签名产物或完整媒体资源。

- 公网入口：`https://www.rhfjmqsvd.nyat.app:62464/legacy2/`、`/single-legacy/`
- 云端 APK 清单：`apk/manifest.json.gz` 版本 `20261215092018`，共 16885 个文件。
- 入口缓存标记：`20261215-legacy1`。
- 真机结果：用户确认武诸葛亮技能相关报错已修复、测试通过。

## 问题根因

旧内核（根据“可执行到 `game/index.js` 运行时调用”推断约为 Chrome 66–83）缺少 Web Animations API 的 `Animation.persist()`。武将技能产生卡牌位移/飞牌动画时，通用动画流程 `game.$elementGotoAnimData` 无条件调用 `animation.persist()`，抛出：

```text
TypeError: animation.persist is not a function
```

该调用来自上游 1.11.6 构建提交 `2367607e246d21aae168dba15c01151ee0651f30`，不是联机热修引入；我方热修对 `game/index.js` 的改动仅涉及等待房座位与选将界面，未修改该动画分支。

## 修改内容

### 新增 ES5 兼容层

- `web/old/__legacy_compat.js`
- `web/old_single/__legacy_compat.js`

在 `index.html` 的 `es-module-shims.js` 与游戏模块之前以普通脚本加载，全部使用特性检测，不覆盖新内核原生实现：

- Web Animations：`Animation` 实例原型 / `element.animate()` 包装 / 实例方法三重兜底 `persist()` 与 `commitStyles()`；旧 WebView 不暴露全局 `Animation` 构造器时，用瞬时动画反查实例原型。
- Promise：`withResolvers`、`allSettled`、`any`。
- 数组/字符串：`at`、`findLast`、`findLastIndex`、`flat`、`flatMap`、`toSorted`、`toReversed`、`replaceAll`、`matchAll`、`trimStart/trimEnd`。
- 对象/映射：`fromEntries`、`hasOwn`、`Object.groupBy`、`Map.groupBy`。
- 其他：`structuredClone`（JSON 兜底）、`globalThis`、`queueMicrotask`、`WeakRef`、`FinalizationRegistry`、`Node.replaceChildren`。

### 可选链语法降级

Chrome 80 以下无法解析可选链 `?.`。将武将包中 3 处真实调用改为 ES5 等价逻辑（块注释内的命中不改）：

- `character/collab.js`：`result.buttons?.length`、`result.links?.length`。
- `character/xianding.js`：`ui.selected.cards?.some(...)`。
- 同步修改 `src/character/collab/skill.js`、`src/character/xianding/skill.js` 源副本。

`web/old/` 与 `web/old_single/` 两端内容一致。

## 验证

- 所有改动 JS 通过语法检查；兼容层自身不使用 ES2020+ 语法。
- Chromium 65 对照：修复前 `Promise.withResolvers`、`Array.prototype.at`、`String.prototype.replaceAll`、`structuredClone`、`Node.prototype.replaceChildren` 及动画实例 `persist/commitStyles` 均缺失；加载兼容层后行为断言全部通过（含动画 `cancel` 事件与多实例）。
- 部署时远程 `node --check`、磁盘 SHA-256、`manifest.json.gz` 条目与公网 HTTPS 拉取哈希一致。
- 真机回归通过（用户确认）。

## 关键文件 SHA-256

```text
2c1efe9153467ad97b458136bebbd0095b4f1a9d454b78eb34e70863d76ec98f  web/old/__legacy_compat.js
a0076ffcbf5922ab398135e3f80ed6511f3cb066e5084a9c3bf7e981abba7359  web/old/index.html
34940a580110ccb43c394cdc69cd9560a6b40d3e639acadf7a5139c259433d79  web/old/character/collab.js
205934d7eb67047b774fb6312c9c16d4ecb9a3a1abf85a1e859dcb16d38e818d  web/old/character/xianding.js
eef728ea982eeeedf9f88114cd146891130f57f70ad8b6da9927c43a66dfdd2a  web/old_single/index.html
```

`web/old_single/` 的兼容层与两个角色文件和 `web/old/` 对应文件哈希相同。

## 服务器备份

```text
/mnt/sdcard/_rollback-backups/v21-hotfix15-legacy-compat-20261215-091615/
```

## 未包含

- APK 安装包、`bundled.json`（仍停留在热修 13 的内置清单）、签名密钥与服务器口令。
- 图片、音频、字体等共享媒体。
- 部署脚本 `work/deploy_v21_hotfix15_legacy_compat.py` 与暂存目录，保留在部署工作目录，不属于游戏运行源码。
