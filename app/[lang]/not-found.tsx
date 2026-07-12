"use client";

/**
 * 404. Next renders not-found pages without the [lang] route param, so the
 * language has to come from the URL itself — otherwise a Turkish visitor gets
 * Turkish chrome (header, footer) wrapped around an English apology.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Container, renderAccent } from "@/components/ui";
import { getDictionary } from "@/lib/dictionaries";
import { DEFAULT_LANG, localePath, type Lang } from "@/lib/i18n";

function langFromPath(pathname: string): Lang {
  return /^\/tr(\/|$)/.test(pathname) ? "tr" : DEFAULT_LANG;
}

export default function NotFound() {
  const lang = langFromPath(usePathname() ?? "/");
  const t = getDictionary(lang);

  return (
    <Container className="flex min-h-[70vh] flex-col items-start justify-center py-40">
      <p className="meta-label">{t.notFound.label}</p>
      <h1 className="display mt-6 text-5xl sm:text-7xl">{renderAccent(t.notFound.headline)}</h1>
      <Link
        href={localePath(lang, "/")}
        className="mt-10 font-mono text-xs uppercase tracking-[0.14em] text-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
      >
        {t.notFound.back}
      </Link>
    </Container>
  );
}
