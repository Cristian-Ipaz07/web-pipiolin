#!/usr/bin/env bash
set -e
VID="/mnt/c/Archivo/PROYECTOS/PIPIOLIN/VIDEOS/Animate_image_with_falling_snow_cd416ad4_1080p.mp4"
OUT="/home/ipazc/proyectos/web-pipiolin/public/sequence_mobile"
rm -rf "$OUT"
mkdir -p "$OUT"
ffmpeg -y -i "$VID" -an -vf "fps=24,scale=720:-1" -c:v libwebp -quality 80 "$OUT/hero_%03d.webp" -loglevel error
rm -f /home/ipazc/proyectos/web-pipiolin/scripts/check_mobile_hero.sh
echo "MOBILE_HERO_FRAMES: $(ls -1 $OUT | wc -l)"
