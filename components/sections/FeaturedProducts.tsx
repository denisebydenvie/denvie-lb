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

/**
 * Featured pieces hung on a clothing rail: a brass rail, a hanger per piece, and the pieces sway
 * as the rail moves (pinned scroll on md+, swipe on mobile). Still when motion is off.
 */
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
          <li key={product.slug} className="relative w-[72vw] shrink-0 snap-start sm:w-[44vw] md:w-[min(30vw,24rem,40svh)]">
            {/* Rail segment; it reaches into the gap on both sides so the segments join into one rail. */}
            <span aria-hidden className="absolute top-[5px] -right-4 -left-4 h-[3px] rounded-full bg-brass" />
            <div data-sway className="relative origin-[50%_6px] pt-12 will-change-transform">
              <Hanger />
              <ProductCard
                flight="rail"
                product={product}
                price={price}
                categoryName={categoryName}
                sizes="(min-width: 768px) 30vw, 72vw"
                mediaClassName="rounded-sm shadow-[0_22px_32px_-20px_rgb(43_29_31/0.55)]"
              />
            </div>
          </li>
        ))}
      </HorizontalScroll>
    </section>
  );
}

/** Brass hanger: a hook over the rail and shoulders resting on the top of the piece. */
function Hanger() {
  return (
    <span aria-hidden className="pointer-events-none absolute inset-x-[10%] top-0 h-12 text-brass">
      <svg viewBox="0 0 24 26" className="absolute top-0 left-1/2 h-[26px] w-6 -translate-x-1/2 overflow-visible" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
        <path d="M12 26V15c0-3 4-4 5-7.5S15 1 12 1.5 8.5 4 9 5.5" />
      </svg>
      {/* Anchored to the bottom so the shoulders always rest on the top edge of the piece. */}
      <svg viewBox="0 0 100 26" preserveAspectRatio="none" className="absolute inset-x-0 bottom-[-6px] h-[26px] w-full overflow-visible" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
        <path d="M50 0 2 24.5h96Z" vectorEffect="non-scaling-stroke" />
      </svg>
    </span>
  );
}
