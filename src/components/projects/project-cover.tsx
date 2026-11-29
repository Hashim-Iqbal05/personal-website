import Image from "next/image";
import type { ImageAsset } from "@/content/types";
import { isPortrait } from "@/lib/project-images";
import { aspectOf } from "@/components/ui/photo";
import { cn } from "@/lib/utils";

/**
 * All screenshots at their real shape: website shots two to a row,
 * app screens as a row of phones. Each opens full size.
 */
export function ScreenshotGallery({ images }: { images: ImageAsset[] }) {
  const wide = images.filter((img) => !isPortrait(img));
  const tall = images.filter(isPortrait);
  return (
    <div className="space-y-3">
      {wide.length > 0 && (
        <div className="grid gap-3 sm:grid-cols-2">
          {wide.map((img, i) => {
            const span = i === 0 && wide.length % 2 === 1;
            return (
              <a
                key={img.src}
                href={img.src}
                target="_blank"
                rel="noopener noreferrer"
                className={cn("group/ph relative block overflow-hidden rounded-lg border border-line bg-surface-2 transition-colors hover:border-fg/40", span && "sm:col-span-2")}
                style={{ aspectRatio: `${aspectOf(img) ?? 16 / 10}` }}
              >
                <Image
                  src={img.src}
                  alt={img.alt}
                  fill
                  sizes={span ? "(min-width: 1024px) 66vw, 100vw" : "(min-width: 1024px) 33vw, 100vw"}
                  className="object-cover transition-transform duration-700 ease-out-expo group-hover/ph:scale-[1.03]"
                />
              </a>
            );
          })}
        </div>
      )}
      {tall.length > 0 && (
        <div className="grid grid-cols-2 items-start gap-3 sm:grid-cols-3 lg:grid-cols-4">
          {tall.map((img) => (
            <a
              key={img.src}
              href={img.src}
              target="_blank"
              rel="noopener noreferrer"
              className="group/ph relative block overflow-hidden rounded-xl border border-line bg-surface-2 transition-[transform,border-color] duration-500 ease-out-expo hover:-translate-y-1.5 hover:border-fg/40"
              style={{ aspectRatio: `${aspectOf(img) ?? 9 / 19.5}` }}
            >
              <Image src={img.src} alt={img.alt} fill sizes="(min-width: 1024px) 16vw, (min-width: 640px) 30vw, 45vw" className="object-cover" />
            </a>
          ))}
        </div>
      )}
    </div>
  );
}

/**
 * Fills its (positioned) parent with a project's screenshots, shown whole on a
 * plain panel: a website shot fitted inside the frame, or up to three phone
 * screens side by side. Renders nothing without images.
 */
export function ProjectCover({
  images,
  sizes,
  phoneSizes = "15vw",
  preload = false,
  padding = "p-[6%]",
  frameAspect,
}: {
  images: ImageAsset[];
  sizes: string;
  phoneSizes?: string;
  preload?: boolean;
  padding?: string;
  /** The frame's width ÷ height. A shot already this shape fills the frame edge to edge. */
  frameAspect?: number;
}) {
  const first = images[0];
  if (!first) return null;

  const a = aspectOf(first);
  if (frameAspect && a && Math.abs(a / frameAspect - 1) < 0.03) {
    return <Image src={first.src} alt={first.alt} fill sizes={sizes} preload={preload} className="object-cover" />;
  }

  if (isPortrait(first)) {
    const phones = images.filter(isPortrait).slice(0, 3);
    return (
      <div className={cn("absolute inset-0 flex items-center justify-center gap-[4%] bg-surface-2", padding)}>
        {phones.map((img, i) => (
          <div
            key={img.src}
            className="relative h-full shrink-0 overflow-hidden rounded-[0.6rem] border border-line bg-black"
            style={{ aspectRatio: `${aspectOf(img) ?? 9 / 19.5}` }}
          >
            <Image src={img.src} alt={img.alt} fill sizes={phoneSizes} preload={preload && i === 0} className="object-cover" />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className={cn("absolute inset-0 flex items-center justify-center bg-surface-2", padding)}>
      {first.width && first.height ? (
        <Image
          src={first.src}
          alt={first.alt}
          width={first.width}
          height={first.height}
          sizes={sizes}
          preload={preload}
          className="h-auto max-h-full w-auto max-w-full rounded-md border border-line shadow-[0_12px_40px_-16px_rgb(0_0_0/0.5)]"
        />
      ) : (
        <Image src={first.src} alt={first.alt} fill sizes={sizes} preload={preload} className="object-contain" />
      )}
    </div>
  );
}
