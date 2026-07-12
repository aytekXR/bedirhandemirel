/**
 * Case-study opener: back link + meta row, oversized project title, muted
 * lede, a four-cell fact grid and the full-bleed cover image. Server
 * component — all motion comes from the shared primitives.
 */
import Image from "next/image";
import type { Project } from "@/lib/projects";
import type { Dictionary } from "@/lib/dictionaries";
import { localePath, type Lang } from "@/lib/i18n";
import { Container, ArrowLink, Tag } from "@/components/ui";
import { Reveal, RevealGroup, RevealItem, TextReveal, ScaleReveal, Parallax } from "@/components/motion/primitives";

/** "brand & digital"-style scope line, derived from the first service. */
function deriveScope(services: string[]): string {
  return services.slice(0, 2).join(" & ").toLowerCase() || "—";
}

export function ProjectHero({ project, lang, t }: { project: Project; lang: Lang; t: Dictionary }) {
  return (
    <header>
      <Container className="pt-28 md:pt-36">
        {/* back link + case-study meta */}
        <Reveal y={16} duration={0.7}>
          <div className="flex items-center justify-between gap-4">
            <ArrowLink href={localePath(lang, "/#work")}>{t.work.allWork}</ArrowLink>
            <span className="meta-label">
              ( {t.work.caseStudy} — {project.year} )
            </span>
          </div>
        </Reveal>

        {/* title + lede */}
        <TextReveal
          as="h1"
          lines={[project.title]}
          delay={0.05}
          className="display mt-10 text-5xl sm:text-7xl lg:text-8xl md:mt-14"
        />
        <Reveal delay={0.18} className="mt-6 max-w-2xl">
          <p className="text-base text-muted md:text-lg">{project.description}</p>
        </Reveal>

        {/* fact grid */}
        <RevealGroup
          delay={0.25}
          className="rule mt-12 grid grid-cols-2 gap-6 py-6 md:mt-16 md:grid-cols-4"
        >
          <RevealItem>
            <p className="meta-label">( {t.work.client} )</p>
            <p className="mt-2 text-sm text-foreground md:text-base">{project.client}</p>
          </RevealItem>
          <RevealItem>
            <p className="meta-label">( {t.work.year} )</p>
            <p className="mt-2 text-sm text-foreground md:text-base">{project.year}</p>
          </RevealItem>
          <RevealItem>
            <p className="meta-label">( {t.work.services} )</p>
            <div className="mt-2 flex flex-wrap gap-1.5">
              {project.services.map((service) => (
                <Tag key={service}>{service}</Tag>
              ))}
            </div>
          </RevealItem>
          <RevealItem>
            <p className="meta-label">( {t.work.scope} )</p>
            <p className="mt-2 text-sm text-foreground md:text-base">{deriveScope(project.services)}</p>
          </RevealItem>
        </RevealGroup>
      </Container>

      {/* full-bleed cover — the extra 5rem of image height plus the negative
          margins gives the parallax drift room without exposing gaps */}
      <div className="mt-14 md:mt-20">
        <ScaleReveal>
          <Parallax amount={36} className="-my-10">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              width={project.cover.width}
              height={project.cover.height}
              sizes="100vw"
              quality={90}
              priority
              className="h-[calc(60vh+5rem)] w-full bg-panel object-cover md:h-[calc(80vh+5rem)]"
            />
          </Parallax>
        </ScaleReveal>
      </div>
    </header>
  );
}
