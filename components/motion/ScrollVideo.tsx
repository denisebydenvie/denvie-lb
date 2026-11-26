"use client";

import gsap from "gsap";
import Image from "next/image";
import { useRef, type ReactNode } from "react";
import { useMotion } from "./useMotion";

export type VideoSource = { src: string; poster: string };

type Props = {
  portrait: VideoSource;
  landscape: VideoSource;
  alt: string;
  /** Starting "window" as inset() values (top right bottom left), e.g. "22% 10% 26% 10%" */
  insetPortrait: string;
  insetLandscape: string;
  /** Scroll length while pinned, in % of viewport height (scaled by motion intensity). */
  length?: number;
  className?: string;
  /** Overlay content. Elements with data-seq-drift="-1|1" drift sideways, data-seq-fade fades out. */
  children?: ReactNode;
};

const parseInset = (s: string) => s.split(/\s+/).map((v) => parseFloat(v) / 100) as [number, number, number, number];

/**
 * Pinned hero: an arched window that opens to full screen over a scroll-driven video.
 *
 * Performance (see the animation-performance skill):
 * - The window opens with transform only: the window scales from the arch to full screen while
 *   the video inside is counter-scaled by the exact inverse, so the picture stays put and nothing
 *   repaints. The arch's rounded top is a background-coloured cap that fades out (opacity only).
 * - The video *plays* at the scroll's own speed instead of seeking per tick, so the hardware
 *   decoder keeps it smooth. It seeks only for scroll-back or big jumps, or if play() is blocked.
 * Static fallback (reduced motion / no JS): a CSS clip-path arch around the poster.
 */
export function ScrollVideo({ portrait, landscape, alt, insetPortrait, insetLandscape, length = 220, className = "", children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const win = useRef<HTMLDivElement>(null);
  const inner = useRef<HTMLDivElement>(null);
  const cap = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useMotion(root, (intensity) => {
    const el = root.current!;
    const w = win.current!;
    const content = inner.current!;
    const archCap = cap.current!;
    const v = video.current!;
    const isPortrait = window.matchMedia("(orientation: portrait)").matches;
    const source = isPortrait ? portrait : landscape;
    const [top, right, bottom, left] = parseInset(isPortrait ? insetPortrait : insetLandscape);
    const sx0 = 1 - left - right;
    const sy0 = 1 - top - bottom;
    const state = { progress: 0, open: 0 };

    // --- Window: switch from the static clip-path to compositor-only transforms ---------------
    let W = w.clientWidth;
    let H = w.clientHeight;
    w.style.clipPath = "none";
    w.style.transformOrigin = content.style.transformOrigin = "0 0";
    // Measured: without this Chrome re-rasterizes the scaling layers on every frame.
    w.style.willChange = content.style.willChange = "transform";
    const layout = () => {
      W = w.clientWidth;
      H = w.clientHeight;
      // In the window's own (scaled) coordinates, so it renders as a true semicircle at the start.
      archCap.style.height = `${(sx0 * W) / 2 / sy0}px`;
      render();
    };
    const render = () => {
      const e = state.open;
      const sx = sx0 + (1 - sx0) * e;
      const sy = sy0 + (1 - sy0) * e;
      const tx = left * W * (1 - e);
      const ty = top * H * (1 - e);
      w.style.transform = `translate(${tx}px, ${ty}px) scale(${sx}, ${sy})`;
      content.style.transform = `scale(${1 / sx}, ${1 / sy}) translate(${-tx}px, ${-ty}px)`;
      // Keep the arch until the window is mostly open (it flattens as it widens), then fade it.
      archCap.style.opacity = String(gsap.utils.clamp(0, 1, 1 - (e - 0.4) / 0.5));
    };
    layout();
    window.addEventListener("resize", layout);

    // --- Video: follow the scroll's own speed -------------------------------------------------
    v.src = source.src;
    v.load();
    let canPlay = true; // false when the browser refuses play() (iOS Low Power Mode, data saver…)
    let lastSeek = 0;
    let lastTarget = 0;
    let lastTime = performance.now();
    let speed = 0; // video-seconds per second, smoothed
    let stillSince = 0;

    const sync = () => {
      const now = performance.now();
      const dt = Math.max((now - lastTime) / 1000, 0.001);
      lastTime = now;
      if (!v.duration || v.readyState < 2) return;
      const target = state.progress * (v.duration - 0.05);
      speed = speed * 0.8 + ((target - lastTarget) / dt) * 0.2;
      lastTarget = target;
      const diff = target - v.currentTime;

      if (Math.abs(speed) < 0.02) stillSince ||= now;
      else stillSince = 0;
      const settled = stillSince && now - stillSince > 150;

      if (settled && Math.abs(diff) < 0.05) {
        if (!v.paused) v.pause();
        return;
      }
      if (canPlay && diff > -0.08 && diff < 1.2 && speed >= -0.02) {
        // Forward: play at the scroll's speed plus a gentle correction; change rate in coarse steps.
        // Rounded to 0.05 steps, then clamped: browsers reject rates below ~0.0625.
        const rate = gsap.utils.clamp(0.1, 4, Math.round((speed + diff * 1.5) * 20) / 20);
        if (Math.abs(v.playbackRate - rate) >= 0.05) v.playbackRate = rate;
        if (v.paused)
          v.play().catch(() => {
            canPlay = false;
          });
      } else if (now - lastSeek > 80 && !v.seeking) {
        // Backward, a big jump, or playback blocked: seek (throttled so seeks don't pile up).
        if (!v.paused) v.pause();
        v.currentTime = target;
        lastSeek = now;
      }
    };
    gsap.ticker.add(sync);

    // Once the video shows, hide the posters under it so they aren't re-rasterized while scaling.
    const posters = content.querySelectorAll<HTMLElement>("img");
    const showVideo = () => {
      v.style.opacity = "1";
      posters.forEach((p) => (p.style.visibility = "hidden"));
      // Warm up the decoder now, so the first scroll doesn't pay its start-up cost (a visible hitch).
      v.play()
        .then(() => {
          if (state.progress === 0) {
            v.pause();
            v.currentTime = 0;
          }
        })
        .catch(() => {
          canPlay = false;
        });
    };
    v.addEventListener("loadeddata", showVideo, { once: true });

    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: `+=${length * intensity}%`, pin: true, pinSpacing: true, scrub: true, anticipatePin: 1 },
      })
      .to(state, { progress: 1, duration: 1 }, 0)
      .to(state, { open: 1, duration: 0.55, ease: "power2.inOut", onUpdate: render }, 0)
      .to("[data-seq-drift]", { xPercent: (_i: number, t: Element) => Number(t.getAttribute("data-seq-drift")) * 60 * intensity, autoAlpha: 0, duration: 0.45 }, 0)
      .to("[data-seq-fade]", { autoAlpha: 0, y: -24, duration: 0.25 }, 0);

    return () => {
      gsap.ticker.remove(sync);
      window.removeEventListener("resize", layout);
      v.removeEventListener("loadeddata", showVideo);
      v.pause();
      v.removeAttribute("src");
      v.load();
      v.style.opacity = "0";
      w.style.clipPath = w.style.transform = w.style.transformOrigin = w.style.willChange = "";
      content.style.transform = content.style.transformOrigin = content.style.willChange = "";
      posters.forEach((p) => (p.style.visibility = ""));
      archCap.style.opacity = "0";
    };
  });

  return (
    <div ref={root} className={`relative h-svh overflow-hidden ${className}`}>
      <div
        ref={win}
        data-seq-window
        className="absolute inset-0 overflow-hidden bg-peach [clip-path:inset(var(--seq-inset)_round_999px_999px_0px_0px)]"
        style={{ "--seq-inset-p": insetPortrait, "--seq-inset-l": insetLandscape } as React.CSSProperties}
      >
        <div ref={inner} className="absolute inset-0">
          <Image src={portrait.poster} alt={alt} fill preload sizes="100vw" className="object-cover landscape:hidden" />
          <Image src={landscape.poster} alt={alt} fill preload sizes="100vw" className="object-cover portrait:hidden" />
          <video ref={video} aria-hidden muted playsInline preload="auto" disablePictureInPicture className="absolute inset-0 size-full object-cover opacity-0" />
        </div>
        {/* Rounded arch top while motion runs (the static fallback uses clip-path instead). */}
        <div ref={cap} aria-hidden className="pointer-events-none absolute inset-x-0 top-0 opacity-0">
          <svg viewBox="0 0 2 1" preserveAspectRatio="none" className="size-full fill-paper">
            <path d="M0 0H2V1A1 1 0 0 0 0 1Z" />
          </svg>
        </div>
      </div>
      {children}
    </div>
  );
}
