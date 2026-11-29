"use client";

import { Printer } from "lucide-react";

export function PrintButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="group inline-flex h-11 items-center gap-2 rounded-lg border border-line-strong px-4 text-[0.9375rem] font-medium transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-fg/60"
    >
      Print / Save as PDF
      <Printer aria-hidden strokeWidth={2} className="size-4" />
    </button>
  );
}
