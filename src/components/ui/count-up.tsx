"use client";

import { animate, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef } from "react";

type Parsed = { prefix: string; suffix: string; target: number; decimals: number; grouping: "en-IN" | "en-US" | null };

/** Splits "₹2,00,000+" into prefix "₹", number 200000, suffix "+", and remembers how it was written. */
function parse(value: string): Parsed | null {
  const match = value.match(/\d[\d,]*(\.\d+)?/);
  if (!match || match.index === undefined) return null;
  const raw = match[0];
  const target = Number(raw.replace(/,/g, ""));
  if (!Number.isFinite(target) || target === 0) return null;
  return {
    prefix: value.slice(0, match.index),
    suffix: value.slice(match.index + raw.length),
    target,
    decimals: match[1] ? match[1].length - 1 : 0,
    // "2,00,000" is Indian grouping, "150,000" is Western, "2026" has none.
    grouping: /\d,\d\d,\d{3}/.test(raw) ? "en-IN" : raw.includes(",") ? "en-US" : null,
  };
}

function format(p: Parsed, n: number) {
  const value = p.decimals ? n : Math.round(n);
  const num = p.grouping
    ? value.toLocaleString(p.grouping, { minimumFractionDigits: p.decimals, maximumFractionDigits: p.decimals })
    : value.toFixed(p.decimals);
  return `${p.prefix}${num}${p.suffix}`;
}

/**
 * A number that runs up from zero to its real value the first time it scrolls
 * into view. The real value is in the HTML from the start (for search engines,
 * screen readers and no-JS visitors) and also reserves the width, so nothing
 * shifts while it counts. Values without a number ("Zero", "On time") stay as they are.
 */
export function CountUp({ value, duration = 1.6 }: { value: string; duration?: number }) {
  const root = useRef<HTMLSpanElement>(null);
  const finalText = useRef<HTMLSpanElement>(null);
  const counter = useRef<HTMLSpanElement>(null);
  const inView = useInView(root, { once: true, margin: "0px 0px -10% 0px" });
  const reduce = useReducedMotion();

  const show = (counting: boolean) => {
    if (finalText.current) finalText.current.style.visibility = counting ? "hidden" : "";
    if (counter.current) counter.current.style.display = counting ? "" : "none";
  };

  // Before it's seen, park the number at zero (it starts below the fold, so this isn't visible).
  useEffect(() => {
    const p = parse(value);
    if (!p || reduce || inView || !counter.current) return;
    counter.current.textContent = format(p, 0);
    show(true);
    // Only on mount.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    const p = parse(value);
    if (!p || !inView) return;
    if (reduce) {
      show(false);
      return;
    }
    show(true);
    const controls = animate(0, p.target, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (n) => {
        if (counter.current) counter.current.textContent = format(p, n);
      },
      onComplete: () => show(false),
    });
    return () => controls.stop();
  }, [inView, reduce, value, duration]);

  return (
    <span ref={root} className="relative inline-grid">
      {/* Holds the final width and carries the real value for assistive tech. */}
      <span ref={finalText}>{value}</span>
      <span ref={counter} aria-hidden className="absolute inset-y-0 left-0 whitespace-nowrap" style={{ display: "none" }} />
    </span>
  );
}
