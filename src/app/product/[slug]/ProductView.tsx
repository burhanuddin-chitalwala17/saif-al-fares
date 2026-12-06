"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { categories, families, getProduct } from "@/data/products";
import { useStore } from "@/components/StoreProvider";
import { Price } from "@/components/Price";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "@/components/Icons";

export function ProductView({ slug }: { slug: string }) {
  const p = getProduct(slug)!;
  const router = useRouter();
  const { price, add, notify } = useStore();
  const [img, setImg] = useState(0);
  const [size, setSize] = useState(p.sizes[p.sizes.length - 1].label);
  const [qty, setQty] = useState(1);
  const [open, setOpen] = useState<string | null>("about");
  const [sticky, setSticky] = useState(false);
  const buyRef = useRef<HTMLDivElement>(null);

  // Show the sticky mobile bar once the main buy buttons scroll out of view.
  useEffect(() => {
    const el = buyRef.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setSticky(!e.isIntersecting && e.boundingClientRect.top < 0));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const s = p.sizes.find((x) => x.label === size)!;
  const cat = categories.find((c) => c.id === p.category)!;
  const fams = families.filter((f) => p.families.includes(f.id));
  const addToBag = () => {
    add(p.slug, size, qty);
    notify(`${p.name} added to your bag`);
  };

  const sections = [
    { id: "about", title: "About the fragrance", body: <p>{p.description}</p> },
    {
      id: "wear",
      title: "How to wear it",
      body:
        p.category === "oils" ? (
          <p>Touch the wand to pulse points: wrists, the base of the throat and behind the ears. Do not rub; let the oil settle. Layer under an eau de parfum to make it last longer.</p>
        ) : p.category === "oud" ? (
          <p>Warm a piece on charcoal or an electric burner and let the smoke rise through the room. Pass clothes and hair through it for a lasting trace of scent.</p>
        ) : (
          <p>Spray from about 15 cm onto pulse points and clothing. For more staying power, apply over a touch of alcohol-free perfume oil.</p>
        ),
    },
    {
      id: "delivery",
      title: "Delivery & payment",
      body: (
        <p>Pay securely online by card, mobile money, bank transfer or USSD, or order on WhatsApp. After you order, our team contacts you to confirm delivery details and timing for your city.</p>
      ),
    },
  ];

  return (
    <section className="pdp container">
      <nav className="crumbs" aria-label="Breadcrumb">
        <Link href="/">Home</Link> <span>/</span> <Link href={`/shop?c=${cat.id}`}>{cat.name}</Link> <span>/</span> <span aria-current="page">{p.name}</span>
      </nav>
      <div className="pdp-grid">
        <div className="gallery">
          <div className="gallery-main">
            {p.soldOut && <span className="flag flag-out">Sold out</span>}
            <Image key={p.images[img]} src={p.images[img]} alt={`${p.name}, image ${img + 1}`} fill priority sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          {p.images.length > 1 && (
            <div className="thumbs">
              {p.images.map((src, i) => (
                <button key={src} className={i === img ? "on" : ""} onClick={() => setImg(i)} aria-label={`Show image ${i + 1}`} aria-pressed={i === img}>
                  <Image src={src} alt="" width={96} height={96} />
                </button>
              ))}
            </div>
          )}
        </div>

        <div className="pdp-info">
          <span className="eyebrow">{p.line}</span>
          <h1>
            {p.name}
            {p.nameAr && (
              <span className="pdp-ar" lang="ar" dir="rtl">
                {p.nameAr}
              </span>
            )}
          </h1>
          <p className="pdp-short">{p.short}</p>
          <Price size={s} large />

          <ul className="attrs">
            {p.alcoholFree && <li>Alcohol-free</li>}
            <li>Long-lasting</li>
            <li>Made in the UAE</li>
            {p.for && <li>{p.for === "Unisex" ? "Unisex" : `For ${p.for.toLowerCase()}`}</li>}
            {fams.map((f) => (
              <li key={f.id}>
                <Link href={`/shop?f=${f.id}`}>{f.name}</Link>
              </li>
            ))}
          </ul>

          {p.sizes.length > 1 && (
            <div className="field">
              <span className="field-label">{p.category === "oud" ? "Finish" : "Size"}</span>
              <div className="sizes" role="radiogroup">
                {p.sizes.map((x) => (
                  <button key={x.label} role="radio" aria-checked={x.label === size} className={`size ${x.label === size ? "on" : ""}`} onClick={() => setSize(x.label)}>
                    {x.label}
                    <small>{price(x.priceUsd)}</small>
                  </button>
                ))}
              </div>
            </div>
          )}

          <div ref={buyRef}>
            {p.soldOut ? (
              <div className="soldout-box">
                <strong>Sold out for now</strong>
                <p>We restock regularly. Leave your number on WhatsApp and we&rsquo;ll tell you the moment it&rsquo;s back.</p>
                <a className="btn btn-wa btn-block" href={waLink(`Hello Saif Al Fares, please let me know when ${p.name} is back in stock.`)} target="_blank" rel="noopener noreferrer">
                  <WhatsAppIcon size={18} /> Notify me on WhatsApp
                </a>
              </div>
            ) : (
              <>
                <div className="buy-row">
                  <div className="qty qty-lg">
                    <button aria-label="Decrease quantity" onClick={() => setQty((q) => Math.max(1, q - 1))}>
                      −
                    </button>
                    <span aria-live="polite">{qty}</span>
                    <button aria-label="Increase quantity" onClick={() => setQty((q) => q + 1)}>
                      +
                    </button>
                  </div>
                  <button className="btn btn-primary grow" onClick={addToBag}>
                    Add to bag · {price(s.priceUsd * qty)}
                  </button>
                </div>
                <button
                  className="btn btn-outline btn-block"
                  onClick={() => {
                    add(p.slug, size, qty);
                    router.push("/checkout");
                  }}
                >
                  Buy now
                </button>
              </>
            )}
          </div>
          <a
            className="btn-text wa-ask"
            href={waLink(`Hello Saif Al Fares, I'm interested in ${p.name} (${size}) × ${qty}. Could you tell me more?`)}
            target="_blank"
            rel="noopener noreferrer"
          >
            <WhatsAppIcon size={18} /> Questions? Ask a fragrance expert on WhatsApp
          </a>

          {p.notes.length > 0 && (
            <div className="pyramid" aria-label="Fragrance notes">
              {p.notes.map((n) => (
                <div key={n.label} className={`tier tier-${n.label.toLowerCase()}`}>
                  <span>{n.label === "Accord" ? "Main accord" : `${n.label} notes`}</span>
                  <p>{n.items.join(" · ")}</p>
                </div>
              ))}
            </div>
          )}

          <div className="accordion">
            {sections.map((sec) => (
              <div key={sec.id} className={`acc ${open === sec.id ? "open" : ""}`}>
                <button onClick={() => setOpen(open === sec.id ? null : sec.id)} aria-expanded={open === sec.id}>
                  {sec.title}
                  <span aria-hidden>{open === sec.id ? "−" : "+"}</span>
                </button>
                {open === sec.id && <div className="acc-body">{sec.body}</div>}
              </div>
            ))}
          </div>
        </div>
      </div>

      {!p.soldOut && (
        <div className={`sticky-buy ${sticky ? "show" : ""}`} aria-hidden={!sticky}>
          <div>
            <strong>{p.name}</strong>
            <span>
              {size} · {price(s.priceUsd)}
            </span>
          </div>
          <button className="btn btn-primary" onClick={addToBag} tabIndex={sticky ? 0 : -1}>
            Add to bag
          </button>
        </div>
      )}
    </section>
  );
}
