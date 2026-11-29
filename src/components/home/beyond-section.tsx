import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { BeyondWork } from "@/components/beyond-work";

export function BeyondSection() {
  return (
    <section id="beyond" aria-labelledby="beyond-title" className="container-page mt-24 sm:mt-32">
      <SectionHeading id="beyond-title" title="Outside work" />
      <Reveal className="mt-8">
        <BeyondWork />
      </Reveal>
    </section>
  );
}
