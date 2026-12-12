#!/usr/bin/env bash
set -e
VID_DIR="/mnt/c/Archivo/PROYECTOS/PIPIOLIN/VIDEOS"
OUT="/home/ipazc/proyectos/web-pipiolin"

# 1. Hero Christmas full-screen scroll sequence (96 frames WebP, 1440px wide, no audio)
rm -f "$OUT/public/sequence"/*.webp
ffmpeg -y -i "$VID_DIR/Animar_imagen_para_web_985dc3f1_1080p.mp4" -an -vf "fps=24,scale=1440:-1" -c:v libwebp -quality 82 "$OUT/public/sequence/hero_%03d.webp" -loglevel error

# 2. Also keep the live show sequence in public/show_sequence/ (optional secondary or gallery)
mkdir -p "$OUT/public/mascot" "$OUT/public/show_sequence"

# 3. Convert 4 mascot clips to square cropped, completely silent (-an), fast-start MP4s
# Center crop 1080x1080 from 1920x1080 (x=420, y=0) -> scale to 520x520
ffmpeg -y -i "$VID_DIR/Boy_clown_waving_and_smiling_e235eccf_1080p.mp4" -an -vf "crop=1080:1080:420:0,scale=520:520" -c:v libx264 -pix_fmt yuv420p -crf 24 -movflags +faststart "$OUT/public/mascot/waving.mp4" -loglevel error
ffmpeg -y -i "$VID_DIR/Boy_clown_pointing_left_68bd5dcb_1080p.mp4" -an -vf "crop=1140:1080:360:0,scale=520:492" -c:v libx264 -pix_fmt yuv420p -crf 24 -movflags +faststart "$OUT/public/mascot/pointing.mp4" -loglevel error
ffmpeg -y -i "$VID_DIR/Boy_clown_waving_magic_wand_56b67036_1080p.mp4" -an -vf "crop=1180:1080:370:0,scale=520:476" -c:v libx264 -pix_fmt yuv420p -crf 24 -movflags +faststart "$OUT/public/mascot/magic.mp4" -loglevel error
ffmpeg -y -i "$VID_DIR/Boy_clown_waving_greeting_2fb3ae1f_1080p.mp4" -an -vf "crop=1080:1080:420:0,scale=520:520" -c:v libx264 -pix_fmt yuv420p -crf 24 -movflags +faststart "$OUT/public/mascot/greeting.mp4" -loglevel error

echo "HERO_FRAMES: $(ls -1 $OUT/public/sequence | wc -l)"
ls -lh "$OUT/public/mascot/"
