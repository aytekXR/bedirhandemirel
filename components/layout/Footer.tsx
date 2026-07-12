"use client";

/**
 * Slim closing bar under the Contact section: copyright, socials,
 * back-to-top. (The big "let's work together" moment lives in
 * components/sections/Contact.tsx — this stays quiet.)
 */
import { ArrowUp } from "lucide-react";
import { Container } from "@/components/ui";
import { site } from "@/lib/site";
import type { Dictionary } from "@/lib/dictionaries";
import { LocalTime } from "./LocalTime";

/**
 * Read once at module scope rather than on every render: Footer is a client
 * component, so a per-render `new Date()` re-evaluates during hydration and can
 * disagree with the prerendered HTML if the clock crosses midnight mid-session.
 * At module scope the value is fixed at build time on the server and at load
 * time in the browser — the same year in practice, realigned by the next deploy.
 */
const YEAR = new Date().getFullYear();

export function Footer({ t }: { t: Dictionary }) {
  return (
    <footer className="rule">
      <Container className="flex flex-col gap-6 py-8 md:flex-row md:items-center md:justify-between">
        <p className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted">
          ©{YEAR} {site.name} — {t.footer.rights}
        </p>

        <div className="flex items-center gap-5">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
            >
              {s.label}
            </a>
          ))}
        </div>

        <div className="flex items-center gap-5">
          <LocalTime />
          {/*
            No `behavior: "smooth"` on purpose: an explicit behavior overrides the CSS
            `scroll-behavior`, which would defeat the prefers-reduced-motion override in
            globals.css. The default ("auto") defers to the stylesheet.
          */}
          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0 })}
            aria-label={t.a11y.backToTop}
            className="group grid size-9 place-items-center rounded-full border border-line transition-colors hover:border-accent hover:text-accent"
          >
            <ArrowUp aria-hidden="true" className="size-4 transition-transform duration-300 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </Container>
    </footer>
  );
}
