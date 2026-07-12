/**
 * English copy for the whole site. This file is the ONE place English text
 * lives — no strings are hardcoded in components.
 *
 * Turkish is lib/dictionaries/tr.ts and must keep the exact same shape (its
 * type is checked against this file, so a missing key is a build error).
 *
 * Curly braces mark the serif-accent words in display headlines:
 *   "makes {brands}"  ->  makes <span class="accent">brands</span>
 * See renderAccent() in components/ui/index.tsx.
 */
export const en = {
  /** SEO + the owner's role/positioning, which are language-dependent. */
  meta: {
    role: "Graphic Designer",
    tagline:
      "Ankara-based graphic designer crafting brand identities, packaging and digital experiences for ambitious teams.",
    keywords: [
      "graphic designer",
      "brand identity",
      "art direction",
      "packaging design",
      "Ankara",
      "Türkiye",
    ],
    ogAlt: "portfolio",
    langName: "English",
    /** Label on the language switch (shows the language you'd switch TO). */
    switchTo: "TR",
    switchToLabel: "Türkçe'ye geç",
  },

  nav: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "Contact", href: "/#contact" },
  ],

  a11y: {
    skip: "Skip to content",
    home: "home",
    menu: "menu",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    primaryNav: "Primary",
    backToTop: "Back to top",
    toDark: "Switch to dark mode",
    toLight: "Switch to light mode",
  },

  hero: {
    /** Display headline, one entry per line. */
    headline: ["design that", "makes {brands}", "{unforgettable.}"],
    cta: "selected work",
    /** The disciplines strip under the headline. */
    disciplinesLabel: "( what i do )",
    disciplines: ["brand identity", "art direction", "packaging", "editorial", "digital"],
    indexLabel: "( selected index )",
    /** Placeholder numbers — Bedirhan replaces these in lib/site.ts. */
    statsLabel: "( in numbers )",
    stats: [
      { value: 6, suffix: "+", label: "years of practice" },
      { value: 40, suffix: "+", label: "projects shipped" },
      { value: 25, suffix: "+", label: "clients worldwide" },
      { value: 4, suffix: "", label: "design awards" },
    ],
    scroll: "( scroll )",
  },

  about: {
    label: "about",
    headline: [
      "good design doesn’t shout.",
      "it convinces. and i build",
      "brands with that kind of",
      "{quiet confidence.}",
    ],
    /** {city} is replaced with the city from lib/site.ts. */
    paragraphs: [
      "i’m {firstName}, a multidisciplinary graphic designer working from {city}. my practice moves between brand identity, packaging and digital: different surfaces, held to the same standard. clarity you can read at a glance.",
      "i partner with startups finding their voice and studios that want a sharper one, anywhere in the world, from first sketch to final files. small team, honest process, work that holds up long after launch.",
    ],
    cta: "let’s talk",
  },

  clients: {
    label: "selected clients",
    title: "Selected clients",
    note: "( trusted by teams that ship )",
  },

  featured: {
    label: "featured work",
    headline: ["selected {work}"],
    blurb: "Identity, packaging and digital, built end to end: from first sketch to launch day.",
    viewCase: "view case",
    more: "more work below",
  },

  gallery: {
    label: "more work",
    headline: ["all {work}"],
    /** {total} is replaced with the real project count. */
    count: "( {total} projects · 2023 → 2025 )",
    note: "( full archive available on request )",
    empty: "( no projects yet · add a folder in content/projects/ )",
  },

  process: {
    label: "process",
    headline: ["clear steps,", "{no guesswork.}"],
    blurb:
      "Every project runs through the same four steps, sized to the work and never skipped. You always know where we are and what ships next.",
    steps: [
      {
        title: "discover",
        description:
          "I start inside the brand: audit, conversations, competitors, ambitions. The brief gets sharper before anything gets drawn.",
        deliverables: ["audit", "research", "brief"],
      },
      {
        title: "define",
        description:
          "Findings become a point of view: strategy, creative direction and moodboards we sign off together before design begins.",
        deliverables: ["strategy", "direction", "moodboards"],
      },
      {
        title: "design",
        description:
          "The identity system takes shape: logo, type, color, layout. I iterate in the open, so nothing lands as a surprise.",
        deliverables: ["identity", "systems", "iteration"],
      },
      {
        title: "deliver",
        description:
          "Everything you need to launch and stay consistent: guidelines, assets in every format, support while it goes live.",
        deliverables: ["guidelines", "assets", "launch"],
      },
    ],
  },

  services: {
    label: "services",
    headline: ["everything a brand", "needs to {be seen.}"],
    blurb:
      "Six disciplines, one standard. Work that ships on time and gets remembered, and every row below ends in the same place: a conversation.",
    startLabel: "start a project",
    items: [
      { name: "brand identity", blurb: "logos, type and color systems that hold up everywhere" },
      { name: "art direction", blurb: "one sharp visual point of view, from moodboard to launch" },
      { name: "packaging design", blurb: "shelf presence people pick up, keep and photograph" },
      { name: "web & digital", blurb: "interfaces designed to be used, not just admired" },
      { name: "pitch decks", blurb: "your story, told slide by slide until the room says yes" },
      { name: "motion & social", blurb: "content with enough craft to stop the scroll" },
    ],
  },

  contact: {
    label: "contact",
    title: "Contact",
    marquee: "let’s work together",
    prompt: "( have a project in mind? )",
    /** The green-dot badge. It appears HERE only — never in the hero. */
    availability: "Available for new projects",
    signoff: "tell me what you’re building, and I’ll shape how people see it.",
  },

  footer: {
    rights: "all rights reserved",
  },

  work: {
    allWork: "all work",
    caseStudy: "case study",
    client: "client",
    year: "year",
    services: "services",
    scope: "scope",
    overview: "overview",
    tools: "tools",
    links: "links",
    gallery: "Project gallery",
    overviewSr: "Project overview",
    visual: "visual",
    cover: "cover",
    previous: "previous",
    next: "next",
    backToAll: "( back to all work )",
    nav: "Project navigation",
    viewProject: "view project",
  },

  notFound: {
    label: "( 404 · not found )",
    headline: "This page {wandered off.}",
    back: "← back to home",
  },
};

/**
 * The shape every language must satisfy. Deliberately NOT `as const`: the
 * types must widen to `string` / `string[]` so tr.ts can be checked against
 * this shape rather than against English's exact literals.
 */
export type Dictionary = typeof en;
