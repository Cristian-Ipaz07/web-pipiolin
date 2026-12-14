#!/usr/bin/env bash
set -e
cd /home/ipazc/proyectos/web-pipiolin
/usr/local/bin/bun run build
git rm -r --cached dist >/dev/null 2>&1 || true
git add -A
git commit -m "perf: optimizar 10x peso (32 frames Hero, 12 frames mascot, lazy gallery) y limpiar dist de git"
git push origin main
echo "GITHUB_PUSHED: $(git rev-parse --short HEAD)"
/home/ipazc/.npm/_npx/69f9afb961c37556/node_modules/.bin/vercel --prod --yes
