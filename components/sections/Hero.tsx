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

const word = "font-display leading-none text-wine";

/**
 * Pinned hero: an arched window over a scroll-scrubbed image sequence that opens to full screen
 * while the title words drift apart. Static arch + poster when motion is off.
 * Portrait: title above the arch, tagline below. Landscape: a grid around the arch, so the words
 * and the tagline can never overlap, whatever the screen height.
 */
export function Hero({ eyebrow, titleLines, tagline, cta, sequence }: HeroProps) {
  const intro = (portrait: boolean) => (
    <>
      <SplitReveal
        by="words"
        immediate
        delay={0.3}
        className={`font-display text-ink ${portrait ? "max-w-sm text-h3 sm:text-h2" : "max-w-[22rem] text-h3 [@media(min-height:820px)]:text-h2"}`}
      >
        {tagline}
      </SplitReveal>
      <Magnetic className="pointer-events-auto">
        <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
      </Magnetic>
    </>
  );

  return (
    <section aria-labelledby="hero-title" className="-mt-16">
      <h1 id="hero-title" className="sr-only">
        {titleLines.join(" ")}: {tagline}
      </h1>
      <ScrollSequence {...sequence} insetPortrait="25% 9% 25% 9%" insetLandscape="15% 34% 11% 34%">
        <div className="pointer-events-none absolute inset-0">
          <p data-seq-fade className="eyebrow absolute inset-x-0 top-[calc(4rem+1.5svh)] text-center text-muted">
            {eyebrow}
          </p>

          {/* Portrait: title band above the arch, tagline band below */}
          <div aria-hidden className={`absolute inset-x-0 top-[calc(4rem+2svh+1.75rem)] flex justify-center gap-[0.25em] text-[min(var(--text-display),17vw)] landscape:hidden ${word}`}>
            <span data-seq-drift="-1">{titleLines[0]}</span>
            <span data-seq-drift="1" className="italic">
              {titleLines[1]}
            </span>
          </div>
          <div data-seq-fade className="absolute inset-x-0 bottom-[3svh] flex flex-col items-center gap-4 px-(--space-gutter) text-center landscape:hidden">
            {intro(true)}
          </div>

          {/* Landscape: three columns matching the arch (34% | 32% | 34%) */}
          <div className="absolute inset-x-0 top-[15%] bottom-[11%] grid grid-cols-[34%_32%_34%] grid-rows-[1fr_auto_auto_1fr] items-end portrait:hidden">
            <span aria-hidden data-seq-drift="-1" className={`col-start-1 row-start-2 pr-[2.5vw] text-right text-[min(var(--text-display),8vw,16svh)] ${word}`}>
              {titleLines[0]}
            </span>
            <span aria-hidden data-seq-drift="1" className={`col-start-3 row-start-2 pl-[2.5vw] text-[min(var(--text-display),8vw,16svh)] italic ${word}`}>
              {titleLines[1]}
            </span>
            <div data-seq-fade className="col-start-3 row-start-3 mt-[2svh] flex flex-col items-start gap-[2svh] pl-[2.5vw]">
              {intro(false)}
            </div>
          </div>
        </div>
      </ScrollSequence>
    </section>
  );
}
