"use client";

import { Check, Copy } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

/** Copies a value (e.g. an email address) to the clipboard. */
export function CopyButton({ value, label = "Copy", className }: { value: string; label?: string; className?: string }) {
  const [copied, setCopied] = useState(false);

  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      /* clipboard unavailable */
    }
  }

  return (
    <button
      type="button"
      onClick={copy}
      className={cn(
        "inline-flex h-11 items-center gap-2 rounded-lg border border-line-strong px-4 text-[0.9375rem] font-medium transition-[color,border-color,transform] duration-300 hover:-translate-y-0.5 hover:border-fg/60",
        className,
      )}
    >
      <span aria-live="polite">{copied ? "Copied" : label}</span>
      {copied ? (
        <Check aria-hidden className="size-4" strokeWidth={2.25} />
      ) : (
        <Copy aria-hidden className="size-4" strokeWidth={2} />
      )}
    </button>
  );
}
