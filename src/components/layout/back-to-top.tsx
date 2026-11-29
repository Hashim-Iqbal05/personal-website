"use client";

export function BackToTop() {
  function onClick() {
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" });
    document.getElementById("skip-link")?.focus({ preventScroll: true });
  }

  return (
    <button type="button" onClick={onClick} className="transition-colors hover:text-fg">
      Back to top
    </button>
  );
}
