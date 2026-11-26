"use client";

import gsap from "gsap";
import { useRef, type ReactNode } from "react";
import { useMotion } from "./useMotion";

type Step = { media: ReactNode; content: ReactNode };

/**
 * Pinned "story" steps: media wipes in per step while the text panel changes. Phones: picture on
 * top, text below. From md: text left, picture right. Static fallback (reduced motion): a list.
 */
export function ScrollSteps({ steps, length = 100 }: { steps: Step[]; length?: number }) {
  const root = useRef<HTMLDivElement>(null);

  useMotion(
    root,
    (intensity) => {
      const el = root.current!;
      el.dataset.pinned = "";
      const media = gsap.utils.toArray<HTMLElement>("[data-step-media]", el);
      const panels = gsap.utils.toArray<HTMLElement>("[data-step-panel]", el);
      gsap.set(media.slice(1), { clipPath: "inset(100% 0% 0% 0%)" });
      gsap.set(panels.slice(1), { autoAlpha: 0, y: 40 });

      const tl = gsap.timeline({
        defaults: { ease: "power2.inOut" },
        scrollTrigger: { trigger: el, start: "center center", end: `+=${(steps.length - 1) * length * intensity}%`, pin: true, pinSpacing: true, scrub: 0.8, anticipatePin: 1 },
      });
      for (let i = 1; i < steps.length; i++) {
        tl.to(media[i], { clipPath: "inset(0% 0% 0% 0%)", duration: 1 }, i - 1)
          .fromTo(media[i].querySelector("[data-step-zoom]") ?? media[i].firstElementChild, { scale: 1 + 0.15 * intensity }, { scale: 1, duration: 1 }, i - 1)
          .to(panels[i - 1], { autoAlpha: 0, y: -40, duration: 0.4 }, i - 1)
          .to(panels[i], { autoAlpha: 1, y: 0, duration: 0.5 }, i - 0.6);
      }
      return () => delete el.dataset.pinned;
    },
  );

  return (
    <div ref={root} className="group/steps">
      <ol className="flex flex-col gap-16 md:gap-24 group-data-pinned/steps:grid group-data-pinned/steps:h-[min(80svh,46rem)] group-data-pinned/steps:grid-rows-[minmax(0,1fr)_auto] group-data-pinned/steps:gap-6 md:group-data-pinned/steps:grid-cols-2 md:group-data-pinned/steps:grid-rows-1 md:group-data-pinned/steps:items-center md:group-data-pinned/steps:gap-16">
        {steps.map((step, i) => (
          <li key={i} className="grid items-center gap-8 md:grid-cols-2 md:gap-16 group-data-pinned/steps:contents">
            <div data-step-media className={`relative overflow-hidden group-data-pinned/steps:col-start-1 group-data-pinned/steps:row-start-1 group-data-pinned/steps:h-full md:group-data-pinned/steps:col-start-2 ${i % 2 ? "md:order-2 group-data-pinned/steps:order-none" : ""}`}>
              {step.media}
            </div>
            <div data-step-panel className="group-data-pinned/steps:col-start-1 group-data-pinned/steps:row-start-2 md:group-data-pinned/steps:row-start-1">
              {step.content}
            </div>
          </li>
        ))}
      </ol>
    </div>
  );
}
