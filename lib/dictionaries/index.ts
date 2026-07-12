import type { Lang } from "@/lib/i18n";
import { en, type Dictionary } from "./en";
import { tr } from "./tr";

const DICTIONARIES: Record<Lang, Dictionary> = { en, tr };

/** All copy for one language. Synchronous — the dictionaries are plain objects. */
export function getDictionary(lang: Lang): Dictionary {
  return DICTIONARIES[lang];
}

export type { Dictionary };
