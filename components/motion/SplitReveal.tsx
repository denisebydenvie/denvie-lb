"use client";

import gsap from "gsap";
import { SplitText } from "gsap/SplitText";
import { useRef, type ElementType, type ReactNode } from "react";
import { useMotionIntensity } from "./MotionProvider";
import { useMotion } from "./useMotion";

type Props = {
  as?: ElementType;
  children: ReactNode;
  className?: string;
  id?: string;
  /** "lines" for headings, "words" for a word-by-word entrance. */
  by?: "lines" | "words";
  /** Play on load instead of when scrolled into view (for above-the-fold text). */
  immediate?: boolean;
  delay?: number;
};

/** Masked text reveal (lines or words). Re-splits on resize/font load. Plain text when motion is off. */
export function SplitReveal({ as: Tag = "div", children, className = "", id, by = "lines", immediate = false, delay = 0 }: Props) {
  const ref = useRef<HTMLElement>(null);
  const intensity = useMotionIntensity();
  const hold = immediate && intensity > 0;

  useMotion(ref, (intensity) => {
    const el = ref.current!;
    const split = SplitText.create(el, {
      type: by === "lines" ? "lines" : "words",
      mask: by,
      // aria-label is only valid on headings; elsewhere leave the split text readable as-is.
      aria: typeof Tag === "string" && /^h[1-6]$/.test(Tag) ? "auto" : "none",
      autoSplit: true,
      onSplit: (self) =>
        gsap.from(by === "lines" ? self.lines : self.words, {
          yPercent: 110,
          duration: 1.1,
          ease: "expo.out",
          stagger: by === "lines" ? 0.08 : 0.06,
          delay,
          ...(immediate ? {} : { scrollTrigger: { trigger: el, start: `top ${85 + 5 * (1 - intensity)}%`, once: true } }),
        }),
    });
    gsap.set(el, { visibility: "visible" });
    return () => split.revert();
  });

  return (
    <Tag ref={ref} id={id} className={`${className} ${hold ? "reveal-hold" : ""}`}>
      {children}
    </Tag>
  );
}
