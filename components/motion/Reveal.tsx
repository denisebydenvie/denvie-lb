"use client";

import gsap from "gsap";
import { useRef, type ReactNode } from "react";
import { useMotion } from "./useMotion";

/**
 * Scroll-in reveal. "clip": wipes up from the bottom while the first child settles from a slight
 * zoom (for images). "fade": a short fade-up (for text blocks). Instant when motion is off.
 */
export function Reveal({ children, variant = "fade", className = "", delay = 0 }: { children: ReactNode; variant?: "fade" | "clip"; className?: string; delay?: number }) {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(ref, (intensity) => {
    const el = ref.current!;
    const trigger = { trigger: el, start: "top 88%", once: true };
    if (variant === "clip") {
      gsap
        .timeline({ scrollTrigger: trigger, delay })
        .from(el, { clipPath: "inset(100% 0% 0% 0%)", duration: 1.2, ease: "expo.out" })
        .from(el.firstElementChild, { scale: 1 + 0.1 * intensity, duration: 1.6, ease: "expo.out" }, 0);
    } else {
      gsap.from(el, { autoAlpha: 0, y: 16 * intensity, duration: 0.8, ease: "power3.out", delay, scrollTrigger: trigger });
    }
  });

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
