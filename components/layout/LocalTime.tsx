"use client";

/**
 * Ticking local-studio clock ("ANK 14:32:07") for the header + footer — a small
 * live detail that makes the site feel hand-made.
 *
 * The first value is computed synchronously, so the markup never contains a
 * placeholder like "—:—:—": the server bakes the build-time clock into the HTML
 * and the browser replaces it with the real one on its very first render.
 * suppressHydrationWarning covers that (expected) mismatch.
 */
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

const formatter = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  second: "2-digit",
  hour12: false,
  timeZone: site.timezone,
});

const now = () => formatter.format(new Date());

export function LocalTime({ className }: { className?: string }) {
  const [time, setTime] = useState(now);

  useEffect(() => {
    setTime(now());
    const id = setInterval(() => setTime(now()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span
      className={`font-mono text-[0.65rem] uppercase tracking-[0.14em] tabular-nums text-muted ${className ?? ""}`}
      suppressHydrationWarning
    >
      {site.clockLabel} {time}
    </span>
  );
}
