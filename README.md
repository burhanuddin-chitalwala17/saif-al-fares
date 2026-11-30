# Saif Al Fares — storefront (demo)

Luxury perfume and attar storefront for **Saif Al Fares (سيف الفارس)**, built with Next.js 15 and deployed on Vercel.

## What's in the demo

- **Brand experience:** maroon and gold palette taken from the logo, Cormorant Garamond serif, arch frames and a diamond lattice that echo the logo, and a "House" story section.
- **Shopping:** catalogue with category filters and sorting, product pages with size selector and gallery, slide-out bag, checkout, and order confirmation.
- **Multi-country pricing:** prices are stored in USD and shown in NGN, GHS, KES, ZAR or USD. The currency is pre-selected from the shopper's time zone and can be changed in the header.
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

> Only **Musk Imperium** is a real product. The other listings (Oud Sultani, Amber Noir, Rose Taifi, White Musk, The Royal Coffret) are placeholders that use a tinted copy of the Musk Imperium photo. Replace them with the client's real catalogue.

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
