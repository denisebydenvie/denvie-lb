"use client";

import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import type { RefObject } from "react";
import { useMotionIntensity } from "./MotionProvider";

const MOTION_OK = "(prefers-reduced-motion: no-preference)";

/**
 * Runs `setup` only when motion is allowed (user preference + config intensity > 0).
 * Everything created inside is reverted automatically on unmount or when the media query
 * stops matching (gsap.matchMedia inside useGSAP's context). `setup` may return a cleanup.
 * `query` narrows it further, e.g. "(min-width: 768px)".
 */
export function useMotion(
  scope: RefObject<HTMLElement | null>,
  setup: (intensity: number) => void | (() => void),
  { query, deps = [] }: { query?: string; deps?: unknown[] } = {},
) {
  const intensity = useMotionIntensity();
  useGSAP(
    () => {
      if (intensity <= 0) return;
      const mm = gsap.matchMedia();
      mm.add(query ? `${MOTION_OK} and ${query}` : MOTION_OK, () => setup(intensity));
    },
    { scope, dependencies: [intensity, ...deps] },
  );
}
