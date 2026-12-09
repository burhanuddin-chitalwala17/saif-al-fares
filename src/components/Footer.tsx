import Link from "next/link";
import { site } from "@/config/site";
import { waLink } from "@/lib/whatsapp";
import { WhatsAppIcon } from "./Icons";

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-join">
        <div>
          <span className="eyebrow">The launch list</span>
          <h2>Hear about new scents first.</h2>
          <p>New launches and restocks, sent on WhatsApp. No spam, and you can leave any time.</p>
        </div>
        <a className="btn btn-wa" href={waLink("Hello Saif Al Fares, please add me to your launch list for new scents and restocks.")} target="_blank" rel="noopener noreferrer">
          <WhatsAppIcon size={18} /> Join on WhatsApp
        </a>
      </div>
      <div className="container footer-grid">
        <div className="footer-brand">
          <span className="footer-logo" role="img" aria-label="Saif Al Fares" />
          <p>{site.usp}</p>
        </div>
        <div>
          <h4>Shop</h4>
          <Link href="/shop?c=perfume">Eau de Parfum</Link>
          <Link href="/shop?c=acqua">Acqua de Parfum</Link>
          <Link href="/shop?c=oils">Attars &amp; Oils</Link>
          <Link href="/shop?c=oud">Oud &amp; Bakhoor</Link>
          <Link href="/shop?c=gifts">Gift Sets</Link>
        </div>
        <div>
          <h4>Help</h4>
          <Link href="/finder">Scent Finder</Link>
          <a href={waLink("Hello Saif Al Fares, I have a question.")} target="_blank" rel="noopener noreferrer">
            WhatsApp concierge
          </a>
          <a href={`mailto:${site.email}`}>{site.email}</a>
          <span>Delivery confirmed by our team after you order</span>
        </div>
        <div>
          <h4>We accept</h4>
          <ul className="pay-chips" aria-label="Payment methods">
            {["Visa", "Mastercard", "Verve", "Mobile Money", "M-Pesa", "Bank transfer", "USSD"].map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
          <p className="footer-secure">Card payments are encrypted and processed by Flutterwave.</p>
        </div>
      </div>
      <div className="container footer-bottom">
        <span>
          © {new Date().getFullYear()} Saif Al Fares · <span lang="ar">{site.nameAr}</span>
        </span>
        <span>Delivered across Africa · Order online or on WhatsApp</span>
      </div>
    </footer>
  );
}
