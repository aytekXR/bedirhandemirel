"use client";

/**
 * Hero — full-viewport typographic opener. No imagery: oversized display
 * type, quiet mono meta rows and a clipped outline wordmark carry the drama.
 * Client component only because of the looping scroll cue (raw motion.span).
 */
import { site } from "@/lib/site";
import { ArrowLink, Container } from "@/components/ui";
import { EASE, motion, Parallax, Reveal, TextReveal } from "@/components/motion/primitives";

export function Hero() {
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
        {/* top meta row: identity + availability */}
        <Reveal y={12} duration={0.7}>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <span className="meta-label">
              ( {site.name} — {site.role} )
            </span>
            <span className="inline-flex items-center gap-2.5 rounded-full border border-line px-3.5 py-1.5 font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted">
              <span aria-hidden="true" className="relative flex size-1.5">
                <span className="absolute inline-flex h-full w-full rounded-full bg-accent opacity-60 motion-safe:animate-ping" />
                <span className="relative inline-flex size-1.5 rounded-full bg-accent" />
              </span>
              {site.availability}
            </span>
          </div>
        </Reveal>

        {/* centerpiece headline + intro column */}
        <div className="flex flex-1 flex-col justify-center gap-10 py-14 md:gap-14">
          <TextReveal
            as="h1"
            delay={0.12}
            className="display text-5xl sm:text-7xl lg:text-8xl"
            lines={[
              "design that",
              <>
                makes <span className="accent-serif text-accent">brands</span>
              </>,
              <span className="accent-serif text-accent">unforgettable.</span>,
            ]}
          />
          <Reveal delay={0.55} className="max-w-md self-end">
            <p className="text-base leading-relaxed text-muted md:text-lg">{site.tagline}</p>
            <ArrowLink href="/#work" className="mt-6">
              selected work
            </ArrowLink>
          </Reveal>
        </div>

        {/* bottom meta row: location + scroll cue */}
        <Reveal y={12} delay={0.35} duration={0.7}>
          <div className="rule flex items-center justify-between pt-5">
            <span className="meta-label">( {site.location} )</span>
            <span aria-hidden="true" className="flex items-center gap-3">
              <span className="meta-label">( scroll )</span>
              <span className="flex h-8 w-px overflow-hidden bg-line">
                <motion.span
                  className="h-full w-full bg-accent"
                  animate={{ y: ["-100%", "100%"] }}
                  transition={{ duration: 2.4, ease: EASE, repeat: Infinity, repeatDelay: 0.5 }}
                />
              </span>
            </span>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
