import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight, ArrowUpRight, Download } from "lucide-react";
import { cn, isExternal } from "@/lib/utils";

type Variant = "solid" | "outline" | "text";

const base =
  "group inline-flex items-center gap-2 whitespace-nowrap text-[0.9375rem] font-medium leading-none tracking-[-0.01em] transition-[background-color,color,border-color,box-shadow,transform] duration-300 ease-out-expo";

const variants: Record<Variant, string> = {
  solid: "h-11 rounded-lg bg-fg px-4 text-bg hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-14px_var(--fg)] active:translate-y-0",
  outline:
    "h-11 rounded-lg border border-line-strong px-4 text-fg hover:-translate-y-0.5 hover:border-fg/60 active:translate-y-0",
  text: "py-1.5 text-fg-2 hover:text-fg",
};

export function ButtonLink({
  href,
  children,
  variant = "solid",
  icon = "arrow",
  download,
  className,
}: {
  href: string;
  children: ReactNode;
  variant?: Variant;
  icon?: "arrow" | "external" | "download" | "none";
  download?: boolean;
  className?: string;
}) {
  const external = isExternal(href) || href.startsWith("mailto:");
  const Icon =
    icon === "download" ? Download : icon === "external" || isExternal(href) ? ArrowUpRight : ArrowRight;

  const content = (
    <>
      <span>{children}</span>
      {icon !== "none" && (
        <Icon
          aria-hidden
          strokeWidth={2}
          className={cn(
            "size-4 transition-transform duration-300 ease-out-expo",
            icon === "download"
              ? "group-hover:translate-y-0.5"
              : Icon === ArrowUpRight
                ? "group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
                : "group-hover:translate-x-0.5",
          )}
        />
      )}
    </>
  );

  const classes = cn(base, variants[variant], className);

  if (download || external) {
    return (
      <a
        href={href}
        className={classes}
        {...(download ? { download: "" } : {})}
        {...(isExternal(href) ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      >
        {content}
      </a>
    );
  }

  return (
    <Link href={href} className={classes}>
      {content}
    </Link>
  );
}
