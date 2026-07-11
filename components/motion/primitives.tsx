"use client";

/**
 * Shared animation vocabulary for the whole site. Every section composes
 * these primitives so motion stays consistent: soft ease, 0.6–1s durations,
 * reveal-on-scroll once, subtle staggers. Honors prefers-reduced-motion via
 * <MotionProvider> in app/layout.tsx — but that only flattens transform/layout
 * animations, so anything else (clip paths, imperative animate()) opts out
 * explicitly with useReducedMotion(). Opacity fades are kept: they're safe.
 */
import {
  motion,
  MotionConfig,
  useInView,
  useScroll,
  useSpring,
  useTransform,
  useReducedMotion,
  animate,
  type UseInViewOptions,
} from "framer-motion";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/utils";

/** House easing — fast start, long soft landing. */
export const EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

const VIEWPORT: UseInViewOptions = { once: true, margin: "0px 0px -12% 0px" };

export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/* ── Reveal: fade + rise on scroll into view ────────────────────────────── */

interface RevealProps {
  children: ReactNode;
  className?: string;
  delay?: number;
  /** Vertical travel in px. */
  y?: number;
  duration?: number;
}

export function Reveal({ children, className, delay = 0, y = 28, duration = 0.9 }: RevealProps) {
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration, delay, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}

/* ── Staggered group ────────────────────────────────────────────────────── */

export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  stagger?: number;
  delay?: number;
}) {
  return (
    <motion.div
      className={className}
      initial="hidden"
      whileInView="visible"
      viewport={VIEWPORT}
      transition={{ staggerChildren: stagger, delayChildren: delay }}
    >
      {children}
    </motion.div>
  );
}

export function RevealItem({
  children,
  className,
  y = 24,
}: {
  children: ReactNode;
  className?: string;
  y?: number;
}) {
  return (
    <motion.div
      className={className}
      variants={{
        hidden: { opacity: 0, y },
        visible: { opacity: 1, y: 0, transition: { duration: 0.8, ease: EASE } },
      }}
    >
      {children}
    </motion.div>
  );
}

/* ── TextReveal: headline lines slide up from a clipping mask ───────────── */

export function TextReveal({
  lines,
  className,
  lineClassName,
  delay = 0,
  as: Tag = "h2",
}: {
  /** Each entry renders as one masked line. Strings or rich nodes. */
  lines: ReactNode[];
  className?: string;
  lineClassName?: string;
  delay?: number;
  as?: "h1" | "h2" | "h3" | "p" | "div";
}) {
  return (
    <Tag className={className}>
      {lines.map((line, i) => (
        <span key={i} className="block overflow-hidden pb-[0.08em] -mb-[0.08em]">
          <motion.span
            className={cn("block will-change-transform", lineClassName)}
            initial={{ y: "110%" }}
            whileInView={{ y: "0%" }}
            viewport={VIEWPORT}
            transition={{ duration: 1, delay: delay + i * 0.09, ease: EASE }}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

/* ── ScaleReveal: image unmasks while de-zooming (cover reveals) ────────── */

export function ScaleReveal({
  children,
  className,
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  // MotionConfig reducedMotion="user" only neutralizes transform/layout values,
  // so the clipPath wipe would still play for reduced-motion users. Drop the
  // clip keys ourselves and fade only; the inner scale is a transform, which
  // framer already flattens, but we skip it outright to keep the intent clear.
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={cn("overflow-hidden", className)}
      initial={reduced ? { opacity: 0 } : { clipPath: "inset(6% 4% 6% 4%)", opacity: 0.6 }}
      whileInView={reduced ? { opacity: 1 } : { clipPath: "inset(0% 0% 0% 0%)", opacity: 1 }}
      viewport={VIEWPORT}
      transition={{ duration: 1.1, delay, ease: EASE }}
    >
      <motion.div
        initial={reduced ? false : { scale: 1.12 }}
        whileInView={reduced ? undefined : { scale: 1 }}
        viewport={VIEWPORT}
        transition={{ duration: 1.3, delay, ease: EASE }}
        className="h-full w-full will-change-transform"
      >
        {children}
      </motion.div>
    </motion.div>
  );
}

/* ── Parallax: element drifts as it crosses the viewport ────────────────── */

export function Parallax({
  children,
  className,
  /** Positive drifts down-to-up slower than scroll; try 40–120. */
  amount = 60,
}: {
  children: ReactNode;
  className?: string;
  amount?: number;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const raw = useTransform(scrollYProgress, [0, 1], [amount, -amount]);
  const y = useSpring(raw, { stiffness: 100, damping: 30, mass: 0.4 });
  // Scroll-linked motion values are driven through style, not through an
  // animation, so MotionConfig never sees them — pin the drift to 0 ourselves.
  const reduced = useReducedMotion();
  return (
    <motion.div
      ref={ref}
      style={{ y: reduced ? 0 : y }}
      className={cn("will-change-transform", className)}
    >
      {children}
    </motion.div>
  );
}

/* ── Counter: number counts up when scrolled into view ──────────────────── */

export function Counter({
  to,
  suffix = "",
  className,
  duration = 1.6,
}: {
  to: number;
  suffix?: string;
  className?: string;
  duration?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "0px 0px -10% 0px" });
  // The imperative animate() below runs outside React, so it never sees
  // MotionConfig's reducedMotion setting — we have to gate it by hand.
  const reduced = useReducedMotion();
  const [value, setValue] = useState(0);

  useEffect(() => {
    if (!inView) return;
    if (reduced) {
      setValue(to);
      return;
    }
    const controls = animate(0, to, {
      duration,
      ease: EASE,
      onUpdate: (v) => setValue(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, to, duration, reduced]);

  return (
    <span ref={ref} className={className}>
      {value}
      {suffix}
    </span>
  );
}

/* ── Marquee: infinite horizontal loop (CSS-driven) ─────────────────────── */

export function Marquee({
  children,
  className,
  duration = 40,
  reverse = false,
  pauseOnHover = false,
}: {
  children: ReactNode;
  className?: string;
  /** Seconds per full loop. */
  duration?: number;
  reverse?: boolean;
  pauseOnHover?: boolean;
}) {
  return (
    <div
      className={cn("overflow-hidden", pauseOnHover && "marquee-paused", className)}
      style={{ "--marquee-duration": `${duration}s` } as React.CSSProperties}
    >
      <div className={cn("marquee-track", reverse && "marquee-reverse")} aria-hidden={false}>
        {/* content twice for a seamless -50% loop */}
        <div className="flex shrink-0 items-center">{children}</div>
        <div className="flex shrink-0 items-center" aria-hidden="true">
          {children}
        </div>
      </div>
    </div>
  );
}

export { motion };
