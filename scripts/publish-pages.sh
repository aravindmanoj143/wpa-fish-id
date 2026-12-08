#!/bin/sh
# Builds the static app and publishes it to the gh-pages branch (served by GitHub Pages).
# Keeps the live alerts.json that was edited on GitHub, so republishing never wipes an active alert.
# Usage: sh scripts/publish-pages.sh
set -e
cd "$(dirname "$0")/.."
git fetch -q origin gh-pages 2>/dev/null && git show origin/gh-pages:alerts.json > .live-alerts.json 2>/dev/null || rm -f .live-alerts.json
[ -s .live-alerts.json ] && cp alerts.json .main-alerts.json && cp .live-alerts.json alerts.json
node scripts/build-static.js
[ -f .main-alerts.json ] && mv .main-alerts.json alerts.json
rm -f .live-alerts.json
REMOTE=$(git remote get-url origin)
cd _site
git init -q -b gh-pages
git add -A
git commit -q -m "Publish app $(date -u +%Y-%m-%dT%H:%MZ)"
git push -q -f "$REMOTE" gh-pages
cd .. && rm -rf _site
echo "Published to gh-pages"
