"use client";

/**
 * Page transition: every route entry fades/rises in. template.tsx remounts
 * per navigation (unlike layout.tsx), which is what makes this fire on
 * home ↔ project navigations.
 */
import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { EASE } from "@/components/motion/primitives";

/**
 * False during SSR and the first client render, true for every remount after.
 * framer-motion serialises `initial` into the server HTML, so an unconditional
 * `initial={{ opacity: 0 }}` would ship a page that is invisible until JS
 * hydrates (forever, with JS off). Module scope survives template remounts but
 * is only ever mutated in an effect, so the server and the first client render
 * agree — no hydration mismatch.
 */
let hasNavigated = false;

export default function Template({ children }: { children: React.ReactNode }) {
  const [enter] = useState(hasNavigated);

  useEffect(() => {
    hasNavigated = true;
  }, []);

  return (
    <motion.div
      initial={enter ? { opacity: 0, y: 24 } : false}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6, ease: EASE }}
    >
      {children}
    </motion.div>
  );
}
