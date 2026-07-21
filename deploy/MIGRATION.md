# Migration runbook — shared Caddy → host nginx + private loopback

Move **https://bedirhandemirel.beyondkaira.com** off the shared, containerised
Caddy and onto **nginx running on the host**, with the app bound to the
**private loopback** instead of the public `0.0.0.0`. Wildcard TLS
(`*.beyondkaira.com`, DNS-01) terminates at nginx.

This is **additive and reversible**. Nothing in the Caddy-era setup is edited or
deleted; the live site keeps serving through every step until the single `:443`
cutover, which rolls back in seconds.

- 🤖 = already done and committed on branch `deploy/nginx-socket-migration` (this repo).
- 👤 = owner, on the box, needs `sudo`. **Out of scope for the agent.**

Live path on the box is **`/home/aytek/repo/bedo`** (`$REPO`) — the same path the
existing units use. (This branch was authored from a working checkout under
`…/depricated/bedo`; the committed host-path files all point at `$REPO`.)

---

## Why this migration (the security fix)

| | Caddy era (today) | After migration |
|---|---|---|
| Edge | shared `pulse-prod-caddy-1` **container** | **nginx on the host** |
| App bind | `next start -H 0.0.0.0` (**public**) | `next start -H 127.0.0.1` (**private**) |
| Why that bind | a container can't reach host `127.0.0.1`, so it proxies the host **public** IP → app must listen publicly | nginx is on the host, reaches loopback directly |
| `:3200` exposure | internet-reachable raw app; needs a **firewall** band-aid (`scripts/firewall-3200.sh`) | unreachable from the internet **by construction** |
| TLS | Caddy per-site auto-cert | one **wildcard** `*.beyondkaira.com` cert |

The port stays **3200** — only the bind interface narrows, to minimise change.

---

## What the agent already did (🤖, committed on this branch)

| File | Role |
|---|---|
| `deploy/nginx/bedirhandemirel.beyondkaira.com.conf` | the host-nginx server block (proxies `127.0.0.1:3200`, wildcard cert, HTTP→HTTPS, HSTS + security headers, replicates the Caddy routing: one `location /`) |
| `deploy/bedirhan-portfolio.nginx.service` | new systemd unit, identical to the old one **except** `ExecStart … -H 127.0.0.1` |
| `scripts/deployment.sh` | self-contained on-box build → restart → health-gated deploy, with `.next.bak` rollback |
| `.env.example` | the (non-secret) deploy knobs; this site has no secrets |

**Nothing existing was touched.** `deploy/bedirhan-portfolio.service` (the
`-H 0.0.0.0` unit), `deploy/Caddyfile.bedirhan.snippet`, `scripts/auto-deploy.sh`,
`scripts/serve.sh`, and `scripts/firewall-3200.sh` are all still there and still
describe the live setup, so rollback needs no un-deleting.

---

## Prerequisites (👤, one-time, already true for other sites)

1. **Wildcard cert** exists: `/etc/letsencrypt/live/beyondkaira.com/{fullchain,privkey}.pem`
   (certbot DNS-01). Confirm: `sudo test -f /etc/letsencrypt/live/beyondkaira.com/fullchain.pem && echo ok`
2. **nginx** installed on the host with the standard
   `sites-available/` + `sites-enabled/` layout, and `include
   /etc/nginx/sites-enabled/*;` inside its `http {}`.
3. **DNS**: `bedirhandemirel.beyondkaira.com` → `161.97.172.146`. With a wildcard
   cert an `A` record is all that's needed (no per-site ACME). Confirm:
   `dig @8.8.8.8 +short bedirhandemirel.beyondkaira.com` → `161.97.172.146`.

---

## Step 1 — 👤 Install the private-loopback systemd unit

This does **not** collide with Caddy yet: it binds the same `:3200`, so run
**one** `:3200` unit at a time. Stop the old process/unit first.

```bash
cd /home/aytek/repo/bedo

# If the app is currently the Caddy-era systemd unit:
sudo systemctl disable --now bedirhan-portfolio 2>/dev/null || true
# If it is the cron/nohup fallback (see docs/DEPLOYING.md), free :3200:
PID=$(ss -ltnp 'sport = :3200' | grep -oP 'pid=\K[0-9]+' | head -1)
[ -n "$PID" ] && kill -9 "$PID" || echo ':3200 already free'

# Install + start the private-loopback unit:
sudo cp deploy/bedirhan-portfolio.nginx.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now bedirhan-portfolio-nginx

# Confirm it owns :3200 on LOOPBACK ONLY (address should be 127.0.0.1:3200,
# NOT 0.0.0.0:3200):
ss -ltnp 'sport = :3200'
curl -fsSI http://127.0.0.1:3200/ | head -1        # expect HTTP/1.1 200 OK
```

If anything is wrong here, roll back immediately: `sudo systemctl disable --now
bedirhan-portfolio-nginx` and start the old unit / fallback again. The public
site is still on Caddy at this point, untouched.

## Step 2 — 👤 Install the nginx site (does NOT serve :443 yet)

Caddy still owns `:443` — nginx will fail to bind it while Caddy holds it, so at
this stage only validate the config; do not expect nginx to serve the site yet.

```bash
cd /home/aytek/repo/bedo
sudo cp deploy/nginx/bedirhandemirel.beyondkaira.com.conf \
        /etc/nginx/sites-available/bedirhandemirel.beyondkaira.com.conf
sudo ln -sfn ../sites-available/bedirhandemirel.beyondkaira.com.conf \
             /etc/nginx/sites-enabled/bedirhandemirel.beyondkaira.com.conf
sudo nginx -t          # MUST pass before you touch Caddy in step 3
```

`nginx -t` proving green is the go/no-go gate for the cutover.

## Step 3 — 👤 Cut `:443` over from Caddy to nginx (the reversible switch)

Both want `:443`. Free it on Caddy, then reload nginx. Keep both commands ready
so rollback is one line.

```bash
# 1) Remove bedo's block from the shared Caddy so Caddy stops answering for this
#    host. Do NOT restart the container — other sites live in it. Comment out or
#    delete ONLY the bedirhandemirel block in the authoritative config:
#      ~/repo/ams-pulse/deploy/config/Caddyfile.prod
#    then validate + reload (never restart):
sg docker -c 'docker exec pulse-prod-caddy-1 caddy validate --config /etc/caddy/Caddyfile'
sg docker -c 'docker exec pulse-prod-caddy-1 caddy reload   --config /etc/caddy/Caddyfile'

# 2) Now nginx can bind :443 for this host. Reload it:
sudo systemctl reload nginx

# 3) Verify end to end (via nginx now):
curl -I https://bedirhandemirel.beyondkaira.com/                 # expect HTTP/2 200
curl -s https://bedirhandemirel.beyondkaira.com/ | grep -c 'Bedirhan Demirel'   # expect >= 1
curl -sI https://bedirhandemirel.beyondkaira.com/ | grep -i strict-transport    # HSTS present
```

**Rollback (seconds):** put the `bedirhandemirel` block back into
`Caddyfile.prod`, `caddy validate` + `caddy reload`; the shared Caddy answers
`:443` again. Optionally `sudo rm /etc/nginx/sites-enabled/bedirhandemirel.beyondkaira.com.conf
&& sudo systemctl reload nginx` so nginx stops trying to serve the host. The app
on `127.0.0.1:3200` is fine either way — Caddy reaching it needs the app back on
`-H 0.0.0.0` (start the old unit) since the container can't use loopback.

## Step 4 — 👤 Retire the public-exposure band-aids (optional, after soak)

Once nginx is serving and stable, the app is private (`127.0.0.1`), so the
Caddy-era public-exposure workarounds are moot:

- The `:3200` firewall (`scripts/firewall-3200.sh`) is no longer load-bearing —
  loopback was never internet-reachable. You may leave it (harmless) or remove
  its DROP rule.
- Disable the cron poller if you don't want two deploy paths:
  `crontab -e` and remove the `*/5 … scripts/auto-deploy.sh` line. Keep the
  `@reboot … serve.sh` line **only** if you are NOT using the systemd unit —
  with `bedirhan-portfolio-nginx` enabled, systemd handles boot and `serve.sh`
  would double-bind `:3200`. Prefer the unit; drop the `@reboot` line.

Leave these until after the cutover has soaked — they are additive to remove.

---

## Deploying content updates after the migration

Use the committed, self-contained script — it builds inside a stop window,
restarts the unit, and **gates on a real body marker fetched from the public
url**, rolling the build back if the marker never appears.

```bash
cd /home/aytek/repo/bedo

# Dry run first (changes nothing; probes the health url once):
./scripts/deployment.sh --check

# Deploy the current checkout (pull first with DEPLOY_PULL=1 to mirror origin/main):
DEPLOY_PULL=1 ./scripts/deployment.sh
```

Because the default `STOP_CMD`/`START_CMD` use `sudo systemctl`, run it as the
owner (or grant a scoped sudoers rule for those two unit actions).

**Rehearse the app side without nginx** (before or independent of the `:443`
cutover) by pointing the gate at the loopback the unit binds:

```bash
HEALTH_URL=http://127.0.0.1:3200/ HEALTH_EXPECT='Bedirhan Demirel' \
  ./scripts/deployment.sh
```

### Health signal

`deployment.sh` asserts the response is `200` **and** its body contains
`Bedirhan Demirel` — the site name baked into every page's `<title>`/OpenGraph
from `lib/site.ts`. A 200 error/placeholder page therefore does **not** pass,
and a failing build is rolled back to the previous `.next`.

---

## Environment / secrets

**None.** Static site, no env vars, no database, no API keys. `.env.example`
documents only the optional, non-secret deploy knobs; `.env` stays gitignored.
Nothing in this migration introduces a secret.
