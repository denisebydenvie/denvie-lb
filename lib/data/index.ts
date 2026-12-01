// The ONLY way the app reads content. Pages call these, then pass plain props to components.
// Stage 5 swaps the source below from local /content files to Keystatic; the signatures stay.
import { categories } from "@/content/categories";
import { products } from "@/content/products";
import { settings } from "@/content/settings";
import type { Category, Product, SiteSettings } from "@/lib/types";

export async function getCategories(): Promise<Category[]> {
  return [...categories].sort((a, b) => a.order - b.order);
}

export async function getProducts(): Promise<Product[]> {
  return products;
}

export async function getFeaturedProducts(): Promise<Product[]> {
  return products.filter((p) => p.featured);
}

export async function getProduct(slug: string): Promise<Product | null> {
  return products.find((p) => p.slug === slug) ?? null;
}

export async function getSiteSettings(): Promise<SiteSettings> {
  return settings;
}
