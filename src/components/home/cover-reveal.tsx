"use client";

import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useRef, type ReactNode } from "react";
import type { ImageAsset } from "@/content/types";

type Range = [number, number];

/**
 * The scroll timeline, as fractions of the pinned distance (0 = photo alone,
 * 1 = the cover is about to scroll away). The last stretch is a pause, so the
 * finished cover can be read before it leaves.
 */
const TIMELINE = {
  cue: [0, 0.06],
  frame: [0, 0.3],
  scrim: [0.02, 0.32],
  name: [0.1, 0.44],
  lead: [0.38, 0.56],
  details: [0.5, 0.78],
} satisfies Record<string, Range>;

/** Point in the timeline that counts as "fully revealed" (used for keyboard focus). */
const REVEALED = 0.82;

/**
 * Homepage cover: a full-screen photograph that stays pinned while it settles
 * into a rounded frame and the name and introduction are revealed over it.
 *
 * Every animated element carries `data-reveal`, so without JavaScript (see the
 * <noscript> rule in the root layout) or with reduced motion (globals.css) the
 * finished cover is shown straight away.
 */
export function CoverReveal({
  image,
  name,
  lead,
  details,
}: {
  image: ImageAsset;
  name: string;
  /** Revealed below the name, on the left. */
  lead: ReactNode;
  /** Revealed one after another on the right: buttons, links. */
  details: ReactNode[];
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });
  // A light spring turns stepped mouse-wheel scrolling into smooth movement.
  const progress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 32,
    mass: 0.35,
    restDelta: 0.0005,
  });

  const inset = useTransform(progress, TIMELINE.frame, [0, 12]);
  const radius = useTransform(progress, TIMELINE.frame, [0, 16]);
  const clipPath = useMotionTemplate`inset(${inset}px round ${radius}px)`;
  const photoScale = useTransform(progress, [0, 1], [1.08, 1]);
  const scrimOpacity = useTransform(progress, TIMELINE.scrim, [0, 1]);
  const cueOpacity = useTransform(progress, TIMELINE.cue, [1, 0]);

  // Tabbing into the cover before it's revealed would focus invisible links:
  // jump the page to the point where everything is visible instead.
  function revealForFocus() {
    const track = trackRef.current;
    if (!track || scrollYProgress.get() >= REVEALED) return;
    const start = track.getBoundingClientRect().top + window.scrollY;
    const end = start + track.offsetHeight - window.innerHeight;
    if (end - start < 1) return; // not pinned (reduced motion)
    window.scrollTo({
      top: start + REVEALED * (end - start),
      behavior: "instant",
    });
  }

  return (
    <section aria-labelledby="hero-title" className="cover">
      <div ref={trackRef} className="cover-track">
        <div
          className="cover-stage overflow-hidden bg-bg"
          onFocusCapture={revealForFocus}
        >
          <div className="on-photo absolute inset-0">
            {/* Photograph, settling into a rounded frame */}
            <motion.div
              data-reveal
              className="absolute inset-0 overflow-hidden bg-[#0b0b0d]"
              style={{ clipPath }}
            >
              {/* The photo's top edge (its background), stretched and blurred, fills the headroom above it… */}
              <Image
                src={image.src}
                alt=""
                aria-hidden
                fill
                sizes="96px"
                className="origin-top scale-x-110 scale-y-[8] object-cover blur-2xl"
                style={{ objectPosition: "50% 0%" }}
              />
              {/* …and the photo itself starts below the navbar, its top edge fading in,
                so the head never sits under the navigation. It is never cropped from
                the top, and the opening zoom grows downwards from the top edge. */}
              <motion.div
                data-reveal
                className="absolute inset-x-0 bottom-0 top-[5.5rem] origin-top will-change-transform [mask-image:linear-gradient(to_bottom,transparent,#000_12%)] sm:top-24"
                style={{ scale: photoScale }}
              >
                <Image
                  src={image.src}
                  alt={image.alt}
                  fill
                  preload
                  quality={85}
                  sizes={coverSizes(image)}
                  className="object-cover"
                  style={{
                    objectPosition: `${(image.position ?? "50%").split(" ")[0]} 0%`,
                  }}
                />
              </motion.div>

              {/* Always-on edge shading, so the header and scroll cue stay legible on bright photos. */}
              <div
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_bottom,rgb(0_0_0/0.5),transparent_22%,transparent_70%,rgb(0_0_0/0.55))]"
              />
              {/* Darkens as the text arrives. */}
              <motion.div
                data-reveal
                aria-hidden
                className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top,rgb(5_5_7/0.95)_0%,rgb(5_5_7/0.72)_38%,rgb(5_5_7/0.35)_70%,rgb(5_5_7/0.3)_100%)]"
                style={{ opacity: scrimOpacity }}
              />
            </motion.div>

            <div className="container-page relative flex h-full flex-col pb-9 pt-24 sm:pb-12 sm:pt-28">
              <div className="mt-auto">
                <Masthead
                  name={name}
                  progress={progress}
                  range={TIMELINE.name}
                />

                <div className="mt-5 grid grid-cols-12 items-end gap-x-6 gap-y-6 sm:mt-8">
                  <Rise
                    progress={progress}
                    range={TIMELINE.lead}
                    y={14}
                    className="col-span-12 md:col-span-7 lg:col-span-6"
                  >
                    {lead}
                  </Rise>

                  <div className="col-span-12 md:col-span-5 md:justify-self-end lg:col-start-8">
                    {details.map((item, i) => (
                      <Rise
                        key={i}
                        progress={progress}
                        range={stagger(
                          TIMELINE.details,
                          i,
                          details.length,
                          0.1,
                        )}
                        interactive
                      >
                        {item}
                      </Rise>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Scroll cue, the only thing on the photo at first. */}
            <motion.div
              data-cue
              aria-hidden
              className="pointer-events-none absolute inset-x-0 bottom-7 flex justify-center"
              style={{ opacity: cueOpacity }}
            >
              <span className="text-sm text-muted">Scroll</span>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * The photo fills the screen with object-fit: cover. On screens narrower than the
 * photo's shape (phones, most laptops) it is scaled by height, so it is displayed
 * wider than the viewport. Tell the browser, or it downloads a blurry, too-small file.
 */
function coverSizes(image: ImageAsset) {
  const ratio =
    image.width && image.height ? image.width / image.height : 16 / 9;
  return `(max-aspect-ratio: ${image.width ?? 16}/${image.height ?? 9}) ${Math.ceil(ratio * 100)}vh, 100vw`;
}

/** Splits `range` so `count` items start one after another, each taking `duration`. */
function stagger(
  range: Range,
  index: number,
  count: number,
  duration: number,
): Range {
  const [from, to] = range;
  const step = count > 1 ? (to - from - duration) / (count - 1) : 0;
  const start = from + index * step;
  return [start, start + duration];
}

/** Fades and lifts its content over `range`. */
function Rise({
  progress,
  range,
  y = 20,
  interactive = false,
  className,
  children,
}: {
  progress: MotionValue<number>;
  range: Range;
  y?: number;
  /** Ignore clicks until mostly visible, so hidden links can't be hit by accident. */
  interactive?: boolean;
  className?: string;
  children: ReactNode;
}) {
  const opacity = useTransform(progress, range, [0, 1]);
  const translateY = useTransform(progress, range, [y, 0]);
  const clickableFrom = range[0] + (range[1] - range[0]) * 0.6;
  const pointerEvents = useTransform(progress, (v): "auto" | "none" =>
    v >= clickableFrom ? "auto" : "none",
  );

  return (
    <motion.div
      data-reveal
      className={className}
      style={
        interactive
          ? { opacity, y: translateY, pointerEvents }
          : { opacity, y: translateY }
      }
    >
      {children}
    </motion.div>
  );
}

/** The name, set large; each word rises into place. */
function Masthead({
  name,
  progress,
  range,
}: {
  name: string;
  progress: MotionValue<number>;
  range: Range;
}) {
  // Keep a leading initial with the word after it ("N Hashim" / "Iqbal" on phones).
  const words = name.replace(/^(\S{1,2}) /, "$1 ").split(" ");

  return (
    <h1
      id="hero-title"
      className="text-[17vw] font-semibold leading-[0.9] tracking-[-0.055em] sm:whitespace-nowrap sm:text-[length:min(13vw,26svh)] min-[80rem]:text-[length:min(11.5rem,26svh)]"
    >
      <span className="sr-only">{name}</span>
      <span aria-hidden>
        {words.map((word, i) => (
          <span key={i}>
            {i > 0 && " "}
            <Word
              progress={progress}
              range={stagger(range, i, words.length, 0.2)}
            >
              {word}
            </Word>
          </span>
        ))}
      </span>
    </h1>
  );
}

function Word({
  progress,
  range,
  children,
}: {
  progress: MotionValue<number>;
  range: Range;
  children: string;
}) {
  const y = useTransform(progress, range, ["0.3em", "0em"]);
  const opacity = useTransform(
    progress,
    [range[0], range[0] + (range[1] - range[0]) * 0.6],
    [0, 1],
  );
  return (
    <motion.span
      data-reveal
      className="inline-block whitespace-nowrap"
      style={{ y, opacity }}
    >
      {children}
    </motion.span>
  );
}
