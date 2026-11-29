import Image from "next/image";
import { tascbar } from "@/content/experience";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { PhotoRow } from "@/components/ui/photo";
import { teamImages } from "@/lib/project-images";
import { TascbarStats } from "@/components/tascbar-stats";
import { formatDate } from "@/lib/utils";

export async function VentureSection() {
  const team = await teamImages(tascbar.teamPhotos);
  return (
    <section id="venture" aria-labelledby="venture-title" className="container-page mt-24 sm:mt-32">
      <SectionHeading
        id="venture-title"
        title="Tascbar"
        description={`${tascbar.role}, since ${formatDate(tascbar.start)}`}
        aside={
          <ButtonLink href="/experience#tascbar" variant="text">
            More on Tascbar
          </ButtonLink>
        }
      />

      <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className="lg:col-span-7">
          {tascbar.logo && (
            <span className="inline-flex h-10 items-center rounded-md bg-white px-1.5">
              <Image
                src={tascbar.logo.src}
                alt={tascbar.logo.alt}
                width={tascbar.logo.width ?? 240}
                height={tascbar.logo.height ?? 96}
                className="h-8 w-auto"
              />
            </span>
          )}
          <p className="mt-6 text-[clamp(1.2rem,1.8vw,1.45rem)] leading-snug tracking-[-0.02em]">{tascbar.description}</p>
          <p className="mt-5 max-w-2xl leading-relaxed text-fg-2">{tascbar.team.summary}</p>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted">{tascbar.confidentiality}</p>
          {tascbar.website && (
            <ButtonLink href={tascbar.website} variant="outline" className="mt-8">
              tascbar.com
            </ButtonLink>
          )}
        </Reveal>

        <Reveal delay={0.05} className="grid content-start gap-10 sm:grid-cols-2 lg:col-span-4 lg:col-start-9 lg:grid-cols-1">
          <div>
            <h3 className="text-sm font-medium text-muted">What we build</h3>
            <ul className="mt-3 border-t border-line">
              {tascbar.areas.map((area) => (
                <li key={area} className="border-b border-line py-2.5 transition-[color,transform] duration-300 ease-out-expo hover:translate-x-1.5 hover:text-fg">
                  {area}
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-medium text-muted">What I do there</h3>
            <ul className="mt-3 border-t border-line">
              {tascbar.responsibilities.map((r) => (
                <li key={r} className="border-b border-line py-2.5 leading-snug transition-[color,transform] duration-300 ease-out-expo hover:translate-x-1.5 hover:text-fg">
                  {r}
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-14">
        <TascbarStats />
      </Reveal>

      {team.length > 0 && (
        <Reveal className="mt-12">
          <PhotoRow images={team} />
        </Reveal>
      )}
    </section>
  );
}
