import type { Metadata } from "next";
import { site } from "@/content/site";
import { PageHeader } from "@/components/ui/page-header";
import { SocialLinks } from "@/components/ui/social-links";
import { ButtonLink } from "@/components/ui/button-link";
import { CopyButton } from "@/components/copy-button";

export const metadata: Metadata = {
  title: "Contact",
  description: "How to reach N Hashim Iqbal: email, LinkedIn and resume.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHeader
        title="Contact"
        dek="Email is the easiest way to reach me, whether it's about work, a project, a talk or just to say hello."
      />

      <section className="container-page mt-14 sm:mt-16">
        {site.email && (
          <div>
            <a
              href={`mailto:${site.email}`}
              className="block break-all text-[clamp(1.9rem,5.5vw,4rem)] font-semibold leading-tight tracking-[-0.04em] underline decoration-line-strong decoration-2 underline-offset-[0.18em] transition-colors hover:decoration-fg"
            >
              {site.email}
            </a>
            <div className="mt-6 flex flex-wrap gap-2.5">
              <ButtonLink href={`mailto:${site.email}`}>Send an email</ButtonLink>
              <CopyButton value={site.email} label="Copy address" />
            </div>
          </div>
        )}

        <div className="mt-16 grid gap-12 md:grid-cols-2">
          <div>
            <h2 className="text-sm font-medium text-muted">Elsewhere</h2>
            <SocialLinks variant="list" exclude={["email"]} className="mt-3" />
          </div>
          <div>
            <h2 className="text-sm font-medium text-muted">Resume</h2>
            <div className="mt-3 flex flex-wrap gap-2.5">
              <ButtonLink href={site.resumePdf} variant="outline" icon="download" download>
                Download PDF
              </ButtonLink>
              <ButtonLink href="/resume" variant="outline">
                View online
              </ButtonLink>
            </div>
            <p className="mt-6 text-muted">Based in {site.location}.</p>
          </div>
        </div>
      </section>
    </>
  );
}
