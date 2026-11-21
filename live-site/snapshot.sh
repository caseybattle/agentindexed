#!/usr/bin/env bash
# Mirror every page in the live sitemap into live-site/snapshot/ so each site update shows up as a git diff.
# Run from anywhere: bash live-site/snapshot.sh
set -euo pipefail
OUT="$(cd "$(dirname "$0")" && pwd)/snapshot"
mkdir -p "$OUT"
find "$OUT" -type f -delete
urls=$(curl -fsS https://agentindexed.com/sitemap.xml | grep -o '<loc>[^<]*</loc>' | sed 's/<\/\?loc>//g')
for u in $urls https://agentindexed.com/search-index.json https://agentindexed.com/robots.txt https://agentindexed.com/sitemap.xml; do
  p="${u#https://agentindexed.com/}"; [ -z "$p" ] && p="index.html"; [[ "$p" == */ ]] && p="${p}index.html"
  mkdir -p "$OUT/$(dirname "$p")"; curl -fsS "$u" -o "$OUT/$p" || echo "FAILED $u"
done
echo "$(find "$OUT" -type f | wc -l) files saved to $OUT"
