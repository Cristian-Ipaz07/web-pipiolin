#!/usr/bin/env bash
set -e
DL="/mnt/c/Users/usuario/Downloads"
DEST="/mnt/c/Archivo/PROYECTOS/PIPIOLIN/VIDEOS"
PREVIEW="/tmp/flow_ingest_preview"

mkdir -p "$DEST" "$PREVIEW"
rm -f "$PREVIEW"/*.jpg

# Move mp4 files modified today (or last 6 mp4s) from Downloads to Pipiolin VIDEOS folder
find "$DL" -maxdepth 1 -name "*.mp4" -mtime -1 -print0 | while IFS= read -r -d '' f; do
  base=$(basename "$f")
  mv "$f" "$DEST/$base"
  echo "MOVED: $base"
done

echo "=== INVENTORY IN $DEST ==="
i=1
for v in "$DEST"/*.mp4; do
  [ -e "$v" ] || continue
  base=$(basename "$v")
  info=$(ffprobe -v error -select_streams v:0 -show_entries stream=width,height,duration -of csv=p=0 "$v")
  echo "[$i] $base -> $info"
  ffmpeg -y -ss 0.3 -i "$v" -frames:v 1 -vf "scale=480:-1" "$PREVIEW/v${i}_start.jpg" -loglevel error
  ffmpeg -y -ss 2.0 -i "$v" -frames:v 1 -vf "scale=480:-1" "$PREVIEW/v${i}_mid.jpg" -loglevel error
  i=$((i+1))
done
