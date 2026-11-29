import type { ArchitectureDiagram, Comparison } from "@/content/types";
import { cn } from "@/lib/utils";

function Flow({ label, steps, chosen }: { label: string; steps: { title: string; note?: string }[]; chosen: boolean }) {
  return (
    <div className={cn("rounded-lg border p-5", chosen ? "border-line-strong bg-surface" : "border-dashed border-line-strong")}>
      <p className={cn("text-sm font-medium", chosen ? "text-fg" : "text-muted")}>{label}</p>
      <ol className="mt-4 grid gap-3">
        {steps.map((s, i) => (
          <li key={s.title} className="grid grid-cols-[1.5rem_1fr] gap-2">
            <span className="text-sm tabular-nums text-muted">{i + 1}.</span>
            <div>
              <p className={cn("leading-snug", !chosen && "text-fg-2")}>{s.title}</p>
              {s.note && <p className="mt-0.5 text-sm leading-snug text-muted">{s.note}</p>}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Two approaches side by side: the original plan and the one we went with. */
export function ComparisonVisual({ comparison }: { comparison: Comparison }) {
  return (
    <figure className="grid gap-3 md:grid-cols-2">
      <Flow label={comparison.before.label} steps={comparison.before.steps} chosen={false} />
      <Flow label={comparison.after.label} steps={comparison.after.steps} chosen />
    </figure>
  );
}

/** Control layer → shared core → tenants, drawn with simple connectors. */
export function ArchitectureVisual({ diagram }: { diagram: ArchitectureDiagram }) {
  return (
    <figure className="rounded-lg border border-line p-4 sm:p-6">
      <div className="mx-auto max-w-md rounded-md border border-line-strong p-4 text-center">
        <p className="font-medium">{diagram.top.title}</p>
        {diagram.top.note && <p className="mt-1 text-sm text-muted">{diagram.top.note}</p>}
      </div>
      <div aria-hidden className="mx-auto h-6 w-px bg-line-strong" />
      <div className="rounded-md bg-fg p-4 text-center text-bg">
        <p className="font-medium">{diagram.core.title}</p>
        {diagram.core.note && <p className="mt-1 text-sm opacity-70">{diagram.core.note}</p>}
      </div>
      {/* fan-out to tenants */}
      <div aria-hidden className="mx-auto h-5 w-px bg-line-strong" />
      <div aria-hidden className="mx-[16.66%] hidden h-px bg-line-strong sm:block" />
      <div className="grid gap-3 sm:grid-cols-3">
        {diagram.tenants.map((t) => (
          <div key={t.label} className="flex flex-col items-center">
            <div aria-hidden className="hidden h-5 w-px bg-line-strong sm:block" />
            <div className="w-full rounded-md border border-line-strong p-4">
              <p className="font-medium">{t.label}</p>
              <p className="mt-2 text-sm leading-snug text-muted">{t.items.join(", ")}</p>
            </div>
          </div>
        ))}
      </div>
      {diagram.caption && <figcaption className="mt-4 text-center text-sm text-muted">{diagram.caption}</figcaption>}
    </figure>
  );
}
