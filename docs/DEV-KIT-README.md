# 无名杀 v5 开发工具包

本包用于在服务器/另一台构建机上继续维护 v5，不需要重新打普通功能 APK。

## 签名文件（私钥，严禁外传）
- `keys/noname.keystore`：宿主 APK 签名，alias `noname`，密码 `noname2026`
- `keys/plugin.keystore`：插件签名，alias `plugin`，密码 `plugin2026`
- `keys/plugin-cert.der`：插件证书 DER，对应宿主内置 pin
  `8ae5b012f9f8a26a5f2a1b54991d556fef0496852ab7121ee45cb8665a810373`
- 宿主证书 SHA-256：`ed0c9244dd1dbf7b89d47c355d5cf04a5673b85099a8ef2014f72674e60e625a`

## 当前页面行为
- 首页不再显示管理员登录按钮。
- 未登录玩家点击联机入口会被拦下并弹出玩家登录；登录/注册成功后自动继续进入原联机入口。
- 单机入口不要求登录。

## 目录
- `host/AndroidManifest.xml`、`host/java/`、`host/res/`：宿主源码
- `host/build.sh`：宿主构建脚本（默认使用 `/home/user/android-sdk`）
- `host/build-plugin.sh`：插件构建脚本
- `host/plugin-src/`：示例插件源码
- `host/assets/launcher.html`、`host/assets/update.html`：启动页/更新页
- `host/assets/web/bundled.json`：APK 内置资源基线清单
- `host/tools/`：清单/内置清单生成脚本
- `backup-v5/`：v4 关键源码备份
- `host/plugin-demo.apk`：示例插件成品

## 构建依赖
- Android SDK build-tools 34.0.0
- platforms/android-24
- JDK 17
- 全量 `assets/web` 游戏资源（约 1.9GB）未放入本包；构建完整 APK 时需从现有 APK 或线上资源目录补齐。

## 安全要求
本包包含两个签名私钥。只放在服务器私有目录，目录权限 700、文件权限 600；不要放到 Web 根目录，不要上传到公开网盘或公开仓库。
