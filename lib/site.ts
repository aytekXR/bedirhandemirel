/**
 * Single source of truth for everything "about the owner" of this site.
 * Bedirhan: edit values here — name, email, socials, availability — and the
 * whole site (header, contact, footer, SEO tags) updates. No other file
 * needs touching.
 */
export const site = {
  name: "Bedirhan Demirel",
  firstName: "Bedirhan",
  role: "Graphic Designer",
  /** Used for <title>, OpenGraph and the sitemap. */
  url: "https://bedirhandemirel.beyondkaira.com",
  /** One-line positioning used in SEO descriptions and the hero sub-line. */
  tagline:
    "Istanbul-based graphic designer crafting brand identities, packaging and digital experiences for ambitious teams.",
  // TODO(Bedirhan): replace with your real contact address before launch.
  email: "hello@bedirhandemirel.com",
  location: "Istanbul, Türkiye",
  timezone: "Europe/Istanbul",
  availability: "Available for new projects",
  // TODO(Bedirhan): point these at your real profiles (or delete entries).
  socials: [
    { label: "Behance", href: "https://www.behance.net/bedirhandemirel" },
    { label: "Instagram", href: "https://www.instagram.com/bedirhandemirel" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bedirhandemirel" },
    { label: "X", href: "https://x.com/bedirhandemirel" },
  ],
  /** Anchors for the header + fullscreen menu, in display order. */
  nav: [
    { label: "Work", href: "/#work" },
    { label: "About", href: "/#about" },
    { label: "Services", href: "/#services" },
    { label: "Process", href: "/#process" },
    { label: "Contact", href: "/#contact" },
  ],
  /**
   * Client names shown in the marquee strip. Placeholder demo brands —
   * replace with real client names as they come in.
   */
  clients: [
    "Vortex Athletics",
    "Nova Capital",
    "Atlas Coffee Roasters",
    "Lumen Studio",
    "Forma Architecture",
    "Kinetic",
    "Terra Organics",
    "Echo Records",
    "Solara Energy",
    "Mono Publishing",
  ],
  /** Quick numbers for the About section counters. Placeholder values. */
  stats: [
    { value: 6, suffix: "+", label: "years of design practice" },
    { value: 40, suffix: "+", label: "projects shipped" },
    { value: 25, suffix: "+", label: "clients worldwide" },
    { value: 4, suffix: "", label: "design awards" },
  ],
} as const;

export type Site = typeof site;
