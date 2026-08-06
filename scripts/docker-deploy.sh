#!/usr/bin/env bash
# Build Docker image locally, push tarball to EC2, run with Caddy
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
STATE_FILE="$ROOT/.ec2-instance.json"
IMAGE_NAME="fincera"
IMAGE_TAG="latest"

if [[ ! -f "$STATE_FILE" ]]; then
  echo "Run ./scripts/ec2-provision.sh first (or set .ec2-instance.json)"
  exit 1
fi

PUBLIC_IP=$(python3 -c "import json; print(json.load(open('$STATE_FILE'))['publicIp'])")
SSLIP_HOST="${PUBLIC_IP//./-}.sslip.io"
KEY_PATH=$(python3 -c "import json; print(json.load(open('$STATE_FILE'))['keyPath'])")
SSH="ssh -i $KEY_PATH -o StrictHostKeyChecking=no -o ConnectTimeout=15 ec2-user@$PUBLIC_IP"
SCP="scp -i $KEY_PATH -o StrictHostKeyChecking=no"

echo "→ Building Docker image ${IMAGE_NAME}:${IMAGE_TAG}..."
docker build -t "${IMAGE_NAME}:${IMAGE_TAG}" .

echo "→ Ensuring Docker on EC2..."
for i in $(seq 1 30); do
  if $SSH "echo ok" &>/dev/null; then break; fi
  [[ $i -eq 30 ]] && { echo "SSH failed to $PUBLIC_IP"; exit 1; }
  sleep 5
done

$SSH bash -s <<'REMOTE'
set -euo pipefail
if ! command -v docker &>/dev/null; then
  sudo dnf install -y docker
  sudo systemctl enable --now docker
  sudo usermod -aG docker ec2-user
fi
if ! docker compose version &>/dev/null; then
  sudo mkdir -p /usr/local/lib/docker/cli-plugins
  sudo curl -fsSL "https://github.com/docker/compose/releases/download/v2.32.4/docker-compose-linux-x86_64" \
    -o /usr/local/lib/docker/cli-plugins/docker-compose
  sudo chmod +x /usr/local/lib/docker/cli-plugins/docker-compose
fi
# stop legacy systemd stack if present
sudo systemctl stop fincera caddy-fincera 2>/dev/null || true
sudo systemctl disable fincera caddy-fincera 2>/dev/null || true
REMOTE

echo "→ Pushing image to EC2 (docker save | ssh docker load)..."
docker save "${IMAGE_NAME}:${IMAGE_TAG}" | gzip | $SSH "gunzip | sudo docker load"

echo "→ Uploading compose + Caddy config..."
$SSH "mkdir -p /opt/fincera/deploy/caddy"
$SCP "$ROOT/docker-compose.yml" "ec2-user@$PUBLIC_IP:/opt/fincera/"
$SCP "$ROOT/deploy/caddy/Caddyfile.docker" "ec2-user@$PUBLIC_IP:/opt/fincera/deploy/caddy/Caddyfile.docker"

# Strip deploy-only credentials before the env reaches the server. The
# filename must NOT be repeated on the later greps: passing a file makes grep
# ignore stdin, which silently discarded the AWS_ filter and shipped
# AWS_ACCESS_KEY_ID / AWS_SECRET_ACCESS_KEY to the box.
ENV_FILE=/tmp/fincera.env.production
ENV_SRC=""
if [[ -f .env ]]; then
  ENV_SRC=.env
elif [[ -f .env.local ]]; then
  ENV_SRC=.env.local
fi

if [[ -n "$ENV_SRC" ]]; then
  grep -v '^AWS_' "$ENV_SRC" | grep -v '^HOSTINGER_API=' | grep -v '^#' > "$ENV_FILE" || true
else
  cp .env.example "$ENV_FILE"
fi

# Fail loudly rather than deploying credentials by accident.
if grep -qE '^(AWS_|HOSTINGER_API=)' "$ENV_FILE"; then
  echo "Refusing to deploy: deploy-only credentials leaked into $ENV_FILE" >&2
  rm -f "$ENV_FILE"
  exit 1
fi
$SCP "$ENV_FILE" "ec2-user@$PUBLIC_IP:/opt/fincera/.env"
rm -f "$ENV_FILE"

echo "→ Starting containers..."
$SSH bash -s <<'REMOTE'
set -euo pipefail
cd /opt/fincera
sudo docker compose down 2>/dev/null || true
sudo docker compose up -d
sleep 3
sudo docker compose ps
curl -sf -o /dev/null -w "Caddy: %{http_code}\n" http://127.0.0.1:80
REMOTE

echo ""
echo "✓ Docker deploy complete"
echo "  Site: https://$SSLIP_HOST"
echo "  IP:   http://$PUBLIC_IP"
echo "  SSH:  ssh -i $KEY_PATH ec2-user@$PUBLIC_IP"
echo "  Logs: ssh ... 'cd /opt/fincera && sudo docker compose logs -f'"
