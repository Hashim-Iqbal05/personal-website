import Image from "next/image";
import type { ImageAsset } from "@/content/types";
import { cn } from "@/lib/utils";

/** Width ÷ height of an image, if known. */
export const aspectOf = (img: ImageAsset) => (img.width && img.height ? img.width / img.height : undefined);

/** Marks a stock photo standing in for a real one. */
export function StockTag() {
  return (
    <span className="pointer-events-none absolute bottom-2 right-2 z-10 rounded-md bg-black/55 px-2 py-0.5 text-[0.7rem] text-white/85 backdrop-blur-sm">
      Stock photo
    </span>
  );
}

/**
 * A single image. By default the box takes the image's own shape (`ratio="auto"`),
 * so nothing is cropped. Pass a ratio to force a shape. Renders nothing without an image.
 */
export function Photo({
  image,
  ratio = "auto",
  sizes = "(min-width: 1024px) 40vw, 100vw",
  preload = false,
  quality,
  className,
  imageClassName,
  caption,
  rounded = "rounded-xl",
}: {
  image?: ImageAsset;
  ratio?: string;
  sizes?: string;
  preload?: boolean;
  /** Must be one of images.qualities in next.config.ts (75 or 85). */
  quality?: number;
  className?: string;
  imageClassName?: string;
  caption?: string;
  rounded?: string;
}) {
  if (!image) return null;
  const aspect = ratio === "auto" ? (image.width && image.height ? `${image.width} / ${image.height}` : "4 / 3") : ratio;
  const figCaption = caption ?? image.caption;

  return (
    <figure className={className}>
      <div className={cn("group/ph relative overflow-hidden bg-surface-2", rounded)} style={{ aspectRatio: aspect }}>
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={sizes}
          preload={preload}
          quality={quality}
          className={cn("object-cover transition-transform duration-700 ease-out-expo group-hover/ph:scale-[1.04]", imageClassName)}
          style={image.position ? { objectPosition: image.position } : undefined}
        />
        {image.illustrative && <StockTag />}
      </div>
      {figCaption && <figcaption className="mt-2 text-sm text-muted">{figCaption}</figcaption>}
    </figure>
  );
}

/**
 * Photos side by side at a shared height, each at its own shape, so nothing is
 * cropped. From the sm breakpoint up the row fills the width; on phones it
 * becomes a strip you swipe sideways.
 */
export function PhotoRow({
  images,
  className,
  sizes = "(min-width: 640px) 33vw, 70vw",
}: {
  images: ImageAsset[];
  className?: string;
  sizes?: string;
}) {
  if (images.length === 0) return null;
  return (
    <div
      className={cn(
        "-mx-5 flex snap-x snap-mandatory scroll-px-5 gap-3 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:snap-none sm:overflow-visible sm:px-0",
        className,
      )}
    >
      {images.map((img) => {
        const a = aspectOf(img) ?? 4 / 3;
        return (
          <div
            key={img.src}
            className="group/ph relative h-64 flex-none snap-start overflow-hidden rounded-xl bg-surface-2 sm:h-auto sm:flex-[var(--a)_1_0%]"
            style={{ "--a": a, aspectRatio: `${a}` } as React.CSSProperties}
          >
            <Image src={img.src} alt={img.alt} fill sizes={sizes} className="object-cover transition-transform duration-700 ease-out-expo group-hover/ph:scale-105" />
            {img.illustrative && <StockTag />}
          </div>
        );
      })}
    </div>
  );
}

/**
 * Many photos as justified rows of at most `perRow`, spread evenly so no row is
 * left with a lone photo. On phones, one swipeable strip.
 */
export function PhotoRows({ images, perRow = 4, className }: { images: ImageAsset[]; perRow?: number; className?: string }) {
  if (images.length === 0) return null;
  const count = Math.ceil(images.length / perRow);
  const rows: ImageAsset[][] = [];
  let start = 0;
  for (let r = 0; r < count; r++) {
    const size = Math.round((images.length - start) / (count - r));
    rows.push(images.slice(start, start + size));
    start += size;
  }
  return (
    <div className={className}>
      <PhotoRow images={images} className="sm:hidden" />
      <div className="hidden gap-3 sm:grid">
        {rows.map((row, i) => (
          <PhotoRow key={i} images={row} sizes={`${Math.round(100 / Math.max(row.length, 1))}vw`} />
        ))}
      </div>
    </div>
  );
}
