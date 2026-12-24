#!/usr/bin/env bash
# Checks that a live site sends the security headers it should.
# Usage: bash scripts/check-headers.sh https://example.pages.dev
set -euo pipefail
url="${1:?Give the site address}"
got="$(curl -fsSIL --max-time 20 "$url" | tr -d '\r')"
fail=0
for h in content-security-policy strict-transport-security x-frame-options x-content-type-options referrer-policy permissions-policy; do
  if grep -qi "^$h:" <<<"$got"; then echo "present  $h"; else echo "MISSING  $h"; fail=1; fi
done
exit "$fail"
