import { ButtonLink } from "@/components/ui/ButtonLink";
import { ProductCard } from "@/components/ui/ProductCard";
import type { Product } from "@/lib/types";

export type FeaturedProductsProps = {
  eyebrow: string;
  title: string;
  cta: { label: string; href: string };
  products: { product: Product; price: string; categoryName?: string }[];
};

/** Featured pieces. Stage 3: native horizontal scroll-snap row. Stage 4 pins it and drives it by vertical scroll. */
export function FeaturedProducts({ eyebrow, title, cta, products }: FeaturedProductsProps) {
  return (
    <section id="featured" aria-labelledby="featured-title" className="bg-peach py-(--space-section)">
      <div className="container-page flex flex-col gap-10">
        <header className="flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <p className="eyebrow text-muted">{eyebrow}</p>
            <h2 id="featured-title" className="font-display text-h1 text-wine">
              {title}
            </h2>
          </div>
          <ButtonLink href={cta.href} variant="outline">
            {cta.label}
          </ButtonLink>
        </header>
      </div>
      <ul className="container-page mt-10 flex snap-x snap-mandatory scroll-px-(--space-gutter) gap-5 overflow-x-auto pb-6 sm:gap-8" aria-label={title}>
        {products.map(({ product, price, categoryName }) => (
          <li key={product.slug} className="w-[72vw] shrink-0 snap-start sm:w-[44vw] lg:w-[28vw] xl:w-[24rem]">
            <ProductCard product={product} price={price} categoryName={categoryName} sizes="(min-width: 1024px) 28vw, 72vw" />
          </li>
        ))}
      </ul>
    </section>
  );
}
