import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LANG } from "@/lib/i18n";

/**
 * Language routing.
 *
 * Every page is rendered by app/[lang]/..., but English must live at the bare
 * URLs ("/", "/work/atlas-coffee") — both because they are the URLs already
 * published and because "/" should not redirect. So:
 *
 *   /             -> rewritten (URL unchanged) to /en
 *   /work/x       -> rewritten (URL unchanged) to /en/work/x
 *   /tr, /tr/...  -> passed through untouched
 *   /en, /en/...  -> redirected to the bare URL, so each page has ONE address
 *
 * The matcher below keeps this off /_next, /content (the project-image route),
 * and anything with a file extension (icon.svg, robots.txt, sitemap.xml).
 *
 * (This is Next 16's "proxy" file convention — the renamed middleware.)
 */
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  // /en/foo is a duplicate of /foo — send crawlers and humans to the canonical one.
  if (pathname === `/${DEFAULT_LANG}` || pathname.startsWith(`/${DEFAULT_LANG}/`)) {
    const url = request.nextUrl.clone();
    url.pathname = pathname.slice(`/${DEFAULT_LANG}`.length) || "/";
    return NextResponse.redirect(url, 308);
  }

  if (pathname === "/tr" || pathname.startsWith("/tr/")) return NextResponse.next();

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LANG}${pathname === "/" ? "" : pathname}`;
  return NextResponse.rewrite(url);
}

export const config = {
  matcher: ["/((?!_next|content|.*\\.).*)"],
};
