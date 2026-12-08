#!/bin/sh
# Builds the static app and publishes it to the gh-pages branch (served by GitHub Pages).
# What the admin page changed on GitHub is kept: alerts.json, data/*.json and photos in img/.
# To overwrite those with the files from this folder instead: RESET_DATA=1 sh scripts/publish-pages.sh
set -e
cd "$(dirname "$0")/.."
node scripts/build-static.js
if [ -z "$RESET_DATA" ] && git fetch -q origin gh-pages 2>/dev/null; then
  for p in alerts.json data/species.json data/key.json data/contacts.json img; do
    git archive origin/gh-pages "$p" 2>/dev/null | tar -x -C _site 2>/dev/null || true
  done
  echo "Kept live alerts, species, contacts and photos from GitHub"
fi
REMOTE=$(git remote get-url origin)
cd _site
git init -q -b gh-pages
git add -A
git commit -q -m "Publish app $(date -u +%Y-%m-%dT%H:%MZ)"
git push -q -f "$REMOTE" gh-pages
cd .. && rm -rf _site
echo "Published to gh-pages"
