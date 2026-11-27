"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useLayoutEffect, useRef, type ReactNode } from "react";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
  // Phones resize the viewport when the address bar shows/hides; re-measuring pins then makes them jump.
  ScrollTrigger.config({ ignoreMobileResize: true });
}

const MotionContext = createContext({ intensity: 1 });

/** Global motion intensity from the client config (0 = static site, 1 = full motion). */
export const useMotionIntensity = () => useContext(MotionContext).intensity;

/**
 * Smooth scroll (Lenis) driven by GSAP's ticker so ScrollTrigger stays in sync.
 * Also owns scroll position across client navigations: a new page starts at the top, and
 * Back/Forward return to where you were, once the new page's pins have been measured.
 */
export function MotionProvider({ intensity, children }: { intensity: number; children: ReactNode }) {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();
  const prevPath = useRef(pathname);
  const positions = useRef(new Map<string, number>());
  const fromHistory = useRef(false);

  useEffect(() => {
    // Headings re-wrap when the web fonts arrive, which moves pin start/end positions.
    document.fonts?.ready.then(() => ScrollTrigger.refresh());
    // Save the position when navigation *starts* (link click, Back/Forward), before the next page
    // renders and the browser clamps the scroll to its height.
    const save = () => positions.current.set(prevPath.current, window.scrollY);
    const onClick = (e: MouseEvent) => {
      const link = (e.target as Element | null)?.closest?.('a[href^="/"]');
      if (!link) return;
      save();
      // An in-page "Back" link (data-back) returns to the saved position like the browser's Back.
      // Unlike browser Back, it's a normal navigation, so React plays the page transition with it.
      if (link.hasAttribute("data-back")) fromHistory.current = true;
    };
    const onPop = () => {
      save();
      fromHistory.current = true;
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", onPop);
    return () => {
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", onPop);
    };
  }, []);

  useEffect(() => {
    if (intensity <= 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    // syncTouch: touch scrolling also runs through this frame loop, so the pinned 3D hero
    // moves in step with the finger instead of lagging native iOS scroll by a frame.
    // shortcut: Lenis notes syncTouch can be unstable on iOS < 16; drop it if those users report jumps.
    const instance = new Lenis({ lerp: 0.09, syncTouch: true, anchors: { offset: -64 }, autoToggle: true, stopInertiaOnNavigate: true });
    lenis.current = instance;
    instance.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => instance.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      instance.destroy();
      lenis.current = null;
    };
  }, [intensity]);

  // A layout effect, so the scroll is restored inside the same commit as the new page. The browser
  // takes the "after" snapshot of a page transition right after it, and a photo flying back to its
  // card must land where the card really is. The page's pins are made in child layout effects,
  // which run before this one, so they can be measured here.
  useLayoutEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    const target = fromHistory.current ? (positions.current.get(pathname) ?? 0) : 0;
    fromHistory.current = false;
    const l = lenis.current;
    if (!l) return; // native scroll: the browser and Next.js restore it themselves
    const restore = () => {
      ScrollTrigger.refresh();
      l.resize(); // Lenis caches the page height; without this it clamps to the previous page's
      l.scrollTo(target, { immediate: true, force: true });
      ScrollTrigger.update();
      // Smoothed (scrubbed) animations would otherwise ease in from their start: jump them to the end.
      // (getTween() is a quickTo-style function here; its tween hangs off `.tween`.)
      ScrollTrigger.getAll().forEach((st) => {
        const scrub = st.getTween() as unknown as { tween?: gsap.core.Tween; progress?: (p: number) => void } | undefined;
        (scrub?.tween ?? scrub)?.progress?.(1);
      });
    };
    restore();
    if (!target) return;
    // The page may still be arriving (streamed, or compiled on demand in dev): until it is tall
    // enough, the scroll gets clamped short. Re-apply for up to 3 s until it sticks; stop as soon as
    // the user scrolls themselves, so this never fights them.
    let id = 0;
    let settled = 0;
    const end = performance.now() + 3000;
    const stop = () => {
      cancelAnimationFrame(id);
      window.removeEventListener("wheel", stop);
      window.removeEventListener("touchstart", stop);
      window.removeEventListener("keydown", stop);
    };
    const check = () => {
      if (Math.abs(window.scrollY - target) > 2) {
        settled = 0;
        restore();
      } else settled++;
      if (settled < 10 && performance.now() < end) id = requestAnimationFrame(check);
      else stop();
    };
    window.addEventListener("wheel", stop, { passive: true });
    window.addEventListener("touchstart", stop, { passive: true });
    window.addEventListener("keydown", stop);
    id = requestAnimationFrame(check);
    return stop;
  }, [pathname]);

  return <MotionContext value={{ intensity }}>{children}</MotionContext>;
}
