// Builds the "Enquire" link for a product. No checkout: the customer messages, calls or visits.
import type { EnquiryAction, Product, SiteSettings } from "@/lib/types";

export type EnquiryConfig = {
  defaultAction: EnquiryAction;
  /** Placeholders: {brand} {product} {details} {url} */
  messageTemplate: string;
  labels: Record<EnquiryAction, string> & { restock: string };
  visitHref: string;
};

export type Enquiry = {
  action: EnquiryAction;
  href: string;
  label: string;
  /** Text to copy before opening (Instagram DMs can't be prefilled). */
  copyText?: string;
  external: boolean;
};

export function resolveAction(product: Product, config: EnquiryConfig): EnquiryAction {
  return product.enquiryAction === "default" ? config.defaultAction : product.enquiryAction;
}

export function buildEnquiry(
  product: Product,
  opts: { size?: string; color?: string; url: string; brand: string },
  config: EnquiryConfig,
  settings: SiteSettings,
): Enquiry | null {
  const action = resolveAction(product, config);
  if (action === "none") return null;

  const details = [opts.size && `size ${opts.size}`, opts.color && `colour ${opts.color}`]
    .filter(Boolean)
    .join(", ");
  const message = (product.enquiryMessage ?? config.messageTemplate)
    .replaceAll("{brand}", opts.brand)
    .replaceAll("{product}", product.name)
    .replaceAll("{details}", details ? ` (${details})` : "")
    .replaceAll("{url}", opts.url);

  const label = product.availability === "out_of_stock" ? config.labels.restock : config.labels[action];
  const digits = (n: string) => n.replace(/[^\d]/g, "");

  switch (action) {
    case "whatsapp":
      return {
        action,
        label,
        external: true,
        href: `https://wa.me/${digits(settings.contact.whatsapp)}?text=${encodeURIComponent(message)}`,
      };
    case "instagram":
      return {
        action,
        label,
        external: true,
        href: `https://ig.me/m/${settings.instagramHandle}`,
        copyText: message,
      };
    case "phone":
      return { action, label, external: false, href: `tel:${settings.contact.phone}` };
    case "visit":
      return { action, label, external: false, href: config.visitHref };
  }
}
