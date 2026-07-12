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

# Detach and RETURN. It must not `exec` the server: auto-deploy.sh calls this
# script and then health-checks the port, so a serve.sh that never returns would
# hang the deploy forever (and a timeout killing the process group would take the
# server down with it — which is exactly what happened once). setsid + nohup put
# the server in its own session, so it outlives both this script and cron.
setsid nohup ./node_modules/.bin/next start -p "$PORT" -H 0.0.0.0 \
  >>"$LOG" 2>&1 </dev/null &
disown 2>/dev/null || true

# Don't report success until the port is actually accepting connections.
for _ in $(seq 1 30); do
  if curl -fsS -o /dev/null --max-time 2 "http://127.0.0.1:${PORT}/"; then
    echo "$(date -Is) serve: up on :${PORT}" >>"$LOG"
    exit 0
  fi
  sleep 1
done

echo "$(date -Is) serve: FAILED — :${PORT} did not answer within 30s" >>"$LOG"
exit 1
