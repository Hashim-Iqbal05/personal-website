import type { Metadata } from "next";
import { allProjects, ownProjects } from "@/content/projects";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProjectIndex } from "@/components/projects/project-index";
import { ProjectCard } from "@/components/projects/project-card";
import { Reveal } from "@/components/ui/reveal";

export const metadata: Metadata = {
  title: "Projects",
  description: "Websites, apps and products N Hashim Iqbal has led at Tascbar, with the status of each.",
  alternates: { canonical: "/projects" },
};

export default function ProjectsPage() {
  const cards = Object.fromEntries(allProjects.map((p) => [p.slug, <ProjectCard key={p.slug} project={p} />]));

  return (
    <>
      <PageHeader
        title="Projects"
        dek="Websites, apps and products I've led at Tascbar, mostly as project manager. Tascbar has done 30+ projects for 16+ clients. A lot of that work is white-labelled under clients' brands, so these are the ones I can show."
      />

      <section className="container-page mt-14" aria-label="All projects">
        <ProjectIndex projects={allProjects} cards={cards} />
      </section>

      {ownProjects.length > 0 && (
        <section id="personal" aria-labelledby="personal-title" className="container-page mt-24 scroll-mt-28 sm:mt-32">
          <SectionHeading id="personal-title" title="Things I built myself" />
          <Reveal>
            <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
              {ownProjects.map((p) => (
                <li key={p.slug}>
                  <ProjectCard project={p} />
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}
    </>
  );
}
