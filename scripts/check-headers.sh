#!/usr/bin/env bash
# Checks that the live site sends every header in public/_headers, with exactly the same value.
# Usage: bash scripts/check-headers.sh https://example.com
# TRIES=6 checks up to six times, 20 seconds apart.
set -euo pipefail
url="${1:?Give the site address}"
want="$(dirname "$0")/../public/_headers"

check() {
  local got status line name value live fail=0 count=0
  got="$(curl -sSI --max-time 20 "$url" | tr -d '\r')" || return 1
  status="$(awk 'NR==1{print $2}' <<<"$got")"
  # redirects are not followed, so these are always the headers of the page itself
  if [ "$status" != 200 ]; then echo "Expected status 200 but got ${status:-nothing}"; return 1; fi
  while IFS= read -r line; do
    name="${line%%:*}"; value="${line#*: }"; count=$((count + 1))
    live="$(awk -v n="$name" 'BEGIN{n=tolower(n)":"} index(tolower($0),n)==1{sub(/^[^:]*:[ \t]*/,"");print}' <<<"$got")"
    if [ "$live" = "$value" ]; then echo "correct  $name"
    elif [ -z "$live" ]; then echo "MISSING  $name"; fail=1
    else echo "WRONG    $name: $live"; fail=1; fi
  done < <(sed -nE 's/^[[:space:]]+([A-Za-z-]+:.*)$/\1/p' "$want")
  if [ "$count" -eq 0 ]; then echo "No headers found in public/_headers"; return 1; fi
  return "$fail"
}

tries="${TRIES:-1}"
for ((i = 1; i <= tries; i++)); do
  if check; then exit 0; fi
  if [ "$i" -lt "$tries" ]; then echo "Trying again in 20 seconds"; sleep 20; fi
done
exit 1
