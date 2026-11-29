import { beyond } from "@/content/about";
import { PhotoRows } from "@/components/ui/photo";
import { folderImages } from "@/lib/project-images";

/**
 * A line about life outside work and a grid of photos at their own shapes.
 * Photos come from beyond.photos, else public/images/impact/gallery/.
 */
export async function BeyondWork() {
  const photos = beyond.photos.length > 0 ? beyond.photos : await folderImages("gallery", "Outside work", "impact");

  return (
    <div>
      <p className="max-w-3xl text-[clamp(1.2rem,1.8vw,1.45rem)] leading-snug tracking-[-0.02em]">{beyond.intro}</p>
      {photos.length > 0 && <PhotoRows images={photos} perRow={4} className="mt-10" />}
    </div>
  );
}
