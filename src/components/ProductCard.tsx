"use client";

import Link from "next/link";
import Image from "next/image";
import { minSize, saving, type Product } from "@/data/products";
import { waLink } from "@/lib/whatsapp";
import { useStore } from "./StoreProvider";
import { Price } from "./Price";

export function ProductCard({ p, priority }: { p: Product; priority?: boolean }) {
  const { add, notify } = useStore();
  const from = minSize(p);
  const off = saving(from);
  const notes = p.notes.flatMap((n) => n.items).slice(0, 3);
  const hover = p.images[1];

  return (
    <article className={`card ${p.soldOut ? "is-out" : ""}`}>
      <Link href={`/product/${p.slug}`} className="card-media" aria-label={p.name}>
        <span className="card-flags">
          {p.soldOut ? (
            <span className="flag flag-out">Sold out</span>
          ) : (
            <>
              {p.badge && <span className="flag">{p.badge}</span>}
              {off > 0 && <span className="flag flag-save">−{off}%</span>}
            </>
          )}
        </span>
        <span className="card-frame">
          <Image src={p.images[0]} alt={p.name} fill sizes="(max-width: 700px) 50vw, (max-width: 1100px) 33vw, 25vw" priority={priority} className="img-a" />
          {hover && <Image src={hover} alt="" fill sizes="(max-width: 700px) 50vw, 25vw" className="img-b" />}
        </span>
      </Link>
      <div className="card-body">
        <span className="card-line">{p.line}</span>
        <h3 className="card-name">
          <Link href={`/product/${p.slug}`}>{p.name}</Link>
          {p.nameAr && (
            <span className="card-ar" lang="ar" dir="rtl">
              {p.nameAr}
            </span>
          )}
        </h3>
        {notes.length > 0 ? <p className="card-notes">{notes.join(" · ")}</p> : <p className="card-notes">{p.short}</p>}
        <div className="card-foot">
          <Price size={from} from={p.sizes.length > 1 && p.sizes.some((s) => s.priceUsd !== from.priceUsd)} />
          {p.soldOut ? (
            <a className="card-cta" href={waLink(`Hello Saif Al Fares, please let me know when ${p.name} is back in stock.`)} target="_blank" rel="noopener noreferrer">
              Notify me
            </a>
          ) : (
            <button
              className="card-cta"
              onClick={() => {
                add(p.slug, from.label);
                notify(`${p.name} added to your bag`);
              }}
              aria-label={`Add ${p.name} to bag`}
            >
              Add to bag
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
