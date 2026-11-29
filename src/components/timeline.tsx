import Link from "next/link";
import type { TimelineEntry } from "@/content/types";
import { formatDate } from "@/lib/utils";

/** The journey so far, as a dated list. */
export function Timeline({ entries }: { entries: TimelineEntry[] }) {
  return (
    <ol className="border-t border-line">
      {entries.map((entry) => {
        const title = entry.href ? (
          <Link href={entry.href} className="underline-offset-4 hover:underline">
            {entry.title}
          </Link>
        ) : (
          entry.title
        );
        return (
          <li key={entry.title} className="grid gap-1 border-b border-line py-4 sm:grid-cols-[8rem_1fr] sm:gap-6">
            <span className="text-sm tabular-nums text-muted sm:pt-0.5">
              {entry.date === "Now" ? "Now" : entry.date ? formatDate(entry.date, { short: true }) : ""}
            </span>
            <div className="max-w-2xl">
              <p className="font-medium leading-snug">{title}</p>
              {entry.description && <p className="mt-1 leading-relaxed text-muted">{entry.description}</p>}
            </div>
          </li>
        );
      })}
    </ol>
  );
}
