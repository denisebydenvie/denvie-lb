import { CutoutWord } from "@/components/sections/CutoutWord";
import { FabricMoment } from "@/components/sections/FabricMoment";
import { FeaturedProducts } from "@/components/sections/FeaturedProducts";
import { Hero } from "@/components/sections/Hero";
import { Lookbook } from "@/components/sections/Lookbook";
import { Marquee } from "@/components/sections/Marquee";
import { Newsletter } from "@/components/sections/Newsletter";
import { Shop } from "@/components/sections/Shop";
import { Story } from "@/components/sections/Story";
import { Visit } from "@/components/sections/Visit";
import { getCategories, getFeaturedProducts, getProducts, getSiteSettings } from "@/lib/data";
import { formatPrice } from "@/lib/format";
import { siteConfig, type SectionConfig } from "@/site.config";

export default async function Home() {
  const [products, featured, categories, settings] = await Promise.all([getProducts(), getFeaturedProducts(), getCategories(), getSiteSettings()]);
  const commerce = { brand: siteConfig.brand.name, currency: siteConfig.currency, enquiry: siteConfig.enquiry, settings };
  const categoryName = (slug: string) => categories.find((c) => c.slug === slug)?.name;

  function render(section: SectionConfig) {
    switch (section.type) {
      case "hero":
        return <Hero {...section.props} />;
      case "marquee":
        return <Marquee {...section.props} />;
      case "story":
        return <Story {...section.props} />;
      case "featured":
        return (
          <FeaturedProducts
            {...section.props}
            products={featured.map((p) => ({ product: p, price: formatPrice(p, siteConfig.currency), categoryName: categoryName(p.category) }))}
          />
        );
      case "shop":
        return <Shop {...section.props} products={products} categories={categories} commerce={commerce} />;
      case "fabric":
        return <FabricMoment {...section.props} />;
      case "lookbook":
        return <Lookbook {...section.props} />;
      case "newsletter":
        return <Newsletter {...section.props} />;
      case "cutout":
        return <CutoutWord {...section.props} />;
      case "visit":
        return <Visit {...section.props} settings={settings} />;
    }
  }

  return siteConfig.sections.filter((s) => s.enabled !== false).map((s) => <div key={s.id}>{render(s)}</div>);
}
