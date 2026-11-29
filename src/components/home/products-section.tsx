import { getProject, statusLabels } from "@/content/projects";
import { projectImages } from "@/lib/project-images";
import { SectionHeading } from "@/components/ui/section-heading";
import { ButtonLink } from "@/components/ui/button-link";
import { Reveal } from "@/components/ui/reveal";
import { Photo } from "@/components/ui/photo";
import { cn } from "@/lib/utils";

/** GateBuddy, Tascbar's own product. */
export async function ProductsSection() {
  const product = getProject("gatebuddy");
  if (!product) return null;
  const image = (await projectImages(product))[0];
  const meta = [product.role, product.status && statusLabels[product.status]].filter(Boolean).join(" · ");

  return (
    <section id="products" aria-labelledby="products-title" className="container-page mt-24 sm:mt-32">
      <SectionHeading
        id="products-title"
        title={product.name}
        description={product.headline}
        aside={
          <ButtonLink href={`/projects/${product.slug}`} variant="text">
            Read the case study
          </ButtonLink>
        }
      />

      <div className="mt-10 grid items-start gap-10 lg:grid-cols-12 lg:gap-16">
        <Reveal className={cn(image ? "lg:col-span-6" : "lg:col-span-8")}>
          {product.overview && (
            <p className="text-[clamp(1.2rem,1.8vw,1.45rem)] leading-snug tracking-[-0.02em]">{product.overview}</p>
          )}
          {meta && <p className="mt-4 text-sm text-muted">{meta}</p>}

          {product.highlights && (
            <>
              <h3 className="mt-10 text-sm font-medium text-muted">In the first version</h3>
              <ul className="mt-3 grid border-t border-line sm:grid-cols-2 sm:gap-x-8">
                {product.highlights.map((f) => (
                  <li key={f} className="border-b border-line py-2.5 leading-snug transition-[color,transform] duration-300 ease-out-expo hover:translate-x-1.5 hover:text-fg">
                    {f}
                  </li>
                ))}
              </ul>
            </>
          )}
        </Reveal>

        {image && (
          <Reveal delay={0.05} className="lg:col-span-6">
            <Photo image={image} sizes="(min-width: 1024px) 45vw, 100vw" rounded="rounded-xl" className="animate-float" />
          </Reveal>
        )}
      </div>
    </section>
  );
}
