import Image from "next/image";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { Image as Img } from "@/lib/types";

export type HeroProps = {
  eyebrow: string;
  /** Two words split either side of the arched frame, e.g. ["Denvie", "LB"]. */
  titleLines: [string, string];
  tagline: string;
  cta: { label: string; href: string };
  image: Img;
  /** Shown as a "placeholder" note until real footage is supplied. */
  placeholderNote?: string;
};

/** Stage 3: static hero. Stage 4 swaps the arch image for a scroll-scrubbed sequence. */
export function Hero({ eyebrow, titleLines, tagline, cta, image, placeholderNote }: HeroProps) {
  return (
    <section aria-labelledby="hero-title" className="relative overflow-hidden">
      <div className="container-page flex min-h-[calc(100svh-4rem)] flex-col items-center justify-center gap-8 py-12 lg:gap-10">
        <p className="eyebrow text-muted">{eyebrow}</p>

        <h1 id="hero-title" className="sr-only">
          {titleLines.join(" ")}: {tagline}
        </h1>

        <div className="flex w-full items-center justify-center gap-3 sm:grid sm:grid-cols-[1fr_auto_1fr] sm:gap-6">
          <span aria-hidden className="justify-self-end font-display text-display text-wine">
            {titleLines[0]}
          </span>
          <div className="relative row-span-1 aspect-[3/4] w-[min(34vw,22rem)] overflow-hidden rounded-arch bg-peach max-sm:hidden">
            <Image src={image.src} alt={image.alt} fill preload sizes="(min-width: 640px) 34vw, 0px" className="object-cover" />
          </div>
          <span aria-hidden className="justify-self-start font-display text-display text-wine italic">
            {titleLines[1]}
          </span>
        </div>

        <div className="relative aspect-[3/4] w-[min(78vw,22rem)] overflow-hidden rounded-arch bg-peach sm:hidden">
          <Image src={image.src} alt={image.alt} fill preload sizes="78vw" className="object-cover" />
        </div>

        <div className="flex max-w-xl flex-col items-center gap-6 text-center">
          <p className="font-display text-h2 text-ink">{tagline}</p>
          <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
        </div>

        {placeholderNote && <p className="text-small text-muted">{placeholderNote}</p>}
      </div>
    </section>
  );
}
