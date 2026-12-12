#!/usr/bin/env bash
cd /home/ipazc/proyectos/web-pipiolin
/usr/local/bin/bun run preview -- --port 4173 --host 127.0.0.1 >/tmp/vite_preview.log 2>&1 &
PID=$!
sleep 2
python3 /home/ipazc/legion-os/tools/web_audit_playwright.py http://127.0.0.1:4173 --output-dir /tmp/pipiolin_audit
STATUS=$?
kill $PID 2>/dev/null || true
exit $STATUS
