"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { usePathname } from "next/navigation";
import { createContext, useContext, useEffect, useRef, type ReactNode } from "react";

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
    const onClick = (e: MouseEvent) => (e.target as Element | null)?.closest?.('a[href^="/"]') && save();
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
    // syncTouch: touch scrolling also runs through this frame loop, so the scrubbed hero (pin, arch,
    // video) moves in step with the finger instead of lagging native iOS scroll by a frame.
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

  useEffect(() => {
    if (prevPath.current === pathname) return;
    prevPath.current = pathname;
    const target = fromHistory.current ? (positions.current.get(pathname) ?? 0) : 0;
    fromHistory.current = false;
    const l = lenis.current;
    if (!l) return; // native scroll: the browser and Next.js restore it themselves
    // Wait a frame so the new page's ScrollTriggers (pins add height) exist, then measure and jump.
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh();
      l.resize(); // Lenis caches the page height; without this it clamps to the previous page's
      l.scrollTo(target, { immediate: true, force: true });
    });
    return () => cancelAnimationFrame(id);
  }, [pathname]);

  return <MotionContext value={{ intensity }}>{children}</MotionContext>;
}
