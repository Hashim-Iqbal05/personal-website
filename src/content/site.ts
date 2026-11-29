import type { ImageAsset } from "./types";
// Imported (not referenced by path) so the URL carries a content hash: replacing the
// file with a new photo of the same name always shows the new one.
import coverPhoto from "../../public/images/cover.png";
import portraitPhoto from "../../public/images/portrait.jpeg";

/**
 * Site-wide identity, contact details and navigation.
 * Edit freely; everything here is shown on the site.
 */

function resolveSiteUrl() {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) return explicit.replace(/\/$/, "");
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercel) return `https://${vercel}`;
  return "http://localhost:3000";
}

export interface Site {
  name: string;
  tagline: string;
  subtitle: string;
  /** Key topics in the sliding band under the hero. */
  topics: string[];
  intro: string;
  description: string;
  url: string;
  location: string;
  email?: string;
  /** Full-screen landscape photograph that opens the homepage. */
  cover: ImageAsset;
  portrait: ImageAsset;
  /** Path to the downloadable résumé inside /public. */
  resumePdf: string;
  socials: {
    linkedin?: string;
    github?: string;
  };
}

export const site: Site = {
  name: "N Hashim Iqbal",
  tagline: "Co-founder and CEO of Tascbar",
  subtitle:
    "I run Tascbar, a forward deployed engineering company in Kerala, and study Computer Science at MEA Engineering College.",
  topics: [
    "Forward Deployed Engineering",
    "Tascbar",
    "Entrepreneurship",
    "Product Development",
    "Artificial Intelligence",
    "GateBuddy",
    "IEEE SIGHT",
    "IEDC MEA",
    "Community",
  ],
  intro:
    "I'm a Computer Science student at MEA Engineering College and the co-founder of Tascbar Outsourcing LLP. I like problems that need engineering and business thinking at the same time.",
  description:
    "Co-founder and CEO of Tascbar, a forward deployed engineering company in Kerala, India. Computer Science student at MEA Engineering College, chair of IEEE SIGHT AG and lead of IEDC MEA.",
  url: resolveSiteUrl(),
  location: "Kerala, India",

  email: "hashim@tascbar.com",

  // The full-screen homepage photo (landscape; 1920×1080 or larger looks sharpest).
  // The hero always keeps room above the head for the navbar. `position`'s first value
  // picks the horizontal focus on narrow (phone) screens: "50%" = centre.
  cover: {
    src: coverPhoto.src,
    width: coverPhoto.width,
    height: coverPhoto.height,
    alt: "N Hashim Iqbal in a navy suit, arms crossed",
    position: "50%",
  },

  // About photo: public/images/portrait.jpeg (replace the file to change it).
  portrait: {
    src: portraitPhoto.src,
    width: portraitPhoto.width,
    height: portraitPhoto.height,
    alt: "N Hashim Iqbal working at the Tascbar booth",
    position: "50% 30%",
  },

  // Generated from /resume. Replace with your own PDF at the same path if you prefer.
  resumePdf: "/N-Hashim-Iqbal-Resume.pdf",

  socials: {
    linkedin: "https://www.linkedin.com/in/n-hashim-iqbal-06796a2b5",
    // TODO: full GitHub profile URL, or remove this line to leave GitHub out.
    github: undefined,
  },
};

export const nav = [
  { label: "About", href: "/about" },
  { label: "Experience", href: "/experience" },
  { label: "Projects", href: "/projects" },
  { label: "Community", href: "/social-impact" },
  { label: "Contact", href: "/contact" },
] as const;
