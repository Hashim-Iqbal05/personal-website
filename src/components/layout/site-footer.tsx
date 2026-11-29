import Link from "next/link";
import { cacheLife } from "next/cache";
import { nav, site } from "@/content/site";
import { getSocialItems } from "@/components/ui/social-links";
import { BackToTop } from "./back-to-top";

/** Cached so the static shell can include the current year. */
async function CopyrightYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function SiteFooter() {
  const socials = getSocialItems();

  return (
    <footer id="site-footer" className="no-print mt-28 border-t border-line sm:mt-36">
      <div className="container-page grid gap-10 py-12 sm:grid-cols-12">
        <div className="sm:col-span-5">
          <p className="font-semibold tracking-[-0.02em]">{site.name}</p>
          <p className="mt-1 text-sm text-muted">{site.location}</p>
        </div>

        <nav aria-label="Footer" className="sm:col-span-3 sm:col-start-7">
          <ul className="grid gap-1.5 text-[0.9375rem]">
            {[...nav, { label: "Resume", href: "/resume" }].map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="link-underline text-fg-2 transition-colors hover:text-fg">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        {socials.length > 0 && (
          <ul className="grid content-start gap-1.5 text-[0.9375rem] sm:col-span-3">
            {socials.map(({ key, label, href }) => (
              <li key={key}>
                <a
                  href={href}
                  {...(href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                  className="link-underline text-fg-2 transition-colors hover:text-fg"
                >
                  {key === "email" ? href.replace(/^mailto:/, "") : label}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="container-page">
        <div className="flex items-center justify-between gap-4 border-t border-line py-5 text-sm text-muted">
          <p>
            © <CopyrightYear /> {site.name}
          </p>
          <BackToTop />
        </div>
      </div>
    </footer>
  );
}
