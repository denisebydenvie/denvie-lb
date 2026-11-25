// Shared content types. The local /content files and (from Stage 5) the CMS both map to these.

/** width/height are the source pixels when known (the CMS provides them); used to avoid upscaling. */
export type Image = { src: string; alt: string; width?: number; height?: number };

export type Availability = "in_stock" | "low_stock" | "out_of_stock";

export type EnquiryAction = "whatsapp" | "instagram" | "phone" | "visit" | "none";

export type Category = { slug: string; name: string; order: number };

export type Product = {
  slug: string;
  name: string;
  category: string; // Category slug
  description: string;
  price: number | null;
  priceDisplay: "show" | "on_request";
  sizes: string[];
  colors: string[];
  materials?: string;
  availability: Availability;
  featured: boolean;
  enquiryAction: "default" | EnquiryAction;
  enquiryMessage?: string; // optional custom message, replaces the site template
  photos: Image[]; // first = main, second = hover / alternate angle
  /** Fields that are placeholders and need the client's confirmation. */
  mock?: string[];
};

export type HoursEntry = {
  label: string; // e.g. "Monday – Saturday"
  days: number[]; // 0 = Sunday … 6 = Saturday
  open: string | null; // "10:00", null = closed
  close: string | null;
};

export type SiteSettings = {
  /** email: leave empty until the client gives a real one; it is then shown in Visit. */
  contact: { whatsapp: string; phone: string; email?: string; delivery: string };
  instagramHandle: string;
  address: {
    lines: string[];
    geo: { lat: number; lng: number };
    plusCode: string;
    mapsUrl: string;
  };
  timezone: string;
  hours: HoursEntry[];
  socials: { platform: string; label: string; url: string }[];
  /** Fields that are placeholders and need the client's confirmation. */
  mock?: string[];
};
