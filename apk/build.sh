#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

SDK="${ANDROID_SDK_ROOT:-$HOME/android-sdk}"
BT="$SDK/build-tools/34.0.0"
JAR="$SDK/platforms/android-24/android.jar"
JAVAC="${JAVA_HOME:-$SDK/jdk-17.0.2}/bin/javac"
KEYSTORE="${NONAME_KEYSTORE:-noname.keystore}"
KS_PASS="${NONAME_KS_PASS:?set NONAME_KS_PASS to your keystore password}"

rm -rf build/gen build/classes build/dex build/res.zip
mkdir -p build/gen build/classes build/dex build/res

$BT/aapt2 compile --dir res -o build/res.zip
$BT/aapt2 link -o build/unsigned-full.apk \
  -I "$JAR" --manifest AndroidManifest.xml -R build/res.zip --auto-add-overlay --no-compress \
  --java build/gen --min-sdk-version 24 --target-sdk-version 34 \
  --version-code 12 --version-name "v9 单文件兼容" -A assets

find java build/gen -name '*.java' > build/sources.txt
$JAVAC --release 8 -cp "$JAR" -d build/classes @build/sources.txt
$BT/d8 --lib "$JAR" --release --min-api 24 --output build/dex $(find build/classes -name '*.class')

cp build/unsigned-full.apk build/full-unsigned-dex.apk
(cd build/dex && zip -q ../full-unsigned-dex.apk classes.dex)
$BT/zipalign -f 4 build/full-unsigned-dex.apk build/full-aligned.apk
$BT/apksigner sign --ks "$KEYSTORE" --ks-pass pass:"$KS_PASS" --key-pass pass:"$KS_PASS" \
  --out 无名杀-v9-完整.apk build/full-aligned.apk
$BT/apksigner verify --verbose 无名杀-v9-完整.apk
sha256sum 无名杀-v9-完整.apk
