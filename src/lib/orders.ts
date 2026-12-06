import type { CurrencyCode } from "@/config/site";

export type Order = {
  id: string;
  createdAt: string;
  currency: CurrencyCode;
  items: { name: string; size: string; qty: number; unit: number; total: number }[];
  subtotal: number;
  customer: { name: string; email: string; phone: string; country: string; city: string; address: string; note: string };
  gift?: { wrap: boolean; note: string };
  payment: { method: "online" | "whatsapp"; status: "paid" | "pending"; reference?: string; demo?: boolean };
};

const KEY = "saf.orders";

// Demo storage: orders are kept in the shopper's browser.
// Phase 2 stores them in a database and verifies payment with a Flutterwave webhook.
export function saveOrder(o: Order) {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) || "[]") as Order[];
    localStorage.setItem(KEY, JSON.stringify([o, ...all].slice(0, 20)));
  } catch {}
}

export function getOrder(id: string): Order | null {
  try {
    const all = JSON.parse(localStorage.getItem(KEY) || "[]") as Order[];
    return all.find((o) => o.id === id) ?? null;
  } catch {
    return null;
  }
}

export function newOrderId() {
  const t = Date.now().toString(36).toUpperCase().slice(-5);
  const r = Math.random().toString(36).toUpperCase().slice(2, 5);
  return `SAF-${t}${r}`;
}
