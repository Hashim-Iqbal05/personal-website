import type { Metadata } from "next";
import Link from "next/link";
import { nav } from "@/content/site";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section className="container-page pt-32 sm:pt-40">
      <p className="text-muted">404</p>
      <h1 className="mt-2 text-[clamp(2.5rem,6vw,4.5rem)] font-semibold leading-[1.02] tracking-[-0.045em]">
        This page doesn&rsquo;t exist.
      </h1>
      <p className="mt-5 max-w-lg text-lg text-fg-2">The link may be old, or the page may have moved.</p>
      <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2">
        <li>
          <Link href="/" className="underline underline-offset-4">
            Home
          </Link>
        </li>
        {nav.map((item) => (
          <li key={item.href}>
            <Link href={item.href} className="underline underline-offset-4">
              {item.label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
