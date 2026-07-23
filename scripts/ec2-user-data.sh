#!/bin/bash
set -euxo pipefail

# Amazon Linux 2023 — Docker host for Fincera (app runs in containers)
dnf update -y
dnf install -y docker git rsync
systemctl enable --now docker
usermod -aG docker ec2-user

if ! docker compose version &>/dev/null; then
  mkdir -p /usr/local/lib/docker/cli-plugins
  curl -fsSL "https://github.com/docker/compose/releases/download/v2.32.4/docker-compose-linux-x86_64" \
    -o /usr/local/lib/docker/cli-plugins/docker-compose
  chmod +x /usr/local/lib/docker/cli-plugins/docker-compose
fi

mkdir -p /opt/fincera
chown -R ec2-user:ec2-user /opt/fincera
