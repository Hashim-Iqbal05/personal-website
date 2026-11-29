import type { Metadata } from "next";
import type { ReactNode } from "react";
import { site } from "@/content/site";
import { about } from "@/content/about";
import { tascbar, tefora } from "@/content/experience";
import { clientProjects, getProject, statusLabels } from "@/content/projects";
import { ieee, iedc, talks } from "@/content/impact";
import { certifications, education, milestones, skills } from "@/content/profile";
import { ButtonLink } from "@/components/ui/button-link";
import { PrintButton } from "@/components/print-button";
import { formatDate, formatMonthRange } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Resume",
  description: `Resume of ${site.name}, ${site.tagline}`,
  alternates: { canonical: "/resume" },
};

/**
 * A print-ready resume generated from the same content as the rest of the site.
 * Use the browser's "Save as PDF" to export it, or replace the downloadable file
 * at public/N-Hashim-Iqbal-Resume.pdf.
 */

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="grid grid-cols-12 gap-x-6 border-t border-line pt-5 break-inside-avoid print:gap-x-4 print:pt-2">
      <h2 className="col-span-12 mb-3 text-sm font-semibold sm:col-span-3 print:col-span-3">{title}</h2>
      <div className="col-span-12 space-y-4 sm:col-span-9 print:col-span-9 print:space-y-2.5">{children}</div>
    </section>
  );
}

function Entry({ title, meta, children }: { title: ReactNode; meta?: ReactNode; children?: ReactNode }) {
  return (
    <div className="break-inside-avoid">
      <div className="flex flex-wrap items-baseline justify-between gap-x-4">
        <h3 className="text-lg font-semibold leading-tight tracking-[-0.02em] print:text-[11.5pt]">{title}</h3>
        {meta && <p className="eyebrow text-muted print:text-[8pt]">{meta}</p>}
      </div>
      {children && <div className="mt-1 text-[0.98rem] leading-snug text-fg-2 print:text-[9.5pt]">{children}</div>}
    </div>
  );
}

export default function ResumePage() {
  const gatebuddy = getProject("gatebuddy");
  const links = [
    site.email && { label: site.email, href: `mailto:${site.email}` },
    site.socials.linkedin && { label: site.socials.linkedin.replace(/^https?:\/\/(www\.)?/, ""), href: site.socials.linkedin },
    site.socials.github && { label: site.socials.github.replace(/^https?:\/\/(www\.)?/, ""), href: site.socials.github },
    !site.url.includes("localhost") && { label: site.url.replace(/^https?:\/\//, ""), href: site.url },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <div className="container-page pt-28 sm:pt-32 print:max-w-none print:px-0 print:pt-0">
      <div className="no-print mb-6 flex flex-wrap items-center justify-between gap-4">
        <p className="text-sm text-muted">Resume</p>
        <div className="flex flex-wrap gap-3">
          <ButtonLink href={site.resumePdf} icon="download" download>
            Download PDF
          </ButtonLink>
          <PrintButton />
        </div>
      </div>

      <div className="mx-auto max-w-4xl space-y-7 rounded-lg border border-line bg-surface p-6 sm:p-12 print:max-w-none print:space-y-4 print:rounded-none print:border-0 print:p-0">
        <header>
          <h1 className="text-[clamp(2.5rem,6vw,3.75rem)] font-semibold leading-none tracking-[-0.04em] print:text-[28pt]">{site.name}</h1>
          <p className="mt-3 text-lg text-fg-2 print:text-[10pt]">{site.tagline}</p>
          <p className="mt-4 flex flex-wrap gap-x-5 gap-y-1 border-b border-line pb-5 text-sm text-muted print:text-[8pt]">
            <span>{site.location}</span>
            {links.map((l) => (
              <a key={l.href} href={l.href} className="hover:text-fg">
                {l.label}
              </a>
            ))}
          </p>
          <p className="mt-5 text-[1.1rem] leading-relaxed text-fg-2 print:mt-3 print:text-[10pt]">
            {site.intro} {about.paragraphs[1]}
          </p>
        </header>

        <Block title="Experience">
          <Entry
            title={`${tascbar.role}, ${tascbar.company}`}
            meta={`${formatDate(tascbar.start, { short: true })} – ${tascbar.end} · ${tascbar.location}`}
          >
            <ul className="list-disc space-y-0.5 pl-4 marker:text-muted">
              <li>
                Grew the company to ₹25 lakh+ in net revenue with 16+ clients and 30+ projects, many of them B2B and
                white-labelled.
              </li>
              <li>
                Lead an in-house team of {tascbar.team.inHouse} and bring in people from a network of {tascbar.team.network} developers and
                designers for each project.
              </li>
              {tascbar.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Entry>
          <Entry title={`${tefora.role}, ${tefora.company}`} meta={formatMonthRange(tefora.start, tefora.end)}>
            <ul className="list-disc space-y-0.5 pl-4 marker:text-muted">
              {tefora.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Entry>
        </Block>

        {gatebuddy && (
          <Block title="Product">
            <Entry
              title={`GateBuddy, ${gatebuddy.role}`}
              meta={[gatebuddy.projectKind, gatebuddy.status && statusLabels[gatebuddy.status], gatebuddy.year].filter(Boolean).join(" · ")}
            >
              <p>{gatebuddy.overview}</p>
              <ul className="mt-1 list-disc space-y-0.5 pl-4 marker:text-muted">
                {gatebuddy.myContribution?.slice(0, 4).map((c) => (
                  <li key={c}>{c}</li>
                ))}
              </ul>
            </Entry>
          </Block>
        )}

        <Block title="Selected projects">
          <p className="text-[0.98rem] leading-snug text-fg-2 print:text-[9.5pt]">Delivered by teams under my management.</p>
          <ul className="grid gap-x-6 gap-y-1.5 sm:grid-cols-2 print:grid-cols-2">
            {clientProjects
              .filter((p) => p.slug !== "gatebuddy")
              .map((p) => (
                <li key={p.slug} className="text-[0.98rem] leading-snug print:text-[9pt]">
                  <span className="font-medium text-fg">{p.name}</span>
                  <span className="text-muted">
                    {p.type ? `, ${p.type}` : ""}
                    {p.metrics?.[0] ? ` · ${p.metrics[0].value} ${p.metrics[0].label.charAt(0).toLowerCase() + p.metrics[0].label.slice(1)}` : ""}
                    {p.status ? ` (${statusLabels[p.status]})` : ""}
                  </span>
                </li>
              ))}
          </ul>
        </Block>

        <Block title="Leadership">
          <Entry title={ieee.org} meta={ieee.roles.map((r) => r.title).join(" · ")}>
            <ul className="list-disc space-y-0.5 pl-4 marker:text-muted">
              <li>Taught web development, AI and STEM to 400+ high school students, 180+ of them from tribal communities.</li>
              <li>IEEE Eu-Reka 2024 finalist (IEEE Pune Section): top 15 of 300+ registered teams.</li>
            </ul>
          </Entry>
          <Entry title={iedc.org} meta={iedc.roles.map((r) => r.title).join(" · ")}>
            <ul className="list-disc space-y-0.5 pl-4 marker:text-muted">
              {iedc.responsibilities.map((r) => (
                <li key={r}>{r}</li>
              ))}
            </ul>
          </Entry>
        </Block>

        <Block title="Speaking">
          <ul className="space-y-1 text-[0.98rem] leading-snug text-fg-2 print:text-[9.5pt]">
            {talks.map((t) => (
              <li key={t.event}>
                <span className="font-medium text-fg">{t.event}</span>, {t.venue}
                {t.topic ? `: "${t.topic}"` : ""}
              </li>
            ))}
          </ul>
        </Block>

        <Block title="Education">
          <Entry title={education.institution} meta={education.duration}>
            <p>
              {education.degree}. {education.university}.
            </p>
          </Entry>
        </Block>

        <Block title="Skills">
          <dl className="space-y-1.5 text-[0.98rem] leading-snug print:text-[9.5pt]">
            {skills.map((g) => (
              <div key={g.title} className="sm:flex sm:gap-3 print:flex print:gap-3">
                <dt className="eyebrow shrink-0 pt-0.5 text-muted sm:w-48 print:w-40 print:text-[8pt]">{g.title}</dt>
                <dd className="text-fg-2">{g.items.map((i) => i.name + (i.learning ? " (learning)" : "")).join(", ")}</dd>
              </div>
            ))}
          </dl>
        </Block>

        <Block title="Achievements">
          <ul className="list-disc space-y-0.5 pl-4 text-[0.98rem] leading-snug text-fg-2 marker:text-muted print:text-[9.5pt]">
            {milestones.map((m) => (
              <li key={m.title}>{m.title}</li>
            ))}
            {certifications
              .filter((c) => c.date)
              .map((c) => (
                <li key={c.name}>
                  {c.name}, {c.issuer} ({formatDate(c.date!)})
                </li>
              ))}
          </ul>
        </Block>
      </div>
    </div>
  );
}
