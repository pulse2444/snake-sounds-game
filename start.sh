#!/usr/bin/env bash
set -euo pipefail

DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"
PORT="${PORT:-8765}"
URL="http://localhost:${PORT}"

if ! curl -fsS -m 1 "$URL" >/dev/null 2>&1; then
  nohup node "$DIR/server.mjs" >/tmp/snake-sounds-server.log 2>&1 &
  for _ in $(seq 1 20); do
    if curl -fsS -m 1 "$URL" >/dev/null 2>&1; then
      break
    fi
    sleep 0.2
  done
fi

if command -v chromium >/dev/null 2>&1; then
  exec chromium --app="$URL" >/dev/null 2>&1 &
elif command -v xdg-open >/dev/null 2>&1; then
  exec xdg-open "$URL" >/dev/null 2>&1 &
else
  echo "Open $URL in your browser!"
fi
