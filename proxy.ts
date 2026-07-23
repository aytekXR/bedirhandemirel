import { NextResponse, type NextRequest } from "next/server";
import { DEFAULT_LANG } from "@/lib/i18n";

/**
 * Language routing — rewrite-free stopgap (2026-07-23).
 *
 * The original design served English at the bare URLs by REWRITING "/" ->
 * "/en" (URL unchanged) and redirecting "/en" -> "/". Under `next start`
 * 16.2.10 that rewrite is not applied internally: it is executed as a
 * self-proxy HTTP request (journal: "Failed to proxy https://localhost:3200/
 * ..."), which (a) re-enters this proxy and meets the opposite redirect —
 * an infinite 308 loop — and (b) behind nginx inherits
 * X-Forwarded-Proto=https, so the self-proxy speaks TLS to the plain-HTTP
 * port and every English page 500s (EPROTO). English was unreachable.
 *
 * Until the bare-URL design is restored properly, use no rewrites at all:
 *
 *   /en, /en/...  -> passed through (canonical for now)
 *   /tr, /tr/...  -> passed through
 *   /, /work/x    -> 307 to /en, /en/work/x
 *
 * 307 (not 308) on purpose: nothing may cache the bare->/en redirect
 * permanently, so the original scheme can come back without stale-redirect
 * loops in returning browsers.
 *
 * Matcher unchanged: off /_next, /content, and anything with a file extension.
 */
export default function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  if (
    pathname === `/${DEFAULT_LANG}` ||
    pathname.startsWith(`/${DEFAULT_LANG}/`) ||
    pathname === "/tr" ||
    pathname.startsWith("/tr/")
  ) {
    return NextResponse.next();
  }

  const url = request.nextUrl.clone();
  url.pathname = `/${DEFAULT_LANG}${pathname === "/" ? "" : pathname}`;
  return NextResponse.redirect(url, 307);
}

export const config = {
  matcher: ["/((?!_next|content|.*\\.).*)"],
};
