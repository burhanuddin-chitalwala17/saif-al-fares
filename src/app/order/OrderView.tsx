"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { getOrder, type Order } from "@/lib/orders";
import { formatMoney } from "@/lib/money";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/Icons";

export function OrderView() {
  const id = useSearchParams().get("id") || "";
  const [order, setOrder] = useState<Order | null | undefined>(undefined);

  useEffect(() => setOrder(getOrder(id)), [id]);

  if (order === undefined) return <section className="section ivory" style={{ minHeight: "60vh" }} />;
  if (!order)
    return (
      <section className="section ivory">
        <div className="container center narrow">
          <h1 className="h-md">Order not found</h1>
          <Link href="/shop" className="btn btn-primary">
            Continue shopping
          </Link>
        </div>
      </section>
    );

  const paid = order.payment.status === "paid";
  const money = (n: number) => formatMoney(n, order.currency);
  const msg =
    `Hello Saif Al Fares, this is ${order.customer.name}. ` +
    (paid ? `I've paid for order ${order.id} (${money(order.subtotal)}).` : `I've placed order ${order.id} (${money(order.subtotal)}).`) +
    ` Please confirm delivery to ${order.customer.address}, ${order.customer.city}, ${order.customer.country}.`;

  return (
    <section className="section ivory">
      <div className="container confirm">
        <div className="confirm-head">
          <span className="mark mark-lg" aria-hidden />
          <span className="eyebrow">{paid ? "Payment received" : "Order received"}</span>
          <h1 className="h-md">Thank you, {order.customer.name.split(" ")[0]}.</h1>
          <p>
            Your order <strong>{order.id}</strong> is {paid ? "confirmed" : "awaiting confirmation"}. Our team will contact
            you on <strong>{order.customer.phone}</strong> to arrange delivery.
          </p>
          {order.payment.demo && <p className="demo-note">Demo order: no real payment was taken.</p>}
        </div>

        <div className="confirm-card">
          <ul>
            {order.items.map((i, k) => (
              <li key={k} className="row-between">
                <span>
                  {i.qty} × {i.name} <span className="muted">({i.size})</span>
                </span>
                <span>{money(i.total)}</span>
              </li>
            ))}
          </ul>
          <div className="row-between total">
            <span>Total {paid ? "paid" : "due"}</span>
            <strong>{money(order.subtotal)}</strong>
          </div>
          <dl className="confirm-meta">
            <div>
              <dt>Deliver to</dt>
              <dd>
                {order.customer.address}, {order.customer.city}, {order.customer.country}
              </dd>
            </div>
            {order.gift?.wrap && (
              <div>
                <dt>Gift wrap</dt>
                <dd>Yes{order.gift.note ? <span className="muted"> · &ldquo;{order.gift.note}&rdquo;</span> : null}</dd>
              </div>
            )}
            <div>
              <dt>Payment</dt>
              <dd>
                {order.payment.method === "online" ? "Paid online" : "To be arranged on WhatsApp"}
                {order.payment.reference && <span className="muted"> · Ref {order.payment.reference}</span>}
              </dd>
            </div>
          </dl>
        </div>

        <div className="confirm-actions">
          <a href={waLink(msg)} target="_blank" rel="noopener noreferrer" className="btn btn-wa">
            <WhatsAppIcon size={18} /> Confirm delivery on WhatsApp
          </a>
          <Link href="/shop" className="btn btn-outline">
            Continue shopping
          </Link>
        </div>
      </div>
    </section>
  );
}
