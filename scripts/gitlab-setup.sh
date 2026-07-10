#!/usr/bin/env bash
# Create private GitLab repo and push Fincera (requires: glab auth login)
set -euo pipefail

ROOT="$(cd "$(dirname "$0")/.." && pwd)"
cd "$ROOT"
export PATH="$HOME/.local/bin:$PATH"

REPO_NAME="${1:-fincera}"

if ! glab auth status 2>&1 | grep -q "✓.*gitlab.com.*logged in\|✓ Logged in to gitlab.com"; then
  if ! glab api user &>/dev/null; then
    echo "Not logged in. Run:"
    echo "  glab auth login --hostname gitlab.com --device --git-protocol https"
    exit 1
  fi
fi

USER=$(glab api user --template '{{.username}}')
echo "→ GitLab user: $USER"

if glab repo view "$USER/$REPO_NAME" &>/dev/null; then
  echo "→ Repo $USER/$REPO_NAME already exists"
else
  echo "→ Creating private repo $USER/$REPO_NAME..."
  glab repo create "$REPO_NAME" --private --description "Fincera accounting marketing site"
fi

GITLAB_URL="https://gitlab.com/$USER/$REPO_NAME.git"

if git remote get-url gitlab &>/dev/null; then
  git remote set-url gitlab "$GITLAB_URL"
else
  git remote add gitlab "$GITLAB_URL"
fi

echo "→ Pushing main to gitlab..."
git push -u gitlab main

echo ""
echo "✓ GitLab repo ready: https://gitlab.com/$USER/$REPO_NAME"
echo "  Remote: gitlab → $GITLAB_URL"
