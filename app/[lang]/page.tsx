/**
 * Home — the single scrolling page, rendered once per language.
 * Section order mirrors the storytelling of the inspiration: bold hero (which
 * now also carries the disciplines, the work index and the numbers) → who I am
 * → proof (clients) → the work → how I work → what I do → talk to me.
 */
import { notFound } from "next/navigation";
import { isLang } from "@/lib/i18n";
import { getDictionary } from "@/lib/dictionaries";
import { getFeaturedProjects, getGalleryProjects, getProjects } from "@/lib/projects";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Clients } from "@/components/sections/Clients";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Contact } from "@/components/sections/Contact";

export default async function HomePage({ params }: { params: Promise<{ lang: string }> }) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();

  const t = getDictionary(lang);
  const featured = getFeaturedProjects(lang);
  const gallery = getGalleryProjects(lang);
  const total = getProjects(lang).length;

  return (
    <>
      <Hero lang={lang} t={t} featured={featured} />
      <About lang={lang} t={t} />
      <Clients t={t} />
      <FeaturedProjects projects={featured} lang={lang} t={t} />
      <ProjectGallery projects={gallery} total={total} lang={lang} t={t} />
      <Process t={t} />
      <Services lang={lang} t={t} />
      <Contact t={t} />
    </>
  );
}
