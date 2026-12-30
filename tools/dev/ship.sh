# Builds the APK, checks it, copies everything to the shared folder and lists the files that differ from the last shipped version.
# usage: ship.sh <versionCode> <versionName>
cd /home/user/app || exit 1
node tools/sw.js
sed -i "s/Last APK: versionCode [0-9]*, [0-9.]*\. Raise/Last APK: versionCode $1, $2. Raise/" README.md
(cd android && bash build.sh "$1" "$2" "/home/user/profi-$2.apk") 2>&1 | grep -E "error|package:|^Verifies"
timeout 60 node tools/dev/apk.js "/home/user/profi-$2.apk" 2>&1 | grep -v agent | tail -2
M=/mnt/project-files/wortschatz-app
cp "/home/user/profi-$2.apk" "$M/apk/"
cp -r README.md site tools android "$M/"
cmp "/home/user/profi-$2.apk" "$M/apk/profi-$2.apk" && echo "apk copied"
grep "Last APK" README.md
cd site && for f in $(find . -type f -printf '%P\n' | sort); do cmp -s "$f" "/home/user/shipped/$f" || echo "$f"; done
