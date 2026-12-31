#!/bin/bash
# Builds the Android app from ../site. Needs: apt install aapt apksigner zipalign dalvik-exchange, a JDK 17 or newer, curl for the first run.
# Built against the Android 14 framework, taken from Maven Central. No reflection: virus scanners distrust it. The internet permission is only for the optional account.
# The key and its password are not in the repository: KEY names the keystore, KS_PASS or the file KS_PASS_FILE (default ~/.profi-key-password) gives the password.
# Usage: build.sh <versionCode> <versionName> <out.apk>. The signing key must stay the same, or updates won't install over the old app.
set -e
cd "$(dirname "$0")"; export JAVA_TOOL_OPTIONS=
V=14-robolectric-10818077; SDK=${SDK_JAR:-$HOME/.cache/android-all-$V.jar}; W=$(mktemp -d); KEY=${KEY:-$PWD/wortschatz.keystore}; PASSFILE=${KS_PASS_FILE:-$HOME/.profi-key-password}
[ -f "$SDK" ] || { mkdir -p "$(dirname "$SDK")"; curl -sf -o "$SDK" "https://repo1.maven.org/maven2/org/robolectric/android-all/$V/android-all-$V.jar"; }
[ -f "$KEY" ] || { echo "no signing key at $KEY"; exit 1; }
[ -n "$KS_PASS" ] || { [ -f "$PASSFILE" ] && KS_PASS=$(cat "$PASSFILE"); }
[ -n "$KS_PASS" ] || { echo "no key password: set KS_PASS or put it in $PASSFILE"; exit 1; }; export KS_PASS
mkdir -p $W/assets/site $W/classes $W/gen; cp -r ../site/. $W/assets/site; rm -f $W/assets/site/{sw.js,manifest.webmanifest,web.css,web.js,all.txt}
# web.css and web.js are the website's desktop design; the app keeps its own
sed -i '/web\.css\|web\.js/d' $W/assets/site/index.html
aapt2 compile --dir res -o $W/res.zip
aapt2 link -I $SDK --manifest AndroidManifest.xml --java $W/gen -A $W/assets --min-sdk-version 24 --target-sdk-version 34 --version-code $1 --version-name $2 -o $W/a.apk $W/res.zip
javac -nowarn --release 8 -classpath $SDK -d $W/classes $(find java $W/gen -name '*.java') 2>&1 | grep -v '^warning\|^Note\|^[0-9]* warning\|^Picked' || true
dalvik-exchange --dex --min-sdk-version=24 --output=$W/classes.dex $W/classes
(cd $W && zip -q -X a.apk classes.dex)
zipalign -f 4 $W/a.apk $W/b.apk
apksigner sign --ks "$KEY" --ks-pass env:KS_PASS --out "$3" $W/b.apk; rm -f "$3.idsig"
apksigner verify --verbose "$3" | head -4; aapt2 dump badging "$3" | head -14; ls -la "$3"; rm -rf $W
