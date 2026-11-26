"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { useHideOnScroll } from "@/components/motion/useHideOnScroll";
import type { Image as Img } from "@/lib/types";

export type SiteHeaderProps = {
  logo: Img;
  nav: { label: string; href: string }[];
  cta: { label: string; href: string };
};

export function SiteHeader({ logo, nav, cta }: SiteHeaderProps) {
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  useHideOnScroll(header, open);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header ref={header} className="fixed inset-x-0 top-0 z-40 border-b border-line bg-paper">
        <div className="container-page flex h-16 items-center justify-between gap-6">
          <Link href="/" className="shrink-0" aria-label={`${logo.alt}, home`}>
            <Image src={logo.src} alt={logo.alt} width={120} height={37} preload className="h-8 w-auto" />
          </Link>

          <nav aria-label="Main" className="hidden md:block">
            <ul className="flex items-center gap-8">
              {nav.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="relative text-small font-semibold after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-wine after:transition-transform after:duration-(--dur-fast) hover:text-wine hover:after:scale-x-100"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="flex items-center gap-3">
            <a
              href={cta.href}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden min-h-11 items-center rounded-pill bg-wine px-5 text-small font-semibold text-cream transition-[background-color,transform,scale] duration-(--dur-fast) hover:bg-velvet active:scale-[0.97] sm:inline-flex"
            >
              {cta.label}
            </a>
            <button
              type="button"
              className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-pill border border-line px-4 text-small font-semibold transition-transform duration-(--dur-fast) active:scale-[0.97] md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => setOpen((v) => !v)}
            >
              {open ? "Close" : "Menu"}
            </button>
          </div>
        </div>
      </header>

      {/* Outside <header>: the header is moved with a transform when it hides, and a fixed child of a
        transformed element is positioned against that element, not the screen (it collapsed on iOS).
        Always mounted so it can animate both ways: a curtain drops from the header, links rise in. */}
      <div
        id="mobile-menu"
        data-open={open}
        inert={!open}
        data-lenis-prevent
        className="group/menu invisible fixed inset-0 z-30 flex flex-col justify-between bg-paper px-(--space-gutter) pt-24 pb-[max(var(--space-gutter),env(safe-area-inset-bottom))] transition-[clip-path,visibility] duration-300 ease-(--ease-drawer) [clip-path:inset(0_0_100%_0)] data-[open=true]:visible data-[open=true]:duration-500 data-[open=true]:[clip-path:inset(0)] motion-reduce:transition-none md:hidden"
      >
        <nav aria-label="Mobile">
          <ul>
            {nav.map((item, i) => (
              <li key={item.href} className="overflow-hidden border-b border-line">
                <Link
                  href={item.href}
                  onClick={() => setOpen(false)}
                  style={{
                    transitionDelay: open ? `${150 + i * 60}ms` : "0ms",
                  }}
                  className="flex translate-y-full items-baseline justify-between py-3 font-display text-h1 text-wine opacity-0 transition-[translate,opacity] duration-500 ease-(--ease-out) group-data-[open=true]/menu:translate-y-0 group-data-[open=true]/menu:opacity-100 motion-reduce:transition-none"
                >
                  {item.label}
                  <span aria-hidden className="text-small font-semibold text-muted">
                    0{i + 1}
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </nav>
        <div
          style={{
            transitionDelay: open ? `${150 + nav.length * 60}ms` : "0ms",
          }}
          className="translate-y-4 opacity-0 transition-[translate,opacity] duration-500 ease-(--ease-out) group-data-[open=true]/menu:translate-y-0 group-data-[open=true]/menu:opacity-100 motion-reduce:transition-none"
        >
          <a
            href={cta.href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex min-h-12 items-center justify-center rounded-pill bg-wine px-6 font-semibold text-cream transition-[scale] duration-(--dur-fast) active:scale-[0.97]"
          >
            {cta.label}
          </a>
        </div>
      </div>
    </>
  );
}
