"use client";

/**
 * Hero — the full-viewport opener.
 *
 * Structured like the reference site: identity row, oversized headline, a
 * disciplines strip, a monospace index of the featured work (./work/<slug>,
 * the reference's signature device) and a numbers strip — so the first screen
 * carries real information instead of type floating in space. No photography:
 * the drama comes from the scale of the type and the clipped outline wordmark.
 *
 * The "available for new projects" badge deliberately does NOT appear here —
 * it lives once, in the Contact section, where it can actually be acted on.
 *
 * Client component only because of the looping scroll cue (raw motion.span).
 */
import Link from "next/link";
import { site, siteLocation } from "@/lib/site";
import type { Dictionary } from "@/lib/dictionaries";
import { localePath, type Lang } from "@/lib/i18n";
import type { Project } from "@/lib/projects";
import { ArrowLink, Container, renderAccent } from "@/components/ui";
import { EASE, motion, Parallax, Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/motion/primitives";

export function Hero({ lang, t, featured }: { lang: Lang; t: Dictionary; featured: Project[] }) {
  return (
    <section id="home" className="relative flex min-h-svh flex-col overflow-hidden">
      {/* decorative outline wordmark, pinned to and clipped at the fold */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 select-none overflow-hidden"
      >
        <Parallax amount={30}>
          <span className="text-outline block translate-y-[24%] whitespace-nowrap text-center font-display text-[20vw] font-medium lowercase leading-none tracking-[-0.04em]">
            {site.firstName}®
          </span>
        </Parallax>
      </div>

      <Container className="relative z-10 flex flex-1 flex-col pb-8 pt-28 sm:pt-32 md:pb-10">
        {/* top meta row: identity + location */}
        <Reveal y={12} duration={0.7}>
          <div className="rule flex flex-wrap items-center justify-between gap-x-6 gap-y-3 pt-4">
            <span className="meta-label">
              ( {site.name} · {t.meta.role} )
            </span>
            <span className="meta-label">( {siteLocation} )</span>
          </div>
        </Reveal>

        {/* centerpiece: headline on the left, intro + work index on the right */}
        <div className="grid flex-1 grid-cols-1 items-center gap-x-6 gap-y-12 py-14 md:grid-cols-12 md:py-16">
          <div className="md:col-span-7">
            <TextReveal
              as="h1"
              delay={0.12}
              className="display text-5xl sm:text-7xl lg:text-8xl"
              lines={t.hero.headline.map(renderAccent)}
            />
          </div>

          <div className="md:col-span-5 md:pl-8 lg:pl-16">
            <Reveal delay={0.4}>
              <p className="max-w-md text-base leading-relaxed text-muted md:text-lg">
                {t.meta.tagline}
              </p>
              <ArrowLink href={localePath(lang, "/#work")} className="mt-6">
                {t.hero.cta}
              </ArrowLink>
            </Reveal>

            {/* monospace index of the featured cases — the reference's ./works/<slug> device */}
            {featured.length > 0 && (
              <Reveal delay={0.5} className="mt-10 md:mt-14">
                <p className="meta-label">{t.hero.indexLabel}</p>
                <ul className="mt-4">
                  {featured.map((project) => (
                    <li key={project.slug} className="rule">
                      <Link
                        href={localePath(lang, `/work/${project.slug}`)}
                        className="group flex items-baseline justify-between gap-4 py-2.5"
                      >
                        <span className="truncate font-mono text-xs lowercase tracking-[0.06em] text-muted transition-colors duration-300 group-hover:text-accent">
                          ./work/{project.slug}
                        </span>
                        <span className="shrink-0 font-mono text-[0.65rem] tracking-[0.12em] text-faint transition-colors duration-300 group-hover:text-muted">
                          ({project.year})
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </Reveal>
            )}
          </div>
        </div>

        {/* disciplines strip */}
        <Reveal y={16} delay={0.3} duration={0.7}>
          <div className="rule flex flex-wrap items-center gap-x-3 gap-y-2 py-5">
            <span className="meta-label">{t.hero.disciplinesLabel}</span>
            {t.hero.disciplines.map((discipline, i) => (
              <span key={discipline} className="flex items-center gap-3">
                {i > 0 && (
                  <span aria-hidden="true" className="text-[0.6rem] text-accent">
                    ✦
                  </span>
                )}
                <span className="font-display text-sm font-medium lowercase tracking-tight text-foreground md:text-base">
                  {discipline}
                </span>
              </span>
            ))}
          </div>
        </Reveal>

        {/* numbers strip + scroll cue */}
        <RevealGroup
          className="rule grid grid-cols-2 gap-y-6 py-6 md:grid-cols-5 md:items-end"
          delay={0.35}
          stagger={0.06}
        >
          {t.hero.stats.map((stat) => (
            <RevealItem key={stat.label}>
              {/* static text, never a count-up from zero: the real number is in the
                  HTML for crawlers, no-JS visitors and anyone who scrolls past fast */}
              <p className="display text-2xl md:text-4xl">
                {stat.value}
                {stat.suffix}
              </p>
              <p className="meta-label mt-1.5">{stat.label}</p>
            </RevealItem>
          ))}

          <RevealItem className="col-span-2 flex items-center justify-between md:col-span-1 md:justify-end">
            <span className="meta-label md:hidden">{t.hero.statsLabel}</span>
            <span aria-hidden="true" className="flex items-center gap-3">
              <span className="meta-label">{t.hero.scroll}</span>
              <span className="flex h-8 w-px overflow-hidden bg-line">
                <motion.span
                  className="h-full w-full bg-accent"
                  animate={{ y: ["-100%", "100%"] }}
                  transition={{ duration: 2.4, ease: EASE, repeat: Infinity, repeatDelay: 0.5 }}
                />
              </span>
            </span>
          </RevealItem>
        </RevealGroup>
      </Container>
    </section>
  );
}
