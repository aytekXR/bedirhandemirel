/**
 * Folder-based portfolio content system.
 *
 * Every directory under content/projects/ that contains a project.json is a
 * project — nothing is hardcoded. To add work: create a folder, drop in
 * project.json + cover image + gallery images, rebuild. To remove work:
 * delete the folder. See README.md for the exact steps.
 *
 * Directory layout:
 *   content/projects/<slug>/
 *     project.json          required — see ProjectMeta below
 *     cover.(jpg|png|webp)  required — card + hero image
 *     gallery/*.jpg|png|webp  optional — detail page images, sorted by name
 *
 * Images are served through app/content/[...file]/route.ts and optimized by
 * next/image; intrinsic dimensions are probed from the file headers.
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { cache } from "react";
import { imageSize } from "./image-size";

export interface ProjectImage {
  /** Public URL, e.g. /content/vortex-athletics/cover.png */
  src: string;
  width: number;
  height: number;
  alt: string;
}

export interface ProjectResult {
  value: string;
  label: string;
}

/** Shape of content/projects/<slug>/project.json */
interface ProjectMeta {
  title: string;
  year: string;
  client: string;
  services: string[];
  /** One-liner shown on cards. */
  description: string;
  /** Longer case-study paragraphs for the project page. */
  overview?: string[];
  /** Optional outcome metrics shown on the project page. */
  results?: ProjectResult[];
  /** Featured projects get the large treatment on the home page. */
  featured?: boolean;
  /** Sort key (ascending). Falls back to alphabetical slug order. */
  order?: number;
  /** Placeholder-art generator hints (variant + two hex colors). */
  art?: { variant?: string; colors?: [string, string] };
}

export interface Project extends ProjectMeta {
  slug: string;
  cover: ProjectImage;
  gallery: ProjectImage[];
}

const CONTENT_DIR = join(process.cwd(), "content", "projects");
const IMAGE_EXTENSIONS = ["jpg", "jpeg", "png", "webp"];

function isImage(name: string): boolean {
  const ext = name.split(".").pop()?.toLowerCase() ?? "";
  return IMAGE_EXTENSIONS.includes(ext);
}

function loadImage(slug: string, relPath: string, alt: string): ProjectImage {
  const abs = join(CONTENT_DIR, slug, relPath);
  const { width, height } = imageSize(abs);
  return { src: `/content/${slug}/${relPath}`, width, height, alt };
}

function loadProject(slug: string): Project | null {
  const dir = join(CONTENT_DIR, slug);
  const metaPath = join(dir, "project.json");
  if (!existsSync(metaPath)) return null;

  let meta: ProjectMeta;
  try {
    meta = JSON.parse(readFileSync(metaPath, "utf8"));
  } catch (error) {
    throw new Error(
      `content/projects/${slug}/project.json is not valid JSON — fix it and rebuild. (${String(error)})`,
    );
  }
  for (const field of ["title", "year", "client", "description"] as const) {
    if (typeof meta[field] !== "string" || meta[field].length === 0) {
      throw new Error(`content/projects/${slug}/project.json is missing required field "${field}".`);
    }
  }
  if (!Array.isArray(meta.services)) {
    throw new Error(`content/projects/${slug}/project.json: "services" must be an array of strings.`);
  }

  const cover = readdirSync(dir).find((f) => /^cover\./i.test(f) && isImage(f));
  if (!cover) {
    throw new Error(`content/projects/${slug}/ needs a cover image (cover.jpg / cover.png / cover.webp).`);
  }

  const galleryDir = join(dir, "gallery");
  const gallery = existsSync(galleryDir)
    ? readdirSync(galleryDir)
        .filter(isImage)
        .sort()
        .map((f, i) => loadImage(slug, `gallery/${f}`, `${meta.title} — visual ${i + 1}`))
    : [];

  return {
    ...meta,
    slug,
    cover: loadImage(slug, cover, `${meta.title} — cover`),
    gallery,
  };
}

/**
 * All projects, sorted by "order" (then slug). Cached per render pass —
 * every page reads through this, so the fs walk happens once per build.
 */
export const getProjects = cache((): Project[] => {
  if (!existsSync(CONTENT_DIR)) return [];
  return readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    .map((entry) => loadProject(entry.name))
    .filter((p): p is Project => p !== null)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.slug.localeCompare(b.slug));
});

export const getFeaturedProjects = (): Project[] => getProjects().filter((p) => p.featured);

/** Projects for the secondary grid (everything that is not featured). */
export const getGalleryProjects = (): Project[] => getProjects().filter((p) => !p.featured);

export const getProject = (slug: string): Project | undefined =>
  getProjects().find((p) => p.slug === slug);

/** Previous/next in display order, wrapping around — powers project-page nav. */
export function getAdjacentProjects(slug: string): { prev: Project; next: Project } | null {
  const projects = getProjects();
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1 || projects.length < 2) return null;
  return {
    prev: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}
