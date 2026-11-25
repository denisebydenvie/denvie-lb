"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactNode } from "react";
import { useMotion } from "./useMotion";

/**
 * Endless marquee that speeds up with scroll velocity and eases back. Pauses on hover and when
 * off-screen. Static row when motion is off. `children` is rendered twice (the copy is aria-hidden).
 */
export function Marquee({ children, speed = 40, className = "" }: { children: ReactNode; speed?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(ref, (intensity) => {
    const track = ref.current!.firstElementChild as HTMLElement;
    const half = () => track.scrollWidth / 2;
    let x = 0;
    let boost = 0;
    let hovered = false;
    let visible = true;
    const set = gsap.quickSetter(track, "x", "px");

    const st = ScrollTrigger.create({
      trigger: ref.current,
      start: "top bottom",
      end: "bottom top",
      onToggle: (self) => (visible = self.isActive),
      onUpdate: (self) => (boost = Math.min(Math.abs(self.getVelocity()) / 300, 6) * intensity),
    });
    const tick = (_t: number, dt: number) => {
      if (!visible || hovered) return;
      boost *= 0.94;
      x -= ((speed * (1 + boost)) / 1000) * dt;
      if (-x >= half()) x += half();
      set(x);
    };
    gsap.ticker.add(tick);
    const enter = () => (hovered = true);
    const leave = () => (hovered = false);
    ref.current!.addEventListener("pointerenter", enter);
    ref.current!.addEventListener("pointerleave", leave);
    const node = ref.current!;
    return () => {
      gsap.ticker.remove(tick);
      st.kill();
      node.removeEventListener("pointerenter", enter);
      node.removeEventListener("pointerleave", leave);
    };
  });

  return (
    <div ref={ref} className={`overflow-hidden ${className}`}>
      <div className="flex w-max will-change-transform">
        <div className="flex shrink-0">{children}</div>
        <div className="flex shrink-0" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  );
}
