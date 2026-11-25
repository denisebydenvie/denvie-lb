"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { createContext, useContext, useEffect, type ReactNode } from "react";

gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
// Phones resize the viewport when the address bar shows/hides; re-measuring pins then makes them jump.
ScrollTrigger.config({ ignoreMobileResize: true });

const MotionContext = createContext({ intensity: 1 });

/** Global motion intensity from the client config (0 = static site, 1 = full motion). */
export const useMotionIntensity = () => useContext(MotionContext).intensity;

/** Smooth scroll (Lenis) driven by GSAP's ticker so ScrollTrigger stays in sync. */
export function MotionProvider({ intensity, children }: { intensity: number; children: ReactNode }) {
  useEffect(() => {
    if (intensity <= 0 || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const lenis = new Lenis({ lerp: 0.09, anchors: { offset: -64 }, autoToggle: true });
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);
    return () => {
      gsap.ticker.remove(tick);
      gsap.ticker.lagSmoothing(500, 33);
      lenis.destroy();
    };
  }, [intensity]);

  return <MotionContext value={{ intensity }}>{children}</MotionContext>;
}
