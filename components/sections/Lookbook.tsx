import Image from "next/image";
import { Parallax } from "@/components/motion/Parallax";
import { Reveal } from "@/components/motion/Reveal";
import { SplitReveal } from "@/components/motion/SplitReveal";
import type { Image as Img } from "@/lib/types";

export type LookbookProps = {
  /** Optional small label above the heading; leave out when the heading already names the section. */
  eyebrow?: string;
  title: string;
  intro: string;
  items: { image: Img; caption: string; shape: "tall" | "square" | "wide" }[];
};

const shapes = {
  tall: "aspect-[3/5]",
  square: "aspect-square",
  wide: "aspect-[4/3]",
};

/** Editorial collage. Hovering one image dims the rest. Stage 4 adds reveals and parallax. */
export function Lookbook({ eyebrow, title, intro, items }: LookbookProps) {
  return (
    <section id="lookbook" aria-labelledby="lookbook-title" className="py-(--space-section)">
      <div className="container-page flex flex-col gap-12">
        <header className="grid gap-6 md:grid-cols-2 md:items-end">
          <div className="flex flex-col gap-4">
            {eyebrow && <p className="eyebrow text-muted">{eyebrow}</p>}
            <SplitReveal as="h2" id="lookbook-title" className="font-display text-h1 text-wine">
              {title}
            </SplitReveal>
          </div>
          <p className="max-w-md text-body text-muted md:justify-self-end">{intro}</p>
        </header>

        <ul className="group/lb columns-2 gap-3 sm:gap-5 lg:columns-3 xl:columns-4">
          {items.map((item, i) => (
            <li key={item.image.src} className={`${shapes[item.shape]} mb-3 break-inside-avoid sm:mb-5 transition-opacity duration-(--dur-base) ease-out group-hover/lb:opacity-55 hover:opacity-100!`}>
              <figure className="relative size-full bg-peach">
                <Reveal variant="clip" className="absolute inset-0 overflow-hidden">
                  <Parallax speed={[1, 1.6, 0.7][i % 3]}>
                    <Image src={item.image.src} alt={item.image.alt} fill quality={85} sizes="(min-width: 1024px) 25vw, 50vw" className="object-cover" />
                  </Parallax>
                </Reveal>
                <figcaption className="eyebrow absolute inset-x-0 bottom-0 bg-ink/70 px-3 py-2 text-cream">{item.caption}</figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
