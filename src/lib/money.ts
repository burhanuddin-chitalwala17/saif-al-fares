import { currencies, type CurrencyCode } from "@/config/site";

/** Convert a USD base price to a rounded local amount. */
export function toLocal(usd: number, code: CurrencyCode): number {
  const c = currencies[code];
  const raw = usd * c.rate;
  // small epsilon so a round price converted back and forth stays round
  return Math.ceil(raw / c.round - 1e-6) * c.round;
}

export function formatMoney(amount: number, code: CurrencyCode): string {
  const c = currencies[code];
  return new Intl.NumberFormat(c.locale, {
    style: "currency",
    currency: code,
    maximumFractionDigits: code === "USD" ? 2 : 0,
    minimumFractionDigits: 0,
  }).format(amount);
}
