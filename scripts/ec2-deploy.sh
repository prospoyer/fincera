#!/usr/bin/env bash
# Deploy Fincera to EC2 — only git-tracked files (git archive)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
STATE_FILE="$ROOT/.ec2-instance.json"

if [[ ! -f "$STATE_FILE" ]]; then
  echo "Run ./scripts/ec2-provision.sh first"
  exit 1
fi

PUBLIC_IP=$(python3 -c "import json; print(json.load(open('$STATE_FILE'))['publicIp'])")
KEY_PATH=$(python3 -c "import json; print(json.load(open('$STATE_FILE'))['keyPath'])")
SSH="ssh -i $KEY_PATH -o StrictHostKeyChecking=no ec2-user@$PUBLIC_IP"
SCP="scp -i $KEY_PATH -o StrictHostKeyChecking=no"

if ! git diff --quiet || ! git diff --cached --quiet; then
  echo "⚠ Commit all changes before deploy."
  exit 1
fi

BRANCH=$(git rev-parse --abbrev-ref HEAD)
echo "→ Deploying branch $BRANCH ($(git rev-parse --short HEAD)) via git archive..."

for _ in $(seq 1 20); do
  $SSH "echo ok" &>/dev/null && break
  sleep 5
done

$SSH "mkdir -p /opt/fincera && rm -rf /opt/fincera/* /opt/fincera/.[!.]* 2>/dev/null || true"

git archive HEAD | $SSH "tar -x -C /opt/fincera"
$SSH "sudo chown -R ec2-user:ec2-user /opt/fincera"

echo "→ Uploading production .env (AWS keys stripped)..."
ENV_FILE=/tmp/fincera.env.production
if [[ -f .env ]]; then
  grep -v '^AWS_' .env | grep -v '^HOSTINGER_API=' .env | grep -v '^#' > "$ENV_FILE" || true
elif [[ -f .env.local ]]; then
  grep -v '^AWS_' .env.local | grep -v '^HOSTINGER_API=' .env.local | grep -v '^#' > "$ENV_FILE" || true
else
  cp .env.example "$ENV_FILE"
fi
$SCP "$ENV_FILE" "ec2-user@$PUBLIC_IP:/opt/fincera/.env"
rm -f "$ENV_FILE"

echo "→ Build and restart on EC2..."
$SSH bash -s <<'REMOTE'
set -euo pipefail
cd /opt/fincera
export NODE_ENV=production
npm ci --include=dev
npm run build
sudo systemctl restart fincera
sudo systemctl restart caddy-fincera
sleep 3
curl -sf -o /dev/null -w "Next.js: %{http_code}\n" http://127.0.0.1:3010
curl -sf -o /dev/null -w "Caddy:   %{http_code}\n" http://127.0.0.1:80
REMOTE

echo ""
echo "✓ Deployed (git archive — tracked files only)"
echo "  Site: http://$PUBLIC_IP"
echo "  SSH:  ssh -i $KEY_PATH ec2-user@$PUBLIC_IP"
