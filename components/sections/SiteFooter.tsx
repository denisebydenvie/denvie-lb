import Image from "next/image";
import Link from "next/link";
import { formatHours } from "@/lib/hours";
import type { Image as Img, SiteSettings } from "@/lib/types";

export type SiteFooterProps = {
  logo: Img;
  nav: { label: string; href: string }[];
  settings: SiteSettings;
  smallPrint: string;
};

export function SiteFooter({ logo, nav, settings, smallPrint }: SiteFooterProps) {
  return (
    // id="visit": the "Visit" menu link and "Visit us" product buttons land here (address + map).
    <footer id="visit" className="on-dark scroll-mt-16 bg-velvet pt-16 pb-10 text-cream">
      <div className="container-page flex flex-col gap-16">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">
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
          <div className="flex flex-col gap-6">
            <ul className="flex flex-col gap-2" aria-label="Find us">
              {settings.socials.map((s) => (
                <li key={s.url}>
                  <a href={s.url} target="_blank" rel="noopener noreferrer" className="text-small font-semibold underline-offset-4 hover:text-peach hover:underline">
                    {s.label} <span aria-hidden>↗</span>
                  </a>
                </li>
              ))}
              <li>
                <a href={settings.address.mapsUrl} target="_blank" rel="noopener noreferrer" className="text-small font-semibold underline-offset-4 hover:text-peach hover:underline">
                  Location <span aria-hidden>↗</span>
                </a>
              </li>
            </ul>
            <div className="flex flex-col gap-2">
              <h2 className="eyebrow text-peach">Opening hours</h2>
              <dl className="flex flex-col gap-1 text-small">
                {settings.hours.map((h) => (
                  <div key={h.label} className="flex justify-between gap-4">
                    <dt>{h.label}</dt>
                    <dd className="font-semibold">{formatHours(h)}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </div>

        <p className="text-small text-peach">{smallPrint}</p>
      </div>
    </footer>
  );
}
