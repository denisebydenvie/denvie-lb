// Migration source only (scripts/migrate-content.mts). The site reads content/*.json through lib/data.
import type { SiteSettings } from "@/lib/types";

export const settings: SiteSettings = {
  contact: {
    whatsapp: "+96171713236",
    phone: "+96171713236",
    email: "", // not known yet: hidden on the site until the client gives one
    delivery: "Delivery available across Lebanon",
  },
  instagramHandle: "denvie_lb",
  address: {
    lines: ["Hazim Center, Main Road", "Bsarma, El Koura", "Lebanon"],
    geo: { lat: 34.326194, lng: 35.845083 },
    plusCode: "8RGW+F2G Bsarma",
    mapsUrl: "https://maps.app.goo.gl/H9Bx5yuFUM8UyumF9",
  },
  timezone: "Asia/Beirut",
  hours: [
    { label: "Monday – Saturday", days: [1, 2, 3, 4, 5, 6], open: "10:00", close: "19:00" },
    { label: "Sunday", days: [0], open: null, close: null },
  ],
  socials: [
    { platform: "instagram", label: "Instagram", url: "https://www.instagram.com/denvie_lb" },
    { platform: "whatsapp", label: "WhatsApp", url: "https://wa.me/96171713236" },
  ],
  mock: [
    "contact.email (unknown, hidden until supplied)",
    "contact.delivery ('across Lebanon' is a guess)",
    "hours (10:00–19:00 is real; the days are guesses)",
  ],
};
