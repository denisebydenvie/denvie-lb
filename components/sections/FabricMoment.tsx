import { AutoplayVideo } from "@/components/ui/AutoplayVideo";

export type FabricMomentProps = { line: string; caption: string; video: { src: string; poster: string; label: string } };

/** A quiet band with a fabric close-up in an arch. Stage 4 grows the arch mask on scroll. */
export function FabricMoment({ line, caption, video }: FabricMomentProps) {
  return (
    <section aria-label={caption} className="bg-velvet py-(--space-section) text-cream on-dark">
      <div className="container-page flex flex-col items-center gap-10 text-center">
        <div className="aspect-[3/4] w-[min(70vw,24rem)] overflow-hidden rounded-arch">
          <AutoplayVideo src={video.src} poster={video.poster} label={video.label} className="size-full object-cover" />
        </div>
        <p className="max-w-3xl font-display text-h1 italic">{line}</p>
        <p className="eyebrow text-peach">{caption}</p>
      </div>
    </section>
  );
}
