#!/usr/bin/env bash
set -euo pipefail

ENV_FILE="${OPENCLAW_PERSONAL_ENV:-$HOME/.openclaw/personal.env}"

if [[ ! -f "$ENV_FILE" ]]; then
  echo "Missing env file: $ENV_FILE" >&2
  echo "Copy examples/personal-openclaw/personal.env.example to that path first." >&2
  exit 1
fi

set -a
# shellcheck disable=SC1090
source "$ENV_FILE"
set +a

: "${ANTHROPIC_API_KEY:?Set ANTHROPIC_API_KEY in $ENV_FILE}"
: "${TELEGRAM_BOT_TOKEN:?Set TELEGRAM_BOT_TOKEN in $ENV_FILE}"
: "${OPENCLAW_GATEWAY_TOKEN:?Set OPENCLAW_GATEWAY_TOKEN in $ENV_FILE}"

SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
REPO_ROOT="$(cd "$SCRIPT_DIR/../.." && pwd)"

cd "$REPO_ROOT"
exec pnpm openclaw gateway "$@"
