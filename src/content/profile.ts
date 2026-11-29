import type { Certification, SkillGroup, TimelineEntry } from "./types";

/**
 * Skills, education, achievements and the journey timeline.
 */

/**
 * Only list what you've worked with or studied.
 * Mark an item `learning: true` if you're still learning it.
 */
export const skills: SkillGroup[] = [
  {
    title: "Languages",
    items: [{ name: "Python" }, { name: "JavaScript" }, { name: "C" }, { name: "Java" }, { name: "HTML and CSS" }],
  },
  {
    title: "Technical",
    items: [
      { name: "Web development" },
      { name: "Responsive design" },
      { name: "Databases" },
      { name: "API integration" },
      { name: "AI basics" },
      { name: "Workflow automation" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git and GitHub" },
      { name: "Figma" },
      { name: "n8n" },
      { name: "Notion" },
      { name: "AI coding tools" },
    ],
  },
  {
    title: "Project and product",
    items: [
      { name: "Requirements analysis" },
      { name: "Software delivery" },
      { name: "Product strategy" },
      { name: "Managing teams" },
      { name: "Client communication" },
    ],
  },
  {
    title: "Business and leadership",
    items: [
      { name: "Entrepreneurship" },
      { name: "Business development" },
      { name: "Planning" },
      { name: "Public speaking" },
      { name: "Community leadership" },
    ],
  },
];

export const education = {
  institution: "MEA Engineering College",
  degree: "Bachelor of Technology in Computer Science and Engineering",
  university: "APJ Abdul Kalam Technological University (KTU), Kerala, India",
  duration: "2023 to 2027" as string | undefined,
  // TODO: relevant coursework
  coursework: [] as string[],
  // TODO: academic projects
  academicProjects: [] as { name: string; summary: string; href?: string }[],
  extracurricular: ["IEEE SIGHT AG at the IEEE MEA Student Branch", "IEDC MEA"],
  interests: [
    "Artificial Intelligence",
    "Software Engineering",
    "Data Structures and Algorithms",
    "Computer Networks",
    "Database Management Systems",
    "Web Technologies",
  ],
};

/** Featured milestones link to where each one is covered in detail. */
export const milestones = [
  { title: "IEEE Eu-Reka 2024 finalist, top 15 of 300+ teams", year: "2024", href: "/social-impact#eu-reka-2024" },
  { title: "Co-founded Tascbar Outsourcing LLP", year: "2025", href: "/experience#tascbar" },
  { title: "Grew Tascbar to ₹25 lakh+ in net revenue, 16+ clients and 30+ projects", href: "/experience#tascbar" },
  { title: "Taught 400+ high school students, 180+ of them from tribal communities", href: "/social-impact#ieee" },
  { title: "Leading IEDC MEA and its 60-member execom", year: "2026", href: "/social-impact#iedc" },
  { title: "Web development internship at Tefora Software Solutions", year: "2024", href: "/experience#tefora" },
] as { title: string; year?: string; href: string }[];

/** Certifications: name, issuer, date, preview image and credential link. */
export const certifications: Certification[] = [
  {
    name: "Web Development Internship",
    issuer: "Tefora Software Solutions",
    // TODO: date and certificate image (/public/images/certificates/tefora.jpg)
    date: undefined,
    image: undefined,
  },
];

/**
 * The journey, in chronological order. Dates are easy to edit:
 * "YYYY", "YYYY-MM", "YYYY-MM-DD" or "Now". Leave undefined until confirmed.
 */
export const timeline: TimelineEntry[] = [
  { date: "2023", kind: "academic", title: "Started my B.Tech in Computer Science", description: "MEA Engineering College, under KTU." },
  { date: "2023-09", kind: "leadership", title: "Joined IEEE", description: "As a student volunteer at the IEEE MEA Student Branch." },
  { date: "2023", kind: "entrepreneurship", title: "Joined IEDC MEA", description: "The college’s innovation and entrepreneurship cell.", href: "/social-impact#iedc" },
  { date: "2024-03", kind: "leadership", title: "Became Secretary of IEEE SIGHT", href: "/social-impact#ieee" },
  { date: "2024-06", kind: "professional", title: "Finished a web development internship", description: "May to June 2024 at Tefora Software Solutions.", href: "/experience#tefora" },
  { date: "2024", kind: "leadership", title: "IEEE Eu-Reka 2024 finalist", description: "Top 15 out of 300+ teams, final in Pune.", href: "/social-impact#eu-reka-2024" },
  { date: "2025-03", kind: "leadership", title: "Became Chairperson of IEEE SIGHT AG", href: "/social-impact#ieee" },
  { date: "2025-04", kind: "entrepreneurship", title: "Co-founded Tascbar Outsourcing LLP", description: "A forward deployed engineering company.", href: "/experience#tascbar" },
  { date: "2026", kind: "leadership", title: "Became Student Lead at IEDC MEA", description: "Leading a 60-member execom.", href: "/social-impact#iedc" },
  { date: "2026-09", kind: "entrepreneurship", title: "Started building GateBuddy", href: "/projects/gatebuddy" },
  { date: "Now", kind: "academic", title: "Learning more about AI and forward deployed engineering", href: "/about#exploring" },
];

export const timelineKindLabels: Record<TimelineEntry["kind"], string> = {
  academic: "Learning",
  entrepreneurship: "Entrepreneurship",
  professional: "Professional",
  leadership: "Leadership",
};
