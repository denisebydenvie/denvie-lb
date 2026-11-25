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
 * reduced motion / no JS. Frames load after first paint, only for the current orientation.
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
    const state = { frame: 0 };
    let cancelled = false;

    const draw = () => {
      // nearest loaded frame at or before the target
      let i = Math.round(state.frame);
      while (i > 0 && !frames[i]?.complete) i--;
      const img = frames[i];
      if (!img?.complete || !img.naturalWidth) return;
      const { width: w, height: h } = cv;
      const s = Math.max(w / img.naturalWidth, h / img.naturalHeight); // object-fit: cover
      const dw = img.naturalWidth * s;
      const dh = img.naturalHeight * s;
      ctx.drawImage(img, (w - dw) / 2, (h - dh) / 2, dw, dh);
    };
    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      cv.width = Math.round(cv.clientWidth * dpr);
      cv.height = Math.round(cv.clientHeight * dpr);
      draw();
    };

    // Load frame 1 now, the rest when the browser is idle.
    const load = (i: number) => {
      const img = new window.Image();
      img.decoding = "async";
      img.onload = () => !cancelled && Math.round(state.frame) >= i && draw();
      img.src = frameUrl(set, i);
      frames[i] = img;
    };
    load(0);
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 300));
    const idleId = idle(() => {
      for (let i = 1; i < set.count; i++) load(i);
    });
    frames[0].onload = () => {
      if (cancelled) return;
      resize();
      cv.style.opacity = "1";
    };

    window.addEventListener("resize", resize);

    const tl = gsap.timeline({
      defaults: { ease: "none" },
      scrollTrigger: { trigger: el, start: "top top", end: `+=${length * intensity}%`, pin: true, pinSpacing: true, scrub: 0.6, anticipatePin: 1 },
    });
    tl.to(state, { frame: set.count - 1, duration: 1, onUpdate: draw }, 0)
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
