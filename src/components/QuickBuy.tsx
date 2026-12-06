"use client";

import Link from "next/link";
import { getProduct, minSize } from "@/data/products";
import { useStore } from "./StoreProvider";
import { Price } from "./Price";

export function QuickBuy({ slug, label = "Add to bag" }: { slug: string; label?: string }) {
  const { add, notify } = useStore();
  const p = getProduct(slug)!;
  const s = minSize(p);
  return (
    <div className="quick-buy">
      <Price size={s} large />
      <div className="row-gap">
        <button
          className="btn btn-primary"
          onClick={() => {
            add(p.slug, s.label);
            notify(`${p.name} added to your bag`);
          }}
        >
          {label}
        </button>
        <Link href={`/product/${p.slug}`} className="btn btn-outline">
          Discover {p.name}
        </Link>
      </div>
    </div>
  );
}
