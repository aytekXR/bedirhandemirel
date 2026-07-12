#!/usr/bin/env bash
#
# Bedirhan portfolio — pull-and-publish.
#
# Run from the user crontab every few minutes. It asks GitHub whether main has
# moved; if it hasn't, it exits in well under a second and does nothing. If it
# has, it pulls, reinstalls, rebuilds, and restarts the site on :3200.
#
# That is what lets Bedirhan publish from github.com in his browser — he commits
# a project folder there, this script notices and republishes. No SSH, no sudo.
#
# Safety rules this script obeys, because other people's sites live on this box:
#
#   * It NEVER pkills by process name. Six next-server processes run on this
#     host (brier and friends); `pkill -f next` would take them all down. It
#     finds the PID listening on :3200 and refuses to touch it unless that
#     process's working directory is this repo.
#   * It never touches Caddy, Docker, or any other project's files.
#   * A failed build does not take the site down: the previous .next is restored
#     and the old build is served again.
#   * flock means two overlapping cron ticks can't both deploy.
#
# Manual run:  ~/repo/bedo/scripts/auto-deploy.sh          (deploy if changed)
#              ~/repo/bedo/scripts/auto-deploy.sh --force  (deploy regardless)
set -uo pipefail

REPO="/home/aytek/repo/bedo"
# Overridable only so the failure path can be rehearsed against a throwaway
# branch (see docs/DEPLOYING.md). Production always tracks main.
BRANCH="${DEPLOY_BRANCH:-main}"
PORT=3200
LOG="$REPO/deploy.log"
LOCK="$REPO/.deploy.lock"

export PATH="/home/aytek/.local/bin:/usr/local/bin:/usr/bin:/bin"

log() { echo "$(date -Is) $*" >>"$LOG"; }

cd "$REPO" || exit 1

# One deploy at a time. A cron tick that lands mid-deploy just leaves.
#
# Every serve.sh call below passes 9>&- to close this descriptor for the child.
# Without it the next-server we launch INHERITS fd 9, holds the flock for its
# entire life, and every later deploy exits right here — silently, forever.
# (That bug shipped once and killed auto-deploy after the first run.)
exec 9>"$LOCK"
if ! flock -n 9; then
  # Say so out loud. A silently-skipped deploy is exactly how the fd-9 leak stayed
  # invisible: a stuck lock and "nothing to do" both looked like a clean exit 0.
  log "deploy: skipped, the lock is held (pid $(fuser "$LOCK" 2>/dev/null | tr -d ' '))"
  exit 0
fi

# Dead-man's switch. Between stop_app and the restart there is a window where
# nothing is serving; if the script dies in it (SIGTERM, a timeout, an unhandled
# error) the site would stay dark. Whatever happens, if we're leaving and :3200
# is silent, bring it back up.
revive() {
  if ! ss -ltn 2>/dev/null | grep -q ":${PORT} "; then
    log "deploy: exiting with :${PORT} down — restarting the site"
    "$REPO/scripts/serve.sh" 9>&- || log "deploy: revive FAILED"
  fi
}
trap revive EXIT INT TERM

FORCE="${1:-}"

# ── 1. Has anything changed? ────────────────────────────────────────────────
git fetch --quiet origin "$BRANCH" || { log "deploy: git fetch failed"; exit 1; }
LOCAL="$(git rev-parse HEAD)"
REMOTE="$(git rev-parse "origin/$BRANCH")"

if [ "$LOCAL" = "$REMOTE" ] && [ "$FORCE" != "--force" ]; then
  exit 0   # nothing to do; the common case, silent by design
fi

log "deploy: ${LOCAL:0:7} -> ${REMOTE:0:7}"

# ── 2. Take the new code ────────────────────────────────────────────────────
# Hard reset, not merge: this checkout is a mirror of GitHub, never a place to
# edit. Anything committed only here would be discarded — so don't edit here.
git reset --quiet --hard "origin/$BRANCH" || { log "deploy: reset failed"; exit 1; }

npm ci --silent || { log "deploy: npm ci failed — site left untouched"; exit 1; }

# ── 3. Build, with the current build kept as a fallback ─────────────────────
rm -rf "$REPO/.next.bak"
[ -d "$REPO/.next" ] && cp -a "$REPO/.next" "$REPO/.next.bak"

# Stop the app before building: `next build` rewrites .next in place, and a
# running server would serve half-replaced chunks. Downtime is the build (~40s).
stop_app() {
  local pid
  pid="$(ss -ltnp "sport = :${PORT}" 2>/dev/null | grep -oP 'pid=\K[0-9]+' | head -1)"
  [ -z "$pid" ] && return 0

  # Only ever kill OUR process. If :3200 belongs to something else, bail out
  # loudly rather than shooting a stranger.
  local cwd
  cwd="$(readlink -f "/proc/$pid/cwd" 2>/dev/null || true)"
  if [ "$cwd" != "$REPO" ]; then
    log "deploy: ABORT — pid $pid on :${PORT} has cwd '$cwd', not $REPO"
    return 1
  fi
  kill "$pid" 2>/dev/null
  for _ in $(seq 1 20); do
    ss -ltn 2>/dev/null | grep -q ":${PORT} " || return 0
    sleep 0.5
  done
  kill -9 "$pid" 2>/dev/null
  return 0
}

stop_app || exit 1

if npm run build >>"$LOG" 2>&1; then
  log "deploy: build ok"
  rm -rf "$REPO/.next.bak"
else
  log "deploy: BUILD FAILED — restoring the previous build"
  if [ -d "$REPO/.next.bak" ]; then
    rm -rf "$REPO/.next"
    mv "$REPO/.next.bak" "$REPO/.next"
  fi
  # serve.sh waits for :3200 to answer before returning, so reaching the next
  # line means the old build really is back up.
  "$REPO/scripts/serve.sh" 9>&- && log "deploy: old build is serving again on :${PORT}"
  exit 1
fi

# ── 4. Back up ──────────────────────────────────────────────────────────────
if "$REPO/scripts/serve.sh" 9>&-; then
  log "deploy: live on :${PORT} at $(git rev-parse --short HEAD)"
  exit 0
fi

log "deploy: WARNING — new build started but :${PORT} never answered"
exit 1
