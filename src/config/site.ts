// Central store configuration. Everything a non-developer may want to change lives here
// (or in the matching NEXT_PUBLIC_* environment variable on Vercel).

export type CurrencyCode = "NGN" | "GHS" | "KES" | "ZAR" | "AED" | "USD";

export const site = {
  name: "Saif Al Fares",
  nameAr: "سيف الفارس",
  tagline: "The Art of Royal Scent",
  usp: "Long-lasting, alcohol-free perfumes. Made in the UAE for the world.",
  description:
    "Saif Al Fares — luxury perfumes and attars crafted in the Arabian tradition. Shop online with secure payment, or order on WhatsApp.",

  // WhatsApp: international format, digits only (no +, spaces or leading 0).
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "2348000000000").replace(/\D/g, ""),

  // Flutterwave public key. Empty = demo checkout (no real charge).
  flutterwavePublicKey: process.env.NEXT_PUBLIC_FLW_PUBLIC_KEY || "",

  defaultCurrency: (process.env.NEXT_PUBLIC_DEFAULT_CURRENCY || "NGN") as CurrencyCode,

  instagram: "https://instagram.com/",
  email: "concierge@saifalfares.com",
};

// Prices are stored in USD and converted for display.
// `rate` = local units per 1 USD. `round` = round displayed prices up to this step.
// These will be editable from the admin panel later.
export const currencies: Record<
  CurrencyCode,
  { label: string; country: string; locale: string; rate: number; round: number }
> = {
  NGN: { label: "₦ NGN", country: "Nigeria", locale: "en-NG", rate: 1550, round: 500 },
  GHS: { label: "₵ GHS", country: "Ghana", locale: "en-GH", rate: 15.5, round: 5 },
  KES: { label: "KSh KES", country: "Kenya", locale: "en-KE", rate: 129, round: 50 },
  ZAR: { label: "R ZAR", country: "South Africa", locale: "en-ZA", rate: 18.2, round: 10 },
  AED: { label: "AED", country: "United Arab Emirates", locale: "en-AE", rate: 3.6725, round: 1 },
  USD: { label: "$ USD", country: "International", locale: "en-US", rate: 1, round: 1 },
};

// Used to pre-select a currency from the shopper's time zone.
export const timezoneCurrency: Record<string, CurrencyCode> = {
  "Africa/Lagos": "NGN",
  "Africa/Accra": "GHS",
  "Africa/Nairobi": "KES",
  "Africa/Johannesburg": "ZAR",
  "Asia/Dubai": "AED",
};

export const countries = [
  "Nigeria",
  "Ghana",
  "Kenya",
  "South Africa",
  "Uganda",
  "Tanzania",
  "Rwanda",
  "Côte d'Ivoire",
  "Senegal",
  "United Arab Emirates",
  "Cameroon",
  "Other",
];
