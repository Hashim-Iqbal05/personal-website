import type { Metadata } from "next";
import { about, exploring } from "@/content/about";
import { site } from "@/content/site";
import { certifications, education, timeline } from "@/content/profile";
import { PageHeader } from "@/components/ui/page-header";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/ui/reveal";
import { Photo } from "@/components/ui/photo";
import { SkillsGrid } from "@/components/skills-grid";
import { Timeline } from "@/components/timeline";
import { BeyondWork } from "@/components/beyond-work";
import { formatDate } from "@/lib/utils";

export const metadata: Metadata = {
  title: "About",
  description:
    "N Hashim Iqbal: Computer Science student at MEA Engineering College and co-founder of Tascbar Outsourcing LLP, based in Kerala, India.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  // Only certificates with something to show (a date, an image or a link).
  const certs = certifications.filter((c) => c.date || c.image || c.credentialUrl);

  return (
    <>
      <PageHeader title="About me" dek={site.intro} />

      {/* Story */}
      <section className="container-page mt-16 sm:mt-20" aria-label="My story">
        <div className="grid gap-10 md:grid-cols-12 lg:gap-16">
          <Reveal className="md:col-span-5 lg:col-span-4">
            <Photo
              image={site.portrait}
              preload
              quality={85}
              sizes="(min-width: 1024px) 30vw, (min-width: 768px) 40vw, 100vw"
              caption={site.location}
              className="max-w-md"
            />
          </Reveal>
          <Reveal delay={0.05} className="md:col-span-7 lg:col-span-7 lg:col-start-6">
            <p className="text-[clamp(1.3rem,2.2vw,1.75rem)] leading-snug tracking-[-0.02em]">{about.belief}</p>
            <div className="mt-6 space-y-5 text-[1.0625rem] leading-relaxed text-fg-2">
              {about.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Currently exploring */}
      <section id="exploring" aria-labelledby="exploring-title" className="container-page mt-24 scroll-mt-24 sm:mt-28">
        <SectionHeading id="exploring-title" title="What I'm looking into" description={`Updated ${formatDate(exploring.updated)}`} />
        <Reveal>
          <ul className="mt-8 border-t border-line">
            {exploring.items.map((item) => (
              <li key={item.title} className="grid gap-1 border-b border-line py-3.5 sm:grid-cols-[18rem_1fr] sm:gap-6">
                <span className="font-medium">{item.title}</span>
                {item.note && <span className="leading-relaxed text-muted">{item.note}</span>}
              </li>
            ))}
          </ul>
        </Reveal>
      </section>

      {/* Education */}
      <section id="education" aria-labelledby="education-title" className="container-page mt-24 scroll-mt-24 sm:mt-28">
        <SectionHeading id="education-title" title="Education" />
        <Reveal className="mt-8 grid gap-10 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-7">
            <h3 className="text-xl font-semibold tracking-[-0.025em]">{education.institution}</h3>
            <p className="mt-1 text-fg-2">{education.degree}</p>
            <p className="mt-1 text-muted">{education.university}</p>
            {education.duration && <p className="mt-1 text-sm tabular-nums text-muted">{education.duration}</p>}
            {education.coursework.length > 0 && (
              <p className="mt-6 leading-relaxed text-fg-2">
                <span className="text-muted">Coursework: </span>
                {education.coursework.join(", ")}
              </p>
            )}
            {education.academicProjects.length > 0 && (
              <ul className="mt-6 grid gap-3">
                {education.academicProjects.map((p) => (
                  <li key={p.name}>
                    <p className="font-medium">{p.name}</p>
                    <p className="text-muted">{p.summary}</p>
                  </li>
                ))}
              </ul>
            )}
          </div>
          <dl className="grid content-start gap-6 lg:col-span-4 lg:col-start-9">
            <div>
              <dt className="text-sm font-medium text-muted">At college</dt>
              <dd className="mt-1.5 leading-relaxed">{education.extracurricular.join(", ")}</dd>
            </div>
            <div>
              <dt className="text-sm font-medium text-muted">Subjects I like</dt>
              <dd className="mt-1.5 leading-relaxed">{education.interests.join(", ")}</dd>
            </div>
          </dl>
        </Reveal>
      </section>

      {/* Skills */}
      <section id="skills" aria-labelledby="skills-title" className="container-page mt-24 scroll-mt-24 sm:mt-28">
        <SectionHeading id="skills-title" title="Skills" />
        <Reveal>
          <SkillsGrid className="mt-8" />
        </Reveal>
      </section>

      {/* Journey */}
      <section id="journey" aria-labelledby="journey-title" className="container-page mt-24 scroll-mt-24 sm:mt-28">
        <SectionHeading id="journey-title" title="So far" />
        <Reveal className="mt-8">
          <Timeline entries={timeline} />
        </Reveal>
      </section>

      {/* Certificates, only once there is something to show */}
      {certs.length > 0 && (
        <section id="achievements" aria-labelledby="achievements-title" className="container-page mt-24 scroll-mt-24 sm:mt-28">
          <SectionHeading id="achievements-title" title="Certificates" />
          <Reveal>
            <ul className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
              {certs.map((c) => (
                <li key={c.name}>
                  {c.image && <Photo image={c.image} className="mb-3" sizes="(min-width: 1024px) 30vw, 100vw" />}
                  <p className="font-medium">{c.name}</p>
                  <p className="text-sm text-muted">
                    {c.issuer}
                    {c.date && ` · ${formatDate(c.date)}`}
                  </p>
                  {c.credentialUrl && (
                    <a href={c.credentialUrl} target="_blank" rel="noopener noreferrer" className="mt-1 inline-block text-sm underline underline-offset-4">
                      View credential
                    </a>
                  )}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>
      )}

      {/* Outside work */}
      <section id="beyond" aria-labelledby="beyond-title" className="container-page mt-24 scroll-mt-24 sm:mt-28">
        <SectionHeading id="beyond-title" title="Outside work" />
        <Reveal className="mt-8">
          <BeyondWork />
        </Reveal>
      </section>
    </>
  );
}
