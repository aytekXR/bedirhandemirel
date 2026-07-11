# Design System — Bedirhan Demirel Portfolio

The single source of truth for how this site looks, moves and is written.
Follow it exactly when adding or editing components.

## Feel

Premium, minimal, award-style designer portfolio. Dark-first. Generous
whitespace, oversized display type, quiet mono meta-labels, one electric
accent color. Nothing flashy: motion is soft, purposeful and slightly slower
than you'd expect.

## Color (semantic tokens only — never hardcode hex in components)

Tailwind utilities from `app/globals.css` `@theme`:

| Utility | Meaning |
|---|---|
| `bg-background` / `text-foreground` | page base (near-black `#0a0a0b` dark / warm paper `#f4f3ef` light) |
| `text-muted` | 55% foreground — secondary text |
| `text-faint` | 32% foreground — tertiary/meta |
| `bg-panel` | raised surface (cards, image placeholders) |
| `border-line` | 12% hairlines |
| `text-accent` / `bg-accent` | electric blue `#0099ff` (dark) / `#0088e6` (light) |
| `text-accent-contrast` | text on top of accent |

Both themes must look intentional. Theme flips via `.dark`/`.light` class on
`<html>` — components just use the tokens.

## Typography

| Class / font | Use |
|---|---|
| `font-display` (Space Grotesk) + `.display` helper | headlines. Sizes via clamp-like steps: `text-5xl sm:text-7xl md:text-8xl` hero; `text-4xl md:text-6xl` section titles. Lowercase-leaning tone. |
| `.accent-serif` (Instrument Serif italic) | 1–3 accent words inside display headlines, often in `text-accent` |
| `font-mono` + `.meta-label` | labels like `( 01 — about )`, nav, years, tags. Uppercase, tracking-wide, tiny |
| `font-sans` (Inter) | body copy — `text-base md:text-lg`, `text-muted` for secondary |

## Signature elements

- Section shell: `<Section index={n} label="about" id="about">` from
  `@/components/ui` — hairline + `( 01 — about )` row comes free.
- Mono parentheses labels everywhere: `( studio )`, `( 2025 )`.
- Oversized outlined wordmark (`.text-outline`) as decorative texture.
- Marquee strips (`<Marquee>`) for clients / CTA dividers.
- Stat blocks with `<Counter>` count-ups.
- Full-bleed imagery with `<ScaleReveal>` + hover `scale-105`.

## Motion rules (framer-motion via `@/components/motion/primitives`)

- Import `EASE` — never invent easings. Durations 0.6–1.3s.
- Reveal-on-scroll ONCE (`Reveal`, `RevealGroup`+`RevealItem`, `TextReveal`,
  `ScaleReveal`, `Parallax`, `Counter`, `Marquee`). Compose these; only write
  raw `motion.*` for hover/tap micro-interactions.
- Stagger children 0.06–0.1s. Hover transitions 0.3–0.4s.
- Never animate `width/height/top/left` — transforms + clip-path only.
- Everything must degrade gracefully with `prefers-reduced-motion` (the
  provider handles framer; CSS marquee pauses itself).

## Layout

- `<Container>` = `max-w-[1440px] px-5 sm:px-8 lg:px-12`. Never a custom max-width.
- Sections: `py-24 md:py-36` (the `<Section>` shell does this).
- Grids: `grid grid-cols-1 md:grid-cols-12 gap-x-6` — text columns ~5/12,
  content ~7/12, asymmetric on purpose.
- Desktop-first polish but must be flawless at 375px.

## Voice (copy)

First person, confident, short sentences. Outcome-oriented ("design that
ships", "brands people remember"). Lowercase display headlines except proper
nouns. No exclamation marks, no buzzword soup.

## Accessibility

Semantic landmarks, one `h1` per page, alt text on every image, focus-visible
styles exist globally, interactive elements are real `<a>`/`<button>`,
decorative elements get `aria-hidden="true"`.
