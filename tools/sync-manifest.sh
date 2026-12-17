#!/bin/bash
# Run before every HBuilderX cloud package:
#   1) bump app/manifest.json versionCode by 1 (every new build needs a fresh CFBundleVersion)
#   2) copy canonical manifest to lishuo-xiangmu2/manifest.json, restoring fields that
#      HBuilderX's manifest visual editor drops on save (uniStatistics / infoPlist / capabilities / icons)
# Usage: ./tools/sync-manifest.sh [--no-bump]
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
BUMP=1
if [ "${1:-}" = "--no-bump" ]; then BUMP=0; fi
BUMP="$BUMP" python3 - "$ROOT/app/manifest.json" "$ROOT/lishuo-xiangmu2/manifest.json" <<'PY'
import json, os, sys

canon, build = sys.argv[1], sys.argv[2]
with open(canon, encoding="utf-8") as f:
    d = json.load(f)

ios = d["app-plus"]["distribute"]["ios"]
assert d.get("uniStatistics", {}).get("enable") is False, "uniStatistics.enable must be false"
assert ios.get("infoPlist", {}).get("ITSAppUsesNonExemptEncryption") is False, "ITSAppUsesNonExemptEncryption must be false"
assert ios.get("capabilities", {}).get("inAppPurchase") is True, "inAppPurchase capability must be true"
assert "Payment" in d["app-plus"]["modules"], "Payment module missing"

old_vc = d["versionCode"]
assert isinstance(old_vc, int), "versionCode must be a number"
new_vc = old_vc + 1 if os.environ.get("BUMP") == "1" else old_vc
d["versionCode"] = new_vc

text = json.dumps(d, indent=4, ensure_ascii=False) + "\n"
with open(canon, "w", encoding="utf-8") as f:
    f.write(text)
with open(build, "w", encoding="utf-8") as f:
    f.write(text)

print("manifest OK: versionCode %s -> %s | uniStatistics=%s ITSAppUsesNonExemptEncryption=%s inAppPurchase=%s" % (
    old_vc, new_vc, d["uniStatistics"], ios["infoPlist"]["ITSAppUsesNonExemptEncryption"], ios["capabilities"]["inAppPurchase"]))
PY
