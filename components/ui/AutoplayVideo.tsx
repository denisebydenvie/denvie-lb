"use client";

import { useEffect, useRef } from "react";

/** Muted looping video that only plays when visible and when the user allows motion. Poster otherwise. */
export function AutoplayVideo({ src, poster, className = "", label }: { src: string; poster: string; className?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = ref.current;
    if (!video || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) video.play().catch(() => {});
      else video.pause();
    });
    io.observe(video);
    return () => io.disconnect();
  }, []);

  return <video ref={ref} className={className} poster={poster} muted loop playsInline preload="none" aria-label={label} src={src} />;
}
