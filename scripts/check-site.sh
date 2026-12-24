#!/usr/bin/env bash
# Checks the site files: valid JavaScript, no missing files, nothing the security policy would block.
set -euo pipefail
cd "$(dirname "$0")/../public"
fail=0
node --check main.js
for f in $(grep -oE '(src|href)="[^"#:]+"' <(sed 's/<!--.*-->//' index.html) | sed -E 's/.*="([^"]+)"/\1/' | sort -u); do
  [ -f "$f" ] || { echo "Missing file: $f"; fail=1; }
done
if grep -nE 'style="|<style|onclick=|<script>' index.html || grep -n 'style="' main.js; then
  echo "Inline code or styles found. The security policy blocks these."; fail=1
fi
if grep -nE 'eval\(|document\.write|http://' index.html main.js; then echo "Risky code found."; fail=1; fi
[ "$fail" -eq 0 ] && echo "Site files look good."
exit "$fail"
