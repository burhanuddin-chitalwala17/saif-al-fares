// Product catalogue. Will move to a database + admin panel in phase 2.
// `priceUsd` is converted to the shopper's currency at display time.

export type Category = "eau-de-parfum" | "attar" | "gift";

export type Product = {
  slug: string;
  name: string;
  subtitle: string;
  category: Category;
  sizes: { label: string; priceUsd: number }[];
  images: string[];
  // CSS filter used to tint the shared bottle photo for sample listings.
  tint?: string;
  notes: { label: string; items: string[] }[];
  short: string;
  description: string;
  badge?: string;
  featured?: boolean;
};

export const categories: { id: Category; name: string; blurb: string }[] = [
  { id: "eau-de-parfum", name: "Eau de Parfum", blurb: "Statement scents for the day and the evening" },
  { id: "attar", name: "Attar Oils", blurb: "Concentrated, alcohol-free perfume oils" },
  { id: "gift", name: "Gift Sets", blurb: "Presented in our signature box" },
];

const bottle = "/products/musk-imperium.jpg";

export const products: Product[] = [
  {
    slug: "musk-imperium",
    name: "Musk Imperium",
    subtitle: "Acqua de Parfum · 100 ml",
    category: "eau-de-parfum",
    sizes: [{ label: "100 ml", priceUsd: 55 }],
    images: [bottle, "/products/musk-imperium-notes.jpg", "/products/musk-imperium-box.jpg"],
    notes: [
      { label: "Heart", items: ["White Musk"] },
      { label: "Base", items: ["Oud Wood"] },
    ],
    short: "Clean white musk wrapped in smoky oud wood.",
    description:
      "Our signature. Musk Imperium opens soft and luminous, then settles into the warm, resinous depth of oud wood. It wears close at first and grows richer through the day. Presented in a faceted gold flacon with a sculpted silver crown.",
    badge: "Signature",
    featured: true,
  },
  {
    slug: "oud-sultani",
    name: "Oud Sultani",
    subtitle: "Eau de Parfum · 100 ml",
    category: "eau-de-parfum",
    sizes: [{ label: "100 ml", priceUsd: 68 }],
    images: [bottle],
    tint: "sepia(.6) saturate(2.4) hue-rotate(-18deg) brightness(.78) contrast(1.1)",
    notes: [
      { label: "Top", items: ["Saffron"] },
      { label: "Heart", items: ["Rose"] },
      { label: "Base", items: ["Cambodian Oud", "Leather"] },
    ],
    short: "Saffron and rose over dark, regal oud.",
    description:
      "A deep, commanding oud for evenings and occasions. Saffron and rose glow over a base of dark woods and soft leather.",
    badge: "Bestseller",
  },
  {
    slug: "amber-noir",
    name: "Amber Noir",
    subtitle: "Eau de Parfum · 100 ml",
    category: "eau-de-parfum",
    sizes: [{ label: "100 ml", priceUsd: 60 }],
    images: [bottle],
    tint: "sepia(.4) saturate(2.2) hue-rotate(-25deg) brightness(.9)",
    notes: [
      { label: "Top", items: ["Cardamom"] },
      { label: "Heart", items: ["Labdanum"] },
      { label: "Base", items: ["Amber", "Vanilla", "Tonka"] },
    ],
    short: "Warm amber, vanilla and spice.",
    description: "A golden, enveloping amber softened with vanilla and a breath of cardamom.",
  },
  {
    slug: "rose-taifi-attar",
    name: "Rose Taifi",
    subtitle: "Attar Oil · 12 ml",
    category: "attar",
    sizes: [
      { label: "6 ml", priceUsd: 22 },
      { label: "12 ml", priceUsd: 38 },
    ],
    images: [bottle],
    tint: "saturate(1.4) hue-rotate(-35deg)",
    notes: [
      { label: "Heart", items: ["Taif Rose"] },
      { label: "Base", items: ["Sandalwood", "Musk"] },
    ],
    short: "The prized rose of Taif, as a pure oil.",
    description:
      "A concentrated, alcohol-free attar built around Taif rose, resting on creamy sandalwood. A few drops last the whole day.",
    badge: "New",
  },
  {
    slug: "white-musk-attar",
    name: "White Musk",
    subtitle: "Attar Oil · 12 ml",
    category: "attar",
    sizes: [
      { label: "6 ml", priceUsd: 18 },
      { label: "12 ml", priceUsd: 30 },
    ],
    images: [bottle],
    tint: "saturate(.35) brightness(1.06)",
    notes: [
      { label: "Heart", items: ["White Musk", "Jasmine"] },
      { label: "Base", items: ["Powdery Woods"] },
    ],
    short: "Soft, clean, skin-close musk.",
    description: "A gentle everyday attar: clean musk with a touch of jasmine. Alcohol-free and long-lasting.",
  },
  {
    slug: "royal-gift-set",
    name: "The Royal Coffret",
    subtitle: "Musk Imperium 100 ml + Attar 6 ml",
    category: "gift",
    sizes: [{ label: "Gift set", priceUsd: 72 }],
    images: ["/products/musk-imperium-box.jpg", bottle],
    notes: [
      { label: "Includes", items: ["Musk Imperium 100 ml", "Attar of your choice 6 ml"] },
    ],
    short: "Our signature, gift-wrapped and ready to give.",
    description:
      "Musk Imperium in its signature box, paired with a 6 ml attar of your choice. Tell us your choice and a gift note at checkout or on WhatsApp.",
    badge: "Gift",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);
