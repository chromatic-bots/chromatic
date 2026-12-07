#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
export CHROMATIC_AZURE_BUILD=1
npm run build -w @chromatic/dashboard
app=apps/dashboard
standalone="$app/.next/standalone"
target="$standalone/apps/dashboard"
test -f "$target/server.js"
mkdir -p "$target/.next"
cp -a "$app/.next/static" "$target/.next/static"
cp -a "$app/public" "$target/public"
test -s "$target/public/fonts/itf/satoshi-variable.woff2"
test -s "$target/public/fonts/itf/switzer-variable.woff2"
test -s "$target/public/brand.svg"
# Never include local env files (Next standalone may copy .env files).
find "$standalone" -type f \( -name '.env' -o -name '.env.*' \) -delete
mkdir -p .azure-build
rm -f .azure-build/dashboard.zip
(cd "$standalone" && zip -qr "$OLDPWD/.azure-build/dashboard.zip" .)
test -s .azure-build/dashboard.zip
