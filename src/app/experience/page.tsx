import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { tascbar, tefora } from "@/content/experience";
import { clientProjects, getProject, statusLabels } from "@/content/projects";
import { projectImages, teamImages } from "@/lib/project-images";
import { PageHeader } from "@/components/ui/page-header";
import { Reveal } from "@/components/ui/reveal";
import { Photo, PhotoRow } from "@/components/ui/photo";
import { ButtonLink } from "@/components/ui/button-link";
import { TascbarStats } from "@/components/tascbar-stats";
import { formatDate, formatMonthRange } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Experience",
  description:
    "Co-founder and CEO of Tascbar Outsourcing LLP since 2025 (₹25 lakh+ net revenue, 16+ clients, 30+ projects), product lead on GateBuddy, and a web development internship at Tefora Software Solutions.",
  alternates: { canonical: "/experience" },
};

/** A job or venture: dates on the left, the details on the right. */
function Entry({ id, when, where, children }: { id: string; when: string; where?: string; children: ReactNode }) {
  return (
    <section id={id} className="grid scroll-mt-24 gap-6 border-t border-line pt-10 lg:grid-cols-12 lg:gap-8">
      <div className="text-sm text-muted lg:col-span-3">
        <p className="tabular-nums">{when}</p>
        {where && <p className="mt-1">{where}</p>}
      </div>
      <div className="lg:col-span-9">{children}</div>
    </section>
  );
}

function SubHeading({ children }: { children: ReactNode }) {
  return <h3 className="text-sm font-medium text-muted">{children}</h3>;
}

function PlainList({ items }: { items: string[] }) {
  return (
    <ul className="mt-3 border-t border-line">
      {items.map((item) => (
        <li key={item} className="border-b border-line py-2.5 leading-snug transition-[color,transform] duration-300 ease-out-expo hover:translate-x-1.5 hover:text-fg">
          {item}
        </li>
      ))}
    </ul>
  );
}

export default async function ExperiencePage() {
  const gatebuddy = getProject("gatebuddy");
  const gatebuddyImage = gatebuddy ? (await projectImages(gatebuddy))[0] : undefined;
  const team = await teamImages(tascbar.teamPhotos);
  const journey = [
    { title: "How it works", text: tascbar.journey.model },
    { title: "Building the team", text: tascbar.journey.team },
    { title: "Finding clients", text: tascbar.journey.clients },
  ].filter((j) => j.text);
  const journeyLists = [
    { title: "What was hard", items: tascbar.journey.challenges ?? [] },
    { title: "What I learned", items: tascbar.journey.lessons ?? [] },
  ].filter((j) => j.items.length > 0);

  return (
    <>
      <PageHeader
        title="Experience"
        dek="I co-founded Tascbar in 2025 and run it alongside my degree. Before that, I did a web development internship at Tefora Software Solutions."
      />

      <div className="container-page mt-16 grid gap-20 sm:mt-20">
        {/* Tascbar */}
        <Entry id="tascbar" when={`${formatDate(tascbar.start, { short: true })} – ${tascbar.end}`} where={tascbar.location}>
          <Reveal>
            {tascbar.logo && (
              <span className="inline-flex h-10 items-center rounded-md bg-white px-1.5">
                <Image src={tascbar.logo.src} alt={tascbar.logo.alt} width={tascbar.logo.width ?? 240} height={tascbar.logo.height ?? 96} className="h-8 w-auto" />
              </span>
            )}
            <h2 className="mt-5 text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold leading-tight tracking-[-0.035em]">{tascbar.company}</h2>
            <p className="mt-1 text-lg text-fg-2">{tascbar.role}</p>
            <p className="mt-6 max-w-3xl text-lg leading-relaxed">{tascbar.description}</p>
            <p className="mt-4 max-w-3xl leading-relaxed text-fg-2">{tascbar.team.summary}</p>
            <p className="mt-3 max-w-3xl text-sm leading-relaxed text-muted">{tascbar.confidentiality}</p>
            {tascbar.website && (
              <ButtonLink href={tascbar.website} variant="outline" className="mt-7">
                tascbar.com
              </ButtonLink>
            )}
          </Reveal>

          <Reveal className="mt-12">
            <TascbarStats />
          </Reveal>

          <Reveal className="mt-12 grid gap-10 sm:grid-cols-2">
            <div>
              <SubHeading>What I do</SubHeading>
              <PlainList items={tascbar.responsibilities} />
            </div>
            <div>
              <SubHeading>What we build</SubHeading>
              <PlainList items={tascbar.areas} />
            </div>
          </Reveal>

          {(journey.length > 0 || journeyLists.length > 0) && (
            <Reveal className="mt-12 grid gap-10 sm:grid-cols-2">
              {journey.map((j) => (
                <div key={j.title}>
                  <SubHeading>{j.title}</SubHeading>
                  <p className="mt-3 leading-relaxed text-fg-2">{j.text}</p>
                </div>
              ))}
              {journeyLists.map((j) => (
                <div key={j.title}>
                  <SubHeading>{j.title}</SubHeading>
                  <PlainList items={j.items} />
                </div>
              ))}
            </Reveal>
          )}

          {team.length > 0 && (
            <Reveal className="mt-12">
              <PhotoRow images={team} sizes="(min-width: 1024px) 25vw, 70vw" />
            </Reveal>
          )}

          <Reveal className="mt-12">
            <SubHeading>Client projects I can share</SubHeading>
            <ul className="mt-3 border-t border-line">
              {clientProjects.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/projects/${p.slug}`}
                    prefetch={true}
                    className="group grid gap-x-6 gap-y-0.5 border-b border-line py-3 transition-[padding] duration-300 ease-out-expo hover:pl-2 sm:grid-cols-[1fr_1.4fr_3rem]"
                  >
                    <span className="font-medium underline-offset-4 group-hover:underline">{p.name}</span>
                    <span className="text-muted">{p.type}</span>
                    <span className="text-sm tabular-nums text-muted sm:text-right">{p.year}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </Entry>

        {/* GateBuddy */}
        {gatebuddy && (
          <Entry id="products" when={gatebuddy.year ? `${gatebuddy.year} – Present` : "Now"} where={gatebuddy.company}>
            <Reveal className="grid items-start gap-10 lg:grid-cols-9">
              <div className={gatebuddyImage ? "lg:col-span-5" : "lg:col-span-9"}>
                <h2 className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold leading-tight tracking-[-0.035em]">{gatebuddy.name}</h2>
                <p className="mt-1 text-lg text-fg-2">
                  {gatebuddy.role}
                  {gatebuddy.status && <span className="text-muted"> · {statusLabels[gatebuddy.status]}</span>}
                </p>
                {gatebuddy.overview && <p className="mt-6 text-lg leading-relaxed">{gatebuddy.overview}</p>}
                {gatebuddy.background?.[1] && <p className="mt-4 leading-relaxed text-fg-2">{gatebuddy.background[1]}</p>}
                <ButtonLink href="/projects/gatebuddy" variant="outline" className="mt-7">
                  Read the case study
                </ButtonLink>
              </div>
              {gatebuddyImage && (
                <div className="lg:col-span-4">
                  <Photo image={gatebuddyImage} sizes="(min-width: 1024px) 30vw, 100vw" className="animate-float" />
                </div>
              )}
            </Reveal>
          </Entry>
        )}

        {/* Tefora */}
        <Entry id="tefora" when={formatMonthRange(tefora.start, tefora.end)} where={tefora.duration}>
          <Reveal>
            <h2 className="text-[clamp(1.9rem,3.6vw,2.75rem)] font-semibold leading-tight tracking-[-0.035em]">{tefora.company}</h2>
            <p className="mt-1 text-lg text-fg-2">{tefora.role}</p>
            <ul className="mt-6 grid max-w-2xl list-disc gap-2 pl-5 text-[1.0625rem] leading-snug text-fg-2 marker:text-muted">
              {tefora.responsibilities.map((r) => (
                <li key={r} className="pl-1">
                  {r}
                </li>
              ))}
            </ul>

            {tefora.certificate && (
              <Photo image={tefora.certificate} caption="Internship certificate" className="mt-10 max-w-md" sizes="(min-width: 768px) 30vw, 100vw" />
            )}
            {tefora.workSamples.length > 0 && (
              <div className="mt-10">
                <SubHeading>Work samples</SubHeading>
                <ul className="mt-3 grid gap-1.5">
                  {tefora.workSamples.map((s) => (
                    <li key={s.href}>
                      <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline decoration-line-strong underline-offset-4 hover:decoration-fg">
                        {s.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </Reveal>
        </Entry>
      </div>
    </>
  );
}
