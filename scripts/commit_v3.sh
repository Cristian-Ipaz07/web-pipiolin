#!/usr/bin/env bash
set -e
cd /home/ipazc/proyectos/web-pipiolin
git add .
git commit -m "fix: munecos 100% transparentes RGBA, hero navideno nitido y cero solape en movil"
echo "WEB_COMMIT: $(git rev-parse --short HEAD) ($(git branch --show-current))"
