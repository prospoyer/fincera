#!/bin/bash
set -euxo pipefail

# Amazon Linux 2023 bootstrap for Fincera
dnf update -y
dnf install -y git rsync

# Node.js 20 LTS
curl -fsSL https://rpm.nodesource.com/setup_20.x | bash -
dnf install -y nodejs

# Caddy
dnf install -y yum-utils
dnf copr enable -y @caddy/caddy epel-9-x86_64 || true
dnf install -y caddy 2>/dev/null || {
  curl -fsSL "https://caddyserver.com/api/download?os=linux&arch=amd64" -o /usr/bin/caddy
  chmod +x /usr/bin/caddy
}

mkdir -p /opt/fincera
chown -R ec2-user:ec2-user /opt/fincera

# systemd: Next.js
cat > /etc/systemd/system/fincera.service <<'UNIT'
[Unit]
Description=Fincera Next.js
After=network.target

[Service]
Type=simple
User=ec2-user
WorkingDirectory=/opt/fincera
Environment=NODE_ENV=production
Environment=PORT=3000
ExecStart=/usr/bin/npm start
Restart=always
RestartSec=5

[Install]
WantedBy=multi-user.target
UNIT

# systemd: Caddy
cat > /etc/systemd/system/caddy-fincera.service <<'UNIT'
[Unit]
Description=Caddy for Fincera
After=network.target fincera.service
Requires=fincera.service

[Service]
Type=simple
User=root
WorkingDirectory=/opt/fincera
ExecStart=/usr/bin/caddy run --config /opt/fincera/Caddyfile.ec2 --adapter caddyfile
Restart=always
RestartSec=5
AmbientCapabilities=CAP_NET_BIND_SERVICE

[Install]
WantedBy=multi-user.target
UNIT

systemctl daemon-reload
systemctl enable fincera caddy-fincera
