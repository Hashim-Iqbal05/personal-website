import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { allProjectSlugs, allProjects, getProject, statusLabels } from "@/content/projects";
import type { CaseStudySection, ImageAsset, Project } from "@/content/types";
import { isPortrait, projectImages } from "@/lib/project-images";
import { ProjectCover, ScreenshotGallery } from "@/components/projects/project-cover";
import { RichText } from "@/components/rich-text";
import { ArchitectureVisual, ComparisonVisual } from "@/components/case-study-visuals";
import { ButtonLink } from "@/components/ui/button-link";
import { Photo, aspectOf } from "@/components/ui/photo";
import { Reveal } from "@/components/ui/reveal";
import { CountUp } from "@/components/ui/count-up";
import { cn } from "@/lib/utils";

/**
 * Every slug is prerendered at build time. The page reads `params` directly, so it
 * opts out of instant-shell validation; links use prefetch={true} to load it ahead.
 */
export const instant = false;

export function generateStaticParams() {
  return allProjectSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) return {};
  const description = project.overview ?? `${project.name}, a project by N Hashim Iqbal.`;
  return {
    title: project.type ? `${project.name}, ${project.type}` : project.name,
    description,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: { title: project.headline ?? project.name, description, type: "article" },
  };
}

/** One part of the case study: a heading on the left, the content on the right. */
function Chapter({ title, children }: { title: string; children: ReactNode }) {
  return (
    <Reveal>
      <section className="grid gap-4 border-t border-line py-10 lg:grid-cols-12 lg:gap-8">
        <h2 className="text-lg font-semibold tracking-[-0.02em] lg:col-span-3">{title}</h2>
        <div className="max-w-3xl lg:col-span-9">{children}</div>
      </section>
    </Reveal>
  );
}

function Paragraphs({ items, lead = false }: { items: string[]; lead?: boolean }) {
  return (
    <div className="space-y-4">
      {items.map((p, i) => (
        <p key={i} className={cn("leading-relaxed", lead && i === 0 ? "text-lg text-fg sm:text-xl sm:leading-snug" : "text-[1.0625rem] text-fg-2")}>
          <RichText text={p} />
        </p>
      ))}
    </div>
  );
}

function BulletList({ items, columns = false }: { items: string[]; columns?: boolean }) {
  return (
    <ul className={cn("grid list-disc gap-x-10 gap-y-2 pl-5 text-fg-2 marker:text-muted", columns && items.length > 4 && "sm:grid-cols-2")}>
      {items.map((item) => (
        <li key={item} className="pl-1 leading-snug">
          <RichText text={item} />
        </li>
      ))}
    </ul>
  );
}

/** A titled sub-section or extra chapter body: paragraphs, lists, groups, steps and closing notes. */
function SectionBody({ section }: { section: CaseStudySection }) {
  return (
    <div className="space-y-5">
      <Paragraphs items={section.body} />
      {section.list && section.list.length > 0 && <BulletList items={section.list} columns />}
      {section.groups && section.groups.length > 0 && (
        <div className="grid gap-x-10 gap-y-6 sm:grid-cols-2">
          {section.groups.map((g) => (
            <div key={g.label}>
              <h4 className="font-medium">{g.label}</h4>
              {g.description && <p className="mt-1 text-sm leading-relaxed text-muted">{g.description}</p>}
              <div className="mt-2">
                <BulletList items={g.items} />
              </div>
            </div>
          ))}
        </div>
      )}
      {section.steps && section.steps.length > 0 && (
        <ol className="grid gap-4">
          {section.steps.map((st, i) => (
            <li key={st.title} className="grid grid-cols-[1.75rem_1fr] gap-2">
              <span className="tabular-nums text-muted">{i + 1}.</span>
              <div>
                <p className="font-medium">{st.title}</p>
                <p className="mt-1 leading-relaxed text-fg-2">{st.text}</p>
              </div>
            </li>
          ))}
        </ol>
      )}
      {section.closing && section.closing.length > 0 && (
        <div className="space-y-3 text-[0.9375rem] leading-relaxed text-muted">
          {section.closing.map((p, i) => (
            <p key={i}>
              <RichText text={p} />
            </p>
          ))}
        </div>
      )}
    </div>
  );
}

const asList = (v?: string | string[]) => (v === undefined ? [] : Array.isArray(v) ? v : [v]);
const has = (v?: unknown[] | string) => (Array.isArray(v) ? v.length > 0 : Boolean(v));

/** Extra chapters (business model, design approach…) for a given position. */
function extraSections(project: Project, where: "after-solution" | "after-technology") {
  return (project.sections ?? [])
    .filter((sec) => (sec.placement ?? "after-solution") === where)
    .map((sec) => ({ title: sec.title, content: <SectionBody section={sec} /> as ReactNode }));
}

/** The chapters this project has content for; empty ones are left out. */
function chaptersFor(project: Project, images: ImageAsset[]) {
  // Phone screens on the cover are all shown already in a row, so show the rest only.
  const gallery = images[0] && isPortrait(images[0]) ? images.slice(3) : images.slice(1);
  const list: { title: string; content: ReactNode }[] = [
    {
      title: "Background",
      content: has(project.background) ? <Paragraphs items={project.background!} lead /> : null,
    },
    {
      title: "The problem",
      content:
        project.problem || has(project.challenges) ? (
          <div className="space-y-5">
            {asList(project.problem).map((p, i) => (
              <p key={i} className={cn("leading-relaxed", i === 0 ? "text-lg text-fg" : "text-fg-2")}>
                <RichText text={p} />
              </p>
            ))}
            {has(project.challenges) && <BulletList items={project.challenges!} />}
            {project.challengesNote && <p className="leading-relaxed text-fg-2">{project.challengesNote}</p>}
          </div>
        ) : null,
    },
    {
      title: "What I did",
      content: has(project.myContribution) ? <BulletList items={project.myContribution!} /> : null,
    },
    {
      title: project.solutionTitle ?? "What we built",
      content:
        has(project.solution) || has(project.scope) || has(project.solutionSections) || project.comparison || project.architecture ? (
          <div className="space-y-8">
            {has(project.solution) && <Paragraphs items={project.solution!} lead={has(project.solutionSections)} />}
            {project.comparison && <ComparisonVisual comparison={project.comparison} />}
            {project.architecture && <ArchitectureVisual diagram={project.architecture} />}
            {project.solutionSections?.map((sec) => (
              <div key={sec.title}>
                <h3 className="mb-3 font-semibold tracking-[-0.015em]">{sec.title}</h3>
                <SectionBody section={sec} />
              </div>
            ))}
            {has(project.scope) && (
              <div>
                <h3 className="mb-3 font-semibold tracking-[-0.015em]">{project.status === "proposed" ? "Proposed scope" : "Scope"}</h3>
                <BulletList items={project.scope!} columns />
              </div>
            )}
          </div>
        ) : null,
    },
    ...extraSections(project, "after-solution"),
    {
      title: project.stackTitle ?? "Technology",
      content: has(project.stack) ? (
        <div className="space-y-6">
          {has(project.stackIntro) && <Paragraphs items={project.stackIntro!} />}
          {project.stackLabel && <p className="text-sm font-medium text-muted">{project.stackLabel}</p>}
          <dl className="border-t border-line">
            {project.stack!.map((g) => (
              <div key={g.label} className="grid gap-1 border-b border-line py-3 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <dt className="text-muted">{g.label}</dt>
                <dd>{g.items.join(", ")}</dd>
              </div>
            ))}
          </dl>
        </div>
      ) : null,
    },
    ...extraSections(project, "after-technology"),
    {
      title: "Deliverables",
      content: has(project.deliverables) ? <BulletList items={project.deliverables!} columns /> : null,
    },
    {
      title: "Results",
      content:
        project.resultsSummary || has(project.results) ? (
          <div className="space-y-5">
            {project.resultsSummary && <p className="text-lg leading-relaxed text-fg">{project.resultsSummary}</p>}
            {has(project.results) && <BulletList items={project.results!} />}
          </div>
        ) : null,
    },
    {
      title: "What's next",
      content: project.future ? <Paragraphs items={asList(project.future)} /> : null,
    },
    {
      title: "What I took from it",
      content: has(project.takeaway) ? (
        <div className="space-y-3 border-l-2 border-line-strong pl-5">
          {project.takeaway!.map((p, i) => (
            <p key={i} className={cn("leading-relaxed", i === 0 ? "text-lg text-fg" : "text-fg-2")}>
              {p}
            </p>
          ))}
        </div>
      ) : null,
    },
    {
      title: "Screens",
      content: gallery.length > 0 ? <ScreenshotGallery images={gallery} /> : null,
    },
  ];
  return list.filter((c) => c.content);
}

/** The first screenshot, shown whole: a website or square shot at its own shape, or a row of phones. */
function CaseCover({ images }: { images: ImageAsset[] }) {
  const first = images[0];
  if (!first) return null;
  if (isPortrait(first)) {
    return (
      <div className="relative h-[min(72svh,640px)] overflow-hidden rounded-xl border border-line">
        <ProjectCover images={images} sizes="100vw" phoneSizes="(min-width: 1280px) 300px, 30vw" padding="p-6 sm:p-10" preload />
      </div>
    );
  }
  const aspect = aspectOf(first) ?? 16 / 10;
  return (
    // Never taller than most of the screen: narrower boxes for squarer shots.
    <div className="mx-auto" style={{ maxWidth: `calc(78svh * ${aspect.toFixed(3)})` }}>
      <Photo image={first} sizes="(min-width: 1280px) 1200px, 100vw" preload rounded="rounded-xl border border-line" />
    </div>
  );
}

export default async function ProjectPage({ params }: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) notFound();

  const index = allProjects.findIndex((p) => p.slug === project.slug);
  const prev = allProjects[(index - 1 + allProjects.length) % allProjects.length];
  const next = allProjects[(index + 1) % allProjects.length];
  const images = await projectImages(project);
  const chapters = chaptersFor(project, images);
  const live = project.links?.live;

  const meta: { label: string; value: ReactNode }[] = [
    { label: "Role", value: project.role },
    ...(project.client ? [{ label: "Client", value: project.client }] : []),
    ...(project.projectKind ? [{ label: "Type", value: project.projectKind }] : []),
    ...(project.company ? [{ label: "Delivered by", value: project.company }] : []),
    ...(project.year ? [{ label: "Year", value: project.year }] : []),
    ...(project.status ? [{ label: "Status", value: statusLabels[project.status] }] : []),
    ...(project.services?.length ? [{ label: "Services", value: project.services.join(", ") }] : []),
  ];

  return (
    <article>
      <header className="container-page pt-28 sm:pt-36">
        <Link href="/projects" className="text-sm text-muted transition-colors hover:text-fg">
          ← Projects
        </Link>

        <div className="mt-8 grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-8">
            {project.type && <p className="animate-rise text-muted">{project.type}</p>}
            <h1
              className="animate-rise mt-2 text-[clamp(2.5rem,6.5vw,5rem)] font-semibold leading-[1] tracking-[-0.045em]"
              style={{ animationDelay: "40ms" }}
            >
              {project.name}
            </h1>
            {project.headline && (
              <p className="animate-rise mt-4 max-w-2xl text-[clamp(1.25rem,2.2vw,1.6rem)] leading-snug tracking-[-0.02em] text-fg-2" style={{ animationDelay: "60ms" }}>
                {project.headline}
              </p>
            )}
            {project.overview && (
              <p className="animate-rise mt-5 max-w-2xl text-[1.0625rem] leading-relaxed text-muted" style={{ animationDelay: "80ms" }}>
                {project.overview}
              </p>
            )}
            {(live || project.links?.repo) && (
              <div className="animate-rise mt-8 flex flex-wrap gap-2.5" style={{ animationDelay: "120ms" }}>
                {live && (
                  <ButtonLink href={live} icon="external">
                    {live.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "")}
                  </ButtonLink>
                )}
                {project.links?.repo && (
                  <ButtonLink href={project.links.repo} variant="outline" icon="external">
                    Code
                  </ButtonLink>
                )}
              </div>
            )}
          </div>

          <dl className="animate-rise self-end border-t border-line lg:col-span-4" style={{ animationDelay: "120ms" }}>
            {meta.map((m) => (
              <div key={m.label} className="grid grid-cols-[7.5rem_1fr] gap-4 border-b border-line py-2.5 text-[0.9375rem]">
                <dt className="text-muted">{m.label}</dt>
                <dd className="leading-snug">{m.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </header>

      {project.metrics && project.metrics.length > 0 && (
        <section aria-label="In numbers" className="container-page mt-14">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-3 lg:[grid-template-columns:repeat(auto-fit,minmax(0,1fr))]">
            {project.metrics.map((m) => (
              <div key={m.label} className="border-t border-line pt-4">
                <dd
                  className={cn(
                    "font-semibold leading-none tracking-[-0.04em] tabular-nums text-accent",
                    m.value.length > 8 ? "text-[clamp(1.5rem,2.3vw,2rem)]" : "text-[clamp(1.9rem,3.2vw,2.6rem)]",
                  )}
                >
                  <CountUp value={m.value} />
                </dd>
                <dt className="mt-2 text-sm leading-snug text-muted">{m.label}</dt>
              </div>
            ))}
          </dl>
        </section>
      )}

      {images.length > 0 && (
        <div className="container-page mt-14">
          <CaseCover images={images} />
        </div>
      )}

      <div className="container-page mt-14">
        {chapters.map((c) => (
          <Chapter key={c.title} title={c.title}>
            {c.content}
          </Chapter>
        ))}
      </div>

      <nav aria-label="More projects" className="container-page mt-16">
        <div className="grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
          <Link href={`/projects/${prev.slug}`} prefetch={true} className="group">
            <span className="text-sm text-muted">← Previous</span>
            <span className="mt-1 block text-2xl font-semibold tracking-[-0.03em] underline-offset-4 group-hover:underline">{prev.name}</span>
          </Link>
          <Link href={`/projects/${next.slug}`} prefetch={true} className="group sm:text-right">
            <span className="text-sm text-muted">Next →</span>
            <span className="mt-1 block text-2xl font-semibold tracking-[-0.03em] underline-offset-4 group-hover:underline">{next.name}</span>
          </Link>
        </div>
      </nav>
    </article>
  );
}
