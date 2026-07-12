/**
 * Process — how a project moves from first call to launch. Four numbered
 * full-width rows; hovering a row tints the title and swaps the mono index
 * into the serif accent (pure CSS group-hover, no JS). The steps themselves
 * are copy, so they live in lib/dictionaries/{en,tr}.ts.
 */
import type { Dictionary } from "@/lib/dictionaries";
import { Section, Tag, renderAccent } from "@/components/ui";
import { Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/motion/primitives";
import { pad } from "@/lib/utils";

export function Process({ t }: { t: Dictionary }) {
  return (
    <Section id="process" index={5} label={t.process.label}>
      {/* intro — display headline + short supporting line */}
      <div className="grid grid-cols-1 gap-y-8 md:grid-cols-12 md:gap-x-6">
        <TextReveal
          as="h2"
          className="display text-4xl md:col-span-8 md:text-6xl"
          lines={t.process.headline.map(renderAccent)}
        />
        <Reveal delay={0.2} className="md:col-span-4 md:self-end">
          <p className="text-base text-muted md:text-lg">{t.process.blurb}</p>
        </Reveal>
      </div>

      {/* the four steps */}
      <RevealGroup className="mt-14 md:mt-20" stagger={0.08}>
        {t.process.steps.map((step, i) => (
          <RevealItem key={step.title} className="group rule">
            <div className="grid grid-cols-1 gap-y-4 py-8 md:grid-cols-12 md:gap-x-6 md:gap-y-0 md:py-10">
              {/* index — mono by default, serif accent on row hover */}
              <div className="md:col-span-2">
                <span className="relative inline-block">
                  <span className="meta-label transition-opacity duration-300 group-hover:opacity-0">
                    ( {pad(i + 1)} )
                  </span>
                  <span
                    aria-hidden="true"
                    className="accent-serif absolute left-0 top-0 text-sm text-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  >
                    ( {pad(i + 1)} )
                  </span>
                </span>
              </div>

              <h3 className="display text-3xl transition-colors duration-300 group-hover:text-accent md:col-span-4 md:text-5xl">
                {step.title}
              </h3>

              <p className="text-base text-muted md:col-span-4">{step.description}</p>

              <div className="flex flex-wrap content-start gap-2 md:col-span-2 md:justify-end">
                {step.deliverables.map((deliverable) => (
                  <Tag key={deliverable}>{deliverable}</Tag>
                ))}
              </div>
            </div>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
