/**
 * Folder-based portfolio content system.
 *
 * Every directory under content/projects/ that contains a project.json is a
 * project — nothing is hardcoded. To add work: create a folder, drop in
 * project.json + cover image + gallery images, rebuild. To remove work:
 * delete the folder. Full walkthrough: docs/ADDING-PROJECTS.md.
 *
 * Directory layout:
 *   content/projects/<slug>/
 *     project.json          required — see ProjectMeta below
 *     cover.(jpg|png|webp)  required — card + hero image
 *     gallery/*.jpg|png|webp  optional — detail page images, sorted by name
 *
 * Folders whose name starts with "_" or "." are IGNORED (that is how
 * content/projects/_TEMPLATE/ can exist without showing up on the site).
 *
 * Translation: every text field at the top level of project.json is the
 * English version. An optional "tr" object overrides any of those fields on
 * the Turkish site; anything it omits falls back to English. So a project with
 * no "tr" block simply shows its English text in both languages.
 *
 * Images are served through app/content/[...file]/route.ts and optimized by
 * next/image; intrinsic dimensions are probed from the file headers.
 */
import { readdirSync, readFileSync, existsSync } from "node:fs";
import { join } from "node:path";
import { cache } from "react";
import { imageSize } from "./image-size";
import { DEFAULT_LANG, type Lang } from "./i18n";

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

export interface ProjectLink {
  label: string;
  href: string;
}

/** The translatable half of project.json — the "tr" block overrides these. */
interface ProjectText {
  title: string;
  client: string;
  services: string[];
  /** One-liner shown on cards. */
  description: string;
  /** Longer case-study paragraphs for the project page. */
  overview?: string[];
  /** Optional outcome metrics shown on the project page. */
  results?: ProjectResult[];
  /** Software / techniques used, shown on the project page. */
  tools?: string[];
}

/** Shape of content/projects/<slug>/project.json */
interface ProjectMeta extends ProjectText {
  year: string;
  /** Optional external links (live site, case study, shop…). */
  links?: ProjectLink[];
  /** Featured projects get the large treatment on the home page. */
  featured?: boolean;
  /** Sort key (ascending). Falls back to alphabetical slug order. */
  order?: number;
  /** Placeholder-art generator hints (variant + two hex colors). */
  art?: { variant?: string; colors?: [string, string] };
  /** Turkish overrides. Any omitted field falls back to the English one above. */
  tr?: Partial<ProjectText>;
}

export interface Project extends Omit<ProjectMeta, "tr"> {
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

/** Raw (English) project, read straight off disk. */
function loadProject(slug: string): ProjectMeta | null {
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

  return meta;
}

/**
 * Every project folder on disk, in display order. Cached per render pass —
 * several sections read this, so the fs walk happens once per build.
 */
const readAll = cache((): Array<ProjectMeta & { slug: string }> => {
  if (!existsSync(CONTENT_DIR)) return [];
  return readdirSync(CONTENT_DIR, { withFileTypes: true })
    .filter((entry) => entry.isDirectory())
    // "_TEMPLATE" and dotfolders are scaffolding, not work.
    .filter((entry) => !entry.name.startsWith("_") && !entry.name.startsWith("."))
    .map((entry) => {
      const meta = loadProject(entry.name);
      return meta && { ...meta, slug: entry.name };
    })
    .filter((p): p is ProjectMeta & { slug: string } => p !== null)
    .sort((a, b) => (a.order ?? 999) - (b.order ?? 999) || a.slug.localeCompare(b.slug));
});

/** Apply the "tr" overrides (if any) and attach the images. */
function localize(meta: ProjectMeta & { slug: string }, lang: Lang): Project {
  const { tr, ...english } = meta;
  const text = lang === DEFAULT_LANG || !tr ? english : { ...english, ...stripEmpty(tr) };
  const { slug } = meta;

  const galleryDir = join(CONTENT_DIR, slug, "gallery");
  const gallery = existsSync(galleryDir)
    ? readdirSync(galleryDir)
        .filter(isImage)
        .sort()
        .map((f, i) => loadImage(slug, `gallery/${f}`, `${text.title} (${i + 1})`))
    : [];
  const coverFile = readdirSync(join(CONTENT_DIR, slug)).find((f) => /^cover\./i.test(f) && isImage(f))!;

  return {
    ...text,
    slug,
    cover: loadImage(slug, coverFile, text.title),
    gallery,
  };
}

/** Drop keys the owner left as null/empty so they fall back to English. */
function stripEmpty(overrides: Partial<ProjectText>): Partial<ProjectText> {
  return Object.fromEntries(
    Object.entries(overrides).filter(([, v]) => {
      if (v == null) return false;
      if (Array.isArray(v)) return v.length > 0;
      return String(v).length > 0;
    }),
  ) as Partial<ProjectText>;
}

/**
 * All projects in one language. Cached per render pass, per language: the home
 * page asks for the featured list, the gallery list and the total separately,
 * and localize() re-reads every cover and gallery image header off disk — so
 * without this the page would re-probe ~40 image files three times over.
 */
export const getProjects = cache((lang: Lang): Project[] =>
  readAll().map((p) => localize(p, lang)),
);

export const getFeaturedProjects = (lang: Lang): Project[] =>
  getProjects(lang).filter((p) => p.featured);

/** Projects for the secondary grid (everything that is not featured). */
export const getGalleryProjects = (lang: Lang): Project[] =>
  getProjects(lang).filter((p) => !p.featured);

export const getProject = (slug: string, lang: Lang): Project | undefined =>
  getProjects(lang).find((p) => p.slug === slug);

/** Slugs only — for generateStaticParams, where language does not matter. */
export const getProjectSlugs = (): string[] => readAll().map((p) => p.slug);

/** Previous/next in display order, wrapping around — powers project-page nav. */
export function getAdjacentProjects(
  slug: string,
  lang: Lang,
): { prev: Project; next: Project } | null {
  const projects = getProjects(lang);
  const index = projects.findIndex((p) => p.slug === slug);
  if (index === -1 || projects.length < 2) return null;
  return {
    prev: projects[(index - 1 + projects.length) % projects.length],
    next: projects[(index + 1) % projects.length],
  };
}
