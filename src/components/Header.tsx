"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { usePathname } from "next/navigation";
import { currencies, type CurrencyCode } from "@/config/site";
import { useStore } from "./StoreProvider";
import { BagIcon, CloseIcon, MenuIcon, SearchIcon } from "./Icons";

const nav = [
  { href: "/shop?c=perfume", label: "Perfumes" },
  { href: "/shop?c=oils", label: "Attars & Oils" },
  { href: "/shop?c=oud", label: "Oud & Bakhoor" },
  { href: "/shop?c=gifts", label: "Gifts" },
  { href: "/finder", label: "Scent Finder" },
];

export function Header() {
  const { count, currency, setCurrency, setDrawerOpen, setSearchOpen } = useStore();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const path = usePathname();

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  useEffect(() => setOpen(false), [path]);

  return (
    <>
      <div className="announce">
        <div className="announce-track">
          <span>Long-lasting · Alcohol-free · Made in the UAE</span>
          <span className="hide-sm">Delivered across Africa</span>
          <span className="hide-sm">Order online or on WhatsApp</span>
        </div>
      </div>
      <header className={`header ${scrolled ? "is-scrolled" : ""}`}>
        <div className="header-inner container">
          <div className="header-left">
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
          </div>

          <Link href="/" className="brand" aria-label="Saif Al Fares, home">
            <span className="mark brand-mark" aria-hidden />
            <span className="brand-word">Saif Al Fares</span>
          </Link>

          <div className="header-actions">
            <Link href="/finder" className="hide-sm nav-link">
              Scent Finder
            </Link>
            <button className="icon-btn" aria-label="Search" onClick={() => setSearchOpen(true)}>
              <SearchIcon />
            </button>
            <label className="currency hide-xs">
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

      <div className={`mobile-nav ${open ? "open" : ""}`} onClick={() => setOpen(false)} aria-hidden={!open}>
        <div className="mobile-nav-panel" onClick={(e) => e.stopPropagation()} role="dialog" aria-label="Menu">
          <button className="icon-btn" aria-label="Close menu" onClick={() => setOpen(false)}>
            <CloseIcon />
          </button>
          <Link href="/shop">Shop all</Link>
          {nav.map((n) => (
            <Link key={n.href} href={n.href}>
              {n.label}
            </Link>
          ))}
          <label className="currency mobile-currency">
            <span>Currency</span>
            <select value={currency} onChange={(e) => setCurrency(e.target.value as CurrencyCode)}>
              {(Object.keys(currencies) as CurrencyCode[]).map((c) => (
                <option key={c} value={c}>
                  {currencies[c].label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>
    </>
  );
}
