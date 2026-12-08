#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
tmp="$(mktemp -d)"
pid=''
cleanup() {
  if [[ -n "$pid" ]]; then kill "$pid" 2>/dev/null || true; wait "$pid" 2>/dev/null || true; fi
  rm -rf "$tmp"
}
trap cleanup EXIT
unzip -q .azure-build/dashboard.zip -d "$tmp"
# Smoke-test the exact deployed archive with no production credentials or external calls.
(cd "$tmp" && exec env -i PATH="$PATH" NODE_ENV=production PORT=3109 HOSTNAME=127.0.0.1 DASHBOARD_URL=https://chromatic.bot CHROMATIC_MODE=preview KID_TEST_ENABLED=false node apps/dashboard/server.js) >"$tmp/server.log" 2>&1 &
pid=$!
for attempt in {1..60}; do
  if curl --fail --silent --max-time 3 http://127.0.0.1:3109/ -o "$tmp/home.html"; then break; fi
  if ! kill -0 "$pid" 2>/dev/null; then cat "$tmp/server.log"; exit 1; fi
  sleep 1
done
test -s "$tmp/home.html"
grep -q 'Your AI.' "$tmp/home.html"
for path in /terms /privacy /subprocessors /brand.svg /fonts/itf/satoshi-variable.woff2 /fonts/itf/switzer-variable.woff2; do
  curl --fail --silent --max-time 10 "http://127.0.0.1:3109$path" -o /dev/null
done
test "$(curl --silent --max-time 10 -o /dev/null -w '%{http_code}' http://127.0.0.1:3109/verify/test)" = 404
# Check the canonical redirect with the exact host and query; unrelated hosts stay local.
test "$(curl --silent --max-time 10 -H 'Host: www.chromatic.bot' -o /dev/null -w '%{http_code} %{redirect_url}' 'http://127.0.0.1:3109/privacy?source=smoke')" = '308 https://chromatic.bot/privacy?source=smoke'
test "$(curl --silent --max-time 10 -H 'Host: chromatic.bot' -o /dev/null -w '%{http_code}' http://127.0.0.1:3109/privacy)" = 200
test "$(curl --silent --max-time 10 -H 'Host: wwwXchromaticXbot' -o /dev/null -w '%{http_code}' http://127.0.0.1:3109/privacy)" = 200
for path in /privacy /subprocessors; do
  curl --fail --silent --max-time 10 "http://127.0.0.1:3109$path" -o "$tmp/policy.html"
  grep -q 'Microsoft Azure App Service' "$tmp/policy.html"
  grep -q 'December 7, 2026' "$tmp/policy.html"
done
# Check the packaged Next static assets, not just the HTML.
asset="$(grep -oE '/_next/static/[^" ]+\.css' "$tmp/home.html" | head -n 1 || true)"
test -n "$asset"
curl --fail --silent --max-time 10 "http://127.0.0.1:3109$asset" -o /dev/null
echo 'Azure archive smoke checks passed.'
