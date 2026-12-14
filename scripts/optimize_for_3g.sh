#!/usr/bin/env bash
set -e
VID_DIR="/mnt/c/Archivo/PROYECTOS/PIPIOLIN/VIDEOS"
IMG_DIR="/mnt/c/Archivo/PROYECTOS/PIPIOLIN/IMAGENES"
OUT="/home/ipazc/proyectos/web-pipiolin"

# 1. Re-extract Hero sequences at 8 fps (32 frames total instead of 96 -> 3x fewer requests & ~70% lighter)
rm -f "$OUT/public/sequence"/*.webp "$OUT/public/sequence_mobile"/*.webp
ffmpeg -y -i "$VID_DIR/Animate_website_hero_background_…_2e609b45_1080p.mp4" -an -vf "fps=8,scale=1080:-1" -c:v libwebp -quality 68 "$OUT/public/sequence/hero_%03d.webp" -loglevel error
ffmpeg -y -i "$VID_DIR/Animate_image_with_falling_snow_cd416ad4_1080p.mp4" -an -vf "fps=8,scale=540:-1" -c:v libwebp -quality 66 "$OUT/public/sequence_mobile/hero_%03d.webp" -loglevel error

# 2. Reduce mascot frames from 24 to 12 lightweight transparent WebPs
python3 - << 'PYEOF'
import os
from PIL import Image

root = "/home/ipazc/proyectos/web-pipiolin/public/mascot_frames"
for name in ["waving", "pointing", "magic", "greeting"]:
    d = os.path.join(root, name)
    files = sorted(os.listdir(d))
    # Keep every 2nd frame (12 frames) and resize to max 260px height
    kept = []
    for idx, fn in enumerate(files):
        p = os.path.join(d, fn)
        if idx % 2 == 1:
            os.remove(p)
        else:
            im = Image.open(p).convert("RGBA")
            im.thumbnail((260, 260))
            kept.append((p, im))
    for new_i, (old_p, im) in enumerate(kept, start=1):
        os.remove(old_p)
        im.save(os.path.join(d, f"f_{new_i:03d}.webp"), "WEBP", quality=74)
    print(f"{name}: {len(kept)} frames")
PYEOF

# 3. Recompress gallery photos to 800px WebP
ffmpeg -y -i "$IMG_DIR/WhatsApp Image 2026-11-25 at 07.47.17 (1).jpeg" -vf "scale=800:-1" -c:v libwebp -quality 75 "$OUT/src/assets/hero-pipiolin.webp" -loglevel error
ffmpeg -y -i "$IMG_DIR/WhatsApp Image 2026-11-25 at 07.47.17 (2).jpeg" -vf "scale=720:-1" -c:v libwebp -quality 74 "$OUT/src/assets/show-bosque-1.webp" -loglevel error
ffmpeg -y -i "$IMG_DIR/WhatsApp Image 2026-11-25 at 07.47.17.jpeg" -vf "scale=720:-1" -c:v libwebp -quality 74 "$OUT/src/assets/evento-nina.webp" -loglevel error
ffmpeg -y -i "$IMG_DIR/WhatsApp Image 2026-11-25 at 07.47.05 (1).jpeg" -vf "scale=720:-1" -c:v libwebp -quality 74 "$OUT/src/assets/evento-adultos.webp" -loglevel error
ffmpeg -y -i "$IMG_DIR/WhatsApp Image 2026-11-25 at 07.47.25.jpeg" -vf "scale=800:-1" -c:v libwebp -quality 74 "$OUT/src/assets/activacion-pasto.webp" -loglevel error

echo "TOTAL_PUBLIC_SIZE:"
du -sh "$OUT/public/sequence" "$OUT/public/sequence_mobile" "$OUT/public/mascot_frames" "$OUT/src/assets"
