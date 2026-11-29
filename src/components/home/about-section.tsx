import { about } from "@/content/about";
import { site } from "@/content/site";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { Photo } from "@/components/ui/photo";

export function AboutSection() {
  return (
    <section id="about" aria-labelledby="about-title" className="container-page mt-8 sm:mt-12">
      <SectionHeading
        id="about-title"
        title="About"
        aside={
          <ButtonLink href="/about" variant="text">
            More about me
          </ButtonLink>
        }
      />

      <div className="mt-10 grid gap-10 md:grid-cols-12 lg:gap-16">
        <Reveal className="md:col-span-5 lg:col-span-4">
          <Photo
            image={site.portrait}
            sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 100vw"
            quality={85}
            caption={site.location}
            className="max-w-md"
          />
        </Reveal>

        <Reveal delay={0.05} className="md:col-span-7 lg:col-span-7 lg:col-start-6">
          <p className="text-[clamp(1.25rem,2vw,1.6rem)] leading-snug tracking-[-0.02em]">
            {about.paragraphs[0]} {about.paragraphs[1]}
          </p>
          <p className="mt-5 max-w-2xl leading-relaxed text-fg-2">
            {about.paragraphs[2]} {about.paragraphs[3]}
          </p>

          <dl className="mt-10 border-t border-line">
            {about.facts
              .filter((f) => f.label !== "Based in")
              .map((f) => (
                <div key={f.label} className="grid gap-1 border-b border-line py-3.5 sm:grid-cols-[9rem_1fr] sm:gap-6">
                  <dt className="text-muted">{f.label}</dt>
                  <dd>{f.value}</dd>
                </div>
              ))}
          </dl>
        </Reveal>
      </div>
    </section>
  );
}
