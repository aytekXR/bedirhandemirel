/**
 * Project case-study page. Fully static: one page per folder in
 * content/projects/, per language, generated at build time.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LANGS, isLang, localePath, otherLang } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { getAdjacentProjects, getProject, getProjectSlugs } from "@/lib/projects";
import { ProjectHero } from "@/components/work/ProjectHero";
import { ProjectOverview } from "@/components/work/ProjectOverview";
import { ProjectGalleryImages } from "@/components/work/ProjectGalleryImages";
import { ProjectNav } from "@/components/work/ProjectNav";

interface Props {
  params: Promise<{ lang: string; slug: string }>;
}

export function generateStaticParams() {
  return LANGS.flatMap((lang) => getProjectSlugs().map((slug) => ({ lang, slug })));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { lang, slug } = await params;
  if (!isLang(lang)) return {};
  const project = getProject(slug, lang);
  if (!project) return {};
  const other = otherLang(lang);
  const path = `/work/${slug}`;

  return {
    title: project.title,
    description: project.description,
    alternates: {
      canonical: localePath(lang, path),
      languages: {
        [lang]: localePath(lang, path),
        [other]: localePath(other, path),
      },
    },
    openGraph: {
      title: project.title,
      description: project.description,
      images: [{ url: project.cover.src, width: project.cover.width, height: project.cover.height }],
      type: "article",
    },
    // Next.js merges metadata shallowly per top-level key: without an explicit
    // `twitter` block the root layout's generic card would be inherited whole.
    twitter: {
      card: "summary_large_image",
      title: project.title,
      description: project.description,
      images: [project.cover.src],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { lang, slug } = await params;
  if (!isLang(lang)) notFound();

  const project = getProject(slug, lang);
  if (!project) notFound();

  const t = getDictionary(lang);
  const adjacent = getAdjacentProjects(slug, lang);

  return (
    <article>
      <ProjectHero project={project} lang={lang} t={t} />
      <ProjectOverview project={project} t={t} />
      <ProjectGalleryImages project={project} t={t} />
      {adjacent && <ProjectNav prev={adjacent.prev} next={adjacent.next} lang={lang} t={t} />}
    </article>
  );
}
