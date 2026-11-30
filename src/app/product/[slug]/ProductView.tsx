"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { categories, getProduct } from "@/data/products";
import { useStore } from "@/components/StoreProvider";
import { waLink } from "@/lib/whatsapp";
import { TruckIcon, ShieldIcon, WhatsAppIcon } from "@/components/Icons";

export function ProductView({ slug }: { slug: string }) {
  const p = getProduct(slug)!;
  const router = useRouter();
  const { price, add, setDrawerOpen } = useStore();
  const [img, setImg] = useState(0);
  const [size, setSize] = useState(p.sizes[p.sizes.length > 1 ? 1 : 0].label);
  const [qty, setQty] = useState(1);
  const [open, setOpen] = useState<string | null>("about");

  const s = p.sizes.find((x) => x.label === size)!;
  const cat = categories.find((c) => c.id === p.category)!;
  const tintFor = (src: string) => (src.includes("box") || src.includes("notes") ? undefined : p.tint);

  const sections = [
    { id: "about", title: "About the fragrance", body: <p>{p.description}</p> },
    {
      id: "notes",
      title: "Notes",
      body: (
        <dl className="notes-list">
          {p.notes.map((n) => (
            <div key={n.label}>
              <dt>{n.label}</dt>
              <dd>{n.items.join(" · ")}</dd>
            </div>
          ))}
        </dl>
      ),
    },
    {
      id: "delivery",
      title: "Delivery & payment",
      body: (
        <p>
          Pay securely online by card, mobile money, bank transfer or USSD, or order on WhatsApp. After you order, our
          team contacts you to confirm delivery details and timing for your city.
        </p>
      ),
    },
  ];

  return (
    <section className="pdp container">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> / <Link href={`/shop?c=${cat.id}`}>{cat.name}</Link> / <span>{p.name}</span>
      </nav>
      <div className="pdp-grid">
        <div className="gallery">
          <div className="gallery-main">
            {p.badge && <span className="badge">{p.badge}</span>}
            <Image
              key={p.images[img]}
              src={p.images[img]}
              alt={p.name}
              fill
              priority
              sizes="(max-width: 900px) 100vw, 50vw"
              style={tintFor(p.images[img]) ? { filter: tintFor(p.images[img]) } : undefined}
            />
          </div>
          {p.images.length > 1 && (
            <div className="thumbs">
              {p.images.map((src, i) => (
                <button key={src} className={i === img ? "on" : ""} onClick={() => setImg(i)} aria-label={`View image ${i + 1}`}>
                  <Image src={src} alt="" width={90} height={90} style={tintFor(src) ? { filter: tintFor(src) } : undefined} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pdp-info">
          <span className="eyebrow">{p.subtitle}</span>
          <h1>{p.name}</h1>
          <p className="pdp-short">{p.short}</p>
          <span className="price price-lg">{price(s.priceUsd)}</span>

          {p.sizes.length > 1 && (
            <div className="field">
              <span className="field-label">Size</span>
              <div className="sizes">
                {p.sizes.map((x) => (
                  <button key={x.label} className={`size ${x.label === size ? "on" : ""}`} onClick={() => setSize(x.label)}>
                    {x.label}
                    <small>{price(x.priceUsd)}</small>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div className="buy-row">
            <div className="qty qty-lg">
              <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>−</button>
              <span>{qty}</span>
              <button aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)}>+</button>
            </div>
            <button
              className="btn btn-dark grow"
              onClick={() => {
                add(p.slug, size, qty);
                setDrawerOpen(true);
              }}
            >
              Add to bag
            </button>
          </div>
          <button
            className="btn btn-gold btn-block"
            onClick={() => {
              add(p.slug, size, qty);
              router.push("/checkout");
            }}
          >
            Buy now
          </button>
          <a
            className="btn btn-wa-outline btn-block"
            href={waLink(
              `Hello Saif Al Fares, I'm interested in ${p.name} (${size}) × ${qty} — ${price(s.priceUsd * qty)}. Is it available?`
            )}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={18} /> Ask about this on WhatsApp
          </a>

          <div className="pdp-assure">
            <span>
              <ShieldIcon size={20} /> Authentic &amp; sealed
            </span>
            <span>
              <TruckIcon size={20} /> Delivery confirmed after order
            </span>
          </div>

          <div className="accordion">
            {sections.map((sec) => (
              <div key={sec.id} className={`acc ${open === sec.id ? "open" : ""}`}>
                <button onClick={() => setOpen(open === sec.id ? null : sec.id)} aria-expanded={open === sec.id}>
                  {sec.title}
                  <span>{open === sec.id ? "−" : "+"}</span>
                </button>
                {open === sec.id && <div className="acc-body">{sec.body}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
