/**
 * About copy, "Currently exploring" and "Outside work".
 */

export const about = {
  /** One line about what I care about. */
  belief: "I care most about technology that fixes a real problem for someone.",
  paragraphs: [
    "I study Computer Science and Engineering at MEA Engineering College, and in 2025 I co-founded Tascbar Outsourcing LLP.",
    "At Tascbar I work with businesses and our engineers to turn ideas into working software. Most of my time goes into project management, product decisions, operations and client work.",
    "Through college I've been part of IEEE and IEDC, running student initiatives and teaching school students about technology.",
    "Right now I'm most interested in forward deployed engineering and AI, and in problems where the technical side and the business side have to be solved together.",
  ],
  /** Quick facts shown beside the About copy. */
  facts: [
    { label: "Based in", value: "Kerala, India" },
    { label: "Studying", value: "B.Tech in Computer Science and Engineering, MEA Engineering College" },
    { label: "Building", value: "Tascbar and GateBuddy" },
    { label: "Leading", value: "IEEE SIGHT AG and IEDC MEA" },
    { label: "Exploring", value: "Forward deployed engineering and AI" },
  ],
};

/** Edit freely as interests change. */
export const exploring = {
  /** Shown as "Last updated". Format: "YYYY-MM". */
  updated: "2026-11",
  items: [
    { title: "Forward deployed engineering", note: "Working inside a client's problem, from figuring it out to shipping the fix." },
    { title: "AI engineering", note: undefined },
    { title: "AI agents and automation", note: undefined },
    { title: "Software engineering", note: undefined },
    { title: "Building digital products", note: undefined },
  ] as { title: string; note?: string }[],
};

export const beyond = {
  intro:
    "I like to work out in the gym and network with people as much as possible, and I always keep an eye out for life-changing ideas in tech.",
  /** Personal photographs. Or drop them into public/images/impact/gallery/. */
  photos: [] as { src: string; alt: string; caption?: string }[],
};
