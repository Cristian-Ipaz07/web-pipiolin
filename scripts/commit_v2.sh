#!/usr/bin/env bash
set -e
cd /home/ipazc/proyectos/web-pipiolin
git add .
git commit -m "feat: tema claro luminoso, hero navideno fullscreen scroll y 4 clips Flow integrados"
echo "WEB_COMMIT: $(git rev-parse --short HEAD) ($(git branch --show-current))"
