/**
 * Small server-safe layout/typography building blocks shared by all sections.
 * (Anything animated lives in components/motion/primitives.tsx.)
 */
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { cn, pad } from "@/lib/utils";
import { Reveal } from "@/components/motion/primitives";
import { Fragment, type ReactNode } from "react";

/** Page-width wrapper — one max-width for the entire site. */
export function Container({ children, className }: { children: ReactNode; className?: string }) {
  return <div className={cn("mx-auto w-full max-w-[1440px] px-5 sm:px-8 lg:px-12", className)}>{children}</div>;
}

/**
 * Dictionary strings mark their serif-accent words with curly braces:
 *   "makes {brands}"  ->  makes <span class="accent-serif text-accent">brands</span>
 * This keeps the copy in lib/dictionaries/*.ts as plain, translatable strings
 * (which also means they can cross the server/client boundary) instead of JSX.
 */
export function renderAccent(line: string): ReactNode {
  const parts = line.split(/\{([^}]*)\}/g);
  return parts.map((part, i) =>
    // odd indexes are what was inside the braces
    i % 2 === 1 ? (
      <span key={i} className="accent-serif text-accent">
        {part}
      </span>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    ),
  );
}

/** Substitute {placeholders} in a dictionary string: fill("( {total} )", { total: 8 }). */
export function fill(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key) => (key in values ? String(values[key]) : match));
}

/**
 * Standard section shell: top hairline, mono index label row, big title.
 * Keeps every section's rhythm identical.
 */
export function Section({
  id,
  index,
  label,
  children,
  className,
  bleed = false,
}: {
  id?: string;
  /** 1-based section number for the "( 01 — about )" label. */
  index?: number;
  label?: string;
  children: ReactNode;
  className?: string;
  /** When true, children manage their own container (full-bleed content). */
  bleed?: boolean;
}) {
  // Server component: baked into the static HTML at build time, refreshed on deploy.
  const year = new Date().getFullYear();
  const body = bleed ? children : <Container>{children}</Container>;
  return (
    <section id={id} className={cn("relative py-24 md:py-36", className)}>
      {label && (
        <Container>
          <Reveal y={16} duration={0.7}>
            <div className="rule flex items-baseline justify-between pt-4 pb-12 md:pb-16">
              <span className="meta-label">
                ( {index !== undefined ? `${pad(index)} — ` : ""}
                {label} )
              </span>
              <span className="meta-label hidden sm:block" aria-hidden="true">
                ©{year}
              </span>
            </div>
          </Reveal>
        </Container>
      )}
      {body}
    </section>
  );
}

/** Mono uppercase link with an arrow that nudges on hover. */
export function ArrowLink({
  href,
  children,
  className,
  external = false,
}: {
  href: string;
  children: ReactNode;
  className?: string;
  external?: boolean;
}) {
  const cls = cn(
    "group inline-flex items-center gap-2 font-mono text-xs uppercase tracking-[0.14em]",
    "text-foreground transition-colors hover:text-accent",
    className,
  );
  const arrow = (
    <ArrowUpRight
      aria-hidden="true"
      className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
    />
  );
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children} {arrow}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children} {arrow}
    </Link>
  );
}

/** Small mono pill (services, tags). */
export function Tag({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block rounded-full border border-line px-3 py-1 font-mono text-[0.65rem] uppercase tracking-[0.12em] text-muted",
        className,
      )}
    >
      {children}
    </span>
  );
}
