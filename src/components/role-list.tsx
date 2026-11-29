import { cn } from "@/lib/utils";

/** Roles held in an organisation, newest first, each with the date it started. */
export function RoleList({
  roles,
  className,
}: {
  roles: { title: string; current: boolean; since?: string }[];
  className?: string;
}) {
  return (
    <ul className={cn("border-t border-line", className)}>
      {roles.map((r) => (
        <li key={r.title} className="flex items-baseline justify-between gap-4 border-b border-line py-2.5 transition-[padding] duration-300 ease-out-expo hover:pl-1.5">
          <span className={cn("leading-snug", r.current ? "text-fg" : "text-muted")}>{r.title}</span>
          {r.since && <span className="shrink-0 text-sm tabular-nums text-muted">{r.current ? `Since ${r.since}` : r.since}</span>}
        </li>
      ))}
    </ul>
  );
}
