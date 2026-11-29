"use client";

import { Moon, Sun } from "lucide-react";
import { useLayoutEffect } from "react";
import { DEFAULT_THEME, THEME_STORAGE_KEY } from "@/lib/theme";
import { cn } from "@/lib/utils";

function storedTheme(): "light" | "dark" | null {
  try {
    const t = localStorage.getItem(THEME_STORAGE_KEY);
    return t === "dark" || t === "light" ? t : null;
  } catch {
    return null;
  }
}

function applyTheme(theme: "light" | "dark") {
  const root = document.documentElement;
  // Switch instantly instead of animating every colour transition on the page.
  root.classList.add("theme-switching");
  root.classList.toggle("dark", theme === "dark");
  window.requestAnimationFrame(() => {
    window.requestAnimationFrame(() => root.classList.remove("theme-switching"));
  });
}

/**
 * Light / dark switch. The initial theme is applied by an inline script in the
 * root layout before first paint; the icon is chosen purely with CSS so the
 * server and client markup always match.
 */
export function ThemeToggle({ className }: { className?: string }) {
  // React's dev-mode Strict remount can strip the class the inline script set.
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("dark", (storedTheme() ?? DEFAULT_THEME) === "dark");
  }, []);

  function toggle() {
    const next = document.documentElement.classList.contains("dark") ? "light" : "dark";
    try {
      localStorage.setItem(THEME_STORAGE_KEY, next);
    } catch {
      /* storage unavailable — still switch for this visit */
    }
    applyTheme(next);
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="Toggle dark mode"
      title="Toggle dark mode"
      className={cn(
        "inline-flex size-9 items-center justify-center rounded-md text-fg-2 transition-colors hover:bg-fg/[0.07] hover:text-fg",
        className,
      )}
    >
      <Sun aria-hidden strokeWidth={1.75} className="hidden size-[17px] dark:block" />
      <Moon aria-hidden strokeWidth={1.75} className="size-[17px] dark:hidden" />
    </button>
  );
}
