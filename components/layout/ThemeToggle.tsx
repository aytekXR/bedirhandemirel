"use client";

/**
 * Dark/light switch. The current theme lives as a class on <html>; a
 * pre-hydration script in app/layout.tsx sets the initial class from
 * localStorage / system preference, so this component only ever toggles it.
 */
import { useCallback, useEffect, useState } from "react";
import { Moon, Sun } from "lucide-react";
import type { Dictionary } from "@/lib/dictionaries";

export function ThemeToggle({ t, className }: { t: Dictionary; className?: string }) {
  // Rendered identically on server and first client paint; real state after mount.
  const [theme, setTheme] = useState<"dark" | "light" | null>(null);

  useEffect(() => {
    setTheme(document.documentElement.classList.contains("light") ? "light" : "dark");
  }, []);

  const toggle = useCallback(() => {
    const next = document.documentElement.classList.contains("light") ? "dark" : "light";
    document.documentElement.classList.remove("dark", "light");
    document.documentElement.classList.add(next);
    try {
      localStorage.setItem("theme", next);
    } catch {
      /* private mode — ignore */
    }
    setTheme(next);
  }, []);

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={theme === "light" ? t.a11y.toDark : t.a11y.toLight}
      className={`grid size-9 place-items-center rounded-full border border-line text-foreground transition-colors hover:border-accent hover:text-accent ${className ?? ""}`}
    >
      {/* both icons rendered; CSS picks the visible one — no hydration flicker */}
      <Sun aria-hidden="true" className="size-4 hidden dark:block" />
      <Moon aria-hidden="true" className="size-4 dark:hidden" />
    </button>
  );
}
