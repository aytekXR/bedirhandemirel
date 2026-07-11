/**
 * Project case-study page. Fully static: one page per folder in
 * content/projects/, generated at build time.
 */
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getAdjacentProjects, getProject, getProjects } from "@/lib/projects";
import { ProjectHero } from "@/components/work/ProjectHero";
import { ProjectOverview } from "@/components/work/ProjectOverview";
import { ProjectGalleryImages } from "@/components/work/ProjectGalleryImages";
import { ProjectNav } from "@/components/work/ProjectNav";

interface Props {
  params: Promise<{ slug: string }>;
}

export function generateStaticParams() {
  return getProjects().map((p) => ({ slug: p.slug }));
}

export const dynamicParams = false;

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.description,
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
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();
  const adjacent = getAdjacentProjects(slug);

  return (
    <article>
      <ProjectHero project={project} />
      <ProjectOverview project={project} />
      <ProjectGalleryImages project={project} />
      {adjacent && <ProjectNav prev={adjacent.prev} next={adjacent.next} />}
    </article>
  );
}
