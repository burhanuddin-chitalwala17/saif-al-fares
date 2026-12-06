"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { categories, families, minSize, products, type Category, type Family } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

type Sort = "featured" | "low" | "high" | "name";

export function ShopView() {
  const params = useSearchParams();
  const router = useRouter();
  const active = (params.get("c") as Category | null) ?? null;
  const fam = (params.get("f") as Family | null) ?? null;
  const [sort, setSort] = useState<Sort>("featured");
  const [inStock, setInStock] = useState(false);

  const go = (c: Category | null, f: Family | null) => {
    const q = new URLSearchParams();
    if (c) q.set("c", c);
    if (f) q.set("f", f);
    const qs = q.toString();
    router.replace(`/shop${qs ? `?${qs}` : ""}`, { scroll: false });
  };

  const list = useMemo(() => {
    let l = products.filter((p) => (!active || p.category === active) && (!fam || p.families.includes(fam)) && (!inStock || !p.soldOut));
    if (sort === "low") l = [...l].sort((a, b) => minSize(a).priceUsd - minSize(b).priceUsd);
    else if (sort === "high") l = [...l].sort((a, b) => minSize(b).priceUsd - minSize(a).priceUsd);
    else if (sort === "name") l = [...l].sort((a, b) => a.name.localeCompare(b.name));
    else l = [...l].sort((a, b) => Number(!!a.soldOut) - Number(!!b.soldOut));
    return l;
  }, [active, fam, sort, inStock]);

  const cat = categories.find((c) => c.id === active);
  const famObj = families.find((f) => f.id === fam);
  const title = cat?.name ?? (famObj ? `${famObj.name} scents` : "The Collection");

  return (
    <>
      <section className="page-hero">
        <div className="container">
          <nav className="crumbs" aria-label="Breadcrumb">
            <Link href="/">Home</Link> <span>/</span> <span>Shop</span>
          </nav>
          <h1>{title}</h1>
          <p>{cat?.blurb ?? (famObj ? famObj.hint : "Perfumes, attars, oud and gift sets from the house of Saif Al Fares.")}</p>
        </div>
      </section>
      <section className="section shop">
        <div className="container">
          <div className="filters">
            <div className="chips" role="group" aria-label="Category">
              <button className={`chip ${!active ? "on" : ""}`} aria-pressed={!active} onClick={() => go(null, fam)}>
                All
              </button>
              {categories.map((c) => (
                <button key={c.id} className={`chip ${active === c.id ? "on" : ""}`} aria-pressed={active === c.id} onClick={() => go(c.id, fam)}>
                  {c.short}
                </button>
              ))}
            </div>
            <div className="filters-row">
              <div className="chips chips-soft" role="group" aria-label="Scent family">
                {families.map((f) => (
                  <button key={f.id} className={`chip ${fam === f.id ? "on" : ""}`} aria-pressed={fam === f.id} onClick={() => go(active, fam === f.id ? null : f.id)}>
                    {f.name}
                  </button>
                ))}
              </div>
              <div className="filters-tools">
                <label className="switch">
                  <input type="checkbox" checked={inStock} onChange={(e) => setInStock(e.target.checked)} />
                  <span className="switch-ui" aria-hidden />
                  In stock only
                </label>
                <label className="sort">
                  <span className="sr-only">Sort by</span>
                  <select value={sort} onChange={(e) => setSort(e.target.value as Sort)}>
                    <option value="featured">Featured</option>
                    <option value="low">Price: low to high</option>
                    <option value="high">Price: high to low</option>
                    <option value="name">Name A–Z</option>
                  </select>
                </label>
              </div>
            </div>
          </div>
          <p className="count" aria-live="polite">
            {list.length} {list.length === 1 ? "product" : "products"}
          </p>
          {list.length ? (
            <div className="grid">
              {list.map((p, i) => (
                <ProductCard key={p.slug} p={p} priority={i < 4} />
              ))}
            </div>
          ) : (
            <div className="empty">
              <p>No scents match those filters.</p>
              <button className="btn btn-outline" onClick={() => (setInStock(false), go(null, null))}>
                Clear filters
              </button>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
