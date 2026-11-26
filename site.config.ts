// CLIENT CONFIG: structural settings and section copy for this client (docs/DESIGN-DIRECTION.md §5).
// Client-editable data (products, contact, hours, socials) lives in /content (CMS from Stage 5),
// read through lib/data. Copy marked MOCK is placeholder text (docs/MOCK-DATA.md).
import type { FabricMomentProps } from "@/components/sections/FabricMoment";
import type { FeaturedProductsProps } from "@/components/sections/FeaturedProducts";
import type { HeroProps } from "@/components/sections/Hero";
import type { LookbookProps } from "@/components/sections/Lookbook";
import type { MarqueeProps } from "@/components/sections/Marquee";
import type { NewsletterProps } from "@/components/sections/Newsletter";
import type { ShopProps } from "@/components/sections/Shop";
import type { StoryProps } from "@/components/sections/Story";
import type { VisitProps } from "@/components/sections/Visit";
import type { EnquiryConfig } from "@/lib/enquiry";

/** Sections whose data comes from lib/data get their copy here and their data at render time. */
export type SectionConfig = { id: string; enabled?: boolean } & (
  | { type: "hero"; props: HeroProps }
  | { type: "marquee"; props: MarqueeProps }
  | { type: "story"; props: StoryProps }
  | { type: "featured"; props: Omit<FeaturedProductsProps, "products"> }
  | { type: "shop"; props: Omit<ShopProps, "products" | "categories" | "commerce"> }
  | { type: "fabric"; props: FabricMomentProps }
  | { type: "lookbook"; props: LookbookProps }
  | { type: "newsletter"; props: NewsletterProps }
  | { type: "visit"; props: Omit<VisitProps, "settings"> }
);

export type SiteConfig = {
  /** Public site URL, used for absolute links and social images. Set SITE_URL in the environment. */
  url: string;
  brand: {
    name: string;
    tagline: string;
    description: string;
    logo: { onLight: string; onDark: string; alt: string };
    ogImage: string;
  };
  locale: string;
  currency: string;
  nav: { label: string; href: string }[];
  headerCta: { label: string };
  enquiry: EnquiryConfig;
  /** intensity: 0 = static site, 1 = full motion (scales parallax, scrub lengths, offsets). */
  motion: { intensity: number };
  footer: { closingLine: string; smallPrint: string };
  sections: SectionConfig[];
};

const img = (src: string, alt: string) => ({ src, alt });

export const siteConfig: SiteConfig = {
  url: process.env.SITE_URL ?? "http://localhost:3000",
  brand: {
    name: "Denvie LB",
    tagline: "Pieces you'll love, from our little shop in Koura.", // MOCK
    description:
      "Denvie LB is a women's fashion boutique in Bsarma, El Koura, with coats, tweed sets, dresses, knitwear and denim. Shop in store or order on WhatsApp.", // MOCK wording
    logo: { onLight: "/media/logo/wordmark-on-light.svg", onDark: "/media/logo/wordmark-on-dark.svg", alt: "Denvie LB" },
    ogImage: "/media/store/storefront-sign-landscape.jpg",
  },
  locale: "en",
  currency: "USD",
  nav: [
    { label: "Shop", href: "/#shop" },
    { label: "Lookbook", href: "/#lookbook" },
    { label: "Our story", href: "/#story" },
    { label: "Visit", href: "/#visit" },
  ],
  headerCta: { label: "Order on WhatsApp" },
  enquiry: {
    defaultAction: "whatsapp",
    messageTemplate: "Hi {brand}, I'm interested in the {product}{details}. {url}",
    labels: {
      whatsapp: "Enquire on WhatsApp",
      instagram: "Message us on Instagram",
      phone: "Call to order",
      visit: "Try it on in store",
      none: "",
      restock: "Ask about restock",
    },
    visitHref: "/#visit",
  },
  motion: { intensity: 1 },
  footer: {
    closingLine: "Come say hi. The kettle's on and the mirrors are waiting.", // MOCK
    smallPrint: "© Denvie LB · Bsarma, El Koura, Lebanon",
  },
  sections: [
    {
      id: "hero",
      type: "hero",
      props: {
        eyebrow: "Women's boutique · El Koura, Lebanon",
        titleLines: ["Denvie", "LB"],
        tagline: "Pieces you'll love, from our little shop in Koura.", // MOCK
        cta: { label: "Shop the collection", href: "/#shop" },
        // Arches alternate the shop's own sharpest photos with stills from the AI mood film (Google Flow).
        arches: [
          { src: "/media/store/storefront-daylight.jpg", alt: "The Denvie LB storefront in Bsarma by day" },
          { src: "/media/hero/arch-interior.jpg", alt: "Warm peach boutique with brass rails and a velvet ottoman" },
          { src: "/media/products/plaid-shirt-dress/2.jpg", alt: "Plaid shirt dress" },
          { src: "/media/hero/arch-rails.jpg", alt: "Black sparkle-tweed jacket beside a red coat on a brass rail" },
          { src: "/media/lookbook/plaid-dress-storefront.jpg", alt: "Plaid dress worn outside the shop" },
          { src: "/media/hero/arch-tweed.jpg", alt: "Close-up of black tweed with gold buttons" },
        ],
        // AI-generated mood film (Google Flow, from client-assets/video/hero_9x16.mp4). It is not the real shop.
        film: {
          src: "/media/hero/flow-9x16.mp4",
          poster: "/media/hero/flow-9x16-poster.webp",
          label: "A slow glide through an arched doorway into a warm peach boutique, ending on a black sparkle-tweed jacket",
        },
      },
    },
    {
      id: "marquee",
      type: "marquee",
      props: { label: "What we carry", items: ["Coats & Jackets", "Tweed sets", "Dresses", "Knitwear", "Denim", "Big sizes"] },
    },
    {
      id: "featured",
      type: "featured",
      props: { title: "This season's favourites", cta: { label: "See everything", href: "/#shop" } },
    },
    {
      id: "story",
      type: "story",
      props: {
        title: "A little shop, full of love.",
        beats: [
          // MOCK wording, based on real Instagram captions
          {
            title: "It started online",
            text: "Two years ago, Denvie LB began as an Instagram boutique: a few hangers, a phone camera and a community of women who love getting dressed.",
            image: img("/media/store/interior.jpg", "Inside the shop: peach walls, burgundy velvet ornaments and rails of clothes"),
          },
          {
            title: "Our little shop in Bsarma",
            text: "Today you can walk in. Our shop on the Bsarma main road is small and cute, and full of love: peach walls, velvet and plenty of mirrors.",
            image: img("/media/store/storefront-sign-landscape.jpg", "The Denvie LB sign above the shop window on the Bsarma main road"),
          },
          {
            title: "Made for you",
            text: "From XS to big sizes, from everyday denim to statement coats. Come try it on, or just send us a message and we'll deliver.",
            image: img("/media/store/owner.jpg", "Denise, the owner, showing a cream cardigan in the shop"),
          },
        ],
        counters: [
          { value: 75, suffix: "K+", label: "women in our community" },
          { value: 2, label: "years of Denvie LB" },
          { value: 1, label: "little shop, full of love" },
        ],
      },
    },
    {
      id: "shop",
      type: "shop",
      props: {
        title: "Shop the collection",
        intro: "Pick a piece, choose your size and send us a message. We reply fast, and deliver.",
        allLabel: "All",
        emptyText: "Nothing here right now. New pieces land every week.",
      },
    },
    {
      id: "fabric",
      type: "fabric",
      props: {
        line: "Sparkle tweed, soft knits, real shearling collars. Made to be touched.", // MOCK
        caption: "Up close",
        video: { src: "/media/video/fabric-tweed.mp4", poster: "/media/video/fabric-tweed-poster.jpg", label: "Close-up of black sparkle tweed and a red top on hangers" },
      },
    },
    {
      id: "lookbook",
      type: "lookbook",
      props: {
        title: "Worn in Koura",
        intro: "Outfits straight from our shop floor. Every piece is in store or a message away.",
        items: [
          { shape: "tall", caption: "Plaid shirt dress", image: img("/media/lookbook/plaid-dress-storefront.jpg", "Woman in a black-and-white plaid shirt dress outside the shop") },
          { shape: "square", caption: "Sparkle tweed", image: img("/media/lookbook/detail-sparkle-tweed.jpg", "Close-up of black tweed with silver sparkle") },
          { shape: "tall", caption: "Red double-breasted coat", image: img("/media/lookbook/red-coat.jpg", "Red double-breasted coat with gold buttons") },
          { shape: "square", caption: "Blue tweed, gold buttons", image: img("/media/lookbook/detail-blue-tweed.jpg", "Blue-grey tweed jacket with gold shell buttons") },
          { shape: "tall", caption: "Grey check coat", image: img("/media/lookbook/grey-check-coat.jpg", "Long grey check coat") },
          { shape: "square", caption: "Olive bomber", image: img("/media/lookbook/olive-bomber.jpg", "Oversized olive bomber jacket") },
          { shape: "tall", caption: "Shearling collar", image: img("/media/lookbook/leather-shearling-jacket.jpg", "Black faux-leather jacket with a cream shearling collar") },
          { shape: "square", caption: "Cream oversized knit", image: img("/media/lookbook/white-oversized-sweater.jpg", "Cream oversized embellished sweater with jeans") },
        ],
      },
    },
    {
      id: "vip",
      type: "newsletter",
      props: {
        title: "Join the VIP list",
        text: "New arrivals, private sale days and restocks, before anyone else.", // MOCK
        emailLabel: "Your email",
        consentLabel: "Yes, email me about new arrivals and offers. I can unsubscribe at any time.",
        submitLabel: "Join",
        successText: "You're on the list. Welcome!",
      },
    },
    {
      id: "visit",
      type: "visit",
      props: {
        title: "Come try it on",
        whatsappLabel: "Message us on WhatsApp",
        mapLabel: "Open in Google Maps",
        mapNote: "Bsarma main road",
      },
    },
  ],
};
