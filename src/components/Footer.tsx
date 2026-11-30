import Link from "next/link";
import Image from "next/image";
import { site } from "@/config/site";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Image src="/brand/logo-full-gold.png" alt="Saif Al Fares" width={150} height={145} />
          <p>Luxury perfumes and attars, crafted in the Arabian tradition and delivered to your door.</p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link href="/shop?c=eau-de-parfum">Eau de Parfum</Link>
          <Link href="/shop?c=attar">Attar Oils</Link>
          <Link href="/shop?c=gift">Gift Sets</Link>
          <Link href="/shop">All fragrances</Link>
        </div>
        <div>
          <h4>Help</h4>
          <a href={waLink("Hello Saif Al Fares, I have a question.")} target="_blank" rel="noopener noreferrer">
            WhatsApp concierge
          </a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>Delivery confirmed by our team after order</span>
        </div>
        <div>
          <h4>We accept</h4>
          <div className="pay-chips">
            <span>Visa</span>
            <span>Mastercard</span>
            <span>Verve</span>
            <span>Mobile Money</span>
            <span>M-Pesa</span>
            <span>Bank Transfer</span>
            <span>USSD</span>
          </div>
          <a className="btn btn-wa btn-sm" href={waLink("Hello Saif Al Fares!")} target="_blank" rel="noopener noreferrer">
            <WhatsAppIcon size={16} /> Chat with us
          </a>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>© {new Date().getFullYear()} Saif Al Fares · {site.nameAr}</span>
        <span>Secure payments powered by Flutterwave</span>
      </div>
    </footer>
  );
}
