import { Magnetic } from "@/components/motion/Magnetic";
import { ScrollSequence, type FrameSet } from "@/components/motion/ScrollSequence";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ButtonLink } from "@/components/ui/ButtonLink";

export type HeroProps = {
  eyebrow: string;
  /** Two words that drift apart either side of the window, e.g. ["Denvie", "LB"]. */
  titleLines: [string, string];
  tagline: string;
  cta: { label: string; href: string };
  /** Scroll-scrubbed frames: portrait (phones/tablets) and landscape (desktop). */
  sequence: { portrait: FrameSet; landscape: FrameSet; alt: string };
};

/**
 * Pinned hero: an arched window over a scroll-scrubbed image sequence that opens to full screen
 * while the title words drift apart. Static arch + poster when motion is off.
 */
export function Hero({ eyebrow, titleLines, tagline, cta, sequence }: HeroProps) {
  return (
    <section aria-labelledby="hero-title" className="-mt-16">
      <h1 id="hero-title" className="sr-only">
        {titleLines.join(" ")}: {tagline}
      </h1>
      <ScrollSequence {...sequence} insetPortrait="25% 9% 25% 9%" insetLandscape="15% 34% 11% 34%">
        <div className="pointer-events-none absolute inset-0">
          <p data-seq-fade className="eyebrow absolute inset-x-0 top-[calc(4rem+2svh)] text-center text-muted landscape:top-[calc(4rem+1.5svh)]">
            {eyebrow}
          </p>

          <div
            aria-hidden
            className="absolute inset-x-0 top-[calc(4rem+2svh+1.75rem)] flex justify-center gap-[0.25em] font-display text-[min(var(--text-display),17vw)] leading-none text-wine landscape:inset-x-0 landscape:top-1/2 landscape:-translate-y-1/2 landscape:justify-between landscape:gap-0 landscape:text-[min(var(--text-display),8vw)]"
          >
            <span data-seq-drift="-1" className="landscape:w-[34%] landscape:pr-[2.5vw] landscape:text-right">
              {titleLines[0]}
            </span>
            <span data-seq-drift="1" className="italic landscape:w-[34%] landscape:pl-[2.5vw]">
              {titleLines[1]}
            </span>
          </div>

          <div
            data-seq-fade
            className="absolute inset-x-0 bottom-[3svh] flex flex-col items-center gap-4 px-(--space-gutter) text-center landscape:inset-x-auto landscape:right-0 landscape:bottom-[11svh] landscape:w-[34%] landscape:items-start landscape:pl-[2.5vw] landscape:text-left"
          >
            <SplitReveal by="words" immediate delay={0.3} className="max-w-sm font-display text-h3 text-ink sm:text-h2 landscape:max-w-[22rem] landscape:text-h3 xl:landscape:text-h2">
              {tagline}
            </SplitReveal>
            <Magnetic className="pointer-events-auto">
              <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
            </Magnetic>
          </div>
        </div>
      </ScrollSequence>
    </section>
  );
}
