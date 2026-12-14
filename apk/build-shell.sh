#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

SDK=/home/user/android-sdk
BT=$SDK/build-tools/34.0.0
JAR=$SDK/platforms/android-24/android.jar
JAVAC=$SDK/jdk-17.0.2/bin/javac
KEYSTORE=noname.keystore
KS_PASS=noname2026

rm -rf build-shell
mkdir -p build-shell/assets build-shell/gen build-shell/classes build-shell/dex

# 稳定壳测试包：只带两张壳页面，不带 web 游戏资源。
cp assets/launcher.html assets/update.html build-shell/assets/

$BT/aapt2 compile --dir res -o build-shell/res.zip
$BT/aapt2 link -o build-shell/unsigned-shell.apk \
  -I "$JAR" --manifest AndroidManifest.xml -R build-shell/res.zip --auto-add-overlay --no-compress \
  --java build-shell/gen --min-sdk-version 24 --target-sdk-version 34 \
  --version-code 11 --version-name "v8 稳定壳" -A build-shell/assets

find java build-shell/gen -name '*.java' > build-shell/sources.txt
$JAVAC --release 8 -cp "$JAR" -d build-shell/classes @build-shell/sources.txt
$BT/d8 --lib "$JAR" --release --min-api 24 --output build-shell/dex $(find build-shell/classes -name '*.class')

cp build-shell/unsigned-shell.apk build-shell/shell-unsigned-dex.apk
(cd build-shell/dex && zip -q ../shell-unsigned-dex.apk classes.dex)
$BT/zipalign -f 4 build-shell/shell-unsigned-dex.apk build-shell/shell-aligned.apk
$BT/apksigner sign --ks "$KEYSTORE" --ks-pass pass:"$KS_PASS" --key-pass pass:"$KS_PASS" \
  --out 无名杀-shell-v8.apk build-shell/shell-aligned.apk
$BT/apksigner verify --verbose 无名杀-shell-v8.apk
sha256sum 无名杀-shell-v8.apk
ls -lh 无名杀-shell-v8.apk