import { iedc, ieee } from "@/content/impact";
import { folderImages, impactImages } from "@/lib/project-images";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { PhotoRow } from "@/components/ui/photo";
import { RoleList } from "@/components/role-list";
import { ImpactStats } from "@/components/impact-stats";

/** IEEE and IEDC, kept short: the numbers, the roles and a few photos. */
export async function ImpactSection() {
  const eureka = ieee.initiatives.find((i) => i.slug === "eu-reka-2024");
  const [eurekaPhotos, talkPhotos] = await Promise.all([
    eureka ? impactImages(eureka.slug, eureka.name, eureka.images) : Promise.resolve([]),
    folderImages("talks", "Talk", "impact"),
  ]);
  // Only real event photos on the homepage, never stock images.
  const photos = [...eurekaPhotos, ...talkPhotos].filter((p) => !p.illustrative).slice(0, 3);

  return (
    <section id="impact" aria-labelledby="impact-title" className="container-page mt-24 sm:mt-32">
      <SectionHeading
        id="impact-title"
        title="Community"
        description="IEEE SIGHT and IEDC at MEA Engineering College."
        aside={
          <ButtonLink href="/social-impact" variant="text">
            More on this
          </ButtonLink>
        }
      />

      <Reveal className="mt-10">
        <ImpactStats />
      </Reveal>

      <div className="mt-14 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <h3 className="text-xl font-semibold tracking-[-0.025em]">IEEE SIGHT</h3>
          <p className="mt-3 leading-relaxed text-fg-2">{ieee.intro}</p>
          {eureka && <p className="mt-3 leading-relaxed text-fg-2">{eureka.summary}</p>}
          <RoleList roles={ieee.roles} className="mt-6" />
        </Reveal>
        <Reveal delay={0.05}>
          <h3 className="text-xl font-semibold tracking-[-0.025em]">IEDC MEA</h3>
          <p className="mt-3 leading-relaxed text-fg-2">
            {iedc.intro} {iedc.responsibilities.join(" ")}
          </p>
          <RoleList roles={iedc.roles} className="mt-6" />
        </Reveal>
      </div>

      {photos.length > 0 && (
        <Reveal className="mt-12">
          <PhotoRow images={photos} />
        </Reveal>
      )}
    </section>
  );
}
