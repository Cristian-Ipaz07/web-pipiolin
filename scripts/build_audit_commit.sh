#!/usr/bin/env bash
set -e
cd /home/ipazc/proyectos/web-pipiolin
rm -f src/components/ScrollShowCanvas.tsx
/usr/local/bin/bun run build
bash /home/ipazc/proyectos/web-pipiolin/scripts/audit.sh
git add -A
git commit -m "feat: nuevo hero navideno 16:9 expandido a pantalla completa y limpieza de assets obsoletos"
echo "WEB_COMMIT: $(git rev-parse --short HEAD) ($(git branch --show-current))"
