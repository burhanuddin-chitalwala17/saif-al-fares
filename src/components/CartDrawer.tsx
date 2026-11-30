"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { useStore } from "./StoreProvider";
import { CloseIcon, WhatsAppIcon } from "./Icons";
import { formatMoney } from "@/lib/money";
import { waLink } from "@/lib/whatsapp";

export function CartDrawer() {
  const { drawerOpen, setDrawerOpen, lines, subtotal, currency, setQty, remove, count } = useStore();

  useEffect(() => {
    document.body.style.overflow = drawerOpen ? "hidden" : "";
  }, [drawerOpen]);

  const waMessage =
    `Hello Saif Al Fares, I'd like to order:\n\n` +
    lines.map((l) => `• ${l.line.qty} × ${l.name} (${l.line.size}) — ${formatMoney(l.total, currency)}`).join("\n") +
    `\n\nSubtotal: ${formatMoney(subtotal, currency)}\n\nPlease confirm availability and delivery to: `;

  return (
    <div className={`drawer-wrap ${drawerOpen ? "open" : ""}`} aria-hidden={!drawerOpen}>
      <div className="drawer-scrim" onClick={() => setDrawerOpen(false)} />
      <aside className="drawer" role="dialog" aria-label="Shopping bag">
        <div className="drawer-head">
          <h2>Your Bag {count > 0 && <span>({count})</span>}</h2>
          <button className="icon-btn" aria-label="Close bag" onClick={() => setDrawerOpen(false)}>
            <CloseIcon />
          </button>
        </div>

        {lines.length === 0 ? (
          <div className="drawer-empty">
            <Image src="/brand/mark-gold.png" alt="" width={70} height={49} />
            <p>Your bag is empty.</p>
            <Link href="/shop" className="btn btn-dark" onClick={() => setDrawerOpen(false)}>
              Discover the collection
            </Link>
          </div>
        ) : (
          <>
            <ul className="drawer-lines">
              {lines.map((l) => (
                <li key={l.line.slug + l.line.size}>
                  <div className="thumb">
                    <Image src={l.image} alt={l.name} width={88} height={88} style={l.tint ? { filter: l.tint } : undefined} />
                  </div>
                  <div className="line-info">
                    <Link href={`/product/${l.line.slug}`} onClick={() => setDrawerOpen(false)} className="line-name">
                      {l.name}
                    </Link>
                    <span className="line-size">{l.line.size}</span>
                    <div className="qty">
                      <button aria-label="Decrease" onClick={() => setQty(l.line.slug, l.line.size, l.line.qty - 1)}>−</button>
                      <span>{l.line.qty}</span>
                      <button aria-label="Increase" onClick={() => setQty(l.line.slug, l.line.size, l.line.qty + 1)}>+</button>
                    </div>
                  </div>
                  <div className="line-right">
                    <span>{formatMoney(l.total, currency)}</span>
                    <button className="link-btn" onClick={() => remove(l.line.slug, l.line.size)}>Remove</button>
                  </div>
                </li>
              ))}
            </ul>
            <div className="drawer-foot">
              <div className="row-between">
                <span>Subtotal</span>
                <strong>{formatMoney(subtotal, currency)}</strong>
              </div>
              <p className="fine">Delivery is arranged and confirmed with you after ordering.</p>
              <Link href="/checkout" className="btn btn-dark btn-block" onClick={() => setDrawerOpen(false)}>
                Checkout securely
              </Link>
              <a href={waLink(waMessage)} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-block">
                <WhatsAppIcon /> Order via WhatsApp
              </a>
            </div>
          </>
        )}
      </aside>
    </div>
  );
}
