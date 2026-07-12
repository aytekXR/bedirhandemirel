/**
 * Featured work — one oversized editorial row per project. Image and meta
 * alternate sides; the whole row is a single link to the case study, so the
 * "view case" cue is a styled span (never a nested anchor). Server component:
 * all motion comes from the shared primitives, hover zoom is pure CSS.
 */
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import type { Dictionary } from "@/lib/dictionaries";
import { localePath, type Lang } from "@/lib/i18n";
import { ArrowLink, Section, Tag, renderAccent } from "@/components/ui";
import { Reveal, ScaleReveal, TextReveal } from "@/components/motion/primitives";
import { cn, pad } from "@/lib/utils";

export function FeaturedProjects({
  projects,
  lang,
  t,
}: {
  projects: Project[];
  lang: Lang;
  t: Dictionary;
}) {
  return (
    <Section id="work" index={3} label={t.featured.label}>
      {/* intro row */}
      <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
        <TextReveal
          as="h2"
          className="display text-4xl md:text-6xl"
          lines={t.featured.headline.map(renderAccent)}
        />
        <Reveal delay={0.15} y={20} className="md:max-w-sm md:pb-1">
          <p className="text-base text-muted md:text-lg">{t.featured.blurb}</p>
        </Reveal>
      </div>

      {/* editorial project rows */}
      <div className="mt-16 space-y-24 md:mt-24 md:space-y-32">
        {projects.map((project, i) => {
          const flipped = i % 2 === 1;
          return (
            <Link
              key={project.slug}
              href={localePath(lang, `/work/${project.slug}`)}
              aria-label={`${project.title} — ${t.work.viewProject}`}
              className="group grid grid-cols-1 items-center gap-x-6 gap-y-8 md:grid-cols-12"
            >
              <ScaleReveal className={cn("md:col-span-7", flipped && "md:order-2")}>
                <div className="overflow-hidden bg-panel">
                  <Image
                    src={project.cover.src}
                    alt={project.cover.alt}
                    width={project.cover.width}
                    height={project.cover.height}
                    sizes="(max-width: 768px) 100vw, 60vw"
                    quality={90}
                    priority={i === 0}
                    className="aspect-[4/3] w-full object-cover transition-transform duration-700 ease-out-soft will-change-transform group-hover:scale-[1.04]"
                  />
                </div>
              </ScaleReveal>

              <Reveal
                delay={0.12}
                className={cn(
                  "self-center md:col-span-5",
                  flipped ? "md:order-1 md:pr-6 lg:pr-14" : "md:pl-6 lg:pl-14",
                )}
              >
                <p className="meta-label">
                  ( {pad(i + 1)} — {project.year} )
                </p>
                <h3 className="display mt-4 text-3xl transition-colors duration-300 group-hover:text-accent md:text-5xl">
                  {project.title}
                </h3>
                <p className="mt-4 max-w-md text-base text-muted md:text-lg">{project.description}</p>
                <div className="mt-6 flex flex-wrap gap-2">
                  {project.services.map((service) => (
                    <Tag key={service}>{service}</Tag>
                  ))}
                </div>
                {/* styled like ArrowLink — a span, because the row is already the anchor */}
                <span className="mt-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors duration-300 group-hover:text-accent">
                  {t.featured.viewCase}
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </span>
              </Reveal>
            </Link>
          );
        })}
      </div>

      <Reveal className="mt-20 flex justify-center md:mt-28">
        <ArrowLink href={localePath(lang, "/#gallery")}>{t.featured.more}</ArrowLink>
      </Reveal>
    </Section>
  );
}
