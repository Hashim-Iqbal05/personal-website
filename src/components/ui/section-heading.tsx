import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A small muted label, used sparingly above a heading. */
export function SectionLabel({ children, className }: { children: ReactNode; className?: string }) {
  return <p className={cn("text-sm font-medium text-muted", className)}>{children}</p>;
}

/** Section header: a hairline, a plain heading, an optional line of description and an aside (usually a link). */
export function SectionHeading({
  title,
  description,
  aside,
  id,
  as: Tag = "h2",
  className,
}: {
  title: ReactNode;
  description?: ReactNode;
  aside?: ReactNode;
  id?: string;
  as?: "h1" | "h2" | "h3";
  className?: string;
}) {
  return (
    <header className={cn("flex flex-col gap-4 border-t border-line pt-8 sm:flex-row sm:items-end sm:justify-between", className)}>
      <div className="max-w-2xl">
        <Tag id={id} className="text-[clamp(1.75rem,3.2vw,2.5rem)] font-semibold leading-tight tracking-[-0.035em]">
          {title}
        </Tag>
        {description && <p className="mt-3 text-[1.0625rem] leading-relaxed text-muted">{description}</p>}
      </div>
      {aside && <div className="shrink-0">{aside}</div>}
    </header>
  );
}
