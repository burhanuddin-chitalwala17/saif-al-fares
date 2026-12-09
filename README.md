# Saif Al Fares — storefront (demo)

Luxury perfume and attar storefront for **Saif Al Fares (سيف الفارس)**, built with Next.js 15 and deployed on Vercel.

## Three themes

The same store ships with three visual directions. Switch with the floating **Theme** pill, or link straight to one:

- `/?theme=royal`: maroon and gold from the logo, editorial serif, arches
- `/?theme=fresh`: bright white and cream in the client's current palette, sans-serif, rounded image tiles
- `/?theme=bloom`: blush, rose and sage, soft serif, organic shapes

The choice is remembered in the browser. All components read semantic tokens set per theme at the top of `src/app/globals.css`.

## What's in the demo

- **Brand experience:** maroon and gold palette taken from the logo, Cormorant Garamond serif, arch frames and a diamond lattice that echo the logo, and a "House" story section.
- **Shopping:** the client's real catalogue (28 products, prices entered in AED), filters by category and scent family, in-stock toggle, sorting, instant search (press `/`), a 4-question Scent Finder, product pages with a notes pyramid and sticky mobile buy bar, slide-out bag with complimentary gift wrap and note, checkout and order confirmation.
- **Multi-country pricing:** prices are shown in Naira, Cedi, Shilling, Rand or US dollars (Africa-first). The currency is pre-selected from the shopper's time zone, with Naira as the default and can be changed in the header.
- **Payments:** Flutterwave Inline (card, bank transfer, USSD, mobile money, M-Pesa). With no key set, checkout runs in **demo mode** and simulates a successful payment.
- **WhatsApp everywhere:** floating concierge button (with product context), "Ask on WhatsApp" on each product, "Order via WhatsApp" from the bag (sends the whole cart), a "Confirm on WhatsApp" payment option, and "Confirm delivery on WhatsApp" after ordering.

## Configuration

Copy `.env.example` to `.env.local`, or set these on Vercel:

| Variable | Purpose |
| --- | --- |
| `NEXT_PUBLIC_WHATSAPP_NUMBER` | Number that receives orders and questions, digits only with country code (e.g. `2348012345678`) |
| `NEXT_PUBLIC_FLW_PUBLIC_KEY` | Flutterwave public key (`FLWPUBK_TEST-…` for test mode). Empty = demo checkout |
| `NEXT_PUBLIC_DEFAULT_CURRENCY` | Fallback currency: `NGN`, `GHS`, `KES`, `ZAR` or `USD` |

Exchange rates, rounding and countries live in `src/config/site.ts`. Products live in `src/data/products.ts`.

> Products, photos, notes and AED prices come from the client's current site (saifalfares.com). The five concentrated oils have no published notes yet, so their pages invite shoppers to ask on WhatsApp.

## Phase 2 (after sign-off)

- Admin panel: products, images, prices, exchange rates, orders
- Database for products and orders (e.g. Supabase / Postgres)
- Server-side Flutterwave payment verification via webhook, plus email and WhatsApp order notifications
- Live exchange rates, delivery-zone fees, analytics

## Develop

```bash
npm install
npm run dev
```
