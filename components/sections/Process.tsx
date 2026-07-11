/**
 * Process — how a project moves from first call to launch. Four numbered
 * full-width rows; hovering a row tints the title and swaps the mono index
 * into the serif accent (pure CSS group-hover, no JS).
 */
import { Section, Tag } from "@/components/ui";
import { Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/motion/primitives";
import { pad } from "@/lib/utils";

interface ProcessStep {
  /** One lowercase display word. */
  title: string;
  description: string;
  /** 2–3 mono deliverable tags. */
  deliverables: string[];
}

const STEPS: ProcessStep[] = [
  {
    title: "discover",
    description:
      "I start inside the brand — audit, conversations, competitors, ambitions. The brief gets sharper before anything gets drawn.",
    deliverables: ["audit", "research", "brief"],
  },
  {
    title: "define",
    description:
      "Findings become a point of view: strategy, creative direction and moodboards we sign off together before design begins.",
    deliverables: ["strategy", "direction", "moodboards"],
  },
  {
    title: "design",
    description:
      "The identity system takes shape — logo, type, color, layout. I iterate in the open, so nothing lands as a surprise.",
    deliverables: ["identity", "systems", "iteration"],
  },
  {
    title: "deliver",
    description:
      "Everything you need to launch and stay consistent: guidelines, assets in every format, support while it goes live.",
    deliverables: ["guidelines", "assets", "launch"],
  },
];

export function Process() {
  return (
    <Section id="process" index={5} label="process">
      {/* intro — display headline + short supporting line */}
      <div className="grid grid-cols-1 gap-y-8 md:grid-cols-12 md:gap-x-6">
        <TextReveal
          as="h2"
          className="display text-4xl md:col-span-8 md:text-6xl"
          lines={[
            "clear steps,",
            <span key="accent" className="accent-serif text-accent">
              no guesswork.
            </span>,
          ]}
        />
        <Reveal delay={0.2} className="md:col-span-4 md:self-end">
          <p className="text-base text-muted md:text-lg">
            Every project runs through the same four steps — sized to the
            work, never skipped. You always know where we are and what ships
            next.
          </p>
        </Reveal>
      </div>

      {/* the four steps */}
      <RevealGroup className="mt-14 md:mt-20" stagger={0.08}>
        {STEPS.map((step, i) => (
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
