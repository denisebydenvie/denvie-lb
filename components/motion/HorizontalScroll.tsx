"use client";

import gsap from "gsap";
import { useRef, type ReactNode } from "react";
import { useMotion } from "./useMotion";

/**
 * Pins its section and drives the track sideways with vertical scroll (from md up), with a
 * progress line. Static fallback: a native, swipeable scroll-snap row.
 */
export function HorizontalScroll({ header, children, label, className = "" }: { header: ReactNode; children: ReactNode; label: string; className?: string }) {
  const root = useRef<HTMLDivElement>(null);

  useMotion(
    root,
    () => {
      const el = root.current!;
      const track = el.querySelector<HTMLElement>("[data-track]")!;
      el.dataset.pinned = "";
      const distance = () => track.scrollWidth - track.clientWidth;
      gsap
        .timeline({
          scrollTrigger: { trigger: el, start: "top top", end: () => `+=${distance()}`, pin: true, pinSpacing: true, scrub: 0.8, invalidateOnRefresh: true, anticipatePin: 1 },
        })
        .to(track.children, { x: () => -distance(), ease: "none" }, 0)
        .fromTo("[data-track-progress]", { scaleX: 0 }, { scaleX: 1, ease: "none" }, 0);
      return () => delete el.dataset.pinned;
    },
    { query: "(min-width: 768px)" },
  );

  // Children marked [data-sway] swing like clothes on a rail when the track moves (all widths:
  // pinned scroll on md+, native swipe below), and spring back when it stops. Rotation only.
  useMotion(root, (intensity) => {
    const el = root.current!;
    const track = el.querySelector<HTMLElement>("[data-track]")!;
    const items = gsap.utils.toArray<HTMLElement>("[data-sway]", el);
    if (!items.length) return;
    const swing = items.map((it) => gsap.quickTo(it, "rotation", { duration: 1.6, ease: "elastic.out(1, 0.3)" }));
    const pos = () => ("pinned" in el.dataset ? window.scrollY : track.scrollLeft);
    let last = pos();
    let current = 0;
    const tick = () => {
      const p = pos();
      // Moving the rail left makes the bottoms trail right (counter-clockwise).
      const target = gsap.utils.clamp(-6, 6, -(p - last) * 0.3 * intensity);
      last = p;
      if (Math.abs(target - current) < 0.25) return;
      current = target;
      swing.forEach((to) => to(target));
    };
    // Tick only while on screen. An observer (not a ScrollTrigger) because it sees the real position
    // during the pin and reports straight away when the section is already visible.
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        last = pos();
        gsap.ticker.add(tick);
      } else {
        gsap.ticker.remove(tick);
        current = 0;
        swing.forEach((to) => to(0));
      }
    });
    io.observe(el);
    return () => {
      gsap.ticker.remove(tick);
      io.disconnect();
      gsap.set(items, { rotation: 0 });
    };
  });

  return (
    <div ref={root} className={`group/h flex flex-col justify-center overflow-x-clip group-data-pinned/h:min-h-svh ${className}`}>
      {header}
      <ul
        data-track
        data-lenis-prevent-horizontal
        aria-label={label}
        className="container-page mt-10 flex snap-x snap-mandatory scroll-px-(--space-gutter) gap-5 overflow-x-auto pb-6 sm:gap-8 group-data-pinned/h:snap-none group-data-pinned/h:overflow-visible"
      >
        {children}
      </ul>
      <div className="container-page hidden group-data-pinned/h:block">
        <div className="h-px bg-line">
          <div data-track-progress className="h-px origin-left bg-brass" />
        </div>
      </div>
    </div>
  );
}
