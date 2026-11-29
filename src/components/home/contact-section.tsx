import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/button-link";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";

export function ContactSection() {
  return (
    <section id="contact" aria-labelledby="contact-title" className="container-page mt-24 sm:mt-32">
      <SectionHeading id="contact-title" title="Get in touch" />
      <Reveal className="mt-8">
        <p className="max-w-2xl text-lg leading-relaxed text-fg-2">
          If you&rsquo;re working on something in tech or business and want to talk, email me.
        </p>
        {site.email && (
          <a
            href={`mailto:${site.email}`}
            className="mt-6 inline-block text-[clamp(1.75rem,5vw,3.5rem)] font-semibold leading-tight tracking-[-0.04em] underline decoration-line-strong decoration-2 underline-offset-[0.18em] transition-colors hover:decoration-fg"
          >
            {site.email}
          </a>
        )}
        <div className="mt-8 flex flex-wrap items-center gap-2.5">
          {site.socials.linkedin && (
            <ButtonLink href={site.socials.linkedin} variant="outline">
              LinkedIn
            </ButtonLink>
          )}
          <ButtonLink href={site.resumePdf} variant="outline" icon="download" download>
            Resume
          </ButtonLink>
        </div>
      </Reveal>
    </section>
  );
}
