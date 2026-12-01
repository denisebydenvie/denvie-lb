// Migration source only (scripts/migrate-content.mts). The site reads content/*.json through lib/data.
import type { Category } from "@/lib/types";

export const categories: Category[] = [
  { slug: "dresses", name: "Dresses", order: 1 },
  { slug: "sets", name: "Sets", order: 2 },
  { slug: "coats-jackets", name: "Coats & Jackets", order: 3 },
  { slug: "knitwear", name: "Knitwear", order: 4 },
  { slug: "trousers-denim", name: "Trousers & Denim", order: 5 },
  { slug: "tops-sweatshirts", name: "Tops & Sweatshirts", order: 6 },
  { slug: "blazers", name: "Blazers", order: 7 },
];
