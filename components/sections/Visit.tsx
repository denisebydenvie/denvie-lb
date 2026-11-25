import { Magnetic } from "@/components/motion/Magnetic";
import { SplitReveal } from "@/components/motion/SplitReveal";
import { ButtonLink } from "@/components/ui/ButtonLink";
import { OpenNow } from "@/components/ui/OpenNow";
import { formatHours } from "@/lib/hours";
import type { SiteSettings } from "@/lib/types";

export type VisitProps = {
  /** Optional small label above the heading; leave out when the heading already names the section. */
  eyebrow?: string;
  title: string;
  whatsappLabel: string;
  mapLabel: string;
  mapNote: string;
  settings: SiteSettings;
};

/** Store location, opening hours, contact and a map placeholder card. */
export function Visit({ eyebrow, title, whatsappLabel, mapLabel, mapNote, settings }: VisitProps) {
  const { address, hours, contact, timezone } = settings;
  return (
    <section id="visit" aria-labelledby="visit-title" className="bg-peach py-(--space-section)">
      <div className="container-page grid gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-10">
          <header className="flex flex-col gap-4">
            {eyebrow && <p className="eyebrow text-muted">{eyebrow}</p>}
            <SplitReveal as="h2" id="visit-title" className="font-display text-h1 text-wine">
              {title}
            </SplitReveal>
          </header>

          <div className="grid gap-8 sm:grid-cols-2">
            <div className="flex flex-col gap-3">
              <h3 className="eyebrow text-muted">Address</h3>
              <address className="text-body not-italic">
                {address.lines.map((l) => (
                  <span key={l} className="block">
                    {l}
                  </span>
                ))}
              </address>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <h3 className="eyebrow text-muted">Opening hours</h3>
                <OpenNow hours={hours} timezone={timezone} />
              </div>
              <dl className="text-body">
                {hours.map((h) => (
                  <div key={h.label} className="flex justify-between gap-4 border-b border-line py-1.5">
                    <dt>{h.label}</dt>
                    <dd className="font-semibold">{formatHours(h)}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <div className="flex flex-col gap-3 sm:col-span-2">
              <h3 className="eyebrow text-muted">Contact</h3>
              <p className="text-body">
                <a href={`tel:${contact.phone}`} className="font-semibold underline-offset-4 hover:text-wine hover:underline">
                  {contact.phone.replace(/^\+961(\d{2})(\d{3})(\d{3})$/, "+961 $1 $2 $3")}
                </a>
                {contact.email && (
                  <>
                    <span className="mx-2 text-muted">·</span>
                    <a href={`mailto:${contact.email}`} className="underline-offset-4 hover:text-wine hover:underline">
                      {contact.email}
                    </a>
                  </>
                )}
              </p>
              <p className="text-small text-muted">{contact.delivery}</p>
            </div>
          </div>

          <Magnetic className="self-start">
            <ButtonLink href={`https://wa.me/${contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer">
              {whatsappLabel}
            </ButtonLink>
          </Magnetic>
        </div>

        <a
          href={address.mapsUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group relative flex min-h-80 flex-col justify-end overflow-hidden rounded-arch bg-coral p-8 text-ink transition-colors duration-200 ease-[ease] hover:bg-wine hover:text-cream"
        >
          <span aria-hidden className="absolute inset-0 opacity-30 [background-image:radial-gradient(circle_at_center,currentColor_1px,transparent_1.5px)] [background-size:22px_22px]" />
          <span aria-hidden className="absolute top-1/2 left-1/2 size-5 -translate-x-1/2 -translate-y-1/2 rounded-full border-4 border-current" />
          <span className="relative flex flex-col gap-2">
            <span className="font-display text-h2">{mapLabel}</span>
            <span className="text-small">
              {address.plusCode} · {mapNote}
            </span>
          </span>
        </a>
      </div>
    </section>
  );
}
