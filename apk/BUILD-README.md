# 无名杀 APK v5 稳定壳

## 包信息
- 包名：`com.noname.sgs`
- 版本：`v5 稳定壳`（versionCode 5，2026-12-12）
- 支持：Android 7.0+（minSdk 24），targetSdk 34
- 签名：`noname.keystore`，alias `noname`
- 这一版是“稳定壳”：之后页面/JS/CSS/图片/音频/扩展走云更新，Java 逻辑走签名插件，不再为了普通功能改打 APK。

## 已修复
- 原生 `≡` 首页悬浮按钮已移除；页面内只剩游戏自己的菜单按钮。
- 启动页/更新页保持竖屏，进入游戏强制横屏（`SENSOR_LANDSCAPE`），回首页恢复竖屏。
- Manifest 改为 `sensor`，避免部分 ROM 把运行时的横屏请求锁回竖屏。
- 新增玩家账号登录：注册、登录、退出、昵称同步；登录后联机昵称、战绩、录像跟着账号走。
- 首页管理员登录按钮已移除；管理员登录代码仍保留，更新页仍有入口。
- 未登录玩家点击“新版联机/旧版联机”会先弹出玩家登录；登录或注册成功后自动继续进入原来的联机入口，单机入口不受影响。
- 修复联机牌堆与房主卡牌设置不同步：房主建房后修改卡包时立即按 `configOL.cardPack` 重建牌堆，开局 `randomMapOL` 再按最终设置重建；斗地主/国战等固定牌堆模式保持原牌堆。新版、旧版、单机旧版运行时都已覆盖。

## v5 新增的三层更新能力

### 1. 增量资源云更新（已有，继续使用）
- 清单：`https://www.rhfjmqsvd.nyat.app:62464/online2/apk/manifest.json.gz`
- 只下载 SHA-256 与 APK 内置清单不同或服务器新增的文件。
- 写入应用私有覆盖层 `filesDir/web`，校验后原子替换，不修改 APK 本体。

### 2. 版本化资源包（新增）
- 清单可选字段：
```json
"pack": {
  "id": "20261212-01",
  "url": "/online2/apk/packs/20261212-01.zip",
  "sha256": "…",
  "size": 12345678
}
```
- zip 内必须包含 `web/` 目录，结构同 `assets/web`。
- 下载后完整校验 SHA-256，解压到 `filesDir/packs/<id>/web`，写 `active.json` 原子切换；失败保留旧包。
- 资源优先级：`files/web` 增量覆盖层 > 资源包 > APK 内置资源。

### 3. 签名插件（新增，Java 逻辑云更新）
- 插件 APK 放到 `filesDir/plugins/*.apk`，由清单 `plugins` 数组下发：
```json
"plugins": [
  {"name":"demo.apk","url":"/apk-plugin-demo.apk","sha256":"…","size":12345}
]
```
- 宿主只加载通过证书 pin 校验的插件：
  `8ae5b012f9f8a26a5f2a1b54991d556fef0496852ab7121ee45cb8665a810373`
- 插件实现 `com.noname.sgs.plugin.IPlugin`，入口类写在 APK 的
  `meta-data noname.plugin.class`，默认 `com.noname.sgs.plugin.PluginEntry`。
- 插件可注册 JS 桥、注入脚本、拦截自己负责的 URL、读写插件私有目录；不能新增 Manifest 权限/组件。
- 示例插件：`plugin-demo.apk`，源码在 `plugin-src/`，构建：
```bash
./build-plugin.sh
```
- 插件私钥只在构建机 `plugin.keystore`，APK 内只有证书摘要，不内置私钥。
- 插件入口 `meta-data` 用 `GET_META_DATA` 读取；示例插件入口为 `com.noname.sgs.plugin.demo.DemoEntry`。

## 构建
```bash
./build.sh          # 宿主 v5
./build-plugin.sh   # 示例插件（需要先有宿主接口 class）
```
依赖 Android SDK build-tools 34.0.0、platforms/android-24、JDK 17、`res/`、`assets/`。

## 已知限制（重要）
- 完整 APK 约 1.9G，安装需要预留约 4G 空间。
- “之后完全不再打 APK”只在**不改 Manifest/权限/应用组件/签名**的前提下成立；这些是 Android 安装包的硬边界，插件和资源包都无法绕过。普通 Java 逻辑、页面、资源可以全部云更新。
- 没有 Android 真机/模拟器做点击验收；当前完成构建、签名、资源清单、HTTP 清单/插件下载和静态检查。插件加载、横屏、登录仍需真机确认。
- 云更新首次检查需要联网；单机入口断网可启动。
- 如果系统层仍有左上角悬浮球，那不是本 APK 的 View（当前 Activity 只添加 WebView），通常是手机系统的“游戏助手/悬浮球/无障碍”覆盖层，需要在系统设置里关闭。


## 卡牌设置同步修复（2026-12-12 04:34）
- 原因：`lib.card.list` 只在建房 `switchMode` 时追加一次；房主建房后再改卡包设置，牌堆仍保留建房时的全量卡牌。
- 修复：新增 `game.rebuildOnlineCardList()`，按当前 `lib.configOL.cardPack` 清空重建；房主切换卡包立即重建，`randomMapOL` 开局前再重建一次；`game.fixedPile` 的固定牌堆模式跳过。
- 覆盖：`new`（新版联机）、`legacy2`（旧版联机）、`single-legacy`（旧版单机）及 APK 覆盖层。
- 云更新清单版本：`20261212043440`；APK 会按清单下载 5 个运行时 JS（已有 launcher 的话），不再重打 APK。
- 验证：新版/旧版浏览器内将全量 739 张牌堆切到“标准+军争”后，重建结果为 161 张；服务器下载哈希一致。

## 最终交付信息（2026-12-12）
- 成品：`无名杀-full.apk`，1,955,308,691 bytes。
- 玩家登录按钮在首页右上角，避开左上角系统悬浮球；首页不再显示管理员登录按钮。
- 本次修复只更新网页/云资源，不重打 APK；已安装 v5 启动后走云更新。
- SHA-256：`c04bddda3849200e9c1a718ea2b7439a2d87ce43854f183eb48f88ba26439acc`
- CDN：`https://aka.doubaocdn.com/s/nuSwxAJm6z`
- 服务器清单版本：`20261212043440`，22,195 项；APK 内置基线对比有 5 个运行时 JS 差异（launcher 未更新时共 6 个）。
- 插件清单：`demo.apk`，8,615 bytes，SHA-256 `d5f0cc61999f611eaf0f0237a0d9998874df63e5f844aab9ebbb541fd99830a4`，下载地址 `/apk-plugin-demo.apk`。
