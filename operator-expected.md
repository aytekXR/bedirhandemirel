# Operator-Expected — Bedirhan Demirel portfolio

What **you** (the human operator, `aytek`) must do that the agent could not. The agent has
**no sudo, no docker, no DNS access**, so everything in this file is blocked on you.

Status of the build itself: **code complete, builds clean, running locally on `:3200`.**
Nothing below is a bug — it is the privileged half of go-live.

---

## 1. 🔴 BLOCKER — DNS A record (nothing works until this exists)

`bedirhandemirel.beyondkaira.com` has **no A record** today (verified with `dig`; `yanki.beyondkaira.com`
resolves to `161.97.172.146`, this name returns nothing, and there is no wildcard).

At the `beyondkaira.com` DNS provider, create:

```
bedirhandemirel.beyondkaira.com.   A   161.97.172.146
```

Verify before step 2 — Let's Encrypt issuance fails without it:

```bash
dig @8.8.8.8 +short bedirhandemirel.beyondkaira.com   # expect 161.97.172.146
```

## 2. 🔴 BLOCKER — Publish the Caddy vhost (needs docker access)

The shared TLS terminator is the container **`pulse-prod-caddy-1`**, which mounts exactly one file:
`~/repo/ams-pulse/deploy/config/Caddyfile.prod` → `/etc/caddy/Caddyfile`. There is no import
directory, so the new site block must live **in that file**.

The agent has already appended the block (backup saved alongside it) — it is the committed copy at
`~/repo/bedo/deploy/Caddyfile.bedirhan.snippet`. You only need to **validate + reload**:

```bash
sg docker -c 'docker exec pulse-prod-caddy-1 caddy validate --config /etc/caddy/Caddyfile'
sg docker -c 'docker exec pulse-prod-caddy-1 caddy reload   --config /etc/caddy/Caddyfile'
```

> **NEVER `restart` that container** — it terminates TLS for brier, yanki, pulse and AMS.
> `reload` is atomic: a bad config is rejected, never dropped.

## 3. 🟡 Supervise the app with systemd (needs sudo)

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

## 5. 🟢 Verify go-live

```bash
curl -fsSI https://bedirhandemirel.beyondkaira.com/ | head -1        # HTTP/2 200
curl -fsS  https://bedirhandemirel.beyondkaira.com/work/vortex-athletics -o /dev/null -w '%{http_code}\n'
journalctl -u bedirhan-portfolio -n 30 --no-pager
```

---

## 6. 🟢 Content the owner (Bedirhan) must replace before this is *his* site

Everything visible today is **placeholder**, generated so the layout reads as finished. It is
honest-looking but fictional — do not leave it up as if it were real work.

| What | Where | Why |
|---|---|---|
| **Email address** | `lib/site.ts` → `email` | currently `hello@bedirhandemirel.com` — a guess, not a real inbox |
| **Social links** | `lib/site.ts` → `socials` | Behance/Instagram/LinkedIn/X URLs are guessed handles |
| **Client names** | `lib/site.ts` → `clients` | 10 invented brands in the marquee |
| **Stats** | `lib/site.ts` → `stats` | "6 years / 40 projects / 25 clients / 4 awards" are invented |
| **8 projects** | `content/projects/*/` | invented case studies + generated abstract artwork |
| **Portrait + OG card** | `public/portrait.png`, `public/og.png` | generated gradients, not a photo |

Replacing a project = delete its folder, add a new folder with `project.json` + `cover.jpg` +
`gallery/`. **No code changes.** Full instructions: `README.md` → "Adding a new project".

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
