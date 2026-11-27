"use client";

import gsap from "gsap";
import Image from "next/image";
import { useRef, type CSSProperties, type ReactNode } from "react";
import { AutoplayVideo } from "@/components/ui/AutoplayVideo";
import type { Image as Img } from "@/lib/types";
import { useMotion } from "./useMotion";

type Props = {
  /** Photos hung in arches down the corridor, alternating left/right. */
  arches: Img[];
  /** Looping film in the last, centred arch (plays normally, never scrubbed). */
  film: { src: string; poster: string; label: string };
  /** Scroll length while pinned, in % of viewport height (scaled by motion intensity).
   *  Default: about 37% per arch, so fewer arches also means a shorter scroll. */
  length?: number;
  className?: string;
  /** Front 2D layer. Elements with data-depth-fade fade out as the walk starts. */
  children?: ReactNode;
};

const GAP = 700; // px of depth between arches
const FIRST = -400; // depth of the nearest arch
const STOP = -300; // the walk ends with the film arch at this depth (scale ≈ 0.77, never upscaled)

/** Opacity for an arch at depth z (px, camera at 0): fog far away, fades as you pass it. */
const fog = (z: number, film = false) => {
  const far = Math.min(1, Math.max(film ? 0.45 : 0, (z + 5000) / 2400));
  return film ? far : Math.min(far, Math.max(0, -z / 200));
};

/**
 * Pinned 3D hero: scrolling walks you down a corridor of arches toward a film at the end.
 *
 * Performance (see the animation-performance skill):
 * - Each arch's place in 3D is plain CSS (globals.css, [data-arch]), so the server renders the
 *   finished scene. That is also the reduced-motion / no-JS version, and nothing shifts on load.
 * - Per frame, scroll changes ONE transform (the world's translateZ) and a few opacities: all
 *   compositor work, no layout and no repaint. Arches are rasterized once at their largest size and
 *   only ever shrink with distance, so they stay sharp.
 * - Desktop mouse: the scene tilts slightly toward the pointer (rotation on a wrapper, also compositor-only).
 */
export function DepthArches({ arches, film, length, className = "", children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const depths = [...arches.map((_, i) => FIRST - i * GAP), FIRST - arches.length * GAP];
  const filmZ = depths[depths.length - 1];

  useMotion(root, (intensity) => {
    const el = root.current!;
    const world = el.querySelector<HTMLElement>("[data-world]")!;
    const tilt = el.querySelector<HTMLElement>("[data-tilt]")!;
    const items = [...el.querySelectorAll<HTMLElement>("[data-arch]")];
    const state = { intro: 0, walk: 0 };
    const last: string[] = [];

    const render = () => {
      const wz = state.intro + state.walk;
      world.style.transform = `translate3d(0,0,${wz}px)`;
      items.forEach((it, k) => {
        const o = fog(depths[k] + wz, k === items.length - 1).toFixed(3);
        if (o === last[k]) return; // skip unchanged style writes
        last[k] = o;
        it.style.opacity = o;
        it.style.visibility = o === "0.000" ? "hidden" : "";
      });
    };

    // Entrance: the corridor glides in from the distance. Skipped if the no-JS fallback already showed it.
    if (performance.now() < 2400) gsap.fromTo(state, { intro: -1600 * intensity }, { intro: 0, duration: 1.8, ease: "expo.out", onUpdate: render });
    render();
    gsap.set(world, { visibility: "visible" });

    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: `+=${(length ?? 37 * (arches.length + 1)) * intensity}%`, pin: true, pinSpacing: true, scrub: true, anticipatePin: 1 },
      })
      .to(state, { walk: -filmZ + STOP, duration: 1, onUpdate: render }, 0)
      .to("[data-depth-fade]", { autoAlpha: 0, y: -30, duration: 0.14 }, 0);

    // Pointer tilt, fine pointers only.
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const rx = gsap.quickTo(tilt, "rotationX", { duration: 0.8, ease: "power3.out" });
    const ry = gsap.quickTo(tilt, "rotationY", { duration: 0.8, ease: "power3.out" });
    const move = (e: PointerEvent) => {
      ry(((e.clientX / innerWidth) * 2 - 1) * 3 * intensity);
      rx(-((e.clientY / innerHeight) * 2 - 1) * 2 * intensity);
    };
    if (fine) el.addEventListener("pointermove", move);

    return () => {
      el.removeEventListener("pointermove", move);
      world.style.transform = "";
      items.forEach((it) => (it.style.opacity = it.style.visibility = ""));
    };
  });

  return (
    <div
      ref={root}
      className={`relative h-svh overflow-hidden bg-paper bg-[radial-gradient(ellipse_at_50%_50%,var(--color-peach)_0%,transparent_55%)] [perspective:1400px] ${className}`}
    >
      <div data-tilt className="absolute inset-0 transform-3d">
        {/* Hidden until JS places it (no-preference only; CSS fallback after 2.5 s). */}
        <div data-world className="reveal-hold absolute inset-0 transform-3d">
          {arches.map((a, i) => (
            <figure key={a.src} data-arch style={archStyle(i, depths[i], fog(depths[i]))}>
              <Image src={a.src} alt={a.alt} fill sizes="(orientation: portrait) 40vw, 24vw" className="object-cover" />
            </figure>
          ))}
          <figure data-arch="film" style={{ "--side": 0, "--z": `${filmZ}px`, opacity: fog(filmZ, true) } as CSSProperties}>
            <AutoplayVideo {...film} className="size-full object-cover" />
          </figure>
        </div>
      </div>
      {children}
    </div>
  );
}

/** Alternates sides (left/right; in portrait upper-left/lower-right). */
const archStyle = (i: number, z: number, opacity: number) => ({ "--side": i % 2 ? 1 : -1, "--z": `${z}px`, opacity }) as CSSProperties;
