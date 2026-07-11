# Next-session prompt — Bedirhan Demirel portfolio

Paste this into a fresh session to continue.

---

You are continuing work on the **Bedirhan Demirel portfolio** at `/home/aytek/repo/bedo`
(Next.js 16 App Router, TypeScript strict, Tailwind v4, Framer Motion, Lucide).

**State on arrival (all verified, do not redo):**

- The site is **code-complete and builds clean** (`npm run build` → 14 static routes).
  A production server is (or was) running unsupervised on `:3200`
  (`setsid nohup next start -p 3200 -H 0.0.0.0`). Confirm with `ss -ltnp 'sport = :3200'`.
- Content is **folder-based**: every `content/projects/<slug>/{project.json, cover.*, gallery/*}`
  renders automatically. 8 placeholder projects ship today. No hardcoded project list.
- A multi-agent review found **17 defects; all 17 are fixed and re-verified** in the served HTML
  (z-index/focus-trap/scroll in the menu overlay, theme-flash, reduced-motion gaps, image
  cache-control, path-traversal 500, per-project Twitter cards, WCAG contrast, copy issues).
- The **Caddy vhost is already committed** into the shared config
  (`~/repo/ams-pulse/deploy/config/Caddyfile.prod`, block `bedirhandemirel.{$PULSE_DOMAIN}`
  → `161.97.172.146:3200`; backup `.bak-bedirhan-20260712`). It is **not yet live**.
- Git: repo initialized, everything committed. No remote.

**Read first:** `operator-expected.md` (what the human must do), `deploy/INSTALL.md` (runbook),
`docs/DESIGN.md` (design system), `README.md` (how Bedirhan adds projects).

**The site is NOT live yet** — it is blocked on privileged steps the agent cannot perform:
DNS A record, `caddy validate && caddy reload` (docker), systemd unit install (sudo),
firewall of `:3200` (sudo). All four are scripted in `operator-expected.md`.

## Goal of the next session

**Get the site live and make it Bedirhan's — in that order:**

1. **Go-live** (needs the owner in the loop): walk them through the four blocked steps in
   `operator-expected.md`, verifying each (`dig` → 200 over HTTPS → `systemctl status` →
   off-box `curl` refused on `:3200`). Then confirm the live URL serves the home page and a
   case-study page.
2. **De-placeholder** (needs Bedirhan's real material): replace the invented email, socials,
   client names, stats (`lib/site.ts`), the 8 fictional case studies (`content/projects/*`),
   and the generated portrait/OG art (`public/`). Nothing here needs code changes — only the
   folder workflow in the README. Until this is done the site looks finished but says nothing
   true about him.
3. **Optional polish:** real favicon, `git remote`, analytics, a Turkish/English toggle if he
   wants one.

Ask the owner which of the two tracks they want first if both are possible.
