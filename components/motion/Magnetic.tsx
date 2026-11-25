"use client";

import gsap from "gsap";
import { useRef, type ReactNode } from "react";
import { useMotion } from "./useMotion";

/** Pulls its child toward the pointer (fine pointers only), springing back on leave. */
export function Magnetic({ children, strength = 0.3, className = "" }: { children: ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);

  useMotion(
    ref,
    (intensity) => {
      const el = ref.current!;
      const target = el.firstElementChild as HTMLElement;
      const xTo = gsap.quickTo(target, "x", { duration: 0.4, ease: "power3.out" });
      const yTo = gsap.quickTo(target, "y", { duration: 0.4, ease: "power3.out" });
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        xTo((e.clientX - (r.left + r.width / 2)) * strength * intensity);
        yTo((e.clientY - (r.top + r.height / 2)) * strength * intensity);
      };
      const leave = () => {
        xTo(0);
        yTo(0);
      };
      el.addEventListener("pointermove", move);
      el.addEventListener("pointerleave", leave);
      return () => {
        el.removeEventListener("pointermove", move);
        el.removeEventListener("pointerleave", leave);
        gsap.set(target, { x: 0, y: 0 });
      };
    },
    { query: "(hover: hover) and (pointer: fine)" },
  );

  return (
    // GSAP writes inline `scale: none` on the moved child, so the press scale lives on this wrapper.
    <div ref={ref} className={`inline-block transition-[scale] duration-(--dur-fast) ease-out active:scale-[0.97] ${className}`}>
      {children}
    </div>
  );
}
