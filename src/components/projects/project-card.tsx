import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import type { Project } from "@/content/types";
import { projectImages } from "@/lib/project-images";
import { ProjectCover } from "./project-cover";
import { StatusLabel } from "@/components/ui/status-label";
import { cn } from "@/lib/utils";

/** A project with its screenshot, linking to the case study. */
export async function ProjectCard({
  project,
  showStatus = true,
  sizes = "(min-width: 1024px) 30vw, (min-width: 768px) 45vw, 100vw",
  className,
}: {
  project: Project;
  showStatus?: boolean;
  sizes?: string;
  className?: string;
}) {
  const images = await projectImages(project);

  return (
    <Link href={`/projects/${project.slug}`} prefetch={true} className={cn("group flex h-full flex-col", className)}>
      {images.length > 0 && (
        <div className="relative aspect-[4/3] overflow-hidden rounded-xl border border-line bg-surface-2 transition-[transform,border-color,box-shadow] duration-500 ease-out-expo group-hover:-translate-y-1.5 group-hover:border-fg/40 group-hover:shadow-[0_28px_60px_-28px_var(--shadow)]">
          <div className="absolute inset-0 transition-transform duration-700 ease-out-expo group-hover:scale-[1.04]">
            <ProjectCover images={images} sizes={sizes} phoneSizes="(min-width: 1024px) 9vw, 28vw" padding="p-[5%]" frameAspect={4 / 3} />
          </div>
          <span className="absolute right-3 top-3 grid size-9 translate-y-1 place-items-center rounded-full bg-fg text-bg opacity-0 transition-[opacity,transform] duration-300 group-hover:translate-y-0 group-hover:opacity-100 group-focus-visible:translate-y-0 group-focus-visible:opacity-100">
            <ArrowUpRight aria-hidden className="size-4" strokeWidth={2.25} />
          </span>
        </div>
      )}

      <div className={cn("flex flex-1 flex-col", images.length > 0 && "pt-4")}>
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="text-xl font-semibold tracking-[-0.03em] underline-offset-4 group-hover:underline">{project.name}</h3>
          {project.year && <span className="shrink-0 text-sm tabular-nums text-muted">{project.year}</span>}
        </div>
        {project.type && <p className="mt-1 text-[0.95rem] text-muted">{project.type}</p>}
        {showStatus && project.status && project.status !== "live" && (
          <StatusLabel status={project.status} className="mt-3 text-xs" />
        )}
      </div>
    </Link>
  );
}
