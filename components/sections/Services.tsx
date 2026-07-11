"use client";

/**
 * Services — what Bedirhan offers, as an interactive index. Every row is a
 * link to /#contact: a service here is a conversation starter, not a subpage.
 * Row hover swaps the display name into the serif accent (same language as
 * the fullscreen menu) while a framer-motion arrow nudges toward the corner.
 */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Section } from "@/components/ui";
import {
  EASE,
  motion,
  Reveal,
  RevealGroup,
  RevealItem,
  TextReveal,
} from "@/components/motion/primitives";
import { pad } from "@/lib/utils";

interface Service {
  /** Lowercase display name. */
  name: string;
  /** One confident line — what you actually get. */
  blurb: string;
}

const SERVICES: Service[] = [
  {
    name: "brand identity",
    blurb: "logos, type and color systems that hold up everywhere",
  },
  {
    name: "art direction",
    blurb: "one sharp visual point of view, from moodboard to launch",
  },
  {
    name: "packaging design",
    blurb: "shelf presence people pick up, keep and photograph",
  },
  {
    name: "web & digital",
    blurb: "interfaces designed to be used, not just admired",
  },
  {
    name: "pitch decks",
    blurb: "your story, told slide by slide until the room says yes",
  },
  {
    name: "motion & social",
    blurb: "content with enough craft to stop the scroll",
  },
];

export function Services() {
  return (
    <Section id="services" index={6} label="services">
      {/* intro — display headline + short supporting line */}
      <div className="grid grid-cols-1 gap-y-8 md:grid-cols-12 md:gap-x-6">
        <TextReveal
          as="h2"
          className="display text-4xl md:col-span-8 md:text-6xl"
          lines={[
            "everything a brand",
            <span key="line-2">
              needs to <span className="accent-serif text-accent">be seen.</span>
            </span>,
          ]}
        />
        <Reveal delay={0.2} className="md:col-span-4 md:self-end">
          <p className="text-base text-muted md:text-lg">
            Six disciplines, one standard — work that ships on time and gets
            remembered. Every row below ends in the same place: a conversation.
          </p>
        </Reveal>
      </div>

      {/* service index — each row links to the contact section */}
      <RevealGroup className="mt-14 md:mt-20" stagger={0.07}>
        {SERVICES.map((service, i) => (
          <RevealItem key={service.name}>
            <Link
              href="/#contact"
              aria-label={`${service.name} — start a project`}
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
