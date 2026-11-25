"use client";

import gsap from "gsap";
import { useRef, type ReactNode } from "react";
import { useMotion } from "./useMotion";

/**
 * Moves its content against the scroll inside an overflow-hidden parent. The layer is oversized
 * (inset -8%) so edges never show; transform-only, so no layout shift.
 */
export function Parallax({ children, speed = 1 }: { children: ReactNode; speed?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(ref, (intensity) => {
    const amount = 6 * speed * intensity; // % of the layer height
    gsap.fromTo(ref.current, { yPercent: -amount }, { yPercent: amount, ease: "none", scrollTrigger: { trigger: ref.current!.parentElement, start: "top bottom", end: "bottom top", scrub: true } });
  });

  return (
    <div ref={ref} className="absolute inset-[-8%_0] will-change-transform">
      {children}
    </div>
  );
}
