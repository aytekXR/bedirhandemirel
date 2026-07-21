#!/usr/bin/env bash
# =============================================================================
# deployment.sh — on-box build -> restart -> health deploy for the Bedirhan
# portfolio in the nginx + private-loopback model.
#
# WHAT THIS IS (and what it replaces)
# -----------------------------------
# scripts/auto-deploy.sh is the Caddy-era cron poller: it watches origin/main
# and republishes on the 0.0.0.0:3200 nohup/systemd process behind the shared
# containerised Caddy. THIS script is the migrated-topology deploy: the app runs
# under deploy/bedirhan-portfolio.nginx.service bound to PRIVATE 127.0.0.1:3200,
# fronted by nginx on the host. It builds the checkout, restarts the unit, and
# GATES on a real health signal fetched from the PUBLIC url — rolling the build
# back if that signal never appears.
#
# SELF-CONTAINED. No bin/repo, no repo_cli, no blueprint health-check.sh. The
# health gate is this file's own bounded curl loop (below), and it asserts a
# real marker in the response BODY ("Bedirhan Demirel", the site name baked into
# every page's <title>/OpenGraph from lib/site.ts) — not merely that the server
# answered. A 200 with an error page would NOT pass.
#
# THE `set -e` + ROLLBACK DISCIPLINE (the lesson from yanki's deploy.sh)
# ---------------------------------------------------------------------
# Under `set -euo pipefail` a bare failing command exits the script, so a
# rollback written as `step; if [ $? -ne 0 ]; then rollback; fi` is DEAD CODE —
# the script has already exited. Every failure path here is therefore
# `if ! <step>; then rollback; exit 1; fi`, because a command used as an `if`
# condition is exempt from `set -e`. Unidiomatic, and the only correct form.
#
# ROLLBACK POINT: the current .next is copied to .next.bak before the build. If
# the build, the restart, or the health gate fails, .next.bak is restored, the
# app is restarted on the OLD build, and its health is re-checked. A stateless
# static site — nothing else to snapshot.
#
# THE ORDER
#   1. preflight  tools, repo sanity, print the plan  (--check stops here)
#   2. sync       optional: git fetch + hard-reset to origin/<branch>  (DEPLOY_PULL=1)
#   3. snapshot   copy .next -> .next.bak  (the rollback point)
#   4. build      stop the app (no build under a live server), npm ci if needed,
#                 npm run build  — failure restores + restarts the old build
#   5. restart    start the app on the new build
#   6. health     bounded curl loop vs the PUBLIC url asserting the body marker;
#                 failure at 5 or 6 rolls back to the old .next
#
# CONFIG (environment; all have safe defaults, none are secret):
#   DEPLOY_PULL         "1" to git fetch + hard-reset to origin/<branch> first
#                       (mirrors auto-deploy.sh). Default: build the tree as-is.
#   DEPLOY_BRANCH       branch to pull when DEPLOY_PULL=1. Default: main
#   STOP_CMD            command that stops the app before the build.
#                       Default: sudo systemctl stop bedirhan-portfolio-nginx
#   START_CMD           command that starts the app after the build.
#                       Default: sudo systemctl start bedirhan-portfolio-nginx
#   HEALTH_URL          url the health gate polls.
#                       Default: https://bedirhandemirel.beyondkaira.com/
#   HEALTH_EXPECT       literal string that MUST appear in the body.
#                       Default: Bedirhan Demirel
#   HEALTH_TIMEOUT      seconds to keep polling before failing. Default: 90
#   HEALTH_INTERVAL     seconds between polls. Default: 3
#   INSTALL_DEPS        auto|always|never — npm ci policy. Default: auto
#                       (ci only when node_modules is missing or the lockfile moved)
#
# REHEARSAL WITHOUT nginx (prove the app side before the :443 cutover): point the
# gate at the loopback the unit binds —
#   HEALTH_URL=http://127.0.0.1:3200/ HEALTH_EXPECT='Bedirhan Demirel' \
#     scripts/deployment.sh
#
# EXIT CODES: 0 deployed and healthy · 1 failed (rolled back where possible)
#             2 bad usage
# =============================================================================
set -euo pipefail

# Resolve the repo root from this script's location, so it works from any cwd
# and from any checkout path (the live tree is /home/aytek/repo/bedo).
ROOT="$(cd -P "$(dirname "${BASH_SOURCE[0]}")/.." && pwd)"
cd "$ROOT"

CHECK_ONLY=0
FORCE_INSTALL=0

usage() {
  cat <<'USAGE'
usage: scripts/deployment.sh [--check]

  --check   run every preflight assertion, print the full plan (branch, stop/
            start commands, health url + expected marker) and probe the health
            url ONCE, then change NOTHING — no pull, no build, no restart.
            Run this first.

Configuration is read from the environment (see the header of this file).
USAGE
}

while [ $# -gt 0 ]; do
  case "$1" in
    --check | --dry-run) CHECK_ONLY=1 ;;
    -h | --help) usage; exit 0 ;;
    *) printf 'deployment: unknown argument %s\n' "$1" >&2; usage >&2; exit 2 ;;
  esac
  shift
done

say()  { printf '\n== %s\n' "$1"; }
info() { printf '   %s\n' "$1"; }
oops() { printf 'deployment: %s\n' "$1" >&2; }

DEPLOY_PULL="${DEPLOY_PULL:-0}"
DEPLOY_BRANCH="${DEPLOY_BRANCH:-main}"
STOP_CMD="${STOP_CMD:-sudo systemctl stop bedirhan-portfolio-nginx}"
START_CMD="${START_CMD:-sudo systemctl start bedirhan-portfolio-nginx}"
HEALTH_URL="${HEALTH_URL:-https://bedirhandemirel.beyondkaira.com/}"
HEALTH_EXPECT="${HEALTH_EXPECT:-Bedirhan Demirel}"
HEALTH_TIMEOUT="${HEALTH_TIMEOUT:-90}"
HEALTH_INTERVAL="${HEALTH_INTERVAL:-3}"
INSTALL_DEPS="${INSTALL_DEPS:-auto}"

BACKUP="$ROOT/.next.bak"

# nvm node is not on a bare PATH (cron / scoped sudo); prepend the user's bin dir
# so `next` and `npm` resolve exactly as the systemd unit arranges.
export PATH="/home/aytek/.local/bin:$PATH"

# ---------------------------------------------------------------------------
# health_check <url> <expect> — bounded poll asserting a REAL body marker.
# Returns 0 only when the body contains <expect> within HEALTH_TIMEOUT seconds;
# a 200 that does not contain the marker (an error/placeholder page) fails.
# ---------------------------------------------------------------------------
health_check() {
  local url="$1" expect="$2" deadline body code
  deadline=$(( $(date +%s) + HEALTH_TIMEOUT ))
  while [ "$(date +%s)" -lt "$deadline" ]; do
    code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "$url" 2>/dev/null || echo 000)"
    body="$(curl -s --max-time 10 "$url" 2>/dev/null || true)"
    if [ "$code" = "200" ] && printf '%s' "$body" | grep -qF -- "$expect"; then
      info "health: 200 and body contains '$expect' <- $url"
      return 0
    fi
    sleep "$HEALTH_INTERVAL"
  done
  oops "health: '$url' never returned 200 with '$expect' in ${HEALTH_TIMEOUT}s (last code: ${code:-none})"
  return 1
}

# ---------------------------------------------------------------------------
# rollback — restore the previous .next, restart the app, re-check health.
# Defined BEFORE the first step that can invoke it. Only ever called from inside
# an `if !`. Returns non-zero if the rollback itself does not come back healthy.
# ---------------------------------------------------------------------------
rollback() {
  oops "rolling back to the previous build"
  if [ -d "$BACKUP" ]; then
    rm -rf "$ROOT/.next"
    if ! mv "$BACKUP" "$ROOT/.next"; then
      oops "ROLLBACK FAILED to restore .next from .next.bak. Manual intervention required."
      return 1
    fi
  else
    oops "no .next.bak snapshot to restore — restarting whatever .next is present"
  fi
  if ! bash -c "$START_CMD"; then
    oops "ROLLBACK: START_CMD failed. The app may be down. Manual intervention required."
    return 1
  fi
  if ! health_check "$HEALTH_URL" "$HEALTH_EXPECT"; then
    oops "ROLLBACK: restarted the old build but it is NOT healthy. Manual intervention required."
    return 1
  fi
  oops "rollback complete — the previous build is live and healthy"
  return 0
}

# ---------------------------------------------------------------------------
# 1. Preflight
# ---------------------------------------------------------------------------
say "1/6 preflight"
for tool in git curl npm node; do
  command -v "$tool" >/dev/null 2>&1 || { oops "$tool is not on PATH"; exit 1; }
done
git rev-parse --git-dir >/dev/null 2>&1 || { oops "not a git checkout: $ROOT"; exit 1; }
[ -f "$ROOT/package.json" ] || { oops "no package.json in $ROOT — wrong repo?"; exit 1; }

info "repo          : $ROOT"
info "pull          : $([ "$DEPLOY_PULL" = "1" ] && echo "yes (hard-reset to origin/$DEPLOY_BRANCH)" || echo 'no (build the tree as-is)')"
info "stop          : $STOP_CMD"
info "start         : $START_CMD"
info "health url    : $HEALTH_URL"
info "health marker : $HEALTH_EXPECT"
info "current HEAD  : $(git rev-parse --short HEAD 2>/dev/null || echo unknown)"

if [ "$CHECK_ONLY" -eq 1 ]; then
  say "health probe (one shot — the site as it stands now)"
  code="$(curl -s -o /dev/null -w '%{http_code}' --max-time 10 "$HEALTH_URL" 2>/dev/null || echo 000)"
  body="$(curl -s --max-time 10 "$HEALTH_URL" 2>/dev/null || true)"
  if [ "$code" = "200" ] && printf '%s' "$body" | grep -qF -- "$HEALTH_EXPECT"; then
    info "OK: $HEALTH_URL -> 200 and body contains '$HEALTH_EXPECT'"
  else
    info "NOTE: $HEALTH_URL -> ${code} (marker present: $(printf '%s' "$body" | grep -qF -- "$HEALTH_EXPECT" && echo yes || echo no))"
    info "  (fine before the nginx cutover — the public url may still be on Caddy, or DNS not yet pointed)"
  fi
  printf '\ndeployment --check: preflight passed. NOTHING was changed.\n'
  exit 0
fi

# ---------------------------------------------------------------------------
# 2. Sync (optional)
# ---------------------------------------------------------------------------
say "2/6 sync"
if [ "$DEPLOY_PULL" = "1" ]; then
  if ! git fetch --quiet origin "$DEPLOY_BRANCH"; then
    oops "git fetch origin $DEPLOY_BRANCH failed. Nothing changed."
    exit 1
  fi
  # Hard reset: this checkout is a mirror of origin, never a place to edit.
  if ! git reset --quiet --hard "origin/$DEPLOY_BRANCH"; then
    oops "git reset to origin/$DEPLOY_BRANCH failed. Nothing changed."
    exit 1
  fi
  info "synced to $(git rev-parse --short HEAD) on origin/$DEPLOY_BRANCH"
else
  info "skipped (DEPLOY_PULL != 1) — deploying the working tree at $(git rev-parse --short HEAD)"
fi

# ---------------------------------------------------------------------------
# 3. Snapshot the rollback point
# ---------------------------------------------------------------------------
say "3/6 snapshot"
rm -rf "$BACKUP"
if [ -d "$ROOT/.next" ]; then
  if ! cp -a "$ROOT/.next" "$BACKUP"; then
    oops "could not snapshot .next -> .next.bak. Refusing to build without a rollback point."
    exit 1
  fi
  info "snapshot: .next -> .next.bak"
else
  info "no existing .next to snapshot (first build) — a failed build cannot roll back"
fi

# ---------------------------------------------------------------------------
# 4. Build (inside a stop window — next build rewrites .next in place)
# ---------------------------------------------------------------------------
say "4/6 build"
# Stop first: a running `next start` would serve half-replaced chunks mid-build.
if ! bash -c "$STOP_CMD"; then
  oops "STOP_CMD failed — will not build underneath a possibly-live server."
  exit 1
fi

need_install=0
case "$INSTALL_DEPS" in
  always) need_install=1 ;;
  never)  need_install=0 ;;
  auto)
    if [ ! -d "$ROOT/node_modules" ]; then
      need_install=1
    elif [ "$ROOT/package-lock.json" -nt "$ROOT/node_modules/.package-lock.json" ]; then
      need_install=1
    fi
    ;;
  *) oops "INSTALL_DEPS must be auto|always|never (got '$INSTALL_DEPS')"; exit 1 ;;
esac

if [ "$need_install" -eq 1 ]; then
  info "npm ci (deps missing or lockfile moved)"
  if ! npm ci; then
    oops "npm ci failed — restoring the previous build."
    if rollback; then oops "the previous build is serving again."; fi
    exit 1
  fi
fi

if ! npm run build; then
  oops "npm run build FAILED — restoring the previous build."
  if rollback; then oops "the previous build is serving again."; fi
  exit 1
fi
info "build ok at $(git rev-parse --short HEAD)"

# ---------------------------------------------------------------------------
# 5. Restart on the new build
# ---------------------------------------------------------------------------
say "5/6 restart"
if ! bash -c "$START_CMD"; then
  oops "START_CMD failed after the build."
  if rollback; then oops "rolled back to the previous build."; fi
  exit 1
fi
info "started: $START_CMD"

# ---------------------------------------------------------------------------
# 6. Health gate (against the PUBLIC url, real body marker)
# ---------------------------------------------------------------------------
say "6/6 health"
if ! health_check "$HEALTH_URL" "$HEALTH_EXPECT"; then
  oops "the new build is not healthy."
  if rollback; then oops "rolled back to the previous build."; fi
  exit 1
fi

# Success — the new build is live and healthy; drop the rollback snapshot.
rm -rf "$BACKUP"
printf '\ndeployment: live and healthy at %s (%s)\n' "$HEALTH_URL" "$(git rev-parse --short HEAD)"
