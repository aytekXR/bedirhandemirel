import { notFound } from "next/navigation";

/**
 * Catch-all for URLs that match no real page (/nonsense, /tr/typo, …).
 *
 * Without it those requests fall through to Next's own bare 404 — outside our
 * layout, so no header, no fonts, no theme. Routing them here instead sends
 * them to app/[lang]/not-found.tsx, which is the branded 404. More specific
 * routes (/, /work/<slug>) still win over this one.
 */
export default function CatchAll(): never {
  notFound();
}
