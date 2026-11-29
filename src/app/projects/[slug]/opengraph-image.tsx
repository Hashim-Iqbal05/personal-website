import { allProjectSlugs, getProject } from "@/content/projects";
import { renderOg, ogSize } from "@/lib/og";

export const alt = "A project by N Hashim Iqbal";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return allProjectSlugs.map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const project = getProject(slug);
  return renderOg({
    kicker: project?.type ?? "Project",
    title: project?.name ?? "Projects",
    subtitle: project?.headline ?? project?.role,
  });
}
