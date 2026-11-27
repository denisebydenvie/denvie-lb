"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useLayoutEffect, useRef, useState, ViewTransition } from "react";
import { availabilityLabel } from "@/lib/format";
import type { Product } from "@/lib/types";

type Props = {
  product: Product;
  price: string;
  categoryName?: string;
  onQuickView?: () => void;
  sizes?: string;
  /** Fill the grid cell height (for large tiles that span two rows). */
  fill?: boolean;
  /** Extra classes for the photo frame (e.g. a shadow when hung on a rail). */
  mediaClassName?: string;
  /** Which list this card is in (e.g. "rail", "shop"), so Back flies the photo to the right copy. */
  flight?: string;
};

// The card the photo flew out of. Module state survives client navigations, so on Back the same
// card names its photo again and the product photo flies home into it.
let lastFlight = "";
// How far the card's sideways-scrolling row (e.g. the favourites rail on phones) was swiped.
let lastFlightLeft = 0;

/** The nearest ancestor that scrolls sideways by itself, if any. */
function rowOf(el: Element | null) {
  for (let n = el?.parentElement; n; n = n.parentElement) {
    const x = getComputedStyle(n).overflowX;
    if ((x === "auto" || x === "scroll") && n.scrollWidth > n.clientWidth) return n;
  }
  return null;
}

/** Product tile: hover swaps to the second photo; optional quick-view button. */
export function ProductCard({ product, price, categoryName, onQuickView, sizes = "(min-width: 1024px) 25vw, 50vw", fill, mediaClassName = "", flight = "" }: Props) {
  const [main, alt] = product.photos;
  // Named only once clicked: the same product can be on the rail and in the shop grid at once,
  // and two elements with one name would cancel the photo's flight to the product page.
  const key = `${flight}:${product.slug}`;
  const [flying, setFlying] = useState(() => lastFlight === key);
  const card = useRef<HTMLElement>(null);
  // Coming back: put the row where it was swiped to, before the page transition's snapshot.
  useLayoutEffect(() => {
    const row = flying ? rowOf(card.current) : null;
    if (row) row.scrollLeft = lastFlightLeft;
    // eslint-disable-next-line react-hooks/exhaustive-deps -- only when the card mounts
  }, []);
  // Once home, drop the name so another copy of this product can fly next time.
  useEffect(() => {
    if (!flying) return;
    const t = setTimeout(() => setFlying(false), 1500);
    return () => clearTimeout(t);
  }, [flying]);
  const out = product.availability === "out_of_stock";
  return (
    <article ref={card} className="group relative flex h-full flex-col gap-3">
      <ViewTransition name={flying ? `product-${product.slug}` : undefined} share="morph" default="none">
        <div className={`relative overflow-hidden bg-peach ${fill ? "min-h-72 flex-1" : "aspect-[3/4]"} ${mediaClassName}`}>
          {main && (
            <Image src={main.src} alt={main.alt} fill sizes={sizes} quality={85} className="object-cover transition-transform duration-(--dur-image) ease-out motion-safe:group-hover:scale-[1.03]" />
          )}
          {alt && (
            <Image
              src={alt.src}
              alt=""
              fill
              sizes={sizes}
              quality={85}
              className="object-cover transition-[clip-path] duration-300 ease-out [clip-path:inset(100%_0_0_0)] group-hover:[clip-path:inset(0_0_0_0)] group-focus-within:[clip-path:inset(0_0_0_0)]"
            />
          )}
          {out && <span className="eyebrow absolute top-3 left-3 rounded-pill bg-cream px-3 py-1 text-wine">{availabilityLabel.out_of_stock}</span>}
          {onQuickView && (
            <button
              type="button"
              onClick={onQuickView}
              className="absolute inset-x-3 bottom-3 z-10 min-h-11 rounded-pill bg-cream/95 px-4 text-small font-semibold text-wine transition-[transform,scale,opacity,background-color] duration-(--dur-fast) ease-out hover:bg-cream active:scale-[0.97] focus-visible:translate-y-0 focus-visible:opacity-100 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:translate-y-0 [@media(hover:hover)]:group-hover:opacity-100"
            >
              Quick view<span className="sr-only">: {product.name}</span>
            </button>
          )}
        </div>
      </ViewTransition>
      <div className="flex flex-col gap-1 sm:flex-row sm:items-start sm:justify-between sm:gap-3">
        <div>
          {categoryName && <p className="eyebrow text-muted">{categoryName}</p>}
          <h3 className="text-h3 font-semibold">
            {/* Stretched link: its ::after covers the whole card, so the photo is clickable too. */}
            <Link href={`/shop/${product.slug}`} onClick={() => {
                lastFlight = key;
                lastFlightLeft = rowOf(card.current)?.scrollLeft ?? 0;
                setFlying(true);
              }} className="underline-offset-4 group-hover:text-wine group-hover:underline after:absolute after:inset-0">
              {product.name}
            </Link>
          </h3>
        </div>
        <p className="shrink-0 text-small font-semibold sm:pt-5">{price}</p>
      </div>
    </article>
  );
}
