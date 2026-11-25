import { ScrubClip } from "@/components/motion/ScrubClip";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { AutoplayVideo } from "@/components/ui/AutoplayVideo";

export type FabricMomentProps = { line: string; caption: string; video: { src: string; poster: string; label: string } };

/** A quiet band with a fabric close-up in an arch. Stage 4 grows the arch mask on scroll. */
export function FabricMoment({ line, caption, video }: FabricMomentProps) {
  return (
    <section aria-label={caption} className="bg-velvet py-(--space-section) text-cream on-dark">
      <div className="container-page flex flex-col items-center gap-10 text-center">
        <ScrubClip
          className="aspect-[3/4] w-[min(80vw,28rem)] overflow-hidden"
          from="inset(22% 24% 0% 24% round 999px 999px 0px 0px)"
          to="inset(0% 0% 0% 0% round 999px 999px 0px 0px)"
        >
          <AutoplayVideo src={video.src} poster={video.poster} label={video.label} className="size-full object-cover" />
        </ScrubClip>
        <SplitReveal as="p" className="max-w-3xl font-display text-h1 italic">
          {line}
        </SplitReveal>
        <p className="eyebrow text-peach">{caption}</p>
      </div>
    </section>
  );
}
