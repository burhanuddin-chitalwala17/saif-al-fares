"use client";

import { useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { categories, products, type Category } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

type Sort = "featured" | "low" | "high";

export function ShopView() {
  const params = useSearchParams();
  const router = useRouter();
  const active = (params.get("c") as Category | null) ?? null;
  const [sort, setSort] = useState<Sort>("featured");

  const list = useMemo(() => {
    const l = products.filter((p) => !active || p.category === active);
    if (sort === "low") return [...l].sort((a, b) => a.sizes[0].priceUsd - b.sizes[0].priceUsd);
    if (sort === "high") return [...l].sort((a, b) => b.sizes[0].priceUsd - a.sizes[0].priceUsd);
    return l;
  }, [active, sort]);

  const title = active ? categories.find((c) => c.id === active)?.name : "All Fragrances";

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <span className="eyebrow gold">The Collection</span>
          <h1>{title}</h1>
          <p>{active ? categories.find((c) => c.id === active)?.blurb : "Perfumes, attar oils and gift sets from the house of Saif Al Fares."}</p>
        </div>
      </section>
      <section className="section ivory">
        <div className="container">
          <div className="toolbar">
            <div className="chips" role="tablist">
              <button className={`chip ${!active ? "on" : ""}`} onClick={() => router.push("/shop")}>
                All
              </button>
              {categories.map((c) => (
                <button key={c.id} className={`chip ${active === c.id ? "on" : ""}`} onClick={() => router.push(`/shop?c=${c.id}`)}>
                  {c.name}
                </button>
              ))}
            </div>
            <label className="sort">
              Sort
              <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                <option value="featured">Featured</option>
                <option value="low">Price: low to high</option>
                <option value="high">Price: high to low</option>
              </select>
            </label>
          </div>
          <p className="count">{list.length} fragrances</p>
          <div className="grid">
            {list.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
