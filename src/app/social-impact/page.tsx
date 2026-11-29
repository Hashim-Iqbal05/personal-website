import type { Metadata } from "next";
import { ieee, iedc, talks } from "@/content/impact";
import type { ImageAsset, Initiative } from "@/content/types";
import { folderImages, impactImages } from "@/lib/project-images";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Photo, PhotoRow, aspectOf } from "@/components/ui/photo";
import { RoleList } from "@/components/role-list";
import { ImpactStats } from "@/components/impact-stats";
import { cn, formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Community",
  description:
    "IEEE SIGHT outreach to 400+ high school students, the IEEE Eu-Reka 2024 final, and leading IEDC MEA's 60-member execom.",
  alternates: { canonical: "/social-impact" },
};

function InitiativeRow({ item, photos }: { item: Initiative; photos: ImageAsset[] }) {
  const when = [item.date && formatDate(item.date, { short: true }), item.place].filter(Boolean).join(" · ");
  return (
    <article id={item.slug} className="grid scroll-mt-24 gap-4 border-t border-line py-8 lg:grid-cols-12 lg:gap-8">
      <div className="lg:col-span-4">
        <h3 className="text-xl font-semibold tracking-[-0.025em]">{item.name}</h3>
        <p className="mt-1 text-fg-2">{item.label}</p>
        {when && <p className="mt-1 text-sm text-muted">{when}</p>}
      </div>
      <div className="lg:col-span-8">
        <p className="max-w-2xl leading-relaxed text-fg-2">{item.summary}</p>
        {item.details?.map((d) => (
          <p key={d} className="mt-3 max-w-2xl leading-relaxed text-fg-2">
            {d}
          </p>
        ))}
        {item.items && item.items.length > 0 && (
          <ul className="mt-4 grid max-w-2xl list-disc gap-1 pl-5 text-fg-2 marker:text-muted sm:grid-cols-2">
            {item.items.map((x) => (
              <li key={x} className="pl-1">
                {x}
              </li>
            ))}
          </ul>
        )}
        {photos.length === 1 && (
          <Photo
            image={photos[0]}
            className={cn("mt-6", (aspectOf(photos[0]) ?? 1) >= 1.2 ? "max-w-xl" : "max-w-sm")}
            sizes="(min-width: 1024px) 40vw, 100vw"
          />
        )}
        {photos.length > 1 && <PhotoRow images={photos} className="mt-6" sizes="(min-width: 1024px) 30vw, 70vw" />}
      </div>
    </article>
  );
}

export default async function CommunityPage() {
  const initiativePhotos = await Promise.all(ieee.initiatives.map((i) => impactImages(i.slug, i.name, i.images)));
  const [iedcPhotos, talkPhotos] = await Promise.all([
    impactImages("iedc", iedc.shortName, iedc.gallery),
    folderImages("talks", "Talk", "impact"),
  ]);
  const iedcAndTalkPhotos = [...iedcPhotos, ...talkPhotos];

  return (
    <>
      <PageHeader
        title="Community"
        dek="At college I teach school students through IEEE SIGHT and lead IEDC MEA, the innovation and entrepreneurship cell."
      />

      <section className="container-page mt-14" aria-label="In numbers">
        <Reveal>
          <ImpactStats />
        </Reveal>
      </section>

      {/* IEEE */}
      <section id="ieee" aria-labelledby="ieee-title" className="container-page mt-24 scroll-mt-24 sm:mt-28">
        <SectionHeading id="ieee-title" title="IEEE SIGHT" description={ieee.org} />

        <Reveal className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed">{ieee.intro}</p>
            <ul className="mt-5 grid list-disc gap-1.5 pl-5 text-fg-2 marker:text-muted">
              {ieee.responsibilities.map((r) => (
                <li key={r} className="pl-1">
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <RoleList roles={ieee.roles} />
          </div>
        </Reveal>

        <div className="mt-14">
          {ieee.initiatives.map((item, i) => (
            <Reveal key={item.slug}>
              <InitiativeRow item={item} photos={initiativePhotos[i]} />
            </Reveal>
          ))}
        </div>
      </section>

      {/* IEDC */}
      <section id="iedc" aria-labelledby="iedc-title" className="container-page mt-20 scroll-mt-24 sm:mt-24">
        <SectionHeading id="iedc-title" title="IEDC MEA" description="Innovation and entrepreneurship cell" />
        <Reveal className="mt-10 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <p className="text-lg leading-relaxed">{iedc.intro}</p>
            <ul className="mt-5 grid list-disc gap-1.5 pl-5 text-fg-2 marker:text-muted">
              {iedc.responsibilities.map((r) => (
                <li key={r} className="pl-1">
                  {r}
                </li>
              ))}
            </ul>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <RoleList roles={iedc.roles} />
          </div>
        </Reveal>
      </section>

      {/* Talks */}
      <section id="speaking" aria-labelledby="speaking-title" className="container-page mt-20 scroll-mt-24 sm:mt-24">
        <SectionHeading id="speaking-title" title="Talks" />
        <ol className="mt-10">
          {talks.map((t) => (
            <li key={t.event}>
              <Reveal>
                <article className="grid gap-3 border-t border-line py-6 lg:grid-cols-12 lg:gap-8">
                  <div className="lg:col-span-4">
                    <h3 className="font-semibold tracking-[-0.02em]">{t.event}</h3>
                    <p className="mt-0.5 text-sm text-muted">
                      {t.venue}
                      {t.date ? ` · ${formatDate(t.date)}` : ""}
                    </p>
                  </div>
                  <div className="lg:col-span-8">
                    {t.topic && <p className="font-medium">&ldquo;{t.topic}&rdquo;</p>}
                    <p className={t.topic ? "mt-1 leading-relaxed text-fg-2" : "leading-relaxed text-fg-2"}>{t.summary}</p>
                  </div>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
        {iedcAndTalkPhotos.length > 0 && (
          <Reveal className="mt-6 max-w-4xl">
            <PhotoRow images={iedcAndTalkPhotos.slice(0, 4)} />
          </Reveal>
        )}
      </section>
    </>
  );
}
