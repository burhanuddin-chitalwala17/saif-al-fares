import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProduct, minSize, products } from "@/data/products";
import { ProductView } from "./ProductView";
import { ProductCard } from "@/components/ProductCard";
import { site } from "@/config/site";

export function generateStaticParams() {
  return products.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = getProduct((await params).slug);
  if (!p) return {};
  return {
    title: `${p.name} · ${p.line}`,
    description: `${p.short} ${p.alcoholFree ? "Alcohol-free. " : ""}Shop ${p.name} by ${site.name}.`,
    openGraph: { title: `${p.name} | ${site.name}`, description: p.short, images: [{ url: p.images[0], width: 1100, height: 1100 }] },
  };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = getProduct(slug);
  if (!p) notFound();

  // "Complete the ritual": same-family scents first, then an oil or bakhoor to layer with.
  const sameFamily = products.filter((x) => x.slug !== p.slug && !x.soldOut && x.families.some((f) => p.families.includes(f)));
  const layer = products.filter((x) => x.slug !== p.slug && !x.soldOut && (x.category === "oils" || x.category === "oud") && x.category !== p.category);
  const related = [...sameFamily.slice(0, 3), ...layer.slice(0, 1)];
  while (related.length < 4) {
    const next = products.find((x) => x.slug !== p.slug && !x.soldOut && !related.includes(x));
    if (!next) break;
    related.push(next);
  }

  const s = minSize(p);
  const ld = {
    "@context": "https://schema.org",
    "@type": "Product",
    name: p.name,
    description: p.description,
    image: p.images,
    brand: { "@type": "Brand", name: site.name },
    category: p.line,
    offers: {
      "@type": "Offer",
      priceCurrency: "AED",
      price: (s.priceUsd * 3.6725).toFixed(2),
      availability: p.soldOut ? "https://schema.org/OutOfStock" : "https://schema.org/InStock",
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <ProductView slug={p.slug} />
      <section className="section alt reveal">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Complete the ritual</span>
            <h2>Pairs beautifully with</h2>
          </div>
          <div className="grid">
            {related.map((r) => (
              <ProductCard key={r.slug} p={r} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
