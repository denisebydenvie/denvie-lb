"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import type { RefObject } from "react";
import { useMotion } from "./useMotion";

/**
 * Slides an element (e.g. the header) up when scrolling down and back when scrolling up.
 * Publishes --header-offset (its height when shown, 0 when hidden) on elements marked
 * [data-follow-header] only, so a sticky bar can follow it. Not on <html>: an inherited variable
 * there restyles the whole page, which stuttered the first frames of the hero scroll.
 */
export function useHideOnScroll(ref: RefObject<HTMLElement | null>, disabled = false) {
  useMotion(
    ref,
    () => {
      if (disabled) return;
      const el = ref.current!;
      const show = gsap.quickTo(el, "yPercent", { duration: 0.45, ease: "power3.out" });
      const height = el.offsetHeight; // measured once, never inside the scroll frame
      const followers = document.querySelectorAll<HTMLElement>("[data-follow-header]");
      let hidden = false;
      // Own direction tracking: a freshly created trigger reports "down" on its first update (it hid
      // the header when the mobile menu closed, without any scroll).
      let lastY = window.scrollY;
      const st = ScrollTrigger.create({
        start: 0,
        end: "max",
        onUpdate: (self) => {
          const y = self.scroll();
          if (y === lastY) return;
          const hide = y > lastY && y > 120;
          lastY = y;
          if (hide === hidden) return;
          hidden = hide;
          show(hide ? -100 : 0);
          followers.forEach((f) => f.style.setProperty("--header-offset", hide ? "0px" : `${height}px`));
        },
      });
      return () => {
        st.kill();
        gsap.set(el, { yPercent: 0 });
        followers.forEach((f) => f.style.removeProperty("--header-offset"));
      };
    },
    { deps: [disabled] },
  );
}
