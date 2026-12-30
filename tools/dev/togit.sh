# Copies a shipped version into a clone of the repository and commits it. It does not push.
# usage: togit.sh <versionName> <shipped folder> <clone folder>. Run it only after ship.sh, never with half-finished episodes in the shipped folder.
set -e
V=$1; S=$2; C=$3; [ -n "$V" ] && [ -d "$S/site" ] && [ -d "$C/.git" ] || { echo "usage: togit.sh <versionName> <shipped folder> <clone folder>"; exit 1; }
grep -q "Last APK: versionCode [0-9]*, $V\. " "$S/README.md" || { echo "the shipped folder does not hold version $V"; exit 1; }
if grep -rnE -e '--ks-pass +"?pass:' "$S/android" >/dev/null; then echo "build.sh contains the key password: take it out first"; exit 1; fi
cd "$C"; [ -z "$(git status --porcelain)" ] || { echo "the clone has uncommitted changes"; exit 1; }
rm -rf site tools android; cp -r "$S/README.md" "$S/site" "$S/tools" "$S/android" .
rm -f android/*.keystore; git add -A
if git diff --cached --name-only --diff-filter=d | grep -iE '\.(keystore|jks|p12|apk)$|key-password'; then echo "key or built file staged, nothing committed"; exit 1; fi
git diff --cached --quiet && { echo "nothing new"; exit 0; }
git commit -q -m "Profi $V"; git show --stat --oneline HEAD | tail -1; echo "committed, not pushed"
