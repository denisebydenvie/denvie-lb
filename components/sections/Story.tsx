import Image from "next/image";
import { Counter } from "@/components/motion/Counter";
import { ScrollSteps } from "@/components/motion/ScrollSteps";
import { SplitReveal } from "@/components/motion/SplitReveal";
import type { Image as Img } from "@/lib/types";

export type StoryProps = {
  /** Optional small label above the heading; leave out when the heading already names the section. */
  eyebrow?: string;
  title: string;
  beats: { title: string; text: string; image: Img }[];
  counters: { value: number; suffix?: string; label: string }[];
};

/** About / story: pinned beats (text changes, images wipe in) and counters. Stacked list when static. */
export function Story({ eyebrow, title, beats, counters }: StoryProps) {
  return (
    <section id="story" aria-labelledby="story-title" className="py-(--space-section)">
      <div className="container-page flex flex-col gap-16">
        <header className="flex max-w-3xl flex-col gap-4">
          {eyebrow && <p className="eyebrow text-muted">{eyebrow}</p>}
          <SplitReveal as="h2" id="story-title" className="font-display text-h1 text-wine">
            {title}
          </SplitReveal>
        </header>

        <ScrollSteps
          steps={beats.map((beat, i) => ({
            media: (
              <div className={`relative aspect-[4/5] overflow-hidden bg-peach group-data-pinned/steps:aspect-auto group-data-pinned/steps:size-full group-data-pinned/steps:rounded-arch ${i === 1 ? "rounded-arch" : ""}`}>
                <div data-step-zoom className="absolute inset-0 will-change-transform">
                  <Image src={beat.image.src} alt={beat.image.alt} fill sizes="(min-width: 768px) 45vw, 100vw" className="object-cover" />
                </div>
              </div>
            ),
            content: (
              <div className="flex max-w-md flex-col gap-4">
                <span className="font-display text-h2 text-terracotta italic" aria-hidden>
                  0{i + 1}
                </span>
                <h3 className="font-display text-h2 text-wine">{beat.title}</h3>
                <p className="text-body">{beat.text}</p>
              </div>
            ),
          }))}
        />

        <dl className="grid gap-8 border-t border-line pt-12 sm:grid-cols-3">
          {counters.map((c) => (
            <div key={c.label} className="flex flex-col gap-1">
              <dt className="order-2 text-small text-muted">{c.label}</dt>
              <dd className="order-1 font-display text-h1 text-wine">
                <Counter value={c.value} suffix={c.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
