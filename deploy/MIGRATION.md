# Migration record — shared Caddy → host nginx + private loopback (COMPLETED)

> **Status: DONE.** **https://bedirhandemirel.beyondkaira.com** now serves
> through **nginx on the host**, with the app supervised by systemd unit
> **`bedirhan-portfolio-nginx`** bound to **`127.0.0.1:3200`**. The Caddy-era
> artifacts this runbook once preserved for rollback have been **deleted from
> the repo** (see "What was retired" below), and the shared Caddy no longer
> fronts this site. For day-to-day operations use `deploy/INSTALL.md`; this
> file is the record of why the topology changed and what it changed from.

Live checkout on the box: **`/home/aytek/repo/depricated/bedo`** (`$REPO`).

---

## Why this migration (the security fix)

| | Caddy era (before) | Now |
|---|---|---|
| Edge | shared `pulse-prod-caddy-1` **container** | **nginx on the host** |
| App bind | `next start -H 0.0.0.0` (**public**) | `next start -H 127.0.0.1` (**private**) |
| Why that bind | a container can't reach host `127.0.0.1`, so it proxied the host **public** IP → app had to listen publicly | nginx is on the host, reaches loopback directly |
| `:3200` exposure | internet-reachable raw app; needed a **firewall** band-aid | unreachable from the internet **by construction** |
| TLS | Caddy per-site auto-cert | one SAN cert for `beyondkaira.com` covering the subdomain (certbot HTTP-01, auto-renewing) |
| Supervision | cron `@reboot` + nohup launcher, cron poller | systemd (`Restart=on-failure`, `enable`d for boot) |

The port stayed **3200** — only the bind interface narrowed, to minimise change.

## What now runs it (all committed, path-exact for this host)

| File | Role |
|---|---|
| `deploy/nginx/bedirhandemirel.beyondkaira.com.conf` | the host-nginx server block (proxies `127.0.0.1:3200`, TLS, ACME carve-out on `:80`, HTTP→HTTPS, HSTS + security headers) — identical to the installed `/etc/nginx/sites-available/` copy |
| `deploy/bedirhan-portfolio-nginx.service` | the systemd unit (`-H 127.0.0.1`, nvm PATH fix, hardened) — `sudo cp` reproduces `/etc/systemd/system/bedirhan-portfolio-nginx.service` |
| `scripts/deployment.sh` | self-contained on-box build → restart → health-gated deploy, with `.next.bak` rollback |

## What was retired (deleted from the repo after the cutover soaked)

- `deploy/Caddyfile.bedirhan.snippet` — the shared-Caddy site block
- `deploy/bedirhan-portfolio.service` — the `-H 0.0.0.0` Caddy-era unit (its
  `Conflicts=` guard in the nginx unit went with it)
- `scripts/serve.sh` — the cron `@reboot` nohup launcher
- `scripts/auto-deploy.sh` — the cron pull-and-publish poller
- `scripts/firewall-3200.sh` — the ufw band-aid for the public `0.0.0.0` bind

They remain in git history if archaeology is ever needed. Note for the
operator: any leftover user-crontab lines pointing at the old
`/home/aytek/repo/bedo/scripts/…` paths are dead (the path no longer exists)
and can be removed with `crontab -e`.

---

## Deploying content updates (current procedure)

```bash
cd /home/aytek/repo/depricated/bedo
./scripts/deployment.sh --check          # dry run, changes nothing
DEPLOY_PULL=1 ./scripts/deployment.sh    # mirror origin/main, then deploy
```

The script builds inside a stop window, restarts the unit, and **gates on a
real body marker fetched from the public url** (`200` **and** the body contains
`Bedirhan Demirel`, baked into every page from `lib/site.ts`), rolling the
build back to the previous `.next` if the marker never appears. Because the
default `STOP_CMD`/`START_CMD` use `sudo systemctl`, run it as the owner (or
grant a scoped sudoers rule for those two unit actions).

Rehearse the app side without touching nginx by pointing the gate at loopback:

```bash
HEALTH_URL=http://127.0.0.1:3200/ HEALTH_EXPECT='Bedirhan Demirel' \
  ./scripts/deployment.sh
```

## Environment / secrets

**None.** Static site, no env vars, no database, no API keys. `.env.example`
documents only the optional, non-secret deploy knobs; `.env` stays gitignored.
