"use client";

/**
 * Services — what Bedirhan offers, as an interactive index. Every row is a
 * link to #contact: a service here is a conversation starter, not a subpage.
 * Row hover swaps the display name into the serif accent (same language as
 * the fullscreen menu) while a framer-motion arrow nudges toward the corner.
 */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Dictionary } from "@/lib/dictionaries";
import { localePath, type Lang } from "@/lib/i18n";
import { Section, renderAccent } from "@/components/ui";
import {
  EASE,
  motion,
  Reveal,
  RevealGroup,
  RevealItem,
  TextReveal,
} from "@/components/motion/primitives";
import { pad } from "@/lib/utils";

export function Services({ lang, t }: { lang: Lang; t: Dictionary }) {
  return (
    <Section id="services" index={6} label={t.services.label}>
      {/* intro — display headline + short supporting line */}
      <div className="grid grid-cols-1 gap-y-8 md:grid-cols-12 md:gap-x-6">
        <TextReveal
          as="h2"
          className="display text-4xl md:col-span-8 md:text-6xl"
          lines={t.services.headline.map(renderAccent)}
        />
        <Reveal delay={0.2} className="md:col-span-4 md:self-end">
          <p className="text-base text-muted md:text-lg">{t.services.blurb}</p>
        </Reveal>
      </div>

      {/* service index — each row links to the contact section */}
      <RevealGroup className="mt-14 md:mt-20" stagger={0.07}>
        {t.services.items.map((service, i) => (
          <RevealItem key={service.name}>
            <Link
              href={localePath(lang, "/#contact")}
              aria-label={`${service.name} — ${t.services.startLabel}`}
              className="group block"
            >
              <motion.div
                className="rule flex items-baseline justify-between gap-4 py-6 md:py-8"
                initial="rest"
                animate="rest"
                whileHover="hover"
              >
                {/* index + name */}
                <div className="flex min-w-0 items-baseline gap-4 md:gap-8">
                  <span className="meta-label shrink-0 text-faint" aria-hidden="true">
                    ( {pad(i + 1)} )
                  </span>
                  <span className="display text-2xl transition-colors duration-300 group-hover:text-accent md:text-4xl">
                    <span className="group-hover:hidden">{service.name}</span>
                    <span aria-hidden="true" className="accent-serif hidden group-hover:inline">
                      {service.name}
                    </span>
                  </span>
                </div>

                {/* one-liner + arrow */}
                <div className="flex shrink-0 items-center gap-5 self-center md:gap-8">
                  <span className="hidden max-w-xs text-right text-sm text-muted md:block">
                    {service.blurb}
                  </span>
                  <motion.span
                    aria-hidden="true"
                    variants={{ rest: { x: 0, y: 0 }, hover: { x: 4, y: -4 } }}
                    transition={{ duration: 0.35, ease: EASE }}
                    className="text-faint transition-colors duration-300 group-hover:text-accent"
                  >
                    <ArrowUpRight className="size-5 md:size-6" />
                  </motion.span>
                </div>
              </motion.div>
            </Link>
          </RevealItem>
        ))}
        {/* closing hairline under the last row */}
        <RevealItem>
          <div className="rule" aria-hidden="true" />
        </RevealItem>
      </RevealGroup>
    </Section>
  );
}
