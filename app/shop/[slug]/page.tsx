import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProductDetails } from "@/components/ui/ProductDetails";
import { getCategories, getProduct, getProducts, getSiteSettings } from "@/lib/data";
import { siteConfig } from "@/site.config";

export async function generateStaticParams() {
  const products = await getProducts();
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: PageProps<"/shop/[slug]">): Promise<Metadata> {
  const product = await getProduct((await params).slug);
  if (!product) return {};
  return { title: product.name, description: product.description, openGraph: { images: product.photos.slice(0, 1).map((p) => p.src) } };
}

export default async function ProductPage({ params }: PageProps<"/shop/[slug]">) {
  const { slug } = await params;
  const [product, categories, settings] = await Promise.all([getProduct(slug), getCategories(), getSiteSettings()]);
  if (!product) notFound();
  const category = categories.find((c) => c.slug === product.category);

  return (
    <div className="container-page flex flex-col gap-8 py-10 md:py-16">
      {/* Back to where you were; the photo flies back into its card (browser Back skips the animation). */}
      <Link href="/" data-back scroll={false} className="self-start text-small font-semibold text-wine underline-offset-4 hover:underline">
        <span aria-hidden>←</span> Back
      </Link>
      <nav aria-label="Breadcrumb" className="text-small text-muted">
        <ol className="flex flex-wrap gap-2">
          <li>
            <Link href="/#shop" className="underline-offset-4 hover:text-wine hover:underline">
              Shop
            </Link>
          </li>
          {category && (
            <li>
              <span aria-hidden className="mr-2">/</span>
              {category.name}
            </li>
          )}
        </ol>
      </nav>
      <ProductDetails
        product={product}
        headingLevel="h1"
        commerce={{ brand: siteConfig.brand.name, currency: siteConfig.currency, enquiry: siteConfig.enquiry, settings }}
      />
    </div>
  );
}
