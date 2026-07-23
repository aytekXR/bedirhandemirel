# Bedirhan Demirel — Portfolio

The personal portfolio site of graphic designer **Bedirhan Demirel**: a dark-first, single-page site with oversized display type, an electric-blue accent, quiet mono labels, soft scroll-in animations, and a case-study subpage for every project. Available in **English and Turkish**. Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide** icons. All portfolio content lives in plain folders and JSON files — adding or removing a project never requires touching code.

> **Adding, editing or removing a project?** You don't need this file. Read
> **[`docs/ADDING-PROJECTS.md`](docs/ADDING-PROJECTS.md)** — a step-by-step guide, in Turkish and
> English, written for someone who has never programmed.
>
> **Publishing a change?** See **[`docs/DEPLOYING.md`](docs/DEPLOYING.md)** — content is edited on
> github.com in a browser; the operator publishes it with one script on the server.

---

## Quick start

You need **Node.js 20 or newer** installed. Then, from the project folder:

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser. The dev server reloads automatically as you edit files or content.

## Build & run

```bash
npm run build        # production build
npm run start        # serve the build locally (port 3000)
npm run start:prod   # serve the build on port 3200 — this is what the live server runs
npm run typecheck    # check the TypeScript without building
```

`npm run start:prod` runs `next start -p 3200 -H 127.0.0.1`, matching the production setup described in [Deployment](#deployment) below — the app listens on the private loopback only; nginx on the host terminates TLS in front of it.

## Project structure

```
├── app/                     Pages & routing (Next.js App Router)
│   ├── [lang]/              Every page, rendered once per language (en, tr)
│   │   ├── page.tsx         The home page (hero, about, clients, work, process, services, contact)
│   │   ├── work/[slug]/     Case-study page for each project
│   │   ├── layout.tsx       Root layout: fonts, metadata, theme script
│   │   └── not-found.tsx    404 page
│   ├── content/[...file]/   Serves project images straight from content/ (route.ts)
│   ├── globals.css          Theme tokens (colors, fonts) + base styles
│   ├── sitemap.ts           Auto-generated sitemap.xml (both languages)
│   └── robots.ts            Auto-generated robots.txt
├── proxy.ts                 Language routing: rewrites "/" to /en, leaves /tr alone
├── components/
│   ├── layout/              Header, Footer, theme toggle, language switch, clock
│   ├── motion/              Shared Framer Motion animation primitives
│   ├── sections/            Home-page sections (Hero, About, Clients, …)
│   ├── ui/                  Small reusable pieces (Section shell, ProjectCard, buttons)
│   └── work/                Case-study page pieces (hero, gallery, prev/next nav)
├── content/projects/        ★ Your portfolio — one folder per project
│   └── _TEMPLATE/           ★ Copy this folder to start a new project
├── lib/
│   ├── site.ts              ★ Your personal info — name, email, socials, city, clients
│   ├── dictionaries/        ★ All the site's words: en.ts and tr.ts
│   ├── i18n.ts              Language helpers (which URL belongs to which language)
│   ├── projects.ts          Reads content/projects/ and validates project.json
│   ├── image-size.ts        Reads image dimensions from file headers
│   └── utils.ts             Small helpers
├── public/                  portrait.png (About photo) + og.png (link-preview card)
├── scripts/
│   ├── deployment.sh        Build → restart → health-gated deploy (with .next rollback)
│   └── generate-placeholders.mjs   Demo artwork generator
├── deploy/                  Production install runbook (INSTALL.md), systemd unit, nginx conf
└── docs/
    ├── ADDING-PROJECTS.md   ★ The non-developer guide to managing projects (TR + EN)
    ├── DEPLOYING.md         ★ How content is edited on GitHub and published by the operator
    └── DESIGN.md            The design system: colors, type, spacing, motion rules
```

The starred entries are the only places you'll normally edit.

## Languages

The site is bilingual and fully static — both languages are pre-rendered at build time.

| | URL |
|---|---|
| English (default) | `/` and `/work/<slug>` |
| Turkish | `/tr` and `/tr/work/<slug>` |

- **Interface text** (headlines, buttons, navigation, the process steps, the services list) lives in
  **`lib/dictionaries/en.ts`** and **`lib/dictionaries/tr.ts`**. The two files have the same shape —
  if you add a key to one and forget the other, the build fails rather than silently shipping
  English text to Turkish visitors.
- **Project text** is translated inside each `project.json`, in an optional `"tr"` block. See
  [`docs/ADDING-PROJECTS.md`](docs/ADDING-PROJECTS.md).
- A `{word}` in curly braces inside a dictionary headline is rendered in the italic serif accent —
  that's how `"makes {brands}"` becomes *makes* ***brands***.

---

## ★ Adding a new project

**The full walkthrough — written for a non-programmer, in Turkish and English — is
[`docs/ADDING-PROJECTS.md`](docs/ADDING-PROJECTS.md). Read that one.** This is the summary.

Every folder inside `content/projects/` that contains a `project.json` automatically becomes a project — on the home page **and** as its own case-study page at `/work/<folder-name>` (with prev/next navigation), in both languages. No code changes, no lists to update anywhere.

1. **Copy `content/projects/_TEMPLATE/`** and rename the copy — the folder name becomes the URL, so use `lowercase-with-dashes` (no spaces, no Turkish characters).
2. **Fill in `project.json`.** Required: `title`, `year`, `client`, `services`, `description`. Optional: `overview`, `results`, `tools`, `links`, `featured`, `order`, and a `"tr"` block holding the Turkish text.
3. **Add `cover.jpg`** (or `.png` / `.webp`) in the folder, and any number of images in `gallery/` — they display sorted by filename, so name them `01.jpg`, `02.jpg`, …
4. **Delete the `README.txt`** that came from the template.
5. `npm run dev` and check `http://localhost:3000/work/<folder-name>`.

A folder whose name starts with `_` is ignored by the site — that's why `_TEMPLATE` never appears online, and it's also how you hide a project without deleting it.

If a required field is missing, or the JSON has a typo, the build stops with a plain-English error naming the exact file and field.

**Removing a project** = delete its folder. **Reordering** = change the `order` numbers (lowest first). Nothing else in the codebase references individual projects.

---

## Replacing the placeholder demo content

Everything you see in the demo is **generated placeholder art**, not real work:

- The eight projects in `content/projects/` (Vortex Athletics, Atlas Coffee, …) are fictional, and all their images were generated by `scripts/generate-placeholders.mjs`.
- `public/portrait.png` (the About-section photo) and `public/og.png` (the image shown when the site is shared on social media) are generated too.

To make the site yours:

1. Delete the demo project folders in `content/projects/` (keep `_TEMPLATE`) and add your real projects — see [`docs/ADDING-PROJECTS.md`](docs/ADDING-PROJECTS.md).
2. Replace `public/portrait.png` with a real photo of you (portrait orientation, roughly 1040×1300).
3. Replace `public/og.png` with a real link-preview card (roughly 1600×840).
4. Update the placeholder client names in `lib/site.ts`, and the placeholder statistics (`6+ years`, `40+ projects`, …) in **both** `lib/dictionaries/en.ts` and `lib/dictionaries/tr.ts`.

If you ever want to regenerate the demo art (for example while experimenting), run:

```bash
npm run placeholders
```

It rebuilds the placeholder covers, galleries, portrait, and OG card. It's deterministic — running it twice produces identical files. Once all real images are in place, the script and the `art` fields in `project.json` are unused and can be removed.

## Personalizing the site

Personal facts that are **the same in both languages** live in **`lib/site.ts`**. Edit it and the
whole site updates — header, contact section, footer, and SEO tags:

- `name`, `firstName`, `city`, `country`, `timezone`, `clockLabel`
- `email` — **currently a placeholder, must be updated before launch**
- `socials` — Instagram (`@gucebedirhan`) and LinkedIn are real; add or remove entries freely
- `clients` — the names in the scrolling client strip (demo brands right now)
- `url` — the live domain, used for SEO and the sitemap

Anything that **differs between English and Turkish** — the role, the tagline, every headline and
sentence, the nav labels, the process steps, the services list, the placeholder statistics — lives in
**`lib/dictionaries/en.ts`** and **`lib/dictionaries/tr.ts`** instead. Edit the same key in both.

**Look & feel:** colors, fonts, and theme tokens live in `app/globals.css` (both dark and light mode are defined there). Before changing anything visual, read `docs/DESIGN.md` — it is the design system for the whole site and explains the tokens, type scale, spacing, and motion rules.

## Deployment

The live site runs on a Linux server as a **systemd service** (`deploy/bedirhan-portfolio-nginx.service`) that executes the production build via `next start -p 3200 -H 127.0.0.1` — the same thing as `npm run start:prod`. **nginx on the host** terminates TLS and reverse-proxies to that private loopback port, serving the site at **https://bedirhandemirel.beyondkaira.com** (the site's server block is committed at `deploy/nginx/bedirhandemirel.beyondkaira.com.conf`). Because the app binds `127.0.0.1` only, port 3200 is unreachable from the internet by construction — no firewall rule needed.

The short version of a deploy: `scripts/deployment.sh` — it builds inside a stop window, restarts the unit, health-checks the public URL against a real body marker, and rolls back to the previous build if anything fails.

For the full step-by-step runbook — the systemd unit, the nginx config, TLS, and the update procedure — see **[`deploy/INSTALL.md`](deploy/INSTALL.md)**.

## Housekeeping

- **Dark & light mode:** the site is dark by default, with a light "warm paper" theme behind the toggle in the header. The visitor's choice is remembered, and a tiny inline script applies it before the page paints so there's never a flash of the wrong theme.
- **SEO:** `sitemap.xml` and `robots.txt` are generated automatically from the projects on the site (`app/sitemap.ts`, `app/robots.ts`), and every page gets proper titles, descriptions, and OpenGraph tags. Sensible security headers are set in `next.config.ts`. No environment variables or external services are needed.
- **License & credits:** this codebase belongs to Bedirhan Demirel. All demo projects, client names, images, and statistics are fictional placeholders — replace them with real work before presenting the site as a portfolio.
