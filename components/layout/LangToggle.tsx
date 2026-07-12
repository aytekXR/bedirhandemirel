"use client";

/**
 * EN / TR switch. Swaps the language of the page you are currently on rather
 * than sending you home — /work/atlas-coffee <-> /tr/work/atlas-coffee.
 *
 * A plain <Link>, not a button: it navigates to a real, crawlable URL and must
 * keep working without JavaScript.
 */
import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Dictionary } from "@/lib/dictionaries";
import { otherLang, switchLangPath, type Lang } from "@/lib/i18n";

export function LangToggle({ lang, t, className }: { lang: Lang; t: Dictionary; className?: string }) {
  const pathname = usePathname() ?? "/";
  const target = otherLang(lang);

  return (
    <Link
      href={switchLangPath(pathname, target)}
      hrefLang={target}
      aria-label={t.meta.switchToLabel}
      className={`grid h-9 min-w-9 place-items-center rounded-full border border-line px-2.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted transition-colors hover:border-accent hover:text-accent ${className ?? ""}`}
    >
      {t.meta.switchTo}
    </Link>
  );
}
