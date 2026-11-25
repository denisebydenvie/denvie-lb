"use client";

import gsap from "gsap";
import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { useMotion } from "./useMotion";

export type FrameSet = {
  /** e.g. "/media/sequence/portrait/{i}.webp" ({i} = 1-based, zero-padded to 3) */
  pattern: string;
  count: number;
};

type Props = {
  portrait: FrameSet;
  landscape: FrameSet;
  alt: string;
  /** clip-path inset() values for the starting "window", e.g. "22% 10% 26% 10%" */
  insetPortrait: string;
  insetLandscape: string;
  /** Scroll length while pinned, in % of viewport height (scaled by motion intensity). */
  length?: number;
  className?: string;
  /** Overlay content. Elements with data-seq-drift="-1|1" drift sideways, data-seq-fade fades out. */
  children?: ReactNode;
};

const frameUrl = (set: FrameSet, i: number) => set.pattern.replace("{i}", String(i + 1).padStart(3, "0"));
const ARCH = "999px 999px 0px 0px";

/**
 * Pinned, scroll-scrubbed image sequence drawn to a canvas. The poster (frame 1) is rendered on
 * the server inside the same clip shape, so there is no layout shift and a static fallback for
 * reduced motion / no JS. Frames load after first paint (decoded, spread-out order), only for the
 * current orientation, and neighbouring frames crossfade.
 */
export function ScrollSequence({ portrait, landscape, alt, insetPortrait, insetLandscape, length = 220, className = "", children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);

  useMotion(root, (intensity) => {
    const el = root.current!;
    const cv = canvas.current!;
    const ctx = cv.getContext("2d")!;
    const isPortrait = window.matchMedia("(orientation: portrait)").matches;
    const set = isPortrait ? portrait : landscape;
    const inset = isPortrait ? insetPortrait : insetLandscape;
    const frames: HTMLImageElement[] = [];
    const ready: boolean[] = [];
    const state = { frame: 0 };
    let drawn = -1;
    let cancelled = false;
    let blend = true; // switched off for the session if drawing turns out to be slow on this device
    let slowDraws = 0;

    const paint = (img: HTMLImageElement, alpha: number) => {
      const { width: w, height: h } = cv;
      const s = Math.max(w / img.naturalWidth, h / img.naturalHeight); // object-fit: cover
      const dw = img.naturalWidth * s;
      const dh = img.naturalHeight * s;
      ctx.globalAlpha = alpha;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
    };
    // While scrolling slowly, crossfade the two frames around the scroll position so the image
    // moves continuously instead of stepping. Fast scrolling (or a slow device) draws one frame.
    // Falls back to the nearest decoded frame while others are still loading.
    const draw = (force = false) => {
      const f = state.frame;
      const step = Math.abs(f - drawn);
      if (!force && step < 0.01) return;
      const t0 = performance.now();
      const i = Math.floor(f);
      let base = i;
      while (base > 0 && !ready[base]) base--;
      if (!ready[base]) return;
      paint(frames[base], 1);
      const t = f - i;
      if (blend && step < 0.5 && base === i && t > 0.03 && t < 0.97 && ready[i + 1]) paint(frames[i + 1], t);
      ctx.globalAlpha = 1;
      drawn = f;
      if (performance.now() - t0 > 8 && ++slowDraws > 6) blend = false;
    };
    const resize = () => {
      // Never render the canvas larger than the frames themselves (no gain, more pixels to fill).
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      const scale = Math.min(dpr, (frames[0]?.naturalWidth || Infinity) / cv.clientWidth, (frames[0]?.naturalHeight || Infinity) / cv.clientHeight);
      cv.width = Math.round(cv.clientWidth * Math.max(scale, 1));
      cv.height = Math.round(cv.clientHeight * Math.max(scale, 1));
      draw(true);
    };

    // Decode off the main thread before first use. Load every 4th frame first so an early
    // scroll always has a nearby frame, then fill in the rest.
    const load = (i: number) =>
      new Promise<void>((done) => {
        const img = new window.Image();
        img.src = frameUrl(set, i);
        frames[i] = img;
        img
          .decode()
          .then(() => {
            if (cancelled) return;
            ready[i] = true;
            if (Math.abs(i - state.frame) < 4) draw(true);
          })
          .catch(() => {})
          .finally(done);
      });
    const order = [...Array(set.count).keys()].sort((a, b) => (a % 4 === 0 ? 0 : 1) - (b % 4 === 0 ? 0 : 1) || a - b).slice(1);
    load(0).then(() => {
      if (cancelled) return;
      resize();
      cv.style.opacity = "1";
    });
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200));
    const idleId = idle(
      async () => {
        for (let k = 0; k < order.length && !cancelled; k += 4) await Promise.all(order.slice(k, k + 4).map(load));
      },
      { timeout: 1200 },
    );

    window.addEventListener("resize", resize);

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: el, start: "top top", end: `+=${length * intensity}%`, pin: true, pinSpacing: true, scrub: true, anticipatePin: 1 }, // Lenis already smooths; no second lag
    });
    tl.to(state, { frame: set.count - 1, duration: 1, onUpdate: () => draw() }, 0)
      .fromTo("[data-seq-window]", { clipPath: `inset(${inset} round ${ARCH})` }, { clipPath: `inset(0% 0% 0% 0% round 0px 0px 0px 0px)`, duration: 0.55, ease: "power2.inOut" }, 0)
      .to("[data-seq-drift]", { xPercent: (_i: number, t: Element) => Number(t.getAttribute("data-seq-drift")) * 60 * intensity, autoAlpha: 0, duration: 0.45 }, 0)
      .to("[data-seq-fade]", { autoAlpha: 0, y: -24, duration: 0.25 }, 0);

    return () => {
      cancelled = true;
      window.removeEventListener("resize", resize);
      if (window.cancelIdleCallback && typeof idleId === "number") window.cancelIdleCallback(idleId);
      cv.style.opacity = "0";
    };
  });

  return (
    <div ref={root} className={`relative h-svh overflow-hidden ${className}`}>
      <div
        data-seq-window
        className="absolute inset-0 overflow-hidden bg-peach [clip-path:inset(var(--seq-inset)_round_999px_999px_0px_0px)]"
        style={{ "--seq-inset-p": insetPortrait, "--seq-inset-l": insetLandscape } as React.CSSProperties}
      >
        <Image src={frameUrl(portrait, 0)} alt={alt} fill preload sizes="100vw" className="object-cover landscape:hidden" />
        <Image src={frameUrl(landscape, 0)} alt={alt} fill preload sizes="100vw" className="object-cover portrait:hidden" />
        <canvas ref={canvas} aria-hidden className="absolute inset-0 size-full opacity-0" />
      </div>
      {children}
    </div>
  );
}
