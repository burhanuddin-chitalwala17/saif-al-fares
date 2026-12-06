"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { currencies, site, timezoneCurrency, type CurrencyCode } from "@/config/site";
import { getProduct } from "@/data/products";
import { formatMoney, toLocal } from "@/lib/money";

export type CartLine = { slug: string; size: string; qty: number };

type Store = {
  currency: CurrencyCode;
  setCurrency: (c: CurrencyCode) => void;
  price: (usd: number) => string;
  local: (usd: number) => number;
  cart: CartLine[];
  add: (slug: string, size: string, qty?: number) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  remove: (slug: string, size: string) => void;
  clear: () => void;
  count: number;
  subtotal: number; // in local currency
  lines: { line: CartLine; name: string; image: string; unit: number; total: number }[];
  gift: { wrap: boolean; note: string };
  setGift: (g: { wrap: boolean; note: string }) => void;
  searchOpen: boolean;
  setSearchOpen: (o: boolean) => void;
  toast: string | null;
  notify: (msg: string) => void;
  drawerOpen: boolean;
  setDrawerOpen: (o: boolean) => void;
};

const Ctx = createContext<Store | null>(null);

const CART_KEY = "saf.cart";
const CUR_KEY = "saf.currency";
const GIFT_KEY = "saf.gift";

function read<T>(key: string, fallback: T): T {
  try {
    const v = localStorage.getItem(key);
    return v ? (JSON.parse(v) as T) : fallback;
  } catch {
    return fallback;
  }
}
function write(key: string, v: unknown) {
  try {
    localStorage.setItem(key, JSON.stringify(v));
  } catch {}
}

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [currency, setCurrencyState] = useState<CurrencyCode>(site.defaultCurrency);
  const [cart, setCart] = useState<CartLine[]>([]);
  const [ready, setReady] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [gift, setGiftState] = useState({ wrap: false, note: "" });
  const [toast, setToast] = useState<string | null>(null);
  const notify = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => setToast((t) => (t === msg ? null : t)), 2600);
  }, []);
  const setGift = useCallback((g: { wrap: boolean; note: string }) => {
    setGiftState(g);
    write(GIFT_KEY, g);
  }, []);

  useEffect(() => {
    setCart(read<CartLine[]>(CART_KEY, []));
    setGiftState(read(GIFT_KEY, { wrap: false, note: "" }));
    const saved = read<CurrencyCode | null>(CUR_KEY, null);
    if (saved && currencies[saved]) setCurrencyState(saved);
    else {
      try {
        const tz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        if (timezoneCurrency[tz]) setCurrencyState(timezoneCurrency[tz]);
      } catch {}
    }
    setReady(true);
  }, []);

  useEffect(() => {
    if (ready) write(CART_KEY, cart);
  }, [cart, ready]);

  const setCurrency = useCallback((c: CurrencyCode) => {
    setCurrencyState(c);
    write(CUR_KEY, c);
  }, []);

  const add = useCallback((slug: string, size: string, qty = 1) => {
    setCart((prev) => {
      const i = prev.findIndex((l) => l.slug === slug && l.size === size);
      if (i >= 0) {
        const next = [...prev];
        next[i] = { ...next[i], qty: next[i].qty + qty };
        return next;
      }
      return [...prev, { slug, size, qty }];
    });
  }, []);

  const setQty = useCallback((slug: string, size: string, qty: number) => {
    setCart((prev) =>
      qty <= 0
        ? prev.filter((l) => !(l.slug === slug && l.size === size))
        : prev.map((l) => (l.slug === slug && l.size === size ? { ...l, qty } : l))
    );
  }, []);

  const remove = useCallback((slug: string, size: string) => {
    setCart((prev) => prev.filter((l) => !(l.slug === slug && l.size === size)));
  }, []);

  const value = useMemo<Store>(() => {
    const local = (usd: number) => toLocal(usd, currency);
    const lines = cart.flatMap((line) => {
      const p = getProduct(line.slug);
      const s = p?.sizes.find((x) => x.label === line.size);
      if (!p || !s) return [];
      const unit = local(s.priceUsd);
      return [{ line, name: p.name, image: p.images[0], unit, total: unit * line.qty }];
    });
    return {
      currency,
      setCurrency,
      local,
      price: (usd: number) => formatMoney(local(usd), currency),
      cart,
      add,
      setQty,
      remove,
      clear: () => {
        setCart([]);
        setGift({ wrap: false, note: "" });
      },
      count: cart.reduce((n, l) => n + l.qty, 0),
      subtotal: lines.reduce((n, l) => n + l.total, 0),
      lines,
      drawerOpen,
      setDrawerOpen,
      gift,
      setGift,
      searchOpen,
      setSearchOpen,
      toast,
      notify,
    };
  }, [currency, cart, drawerOpen, gift, searchOpen, toast, setCurrency, add, setQty, remove, setGift, notify]);

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useStore() {
  const c = useContext(Ctx);
  if (!c) throw new Error("useStore must be used inside StoreProvider");
  return c;
}
