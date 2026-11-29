/**
 * Shared content types.
 *
 * Convention used across every content file:
 *   - A field left `undefined` is treated as "not yet confirmed".
 *   - Unconfirmed fields are hidden on the live site and shown as dashed
 *     "To confirm" markers while running `npm run dev`.
 *   - Never fill a field with a guess. Leave it out until it is verified.
 */

export interface ImageAsset {
  /** Path inside /public, e.g. "/images/projects/nazrapack/home.jpg" */
  src: string;
  alt: string;
  caption?: string;
  /** Intrinsic size; required for remote images, optional for local ones. */
  width?: number;
  height?: number;
  /** A stock photo standing in for the real thing — shown with an "Illustrative" tag. */
  illustrative?: boolean;
  /**
   * Which part of the photo to keep when it is cropped (CSS object-position),
   * e.g. "50% 30%" keeps the upper middle. Defaults to the centre.
   */
  position?: string;
}

export interface LinkItem {
  label: string;
  href: string;
}

/** "live" = launched and in use by real users; "pre-launch" = built or being built, not yet released. */
export type ProjectStatus = "live" | "pre-launch" | "completed" | "ongoing" | "planned" | "proposed";

/** A titled block of text inside a case study. `**bold**` is supported in all text. */
export interface CaseStudySection {
  title: string;
  body: string[];
  list?: string[];
  /** Labelled lists in a grid, e.g. modules: [{ label: "Academic Management", items: [...] }]. */
  groups?: { label: string; description?: string; items: string[] }[];
  /** Numbered steps or phases: [{ title: "Phase 1 — MVP", text: "…" }]. */
  steps?: { title: string; text: string }[];
  /** Paragraphs shown after the list. */
  closing?: string[];
}

/** "Before vs after" approaches, drawn as two flows. */
export interface Comparison {
  before: { label: string; steps: { title: string; note?: string }[] };
  after: { label: string; steps: { title: string; note?: string }[] };
}

/** A three-tier platform diagram: a control layer, a shared core, and the tenants on top of it. */
export interface ArchitectureDiagram {
  top: { title: string; note?: string };
  core: { title: string; note?: string };
  tenants: { label: string; items: string[] }[];
  caption?: string;
}

export type ProjectCategory =
  | "websites"
  | "web-apps"
  | "mobile-apps"
  | "digital-products"
  | "ai-automation"
  | "personal";

/**
 * "team"     — delivered by a team I managed or coordinated.
 * "personal" — designed and built by me.
 */
export type ContributionType = "team" | "personal";

export interface Project {
  slug: string;
  name: string;
  /** Short descriptor shown with the name, e.g. "Food Delivery App". */
  type?: string;
  categories: ProjectCategory[];
  /** Verified status only. Leave undefined until confirmed. */
  status?: ProjectStatus;
  client?: string;
  /** Company it was delivered through, e.g. "Tascbar". */
  company?: string;
  /** e.g. "In-house Product" or "Product Consulting". */
  projectKind?: string;
  /** What the engagement covered, e.g. ["Requirement Analysis", "MVP Planning"]. */
  services?: string[];
  year?: string;
  role: string;
  contribution: ContributionType;
  /** Case-study headline, e.g. "Turning 15,000 scanned pages into 540,000 exam questions". */
  headline?: string;
  /** One- or two-sentence summary, used on cards, in link previews and at the top of the case study. */
  overview?: string;
  /** Free-form tags shown on the case study, e.g. ["EdTech", "Artificial Intelligence"]. */
  tags?: string[];
  /** The longer project overview, in paragraphs. */
  background?: string[];
  /** The challenge: opening paragraph(s), the challenges as a list, and a closing note. */
  problem?: string | string[];
  challenges?: string[];
  challengesNote?: string;
  /** The solution: chapter title (default "The solution"), paragraphs, optional diagrams and titled sub-sections. */
  solutionTitle?: string;
  solution?: string[];
  comparison?: Comparison;
  architecture?: ArchitectureDiagram;
  solutionSections?: CaseStudySection[];
  /** Extra chapters (e.g. business model). Placed after the solution, or after technology. */
  sections?: (CaseStudySection & { placement?: "after-technology" })[];
  /** Short feature bullets for product spotlights (not repeated in the case study). */
  highlights?: string[];
  scope?: string[];
  /** Specific things I did on this project — avoid generic PM duties. */
  myContribution?: string[];
  /** Technology, grouped: [{ label: "Backend", items: ["NestJS", "Prisma"] }]. */
  stack?: { label: string; items: string[] }[];
  /** Chapter title (default "Technology"), intro paragraphs, and a label above the stack. */
  stackTitle?: string;
  stackIntro?: string[];
  stackLabel?: string;
  deliverables?: string[];
  /** Results: a summary sentence, headline numbers, and further outcomes. Verified only. */
  resultsSummary?: string;
  metrics?: { value: string; label: string }[];
  results?: string[];
  /** What's planned next. */
  future?: string | string[];
  /** Key takeaway, in paragraphs. */
  takeaway?: string[];
  images?: ImageAsset[];
  /** File in public/images/projects/<slug>/ to use as the cover (default: the first by name). */
  coverImage?: string;
  links?: { live?: string; repo?: string };
  /** Shown in "Selected work" on the homepage. */
  featured?: boolean;
  /** Internal note, shown only while developing. */
  note?: string;
  /** Drafts are visible in development and hidden on the live site. */
  draft?: boolean;
}

export type TimelineKind = "academic" | "entrepreneurship" | "professional" | "leadership";

export interface TimelineEntry {
  /** "2025-04", "2024-08-31", "2024", or "Now". Undefined = date to confirm. */
  date?: string;
  title: string;
  description?: string;
  kind: TimelineKind;
  href?: string;
}

export interface SkillGroup {
  title: string;
  items: { name: string; /** true = currently learning, not yet practical experience */ learning?: boolean }[];
}

export interface Certification {
  name: string;
  issuer: string;
  date?: string;
  image?: ImageAsset;
  credentialUrl?: string;
}

export interface Initiative {
  slug: string;
  name: string;
  label: string;
  date?: string;
  place?: string;
  summary: string;
  details?: string[];
  highlight?: string;
  items?: string[];
  myContribution?: string;
  metrics?: { value: string; label: string }[];
  images?: ImageAsset[];
}

export interface Talk {
  event: string;
  venue: string;
  topic?: string;
  date?: string;
  summary: string;
  images?: ImageAsset[];
  recordingUrl?: string;
}
