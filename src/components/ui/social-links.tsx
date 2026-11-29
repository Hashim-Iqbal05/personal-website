import { ArrowUpRight, Mail } from "lucide-react";
import type { ComponentType } from "react";
import { site } from "@/content/site";
import { GitHubIcon, LinkedInIcon } from "./brand-icons";
import { cn } from "@/lib/utils";

type Item = { key: string; label: string; href: string; Icon: ComponentType<{ size?: number; className?: string }> };

/** Profiles that have a link set in site.ts. */
export function getSocialItems(): Item[] {
  const all: (Omit<Item, "href"> & { href?: string })[] = [
    { key: "linkedin", label: "LinkedIn", href: site.socials.linkedin, Icon: LinkedInIcon },
    { key: "github", label: "GitHub", href: site.socials.github, Icon: GitHubIcon },
    {
      key: "email",
      label: "Email",
      href: site.email ? `mailto:${site.email}` : undefined,
      Icon: ({ size = 18, className }: { size?: number; className?: string }) => (
        <Mail size={size} strokeWidth={1.75} aria-hidden className={className} />
      ),
    },
  ];
  return all.filter((i): i is Item => Boolean(i.href));
}

const external = (href: string) => (href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {});
const display = (href: string) => href.replace(/^mailto:/, "").replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

/** Links to profiles. Anything without a URL in site.ts is left out. */
export function SocialLinks({
  variant = "icons",
  exclude = [],
  className,
}: {
  variant?: "icons" | "labels" | "list";
  /** Keys to leave out, e.g. ["email"] where the address is already shown. */
  exclude?: string[];
  className?: string;
}) {
  const items = getSocialItems().filter((i) => !exclude.includes(i.key));
  if (items.length === 0) return null;

  if (variant === "list") {
    return (
      <ul className={cn("divide-y divide-line border-y border-line", className)}>
        {items.map(({ key, label, href }) => (
          <li key={key}>
            <a href={href} {...external(href)} className="group flex items-baseline justify-between gap-4 py-4">
              <span className="font-medium">{label}</span>
              <span className="flex min-w-0 items-center gap-1.5 text-sm text-muted transition-colors group-hover:text-fg">
                <span className="truncate">{display(href)}</span>
                <ArrowUpRight aria-hidden className="size-3.5 shrink-0" strokeWidth={1.75} />
              </span>
            </a>
          </li>
        ))}
      </ul>
    );
  }

  if (variant === "labels") {
    return (
      <div className={cn("flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.9375rem]", className)}>
        {items.map(({ key, label, href }) => (
          <a key={key} href={href} {...external(href)} className="text-fg-2 underline decoration-line-strong underline-offset-4 transition-colors hover:text-fg hover:decoration-fg">
            {label}
          </a>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("flex flex-wrap items-center gap-1", className)}>
      {items.map(({ key, label, href, Icon }) => (
        <a
          key={key}
          href={href}
          {...external(href)}
          aria-label={label}
          className="grid size-10 place-items-center rounded-lg text-fg-2 transition-[color,background-color,transform] duration-300 hover:-translate-y-0.5 hover:bg-fg/10 hover:text-fg"
        >
          <Icon size={18} />
        </a>
      ))}
    </div>
  );
}
