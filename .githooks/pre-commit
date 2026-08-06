#!/usr/bin/env bash
# Blocks env files and secret-shaped strings from ever being committed.
# Install: git config core.hooksPath .githooks
set -euo pipefail

staged=$(git diff --cached --name-only --diff-filter=ACM)
[[ -z "$staged" ]] && exit 0

# 1. Never commit real env files (.env.example is the only allowed one).
bad_files=$(echo "$staged" | grep -E '(^|/)\.env($|\.)' | grep -v '\.env\.example$' || true)
if [[ -n "$bad_files" ]]; then
  echo "BLOCKED: refusing to commit env file(s):" >&2
  echo "$bad_files" >&2
  exit 1
fi

# 2. Never commit keys or credential-shaped strings.
if git diff --cached -U0 | grep -nE '^\+.*(AKIA[0-9A-Z]{16}|ASIA[0-9A-Z]{16}|-----BEGIN [A-Z ]*PRIVATE KEY|re_[A-Za-z0-9]{20,}|glpat-[A-Za-z0-9_-]{20,}|ghp_[A-Za-z0-9]{30,})' >/dev/null; then
  echo "BLOCKED: a credential-shaped string is in the staged diff." >&2
  exit 1
fi

exit 0
