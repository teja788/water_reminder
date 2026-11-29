#!/bin/bash
# CI (macOS runner): builds the Watch app with the scripted Demo driver, runs it on a real
# watchOS simulator and saves a screenshot at each "SHOT <name>" line.
#   DEVICE="Apple Watch Series 9 (45mm)" OUT=shots/watch scripts/ci/watch/shots.sh
set -euo pipefail
cd "$(dirname "$0")/../../.."
DEVICE=${DEVICE:-Apple Watch Series 10 (46mm)}
OUT=${OUT:-$PWD/shots/watch}
B=${RUNNER_TEMP:-/tmp}/sip-watch
APP=$B/SipWatchDemo.app
ID=com.teja788.waterreminder.ci.watchdemo
ARCH=$(uname -m)
rm -rf "$B"; mkdir -p "$APP" "$OUT" "$B/ack"; OUT=$(cd "$OUT" && pwd)

echo "== build"
xcrun --sdk watchsimulator swiftc -target $ARCH-apple-watchos9.0-simulator -Onone -D SIP_DEMO \
  -module-name SipWatchDemo -parse-as-library \
  targets/watch/App/*.swift scripts/ci/watch/Demo.swift \
  -o "$APP/SipWatchDemo"
find targets/watch/App -name '*.lproj' -type d -prune -exec cp -R {} "$APP/" \;
cat > "$APP/Info.plist" <<PLIST
<?xml version="1.0" encoding="UTF-8"?>
<!DOCTYPE plist PUBLIC "-//Apple//DTD PLIST 1.0//EN" "http://www.apple.com/DTDs/PropertyList-1.0.dtd">
<plist version="1.0"><dict>
<key>CFBundleDisplayName</key><string>Sip</string>
<key>CFBundleExecutable</key><string>SipWatchDemo</string>
<key>CFBundleIdentifier</key><string>$ID</string>
<key>CFBundleName</key><string>SipWatchDemo</string>
<key>CFBundlePackageType</key><string>APPL</string>
<key>CFBundleShortVersionString</key><string>1.4.0</string>
<key>CFBundleVersion</key><string>1</string>
<key>CFBundleDevelopmentRegion</key><string>en</string>
<key>CFBundleSupportedPlatforms</key><array><string>WatchSimulator</string></array>
<key>MinimumOSVersion</key><string>9.0</string>
<key>UIDeviceFamily</key><array><integer>4</integer></array>
<key>WKApplication</key><true/>
<key>WKWatchOnly</key><true/>
</dict></plist>
PLIST
codesign --force --sign - --timestamp=none "$APP"

echo "== simulator"
xcrun simctl list runtimes | grep -i watchos || true
UDID=""
IFS='|' read -ra names <<< "$DEVICE"
for d in "${names[@]}"; do
  UDID=$(xcrun simctl list devices available | grep -F "$d (" | head -1 | grep -oE '[0-9A-F-]{36}' || true)
  [ -n "$UDID" ] && { DEVICE=$d; break; }
done
if [ -z "$UDID" ]; then
  DEVICE=${names[0]}
  RT=$(xcrun simctl list runtimes | grep -i watchos | tail -1 | grep -oE 'com\.apple\.CoreSimulator\.SimRuntime\.[A-Za-z0-9-]+')
  DT=$(xcrun simctl list devicetypes | grep -F "$DEVICE (" | head -1 | grep -oE 'com\.apple\.CoreSimulator\.SimDeviceType\.[A-Za-z0-9-]+')
  UDID=$(xcrun simctl create "sip-watch" "$DT" "$RT")
fi
echo "device $DEVICE $UDID"
xcrun simctl boot "$UDID" 2>/dev/null || true
xcrun simctl bootstatus "$UDID" -b >/dev/null
xcrun simctl status_bar "$UDID" override --time "10:09" 2>/dev/null || true
xcrun simctl install "$UDID" "$APP"

LOG=$B/app.log; : > "$LOG"
SIMCTL_CHILD_ACK_DIR="$B/ack" SIMCTL_CHILD_SIP_OZ="${SIP_OZ:-0}" xcrun simctl launch --terminate-running-process \
  --stdout="$LOG" --stderr="$LOG" "$UDID" $ID -AppleLanguages "(${SIP_LANG:-en})"
done_names=""
for _ in $(seq 1 900); do   # ≤ 3 min
  for n in $(grep -oE '^SHOT [A-Za-z0-9-]+' "$LOG" | cut -d' ' -f2); do
    case " $done_names " in *" $n "*) continue ;; esac
    xcrun simctl io "$UDID" screenshot "$OUT/$n.png" >/dev/null 2>&1
    touch "$B/ack/ack-$n"; done_names="$done_names $n"; echo "shot $n"
  done
  grep -q '^DONE' "$LOG" && break
  sleep 0.2
done
cat "$LOG" | tail -20
xcrun simctl shutdown "$UDID" || true
ls -la "$OUT"
