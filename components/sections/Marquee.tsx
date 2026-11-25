export type MarqueeProps = { items: string[]; label: string };

/** Coral band with a slow CSS marquee. Static under reduced motion. Stage 4 adds scroll velocity. */
export function Marquee({ items, label }: MarqueeProps) {
  const row = (hidden: boolean) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center gap-8 px-4 font-display text-h2 whitespace-nowrap text-wine italic sm:gap-12 sm:px-6">
          {item}
          <span aria-hidden className="text-small not-italic">✦</span>
        </li>
      ))}
    </ul>
  );
  return (
    <section aria-label={label} className="overflow-hidden bg-coral py-5 sm:py-7">
      <div className="flex w-max animate-marquee hover:[animation-play-state:paused]">
        {row(false)}
        {row(true)}
      </div>
    </section>
  );
}
