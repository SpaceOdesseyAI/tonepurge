#!/bin/bash
# Restore HBuilderX build project's manifest from canonical app/manifest.json.
# HBuilderX's manifest visual editor drops uniStatistics / infoPlist / capabilities
# and rewrites icon paths on save; run this before 云打包 if manifest was touched.
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cp "$ROOT/app/manifest.json" "$ROOT/lishuo-xiangmu2/manifest.json"
python3 - "$ROOT/lishuo-xiangmu2/manifest.json" <<'PY'
import json, sys
d = json.load(open(sys.argv[1]))
assert d["versionCode"] == 112, d["versionCode"]
assert d.get("uniStatistics", {}).get("enable") is False
ios = d["app-plus"]["distribute"]["ios"]
assert ios.get("infoPlist", {}).get("ITSAppUsesNonExemptEncryption") is False
assert ios.get("capabilities", {}).get("inAppPurchase") is True
assert "Payment" in d["app-plus"]["modules"]
print("manifest OK: versionCode=%s uniStatistics=%s ITSAppUsesNonExemptEncryption=%s inAppPurchase=%s" % (
    d["versionCode"], d["uniStatistics"], ios["infoPlist"]["ITSAppUsesNonExemptEncryption"], ios["capabilities"]["inAppPurchase"]))
PY
