"use client";

import gsap from "gsap";
import { useRef } from "react";
import { useMotion } from "./useMotion";

/** Counts up to `value` when scrolled into view. Server/static render shows the final value. */
export function Counter({ value, suffix = "" }: { value: number; suffix?: string }) {
  const ref = useRef<HTMLSpanElement>(null);

  useMotion(ref, () => {
    const el = ref.current!;
    const obj = { n: 0 };
    gsap.to(obj, {
      n: value,
      duration: 1.6,
      ease: "power2.out",
      scrollTrigger: { trigger: el, start: "top 90%", once: true },
      onUpdate: () => (el.textContent = `${Math.round(obj.n)}${suffix}`),
    });
    el.textContent = `0${suffix}`;
    return () => void (el.textContent = `${value}${suffix}`);
  });

  return (
    <span ref={ref} className="tabular-nums">
      {value}
      {suffix}
    </span>
  );
}
