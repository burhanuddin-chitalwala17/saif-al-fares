import Link from "next/link";
import Image from "next/image";
import { products, categories } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { FeaturedBuy } from "@/components/FeaturedBuy";
import { ArrowIcon, ChatIcon, GemIcon, ShieldIcon, TruckIcon, WhatsAppIcon } from "@/components/Icons";
import { waLink } from "@/lib/whatsapp";

const notes = ["Musk", "Oud Wood", "Taif Rose", "Saffron", "Amber", "Sandalwood", "Cardamom", "Vanilla"];

export default function Home() {
  const featured = products.find((p) => p.featured)!;
  const categoryImage: Record<string, { src: string; tint?: string }> = {
    "eau-de-parfum": { src: "/products/musk-imperium.jpg" },
    attar: { src: "/products/musk-imperium.jpg", tint: "saturate(1.4) hue-rotate(-35deg)" },
    gift: { src: "/products/musk-imperium-box.jpg" },
  };

  return (
    <>
      {/* HERO — brand */}
      <section className="hero">
        <div className="hero-glow" />
        <div className="container hero-grid">
          <div className="hero-copy">
            <p className="hero-ar" lang="ar" dir="rtl">سيف الفارس</p>
            <h1>
              The Art of
              <br />
              <em>Royal</em> Scent
            </h1>
            <p className="hero-sub">
              Perfumes and attars made in the Arabian tradition: rare musk, precious oud and noble resins, bottled for
              the ones who lead.
            </p>
            <div className="hero-ctas">
              <Link href="/shop" className="btn btn-gold">
                Discover the collection <ArrowIcon />
              </Link>
              <a
                href={waLink("Hello Saif Al Fares, I'd like help choosing a fragrance.")}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-ghost"
              >
                <WhatsAppIcon size={18} /> Order on WhatsApp
              </a>
            </div>
          </div>
          <div className="hero-visual">
            <div className="hero-arch">
              <Image src="/products/musk-imperium.jpg" alt="Musk Imperium by Saif Al Fares" fill priority sizes="(max-width: 900px) 80vw, 40vw" />
            </div>
            <div className="hero-caption">
              <span className="eyebrow gold">The Signature</span>
              <span className="hero-caption-name">Musk Imperium</span>
            </div>
            <Image className="hero-mark" src="/brand/mark-gold.png" alt="" width={120} height={84} />
          </div>
        </div>
      </section>

      {/* Notes marquee */}
      <div className="marquee" aria-hidden>
        <div className="marquee-track">
          {[...notes, ...notes, ...notes].map((n, i) => (
            <span key={i}>
              {n} <i>◆</i>
            </span>
          ))}
        </div>
      </div>

      {/* SIGNATURE — selling */}
      <section className="section ivory">
        <div className="container feature">
          <div className="feature-media">
            <Image src="/products/musk-imperium-notes.jpg" alt="Musk Imperium with musk and oud wood" fill sizes="(max-width: 900px) 100vw, 50vw" />
          </div>
          <div className="feature-copy">
            <span className="eyebrow">The Signature Fragrance</span>
            <h2>Musk Imperium</h2>
            <div className="ornament">
              <span />◆<span />
            </div>
            <p className="lead">{featured.description}</p>
            <div className="note-pills">
              <div>
                <span className="eyebrow">Heart</span>
                <strong>White Musk</strong>
              </div>
              <div>
                <span className="eyebrow">Base</span>
                <strong>Oud Wood</strong>
              </div>
              <div>
                <span className="eyebrow">Size</span>
                <strong>100 ml</strong>
              </div>
            </div>
            <FeaturedBuy slug={featured.slug} />
          </div>
        </div>
      </section>

      {/* COLLECTION */}
      <section className="section sand" id="collection">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">The Collection</span>
            <h2>Fragrances of distinction</h2>
            <p>Each scent is composed to last from morning until the evening ends.</p>
          </div>
          <div className="grid">
            {products.map((p) => (
              <ProductCard key={p.slug} p={p} />
            ))}
          </div>
          <div className="center mt">
            <Link href="/shop" className="btn btn-outline">
              View all fragrances <ArrowIcon />
            </Link>
          </div>
        </div>
      </section>

      {/* THE HOUSE — brand story */}
      <section className="house" id="house">
        <Image className="house-watermark" src="/brand/mark-gold.png" alt="" width={667} height={464} />
        <div className="container house-inner">
          <span className="eyebrow gold">The House of Saif Al Fares</span>
          <h2>
            &ldquo;The Knight&rsquo;s Sword&rdquo;
            <br />a name worn with honour.
          </h2>
          <p className="house-lead">
            Saif Al Fares means <em>the sword of the knight</em>. Our house brings the perfumery of Arabia to Africa:
            generous, long-lasting and crafted from ingredients chosen one by one. A scent should feel like a crest:
            recognisable when you enter a room and remembered after you leave.
          </p>
          <div className="pillars">
            <div>
              <GemIcon />
              <h3>Rare ingredients</h3>
              <p>Musk, oud, rose and resins selected for depth and purity.</p>
            </div>
            <div>
              <ShieldIcon />
              <h3>Guaranteed authentic</h3>
              <p>Sold only by us, sealed and boxed, straight from the house.</p>
            </div>
            <div>
              <ChatIcon />
              <h3>Personal concierge</h3>
              <p>Not sure which scent? Talk to us on WhatsApp before you buy.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="section ivory">
        <div className="container">
          <div className="section-head">
            <span className="eyebrow">Shop by ritual</span>
            <h2>Find your signature</h2>
          </div>
          <div className="cats">
            {categories.map((c) => (
              <Link key={c.id} href={`/shop?c=${c.id}`} className="cat">
                <div className="cat-arch">
                  <Image
                    src={categoryImage[c.id].src}
                    alt=""
                    fill
                    sizes="(max-width: 700px) 100vw, 33vw"
                    style={categoryImage[c.id].tint ? { filter: categoryImage[c.id].tint } : undefined}
                  />
                </div>
                <h3>{c.name}</h3>
                <p>{c.blurb}</p>
                <span className="cat-link">
                  Explore <ArrowIcon size={16} />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* WHATSAPP CONCIERGE */}
      <section className="concierge">
        <div className="container concierge-inner">
          <div>
            <span className="eyebrow gold">Fragrance Concierge</span>
            <h2>Prefer to talk before you buy?</h2>
            <p>
              Send us a message on WhatsApp for recommendations, gift wrapping, delivery questions or to order directly.
              A real person from our team will reply.
            </p>
          </div>
          <a
            href={waLink("Hello Saif Al Fares, I'd like to speak with a fragrance concierge.")}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-wa btn-lg"
          >
            <WhatsAppIcon size={22} /> Chat on WhatsApp
          </a>
        </div>
      </section>

      {/* TRUST */}
      <section className="trust">
        <div className="container trust-grid">
          <div>
            <ShieldIcon />
            <div>
              <strong>Secure checkout</strong>
              <span>Card, mobile money, bank transfer and USSD</span>
            </div>
          </div>
          <div>
            <TruckIcon />
            <div>
              <strong>Delivered to your door</strong>
              <span>We confirm delivery with you after ordering</span>
            </div>
          </div>
          <div>
            <GemIcon />
            <div>
              <strong>100% authentic</strong>
              <span>Sealed, boxed and sold only by the house</span>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
