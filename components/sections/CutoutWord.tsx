import Image from "next/image";
import { Parallax } from "@/components/motion/Parallax";
import { SplitReveal } from "@/components/motion/SplitReveal";
import type { Image as Img } from "@/lib/types";

export type CutoutWordProps = {
  /** The big word, e.g. the brand name. Keep it short: it is sized to fill the width. */
  word: string;
  /** Wide, high-resolution photo seen through the letters (it drifts slowly on scroll). */
  image: Img;
  line: string;
};

/**
 * A huge word cut out of the page, with a photo showing through the letters.
 * How: the word is real text (black, on a paper-coloured box) blended with `lighten` over the
 * photo, so the paper hides the photo everywhere except inside the letters. The photo moves with
 * a transform only (Parallax), so scrolling never repaints it. Static photo when motion is off.
 */
export function CutoutWord({ word, image, line }: CutoutWordProps) {
  return (
    <section aria-label={word} className="overflow-hidden bg-paper py-(--space-section)">
      <div className="relative isolate">
        <div className="absolute inset-0 overflow-hidden">
          <Parallax speed={1.2}>
            <Image src={image.src} alt="" fill sizes="100vw" className="object-cover" />
          </Parallax>
        </div>
        <SplitReveal
          as="p"
          className="relative bg-paper pb-[0.04em] text-center font-display text-[min(30vw,40rem)] leading-[0.95] font-black tracking-[-0.03em] text-[#000] mix-blend-lighten select-none"
        >
          {word}
        </SplitReveal>
      </div>
      <SplitReveal as="p" className="container-page mt-8 text-center font-display text-h2 text-wine italic">
        {line}
      </SplitReveal>
    </section>
  );
}
