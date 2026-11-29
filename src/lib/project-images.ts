import fs from "node:fs";
import path from "node:path";
import type { ImageAsset, Project } from "@/content/types";

/**
 * Project screenshots are picked up automatically from
 *   public/images/projects/<slug>/
 * sorted by file name (1.png, 2.png, … or any names). The first one is the cover.
 * Read at render time, so new files show up on refresh in development and are
 * baked in at build time for the live site. Server-only (uses the file system).
 */

const PUBLIC_IMAGES = path.join(process.cwd(), "public", "images");
const IMAGE = /\.(jpe?g|png|webp|avif|gif)$/i;

/** Reads pixel dimensions from the file header (PNG, JPEG, WebP, GIF) without extra dependencies. */
function readSize(file: string): { width: number; height: number } | undefined {
  try {
    const b = fs.readFileSync(file);

    if (b.length > 24 && b.readUInt32BE(0) === 0x89504e47) {
      return { width: b.readUInt32BE(16), height: b.readUInt32BE(20) };
    }
    if (b.toString("ascii", 0, 3) === "GIF") {
      return { width: b.readUInt16LE(6), height: b.readUInt16LE(8) };
    }
    if (b.toString("ascii", 0, 4) === "RIFF" && b.toString("ascii", 8, 12) === "WEBP") {
      const chunk = b.toString("ascii", 12, 16);
      if (chunk === "VP8X") return { width: 1 + b.readUIntLE(24, 3), height: 1 + b.readUIntLE(27, 3) };
      if (chunk === "VP8 ") return { width: b.readUInt16LE(26) & 0x3fff, height: b.readUInt16LE(28) & 0x3fff };
      if (chunk === "VP8L") {
        const bits = b.readUInt32LE(21);
        return { width: (bits & 0x3fff) + 1, height: ((bits >> 14) & 0x3fff) + 1 };
      }
    }
    if (b[0] === 0xff && b[1] === 0xd8) {
      let i = 2;
      while (i + 9 < b.length) {
        if (b[i] !== 0xff) {
          i++;
          continue;
        }
        const marker = b[i + 1];
        if (marker >= 0xc0 && marker <= 0xcf && marker !== 0xc4 && marker !== 0xc8 && marker !== 0xcc) {
          return { height: b.readUInt16BE(i + 5), width: b.readUInt16BE(i + 7) };
        }
        i += 2 + b.readUInt16BE(i + 2);
      }
    }
  } catch {
    /* unreadable: treat as unknown size */
  }
  return undefined;
}

/**
 * Reading a file's contents counts as non-deterministic work while Next.js prerenders
 * (Node checks the clock internally), so the measurement is cached — keyed by path
 * and modification time, so a replaced image is measured again.
 */
async function cachedSize(file: string, modified: number) {
  "use cache";
  void modified;
  return readSize(file) ?? null;
}

/**
 * Images in public/images/<base>/<slug>/, sorted by file name. Files named
 * "illustrative…" are stock stand-ins and get a "Stock photo" tag.
 */
export async function folderImages(slug: string, name: string, base = "projects"): Promise<ImageAsset[]> {
  const dir = path.join(PUBLIC_IMAGES, base, slug);
  let files: string[];
  try {
    files = fs.readdirSync(dir).filter((f) => IMAGE.test(f));
  } catch {
    return [];
  }
  files.sort((a, b) => a.localeCompare(b, undefined, { numeric: true, sensitivity: "base" }));
  return Promise.all(
    files.map(async (file, i) => {
      const full = path.join(dir, file);
      const size = await cachedSize(full, fs.statSync(full).mtimeMs);
      return {
        src: `/images/${base}/${slug}/${encodeURIComponent(file)}`,
        alt: /^illustrative/i.test(file) ? `Stock photo, ${name}` : `${name}, ${base === "projects" ? "screenshot" : "photo"} ${i + 1}`,
        ...(/^illustrative/i.test(file) ? { illustrative: true } : {}),
        ...(size ?? {}),
      };
    }),
  );
}

/** A project's images: listed in projects.ts if set there, otherwise from its folder. */
export async function projectImages(project: Project): Promise<ImageAsset[]> {
  if (project.images && project.images.length > 0) return project.images;
  const images = await folderImages(project.slug, project.name);
  if (!project.coverImage) return images;
  const cover = images.find((img) => decodeURIComponent(img.src).endsWith(`/${project.coverImage}`));
  return cover ? [cover, ...images.filter((img) => img !== cover)] : images;
}

/** Photos for a community initiative, from public/images/impact/<slug>/. */
export function impactImages(slug: string, name: string, listed?: ImageAsset[]): Promise<ImageAsset[]> {
  return listed && listed.length > 0 ? Promise.resolve(listed) : folderImages(slug, name, "impact");
}

/** Tascbar team photos, from public/images/tascbar/team/. */
export function teamImages(listed?: ImageAsset[]): Promise<ImageAsset[]> {
  return listed && listed.length > 0 ? Promise.resolve(listed) : folderImages("team", "Tascbar team", "tascbar");
}

/** Phone screenshots are taller than they are wide. */
export const isPortrait = (img: ImageAsset) => Boolean(img.width && img.height && img.height > img.width * 1.1);
