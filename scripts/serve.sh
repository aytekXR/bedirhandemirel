#!/usr/bin/env bash
# Bedirhan portfolio — host-process launcher (no systemd/sudo on this box).
# Started at boot from the user crontab (@reboot) and runnable by hand.
# Serves the production build on :3200; the shared Caddy (pulse-prod-caddy-1)
# reverse-proxies bedirhandemirel.beyondkaira.com -> host:3200.
#
# Same pattern as ~/brier-web-start.sh, which this box already relies on.
set -u

REPO="/home/aytek/repo/bedo"
PORT=3200
LOG="$REPO/prod.log"

# cron gives a bare PATH; node lives under ~/.local/bin on this host.
export PATH="/home/aytek/.local/bin:/usr/local/bin:/usr/bin:/bin"

cd "$REPO" || exit 1

# Idempotent: do nothing if something already listens on :3200.
if ss -ltn 2>/dev/null | grep -q ":${PORT} "; then
  echo "$(date -Is) serve: :${PORT} already in use, not starting" >>"$LOG"
  exit 0
fi

if [ ! -d "$REPO/.next" ]; then
  echo "$(date -Is) serve: no .next build present — run 'npm run build' first" >>"$LOG"
  exit 1
fi

echo "$(date -Is) serve: starting on :${PORT}" >>"$LOG"
exec setsid ./node_modules/.bin/next start -p "$PORT" -H 0.0.0.0 \
  >>"$LOG" 2>&1 </dev/null
