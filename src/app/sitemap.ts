import type { MetadataRoute } from "next";
import { products } from "@/data/products";

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    { url: base, priority: 1 },
    { url: `${base}/shop`, priority: 0.9 },
    { url: `${base}/finder`, priority: 0.7 },
    ...products.map((p) => ({ url: `${base}/product/${p.slug}`, priority: p.soldOut ? 0.4 : 0.8 })),
  ];
}
