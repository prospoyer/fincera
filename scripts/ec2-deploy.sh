#!/usr/bin/env bash
# Deploy Fincera to EC2 via git (only tracked files)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
STATE_FILE="$ROOT/.ec2-instance.json"
REPO_URL="${DEPLOY_REPO_URL:-https://github.com/prospoyer/fincera.git}"
BRANCH="${DEPLOY_BRANCH:-main}"

if [[ ! -f "$STATE_FILE" ]]; then
  echo "Run ./scripts/ec2-provision.sh first"
  exit 1
fi

PUBLIC_IP=$(python3 -c "import json; print(json.load(open('$STATE_FILE'))['publicIp'])")
KEY_PATH=$(python3 -c "import json; print(json.load(open('$STATE_FILE'))['keyPath'])")
SSH="ssh -i $KEY_PATH -o StrictHostKeyChecking=no ec2-user@$PUBLIC_IP"
SCP="scp -i $KEY_PATH -o StrictHostKeyChecking=no"

echo "→ Ensuring local branch is committed..."
if ! git diff --quiet || ! git diff --cached --quiet; then
  echo "⚠ Uncommitted changes — commit before deploy or set SKIP_GIT_CHECK=1"
  [[ "${SKIP_GIT_CHECK:-}" == "1" ]] || exit 1
fi

echo "→ Pushing to origin/$BRANCH..."
git push -u origin "$BRANCH"

echo "→ Waiting for SSH..."
for _ in $(seq 1 20); do
  $SSH "echo ok" &>/dev/null && break
  sleep 5
done

echo "→ Syncing repo on EC2 (git only)..."
$SSH bash -s <<REMOTE
set -euo pipefail
REPO_URL='$REPO_URL'
BRANCH='$BRANCH'
if [[ ! -d /opt/fincera/.git ]]; then
  sudo rm -rf /opt/fincera/*
  git clone --branch "\$BRANCH" --depth 1 "\$REPO_URL" /opt/fincera
else
  cd /opt/fincera
  git fetch origin "\$BRANCH"
  git reset --hard "origin/\$BRANCH"
  git clean -fdx -e node_modules -e .next -e .env
fi
chown -R ec2-user:ec2-user /opt/fincera
REMOTE

echo "→ Uploading production .env (strips AWS keys)..."
if [[ -f .env ]]; then
  grep -v '^AWS_' .env | grep -v '^#' > /tmp/fincera.env.production
  $SCP /tmp/fincera.env.production "ec2-user@$PUBLIC_IP:/opt/fincera/.env"
  rm -f /tmp/fincera.env.production
elif [[ -f .env.local ]]; then
  grep -v '^AWS_' .env.local | grep -v '^#' > /tmp/fincera.env.production
  $SCP /tmp/fincera.env.production "ec2-user@$PUBLIC_IP:/opt/fincera/.env"
  rm -f /tmp/fincera.env.production
fi

echo "→ Build and restart..."
$SSH bash -s <<'REMOTE'
set -euo pipefail
cd /opt/fincera
export NODE_ENV=production
npm ci --include=dev
npm run build
sudo systemctl restart fincera
sudo systemctl restart caddy-fincera
sleep 2
curl -sf -o /dev/null -w "Next.js: %{http_code}\n" http://127.0.0.1:3000 || true
curl -sf -o /dev/null -w "Caddy:   %{http_code}\n" http://127.0.0.1:80 || true
REMOTE

echo ""
echo "✓ Deployed from git"
echo "  Site: http://$PUBLIC_IP"
echo "  SSH:  ssh -i $KEY_PATH ec2-user@$PUBLIC_IP"
