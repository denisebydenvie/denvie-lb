"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import { useMotion } from "./useMotion";

/** Slides an element (e.g. the header) up when scrolling down and back when scrolling up. */
export function useHideOnScroll(ref: RefObject<HTMLElement | null>, disabled = false) {
  useMotion(
    ref,
    () => {
      if (disabled) return;
      const el = ref.current!;
      const show = gsap.quickTo(el, "yPercent", { duration: 0.45, ease: "power3.out" });
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => show(self.direction === 1 && self.scroll() > 120 ? -100 : 0),
      });
      return () => {
        st.kill();
        gsap.set(el, { yPercent: 0 });
      };
    },
    { deps: [disabled] },
  );
}
