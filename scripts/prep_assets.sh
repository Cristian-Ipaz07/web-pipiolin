#!/usr/bin/env bash
set -e
IMG_DIR="/mnt/c/Archivo/PROYECTOS/PIPIOLIN/IMAGENES"
OUT="/home/ipazc/proyectos/web-pipiolin"

ffmpeg -y -i "$IMG_DIR/WhatsApp Video 2026-11-25 at 07.47.12.mp4" -vf "fps=6" -c:v libwebp -quality 78 "$OUT/public/sequence/frame_%03d.webp" -loglevel error

ffmpeg -y -i "$IMG_DIR/WhatsApp Image 2026-11-25 at 07.47.17 (1).jpeg" -vf "scale=1200:-1" -c:v libwebp -quality 84 "$OUT/src/assets/hero-pipiolin.webp" -loglevel error
ffmpeg -y -i "$IMG_DIR/WhatsApp Image 2026-11-25 at 07.47.17 (2).jpeg" -vf "scale=1000:-1" -c:v libwebp -quality 82 "$OUT/src/assets/show-bosque-1.webp" -loglevel error
ffmpeg -y -i "$IMG_DIR/WhatsApp Image 2026-11-25 at 07.47.17 (3).jpeg" -vf "scale=1000:-1" -c:v libwebp -quality 82 "$OUT/src/assets/show-bosque-2.webp" -loglevel error
ffmpeg -y -i "$IMG_DIR/WhatsApp Image 2026-11-25 at 07.47.17.jpeg" -vf "scale=1000:-1" -c:v libwebp -quality 82 "$OUT/src/assets/evento-nina.webp" -loglevel error
ffmpeg -y -i "$IMG_DIR/WhatsApp Image 2026-11-25 at 07.47.05 (1).jpeg" -vf "scale=1000:-1" -c:v libwebp -quality 82 "$OUT/src/assets/evento-adultos.webp" -loglevel error
ffmpeg -y -i "$IMG_DIR/WhatsApp Image 2026-11-25 at 07.47.25.jpeg" -vf "scale=1200:-1" -c:v libwebp -quality 82 "$OUT/src/assets/activacion-pasto.webp" -loglevel error
ffmpeg -y -i "$IMG_DIR/WhatsApp Image 2026-11-25 at 07.47.02.jpeg" -vf "scale=1200:-1" -c:v libwebp -quality 84 "$OUT/src/assets/equipo-pipiolin.webp" -loglevel error

python3 - << 'PYEOF'
import os
from collections import deque
from PIL import Image

img = Image.open('/mnt/c/Archivo/PROYECTOS/PIPIOLIN/IMAGENES/WhatsApp Image 2026-11-25 at 07.47.05.jpeg').convert('RGBA')
w, h = img.size
px = img.load()

visited = set()
q = deque([(0, 0), (w - 1, 0), (0, h - 1), (w - 1, h - 1)])
while q:
    x, y = q.popleft()
    if (x, y) in visited or x < 0 or y < 0 or x >= w or y >= h:
        continue
    r, g, b, a = px[x, y]
    if r > 232 and g > 232 and b > 232:
        visited.add((x, y))
        px[x, y] = (r, g, b, 0)
        q.extend([(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)])

main = img.crop((0, int(h * 0.14), w, h))
bbox = main.getbbox()
if bbox:
    main = main.crop(bbox)
main.thumbnail((700, 900))
main.save('/home/ipazc/proyectos/web-pipiolin/src/assets/pipiolin-mascot.png')

og = Image.open('/home/ipazc/proyectos/web-pipiolin/src/assets/hero-pipiolin.webp').convert('RGB')
og_w, og_h = og.size
new_h = int(og_w / (1200 / 630))
top = max(0, (og_h - new_h) // 3)
og_crop = og.crop((0, top, og_w, min(og_h, top + new_h))).resize((1200, 630))
og_crop.save('/home/ipazc/proyectos/web-pipiolin/public/og-image.jpg', quality=85)
print('ASSETS_OK_FRAMES:', len(os.listdir('/home/ipazc/proyectos/web-pipiolin/public/sequence')))
PYEOF
