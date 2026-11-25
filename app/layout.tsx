import type { Metadata } from "next";
import { MotionProvider } from "@/components/motion/MotionProvider";
import { SiteFooter } from "@/components/sections/SiteFooter";
import { SiteHeader } from "@/components/sections/SiteHeader";
import { getSiteSettings } from "@/lib/data";
import { siteConfig } from "@/site.config";
import { bodyFont, displayFont } from "./fonts";
import "./globals.css";

const { brand } = siteConfig;

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: { default: `${brand.name}: ${brand.tagline}`, template: `%s · ${brand.name}` },
  description: brand.description,
  openGraph: { title: brand.name, description: brand.description, images: [brand.ogImage], type: "website" },
};

export default async function RootLayout({ children }: LayoutProps<"/">) {
  const settings = await getSiteSettings();
  return (
    <html lang={siteConfig.locale} className={`${displayFont.variable} ${bodyFont.variable}`}>
      <body className="flex min-h-svh flex-col">
        <MotionProvider intensity={siteConfig.motion.intensity}>
        <a href="#main" className="sr-only z-50 rounded-pill bg-wine px-5 py-3 text-cream focus:not-sr-only focus:fixed focus:top-3 focus:left-3">
          Skip to content
        </a>
        <SiteHeader
          logo={{ src: brand.logo.onLight, alt: brand.logo.alt }}
          nav={siteConfig.nav}
          cta={{ label: siteConfig.headerCta.label, href: `https://wa.me/${settings.contact.whatsapp.replace(/\D/g, "")}` }}
        />
        <main id="main" className="flex-1 pt-16">
          {children}
        </main>
        <SiteFooter
          logo={{ src: brand.logo.onDark, alt: brand.logo.alt }}
          closingLine={siteConfig.footer.closingLine}
          nav={siteConfig.nav}
          settings={settings}
          smallPrint={siteConfig.footer.smallPrint}
        />
        </MotionProvider>
      </body>
    </html>
  );
}
