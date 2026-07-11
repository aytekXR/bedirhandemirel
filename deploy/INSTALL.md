# Bedirhan Demirel portfolio — production deploy runbook (this host)

Host-specific install steps to turn the portfolio at
**https://bedirhandemirel.beyondkaira.com** into a *supervised, TLS-fronted,
firewalled* deployment. Static Next.js site — **no env vars, no database, no
secrets**; the public URL is hardcoded in `lib/site.ts` and baked in at build
time.

## This host (read first)

- **This box *is* the VPS.** `161.97.172.146` = the target of
  `bedirhandemirel.beyondkaira.com`. OS user **`aytek`**; repo at
  **`/home/aytek/repo/bedo`** (`$REPO`).
- **The agent has no sudo.** Every `sudo` / `systemctl` / `docker` / DNS /
  firewall step below is marked **👤 owner**. Steps marked **🤖** are already
  done by the agent (noted inline).
- **TLS is terminated by the SHARED Caddy** — docker container
  `pulse-prod-caddy-1`, which mounts `~/repo/ams-pulse/deploy/config/Caddyfile.prod`
  read-only as `/etc/caddy/Caddyfile` and fronts **all** live sites on this VPS.
  **NEVER restart that container** — validate then `caddy reload` only (step 4).
- **Port 3200** is this site's app port (verified free at pick time: 3000 =
  brier, 3100 = a stale server, 8xxx taken).
- **`node` is nvm** (`/home/aytek/.local/bin/node` → `~/.nvm/…`) and is **not**
  on systemd's default `PATH`. `deploy/bedirhan-portfolio.service` already
  prepends it via `Environment=PATH=…` — do not remove that line or the unit
  won't start.
- **Do NOT run `npm run build` while the live `next start` is serving.** It
  rebuilds `.next` underneath the running server and can break it with
  chunk-mismatch 500s. Rebuild only inside a stop window (steps 3 and 7).

---

## 0. (already 🤖) What the agent already did

- App **built** (`.next` is current, production `BUILD_ID` present) and left
  **running on `:3200`** via `setsid nohup … next start -p 3200 -H 0.0.0.0` —
  an *unsupervised fallback* that the systemd unit in step 3 replaces. Being
  unsupervised, it may have **exited since** (it had, when last checked —
  `:3200` free); the cutover one-liner in step 3 is guarded for both cases.
- `deploy/bedirhan-portfolio.service` — systemd unit (PATH-fixed for nvm node,
  no EnvironmentFile, hardened like brier-web).
- `deploy/Caddyfile.bedirhan.snippet` — committed copy of the Caddy site block
  to be appended to the shared `Caddyfile.prod` (step 4).

The rest of this file is the **👤 owner** runbook. Do the steps **in order** —
DNS (step 1) must exist before the Caddy reload (step 4), and the fallback
server must die (step 3) before the unit binds `:3200`.

## 1. 👤 Create the DNS A record (BEFORE the Caddy reload)

`bedirhandemirel.beyondkaira.com` currently has **no A record** (verified). At
the `beyondkaira.com` DNS provider, create:

```
bedirhandemirel.beyondkaira.com.   A   161.97.172.146
```

Let's Encrypt issuance during the step-4 reload **fails** if this record is
missing or not yet propagated. Verify before proceeding:

```bash
dig @8.8.8.8 +short bedirhandemirel.beyondkaira.com   # expect: 161.97.172.146
```

## 2. 👤 Build (only when nothing is serving `.next`)

**Skip on first install** — the agent already built the app (step 0); `.next`
is current and the systemd unit in step 3 serves it as-is (whether or not the
fallback is still up). If you do need a fresh build (e.g. after step 7's
`git pull`), run it **only inside a stop window**: `next build` overwrites
`.next` underneath a running `next start` and causes chunk-mismatch 500s on
the live site.

```bash
cd /home/aytek/repo/bedo
npm ci            # exact lockfile install (only needed when dependencies changed)
npm run build
```

No env to set: the public origin is hardcoded in `lib/site.ts`.

## 3. 👤 Cut over to systemd (kill the fallback FIRST)

If the nohup fallback still holds `:3200`, the unit cannot bind until it is
gone. `-9` skips the graceful-drain tail so the new unit can bind immediately
(no EADDRINUSE / restart-loop race). Guarded so an already-stopped server (the
state last observed) can't abort the cutover on a non-zero exit:

```bash
cd /home/aytek/repo/bedo

# 1) Stop the unsupervised fallback (frees :3200):
PID=$(ss -ltnp 'sport = :3200' | grep -oP 'pid=\K[0-9]+' | head -1)
[ -n "$PID" ] && kill -9 "$PID" || echo ':3200 already free — continuing'

# 2) Install + start the supervised unit:
sudo cp deploy/bedirhan-portfolio.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now bedirhan-portfolio

# 3) Confirm it owns :3200:
systemctl status bedirhan-portfolio --no-pager
ss -ltnp 'sport = :3200'      # expect one next-server process, started by systemd
curl -fsSI http://127.0.0.1:3200/ | head -1    # expect HTTP/1.1 200 OK
```

## 4. 👤 Publish via the shared Caddy (validate, then reload — NEVER restart)

Append the site block to the **authoritative** shared config
`~/repo/ams-pulse/deploy/config/Caddyfile.prod` (the committed copy in this
repo is `deploy/Caddyfile.bedirhan.snippet` — keep the two in sync):

```bash
# Back up, then append the block (skip the snippet's comment header if you
# prefer; the block itself is the last ~15 lines):
cp ~/repo/ams-pulse/deploy/config/Caddyfile.prod ~/repo/ams-pulse/deploy/config/Caddyfile.prod.bak-bedirhan
cat /home/aytek/repo/bedo/deploy/Caddyfile.bedirhan.snippet >> ~/repo/ams-pulse/deploy/config/Caddyfile.prod
```

Because this Caddy **also fronts the owner's other prod apps**, always
validate before reloading — a bad config is rejected atomically, never dropped:

```bash
sg docker -c 'docker exec pulse-prod-caddy-1 caddy validate --config /etc/caddy/Caddyfile'
sg docker -c 'docker exec pulse-prod-caddy-1 caddy reload   --config /etc/caddy/Caddyfile'
```

On first reload Caddy obtains the Let's Encrypt certificate automatically —
this is the moment step 1's A record must already resolve.

## 5. 👤 Firewall :3200 from the public internet

`bedirhan-portfolio.service` runs `next start -H 0.0.0.0`, and the shared Caddy
reaches the app via the **public IP** `161.97.172.146:3200` (Caddy runs in a
container and cannot use the host's `127.0.0.1`). So `:3200` is reachable from
the internet, serving the **raw app without TLS** until you block external
access, allowing only loopback + the Docker bridge where Caddy lives:

```bash
# Prefer the provider's cloud firewall if you have one. Host-level (IPv4 + IPv6):
sudo iptables  -I INPUT -p tcp --dport 3200 -i lo -j ACCEPT
sudo iptables  -I INPUT -p tcp --dport 3200 -s 172.16.0.0/12 -j ACCEPT    # docker bridge range
sudo iptables  -A INPUT -p tcp --dport 3200 -j DROP
sudo ip6tables -A INPUT -p tcp --dport 3200 -j DROP
sudo netfilter-persistent save                                            # survive reboot

# Verify from OFF-box: `curl --max-time 5 http://161.97.172.146:3200/` should refuse/time out,
# while https://bedirhandemirel.beyondkaira.com/ (via Caddy) still returns 200.
```

> Confirm Caddy's container subnet is inside `172.16.0.0/12`
> (`docker network inspect` the network `pulse-prod-caddy-1` is attached to);
> widen/adjust the `-s` rule if it uses a custom subnet.

## 6. 👤 Verify end to end

```bash
curl -I https://bedirhandemirel.beyondkaira.com/        # expect HTTP/2 200 (and no Server: Caddy)
systemctl status bedirhan-portfolio --no-pager          # expect active (running)
journalctl -u bedirhan-portfolio -n 30 --no-pager       # expect "Ready in …", no restart loop
```

Optional: reboot-survival check — after the next planned reboot, the unit
(`enable --now` in step 3) and the firewall rules (`netfilter-persistent save`
in step 5) should both come back without action.

## 7. 👤 Updating the site later

Rebuild **inside a stop window** — never underneath the running server (see the
chunk-mismatch note at the top). Expect ~1 min of downtime:

```bash
cd /home/aytek/repo/bedo
git pull
sudo systemctl stop bedirhan-portfolio
npm ci                # only needed when package-lock.json changed
npm run build
sudo systemctl start bedirhan-portfolio
curl -fsSI https://bedirhandemirel.beyondkaira.com/ | head -1    # expect HTTP/2 200
```

No Caddy action needed for content updates — the site block only proxies.
Touch the shared `Caddyfile.prod` only if the domain or port changes, and then
mirror the change into `deploy/Caddyfile.bedirhan.snippet` (keep in sync) and
repeat step 4's validate + reload.
