/**
 * Contact — the closing moment. Full-bleed CTA marquee, then the email
 * address as an oversized display headline with an underline sweep on hover,
 * availability + location meta-labels, socials, and a short sign-off line.
 * Server component: all motion comes from the shared primitives; the hover
 * underline is pure CSS.
 */
import { site } from "@/lib/site";
import { Container, Section, ArrowLink } from "@/components/ui";
import { Reveal, RevealGroup, RevealItem, Marquee } from "@/components/motion/primitives";

const MARQUEE_REPEATS = 4;

export function Contact() {
  return (
    <Section id="contact" index={7} label="contact" bleed>
      <h2 className="sr-only">Contact</h2>

      {/* full-bleed CTA strip — decorative texture, hidden from readers */}
      <div aria-hidden="true">
        <Reveal y={0} duration={1}>
          <Marquee duration={30} className="border-y border-line py-5 md:py-8">
            {Array.from({ length: MARQUEE_REPEATS }).map((_, i) => (
              <span key={i} className="flex items-center">
                <span className="display whitespace-nowrap px-6 text-4xl text-faint md:px-10 md:text-6xl">
                  let&apos;s work together
                </span>
                <span className="text-3xl text-accent md:text-5xl">✺</span>
              </span>
            ))}
          </Marquee>
        </Reveal>
      </div>

      <Container>
        <div className="py-16 text-center md:py-24">
          <Reveal y={16} duration={0.7}>
            <p className="meta-label">( have a project in mind? )</p>
          </Reveal>

          <Reveal delay={0.1}>
            <a
              href={`mailto:${site.email}`}
              className="display group relative mt-6 inline-block max-w-full break-words text-3xl text-foreground transition-colors duration-300 hover:text-accent sm:text-5xl md:mt-10 lg:text-7xl"
            >
              {site.email}
              {/* underline sweep */}
              <span
                aria-hidden="true"
                className="ease-out-soft absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-accent transition-transform duration-500 group-hover:scale-x-100 md:-bottom-2 md:h-0.5"
              />
            </a>
          </Reveal>

          <Reveal delay={0.18} y={16} duration={0.7}>
            <div className="mt-8 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 md:mt-12">
              <p className="meta-label flex items-center gap-2">
                <span className="inline-block size-1.5 rounded-full bg-accent" aria-hidden="true" />
                {site.availability}
              </p>
              <p className="meta-label">{site.location}</p>
            </div>
          </Reveal>

          <RevealGroup
            className="mt-14 flex flex-wrap items-center justify-center gap-8 md:mt-20"
            delay={0.1}
          >
            {site.socials.map((social) => (
              <RevealItem key={social.label}>
                <ArrowLink href={social.href} external>
                  {social.label}
                </ArrowLink>
              </RevealItem>
            ))}
          </RevealGroup>

          <Reveal delay={0.2} className="mt-14 md:mt-20">
            <p className="mx-auto max-w-md text-base text-muted md:text-lg">
              tell me what you&apos;re building — I&apos;ll shape how people see it.
            </p>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
