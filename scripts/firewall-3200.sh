#!/usr/bin/env bash
#
# Close :3200 to the internet, without cutting off Caddy.
#
# Why the port is open at all: the shared Caddy runs in a CONTAINER
# (pulse-prod-caddy-1, 172.18.0.2) and cannot reach the host's 127.0.0.1, so it
# proxies to the host's PUBLIC ip (161.97.172.146:3200). The app therefore has to
# bind 0.0.0.0, which leaves the raw, un-TLS'd app reachable from the internet.
#
# The fix is not "stop binding 0.0.0.0" — it's to let only the docker bridge and
# loopback in, and drop the rest.
#
# ufw is the right tool here, NOT raw iptables: ufw is installed and ACTIVE on
# this box, netfilter-persistent is NOT installed, and ufw rewrites the chains on
# reload — hand-written iptables rules would be silently clobbered and would not
# survive a reboot anyway.
#
# Docker note: ufw is famously bypassed for *published container ports* (docker
# writes its own FORWARD/DOCKER rules). That does not apply here — this app is a
# HOST process, so its traffic goes through INPUT, which ufw does govern.
#
# Run:  sudo bash /home/aytek/repo/bedo/scripts/firewall-3200.sh          (apply)
#       sudo bash /home/aytek/repo/bedo/scripts/firewall-3200.sh --dry-run
#
# Idempotent: safe to run twice. Only ever touches port 3200 — never :22, :80,
# :443, and never any other site's port.
set -uo pipefail

PORT=3200
SITE="https://bedirhandemirel.beyondkaira.com"
DOCKER_NETS="172.16.0.0/12"   # covers every docker bridge on this host
DRY=""
[ "${1:-}" = "--dry-run" ] && DRY="yes"

if [ "$(id -u)" -ne 0 ]; then
  echo "This needs root:  sudo bash $0"
  exit 1
fi

say() { printf '\n\033[1m%s\033[0m\n' "$*"; }

say "1. BEFORE"
ufw status verbose | sed 's/^/   /'

# Any pre-existing blanket allow for this port would sit ABOVE our deny (ufw is
# first-match-wins), making the deny dead. Remove those first.
say "2. Removing any blanket allow on :$PORT (so our deny isn't shadowed)"
if [ -z "$DRY" ]; then
  ufw --force delete allow "$PORT/tcp"  2>/dev/null | sed 's/^/   /' || true
  ufw --force delete allow "$PORT"      2>/dev/null | sed 's/^/   /' || true
else
  echo "   [dry-run] ufw delete allow $PORT/tcp"
fi

say "3. Allowing the traffic that MUST keep working"
echo "   - $DOCKER_NETS  -> :$PORT   (the Caddy container; this is the live site)"
echo "   - 127.0.0.1     -> :$PORT   (local health checks, scripts/serve.sh)"
if [ -z "$DRY" ]; then
  ufw allow from "$DOCKER_NETS" to any port "$PORT" proto tcp comment 'bedirhan: caddy container' | sed 's/^/   /'
  ufw allow from 127.0.0.1      to any port "$PORT" proto tcp comment 'bedirhan: loopback'        | sed 's/^/   /'
fi

say "4. Denying :$PORT from everywhere else (v4 + v6)"
if [ -z "$DRY" ]; then
  ufw deny "$PORT/tcp" comment 'bedirhan: no raw app from internet' | sed 's/^/   /'
fi

if [ -n "$DRY" ]; then
  say "DRY RUN — nothing changed."
  exit 0
fi

ufw reload >/dev/null 2>&1 || true

say "5. AFTER"
ufw status numbered | sed 's/^/   /'

say "6. VERIFY — the site must still be up"
sleep 2
loc=$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "http://127.0.0.1:$PORT/" || echo 000)
live=$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "$SITE/" || echo 000)
tr=$(curl -s -o /dev/null -w '%{http_code}' --max-time 20 "$SITE/tr" || echo 000)
printf '   loopback  :%s   -> %s\n' "$PORT" "$loc"
printf '   %s   -> %s   <-- THIS is the one that matters (Caddy -> app)\n' "$SITE" "$live"
printf '   %s/tr -> %s\n' "$SITE" "$tr"

echo
if [ "$live" = "200" ]; then
  echo "   ✅ The live site still serves. The raw port is now closed to the internet."
  echo "      Confirm from OFF this box:  curl --max-time 5 http://161.97.172.146:$PORT/"
  echo "      (should hang or refuse, while $SITE stays 200)"
else
  echo "   ❌ LIVE SITE IS $live — the firewall broke Caddy's path to the app."
  echo "      ROLL BACK NOW:"
  echo "        sudo ufw delete deny $PORT/tcp"
  echo "      then re-run this script with --dry-run and send me the output."
fi
