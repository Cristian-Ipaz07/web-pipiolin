#!/usr/bin/env bash
set -e
cd /home/ipazc/proyectos/web-pipiolin
/usr/local/bin/bun run build
git init -q
git add .
git commit -m "feat: web dinamica Recreaciones Pipiolin con scrollytelling canvas y ficha maestra"
echo "WEB_COMMIT: $(git rev-parse --short HEAD) ($(git branch --show-current))"

cd /home/ipazc/legion-os
git add vault/01_Silos/Pipiolin/ vault/01_Silos/Architected_Digital_Solutions/00_Dashboard.md vault/03_Bitacora/2026-12-12_Onboarding_MiniArnes_Pipiolin.md
git commit -m "feat(pipiolin): silo, ficha maestra tarifa estandar y web dinamica v1"
echo "LEGION_COMMIT: $(git rev-parse --short HEAD) ($(git branch --show-current))"
