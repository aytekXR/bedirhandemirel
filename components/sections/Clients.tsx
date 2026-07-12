/**
 * Clients — a breathing marquee interlude between About and the work.
 * Two full-bleed rows of client names drift in opposite directions;
 * hovering a row pauses it and individual names light up. Kept short on
 * purpose: proof, not a chapter.
 */
import { site } from "@/lib/site";
import type { Dictionary } from "@/lib/dictionaries";
import { Container, Section } from "@/components/ui";
import { Marquee, Reveal } from "@/components/motion/primitives";

/** One pass of names separated by an accent glyph (Marquee doubles it for the loop). */
function NamesRow({ names }: { names: readonly string[] }) {
  return (
    <>
      {names.map((name) => (
        <span key={name} className="flex items-center">
          <span className="font-display text-3xl font-medium tracking-tight whitespace-nowrap text-faint transition-colors duration-300 hover:text-foreground md:text-5xl">
            {name}
          </span>
          <span aria-hidden="true" className="mx-8 text-lg text-accent md:text-xl">
            ✦
          </span>
        </span>
      ))}
    </>
  );
}

export function Clients({ t }: { t: Dictionary }) {
  const reversed = [...site.clients].reverse();

  return (
    <Section id="clients" index={2} label={t.clients.label} bleed className="py-14! md:py-20!">
      <h2 className="sr-only">{t.clients.title}</h2>

      <Reveal y={20} duration={0.8}>
        <div className="flex flex-col gap-4 border-y border-line py-7 md:gap-6 md:py-10">
          <Marquee duration={48} pauseOnHover>
            <NamesRow names={site.clients} />
          </Marquee>
          <Marquee duration={38} reverse pauseOnHover>
            <NamesRow names={reversed} />
          </Marquee>
        </div>
      </Reveal>

      <Container>
        <Reveal y={12} delay={0.15} duration={0.7}>
          <p className="meta-label pt-8 text-center md:pt-10">{t.clients.note}</p>
        </Reveal>
      </Container>
    </Section>
  );
}
