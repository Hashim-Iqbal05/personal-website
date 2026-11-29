import type { ContributionType, ProjectStatus } from "@/content/types";
import { contributionLabels, statusLabels } from "@/content/projects";
import { cn } from "@/lib/utils";

/** Project status as a small line of text. */
export function StatusLabel({ status, className }: { status?: ProjectStatus; className?: string }) {
  if (!status) return null;
  return (
    <span className={cn("inline-flex items-center gap-2 text-sm text-muted", className)}>
      <span aria-hidden className={cn("inline-block size-1.5 rounded-full", status === "live" ? "bg-fg" : "border border-muted")} />
      {statusLabels[status]}
    </span>
  );
}

export function ContributionLabel({ type, className }: { type: ContributionType; className?: string }) {
  return <span className={cn("text-sm text-muted", className)}>{contributionLabels[type]}</span>;
}
