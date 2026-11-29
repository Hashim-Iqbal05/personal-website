import { site } from "@/content/site";
import { ButtonLink } from "@/components/ui/button-link";
import { SocialLinks } from "@/components/ui/social-links";
import { CoverReveal } from "./cover-reveal";

export function Hero() {
  return (
    <CoverReveal
      image={site.cover}
      name={site.name}
      lead={
        <div>
          <p className="sr-only">{site.tagline}</p>
          <p className="max-w-xl text-[clamp(1.1rem,1.5vw,1.35rem)] leading-snug text-fg-2">{site.subtitle}</p>
        </div>
      }
      details={[
        <div key="actions" className="flex flex-wrap items-center gap-2.5">
          <ButtonLink href="/projects">See my work</ButtonLink>
          <ButtonLink href={site.resumePdf} variant="outline" icon="download" download>
            Resume
          </ButtonLink>
        </div>,
        <SocialLinks key="socials" className="mt-3 -ml-2.5" />,
      ]}
    />
  );
}
