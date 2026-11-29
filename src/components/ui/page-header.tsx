import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** The top of an inner page: a plain heading and a short intro. */
export function PageHeader({
  title,
  dek,
  meta,
  children,
  className,
}: {
  title: ReactNode;
  dek?: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
  className?: string;
}) {
  return (
    <header className={cn("container-page pt-32 sm:pt-40", className)}>
      {meta && <p className="animate-rise text-sm text-muted">{meta}</p>}
      <h1
        className="animate-rise mt-3 max-w-4xl text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.05em]"
        style={{ animationDelay: "40ms" }}
      >
        {title}
      </h1>
      {dek && (
        <p className="animate-rise mt-6 max-w-2xl text-lg leading-relaxed text-fg-2" style={{ animationDelay: "80ms" }}>
          {dek}
        </p>
      )}
      {children && (
        <div className="animate-rise mt-8" style={{ animationDelay: "120ms" }}>
          {children}
        </div>
      )}
    </header>
  );
}
