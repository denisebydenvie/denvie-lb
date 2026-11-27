import { DepthArches } from "@/components/motion/DepthArches";
import { Magnetic } from "@/components/motion/Magnetic";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import type { Image } from "@/lib/types";

export type HeroProps = {
  eyebrow: string;
  /** Title words, the second set in italic, e.g. ["Denvie", "LB"]. */
  titleLines: [string, string];
  tagline: string;
  cta: { label: string; href: string };
  /** Wide photo painted inside the title letters (cut-out effect). Wine text if it fails to load. */
  titleFill: string;
  /** Photos along the 3D corridor (portrait, 3:4 crops well) and the film in the last arch. */
  arches: Image[];
  film: { src: string; poster: string; label: string };
};

/**
 * Pinned hero: the title sits at the mouth of a 3D corridor of arches; scrolling walks you down it
 * to a film at the end. Static 3D composition when motion is off.
 */
export function Hero({ eyebrow, titleLines, tagline, cta, titleFill, arches, film }: HeroProps) {
  return (
    <section aria-labelledby="hero-title" className="-mt-16">
      <DepthArches arches={arches} film={film}>
        {/* Soft paper glow behind the text so it reads over the arches. */}
        <div
          data-depth-fade
          aria-hidden
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_40%_32%_at_50%_50%,var(--color-paper)_30%,transparent_100%)] portrait:bg-[radial-gradient(ellipse_70%_30%_at_50%_50%,var(--color-paper)_30%,transparent_100%)]"
        />
        <div data-depth-fade className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center gap-[2.5svh] px-(--space-gutter) pt-16 text-center">
          <p className="eyebrow text-muted">{eyebrow}</p>
          {/* Cut-out title: the photo is clipped to the letters (static; the title fades out on scroll).
              A velvet tint over it keeps bright decals from breaking up the letters. */}
          <h1
            id="hero-title"
            className="bg-wine bg-cover bg-center px-[0.05em] pb-[0.06em] font-display text-[min(var(--text-display),19vw,20svh)] leading-none font-black tracking-[-0.02em] text-transparent"
            style={{ backgroundImage: `linear-gradient(rgb(90 26 36 / 0.42), rgb(90 26 36 / 0.42)), url(${titleFill})`, WebkitBackgroundClip: "text", backgroundClip: "text" }}
          >
            {titleLines[0]} <span className="italic">{titleLines[1]}</span>
          </h1>
          <SplitReveal by="words" immediate delay={0.4} className="max-w-sm font-display text-h3 text-ink">
            {tagline}
          </SplitReveal>
          <Magnetic className="pointer-events-auto">
            <ButtonLink href={cta.href}>{cta.label}</ButtonLink>
          </Magnetic>
        </div>
      </DepthArches>
    </section>
  );
}
