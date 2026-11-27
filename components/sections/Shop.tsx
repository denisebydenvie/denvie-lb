"use client";

import { useEffect, useRef, useState } from "react";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ProductCard } from "@/components/ui/ProductCard";
import { ProductDetails, type Commerce } from "@/components/ui/ProductDetails";
import { formatPrice } from "@/lib/format";
import type { Category, Product } from "@/lib/types";

export type ShopProps = {
  /** Optional small label above the heading; leave out when the heading already names the section. */
  eyebrow?: string;
  title: string;
  intro: string;
  allLabel: string;
  emptyText: string;
  products: Product[];
  categories: Category[];
  commerce: Commerce;
};

/** Shop grid with category filter and a quick-view drawer (native <dialog>). */
export function Shop({ eyebrow, title, intro, allLabel, emptyText, products, categories, commerce }: ShopProps) {
  const [active, setActive] = useState<string>("all");
  const [quick, setQuick] = useState<Product | null>(null);
  const [filtered, setFiltered] = useState(false); // after the first filter click, no scroll reveals
  const dialog = useRef<HTMLDialogElement>(null);
  const sentinel = useRef<HTMLDivElement>(null);
  const bar = useRef<HTMLDivElement>(null);

  // Mark the filter bar as stuck, so it can follow the header with a transform (no layout animation)
  // only while it is pinned under it, never while it sits in the page flow.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => bar.current?.toggleAttribute("data-stuck", !e.isIntersecting && e.boundingClientRect.top < 70), {
      rootMargin: "-65px 0px 0px 0px",
    });
    if (sentinel.current) io.observe(sentinel.current);
    return () => io.disconnect();
  }, []);

  const used = categories.filter((c) => products.some((p) => p.category === c.slug));
  const shown = active === "all" ? products : products.filter((p) => p.category === active);
  const nameOf = (slug: string) => categories.find((c) => c.slug === slug)?.name;
  // Every 7th item is a large tile for rhythm, once there are enough items to fill around it,
  // but only when its photo is sharp enough to be shown that big (no upscaled 720p frames).
  const big = (i: number) => i % 7 === 0 && shown.length > 4 && (shown[i].photos[0]?.width ?? 0) >= 1200;

  function openQuickView(p: Product) {
    setQuick(p);
    dialog.current?.showModal();
  }

  return (
    <section id="shop" aria-labelledby="shop-title" className="py-(--space-section)">
      <div className="container-page flex flex-col gap-10">
        <header className="flex max-w-3xl flex-col gap-4">
          {eyebrow && <p className="eyebrow text-muted">{eyebrow}</p>}
          <SplitReveal as="h2" id="shop-title" className="font-display text-h1 text-wine">
            {title}
          </SplitReveal>
          <p className="text-body text-muted">{intro}</p>
        </header>

        <div ref={sentinel} aria-hidden className="-mb-10 h-px" />
        <div
          ref={bar}
          data-follow-header
          className="sticky top-16 z-20 -mx-(--space-gutter) border-b border-line bg-paper px-(--space-gutter) py-3 transition-transform duration-200 ease-out data-stuck:translate-y-[calc(var(--header-offset)_-_4rem)]"
        >
          <div data-lenis-prevent-horizontal className="flex gap-2 overflow-x-auto" role="group" aria-label="Filter by category">
            {[{ slug: "all", name: allLabel }, ...used].map((c) => (
              <button
                key={c.slug}
                type="button"
                aria-pressed={active === c.slug}
                onClick={() => {
                  setActive(c.slug);
                  setFiltered(true);
                }}
                className="min-h-11 shrink-0 rounded-pill border border-line px-4 text-small font-semibold whitespace-nowrap transition-[color,background-color,border-color,transform,scale] duration-(--dur-fast) hover:border-wine active:scale-[0.97] aria-pressed:border-wine aria-pressed:bg-wine aria-pressed:text-cream"
              >
                {c.name}
              </button>
            ))}
          </div>
        </div>

        {shown.length === 0 ? (
          <p className="text-muted">{emptyText}</p>
        ) : (
          <ul
            key={active}
            className={`grid grid-flow-row-dense grid-cols-2 gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-3 xl:grid-cols-4 ${filtered ? "motion-safe:animate-[fade_200ms_var(--ease-out)]" : ""}`}
          >
            {shown.map((p, i) => (
              <li key={p.slug} className={big(i) ? "col-span-2 row-span-2" : ""}>
                {(() => {
                  const card = (
                    <ProductCard
                      flight="shop"
                      product={p}
                      price={formatPrice(p, commerce.currency)}
                      categoryName={nameOf(p.category)}
                      onQuickView={() => openQuickView(p)}
                      fill={big(i)}
                      sizes={big(i) ? "(min-width: 1024px) 50vw, 100vw" : "(min-width: 1024px) 25vw, 50vw"}
                    />
                  );
                  // The staggered reveal only plays on the first view; filtering swaps with a 200ms fade.
                  return filtered ? (
                    card
                  ) : (
                    <Reveal className="h-full" delay={(i % 4) * 0.07}>
                      {card}
                    </Reveal>
                  );
                })()}
              </li>
            ))}
          </ul>
        )}
      </div>

      <dialog
        ref={dialog}
        aria-label={quick ? `Quick view: ${quick.name}` : "Quick view"}
        onClose={() => setQuick(null)}
        onClick={(e) => e.target === e.currentTarget && dialog.current?.close()}
        data-lenis-prevent
        className="drawer m-0 mt-auto max-h-[92svh] w-full max-w-none overflow-y-auto bg-paper p-0 text-ink backdrop:bg-ink/50 md:mt-0 md:ml-auto md:h-svh md:max-h-none md:w-[min(56rem,92vw)]"
      >
        <div className="sticky top-0 z-10 flex justify-end bg-paper/95 p-3">
          <button type="button" onClick={() => dialog.current?.close()} className="min-h-11 rounded-pill border border-line px-5 text-small font-semibold transition-[border-color,transform,scale] duration-(--dur-fast) hover:border-wine active:scale-[0.97]">
            Close
          </button>
        </div>
        <div className="px-(--space-gutter) pb-10">{quick && <ProductDetails product={quick} commerce={commerce} showPageLink />}</div>
      </dialog>
    </section>
  );
}
