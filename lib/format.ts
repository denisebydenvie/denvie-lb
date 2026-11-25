import type { Availability, Product } from "@/lib/types";

export function formatPrice(product: Product, currency: string): string {
  if (product.priceDisplay === "on_request" || product.price == null) return "Price on request";
  return new Intl.NumberFormat("en-US", { style: "currency", currency, maximumFractionDigits: 0 }).format(product.price);
}

export const availabilityLabel: Record<Availability, string> = {
  in_stock: "In stock",
  low_stock: "Only a few left",
  out_of_stock: "Out of stock",
};
