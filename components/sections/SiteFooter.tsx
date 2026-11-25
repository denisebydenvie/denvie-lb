import Image from "next/image";
import Link from "next/link";
import { SplitReveal } from "@/components/motion/SplitReveal";
import type { Image as Img, SiteSettings } from "@/lib/types";

export type SiteFooterProps = {
  logo: Img;
  closingLine: string;
  nav: { label: string; href: string }[];
  settings: SiteSettings;
  smallPrint: string;
};

export function SiteFooter({ logo, closingLine, nav, settings, smallPrint }: SiteFooterProps) {
  return (
    <footer className="on-dark bg-velvet pt-(--space-section) pb-10 text-cream">
      <div className="container-page flex flex-col gap-16">
        <SplitReveal as="p" className="max-w-4xl font-display text-h1">
          {closingLine}
        </SplitReveal>

        <div className="grid gap-10 border-t border-line-light pt-10 sm:grid-cols-2 lg:grid-cols-4">
          <Image src={logo.src} alt={logo.alt} width={180} height={55} className="h-12 w-auto" />
          <nav aria-label="Footer">
            <ul className="flex flex-col gap-2">
              {nav.map((n) => (
                <li key={n.href}>
                  <Link href={n.href} className="text-small underline-offset-4 hover:text-peach hover:underline">
                    {n.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
          <address className="text-small text-peach not-italic">
            {settings.address.lines.map((l) => (
              <span key={l} className="block">
                {l}
              </span>
            ))}
          </address>
          <ul className="flex flex-col gap-2" aria-label="Social media">
            {settings.socials.map((s) => (
              <li key={s.url}>
                <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-small font-semibold underline-offset-4 hover:text-peach hover:underline">
                  {s.label} <span aria-hidden>↗</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <p className="text-small text-peach">{smallPrint}</p>
      </div>
    </footer>
  );
}
