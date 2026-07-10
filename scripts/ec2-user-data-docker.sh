#!/bin/bash
set -euxo pipefail

# Amazon Linux 2023 — Docker only (app runs in containers)
dnf update -y
dnf install -y docker
systemctl enable --now docker
usermod -aG docker ec2-user

mkdir -p /opt/fincera
chown -R ec2-user:ec2-user /opt/fincera
