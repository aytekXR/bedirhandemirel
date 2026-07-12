# Operator-Expected — Bedirhan Demirel portfolio

**🟢 THE SITE IS LIVE: https://bedirhandemirel.beyondkaira.com** — HTTP 200, valid Let's Encrypt
certificate (issued 2026-07-11, renews automatically), HTTP→HTTPS 308 redirect, security headers
present, case-study pages and image optimization all working.

**Now bilingual:** English at `/`, Turkish at `/tr` (`/tr/work/<slug>` for cases). Both are
statically generated. `/en` 308-redirects to `/` so each page has exactly one address.

What remains below needs **`sudo`, which requires a password the agent does not have**. Everything
else (DNS was set by you; the Caddy vhost was validated + reloaded by the agent via `sg docker`) is
already done.

---

## 1. ✅ DONE — DNS A record

`bedirhandemirel.beyondkaira.com → 161.97.172.146`, confirmed resolving on 8.8.8.8, 1.1.1.1 and
locally.

## 2. ✅ DONE — Caddy vhost published

The block was appended to `~/repo/ams-pulse/deploy/config/Caddyfile.prod` (the single file that
`pulse-prod-caddy-1` mounts as `/etc/caddy/Caddyfile`), **validated** (`Valid configuration`), then
**reloaded** — never restarted. The container has been up 2 days continuously. Committed in the
ams-pulse repo; pre-change backup kept at `Caddyfile.prod.bak-bedirhan-20260712`.

Regression-checked after the reload: `yanki`, `pulse`, apex `beyondkaira.com` all still return 200.

> **NEVER `restart` that container** — it terminates TLS for every site on this VPS.
> `reload` is atomic: a bad config is rejected, never dropped.

## ⚠️ 2b. PRE-EXISTING, UNRELATED — `brier.beyondkaira.com` has no vhost and is down

Not caused by this work: the pre-change backup of `Caddyfile.prod` contains **zero** occurrences of
"brier", so the block was already missing before the portfolio was added. The brier app is still
running on `:3000`, but Caddy has no site block for that hostname, so TLS fails
(`tlsv1 alert internal error`) for anyone visiting it.

To restore it (a committed copy of the block exists at
`~/repo/brier-claude/deploy/Caddyfile.brier.snippet` → `reverse_proxy 161.97.172.146:3000`):

```bash
cat ~/repo/brier-claude/deploy/Caddyfile.brier.snippet >> ~/repo/ams-pulse/deploy/config/Caddyfile.prod
sg docker -c 'docker exec pulse-prod-caddy-1 caddy validate --config /etc/caddy/Caddyfile'
sg docker -c 'docker exec pulse-prod-caddy-1 caddy reload   --config /etc/caddy/Caddyfile'
```

Left undone deliberately — brier is a different project and may have been taken down on purpose.

## 3. 🟡 Supervise the app with systemd (needs sudo)

**This is the only thing standing between "live" and "survives a reboot."** The site is currently
served by an unsupervised background process; if the box reboots, the site goes down until someone
starts it by hand.

The site is currently served by an **unsupervised `setsid nohup next start -p 3200`** the agent
left running. It works, but it dies on reboot. Replace it:

```bash
cd ~/repo/bedo
# kill the nohup fallback so the unit can bind :3200
PID=$(ss -ltnp 'sport = :3200' | grep -oP 'pid=\K[0-9]+' | head -1)
[ -n "$PID" ] && kill -9 "$PID" || echo ':3200 already free'

sudo cp deploy/bedirhan-portfolio.service /etc/systemd/system/
sudo systemctl daemon-reload
sudo systemctl enable --now bedirhan-portfolio
systemctl status bedirhan-portfolio --no-pager
```

The unit carries the **nvm PATH line** (`Environment=PATH=/home/aytek/.local/bin:…`) — node is not on
systemd's default PATH on this host and the unit will not start without it. Do not remove it.

## 4. 🟡 Firewall port 3200 (needs sudo)

The shared Caddy runs **in a container** and therefore reaches the app over the host's **public IP**
(`161.97.172.146:3200`) — it cannot use `127.0.0.1`. So `next start` binds `0.0.0.0` and `:3200` is
reachable from the internet (raw HTTP, no TLS) until you close it. Same exposure the brier app has:

```bash
sudo iptables  -I INPUT -p tcp --dport 3200 -i lo -j ACCEPT
sudo iptables  -I INPUT -p tcp --dport 3200 -s 172.16.0.0/12 -j ACCEPT   # docker bridge (Caddy)
sudo iptables  -A INPUT -p tcp --dport 3200 -j DROP
sudo ip6tables -A INPUT -p tcp --dport 3200 -j DROP
sudo netfilter-persistent save
```

Verify from **off-box**: `curl --max-time 5 http://161.97.172.146:3200/` must refuse/time out, while
`https://bedirhandemirel.beyondkaira.com/` still returns 200.

## 5. ✅ Go-live verified (2026-07-12)

```
https://bedirhandemirel.beyondkaira.com/                  200   valid LE cert (expires 2026-10-09)
https://bedirhandemirel.beyondkaira.com/work/vortex-...   200
http://bedirhandemirel.beyondkaira.com/                   308 → https
/_next/image (optimized cover)                            200
```

Re-run any time:

```bash
curl -fsSI https://bedirhandemirel.beyondkaira.com/ | head -1
journalctl -u bedirhan-portfolio -n 30 --no-pager     # after step 3
```

---

## 6. 🟢 Content the owner (Bedirhan) must replace before this is *his* site

Everything visible today is **placeholder**, generated so the layout reads as finished. It is
honest-looking but fictional — do not leave it up as if it were real work.

| What | Where | Why |
|---|---|---|
| **Email address** | `lib/site.ts` → `email` | currently `hello@bedirhandemirel.com` — a guess, not a real inbox |
| **Client names** | `lib/site.ts` → `clients` | 10 invented brands in the marquee |
| **Stats** | `lib/dictionaries/en.ts` + `tr.ts` → `hero.stats` | "6+ years / 40+ projects / 25+ clients / 4 awards" are invented. Edit **both** files |
| **8 projects** | `content/projects/*/` | invented case studies + generated abstract artwork |
| **Portrait + OG card** | `public/portrait.png`, `public/og.png` | generated gradients, not a photo |

✅ **Already real:** Ankara (not Istanbul), Instagram `@gucebedirhan`, LinkedIn
`/in/bedirhan-demirel`. The invented Behance/X profiles were removed.

Adding a project = copy `content/projects/_TEMPLATE/`, rename it, fill in `project.json`, drop in
`cover.jpg` + `gallery/`. Removing one = delete the folder. **No code changes ever.**
Bedirhan's guide (Turkish + English, written for a non-programmer):
**`docs/ADDING-PROJECTS.md`**.

## 7. 🟢 Optional polish (not blocking)

- Point `metadataBase` / `site.url` elsewhere if the domain changes (single edit in `lib/site.ts`).
- Add a real favicon (`app/icon.svg` is a generated "b." mark).
- Consider a `git remote` — the repo is committed locally but has no origin.

---

### Ports on this host (verified, for future reference)

| Port | Owner |
|---|---|
| 3000 | brier-web (`next start`, systemd) |
| 3100 | stale `next-server` (dead weight, safe to kill) |
| **3200** | **this site** ← chosen because it is free |
| 5080 | Ant Media Server |
| 5432 / 5434 | Postgres |
| 8062 / 8140–8143 / 8240 / 84xx–89xx | yanki, hayati firebase emulators, pulse |
