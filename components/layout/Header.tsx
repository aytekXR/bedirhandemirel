"use client";

/**
 * Fixed site header: wordmark, desktop anchor nav, clock, language switch,
 * theme toggle and a burger that opens a fullscreen menu overlay (staggered
 * oversized links, serif-italic hover swap) — the signature interaction.
 */
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { site } from "@/lib/site";
import type { Dictionary } from "@/lib/dictionaries";
import { localePath, type Lang } from "@/lib/i18n";
import { EASE } from "@/components/motion/primitives";
import { ThemeToggle } from "./ThemeToggle";
import { LocalTime } from "./LocalTime";
import { LangToggle } from "./LangToggle";

export function Header({ lang, t }: { lang: Lang; t: Dictionary }) {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const burgerRef = useRef<HTMLButtonElement>(null);
  const overlayRef = useRef<HTMLDivElement>(null);

  // close the overlay on route change + lock body scroll while open
  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  // aria-modal contract: while open, focus lives inside the dialog and Tab wraps
  // there. The burger sits outside the dialog (it has to, it's the header chrome),
  // so the overlay carries its own close control — see the sr-only button below.
  useEffect(() => {
    if (!open) return;
    const overlay = overlayRef.current;
    if (!overlay) return;
    overlay.focus();

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== "Tab") return;
      const focusables = Array.from(overlay.querySelectorAll<HTMLElement>("a[href], button"));
      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      if (!first || !last) return;
      const active = document.activeElement;
      // the overlay itself is the initial focus target (tabIndex -1), so treat it
      // as "before the first item" when shift-tabbing back out of it
      if (e.shiftKey && (active === first || active === overlay)) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.removeEventListener("keydown", onKeyDown);
      burgerRef.current?.focus();
    };
  }, [open]);

  return (
    <>
      {/* z-[70] sits above the z-[60] overlay: the header is a stacking context, so
          its children can never outrank it — the wordmark and the X must stay clickable */}
      <header className="fixed inset-x-0 top-0 z-[70]">
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-5 py-4 sm:px-8 lg:px-12">
          <Link
            href={localePath(lang, "/")}
            className="group relative z-[70] flex items-baseline gap-2 font-display text-sm font-medium tracking-tight"
            aria-label={`${site.name} — ${t.a11y.home}`}
          >
            <span className="rounded-full bg-background/70 px-3 py-1.5 backdrop-blur-md transition-colors group-hover:text-accent">
              {site.name.toLowerCase()}
              <span className="text-accent">.</span>
            </span>
            <span className="meta-label hidden md:inline">( {t.meta.role.toLocaleLowerCase(lang)} )</span>
          </Link>

          <div className="flex items-center gap-3 sm:gap-5">
            {/* header chrome now floats above the overlay (see header z-index): it would
                duplicate the menu, so fade it out and take it off the tab order while open */}
            <div
              className={`flex items-center gap-3 transition-opacity duration-300 sm:gap-5 ${
                open ? "pointer-events-none opacity-0" : "opacity-100"
              }`}
              aria-hidden={open}
              inert={open}
            >
              <nav
                aria-label={t.a11y.primaryNav}
                className="hidden items-center gap-6 rounded-full bg-background/70 px-5 py-2 backdrop-blur-md lg:flex"
              >
                {t.nav.map((item) => (
                  <Link
                    key={item.href}
                    href={localePath(lang, item.href)}
                    className="font-mono text-[0.65rem] uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
              <LocalTime className="hidden sm:block" />
              <LangToggle lang={lang} t={t} />
              <ThemeToggle t={t} />
            </div>
            <button
              ref={burgerRef}
              type="button"
              onClick={() => setOpen((v) => !v)}
              aria-expanded={open}
              aria-controls="site-menu"
              aria-label={open ? t.a11y.closeMenu : t.a11y.openMenu}
              className="relative grid size-9 place-items-center rounded-full border border-line transition-colors hover:border-accent"
            >
              <span className="relative block h-2.5 w-4" aria-hidden="true">
                <motion.span
                  animate={open ? { rotate: 45, y: 5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="absolute left-0 top-0 block h-px w-full bg-current"
                />
                <motion.span
                  animate={open ? { rotate: -45, y: -5 } : { rotate: 0, y: 0 }}
                  transition={{ duration: 0.3, ease: EASE }}
                  className="absolute bottom-0 left-0 block h-px w-full bg-current"
                />
              </span>
            </button>
          </div>
        </div>
      </header>

      {/* ── Fullscreen menu overlay ─────────────────────────────────────── */}
      <AnimatePresence>
        {open && (
          <motion.div
            ref={overlayRef}
            id="site-menu"
            role="dialog"
            aria-modal="true"
            aria-label={t.a11y.menu}
            tabIndex={-1}
            // framer only auto-reduces transforms/layout, never clip-path — so the wipe
            // has to be swapped for a plain fade by hand when the user asks for less motion
            initial={reduced ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            animate={reduced ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)" }}
            exit={reduced ? { opacity: 0 } : { clipPath: "inset(0% 0% 100% 0%)" }}
            transition={{ duration: reduced ? 0.2 : 0.6, ease: EASE }}
            className="fixed inset-0 z-[60] flex flex-col overflow-y-auto bg-background outline-none"
          >
            {/* the dialog must contain its own close control for aria-modal users: the burger
                is visually on top but lives outside the dialog and outside the focus trap */}
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="sr-only focus:not-sr-only focus:absolute focus:left-5 focus:top-20 focus:rounded-full focus:border focus:border-line focus:bg-panel focus:px-4 focus:py-2 focus:font-mono focus:text-xs focus:uppercase focus:tracking-[0.14em] focus:text-foreground sm:focus:left-8 lg:focus:left-12"
            >
              {t.a11y.closeMenu}
            </button>
            {/* my-auto centers the menu when it fits and collapses to 0 when it doesn't,
                so a short viewport top-aligns the content and scrolls instead of clipping it */}
            <div className="mx-auto my-auto w-full max-w-[1440px] px-5 py-24 sm:px-8 lg:px-12">
              <p className="meta-label mb-8">( {t.a11y.menu} )</p>
              <nav aria-label={t.a11y.menu}>
                <ul>
                  {t.nav.map((item, i) => (
                    <motion.li
                      key={item.href}
                      initial={{ y: 48, opacity: 0 }}
                      animate={{ y: 0, opacity: 1 }}
                      transition={{ duration: 0.7, delay: 0.15 + i * 0.07, ease: EASE }}
                      className="border-b border-line"
                    >
                      <Link
                        href={localePath(lang, item.href)}
                        onClick={() => setOpen(false)}
                        className="group flex items-baseline justify-between py-4 md:py-5"
                      >
                        <span className="display text-4xl transition-colors duration-300 group-hover:text-accent sm:text-6xl md:text-7xl">
                          <span className="group-hover:hidden">{item.label.toLocaleLowerCase(lang)}</span>
                          <span className="accent-serif hidden group-hover:inline">
                            {item.label.toLocaleLowerCase(lang)}
                          </span>
                        </span>
                        <span className="meta-label" aria-hidden="true">
                          0{i + 1}
                        </span>
                      </Link>
                    </motion.li>
                  ))}
                </ul>
              </nav>

              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.55, duration: 0.6 }}
                className="mt-10 flex flex-wrap items-center justify-between gap-4"
              >
                <a
                  href={`mailto:${site.email}`}
                  className="font-mono text-xs uppercase tracking-[0.14em] text-muted transition-colors hover:text-accent"
                >
                  {site.email}
                </a>
                <div className="flex gap-5">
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
              </motion.div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
