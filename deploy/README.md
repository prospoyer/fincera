# Deployment

Production runs on **AWS EC2** (eu-west-2) with **Docker Compose** + **Caddy** for HTTPS.

## Quick reference

| Step | Command |
|------|---------|
| First-time EC2 | `./scripts/ec2-provision.sh` |
| Deploy app | `./scripts/docker-deploy.sh` |
| Push to GitLab | `git push gitlab main` |

Live site: https://finceraaccounting.com

## Caddy configs

| File | Use |
|------|-----|
| `deploy/caddy/Caddyfile` | Local dev with Caddy → `:3010` |
| `deploy/caddy/Caddyfile.docker` | Production on EC2 (Docker) |

## Local dev with Caddy (optional)

```bash
npm run build && npm run start   # :3010
caddy run --config deploy/caddy/Caddyfile
```

## Secrets

Copy `.env.example` → `.env.local` for local dev. Deploy scripts upload `.env` to EC2 but **strip** `AWS_*` and `HOSTINGER_API` keys automatically.

Set `RESEND_API_KEY` before enabling the contact form in production.

## EC2 state

After provisioning, instance details are saved to `.ec2-instance.json` (gitignored).
