import { impactStats } from "@/content/impact";
import { CountUp } from "@/components/ui/count-up";
import { cn } from "@/lib/utils";

/** Community numbers, as a plain row. */
export function ImpactStats({ className }: { className?: string }) {
  return (
    <dl className={cn("grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4", className)}>
      {impactStats.map((s) => (
        <div key={s.label} className="group border-t border-line pt-4 transition-colors duration-300 hover:border-fg/50">
          <dd className="text-[clamp(2.25rem,4vw,3.25rem)] font-semibold leading-none tracking-[-0.05em] tabular-nums text-accent transition-transform duration-300 ease-out-expo group-hover:-translate-y-1">
            <CountUp value={s.value} />
          </dd>
          <dt className="mt-2 text-sm leading-snug text-muted">{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}
