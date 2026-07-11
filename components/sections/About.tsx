/**
 * About — portrait + first-person positioning statement + stats strip.
 * Server component: composes the client-side motion primitives only.
 */
import Image from "next/image";
import { site } from "@/lib/site";
import { Section, ArrowLink } from "@/components/ui";
import {
  Reveal,
  RevealGroup,
  RevealItem,
  TextReveal,
  ScaleReveal,
  Parallax,
  Counter,
} from "@/components/motion/primitives";

/** Vertical hairlines between stat cells: 2-col grid on mobile, 4-col on md. */
const STAT_DIVIDERS = [
  "",
  "border-l pl-5 sm:pl-8",
  "md:border-l md:pl-8",
  "border-l pl-5 sm:pl-8",
];

export function About() {
  const city = site.location.split(",")[0];

  return (
    <Section id="about" index={1} label="about">
      <div className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-12">
        {/* portrait */}
        <div className="md:col-span-5">
          <Parallax amount={40}>
            <ScaleReveal>
              <Image
                src="/portrait.png"
                alt={`Portrait of ${site.name}, ${site.role.toLowerCase()} based in ${site.location}`}
                width={1040}
                height={1300}
                sizes="(max-width: 768px) 100vw, 40vw"
                quality={75}
                className="aspect-[4/5] w-full bg-panel object-cover"
              />
            </ScaleReveal>
            <p className="meta-label mt-4">
              ( {site.firstName}, {city} )
            </p>
          </Parallax>
        </div>

        {/* statement + bio */}
        <div className="md:col-span-7 lg:pl-10">
          <TextReveal
            as="h2"
            className="display text-3xl md:text-5xl"
            lines={[
              <>good design doesn’t shout.</>,
              <>it convinces — and i build</>,
              <>brands with that kind of</>,
              <>
                <span className="accent-serif text-accent">quiet confidence.</span>
              </>,
            ]}
          />

          <Reveal
            delay={0.15}
            className="mt-8 max-w-prose space-y-5 text-base leading-relaxed text-muted md:mt-10 md:text-lg"
          >
            <p>
              i’m {site.firstName} — a multidisciplinary graphic designer working
              from {city}. my practice moves between brand identity, packaging
              and digital, different surfaces held to the same standard: clarity
              you can read at a glance.
            </p>
            <p>
              i partner with startups finding their voice and studios that want
              a sharper one, anywhere in the world — from first sketch to final
              files. small team, honest process, work that holds up long after
              launch.
            </p>
          </Reveal>

          <Reveal delay={0.25} className="mt-10">
            <ArrowLink href="/#contact">let’s talk</ArrowLink>
          </Reveal>
        </div>
      </div>

      {/* stats strip */}
      <RevealGroup className="mt-20 grid grid-cols-2 md:mt-28 md:grid-cols-4">
        {site.stats.map((stat, i) => (
          <RevealItem
            key={stat.label}
            className={`border-t border-line py-8 pr-4 md:py-10 ${STAT_DIVIDERS[i] ?? ""}`}
          >
            <Counter
              to={stat.value}
              suffix={stat.suffix}
              className="display block text-4xl md:text-6xl"
            />
            <p className="meta-label mt-3">{stat.label}</p>
          </RevealItem>
        ))}
      </RevealGroup>
    </Section>
  );
}
