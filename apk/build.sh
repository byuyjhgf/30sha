#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")"

SDK=/home/user/android-sdk
BT=$SDK/build-tools/34.0.0
JAR=$SDK/platforms/android-24/android.jar
JAVAC=$SDK/jdk-17.0.2/bin/javac
KEYSTORE=noname.keystore
KS_PASS=noname2026

rm -rf build/gen build/classes build/dex build/res.zip
mkdir -p build/gen build/classes build/dex build/res

$BT/aapt2 compile --dir res -o build/res.zip
$BT/aapt2 link -o build/unsigned-full.apk \
  -I "$JAR" --manifest AndroidManifest.xml -R build/res.zip --auto-add-overlay --no-compress \
  --java build/gen --min-sdk-version 24 --target-sdk-version 34 \
  --version-code 21 --version-name "v18 完整内置版" -A assets-v18

find java build/gen -name '*.java' > build/sources.txt
$JAVAC --release 8 -cp "$JAR" -d build/classes @build/sources.txt
$BT/d8 --lib "$JAR" --release --min-api 24 --output build/dex $(find build/classes -name '*.class')

cp build/unsigned-full.apk build/full-unsigned-dex.apk
(cd build/dex && zip -q ../full-unsigned-dex.apk classes.dex)
python3 tools/fix_asset_names.py build/full-unsigned-dex.apk assets-v18
$BT/zipalign -f 4 build/full-unsigned-dex.apk build/full-aligned.apk
java -Xmx2g -jar "$BT/lib/apksigner.jar" sign --ks "$KEYSTORE" --ks-pass pass:"$KS_PASS" --key-pass pass:"$KS_PASS" \
  --v1-signing-enabled false --v2-signing-enabled true --v3-signing-enabled true --v4-signing-enabled false \
  --min-sdk-version 24 --out 无名杀-v18-完整内置版.apk build/full-aligned.apk
java -Xmx2g -jar "$BT/lib/apksigner.jar" verify --verbose 无名杀-v18-完整内置版.apk
sha256sum 无名杀-v18-完整内置版.apk
