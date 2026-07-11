"use client";

/**
 * Ticking local-studio clock ("IST 14:32:07") for the header + contact
 * section — a small live detail that makes the site feel hand-made.
 * Renders empty until mounted to avoid a server/client mismatch.
 */
import { useEffect, useState } from "react";
import { site } from "@/lib/site";

export function LocalTime({ className }: { className?: string }) {
  const [time, setTime] = useState<string>("");

  useEffect(() => {
    const format = () =>
      new Intl.DateTimeFormat("en-GB", {
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: false,
        timeZone: site.timezone,
      }).format(new Date());
    setTime(format());
    const id = setInterval(() => setTime(format()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <span className={`font-mono text-[0.65rem] uppercase tracking-[0.14em] tabular-nums text-muted ${className ?? ""}`}>
      <span suppressHydrationWarning>{time ? `ist ${time}` : "ist —:—:—"}</span>
    </span>
  );
}
