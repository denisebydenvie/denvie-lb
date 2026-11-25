"use client";

import gsap from "gsap";
import { useRef, type ReactNode } from "react";
import { useMotion } from "./useMotion";

/**
 * Grows a clip-path window as it scrolls through the viewport (e.g. an arch opening up).
 * `from`/`to` are clip-path values with the same shape. Static: shows the `to` state.
 */
export function ScrubClip({ children, from, to, className = "" }: { children: ReactNode; from: string; to: string; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(ref, (intensity) => {
    gsap
      .timeline({ scrollTrigger: { trigger: ref.current, start: "top 85%", end: "center 45%", scrub: 0.6 } })
      .fromTo(ref.current, { clipPath: from }, { clipPath: to, ease: "power1.out" }, 0)
      .fromTo(ref.current!.firstElementChild, { scale: 1 + 0.2 * intensity }, { scale: 1, ease: "power1.out" }, 0);
  });

  return (
    <div ref={ref} className={className} style={{ clipPath: to }}>
      {children}
    </div>
  );
}
