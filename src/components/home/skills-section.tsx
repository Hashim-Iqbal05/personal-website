import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { SkillsGrid } from "@/components/skills-grid";

export function SkillsSection() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="container-page mt-24 sm:mt-32">
      <SectionHeading id="skills-title" title="Skills" />
      <Reveal>
        <SkillsGrid className="mt-10" />
      </Reveal>
    </section>
  );
}
