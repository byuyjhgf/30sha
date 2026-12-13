#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"
SDK=/home/user/android-sdk
BT=$SDK/build-tools/34.0.0
JAR=$SDK/platforms/android-24/android.jar
JAVAC=$SDK/jdk-17.0.2/bin/javac
KS=plugin.keystore
KS_PASS=plugin2026
rm -rf plugin-build/classes plugin-build/dex plugin-build/*.apk
mkdir -p plugin-build/classes plugin-build/dex
# 先编宿主接口，再编插件实现；插件运行时复用宿主的 IPlugin/PluginContext
rm -rf /tmp/noname-host-api && mkdir -p /tmp/noname-host-api
$JAVAC --release 8 -cp "$JAR" -d /tmp/noname-host-api $(find java -name '*.java')
$JAVAC --release 8 -cp "$JAR:/tmp/noname-host-api" -d plugin-build/classes \
  $(find plugin-src -name '*.java')
$BT/aapt2 link -o plugin-build/unsigned.apk -I "$JAR" \
  --manifest plugin-src/AndroidManifest.xml --min-sdk-version 24 --target-sdk-version 34 \
  --version-code 1 --version-name "1.0.0"
$BT/d8 --lib "$JAR" --release --min-api 24 --output plugin-build/dex \
  $(find plugin-build/classes -name '*.class')
cp plugin-build/unsigned.apk plugin-build/with-dex.apk
(cd plugin-build/dex && zip -q ../with-dex.apk classes.dex)
$BT/zipalign -f 4 plugin-build/with-dex.apk plugin-build/aligned.apk
$BT/apksigner sign --ks "$KS" --ks-pass pass:"$KS_PASS" --key-pass pass:"$KS_PASS" \
  --out plugin-demo.apk plugin-build/aligned.apk
$BT/apksigner verify --verbose plugin-demo.apk | head -20
sha256sum plugin-demo.apk
