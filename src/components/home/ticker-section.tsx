import { Asterisk } from "lucide-react";
import { site } from "@/content/site";

/**
 * A tilted band under the hero with the key topics sliding past. Pure CSS: the
 * list is rendered twice and the track moves by half its width, so it loops
 * without a seam. Stops for reduced motion (globals.css).
 */
export function TickerSection() {
  const copy = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {site.topics.map((topic) => (
        <li
          key={topic}
          className="flex items-center gap-6 whitespace-nowrap pr-6 text-[clamp(1.5rem,3.2vw,2.5rem)] font-semibold tracking-[-0.035em]"
        >
          {topic}
          <Asterisk aria-hidden className="size-[0.8em]" strokeWidth={2.5} />
        </li>
      ))}
    </ul>
  );

  return (
    <section aria-label="Topics" className="relative overflow-hidden py-12 sm:py-16">
      <div className="-mx-4 -rotate-2 bg-brand py-4 text-on-brand sm:py-5">
        <div className="marquee-track flex w-max hover:[animation-play-state:paused]">
          {copy(false)}
          {copy(true)}
        </div>
      </div>
    </section>
  );
}
