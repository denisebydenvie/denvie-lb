"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useSyncExternalStore, ViewTransition } from "react";
import { buildEnquiry, type EnquiryConfig } from "@/lib/enquiry";
import { availabilityLabel, formatPrice } from "@/lib/format";
import type { Product, SiteSettings } from "@/lib/types";
import { Arrow, buttonClass } from "./ButtonLink";

/** Everything a product view needs besides the product itself. Plain, serialisable data. */
export type Commerce = { brand: string; currency: string; enquiry: EnquiryConfig; settings: SiteSettings };

type Props = { product: Product; commerce: Commerce; headingLevel?: "h1" | "h2"; showPageLink?: boolean };

export function ProductDetails({ product, commerce, headingLevel = "h2", showPageLink = false }: Props) {
  const [photo, setPhoto] = useState(0);
  const [size, setSize] = useState<string>();
  const [color, setColor] = useState<string | undefined>(product.colors.length === 1 ? product.colors[0] : undefined);
  const [copied, setCopied] = useState(false);
  const Heading = headingLevel;
  const out = product.availability === "out_of_stock";
  const origin = useSyncExternalStore(
    noop,
    () => window.location.origin,
    () => "",
  );

  const enquiry = buildEnquiry(product, { size, color, brand: commerce.brand, url: `${origin}/shop/${product.slug}` }, commerce.enquiry, commerce.settings);

  async function onEnquire() {
    if (!enquiry?.copyText) return;
    try {
      await navigator.clipboard.writeText(enquiry.copyText);
      setCopied(true);
    } catch {
      /* clipboard blocked: the link still opens */
    }
  }

  return (
    <div className="grid gap-8 md:grid-cols-2 md:gap-10">
      <div className="flex flex-col gap-3">
        {/* Same name as the clicked product card: the photo flies from the card into this frame. */}
        <ViewTransition name={`product-${product.slug}`} share="morph" default="none">
          <div className="relative aspect-[3/4] overflow-hidden bg-peach">
            {product.photos.map((p, i) => (
              <Image
                key={p.src}
                src={p.src}
                alt={p.alt}
                fill
                quality={85}
                sizes="(min-width: 768px) 40vw, 100vw"
                className={`object-cover transition-opacity duration-200 ease-out ${i === photo ? "opacity-100" : "opacity-0"}`}
              />
            ))}
          </div>
        </ViewTransition>
        {product.photos.length > 1 && (
          <div className="flex gap-2" role="group" aria-label="Choose photo">
            {product.photos.map((p, i) => (
              <button
                key={p.src}
                type="button"
                onClick={() => setPhoto(i)}
                aria-pressed={i === photo}
                aria-label={`Show photo ${i + 1}`}
                className={`relative h-20 w-16 overflow-hidden border-2 transition-colors ${i === photo ? "border-wine" : "border-transparent hover:border-line"}`}
              >
                <Image src={p.src} alt="" fill sizes="64px" className="object-cover" />
              </button>
            ))}
          </div>
        )}
      </div>

      <ViewTransition enter="slide-up" default="none">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <Heading className="font-display text-h2 text-wine">{product.name}</Heading>
            <p className="text-h3 font-semibold">{formatPrice(product, commerce.currency)}</p>
            <p className={`flex items-center gap-2 text-small ${out ? "text-wine" : "text-muted"}`}>
              <span aria-hidden className={`size-2 rounded-full ${out ? "bg-wine" : product.availability === "low_stock" ? "bg-coral" : "bg-brass"}`} />
              {availabilityLabel[product.availability]}
            </p>
          </div>

          <p className="text-body">{product.description}</p>

          {product.sizes.length > 0 && <Options legend="Size" options={product.sizes} value={size} onChange={setSize} />}
          {product.colors.length > 0 && <Options legend="Colour" options={product.colors} value={color} onChange={setColor} />}
          {product.materials && (
            <p className="text-small text-muted">
              <span className="font-semibold text-ink">Material:</span> {product.materials}
            </p>
          )}

          <div className="flex flex-col gap-3">
            {enquiry && (
              <a href={enquiry.href} onClick={onEnquire} {...(enquiry.external ? { target: "_blank", rel: "noopener noreferrer" } : {})} className={buttonClass(out ? "outline" : "primary")}>
                {enquiry.label}
                <Arrow />
              </a>
            )}
            <p className="text-small text-muted" aria-live="polite">
              {copied ? "Message copied. Paste it into the Instagram chat." : enquiry?.action === "whatsapp" ? "Opens WhatsApp with your size and colour filled in. No payment online." : null}
            </p>
            {showPageLink && (
              <Link href={`/shop/${product.slug}`} className="text-small font-semibold text-wine underline-offset-4 hover:underline">
                View full details
              </Link>
            )}
          </div>
        </div>
      </ViewTransition>
    </div>
  );
}

const noop = () => () => {};

function Options({ legend, options, value, onChange }: { legend: string; options: string[]; value?: string; onChange: (v: string) => void }) {
  return (
    <fieldset className="flex flex-col gap-2">
      <legend className="eyebrow mb-2 text-muted">
        {legend}
        {value && <span className="ml-2 normal-case tracking-normal text-ink">{value}</span>}
      </legend>
      <div className="flex flex-wrap gap-2">
        {options.map((o) => (
          <label key={o} className="cursor-pointer">
            <input type="radio" name={legend} value={o} checked={value === o} onChange={() => onChange(o)} className="peer sr-only" />
            <span className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-pill border border-line px-4 text-small transition-[color,background-color,border-color,transform,scale] duration-(--dur-fast) active:scale-[0.97] peer-checked:border-wine peer-checked:bg-wine peer-checked:text-cream peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-wine hover:border-wine">
              {o}
            </span>
          </label>
        ))}
      </div>
    </fieldset>
  );
}
