/**
 * Single source of truth for everything "about the owner" of this site that is
 * the SAME in both languages — name, email, links, city, client names, numbers.
 *
 * Bedirhan: edit the values here and the whole site (header, contact, footer,
 * SEO tags) updates. Text that DIFFERS between English and Turkish (the role,
 * the tagline, every sentence on the page) lives in lib/dictionaries/en.ts and
 * lib/dictionaries/tr.ts instead.
 */
export const site = {
  name: "Bedirhan Demirel",
  firstName: "Bedirhan",
  /** Used for <title>, OpenGraph and the sitemap. */
  url: "https://bedirhandemirel.beyondkaira.com",
  // TODO(Bedirhan): replace with your real contact address before launch.
  email: "hello@bedirhandemirel.com",
  /** City only — the country is added by the dictionaries where needed. */
  city: "Ankara",
  country: "Türkiye",
  /** IANA timezone for the little studio clock in the header. */
  timezone: "Europe/Istanbul",
  /** Three-letter clock prefix, e.g. "ank 14:32:07". */
  clockLabel: "ank",
  socials: [
    { label: "Behance", href: "https://www.behance.net/bedirhandemirel" },
    { label: "Instagram", href: "https://www.instagram.com/gucebedirhan" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/bedirhan-demirel/" },
    { label: "X", href: "https://x.com/gucebedirhan" },
  ],
  /**
   * Client names shown in the marquee strip. Placeholder demo brands —
   * replace with real client names as they come in. Brand names are not
   * translated, so they live here rather than in the dictionaries.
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
} as const;

/** "Ankara, Türkiye" — used in meta rows and the JSON-LD address. */
export const siteLocation = `${site.city}, ${site.country}`;

export type Site = typeof site;
