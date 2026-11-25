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
  /** clip-path inset() values for the starting "window", e.g. "22% 10% 26% 10%" */
  insetPortrait: string;
  insetLandscape: string;
  /** Scroll length while pinned, in % of viewport height (scaled by motion intensity). */
  length?: number;
  className?: string;
  /** Overlay content. Elements with data-seq-drift="-1|1" drift sideways, data-seq-fade fades out. */
  children?: ReactNode;
};

const ARCH = "999px 999px 0px 0px";

/**
 * Pinned hero where scroll drives a muted video. Instead of seeking on every scroll tick
 * (choppy, and slow on phones), the video *plays* toward the time that matches the scroll
 * position, with its speed following the scroll, so the hardware decoder gives smooth 24 fps.
 * Scrolling back (or a big jump) seeks. If playback is blocked (e.g. iOS Low Power Mode),
 * it falls back to seeking only. The arch window opens and overlay text drifts/fades with scroll.
 * Static fallback (reduced motion / no JS): the poster inside the arch, rendered on the server.
 */
export function ScrollVideo({ portrait, landscape, alt, insetPortrait, insetLandscape, length = 220, className = "", children }: Props) {
  const root = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);

  useMotion(root, (intensity) => {
    const el = root.current!;
    const v = video.current!;
    const isPortrait = window.matchMedia("(orientation: portrait)").matches;
    const source = isPortrait ? portrait : landscape;
    const inset = isPortrait ? insetPortrait : insetLandscape;
    const state = { progress: 0 };
    let canPlay = true; // false when the browser refuses play() (Low Power Mode, data saver…)
    let lastSeek = 0;

    v.src = source.src;
    v.load();

    // Every tick: move the video toward the time that matches the scroll position.
    const sync = () => {
      if (!v.duration || v.readyState < 2) return;
      const target = state.progress * (v.duration - 0.05);
      const diff = target - v.currentTime;
      const now = performance.now();
      if (Math.abs(diff) < 0.03) {
        if (!v.paused) v.pause();
        return;
      }
      if (canPlay && diff > 0 && diff < 1.5) {
        // Forward and close: play, faster the further behind we are (smooth, no seeking).
        const rate = gsap.utils.clamp(0.5, 3, diff * 4);
        if (Math.abs(v.playbackRate - rate) > 0.2) v.playbackRate = rate;
        if (v.paused)
          v.play().catch(() => {
            canPlay = false;
          });
      } else if (now - lastSeek > 60 && !v.seeking) {
        // Backward, a big jump, or playback blocked: seek (throttled so seeks don't pile up).
        if (!v.paused) v.pause();
        v.currentTime = target;
        lastSeek = now;
      }
    };
    gsap.ticker.add(sync);

    const showVideo = () => (v.style.opacity = "1");
    v.addEventListener("loadeddata", showVideo, { once: true });

    gsap
      .timeline({
        defaults: { ease: "none" },
        scrollTrigger: { trigger: el, start: "top top", end: `+=${length * intensity}%`, pin: true, pinSpacing: true, scrub: true, anticipatePin: 1 },
      })
      .to(state, { progress: 1, duration: 1 }, 0)
      .fromTo("[data-seq-window]", { clipPath: `inset(${inset} round ${ARCH})` }, { clipPath: `inset(0% 0% 0% 0% round 0px 0px 0px 0px)`, duration: 0.55, ease: "power2.inOut" }, 0)
      .to("[data-seq-drift]", { xPercent: (_i: number, t: Element) => Number(t.getAttribute("data-seq-drift")) * 60 * intensity, autoAlpha: 0, duration: 0.45 }, 0)
      .to("[data-seq-fade]", { autoAlpha: 0, y: -24, duration: 0.25 }, 0);

    return () => {
      gsap.ticker.remove(sync);
      v.removeEventListener("loadeddata", showVideo);
      v.pause();
      v.removeAttribute("src");
      v.load();
      v.style.opacity = "0";
    };
  });

  return (
    <div ref={root} className={`relative h-svh overflow-hidden ${className}`}>
      <div
        data-seq-window
        className="absolute inset-0 overflow-hidden bg-peach [clip-path:inset(var(--seq-inset)_round_999px_999px_0px_0px)]"
        style={{ "--seq-inset-p": insetPortrait, "--seq-inset-l": insetLandscape } as React.CSSProperties}
      >
        <Image src={portrait.poster} alt={alt} fill preload sizes="100vw" className="object-cover landscape:hidden" />
        <Image src={landscape.poster} alt={alt} fill preload sizes="100vw" className="object-cover portrait:hidden" />
        <video ref={video} aria-hidden muted playsInline preload="auto" disablePictureInPicture className="absolute inset-0 size-full object-cover opacity-0" />
      </div>
      {children}
    </div>
  );
}
