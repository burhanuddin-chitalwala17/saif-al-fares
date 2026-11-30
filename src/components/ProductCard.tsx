"use client";

import Link from "next/link";
import Image from "next/image";
import type { Product } from "@/data/products";
import { useStore } from "./StoreProvider";

export function ProductCard({ p }: { p: Product }) {
  const { price, add, setDrawerOpen } = useStore();
  const from = p.sizes[0];
  const img = p.images[0];
  const tint = img.includes("box") ? undefined : p.tint;

  return (
    <article className="card">
      <Link href={`/product/${p.slug}`} className="card-media" aria-label={p.name}>
        {p.badge && <span className="badge">{p.badge}</span>}
        <div className="arch">
          <Image src={img} alt={p.name} fill sizes="(max-width: 700px) 50vw, 33vw" style={tint ? { filter: tint } : undefined} />
        </div>
      </Link>
      <div className="card-body">
        <span className="eyebrow">{p.subtitle}</span>
        <h3>
          <Link href={`/product/${p.slug}`}>{p.name}</Link>
        </h3>
        <p className="card-short">{p.short}</p>
        <div className="card-foot">
          <span className="price">
            {p.sizes.length > 1 && <small>from </small>}
            {price(from.priceUsd)}
          </span>
          <button
            className="btn btn-sm btn-outline"
            onClick={() => {
              add(p.slug, from.label);
              setDrawerOpen(true);
            }}
          >
            Add to bag
          </button>
        </div>
      </div>
    </article>
  );
}
