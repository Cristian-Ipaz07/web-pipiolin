#!/usr/bin/env bash
set -e
DL="/mnt/c/Users/usuario/Downloads"
DEST="/mnt/c/Archivo/PROYECTOS/PIPIOLIN/VIDEOS"
OUT="/home/ipazc/proyectos/web-pipiolin"

LATEST=$(ls -t "$DL"/*.mp4 2>/dev/null | head -n 1)
if [ -z "$LATEST" ]; then
  echo "NO_MP4_FOUND"
  exit 1
fi

BASE=$(basename "$LATEST")
# Remove old hero video if replaced
rm -f "$DEST/Animar_imagen_para_web_985dc3f1_1080p.mp4"
mv "$LATEST" "$DEST/$BASE"
echo "MOVED_NEW_HERO: $BASE"
ffprobe -v error -select_streams v:0 -show_entries stream=width,height,duration -of default=noprint_wrappers=1 "$DEST/$BASE"

# Clean unused directories/files in web-pipiolin
rm -rf "$OUT/public/mascot" "$OUT/public/show_sequence"
rm -f "$OUT/public/sequence"/*.webp
rm -f "$OUT/scripts/check_dl.sh" "$OUT/scripts/commit_v2.sh" "$OUT/scripts/commit_v3.sh"

# Extract new fullscreen hero frames (24fps * 4s = 96 frames)
ffmpeg -y -i "$DEST/$BASE" -an -vf "fps=24,scale=1440:-1" -c:v libwebp -quality 82 "$OUT/public/sequence/hero_%03d.webp" -loglevel error
echo "NEW_HERO_FRAMES: $(ls -1 $OUT/public/sequence | wc -l)"
