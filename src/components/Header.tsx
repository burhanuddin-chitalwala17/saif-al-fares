"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { currencies, type CurrencyCode } from "@/config/site";
import { useStore } from "./StoreProvider";
import { BagIcon, CloseIcon, MenuIcon } from "./Icons";

const nav = [
  { href: "/shop", label: "Shop All" },
  { href: "/shop?c=eau-de-parfum", label: "Perfumes" },
  { href: "/shop?c=attar", label: "Attars" },
  { href: "/shop?c=gift", label: "Gifts" },
  { href: "/#house", label: "The House" },
];

export function Header() {
  const { count, currency, setCurrency, setDrawerOpen } = useStore();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="announce">
        <span>Delivered across Africa</span>
        <span className="dot hide-sm">◆</span>
        <span className="hide-sm">Card · Mobile Money · Bank Transfer</span>
        <span className="dot">◆</span>
        <span>Order on WhatsApp</span>
      </div>
      <header className="header">
        <div className="header-inner container">
          <button className="icon-btn only-sm" aria-label="Open menu" onClick={() => setOpen(true)}>
            <MenuIcon />
          </button>

          <nav className="nav hide-sm" aria-label="Main">
            {nav.slice(0, 4).map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>

          <Link href="/" className="brand" aria-label="Saif Al Fares home">
            <Image src="/brand/mark-gold.png" alt="" width={46} height={32} priority />
            <span className="brand-word">SAIF AL FARES</span>
          </Link>

          <div className="header-actions">
            <Link href="/#house" className="hide-sm nav-link">
              The House
            </Link>
            <label className="currency">
              <span className="sr-only">Currency</span>
              <select value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
                {(Object.keys(currencies) as CurrencyCode[]).map((c) => (
                  <option key={c} value={c}>
                    {currencies[c].label}
                  </option>
                ))}
              </select>
            </label>
            <button className="icon-btn bag" aria-label={`Open bag, ${count} items`} onClick={() => setDrawerOpen(true)}>
              <BagIcon />
              {count > 0 && <span className="bag-count">{count}</span>}
            </button>
          </div>
        </div>
      </header>

      <div className={`mobile-nav ${open ? "open" : ""}`} onClick={() => setOpen(false)}>
        <div className="mobile-nav-panel" onClick={(e) => e.stopPropagation()}>
          <button className="icon-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
            <CloseIcon />
          </button>
          {nav.map((n) => (
            <Link key={n.href} href={n.href} onClick={() => setOpen(false)}>
              {n.label}
            </Link>
          ))}
        </div>
      </div>
    </>
  );
}
