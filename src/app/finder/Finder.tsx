"use client";

import Link from "next/link";
import Image from "next/image";
import { useMemo, useState } from "react";
import { families, minSize, products, type Family, type Product } from "@/data/products";
import { useStore } from "@/components/StoreProvider";
import { Price } from "@/components/Price";
import { waLink } from "@/lib/whatsapp";
import { ArrowIcon, WhatsAppIcon } from "@/components/Icons";

type Who = "her" | "him" | "anyone";
type Format = "spray" | "oil" | "either";
type Moment = "day" | "evening" | "always";
type Answers = { who?: Who; fam?: Family; format?: Format; moment?: Moment };

const steps = [
  {
    key: "who" as const,
    q: "Who is it for?",
    options: [
      { v: "her", label: "For her", hint: "Myself or a gift" },
      { v: "him", label: "For him", hint: "Myself or a gift" },
      { v: "anyone", label: "Anyone", hint: "Shareable, unisex" },
    ],
  },
  {
    key: "fam" as const,
    q: "Which of these draws you in?",
    options: families.map((f) => ({ v: f.id, label: f.name, hint: f.hint })),
  },
  {
    key: "format" as const,
    q: "How do you like to wear scent?",
    options: [
      { v: "spray", label: "A spray", hint: "Eau de parfum or Acqua" },
      { v: "oil", label: "A perfume oil", hint: "Alcohol-free, close to skin" },
      { v: "either", label: "Either is fine", hint: "Show me the best match" },
    ],
  },
  {
    key: "moment" as const,
    q: "When will you wear it most?",
    options: [
      { v: "day", label: "Daytime", hint: "Office, errands, warm weather" },
      { v: "evening", label: "Evenings", hint: "Dinners, weddings, occasions" },
      { v: "always", label: "All the time", hint: "My everyday signature" },
    ],
  },
];

const dayFams: Family[] = ["fresh", "fruity", "floral"];
const nightFams: Family[] = ["woody", "musk"];

function score(p: Product, a: Answers) {
  let s = 0;
  const why: string[] = [];
  if (a.fam && p.families.includes(a.fam)) {
    s += 4;
    why.push(families.find((f) => f.id === a.fam)!.name.toLowerCase());
  }
  if (a.format === "spray" && (p.category === "perfume" || p.category === "acqua")) s += 2;
  if (a.format === "oil" && p.category === "oils") {
    s += 2;
    why.push("alcohol-free oil");
  }
  if (a.who === "her" && (p.for === "Women" || p.for === "Unisex")) s += 1.5;
  if (a.who === "him" && (p.for === "Men" || p.for === "Unisex")) s += 1.5;
  if (a.who === "him" && p.for === "Women") s -= 3;
  if (a.who === "anyone" && p.for === "Unisex") s += 1.5;
  if (a.moment === "day" && p.families.some((f) => dayFams.includes(f))) {
    s += 1;
    why.push("easy for daytime");
  }
  if (a.moment === "evening" && p.families.some((f) => nightFams.includes(f))) {
    s += 1;
    why.push("deep enough for evenings");
  }
  if (p.notes.length) s += 0.5; // prefer scents we can describe
  if (p.category === "oud" || p.category === "gifts") s -= 2;
  if (p.soldOut) s -= 10;
  return { p, s, why };
}

export function Finder() {
  const [step, setStep] = useState(0);
  const [a, setA] = useState<Answers>({});
  const { add, notify } = useStore();
  const done = step >= steps.length;

  const picks = useMemo(
    () =>
      done
        ? products
            .map((p) => score(p, a))
            .sort((x, y) => y.s - x.s)
            .slice(0, 3)
        : [],
    [done, a]
  );

  const restart = () => {
    setA({});
    setStep(0);
  };

  const summary = picks.map((r) => r.p.name).join(", ");

  return (
    <section className="finder section">
      <div className="container finder-inner">
        {!done ? (
          <>
            <div className="finder-progress" aria-label={`Question ${step + 1} of ${steps.length}`}>
              {steps.map((_, i) => (
                <span key={i} className={i <= step ? "on" : ""} />
              ))}
            </div>
            <span className="eyebrow">
              Scent Finder · {step + 1} of {steps.length}
            </span>
            <h1 className="finder-q">{steps[step].q}</h1>
            <div className="finder-options">
              {steps[step].options.map((o) => {
                const key = steps[step].key;
                const on = a[key] === o.v;
                return (
                  <button
                    key={o.v}
                    className={`finder-opt ${on ? "on" : ""}`}
                    aria-pressed={on}
                    onClick={() => {
                      setA((prev) => ({ ...prev, [key]: o.v }));
                      setStep((s) => s + 1);
                    }}
                  >
                    <strong>{o.label}</strong>
                    <small>{o.hint}</small>
                  </button>
                );
              })}
            </div>
            {step > 0 && (
              <button className="btn-text" onClick={() => setStep((s) => s - 1)}>
                ← Back
              </button>
            )}
          </>
        ) : (
          <>
            <span className="eyebrow">Your matches</span>
            <h1 className="finder-q">Three scents we think you&rsquo;ll love</h1>
            <div className="finder-results">
              {picks.map(({ p, why }, i) => {
                const s = minSize(p);
                return (
                  <article key={p.slug} className="match">
                    <span className="match-rank">{i === 0 ? "Best match" : `Match ${i + 1}`}</span>
                    <Link href={`/product/${p.slug}`} className="match-img">
                      <Image src={p.images[0]} alt={p.name} fill sizes="(max-width: 700px) 90vw, 30vw" />
                    </Link>
                    <h2>{p.name}</h2>
                    <p className="match-line">{p.line}</p>
                    <p className="match-why">{why.length ? `Chosen for you: ${why.join(", ")}.` : p.short}</p>
                    {p.notes.length > 0 && <p className="match-notes">{p.notes.flatMap((n) => n.items).slice(0, 4).join(" · ")}</p>}
                    <Price size={s} />
                    <button
                      className="btn btn-primary btn-block"
                      onClick={() => {
                        add(p.slug, s.label);
                        notify(`${p.name} added to your bag`);
                      }}
                    >
                      Add to bag
                    </button>
                  </article>
                );
              })}
            </div>
            <div className="finder-after">
              <a className="btn btn-wa" href={waLink(`Hello Saif Al Fares, the Scent Finder suggested ${summary} for me. Which would you recommend?`)} target="_blank" rel="noopener noreferrer">
                <WhatsAppIcon size={18} /> Discuss my matches on WhatsApp
              </a>
              <button className="btn btn-outline" onClick={restart}>
                Start again
              </button>
              <Link href="/shop" className="btn-text">
                Browse everything <ArrowIcon size={16} />
              </Link>
            </div>
          </>
        )}
      </div>
    </section>
  );
}
