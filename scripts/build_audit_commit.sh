#!/usr/bin/env bash
set -e
cp /home/ipazc/proyectos/web-pipiolin/src/data/pipiolin_config.json /home/ipazc/legion-os/vault/01_Silos/Pipiolin/data/pipiolin_config.json
cd /home/ipazc/proyectos/web-pipiolin
rm -f scripts/read_pdf.sh scripts/extract_pdf_imgs.sh
/usr/local/bin/bun run build
bash /home/ipazc/proyectos/web-pipiolin/scripts/audit.sh
git add -A
git commit -m "feat: navbar transparente, trayectoria real desde PDF y responsive movil limpio"
echo "WEB_COMMIT: $(git rev-parse --short HEAD) ($(git branch --show-current))"

cd /home/ipazc/legion-os
git add vault/01_Silos/Pipiolin/data/pipiolin_config.json
git commit -m "chore(pipiolin): sincronizar trayectoria real e IG/YT en ficha JSON" || true
echo "LEGION_COMMIT: $(git rev-parse --short HEAD) ($(git branch --show-current))"
