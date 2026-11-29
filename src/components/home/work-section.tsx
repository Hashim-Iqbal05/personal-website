import { clientProjects } from "@/content/projects";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { ProjectCard } from "@/components/projects/project-card";

export function WorkSection() {
  const featured = clientProjects.filter((p) => p.featured).slice(0, 6);

  return (
    <section id="work" aria-labelledby="work-title" className="container-page mt-24 sm:mt-32">
      <SectionHeading
        id="work-title"
        title="Selected work"
        description="Client projects I've led at Tascbar."
        aside={
          <ButtonLink href="/projects" variant="text">
            All {clientProjects.length} projects
          </ButtonLink>
        }
      />

      <ul className="mt-10 grid gap-x-6 gap-y-12 md:grid-cols-2 lg:grid-cols-3">
        {featured.map((p, i) => (
          <li key={p.slug}>
            <Reveal delay={(i % 3) * 0.05} className="h-full">
              <ProjectCard project={p} />
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}
