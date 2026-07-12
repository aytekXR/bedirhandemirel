/**
 * Case-study overview: sticky meta column (services, tools, links) beside the
 * long-form paragraphs, with an optional outcome-metrics strip underneath.
 * Renders nothing at all when the project has neither overview nor results.
 */
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import type { Dictionary } from "@/lib/dictionaries";
import { Container, Tag } from "@/components/ui";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/primitives";
import { cn } from "@/lib/utils";

export function ProjectOverview({ project, t }: { project: Project; t: Dictionary }) {
  const paragraphs = project.overview ?? [];
  const results = project.results ?? [];
  const tools = project.tools ?? [];
  const links = project.links ?? [];
  const hasOverview = paragraphs.length > 0;
  const hasResults = results.length > 0;

  if (!hasOverview && !hasResults) return null;

  return (
    <section aria-label={t.work.overviewSr} className="py-20 md:py-28">
      <Container>
        {hasOverview && (
          <div className="grid grid-cols-1 gap-x-6 gap-y-10 md:grid-cols-12">
            {/* sticky meta column */}
            <div className="md:sticky md:top-28 md:col-span-4 md:self-start">
              <Reveal y={16} duration={0.7}>
                <p className="meta-label">( {t.work.overview} )</p>

                {project.services.length > 0 && (
                  <ul className="mt-6 flex flex-wrap gap-2" aria-label={t.work.services}>
                    {project.services.map((service) => (
                      <li key={service}>
                        <Tag>{service}</Tag>
                      </li>
                    ))}
                  </ul>
                )}

                {tools.length > 0 && (
                  <div className="mt-8">
                    <p className="meta-label">( {t.work.tools} )</p>
                    <ul className="mt-3 space-y-1">
                      {tools.map((tool) => (
                        <li key={tool} className="text-sm text-muted">
                          {tool}
                        </li>
                      ))}
                    </ul>
                  </div>
                )}

                {links.length > 0 && (
                  <div className="mt-8">
                    <p className="meta-label">( {t.work.links} )</p>
                    <ul className="mt-3 space-y-2">
                      {links.map((link) => (
                        <li key={link.href + link.label}>
                          <a
                            href={link.href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em] text-foreground transition-colors hover:text-accent"
                          >
                            {link.label}
                            <ArrowUpRight
                              aria-hidden="true"
                              className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                            />
                          </a>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </Reveal>
            </div>

            {/* case-study paragraphs */}
            <div className="space-y-6 md:col-span-8 md:space-y-8">
              {paragraphs.map((paragraph, i) => (
                <Reveal key={i} delay={Math.min(i * 0.08, 0.32)}>
                  <p
                    className={cn(
                      "text-lg leading-relaxed md:text-xl",
                      i === 0 ? "text-foreground" : "text-muted",
                    )}
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>
          </div>
        )}

        {hasResults && (
          <RevealGroup
            className={cn(
              "rule grid grid-cols-1 gap-8 pt-10 sm:grid-cols-3",
              hasOverview && "mt-16 md:mt-24",
            )}
          >
            {results.map((result) => (
              <RevealItem key={result.label}>
                <p className="display text-4xl text-accent md:text-6xl">{result.value}</p>
                <p className="meta-label mt-3">{result.label}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        )}
      </Container>
    </section>
  );
}
