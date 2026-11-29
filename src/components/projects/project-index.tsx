"use client";

import { useState, type ReactNode } from "react";
import type { Project, ProjectCategory } from "@/content/types";
import { cn } from "@/lib/utils";

type Filter = "all" | ProjectCategory;

const FILTERS: { key: Filter; label: string }[] = [
  { key: "all", label: "All" },
  { key: "websites", label: "Websites" },
  { key: "web-apps", label: "Web apps" },
  { key: "mobile-apps", label: "Mobile apps" },
  { key: "digital-products", label: "Products" },
  { key: "ai-automation", label: "AI and automation" },
  { key: "personal", label: "Personal" },
];

/**
 * Filterable grid of every project. Cards are rendered on the server and
 * passed in by slug, so this component only handles filtering.
 */
export function ProjectIndex({ projects, cards }: { projects: Project[]; cards: Record<string, ReactNode> }) {
  const [filter, setFilter] = useState<Filter>("all");

  const count = (key: Filter) => (key === "all" ? projects.length : projects.filter((p) => p.categories.includes(key)).length);
  const visible = filter === "all" ? projects : projects.filter((p) => p.categories.includes(filter));

  return (
    <div>
      <div role="group" aria-label="Filter projects by category" className="flex flex-wrap gap-x-5 gap-y-2 border-b border-line pb-4">
        {FILTERS.filter((f) => f.key === "all" || count(f.key) > 0).map((f) => {
          const active = filter === f.key;
          return (
            <button
              key={f.key}
              type="button"
              aria-pressed={active}
              onClick={() => setFilter(f.key)}
              className={cn(
                "text-[0.9375rem] underline-offset-[6px] transition-colors",
                active ? "text-fg underline decoration-1" : "text-muted hover:text-fg",
              )}
            >
              {f.label} <span className="text-sm tabular-nums text-muted">{count(f.key)}</span>
            </button>
          );
        })}
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {visible.length} {visible.length === 1 ? "project" : "projects"}
      </p>

      <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {visible.map((project) => (
          <li key={project.slug}>{cards[project.slug]}</li>
        ))}
      </ul>
    </div>
  );
}
