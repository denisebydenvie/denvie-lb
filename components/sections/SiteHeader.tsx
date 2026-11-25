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
    <header ref={header} className="fixed inset-x-0 top-0 z-40 border-b border-line bg-paper">
      <div className="container-page flex h-16 items-center justify-between gap-6">
        <Link href="/" className="shrink-0" aria-label={`${logo.alt}, home`}>
          <Image src={logo.src} alt={logo.alt} width={120} height={37} preload className="h-8 w-auto" />
        </Link>

        <nav aria-label="Main" className="hidden md:block">
          <ul className="flex items-center gap-8">
            {nav.map((item) => (
              <li key={item.href}>
                <Link href={item.href} className="relative text-small font-semibold after:absolute after:-bottom-1 after:left-0 after:h-px after:w-full after:origin-left after:scale-x-0 after:bg-wine after:transition-transform after:duration-(--dur-fast) hover:text-wine hover:after:scale-x-100">
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <a href={cta.href} target="_blank" rel="noopener noreferrer" className="hidden min-h-11 items-center rounded-pill bg-wine px-5 text-small font-semibold text-cream transition-[background-color,transform,scale] duration-(--dur-fast) hover:bg-velvet active:scale-[0.97] sm:inline-flex">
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

      {open && (
        <div id="mobile-menu" className="fixed inset-x-0 top-16 bottom-0 z-40 flex flex-col justify-between bg-paper p-(--space-gutter) md:hidden">
          <nav aria-label="Mobile">
            <ul className="flex flex-col gap-2">
              {nav.map((item, i) => (
                <li key={item.href} className="motion-safe:animate-[fade-in_250ms_var(--ease-out)_both]" style={{ animationDelay: `${(i + 1) * 40}ms` }}>
                  <Link href={item.href} onClick={() => setOpen(false)} className="block py-2 font-display text-h1 text-wine">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <a href={cta.href} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-12 items-center justify-center rounded-pill bg-wine px-6 font-semibold text-cream">
            {cta.label}
          </a>
        </div>
      )}
    </header>
  );
}
