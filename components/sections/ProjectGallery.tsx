/**
 * Project Gallery — the secondary grid of everything that is not featured.
 * Two-column editorial layout: the right column rides ~4rem lower so rows
 * read as a stagger instead of a spreadsheet. Server component — all motion
 * comes from the composed primitives.
 */
import type { Project } from "@/lib/projects";
import type { Dictionary } from "@/lib/dictionaries";
import type { Lang } from "@/lib/i18n";
import { cn } from "@/lib/utils";
import { Section, fill, renderAccent } from "@/components/ui";
import { ProjectCard } from "@/components/ui/ProjectCard";
import { Reveal, RevealGroup, RevealItem, TextReveal } from "@/components/motion/primitives";

export function ProjectGallery({
  projects,
  total,
  lang,
  t,
}: {
  projects: Project[];
  total: number;
  lang: Lang;
  t: Dictionary;
}) {
  const hasProjects = projects.length > 0;

  return (
    <Section id="gallery" index={4} label={t.gallery.label}>
      {/* header row: oversized title + running count */}
      <div className="flex flex-wrap items-end justify-between gap-x-8 gap-y-4">
        <TextReveal
          as="h2"
          className="display text-4xl md:text-6xl"
          lines={t.gallery.headline.map(renderAccent)}
        />
        <Reveal y={14} delay={0.15} duration={0.7}>
          <p className="meta-label">{fill(t.gallery.count, { total })}</p>
        </Reveal>
      </div>

      {hasProjects ? (
        <>
          <RevealGroup
            className={cn(
              "mt-14 grid grid-cols-1 gap-x-6 gap-y-16 md:mt-20 md:grid-cols-2",
              // the offset column hangs 4rem lower — give it room to land
              projects.length > 1 && "md:pb-16",
            )}
          >
            {projects.map((project, i) => (
              <div key={project.slug} className={cn(i % 2 === 1 && "md:translate-y-16")}>
                <RevealItem>
                  <ProjectCard project={project} lang={lang} t={t} />
                </RevealItem>
              </div>
            ))}
          </RevealGroup>

          <Reveal y={16} duration={0.7} className="mt-16 text-center md:mt-24">
            <p className="meta-label">{t.gallery.note}</p>
          </Reveal>
        </>
      ) : (
        <Reveal y={16} duration={0.7} className="mt-14 text-center">
          <p className="meta-label">{t.gallery.empty}</p>
        </Reveal>
      )}
    </Section>
  );
}
