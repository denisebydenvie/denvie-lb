import { Marquee as MarqueeTrack } from "@/components/motion/Marquee";

export type MarqueeProps = { items: string[]; label: string };

/** Coral band with a velocity-reactive marquee. Static row under reduced motion. */
export function Marquee({ items, label }: MarqueeProps) {
  return (
    <section aria-label={label} className="bg-coral py-5 sm:py-7">
      <MarqueeTrack>
        <ul className="flex items-center">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-8 px-4 font-display text-h2 whitespace-nowrap text-wine italic sm:gap-12 sm:px-6">
              {item}
              <span aria-hidden className="text-small not-italic">
                ✦
              </span>
            </li>
          ))}
        </ul>
      </MarqueeTrack>
    </section>
  );
}
