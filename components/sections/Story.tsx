import Image from "next/image";
import type { Image as Img } from "@/lib/types";

export type StoryProps = {
  eyebrow: string;
  title: string;
  beats: { title: string; text: string; image: Img }[];
  counters: { value: number; suffix?: string; label: string }[];
};

/** About / story. Stage 4 pins this and swaps images per beat; Stage 3 is a plain stacked layout. */
export function Story({ eyebrow, title, beats, counters }: StoryProps) {
  return (
    <section id="story" aria-labelledby="story-title" className="py-(--space-section)">
      <div className="container-page flex flex-col gap-16">
        <header className="flex max-w-3xl flex-col gap-4">
          <p className="eyebrow text-muted">{eyebrow}</p>
          <h2 id="story-title" className="font-display text-h1 text-wine">
            {title}
          </h2>
        </header>

        <ol className="flex flex-col gap-16 md:gap-24">
          {beats.map((beat, i) => (
            <li key={beat.title} className="grid items-center gap-8 md:grid-cols-2 md:gap-16">
              <div className={`relative aspect-[4/5] overflow-hidden bg-peach ${i % 2 ? "md:order-2" : ""} ${i === 1 ? "rounded-arch" : ""}`}>
                <Image src={beat.image.src} alt={beat.image.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
              </div>
              <div className="flex max-w-md flex-col gap-4">
                <span className="font-display text-h2 text-terracotta italic" aria-hidden>
                  0{i + 1}
                </span>
                <h3 className="font-display text-h2 text-wine">{beat.title}</h3>
                <p className="text-body">{beat.text}</p>
              </div>
            </li>
          ))}
        </ol>

        <dl className="grid gap-8 border-t border-line pt-12 sm:grid-cols-3">
          {counters.map((c) => (
            <div key={c.label} className="flex flex-col gap-1">
              <dt className="order-2 text-small text-muted">{c.label}</dt>
              <dd className="order-1 font-display text-h1 text-wine">
                {c.value}
                {c.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
