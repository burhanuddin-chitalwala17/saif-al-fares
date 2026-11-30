"use client";

import { usePathname } from "next/navigation";
import { waLink } from "@/lib/whatsapp";
import { getProduct } from "@/data/products";
import { WhatsAppIcon } from "./Icons";

export function WhatsAppFloat() {
  const path = usePathname();
  const slug = path.startsWith("/product/") ? path.split("/")[2] : null;
  const p = slug ? getProduct(slug) : null;
  const msg = p
    ? `Hello Saif Al Fares, I'm interested in ${p.name}. Could you tell me more?`
    : "Hello Saif Al Fares, I'd like some help choosing a fragrance.";

  return (
    <a className="wa-float" href={waLink(msg)} target="_blank" rel="noopener noreferrer" aria-label="Chat on WhatsApp">
      <WhatsAppIcon size={28} />
      <span className="wa-float-label">Ask a concierge</span>
    </a>
  );
}
