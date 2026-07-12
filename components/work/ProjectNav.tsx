/**
 * Prev/next case navigation at the foot of every project page. The pair is
 * produced by lib/projects.getAdjacentProjects (wraps around the list), so
 * browsing never dead-ends: the last case loops back to the first. A vertical
 * hairline splits the two directions; a centered mono link underneath routes
 * back to the full gallery on the home page.
 *
 * Server component — motion comes entirely from the composed <Reveal>
 * primitives, hover nudges are plain CSS transitions.
 */
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import type { Dictionary } from "@/lib/dictionaries";
import { localePath, type Lang } from "@/lib/i18n";
import { Container } from "@/components/ui";
import { Reveal } from "@/components/motion/primitives";

/** Shared classes for the big clamped titles on both sides. */
const TITLE =
  "display line-clamp-2 min-w-0 break-words pb-[0.1em] -mb-[0.1em] text-2xl transition-colors duration-300 group-hover:text-accent sm:text-4xl md:text-5xl";

const ICON = "size-5 shrink-0 transition-transform duration-300 sm:size-7 md:size-8";

export function ProjectNav({
  prev,
  next,
  lang,
  t,
}: {
  prev: Project;
  next: Project;
  lang: Lang;
  t: Dictionary;
}) {
  return (
    <nav aria-label={t.work.nav} className="rule">
      <Container>
        <Reveal>
          <div className="grid grid-cols-2 divide-x divide-line">
            {/* previous case */}
            <Link
              href={localePath(lang, `/work/${prev.slug}`)}
              className="group flex min-w-0 flex-col items-start justify-between gap-8 py-14 pr-6 md:gap-12 md:py-20 md:pr-12"
            >
              <span className="meta-label">( {t.work.previous} )</span>
              <span className="flex min-w-0 items-center gap-3 md:gap-5">
                <ArrowLeft aria-hidden="true" className={`${ICON} group-hover:-translate-x-1.5`} />
                <span className={TITLE}>{prev.title}</span>
              </span>
            </Link>

            {/* next case */}
            <Link
              href={localePath(lang, `/work/${next.slug}`)}
              className="group flex min-w-0 flex-col items-end justify-between gap-8 py-14 pl-6 text-right md:gap-12 md:py-20 md:pl-12"
            >
              <span className="meta-label">( {t.work.next} )</span>
              <span className="flex min-w-0 items-center gap-3 md:gap-5">
                <span className={TITLE}>{next.title}</span>
                <ArrowRight aria-hidden="true" className={`${ICON} group-hover:translate-x-1.5`} />
              </span>
            </Link>
          </div>
        </Reveal>

        <Reveal y={16} delay={0.1} duration={0.7}>
          <div className="rule flex justify-center py-8 md:py-10">
            {/* raw mono utilities instead of .meta-label so hover:text-accent
                (layered) is not overridden by the unlayered .meta-label color */}
            <Link
              href={localePath(lang, "/#gallery")}
              className="font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors duration-300 hover:text-accent"
            >
              {t.work.backToAll}
            </Link>
          </div>
        </Reveal>
      </Container>
    </nav>
  );
}
