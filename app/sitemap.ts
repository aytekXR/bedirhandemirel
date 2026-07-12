import type { MetadataRoute } from "next";
import { getProjectSlugs } from "@/lib/projects";
import { LANGS, localePath } from "@/lib/i18n";
import { site } from "@/lib/site";

/** Every page, in every language, with hreflang alternates for each pair. */
export default function sitemap(): MetadataRoute.Sitemap {
  const paths = ["/", ...getProjectSlugs().map((slug) => `/work/${slug}`)];

  return paths.flatMap((path) =>
    LANGS.map((lang) => ({
      url: `${site.url}${localePath(lang, path)}`,
      changeFrequency: "monthly" as const,
      priority: path === "/" ? 1 : 0.8,
      alternates: {
        languages: Object.fromEntries(LANGS.map((l) => [l, `${site.url}${localePath(l, path)}`])),
      },
    })),
  );
}
