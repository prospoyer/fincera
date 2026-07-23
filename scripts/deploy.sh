#!/usr/bin/env bash
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"

echo "→ Installing dependencies..."
npm ci

echo "→ Building production bundle..."
npm run build

echo "→ Starting Next.js on :3010 (background)..."
if command -v pm2 >/dev/null 2>&1; then
  pm2 delete fincera 2>/dev/null || true
  pm2 start npm --name fincera -- start
  pm2 save
else
  nohup npm start > /tmp/fincera-next.log 2>&1 &
  echo $! > /tmp/fincera-next.pid
  echo "   PID $(cat /tmp/fincera-next.pid) — logs: /tmp/fincera-next.log"
fi

if command -v caddy >/dev/null 2>&1; then
  echo "→ Reloading Caddy..."
  sudo caddy reload --config "$ROOT/Caddyfile" 2>/dev/null \
    || sudo caddy run --config "$ROOT/Caddyfile"
else
  echo "⚠ Caddy not found. Install from https://caddyserver.com/docs/install"
  echo "  Then run: sudo caddy run --config $ROOT/Caddyfile"
fi

echo "✓ Deploy complete. Site should be live behind Caddy → localhost:3010"
