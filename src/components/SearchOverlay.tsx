"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useMemo, useRef, useState } from "react";
import { products, categories, minSize } from "@/data/products";
import { useStore } from "./StoreProvider";
import { CloseIcon, SearchIcon } from "./Icons";

const suggestions = ["Oud", "Musk", "Rose", "Vanilla", "Citrus", "Attar", "Gift"];

export function SearchOverlay() {
  const { searchOpen, setSearchOpen, price } = useStore();
  const [q, setQ] = useState("");
  const input = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      const typing = (e.target as HTMLElement)?.closest("input, textarea, select");
      if (e.key === "/" && !typing) {
        e.preventDefault();
        setSearchOpen(true);
      }
      if (e.key === "Escape") setSearchOpen(false);
    };
    window.addEventListener("keydown", key);
    return () => window.removeEventListener("keydown", key);
  }, [setSearchOpen]);

  useEffect(() => {
    if (searchOpen) setTimeout(() => input.current?.focus(), 30);
    else setQ("");
  }, [searchOpen]);

  const results = useMemo(() => {
    const t = q.trim().toLowerCase();
    if (!t) return [];
    return products
      .map((p) => {
        const hay = [p.name, p.nameAr ?? "", p.line, p.short, categories.find((c) => c.id === p.category)?.name ?? "", ...p.notes.flatMap((n) => n.items)]
          .join(" ")
          .toLowerCase();
        const score = p.name.toLowerCase().includes(t) ? 3 : hay.includes(t) ? 1 : 0;
        return { p, score };
      })
      .filter((r) => r.score > 0)
      .sort((a, b) => b.score - a.score || Number(!!a.p.soldOut) - Number(!!b.p.soldOut))
      .slice(0, 8)
      .map((r) => r.p);
  }, [q]);

  if (!searchOpen) return null;

  return (
    <div className="search-wrap" role="dialog" aria-label="Search" onClick={() => setSearchOpen(false)}>
      <div className="search-panel" onClick={(e) => e.stopPropagation()}>
        <div className="container">
          <div className="search-bar">
            <SearchIcon />
            <input
              ref={input}
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="Search by name or note: oud, rose, vanilla…"
              aria-label="Search fragrances"
            />
            <button className="icon-btn" aria-label="Close search" onClick={() => setSearchOpen(false)}>
              <CloseIcon />
            </button>
          </div>
          {!q && (
            <div className="search-suggest">
              <span>Popular notes</span>
              {suggestions.map((s) => (
                <button key={s} className="chip" onClick={() => setQ(s)}>
                  {s}
                </button>
              ))}
            </div>
          )}
          {q && results.length === 0 && (
            <p className="search-empty">
              Nothing matches &ldquo;{q}&rdquo;. Try a note such as oud or musk, or take the <Link href="/finder" onClick={() => setSearchOpen(false)}>Scent Finder</Link>.
            </p>
          )}
          {results.length > 0 && (
            <ul className="search-results">
              {results.map((p) => (
                <li key={p.slug}>
                  <Link href={`/product/${p.slug}`} onClick={() => setSearchOpen(false)}>
                    <span className="search-thumb">
                      <Image src={p.images[0]} alt="" width={64} height={64} />
                    </span>
                    <span className="grow">
                      <strong>{p.name}</strong>
                      <span>{p.line}</span>
                    </span>
                    <span className="search-price">{p.soldOut ? "Sold out" : price(minSize(p).priceUsd)}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
