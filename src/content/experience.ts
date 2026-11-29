import type { ImageAsset, LinkItem } from "./types";

/**
 * Work experience: Tascbar and the Tefora internship.
 */

export const tascbar = {
  company: "Tascbar Outsourcing LLP",
  shortName: "Tascbar",
  role: "Co-founder & CEO",
  start: "2025-04",
  end: "Present",
  location: "Kerala, India",
  website: "https://tascbar.com" as string | undefined,
  logo: { src: "/images/tascbar/logo.png", alt: "Tascbar", width: 962, height: 392 } as ImageAsset | undefined,
  description:
    "Tascbar is a forward deployed engineering company in Kerala. We work inside a client's business to work out what they need, then build and deploy the software and stay responsible for it.",
  responsibilities: [
    "Business strategy, finding clients and running the company",
    "Turning business problems into software we can build",
    "Delivery, from the first requirements to deployment",
    "Leading the team and looking after clients",
  ],
  areas: ["Websites and web apps", "Mobile apps", "AI and automation", "Digital products", "Enterprise software"],

  /** Company numbers so far. Update as they grow. */
  stats: [
    { value: "₹25L+", label: "Net revenue so far" },
    { value: "16+", label: "Clients" },
    { value: "30+", label: "Projects" },
    { value: "32+", label: "People on the team" },
  ],

  /** How the team is set up. */
  team: {
    inHouse: 7,
    network: "25+",
    summary:
      "Seven of us work in-house. For each project we also bring in people from a network of 25+ developers and designers, so we can match the team to the job.",
  },

  /** Why only some projects are listed publicly. */
  confidentiality: "A lot of our work is B2B and white-labelled under clients' brands, so I can only show part of it.",

  /** Team photographs. Or drop them into public/images/tascbar/team/. */
  teamPhotos: [] as ImageAsset[],

  /** The venture story, in my own words. Empty parts are not shown. */
  journey: {
    model: undefined as string | undefined,
    team: undefined as string | undefined,
    clients: undefined as string | undefined,
    challenges: undefined as string[] | undefined,
    lessons: undefined as string[] | undefined,
  },

  /** Dated milestones. Format "YYYY-MM" or "YYYY". */
  milestones: [{ date: "2025-04", title: "Co-founded Tascbar Outsourcing LLP in Kerala" }] as { date?: string; title: string }[],
};

export const tefora = {
  company: "Tefora Software Solutions",
  role: "Web Development Intern",
  duration: "One month",
  /** "YYYY-MM" */
  start: "2024-05",
  end: "2024-06",
  responsibilities: [
    "Built responsive web pages with HTML, CSS and JavaScript.",
    "Got hands-on experience building and deploying websites.",
  ],
  /** Certificate scan, e.g. /images/certificates/tefora.jpg */
  certificate: undefined as ImageAsset | undefined,
  workSamples: [] as LinkItem[],
};
