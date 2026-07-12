/**
 * Two-language routing, with no i18n library.
 *
 * English is the default and lives at the bare URLs ("/", "/work/atlas-coffee").
 * Turkish is prefixed ("/tr", "/tr/work/atlas-coffee"). middleware.ts rewrites
 * un-prefixed requests into the /en tree so both languages are rendered by the
 * same app/[lang]/... routes and both are statically generated at build time.
 *
 * All copy lives in lib/dictionaries/{en,tr}.ts.
 */
export const LANGS = ["en", "tr"] as const;

export type Lang = (typeof LANGS)[number];

/** The language served from the un-prefixed URLs. */
export const DEFAULT_LANG: Lang = "en";

export function isLang(value: string): value is Lang {
  return (LANGS as readonly string[]).includes(value);
}

/**
 * Turn an app-relative path into a language-correct href.
 *   localePath("en", "/#work")           -> "/#work"
 *   localePath("tr", "/#work")           -> "/tr#work"
 *   localePath("tr", "/work/atlas-coffee") -> "/tr/work/atlas-coffee"
 *
 * The hash is split off first: naively prefixing "/#work" would produce
 * "/tr/#work", whose trailing slash triggers a redirect and drops the anchor.
 */
export function localePath(lang: Lang, path: string): string {
  const hashAt = path.indexOf("#");
  const pathname = hashAt === -1 ? path : path.slice(0, hashAt);
  const hash = hashAt === -1 ? "" : path.slice(hashAt);
  const clean = pathname.startsWith("/") ? pathname : `/${pathname}`;

  if (lang === DEFAULT_LANG) return `${clean}${hash}`;
  const prefixed = clean === "/" ? `/${lang}` : `/${lang}${clean}`;
  return `${prefixed}${hash}`;
}

/** The other language — powers the EN/TR switch. */
export function otherLang(lang: Lang): Lang {
  return lang === "en" ? "tr" : "en";
}

/**
 * The same page in the other language, so the switch keeps you on the project
 * you were reading instead of dumping you on the home page.
 *
 * Strips ANY language prefix, not just the non-default one. That matters:
 * usePathname() reports the *internal* route while prerendering ("/en/work/x",
 * because proxy.ts rewrites there) but the *public* URL in the browser
 * ("/work/x"). Stripping both makes the two agree — otherwise English pages
 * would ship a link to "/tr/en/work/x" and then quietly rewrite it on hydration.
 */
export function switchLangPath(pathname: string, to: Lang): string {
  const stripped = pathname.replace(new RegExp(`^/(${LANGS.join("|")})(?=/|$)`), "") || "/";
  return localePath(to, stripped);
}
