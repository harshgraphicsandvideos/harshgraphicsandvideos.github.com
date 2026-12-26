#!/usr/bin/env bash
# Builds a clean ~2 MB Cloudflare Pages deploy folder (excludes videos, dev scripts & notes).
set -euo pipefail

SRC_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
OUT_DIR="$(dirname "$SRC_DIR")/harsh-graphics-portfolio-pages"

rm -rf "$OUT_DIR"
mkdir -p "$OUT_DIR/assets"

cp "$SRC_DIR/index.html" "$OUT_DIR/"
cp "$SRC_DIR/styles.css" "$OUT_DIR/"
cp "$SRC_DIR/app.js" "$OUT_DIR/"
cp "$SRC_DIR/data.js" "$OUT_DIR/"
cp "$SRC_DIR/_headers" "$OUT_DIR/"

cp "$SRC_DIR/assets/harsh-logo.png" "$OUT_DIR/assets/"
cp -R "$SRC_DIR/assets/illustrations" "$OUT_DIR/assets/"
cp -R "$SRC_DIR/assets/software" "$OUT_DIR/assets/"
cp -R "$SRC_DIR/assets/thumbs" "$OUT_DIR/assets/"

echo "Ready for Cloudflare Pages upload:"
echo "  Folder: $OUT_DIR"
echo "  Size:   $(du -sh "$OUT_DIR" | awk '{print $1}')"
