"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import { useMotion } from "./useMotion";

/**
 * Slides an element (e.g. the header) up when scrolling down and back when scrolling up.
 * Publishes --header-offset on <html> (its height when shown, 0 when hidden) so sticky
 * elements below it (like the shop filter bar) can follow it instead of leaving a gap.
 */
export function useHideOnScroll(ref: RefObject<HTMLElement | null>, disabled = false) {
  useMotion(
    ref,
    () => {
      if (disabled) return;
      const el = ref.current!;
      const show = gsap.quickTo(el, "yPercent", { duration: 0.45, ease: "power3.out" });
      const root = document.documentElement;
      let hidden = false;
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const hide = self.direction === 1 && self.scroll() > 120;
          if (hide === hidden) return;
          hidden = hide;
          show(hide ? -100 : 0);
          root.style.setProperty("--header-offset", hide ? "0px" : `${el.offsetHeight}px`);
        },
      });
      return () => {
        st.kill();
        gsap.set(el, { yPercent: 0 });
        root.style.removeProperty("--header-offset");
      };
    },
    { deps: [disabled] },
  );
}
