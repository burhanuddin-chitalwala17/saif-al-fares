"use client";

import Image from "next/image";
import Link from "next/link";
import Script from "next/script";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { countries, currencies, site } from "@/config/site";
import { useStore } from "@/components/StoreProvider";
import { formatMoney } from "@/lib/money";
import { newOrderId, saveOrder, type Order } from "@/lib/orders";
import { waLink } from "@/lib/whatsapp";
import { ShieldIcon, WhatsAppIcon } from "@/components/Icons";

declare global {
  interface Window {
    FlutterwaveCheckout?: (opts: Record<string, unknown>) => { close: () => void };
  }
}

export default function CheckoutPage() {
  const router = useRouter();
  const { lines, subtotal, currency, clear, gift } = useStore();
  const [method, setMethod] = useState<"online" | "whatsapp">("online");
  const [busy, setBusy] = useState(false);
  const [demoOpen, setDemoOpen] = useState<null | (() => void)>(null);
  const [form, setForm] = useState({
    name: "",
    email: "",
    phone: "",
    country: currencies[currency].country === "International" ? "Nigeria" : currencies[currency].country,
    city: "",
    address: "",
    note: "",
  });

  const set = (k: keyof typeof form) => (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) =>
    setForm((f) => ({ ...f, [k]: e.target.value }));

  if (lines.length === 0) {
    return (
      <section className="section ivory">
        <div className="container center narrow">
          <span className="mark mark-lg" aria-hidden />
          <h1 className="h-md">Your bag is empty</h1>
          <p>Add a fragrance to continue to checkout.</p>
          <Link href="/shop" className="btn btn-primary">
            Discover the collection
          </Link>
        </div>
      </section>
    );
  }

  const buildOrder = (status: "paid" | "pending", reference?: string, demo?: boolean): Order => ({
    id: newOrderId(),
    createdAt: new Date().toISOString(),
    currency,
    items: lines.map((l) => ({ name: l.name, size: l.line.size, qty: l.line.qty, unit: l.unit, total: l.total })),
    subtotal,
    customer: form,
    gift: gift.wrap ? gift : undefined,
    payment: { method, status, reference, demo },
  });

  const finish = (o: Order) => {
    saveOrder(o);
    clear();
    router.push(`/order?id=${o.id}`);
  };

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (method === "whatsapp") {
      const o = buildOrder("pending");
      const msg =
        `Hello Saif Al Fares, I'd like to place order ${o.id}:\n\n` +
        o.items.map((i) => `• ${i.qty} × ${i.name} (${i.size}) — ${formatMoney(i.total, currency)}`).join("\n") +
        `\n\nTotal: ${formatMoney(o.subtotal, currency)}\nName: ${form.name}\nPhone: ${form.phone}\nDeliver to: ${form.address}, ${form.city}, ${form.country}` +
        (gift.wrap ? `\nGift wrap: yes${gift.note ? ` — note: "${gift.note}"` : ""}` : "") +
        (form.note ? `\nNote: ${form.note}` : "");
      window.open(waLink(msg), "_blank", "noopener,noreferrer");
      finish(o);
      return;
    }

    const txRef = newOrderId();
    if (site.flutterwavePublicKey && window.FlutterwaveCheckout) {
      setBusy(true);
      const modal = window.FlutterwaveCheckout({
        public_key: site.flutterwavePublicKey,
        tx_ref: txRef,
        amount: subtotal,
        currency,
        payment_options: "card, banktransfer, ussd, mobilemoneyghana, mobilemoneyuganda, mpesa, mobilemoneyfranco",
        customer: { email: form.email, phone_number: form.phone, name: form.name },
        customizations: {
          title: "Saif Al Fares",
          description: `Order ${txRef}`,
          logo: `${window.location.origin}/icon-192.png`,
        },
        callback: (res: { status: string; transaction_id?: number }) => {
          modal.close();
          setBusy(false);
          if (res.status === "successful" || res.status === "completed") {
            const o = buildOrder("paid", String(res.transaction_id ?? txRef));
            o.id = txRef;
            finish(o);
          }
        },
        onclose: () => setBusy(false),
      });
    } else {
      // Demo mode: no gateway key configured yet.
      setDemoOpen(() => () => {
        const o = buildOrder("paid", `DEMO-${txRef}`, true);
        o.id = txRef;
        finish(o);
      });
    }
  };

  return (
    <>
      {site.flutterwavePublicKey && <Script src="https://checkout.flutterwave.com/v3.js" strategy="afterInteractive" />}
      <section className="checkout container">
        <h1 className="h-md">Checkout</h1>
        <form className="checkout-grid" onSubmit={submit}>
          <div className="checkout-form">
            <fieldset>
              <legend>Contact</legend>
              <div className="form-row">
                <label>
                  Full name
                  <input required value={form.name} onChange={set("name")} autoComplete="name" />
                </label>
              </div>
              <div className="form-row two">
                <label>
                  WhatsApp / phone
                  <input required type="tel" value={form.phone} onChange={set("phone")} placeholder="+234 …" autoComplete="tel" />
                </label>
                <label>
                  Email
                  <input required={method === "online"} type="email" value={form.email} onChange={set("email")} autoComplete="email" />
                </label>
              </div>
            </fieldset>

            <fieldset>
              <legend>Delivery address</legend>
              <div className="form-row two">
                <label>
                  Country
                  <select value={form.country} onChange={set("country")}>
                    {countries.map((c) => (
                      <option key={c}>{c}</option>
                    ))}
                  </select>
                </label>
                <label>
                  City
                  <input required value={form.city} onChange={set("city")} autoComplete="address-level2" />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Address
                  <input required value={form.address} onChange={set("address")} autoComplete="street-address" />
                </label>
              </div>
              <div className="form-row">
                <label>
                  Order note <span className="muted">(optional: gift message, attar choice for gift set…)</span>
                  <textarea rows={2} value={form.note} onChange={set("note")} />
                </label>
              </div>
              <p className="fine">Our team will contact you to confirm delivery timing and any delivery fee for your area.</p>
            </fieldset>

            <fieldset>
              <legend>Payment</legend>
              <label className={`pay-opt ${method === "online" ? "on" : ""}`}>
                <input type="radio" name="m" checked={method === "online"} onChange={() => setMethod("online")} />
                <div>
                  <strong>Pay securely online</strong>
                  <span>Card, mobile money, M-Pesa, bank transfer or USSD via Flutterwave</span>
                </div>
                <ShieldIcon size={22} />
              </label>
              <label className={`pay-opt ${method === "whatsapp" ? "on" : ""}`}>
                <input type="radio" name="m" checked={method === "whatsapp"} onChange={() => setMethod("whatsapp")} />
                <div>
                  <strong>Confirm on WhatsApp</strong>
                  <span>Send your order to our team and arrange payment with them</span>
                </div>
                <WhatsAppIcon size={22} />
              </label>
            </fieldset>
          </div>

          <aside className="summary">
            <h2>Order summary</h2>
            <ul>
              {lines.map((l) => (
                <li key={l.line.slug + l.line.size}>
                  <div className="thumb">
                    <Image src={l.image} alt="" width={64} height={64} />
                    <span className="thumb-qty">{l.line.qty}</span>
                  </div>
                  <div className="grow">
                    <strong>{l.name}</strong>
                    <span className="muted">{l.line.size}</span>
                  </div>
                  <span>{formatMoney(l.total, currency)}</span>
                </li>
              ))}
            </ul>
            <div className="row-between">
              <span>Subtotal</span>
              <span>{formatMoney(subtotal, currency)}</span>
            </div>
            {gift.wrap && (
              <div className="row-between muted">
                <span>Gift wrap</span>
                <span>Complimentary</span>
              </div>
            )}
            <div className="row-between muted">
              <span>Delivery</span>
              <span>Confirmed after order</span>
            </div>
            <div className="row-between total">
              <span>Total</span>
              <strong>{formatMoney(subtotal, currency)}</strong>
            </div>
            <button className={`btn btn-block ${method === "online" ? "btn-primary" : "btn-wa"}`} disabled={busy}>
              {method === "online" ? (
                <>Pay {formatMoney(subtotal, currency)}</>
              ) : (
                <>
                  <WhatsAppIcon size={18} /> Send order on WhatsApp
                </>
              )}
            </button>
            <p className="fine center">
              <ShieldIcon size={14} /> Payments are encrypted and processed by Flutterwave.
            </p>
          </aside>
        </form>
      </section>

      {demoOpen && (
        <div className="modal-wrap" role="dialog" aria-label="Demo payment">
          <div className="modal">
            <span className="mark mark-lg" aria-hidden />
            <h2>Demo payment</h2>
            <p>
              This is the demo store, so no real payment is taken. With the client&rsquo;s Flutterwave key, the real secure
              payment window opens here, with card, mobile money, M-Pesa, bank transfer and USSD.
            </p>
            <p className="price price-lg">{formatMoney(subtotal, currency)}</p>
            <div className="modal-actions">
              <button className="btn btn-outline" onClick={() => setDemoOpen(null)}>
                Cancel
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  const done = demoOpen;
                  setDemoOpen(null);
                  done();
                }}
              >
                Simulate successful payment
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
