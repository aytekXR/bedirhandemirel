/**
 * About — portrait + first-person positioning statement.
 * Server component: composes the client-side motion primitives only.
 * (The numbers moved up into the hero, where the reference site puts them —
 * and where they render as plain static text rather than a count-up.)
 */
import Image from "next/image";
import { site } from "@/lib/site";
import type { Dictionary } from "@/lib/dictionaries";
import { localePath, type Lang } from "@/lib/i18n";
import { Section, ArrowLink, fill, renderAccent } from "@/components/ui";
import { Reveal, TextReveal, ScaleReveal, Parallax } from "@/components/motion/primitives";

export function About({ lang, t }: { lang: Lang; t: Dictionary }) {
  const values = { firstName: site.firstName, city: site.city };

  return (
    <Section id="about" index={1} label={t.about.label}>
      <div className="grid grid-cols-1 gap-x-6 gap-y-14 md:grid-cols-12">
        {/* portrait */}
        <div className="md:col-span-5">
          <Parallax amount={40}>
            <ScaleReveal>
              <Image
                src="/portrait.png"
                alt={`${site.name} — ${t.meta.role}, ${site.city}`}
                width={1040}
                height={1300}
                sizes="(max-width: 768px) 100vw, 40vw"
                quality={75}
                className="aspect-[4/5] w-full bg-panel object-cover"
              />
            </ScaleReveal>
            <p className="meta-label mt-4">
              ( {site.firstName}, {site.city} )
            </p>
          </Parallax>
        </div>

        {/* statement + bio */}
        <div className="md:col-span-7 lg:pl-10">
          <TextReveal
            as="h2"
            className="display text-3xl md:text-5xl"
            lines={t.about.headline.map(renderAccent)}
          />

          <Reveal
            delay={0.15}
            className="mt-8 max-w-prose space-y-5 text-base leading-relaxed text-muted md:mt-10 md:text-lg"
          >
            {t.about.paragraphs.map((paragraph, i) => (
              <p key={i}>{fill(paragraph, values)}</p>
            ))}
          </Reveal>

          <Reveal delay={0.25} className="mt-10">
            <ArrowLink href={localePath(lang, "/#contact")}>{t.about.cta}</ArrowLink>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}
