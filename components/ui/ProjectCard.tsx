"use client";

/**
 * Shared project card: cover with hover zoom + meta row underneath.
 * Used by the Project Gallery grid (the Featured section has its own
 * larger editorial layout but reuses the same hover language).
 */
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/lib/projects";
import type { Dictionary } from "@/lib/dictionaries";
import { localePath, type Lang } from "@/lib/i18n";
import { EASE } from "@/components/motion/primitives";

export function ProjectCard({
  project,
  lang,
  t,
  priority = false,
}: {
  project: Project;
  lang: Lang;
  t: Dictionary;
  priority?: boolean;
}) {
  return (
    <Link
      href={localePath(lang, `/work/${project.slug}`)}
      className="group block"
      aria-label={`${project.title} — ${t.work.viewProject}`}
    >
      <motion.div
        className="relative overflow-hidden bg-panel"
        whileHover="hover"
        initial="rest"
        animate="rest"
      >
        <motion.div
          variants={{ rest: { scale: 1 }, hover: { scale: 1.05 } }}
          transition={{ duration: 0.8, ease: EASE }}
          className="will-change-transform"
        >
          <Image
            src={project.cover.src}
            alt={project.cover.alt}
            width={project.cover.width}
            height={project.cover.height}
            sizes="(max-width: 768px) 100vw, 50vw"
            quality={75}
            priority={priority}
            className="aspect-[4/3] w-full object-cover"
          />
        </motion.div>
        {/* corner arrow that appears on hover */}
        <motion.span
          variants={{ rest: { opacity: 0, y: 8 }, hover: { opacity: 1, y: 0 } }}
          transition={{ duration: 0.35, ease: EASE }}
          className="absolute right-4 top-4 grid size-10 place-items-center rounded-full bg-background/85 text-foreground backdrop-blur-sm"
          aria-hidden="true"
        >
          <ArrowUpRight className="size-4" />
        </motion.span>
      </motion.div>

      <div className="mt-4 flex items-baseline justify-between gap-4 border-t border-line pt-3">
        <div>
          <h3 className="font-display text-lg font-medium tracking-tight transition-colors duration-300 group-hover:text-accent">
            {project.title}
          </h3>
          <p className="mt-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted">
            {project.services.slice(0, 2).join(" · ")}
          </p>
        </div>
        {/* muted, not faint — the year is content, and faint fails AA at this size */}
        <span className="font-mono text-[0.65rem] tracking-[0.12em] text-muted">({project.year})</span>
      </div>
    </Link>
  );
}
