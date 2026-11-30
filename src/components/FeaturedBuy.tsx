"use client";

import Link from "next/link";
import { getProduct } from "@/data/products";
import { useStore } from "./StoreProvider";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

export function FeaturedBuy({ slug }: { slug: string }) {
  const { price, add, setDrawerOpen } = useStore();
  const p = getProduct(slug)!;
  const s = p.sizes[0];
  return (
    <div className="featured-buy">
      <span className="price price-lg">{price(s.priceUsd)}</span>
      <div className="featured-actions">
        <button
          className="btn btn-dark"
          onClick={() => {
            add(p.slug, s.label);
            setDrawerOpen(true);
          }}
        >
          Add to bag
        </button>
        <Link href={`/product/${p.slug}`} className="btn btn-outline">
          View details
        </Link>
        <a
          className="btn btn-text"
          href={waLink(`Hello Saif Al Fares, I'd like to know more about ${p.name}.`)}
          target="_blank"
          rel="noopener noreferrer"
        >
          <WhatsAppIcon size={18} /> Ask on WhatsApp
        </a>
      </div>
    </div>
  );
}
