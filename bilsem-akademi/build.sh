#!/usr/bin/env bash
# BİLSEM Akademi APK derleme betiği (Gradle / Android Studio gerektirmez).
# Gerekenler (Ubuntu): sudo apt install aapt apksigner zipalign dalvik-exchange android-sdk-platform-23 default-jdk
set -euo pipefail
cd "$(dirname "$0")"

ANDROID_JAR=${ANDROID_JAR:-/usr/lib/android-sdk/platforms/android-23/android.jar}
OUT=build
rm -rf "$OUT" && mkdir -p "$OUT/gen" "$OUT/classes" "$OUT/dex"

echo "1/5 Kaynaklar (aapt)"
aapt package -f -m -J "$OUT/gen" -M AndroidManifest.xml -S res -I "$ANDROID_JAR" \
  -A assets -F "$OUT/unsigned.apk"

echo "2/5 Java derleme"
javac -nowarn -Xlint:-options -source 8 -target 8 -encoding UTF-8 -bootclasspath "$ANDROID_JAR" \
  -d "$OUT/classes" $(find src "$OUT/gen" -name '*.java')

echo "3/5 DEX"
dalvik-exchange --dex --min-sdk-version=21 --output="$OUT/dex/classes.dex" "$OUT/classes"
(cd "$OUT/dex" && zip -q -u ../unsigned.apk classes.dex)

echo "4/5 Hizalama"
zipalign -f -p 4 "$OUT/unsigned.apk" "$OUT/aligned.apk"

echo "5/5 İmzalama"
KS=${KEYSTORE:-bilsem-akademi.keystore}
if [ ! -f "$KS" ]; then
  keytool -genkeypair -keystore "$KS" -alias bilsem -keyalg RSA -keysize 2048 -validity 10000 \
    -storepass bilsem123 -keypass bilsem123 -dname "CN=BILSEM Akademi, O=BILSEM Akademi, C=TR"
fi
apksigner sign --ks "$KS" --ks-key-alias bilsem --ks-pass pass:bilsem123 --key-pass pass:bilsem123 \
  --out BilsemAkademi.apk "$OUT/aligned.apk"
apksigner verify BilsemAkademi.apk
echo "Hazır: $(pwd)/BilsemAkademi.apk"
