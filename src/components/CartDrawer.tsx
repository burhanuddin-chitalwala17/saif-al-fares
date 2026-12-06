"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { useStore } from "./StoreProvider";
import { CloseIcon, GiftIcon, WhatsAppIcon } from "./Icons";
import { formatMoney } from "@/lib/money";
import { waLink } from "@/lib/whatsapp";
import { getProduct, minSize } from "@/data/products";

// Small add-ons offered in the bag, in order of preference.
const addOns = ["musk-tahara", "bakhoor-surror", "heritage-noir"];

export function cartMessage(
  lines: { name: string; line: { size: string; qty: number }; total: number }[],
  subtotal: string,
  money: (n: number) => string,
  gift: { wrap: boolean; note: string }
) {
  return (
    `Hello Saif Al Fares, I'd like to order:\n\n` +
    lines.map((l) => `• ${l.line.qty} × ${l.name} (${l.line.size}) — ${money(l.total)}`).join("\n") +
    `\n\nSubtotal: ${subtotal}` +
    (gift.wrap ? `\nGift wrap: yes${gift.note ? ` — note: "${gift.note}"` : ""}` : "") +
    `\n\nPlease confirm availability and delivery to: `
  );
}

export function CartDrawer() {
  const { drawerOpen, setDrawerOpen, lines, subtotal, currency, setQty, remove, count, add, price, gift, setGift, cart } = useStore();

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
  }, [drawerOpen]);

  const money = (n: number) => formatMoney(n, currency);
  const upsell = addOns.map((s) => getProduct(s)!).find((p) => p && !p.soldOut && !cart.some((l) => l.slug === p.slug));

  return (
    <div className={`drawer-wrap ${drawerOpen ? "open" : ""}`} aria-hidden={!drawerOpen}>
      <div className="drawer-scrim" onClick={() => setDrawerOpen(false)} />
      <aside className="drawer" role="dialog" aria-label="Shopping bag">
        <div className="drawer-head">
          <h2>
            Your bag {count > 0 && <span>({count})</span>}
          </h2>
          <button className="icon-btn" aria-label="Close bag" onClick={() => setDrawerOpen(false)}>
            <CloseIcon />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <span className="mark mark-lg" aria-hidden />
            <p>Your bag is empty.</p>
            <Link href="/shop" className="btn btn-primary" onClick={() => setDrawerOpen(false)}>
              Explore the collection
            </Link>
            <Link href="/finder" className="btn-text" onClick={() => setDrawerOpen(false)}>
              Not sure? Take the Scent Finder
            </Link>
          </div>
        ) : (
          <>
            <ul className="drawer-lines">
              {lines.map((l) => (
                <li key={l.line.slug + l.line.size}>
                  <div className="thumb">
                    <Image src={l.image} alt={l.name} width={88} height={88} />
                  </div>
                  <div className="line-info">
                    <Link href={`/product/${l.line.slug}`} onClick={() => setDrawerOpen(false)} className="line-name">
                      {l.name}
                    </Link>
                    <span className="line-size">{l.line.size}</span>
                    <div className="qty">
                      <button aria-label="Decrease" onClick={() => setQty(l.line.slug, l.line.size, l.line.qty - 1)}>
                        −
                      </button>
                      <span>{l.line.qty}</span>
                      <button aria-label="Increase" onClick={() => setQty(l.line.slug, l.line.size, l.line.qty + 1)}>
                        +
                      </button>
                    </div>
                  </div>
                  <div className="line-right">
                    <span>{money(l.total)}</span>
                    <button className="link-btn" onClick={() => remove(l.line.slug, l.line.size)}>
                      Remove
                    </button>
                  </div>
                </li>
              ))}
              {upsell && (
                <li className="upsell">
                  <div className="thumb">
                    <Image src={upsell.images[0]} alt="" width={64} height={64} />
                  </div>
                  <div className="line-info">
                    <span className="upsell-eyebrow">Complete the ritual</span>
                    <span className="line-name">{upsell.name}</span>
                    <span className="line-size">{price(minSize(upsell).priceUsd)}</span>
                  </div>
                  <button className="btn btn-sm btn-outline" onClick={() => add(upsell.slug, minSize(upsell).label)}>
                    Add
                  </button>
                </li>
              )}
            </ul>
            <div className="drawer-foot">
              <label className="gift-toggle">
                <input type="checkbox" checked={gift.wrap} onChange={(e) => setGift({ ...gift, wrap: e.target.checked })} />
                <GiftIcon />
                <span>
                  <strong>Gift wrap this order</strong>
                  <small>Complimentary, with a handwritten note</small>
                </span>
              </label>
              {gift.wrap && (
                <textarea
                  className="gift-note"
                  rows={2}
                  maxLength={160}
                  placeholder="Your message (optional)"
                  value={gift.note}
                  onChange={(e) => setGift({ ...gift, note: e.target.value })}
                />
              )}
              <div className="row-between">
                <span>Subtotal</span>
                <strong>{money(subtotal)}</strong>
              </div>
              <p className="fine">Delivery is arranged and confirmed with you after you order.</p>
              <Link href="/checkout" className="btn btn-primary btn-block" onClick={() => setDrawerOpen(false)}>
                Checkout securely
              </Link>
              <a href={waLink(cartMessage(lines, money(subtotal), money, gift))} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-block">
                <WhatsAppIcon /> Order via WhatsApp
              </a>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
