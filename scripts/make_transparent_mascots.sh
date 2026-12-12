#!/usr/bin/env bash
set -e
OUT="/home/ipazc/proyectos/web-pipiolin/public/mascot_frames"
TMP="/tmp/mascot_raw"
rm -rf "$OUT" "$TMP"
mkdir -p "$OUT" "$TMP"

for name in waving pointing magic greeting; do
  mkdir -p "$TMP/$name" "$OUT/$name"
  # Extract 24 frames (6 fps * 4s = 24 frames) at 360px height for crisp lightweight playback
  ffmpeg -y -i "/home/ipazc/proyectos/web-pipiolin/public/mascot/${name}.mp4" -vf "fps=6,scale=-1:360" "$TMP/${name}/f_%03d.png" -loglevel error
done

python3 - << 'PYEOF'
import os
from collections import deque
from PIL import Image

tmp_root = "/tmp/mascot_raw"
out_root = "/home/ipazc/proyectos/web-pipiolin/public/mascot_frames"

for name in ["waving", "pointing", "magic", "greeting"]:
    src_dir = os.path.join(tmp_root, name)
    dst_dir = os.path.join(out_root, name)
    files = sorted(os.listdir(src_dir))
    for fn in files:
        img = Image.open(os.path.join(src_dir, fn)).convert("RGBA")
        w, h = img.size
        px = img.load()
        visited = set()
        # Seed all 4 edges so any outer white region becomes transparent
        q = deque()
        for x in range(w):
            q.append((x, 0))
            q.append((x, h - 1))
        for y in range(h):
            q.append((0, y))
            q.append((w - 1, y))
        while q:
            x, y = q.popleft()
            if (x, y) in visited or x < 0 or y < 0 or x >= w or y >= h:
                continue
            r, g, b, a = px[x, y]
            if r > 228 and g > 228 and b > 228:
                visited.add((x, y))
                px[x, y] = (r, g, b, 0)
                q.extend([(x + 1, y), (x - 1, y), (x, y + 1), (x, y - 1)])
            elif r > 205 and g > 205 and b > 205:
                # Soft edge anti-aliasing
                visited.add((x, y))
                px[x, y] = (r, g, b, 90)
        out_fn = fn.replace(".png", ".webp")
        img.save(os.path.join(dst_dir, out_fn), "WEBP", lossless=False, quality=85)
    print(f"{name}: {len(files)} transparent frames")
PYEOF
