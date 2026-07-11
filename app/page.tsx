/**
 * Home — the single scrolling page. Section order mirrors the storytelling
 * of the inspiration: bold hero → who I am → proof (clients) → the work →
 * how I work → what I do → talk to me.
 */
import { getFeaturedProjects, getGalleryProjects, getProjects } from "@/lib/projects";
import { Hero } from "@/components/sections/Hero";
import { About } from "@/components/sections/About";
import { Clients } from "@/components/sections/Clients";
import { FeaturedProjects } from "@/components/sections/FeaturedProjects";
import { ProjectGallery } from "@/components/sections/ProjectGallery";
import { Process } from "@/components/sections/Process";
import { Services } from "@/components/sections/Services";
import { Contact } from "@/components/sections/Contact";

export default function HomePage() {
  const featured = getFeaturedProjects();
  const gallery = getGalleryProjects();
  const total = getProjects().length;

  return (
    <>
      <Hero />
      <About />
      <Clients />
      <FeaturedProjects projects={featured} />
      <ProjectGallery projects={gallery} total={total} />
      <Process />
      <Services />
      <Contact />
    </>
  );
}
