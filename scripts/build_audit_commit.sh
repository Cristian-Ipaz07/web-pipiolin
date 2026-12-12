#!/usr/bin/env bash
set -e
cd /home/ipazc/proyectos/web-pipiolin
/usr/local/bin/bun run build
bash /home/ipazc/proyectos/web-pipiolin/scripts/audit.sh
git add .
git commit -m "feat: filtro modal pre-WhatsApp, transicion Hero limpia y titulos reactivos al scroll"
echo "WEB_COMMIT: $(git rev-parse --short HEAD) ($(git branch --show-current))"
