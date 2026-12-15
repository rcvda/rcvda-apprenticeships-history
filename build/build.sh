#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")/.." && pwd)"
PLUG="$ROOT/plugin/rcvda-apprenticeships-history"
DATA_REF="${RCVDA_DATA_REF:-main}"
SIB="$ROOT/../tees-valley-apprenticeships/data"
CDN="https://cdn.jsdelivr.net/gh/rcvda/tees-valley-apprenticeships@${DATA_REF}/data"

refresh() {
  local f="$1" pat="$2" dst="$PLUG/assets/data/$1"
  mkdir -p "$(dirname "$dst")"
  if [ "${RCVDA_SKIP_FETCH:-}" = "1" ]; then echo "skip $f (RCVDA_SKIP_FETCH)"; return; fi
  if [ -f "$SIB/$f" ] && grep -q "$pat" "$SIB/$f"; then cp "$SIB/$f" "$dst"; echo "$f from sibling"; return; fi
  if command -v curl >/dev/null 2>&1 && curl -fsSL "$CDN/$f" -o "$dst.tmp" && grep -q "$pat" "$dst.tmp"; then mv "$dst.tmp" "$dst"; echo "$f from CDN"; return; fi
  rm -f "$dst.tmp" 2>/dev/null || true; echo "WARNING: could not refresh $f — keeping bundled copy."
}
refresh "apprenticeships-data.json" '"headline"'
refresh "geo/tv-boroughs.geojson" "LAD26CD"

mkdir -p "$ROOT/dist"
( cd "$ROOT/plugin" && rm -f "$ROOT/dist/rcvda-apprenticeships-history.zip" && zip -rq "$ROOT/dist/rcvda-apprenticeships-history.zip" rcvda-apprenticeships-history )
echo "Build complete: dist/rcvda-apprenticeships-history.zip"
