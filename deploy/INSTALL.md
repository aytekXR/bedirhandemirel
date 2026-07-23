# Bedirhan Demirel portfolio — production deploy runbook (this host)

Host-specific install steps for **https://bedirhandemirel.beyondkaira.com** in
its production topology: **host nginx (TLS) → 127.0.0.1:3200 → `next start`
under systemd**. Static Next.js site — **no env vars, no database, no
secrets**; the public URL is hardcoded in `lib/site.ts` and baked in at build
time.

> The Caddy-era setup (shared containerised Caddy fronting a `-H 0.0.0.0` bind,
> cron/nohup launchers, a `:3200` firewall band-aid) is **retired and its files
> deleted**. This file describes the only supported topology.

## This host (read first)

- **This box *is* the VPS.** `161.97.172.146` = the target of
  `bedirhandemirel.beyondkaira.com`. OS user **`aytek`**; live checkout at
  **`/home/aytek/repo/depricated/bedo`** (`$REPO`).
- **The agent has no sudo.** Every `sudo` / `systemctl` step below is marked
  **👤 owner**.
- **TLS terminates at nginx on the host.** The site's server block is committed
  at `deploy/nginx/bedirhandemirel.beyondkaira.com.conf` and installed under
  `/etc/nginx/sites-available/` (+ symlink in `sites-enabled/`). The cert is
  the SAN certificate at `/etc/letsencrypt/live/beyondkaira.com/` (certbot,
  HTTP-01, auto-renewing; the `:80` server serves the ACME challenge).
- **Port 3200** is this site's app port, bound to **`127.0.0.1` only** — it is
  not reachable from the internet, so no firewall rule is needed.
- **`node` is nvm** (`/home/aytek/.local/bin/node` → `~/.nvm/…`) and is **not**
  on systemd's default `PATH`. `deploy/bedirhan-portfolio-nginx.service`
  prepends it via `Environment=PATH=…` — do not remove that line or the unit
  won't start.
- **Do NOT run `npm run build` while the live `next start` is serving.** It
  rebuilds `.next` underneath the running server and can break it with
  chunk-mismatch 500s. `scripts/deployment.sh` handles the stop window for you.

---

## 1. 👤 DNS

`bedirhandemirel.beyondkaira.com` → `161.97.172.146` (an `A` record; already
set). Verify:

```bash
dig @8.8.8.8 +short bedirhandemirel.beyondkaira.com   # expect: 161.97.172.146
```

## 2. 👤 Install the systemd unit

The committed unit is path-exact for this host — `sudo cp` reproduces
production:

```bash
cd /home/aytek/repo/depricated/bedo
sudo cp deploy/bedirhan-portfolio-nginx.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now bedirhan-portfolio-nginx

# Confirm it owns :3200 on LOOPBACK ONLY (127.0.0.1:3200, NOT 0.0.0.0:3200):
ss -ltnp 'sport = :3200'
curl -fsSI http://127.0.0.1:3200/ | head -1        # expect HTTP/1.1 200 OK
```

## 3. 👤 Install the nginx site

```bash
cd /home/aytek/repo/depricated/bedo
sudo cp deploy/nginx/bedirhandemirel.beyondkaira.com.conf \
        /etc/nginx/sites-available/bedirhandemirel.beyondkaira.com.conf
sudo ln -sfn ../sites-available/bedirhandemirel.beyondkaira.com.conf \
             /etc/nginx/sites-enabled/bedirhandemirel.beyondkaira.com.conf
sudo nginx -t                    # MUST pass
sudo systemctl reload nginx      # reload, never restart, for config changes
```

TLS needs no per-site step: the SAN cert at
`/etc/letsencrypt/live/beyondkaira.com/` already covers this subdomain and
renews via certbot's HTTP-01 challenge, which the `:80` server block serves
from `/var/www/certbot`.

## 4. 👤 Verify end to end

```bash
curl -I https://bedirhandemirel.beyondkaira.com/                 # expect HTTP/2 200
curl -s https://bedirhandemirel.beyondkaira.com/ | grep -c 'Bedirhan Demirel'   # expect >= 1
curl -sI https://bedirhandemirel.beyondkaira.com/ | grep -i strict-transport    # HSTS present
systemctl status bedirhan-portfolio-nginx --no-pager             # active (running)
journalctl -u bedirhan-portfolio-nginx -n 30 --no-pager          # "Ready in …", no restart loop
```

Reboot survival is covered by `enable --now` (the unit) and nginx's own
enablement — no cron `@reboot` lines are needed or wanted; they would
double-bind `:3200`.

## 5. 👤 Updating the site later

Use the committed deploy script — it stops the unit, builds, restarts, gates on
a real health signal from the public URL, and rolls back the build on failure:

```bash
cd /home/aytek/repo/depricated/bedo
./scripts/deployment.sh --check     # dry run: preflight + one health probe, changes nothing
DEPLOY_PULL=1 ./scripts/deployment.sh   # pull origin/main, then deploy
./scripts/deployment.sh                 # deploy the working tree as-is
```

The default `STOP_CMD`/`START_CMD` use `sudo systemctl`, so run it as the owner
(or grant a scoped sudoers rule for those two unit actions). See the header of
`scripts/deployment.sh` for every knob.

No nginx action is needed for content updates — the server block only proxies.
If the domain or port ever changes, edit the committed conf, `sudo cp` it over
(step 3), and mirror any hand-edits back into the repo so the two stay
identical.
