import { HorizontalScroll } from "@/components/motion/HorizontalScroll";
import { Magnetic } from "@/components/motion/Magnetic";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { ProductCard } from "@/components/ui/ProductCard";
import type { Product } from "@/lib/types";

export type FeaturedProductsProps = {
  /** Optional small label above the heading; leave out when the heading already names the section. */
  eyebrow?: string;
  title: string;
  cta: { label: string; href: string };
  products: { product: Product; price: string; categoryName?: string }[];
};

/** Featured pieces: pinned, scroll-driven horizontal track (md+); swipeable row on mobile / static. */
export function FeaturedProducts({ eyebrow, title, cta, products }: FeaturedProductsProps) {
  return (
    <section id="featured" aria-labelledby="featured-title" className="bg-peach py-(--space-section) md:py-0">
      <HorizontalScroll
        label={title}
        className="md:py-16"
        header={
          <div className="container-page">
            <header className="flex flex-wrap items-end justify-between gap-6">
              <div className="flex flex-col gap-4">
                {eyebrow && <p className="eyebrow text-muted">{eyebrow}</p>}
                <SplitReveal as="h2" id="featured-title" className="font-display text-h1 text-wine">
                  {title}
                </SplitReveal>
              </div>
              <Magnetic>
                <ButtonLink href={cta.href} variant="outline">
                  {cta.label}
                </ButtonLink>
              </Magnetic>
            </header>
          </div>
        }
      >
        {products.map(({ product, price, categoryName }) => (
          <li key={product.slug} className="w-[72vw] shrink-0 snap-start sm:w-[44vw] md:w-[min(30vw,24rem,40svh)]">
            <ProductCard product={product} price={price} categoryName={categoryName} sizes="(min-width: 768px) 30vw, 72vw" />
          </li>
        ))}
      </HorizontalScroll>
    </section>
  );
}
