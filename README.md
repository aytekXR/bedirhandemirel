# Bedirhan Demirel — Portfolio

The personal portfolio site of graphic designer **Bedirhan Demirel**: a dark-first, single-page site with oversized display type, an electric-blue accent, quiet mono labels, soft scroll-in animations, and a case-study subpage for every project. Built with **Next.js 16 (App Router)**, **TypeScript**, **Tailwind CSS v4**, **Framer Motion**, and **Lucide** icons. All portfolio content lives in plain folders and JSON files — adding or removing a project never requires touching code.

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

`npm run start:prod` runs `next start -p 3200 -H 0.0.0.0`, matching the production setup described in [Deployment](#deployment) below.

## Project structure

```
├── app/                     Pages & routing (Next.js App Router)
│   ├── page.tsx             The home page (hero, about, clients, work, process, services, contact)
│   ├── work/[slug]/         Case-study page for each project
│   ├── content/[...file]/   Serves project images straight from content/ (route.ts)
│   ├── layout.tsx           Root layout: fonts, metadata, theme script
│   ├── globals.css          Theme tokens (colors, fonts) + base styles
│   ├── sitemap.ts           Auto-generated sitemap.xml
│   └── robots.ts            Auto-generated robots.txt
├── components/
│   ├── layout/              Header, Footer, theme toggle, local-time widget
│   ├── motion/              Shared Framer Motion animation primitives
│   ├── sections/            Home-page sections (Hero, About, Clients, …)
│   ├── ui/                  Small reusable pieces (Section shell, ProjectCard, buttons)
│   └── work/                Case-study page pieces (hero, gallery, prev/next nav)
├── content/projects/        ★ Your portfolio — one folder per project (see below)
├── lib/
│   ├── site.ts              ★ Your personal info — name, email, socials, stats
│   ├── projects.ts          Reads content/projects/ and validates project.json
│   ├── image-size.ts        Reads image dimensions from file headers
│   └── utils.ts             Small helpers
├── public/                  portrait.png (About photo) + og.png (link-preview card)
├── scripts/                 generate-placeholders.mjs — demo artwork generator
├── deploy/                  Production install runbook (deploy/INSTALL.md)
└── docs/DESIGN.md           The design system: colors, type, spacing, motion rules
```

The two starred entries are the only places you'll normally edit.

---

## ★ Adding a new project

Every folder inside `content/projects/` that contains a `project.json` automatically becomes a project — on the home page **and** as its own case-study page at `/work/<folder-name>` (with prev/next navigation between projects). No code changes, no lists to update anywhere.

### 1. Create a folder

The folder name becomes the page URL, so keep it lowercase with hyphens:

```bash
mkdir -p content/projects/my-project/gallery
```

### 2. Create `project.json` inside it

A complete example (every field explained in the table below):

```json
{
  "title": "Atlas Coffee Roasters",
  "year": "2024",
  "client": "Atlas Coffee Roasters",
  "services": ["Packaging", "Brand Identity", "Illustration"],
  "description": "Single-origin packaging that reads like a travel journal.",
  "overview": [
    "First paragraph of the case study — the challenge and your approach.",
    "Second paragraph — how the identity extends across touchpoints."
  ],
  "results": [
    { "value": "+64%", "label": "retail shelf sell-through in six months" },
    { "value": "2.4×", "label": "subscription sign-ups after relaunch" }
  ],
  "featured": true,
  "order": 3
}
```

| Field | Required | Type | What it does |
|---|---|---|---|
| `title` | **yes** | text | Project name, shown on cards and the case-study page |
| `year` | **yes** | text | Year label, e.g. `"2024"` |
| `client` | **yes** | text | Client name shown in the project meta |
| `services` | **yes** | list of text | Tags like `["Brand Identity", "Packaging"]` |
| `description` | **yes** | text | One-liner shown on the project card |
| `overview` | no | list of text | Case-study paragraphs on the project page (one string per paragraph) |
| `results` | no | list of `{value, label}` | Outcome metrics on the project page, e.g. `{"value": "+64%", "label": "…"}` |
| `featured` | no | true/false | `true` = big, full-width row on the home page; otherwise the project sits in the smaller grid below |
| `order` | no | number | Sort position, lowest first. Projects without `order` go last (then alphabetical by folder name) |
| `art` | no | object | Only used by the placeholder generator (`{"variant": "waves", "colors": ["#e2725b", "#160b07"]}`). Ignore it for real projects — you can delete it |

If a required field is missing (or the JSON has a typo), the build stops with a clear error message telling you exactly which file and which field to fix.

### 3. Add a cover image

Drop one file named `cover.jpg` (or `.jpeg` / `.png` / `.webp`) directly in the project folder. This is the image used on cards and at the top of the case-study page. Around **1600px wide, 4:3** works best.

### 4. Add gallery images

Put any number of `.jpg` / `.jpeg` / `.png` / `.webp` files in the `gallery/` subfolder. They appear on the case-study page **sorted by filename**, so name them `01.jpg`, `02.jpg`, `03.jpg`, … to control the order. Around **1600px wide** is plenty; mixing landscape (4:3) and portrait images gives the page a nice editorial rhythm. The gallery folder is optional — a project with just a cover works fine.

Your finished folder looks like this:

```
content/projects/my-project/
├── project.json
├── cover.jpg
└── gallery/
    ├── 01.jpg
    ├── 02.jpg
    └── 03.jpg
```

### 5. Preview

```bash
npm run dev
```

Check the home page and `http://localhost:3000/work/my-project`. Image sizes and optimization are handled automatically — no resizing or configuration needed.

### 6. Commit and deploy

Commit the new folder and redeploy. The live site serves a pre-built version, so new content shows up after a rebuild + restart on the server — the exact commands are in [Deployment](#deployment). That's it.

**Removing a project** is just as simple: delete its folder. **Reordering** is editing the `order` numbers. Nothing else in the codebase references individual projects.

---

## Replacing the placeholder demo content

Everything you see in the demo is **generated placeholder art**, not real work:

- The eight projects in `content/projects/` (Vortex Athletics, Atlas Coffee, …) are fictional, and all their images were generated by `scripts/generate-placeholders.mjs`.
- `public/portrait.png` (the About-section photo) and `public/og.png` (the image shown when the site is shared on social media) are generated too.

To make the site yours:

1. Delete the demo project folders in `content/projects/` and add your real projects following the steps above.
2. Replace `public/portrait.png` with a real photo of you (portrait orientation, roughly 1040×1300).
3. Replace `public/og.png` with a real link-preview card (roughly 1600×840).

If you ever want to regenerate the demo art (for example while experimenting), run:

```bash
npm run placeholders
```

It rebuilds the placeholder covers, galleries, portrait, and OG card. It's deterministic — running it twice produces identical files. Once all real images are in place, the script and the `art` fields in `project.json` are unused and can be removed.

## Personalizing the site

**`lib/site.ts` is the single config file for everything about you.** Edit it and the whole site updates — header, contact section, footer, and SEO tags:

- `name`, `role`, `tagline`, `location`, `timezone`, `availability`
- `email` — **currently a placeholder, must be updated before launch**
- `socials` — **currently placeholder links (Behance, Instagram, LinkedIn, X); point them at your real profiles or delete entries**
- `clients` — the names in the scrolling client strip (demo brands right now)
- `stats` — the counters in the About section (placeholder numbers)
- `nav` — the menu items, in display order
- `url` — the live domain, used for SEO and the sitemap

**Look & feel:** colors, fonts, and theme tokens live in `app/globals.css` (both dark and light mode are defined there). Before changing anything visual, read `docs/DESIGN.md` — it is the design system for the whole site and explains the tokens, type scale, spacing, and motion rules.

## Deployment

The live site runs on a Linux server as a **systemd service** (`deploy/bedirhan-portfolio.service`) that executes the production build via `next start -p 3200 -H 0.0.0.0` — the same thing as `npm run start:prod`. A shared **Caddy** reverse proxy in front of it handles HTTPS and serves the site at **https://bedirhandemirel.beyondkaira.com** (the site's proxy block is committed at `deploy/Caddyfile.bedirhan.snippet`).

The short version of a deploy: pull the latest code on the server, `npm install`, stop the service, `npm run build`, start the service again.

For the full step-by-step runbook — server setup, the systemd unit, the Caddy config, firewalling, and the update procedure — see **[`deploy/INSTALL.md`](deploy/INSTALL.md)**.

## Housekeeping

- **Dark & light mode:** the site is dark by default, with a light "warm paper" theme behind the toggle in the header. The visitor's choice is remembered, and a tiny inline script applies it before the page paints so there's never a flash of the wrong theme.
- **SEO:** `sitemap.xml` and `robots.txt` are generated automatically from the projects on the site (`app/sitemap.ts`, `app/robots.ts`), and every page gets proper titles, descriptions, and OpenGraph tags. Sensible security headers are set in `next.config.ts`. No environment variables or external services are needed.
- **License & credits:** this codebase belongs to Bedirhan Demirel. All demo projects, client names, images, and statistics are fictional placeholders — replace them with real work before presenting the site as a portfolio.
