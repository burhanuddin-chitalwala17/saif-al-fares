// Product catalogue: the client's real range (from saifalfares.com), curated for the storefront demo.
// Prices come from the client's price list (entered in AED) and are stored in USD;
// shoppers only ever see their local African currency or USD.
// Moves to a database + admin panel in phase 2.

export type Category = "perfume" | "acqua" | "oils" | "oud" | "gifts";
export type Family = "fresh" | "floral" | "fruity" | "woody" | "musk";

export type Size = { label: string; priceUsd: number; compareUsd?: number };

export type Product = {
  slug: string;
  name: string;
  nameAr?: string;
  line: string; // collection / format line shown above the name
  category: Category;
  families: Family[];
  sizes: Size[];
  images: string[];
  notes: { label: "Top" | "Heart" | "Base" | "Accord"; items: string[] }[];
  short: string;
  description: string;
  badge?: string;
  soldOut?: boolean;
  featured?: boolean;
  alcoholFree?: boolean;
  for?: "Women" | "Men" | "Unisex";
};

const AED = 3.6725;
const aed = (price: number, compare?: number): Omit<Size, "label"> => ({
  priceUsd: price / AED,
  ...(compare ? { compareUsd: compare / AED } : {}),
});
const imgs = (slug: string, n: number) => Array.from({ length: n }, (_, i) => `/products/${slug}/${i + 1}.webp`);

export const categories: { id: Category; name: string; short: string; blurb: string; image: string }[] = [
  { id: "perfume", name: "Eau de Parfum", short: "Perfumes", blurb: "Statement bottles for the day and the evening", image: "/products/midnight-serenade/4.webp" },
  { id: "acqua", name: "Acqua de Parfum", short: "Acqua", blurb: "Light, alcohol-free sprays for every day", image: "/products/rabiha/2.webp" },
  { id: "oils", name: "Perfume Oils & Attars", short: "Attars", blurb: "Concentrated, alcohol-free oils that sit close and last", image: "/products/layl-al-anbar/3.webp" },
  { id: "oud", name: "Oud & Bakhoor", short: "Oud & Bakhoor", blurb: "Incense, oud chips and the burner to light them", image: "/products/mabkhara-burner/1.webp" },
  { id: "gifts", name: "Gift Sets", short: "Gifts", blurb: "Boxed and ready to give", image: "/products/velvet-bloom/4.webp" },
];

export const families: { id: Family; name: string; hint: string }[] = [
  { id: "fresh", name: "Fresh & Citrus", hint: "Bergamot, lemon, yuzu" },
  { id: "floral", name: "Floral", hint: "Rose, jasmine, peony" },
  { id: "fruity", name: "Fruity & Sweet", hint: "Mango, berries, caramel" },
  { id: "woody", name: "Woody & Oud", hint: "Oud, cedar, sandalwood" },
  { id: "musk", name: "Musk & Amber", hint: "White musk, amber, vanilla" },
];

const oilStory = (name: string) =>
  `${name} is one of the house's concentrated perfume oils: alcohol-free, applied with the glass wand to the wrists and neck, and made to sit close to the skin for hours. It comes in a decorated crystal bottle inside its own presentation box. Message us on WhatsApp and we will describe the scent and suggest how to wear it.`;

export const products: Product[] = [
  // ---------- Imperial Collection · Eau de Parfum 100 ml ----------
  {
    slug: "musk-imperium",
    name: "Musk Imperium",
    line: "Imperial Collection · 100 ml",
    category: "perfume",
    families: ["musk", "woody"],
    sizes: [{ label: "100 ml", ...aed(95) }],
    images: imgs("musk-imperium", 3),
    notes: [
      { label: "Heart", items: ["Musk"] },
      { label: "Base", items: ["Oud Wood"] },
    ],
    short: "Clean musk laid over smoky oud wood.",
    description:
      "The house signature. Musk Imperium opens soft and clean, then settles into the warm, resinous depth of oud wood. It wears close at first and grows richer through the day. Presented in a faceted gold flacon with a sculpted silver crown.",
    badge: "Signature",
    featured: true,
    for: "Unisex",
  },
  {
    slug: "saffron-desire",
    name: "Saffron Desire",
    line: "Imperial Collection · 100 ml",
    category: "perfume",
    families: ["woody"],
    sizes: [{ label: "100 ml", ...aed(50, 80) }],
    images: imgs("saffron-desire", 3),
    notes: [
      { label: "Top", items: ["Saffron", "Nutmeg", "Lavender"] },
      { label: "Heart", items: ["Agarwood (Oud)"] },
      { label: "Base", items: ["Musk", "Patchouli"] },
    ],
    short: "Saffron and nutmeg over a heart of oud.",
    description:
      "Spiced saffron and nutmeg lifted by lavender, with agarwood at its heart and a musky patchouli base. A warm, assured scent for evenings and cooler days.",
    for: "Unisex",
  },
  {
    slug: "caramel-wood",
    name: "Caramel Wood",
    line: "Imperial Collection · 100 ml",
    category: "perfume",
    families: ["woody", "fruity"],
    sizes: [{ label: "100 ml", ...aed(50, 80) }],
    images: imgs("caramel-wood", 3),
    notes: [
      { label: "Top", items: ["Mango", "Lemon", "Ginger", "Red Berries"] },
      { label: "Heart", items: ["Coumarin", "Jasmine", "Cedar"] },
      { label: "Base", items: ["Musk", "Agarwood (Oud)", "Amber", "Capriol Oil"] },
    ],
    short: "Bright fruit melting into amber and oud.",
    description:
      "A juicy opening of mango, lemon and ginger with red berries, softened by jasmine and sweet coumarin, then grounded in amber, musk and agarwood.",
    for: "Unisex",
  },
  {
    slug: "absolute-citrus",
    name: "Absolute Citrus",
    line: "Imperial Collection · 100 ml",
    category: "perfume",
    families: ["fresh", "woody"],
    sizes: [{ label: "100 ml", ...aed(50, 80) }],
    images: imgs("absolute-citrus", 3),
    notes: [
      { label: "Top", items: ["Bergamot", "Black Currant", "Apple", "Lemon", "Pink Pepper"] },
      { label: "Heart", items: ["Pineapple", "Patchouli", "Moroccan Jasmine"] },
      { label: "Base", items: ["Birch", "Oak Moss", "Musk", "Cedarwood", "Ambroxan"] },
    ],
    short: "Sparkling bergamot and pineapple on birch and moss.",
    description:
      "Crisp bergamot, black currant and pink pepper, a pineapple and jasmine heart, and a dry, woody base of birch, oak moss and ambroxan. Fresh enough for daytime, deep enough to last.",
    for: "Men",
  },
  {
    slug: "mild-mango",
    name: "Mild Mango",
    line: "Imperial Collection · 100 ml",
    category: "perfume",
    families: ["fruity"],
    sizes: [{ label: "100 ml", ...aed(50, 80) }],
    images: imgs("mild-mango", 3),
    notes: [
      { label: "Top", items: ["Mango", "Durian", "Rhubarb"] },
      { label: "Heart", items: ["Osmanthus", "White Flowers", "Solar Notes"] },
      { label: "Base", items: ["Caramel", "Almond", "Guaiac Wood"] },
    ],
    short: "Ripe mango and osmanthus on caramel and almond.",
    description:
      "Ripe mango and tart rhubarb, a sunny heart of osmanthus and white flowers, and a gourmand finish of caramel, almond and guaiac wood.",
    for: "Women",
  },
  {
    slug: "fruity-island",
    name: "Fruity Island",
    line: "Imperial Collection · 100 ml",
    category: "perfume",
    families: ["fruity", "floral"],
    sizes: [{ label: "100 ml", ...aed(50, 80) }],
    images: imgs("fruity-island", 3),
    notes: [
      { label: "Top", items: ["Mango", "Nectarine", "Blood Orange"] },
      { label: "Heart", items: ["Raspberry", "Star Apple", "Water Lily", "Lotus"] },
      { label: "Base", items: ["Coconut", "Musk", "Sandalwood"] },
    ],
    short: "Tropical fruit, water lily and creamy coconut.",
    description:
      "Mango, nectarine and blood orange, a watery heart of lotus and water lily with raspberry, and a creamy base of coconut, musk and sandalwood.",
    soldOut: true,
    for: "Women",
  },

  // ---------- Signature perfumes ----------
  {
    slug: "midnight-serenade",
    name: "Midnight Serenade",
    line: "Eau de Parfum · 100 ml",
    category: "perfume",
    families: ["fresh", "floral"],
    sizes: [{ label: "100 ml", ...aed(100, 150) }],
    images: imgs("midnight-serenade", 4),
    notes: [
      { label: "Top", items: ["Yuzu", "Pomegranate", "Ice"] },
      { label: "Heart", items: ["Peony", "Lotus", "Magnolia"] },
      { label: "Base", items: ["Musk", "Amber"] },
    ],
    short: "Iced yuzu and pomegranate over peony and musk.",
    description:
      "A cool opening of yuzu, pomegranate and an icy accord gives way to peony, lotus and magnolia, then dries down to soft musk and amber. In a matte black bottle with the house crest.",
    badge: "New",
    for: "Unisex",
  },
  {
    slug: "velvet-bloom",
    name: "Velvet Bloom",
    line: "Eau de Parfum · 100 ml",
    category: "perfume",
    families: ["floral", "musk"],
    sizes: [{ label: "100 ml", ...aed(100, 150) }],
    images: imgs("velvet-bloom", 4),
    notes: [
      { label: "Top", items: ["Sicilian Orange", "Calabrian Bergamot", "Lemon"] },
      { label: "Heart", items: ["Rose", "Fruity Notes", "Jasmine"] },
      { label: "Base", items: ["Patchouli", "Madagascar Vanilla", "Tonka Bean", "White Musk", "Labdanum"] },
    ],
    short: "Rose and jasmine wrapped in Madagascar vanilla.",
    description:
      "Sicilian orange and Calabrian bergamot open onto a heart of rose and jasmine. The base is warm and velvety: Madagascar vanilla, tonka, patchouli, labdanum and white musk.",
    badge: "New",
    for: "Women",
  },
  {
    slug: "heritage-noir",
    name: "Heritage Noir",
    line: "Heritage · Woody Oriental",
    category: "perfume",
    families: ["woody", "floral"],
    sizes: [
      { label: "10 ml", ...aed(12.99) },
      { label: "100 ml", ...aed(79, 150) },
    ],
    images: imgs("heritage-noir", 3),
    notes: [
      { label: "Top", items: ["Rose", "Liquorous Accord", "Ylang Ylang"] },
      { label: "Heart", items: ["Smoked Wood", "Coconut Milk"] },
      { label: "Base", items: ["Indian Sandalwood", "Musk", "White Cedarwood"] },
    ],
    short: "Rose and smoked wood on Indian sandalwood.",
    description:
      "A unisex woody oriental. Rose and ylang ylang with a liquorous accord, a smoky heart softened by coconut milk, and a long base of Indian sandalwood, musk and white cedar. Try the 10 ml travel spray first.",
    for: "Unisex",
  },
  {
    slug: "heritage-orchid",
    name: "Heritage Orchid",
    line: "Heritage · Woody Oriental",
    category: "perfume",
    families: ["woody", "floral"],
    sizes: [
      { label: "10 ml", ...aed(12.99) },
      { label: "100 ml", ...aed(79, 150) },
    ],
    images: imgs("heritage-orchid", 3),
    notes: [
      { label: "Top", items: ["Rose", "Liquorous Accord", "Ylang Ylang"] },
      { label: "Heart", items: ["Smoked Wood", "Coconut Milk"] },
      { label: "Base", items: ["Indian Sandalwood", "Musk", "White Cedarwood"] },
    ],
    short: "The Heritage accord in a plum-tinted bottle.",
    description:
      "The sister of Heritage Noir: rose, ylang ylang and smoked wood over Indian sandalwood and musk, in a plum-gradient bottle. Available as a 10 ml travel spray or the full 100 ml.",
    for: "Unisex",
  },

  // ---------- Acqua de Parfum (alcohol-free) ----------
  {
    slug: "zaima",
    name: "Zaima",
    nameAr: "زعيمة",
    line: "Acqua de Parfum",
    category: "acqua",
    families: ["woody", "floral"],
    sizes: [{ label: "Bottle", ...aed(35) }],
    images: imgs("zaima", 2),
    notes: [
      { label: "Top", items: ["Bergamot", "Jasmine", "Rose"] },
      { label: "Heart", items: ["Nutmeg", "Saffron", "Amber"] },
      { label: "Base", items: ["Mossy Notes", "Cedarwood", "Praline", "Patchouli", "Agarwood"] },
    ],
    short: "Rose and saffron with a praline-oud base.",
    description: "Bergamot, jasmine and rose, a spiced heart of saffron and nutmeg, and a sweet, woody base of praline, cedar and agarwood. Alcohol-free.",
    alcoholFree: true,
    for: "Women",
  },
  {
    slug: "rabiha",
    name: "Rabiha",
    nameAr: "ربيحة",
    line: "Acqua de Parfum",
    category: "acqua",
    families: ["fresh", "musk"],
    sizes: [{ label: "Bottle", ...aed(35) }],
    images: imgs("rabiha", 2),
    notes: [
      { label: "Top", items: ["Mandarin", "Orange"] },
      { label: "Heart", items: ["Elemi", "Orange Blossom", "Iris"] },
      { label: "Base", items: ["Cedarwood", "Vetiver", "Vanilla", "Mossy Notes", "Amber", "Musk"] },
    ],
    short: "Mandarin and orange blossom over vetiver.",
    description: "Mandarin and orange, a powdery heart of iris and orange blossom, and a clean base of cedar, vetiver, vanilla and musk. Alcohol-free.",
    alcoholFree: true,
    for: "Unisex",
  },
  {
    slug: "laiqa",
    name: "Laiqa",
    nameAr: "لائقة",
    line: "Acqua de Parfum",
    category: "acqua",
    families: ["floral", "fruity"],
    sizes: [{ label: "Bottle", ...aed(35) }],
    images: imgs("laiqa", 2),
    notes: [
      { label: "Top", items: ["Bergamot", "Mandarin", "Pineapple"] },
      { label: "Heart", items: ["Rose", "Jasmine", "Hyacinth"] },
      { label: "Base", items: ["Amber", "Musk", "Patchouli", "Vanilla"] },
    ],
    short: "Pineapple and hyacinth on amber and vanilla.",
    description: "A bright, fruity floral: bergamot, mandarin and pineapple, rose and hyacinth, then amber, musk and vanilla. Alcohol-free.",
    alcoholFree: true,
    soldOut: true,
    for: "Women",
  },

  // ---------- Perfume oils & attars ----------
  {
    slug: "layl-al-anbar",
    name: "Layl Al-Anbar",
    nameAr: "ليل العنبر",
    line: "Concentrated Perfume Oil",
    category: "oils",
    families: ["musk"],
    sizes: [{ label: "Bottle", ...aed(45, 55) }],
    images: imgs("layl-al-anbar", 4),
    notes: [],
    short: "“Night of amber”, in a decorated crystal bottle.",
    description: oilStory("Layl Al-Anbar"),
    alcoholFree: true,
  },
  {
    slug: "noor-al-oud",
    name: "Noor Al-Oud",
    nameAr: "نور العود",
    line: "Concentrated Perfume Oil",
    category: "oils",
    families: ["woody"],
    sizes: [{ label: "Bottle", ...aed(45, 55) }],
    images: imgs("noor-al-oud", 4),
    notes: [],
    short: "“Light of oud”, in silver and sapphire crystal.",
    description: oilStory("Noor Al-Oud"),
    alcoholFree: true,
  },
  {
    slug: "zahr-al-sultan",
    name: "Zahr Al-Sultan",
    nameAr: "زهر السلطان",
    line: "Concentrated Perfume Oil",
    category: "oils",
    families: ["floral"],
    sizes: [{ label: "Bottle", ...aed(45, 55) }],
    images: imgs("zahr-al-sultan", 3),
    notes: [],
    short: "“The sultan’s flower”, in rose-painted crystal.",
    description: oilStory("Zahr Al-Sultan"),
    alcoholFree: true,
  },
  {
    slug: "rawa-al-nada",
    name: "Rawa Al-Nada",
    nameAr: "رواء الندى",
    line: "Concentrated Perfume Oil",
    category: "oils",
    families: ["floral"],
    sizes: [{ label: "Bottle", ...aed(45, 55) }],
    images: imgs("rawa-al-nada", 4),
    notes: [],
    short: "“Dew’s freshness”, in enamelled bronze.",
    description: oilStory("Rawa Al-Nada"),
    alcoholFree: true,
  },
  {
    slug: "fakhr-al-attar",
    name: "Fakhr Al-Attar",
    nameAr: "فخر العطار",
    line: "Concentrated Perfume Oil",
    category: "oils",
    families: ["woody"],
    sizes: [{ label: "Bottle", ...aed(45, 55) }],
    images: imgs("fakhr-al-attar", 3),
    notes: [],
    short: "“Pride of the perfumer”, in gilded green glass.",
    description: oilStory("Fakhr Al-Attar"),
    alcoholFree: true,
  },
  {
    slug: "one-and-only-attar",
    name: "One and Only",
    line: "Signature Attar · 20 ml",
    category: "oils",
    families: ["fresh"],
    sizes: [{ label: "20 ml", ...aed(49) }],
    images: imgs("one-and-only-attar", 3),
    notes: [
      { label: "Top", items: ["Blood Mandarin"] },
      { label: "Heart", items: ["Mint"] },
      { label: "Base", items: ["Cinnamon", "Amber"] },
    ],
    short: "Blood mandarin and mint, warmed by cinnamon.",
    description: "A bold, refreshing attar: blood mandarin and cool mint over cinnamon and amber. Concentrated and alcohol-free.",
    alcoholFree: true,
    for: "Women",
  },
  {
    slug: "oud-rasheeqa-attar",
    name: "Oud Rasheeqa",
    line: "Signature Attar · 20 ml",
    category: "oils",
    families: ["floral", "woody"],
    sizes: [{ label: "20 ml", ...aed(49) }],
    images: imgs("oud-rasheeqa-attar", 3),
    notes: [
      { label: "Top", items: ["Rose", "Green Notes"] },
      { label: "Heart", items: ["Aldehydes", "Lily of the Valley", "Jasmine"] },
      { label: "Base", items: ["Musk", "Cedarwood", "Sandalwood"] },
    ],
    short: "Rose and lily of the valley on soft woods.",
    description: "Delicate radiance: green rose, lily of the valley and jasmine on musk, cedar and sandalwood. Concentrated and alcohol-free.",
    alcoholFree: true,
    for: "Women",
  },
  {
    slug: "sweet-candy-attar",
    name: "Sweet Candy",
    line: "Signature Attar · 20 ml",
    category: "oils",
    families: ["fruity"],
    sizes: [{ label: "20 ml", ...aed(49) }],
    images: imgs("sweet-candy-attar", 3),
    notes: [
      { label: "Top", items: ["Black Currant", "Grapefruit", "Apples", "Pears"] },
      { label: "Heart", items: ["Freesia", "Peach", "Jasmine", "Lily of the Valley"] },
      { label: "Base", items: ["Apricot", "White Musk", "Cedar"] },
    ],
    short: "Pear, peach and freesia on white musk.",
    description: "Young and vigorous: black currant, grapefruit and pear, a peach and freesia heart, and apricot with white musk. Concentrated and alcohol-free.",
    alcoholFree: true,
    for: "Women",
  },
  {
    slug: "musk-tahara",
    name: "Musk Tahara",
    nameAr: "مسك طهارة",
    line: "Perfume Oil · 6 ml",
    category: "oils",
    families: ["musk", "floral"],
    sizes: [{ label: "6 ml", ...aed(39) }],
    images: imgs("musk-tahara", 3),
    notes: [{ label: "Accord", items: ["White Florals", "Powdery Musk", "Tonka", "Soft Rose"] }],
    short: "The classic clean white musk, in a pocket roll-on.",
    description: "A pure, powdery musk with white florals, tonka and a soft touch of rose. Small enough to carry everywhere. Alcohol-free.",
    alcoholFree: true,
    for: "Unisex",
  },

  // ---------- Oud & bakhoor ----------
  {
    slug: "bakhoor-surror",
    name: "Bakhoor Surror",
    line: "Bakhoor · 100 g",
    category: "oud",
    families: ["woody"],
    sizes: [{ label: "100 g", ...aed(45) }],
    images: imgs("bakhoor-surror", 1),
    notes: [],
    short: "Scented wood chips to perfume the home.",
    description: "Traditional bakhoor to burn on charcoal or an electric burner. It perfumes rooms, clothes and hair the Arabian way.",
  },
  {
    slug: "mabkhara-burner",
    name: "Mabkhara Burner",
    line: "Museum of the Future design",
    category: "oud",
    families: ["woody"],
    sizes: [
      { label: "Brown", ...aed(59) },
      { label: "Silver", ...aed(59) },
    ],
    images: imgs("mabkhara-burner", 1),
    notes: [],
    short: "A sculptural incense burner inspired by Dubai’s landmark.",
    description: "An incense burner shaped after Dubai’s Museum of the Future, in brown or silver. Pair it with Bakhoor Surror.",
  },
  {
    slug: "oud-muattar-zaman",
    name: "Oud Muattar Zaman",
    line: "Perfumed Oud · 125 g",
    category: "oud",
    families: ["woody"],
    sizes: [{ label: "125 g", ...aed(70) }],
    images: imgs("oud-muattar-zaman", 1),
    notes: [],
    short: "Perfumed oud chips in a sealed tin.",
    description: "Oud chips perfumed for burning, for a rich, lingering smoke at home or for guests.",
    soldOut: true,
  },

  // ---------- Gift sets ----------
  {
    slug: "french-collection-7",
    name: "French Perfume Collection",
    line: "Gift Set · 7 perfumes",
    category: "gifts",
    families: ["floral", "fresh"],
    sizes: [{ label: "7 perfumes", ...aed(105, 245) }],
    images: imgs("french-collection-7", 4),
    notes: [],
    short: "Seven perfumes in kraft boxes, including Italian Leather and Strong Enough.",
    description: "Seven French-style perfumes, each in its own kraft box, among them Strong Enough, Italian Leather and Divine Orange Blossom. A wardrobe of scents to try or to share.",
    soldOut: true,
  },
  {
    slug: "signature-trio",
    name: "The Signature Trio",
    line: "Gift Set · Acqua de Parfum",
    category: "gifts",
    families: ["floral", "fresh"],
    sizes: [{ label: "3 bottles", ...aed(60, 105) }],
    images: ["/products/signature-trio/1.webp", "/products/signature-trio/3.webp"],
    notes: [],
    short: "Zaima, Rabiha and Laiqa together.",
    description: "All three Acqua de Parfum scents, Zaima, Rabiha and Laiqa, tied together as a gift. Alcohol-free.",
    alcoholFree: true,
    soldOut: true,
  },
  {
    slug: "supreme-oud-gift-set",
    name: "Supreme Oud Collection",
    line: "Gift Set · 3 in 1",
    category: "gifts",
    families: ["woody"],
    sizes: [{ label: "3 pieces", ...aed(40, 65) }],
    images: imgs("supreme-oud-gift-set", 2),
    notes: [],
    short: "Oud body wash, lotion and body spray.",
    description: "A layering ritual in one box: oud body wash, body lotion and body spray, so the scent lasts from the shower to the evening.",
  },
];

export const getProduct = (slug: string) => products.find((p) => p.slug === slug);

export const productImage = (p: Product) => p.images[0];

/** Percentage saved on a size with a compare-at price. */
export const saving = (s: Size) => (s.compareUsd ? Math.round((1 - s.priceUsd / s.compareUsd) * 100) : 0);

export const minSize = (p: Product) => p.sizes.reduce((a, b) => (b.priceUsd < a.priceUsd ? b : a));
