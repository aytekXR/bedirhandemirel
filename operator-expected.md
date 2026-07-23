# Operator-Expected — Bedirhan Demirel portfolio

**🟢 THE SITE IS LIVE: https://bedirhandemirel.beyondkaira.com** — HTTP 200, valid Let's Encrypt
certificate (auto-renewing), HTTP→HTTPS redirect, security headers present, case-study pages and
image optimization all working.

**Bilingual:** English at `/`, Turkish at `/tr` (`/tr/work/<slug>` for cases). Both are
statically generated. Bare URLs redirect to `/en`.

**Topology (current):** host **nginx** terminates TLS and proxies to the app on **private
`127.0.0.1:3200`**, supervised by systemd unit **`bedirhan-portfolio-nginx`**. Live checkout:
**`/home/aytek/repo/depricated/bedo`**. Install runbook: `deploy/INSTALL.md`.

---

## 1. ✅ DONE — DNS A record

`bedirhandemirel.beyondkaira.com → 161.97.172.146`, resolving on 8.8.8.8, 1.1.1.1 and locally.

## 2. ✅ DONE — nginx + systemd cutover (Caddy era retired)

The site no longer goes through the shared containerised Caddy. nginx on the host serves `:443`
with the site block installed from `deploy/nginx/bedirhandemirel.beyondkaira.com.conf`; the app
runs under `bedirhan-portfolio-nginx.service` bound to loopback only, so `:3200` is unreachable
from the internet **by construction** — the old firewall band-aid is moot.

The Caddy-era artifacts (Caddy snippet, the `-H 0.0.0.0` unit, `serve.sh`, `auto-deploy.sh`,
`firewall-3200.sh`) are **deleted from the repo**; git history keeps them.

## 3. 🟡 TODO (no sudo needed) — remove dead crontab lines

The user crontab still contains the retired cron flow, pointing at a path that no longer
exists (`/home/aytek/repo/bedo`), so the lines are dead no-ops:

```cron
@reboot /home/aytek/repo/bedo/scripts/serve.sh
*/5 * * * * /home/aytek/repo/bedo/scripts/auto-deploy.sh
```

`crontab -e` and delete both (and the comment above them). Boot and supervision are systemd's
job now — a resurrected `serve.sh` line would double-bind `:3200`.

## 4. ✅ DONE — survives a reboot

`systemctl enable --now bedirhan-portfolio-nginx` is in effect; the unit restarts on failure
and starts at boot. Verify any time:

```bash
systemctl status bedirhan-portfolio-nginx --no-pager
curl -fsSI https://bedirhandemirel.beyondkaira.com/ | head -1     # expect HTTP/2 200
journalctl -u bedirhan-portfolio-nginx -n 30 --no-pager
```

## 5. Publishing changes

```bash
cd /home/aytek/repo/depricated/bedo
DEPLOY_PULL=1 ./scripts/deployment.sh     # pull origin/main → build → restart → health gate
./scripts/deployment.sh --check           # dry run, changes nothing
```

Health-gated against the public URL (200 **and** body contains `Bedirhan Demirel`); a failed
build or gate rolls back to the previous `.next`. Details: `docs/DEPLOYING.md` §operator.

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

---

### Ports on this host (for future reference)

| Port | Owner |
|---|---|
| 3000 | brier-web (`next start`, systemd) |
| **3200** | **this site** — `127.0.0.1` only, behind host nginx |
| 5080 | Ant Media Server |
| 5432 / 5434 | Postgres |
| 8062 / 8140–8143 / 8240 / 84xx–89xx | yanki, hayati firebase emulators, pulse |
