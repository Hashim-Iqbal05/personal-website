import type { ImageAsset, Initiative, Talk } from "./types";

/**
 * IEEE, IEDC and talks. Kept short on purpose.
 *
 * Photos load automatically from public/images/impact/<slug>/ (sorted by file name).
 * A stock stand-in named "illustrative-…" is marked as such.
 */

/** Headline numbers for the community section. */
export const impactStats = [
  { value: "400+", label: "High school students taught" },
  { value: "180+", label: "Of them from tribal communities" },
  { value: "Top 15", label: "Out of 300+ teams at IEEE Eu-Reka 2024" },
  { value: "60", label: "People on the IEDC execom I lead" },
];

export const ieee = {
  org: "IEEE MEA Student Branch",
  roles: [
    { title: "Chairperson, IEEE SIGHT AG", current: true, since: "Mar 2025" },
    { title: "Secretary, IEEE SIGHT", current: false, since: "Mar 2024" },
    { title: "Student volunteer", current: false, since: "Sep 2023" },
  ],
  intro:
    "Through IEEE SIGHT I've taught more than 400 high school students, over 180 of them from tribal communities. The sessions covered web development, AI, basic engineering and science, including Foldscope microscope workshops.",
  responsibilities: [
    "Run outreach and humanitarian technology projects",
    "Organise workshops and digital literacy sessions",
    "Lead the volunteer teams that run them",
  ],
  initiatives: [
    {
      slug: "eu-reka-2024",
      name: "Eu-Reka 2024",
      label: "Finalist, top 15 of 300+ teams",
      date: "2024",
      place: "IEEE Pune Section, final in Pune",
      summary:
        "Our team made the final of Eu-Reka 2024, run by IEEE Pune Section, and finished in the top 15 out of 300+ teams. The entry was our education outreach work with 180+ students in tribal communities in Attappadi, Kerala.",
      details: ["The project encouraged students to stay in school and go on to higher education."],
      metrics: [
        { value: "Top 15", label: "of 300+ registered teams" },
        { value: "180+", label: "tribal students reached" },
      ],
      highlight: "Finalist",
    },
    {
      slug: "techspecto-3",
      name: "Techspecto 3.0",
      label: "STEM session",
      date: "2025-09",
      place: "NIHSS Nellikkunnu",
      summary: "The third Techspecto STEM session, held at NIHSS Nellikkunnu.",
    },
    {
      slug: "techspecto-2",
      name: "Techspecto 2.0",
      label: "STEM session",
      date: "2024-08-31",
      place: "AUPS Kuruva",
      summary: "A Foldscope workshop for Class 7 students. Foldscopes are paper microscopes, a cheap way to try real science.",
    },
    {
      slug: "smartage",
      name: "SmartAge",
      label: "Digital literacy",
      summary: "Helping older staff on our campus get comfortable with smartphones and everyday apps.",
    },
    {
      slug: "educational-outreach",
      name: "School sessions",
      label: "Outreach",
      summary: "Sessions on web development, AI and basic engineering for high school students.",
      items: ["Al Huda English Medium School", "Vidyanagar Public School", "Schools in tribal communities in Attappadi"],
    },
    {
      slug: "technical-events",
      name: "Tech events",
      label: "Student events",
      summary: "Planning and running technical events for students.",
      items: ["Xtrinia 6.0", "Milen 7.0", "VIBGYOR", "Execom training", "Coding workshops", "Awareness programmes"],
    },
  ] as Initiative[],
  /** General event photographs. */
  gallery: [] as ImageAsset[],
  /** Certificates from IEEE activities. */
  certificates: [] as ImageAsset[],
};

export const iedc = {
  org: "IEDC MEA",
  shortName: "IEDC MEA",
  roles: [
    { title: "Student Lead", current: true, since: "2026" },
    { title: "Assistant Technical Officer", current: false, since: undefined as string | undefined },
  ],
  intro: "IEDC is the innovation and entrepreneurship cell at my college.",
  responsibilities: [
    "I lead IEDC MEA and its 60-member execom, and we run events through the year.",
    "I've mentored two student startups.",
    "I give talks and keep pushing students to try building something of their own.",
  ],
  /** Programmes and milestones. */
  programmes: [] as { name: string; date?: string; summary: string }[],
  gallery: [] as ImageAsset[],
};

export const talks: Talk[] = [
  {
    event: "IEDC inauguration",
    venue: "SNGS College, Pattambi",
    summary: "What it's like to start a company as a student, and how Tascbar began while I was still doing my degree.",
  },
  {
    event: "Student orientation",
    venue: "MEA Engineering College",
    topic: "Turning Ideas into Impact",
    summary: "Entrepreneurship, taking the first step, and getting an idea to the point where it does something.",
  },
  {
    event: "IEEE execom training",
    venue: "IEEE MEA Student Branch",
    summary: "Public speaking and group activities for new student leaders.",
  },
];
