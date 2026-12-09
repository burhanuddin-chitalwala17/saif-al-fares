import Link from "next/link";
import Image from "next/image";
import { products, categories, families, getProduct, type Product } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { QuickBuy } from "@/components/QuickBuy";
import { ArrowIcon, Petal, StarMark, WhatsAppIcon } from "@/components/Icons";
import { waLink } from "@/lib/whatsapp";

const pick = (slugs: string[]) => slugs.map((s) => getProduct(s)).filter(Boolean) as Product[];
const imperial = products.filter((p) => p.line.startsWith("Imperial"));
const loved = pick(["musk-imperium", "midnight-serenade", "velvet-bloom", "absolute-citrus", "layl-al-anbar", "heritage-noir", "zaima", "one-and-only-attar"]);
const blooming = pick(["velvet-bloom", "zahr-al-sultan", "oud-rasheeqa-attar", "midnight-serenade", "sweet-candy-attar", "zaima", "rabiha", "musk-tahara"]);
const notes = ["Saffron", "Oud Wood", "White Musk", "Bergamot", "Rose", "Amber", "Sandalwood", "Yuzu", "Madagascar Vanilla", "Orange Blossom"];
const musk = getProduct("musk-imperium")!;

const askHelp = waLink("Hello Saif Al Fares, I'd like help choosing a fragrance.");

export default function Home() {
  return (
    <>
      {/* =================== ROYAL =================== */}
      <div className="t-royal">
        <section className="rh">
          <div className="container rh-grid">
            <div className="rh-copy">
              <p className="rh-ar" lang="ar" dir="rtl">
                سيف الفارس
              </p>
              <h1>
                The art of <em>royal</em> scent.
              </h1>
              <p className="rh-sub">Long-lasting, alcohol-free perfumes and attars, delivered to your door across Africa.</p>
              <div className="row-gap">
                <Link href="/shop" className="btn btn-primary">
                  Explore the collection
                </Link>
                <Link href="/finder" className="btn btn-ghost">
                  Find your scent
                </Link>
              </div>
              <dl className="rh-facts">
                <div>
                  <dt>{products.length}</dt>
                  <dd>scents &amp; rituals</dd>
                </div>
                <div>
                  <dt>0%</dt>
                  <dd>alcohol in our oils</dd>
                </div>
                <div>
                  <dt>4</dt>
                  <dd>African currencies</dd>
                </div>
              </dl>
            </div>
            <div className="rh-visual">
              <div className="rh-arch">
                <Image src="/products/musk-imperium/1.webp" alt="Musk Imperium eau de parfum" fill sizes="(max-width: 900px) 80vw, 38vw" priority />
              </div>
              <Link href="/product/musk-imperium" className="rh-tag">
                <span>No. 01 · The Signature</span>
                <strong>Musk Imperium</strong>
              </Link>
            </div>
          </div>
        </section>

        <div className="marquee" aria-hidden>
          <div className="marquee-track">
            {[...notes, ...notes].map((n, i) => (
              <span key={i}>
                {n}
                <StarMark size={10} />
              </span>
            ))}
          </div>
        </div>

        <section className="section r-feature reveal">
          <div className="container r-feature-grid">
            <div className="r-feature-media">
              <Image src="/products/musk-imperium/3.webp" alt="Musk Imperium with musk crystals and oud wood" fill sizes="(max-width: 900px) 100vw, 50vw" />
            </div>
            <div className="r-feature-copy">
              <span className="eyebrow">The house signature</span>
              <h2>Musk Imperium</h2>
              <p className="lead">{musk.description}</p>
              <ol className="pyramid-mini">
                <li>
                  <span>Heart</span>Musk
                </li>
                <li>
                  <span>Base</span>Oud Wood
                </li>
                <li>
                  <span>Size</span>100 ml
                </li>
              </ol>
              <QuickBuy slug="musk-imperium" />
            </div>
          </div>
        </section>

        <section className="section alt reveal">
          <div className="container">
            <div className="section-head split">
              <div>
                <span className="eyebrow">Shop by ritual</span>
                <h2>Five ways to wear the house</h2>
              </div>
              <Link href="/shop" className="btn-text">
                View everything <ArrowIcon size={16} />
              </Link>
            </div>
            <div className="arches">
              {categories.map((c, i) => (
                <Link key={c.id} href={`/shop?c=${c.id}`} className="arch-link">
                  <span className="arch-frame">
                    <Image src={c.image} alt="" fill sizes="(max-width: 700px) 60vw, 20vw" />
                  </span>
                  <span className="arch-num">0{i + 1}</span>
                  <strong>{c.name}</strong>
                  <small>{c.blurb}</small>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section reveal">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Eau de parfum · 100 ml</span>
              <h2>The Imperial Collection</h2>
              <p>Six bottles, six characters. Each one composed to last from morning until the evening ends.</p>
            </div>
            <div className="grid grid-3">
              {imperial.map((p) => (
                <ProductCard key={p.slug} p={p} />
              ))}
            </div>
          </div>
        </section>

        <section className="house reveal" id="house">
          <div className="container house-inner">
            <div className="house-head">
              <span className="eyebrow">The House of Saif Al Fares</span>
              <h2>
                <em>Saif al fares</em>: the knight&rsquo;s sword. A name worn with honour.
              </h2>
            </div>
            <ol className="house-points">
              <li>
                <span className="num">01</span>
                <h3>Made to last</h3>
                <p>Concentrated blends that stay with you through the day, so a little goes a long way.</p>
              </li>
              <li>
                <span className="num">02</span>
                <h3>Alcohol-free by choice</h3>
                <p>Our attars and Acqua de Parfum are made without alcohol, so they sit softly on the skin.</p>
              </li>
              <li>
                <span className="num">03</span>
                <h3>Delivered across Africa</h3>
                <p>Pay in your own currency by card, mobile money or transfer. We confirm delivery with you on WhatsApp.</p>
              </li>
            </ol>
          </div>
        </section>
      </div>

      {/* =================== FRESH =================== */}
      <div className="t-fresh">
        <section className="fh container">
          <Link href="/product/midnight-serenade" className="fh-main">
            <Image src="/products/midnight-serenade/3.webp" alt="Midnight Serenade on blue marble" fill sizes="(max-width: 900px) 100vw, 66vw" />
            <span className="fh-card">
              <span className="pill">New launch</span>
              <strong>Midnight Serenade</strong>
              <span>Iced yuzu, peony and soft musk. Made to be noticed after dark.</span>
              <span className="btn btn-primary">
                Shop now <ArrowIcon size={16} />
              </span>
            </span>
          </Link>
          <Link href="/product/rabiha" className="fh-side">
            <Image src="/products/rabiha/2.webp" alt="Rabiha Acqua de Parfum by the sea" fill sizes="(max-width: 900px) 50vw, 33vw" />
            <span className="fh-label">
              <small>Alcohol-free</small>Acqua de Parfum
            </span>
          </Link>
          <Link href="/shop?c=oils" className="fh-side">
            <Image src="/products/noor-al-oud/3.webp" alt="Noor Al-Oud perfume oil" fill sizes="(max-width: 900px) 50vw, 33vw" />
            <span className="fh-label">
              <small>Concentrated</small>Perfume oils
            </span>
          </Link>
        </section>

        <section className="stories container" aria-label="Shop by category">
          <Link href="/finder" className="story story-finder">
            <span className="story-ring">
              <span className="story-inner">Find my scent</span>
            </span>
            <span>Scent Finder</span>
          </Link>
          {categories.map((c) => (
            <Link key={c.id} href={`/shop?c=${c.id}`} className="story">
              <span className="story-ring">
                <span className="story-img">
                  <Image src={c.image} alt="" fill sizes="96px" />
                </span>
              </span>
              <span>{c.short}</span>
            </Link>
          ))}
        </section>

        <section className="section reveal">
          <div className="container">
            <div className="section-head split">
              <div>
                <h2>Most-loved right now</h2>
                <p>The best place to start with the house.</p>
              </div>
              <Link href="/shop" className="btn-text">
                Shop all <ArrowIcon size={16} />
              </Link>
            </div>
            <div className="rail">
              {loved.map((p) => (
                <ProductCard key={p.slug} p={p} />
              ))}
            </div>
          </div>
        </section>

        <section className="section reveal">
          <div className="container">
            <div className="section-head">
              <h2>Popular collections</h2>
            </div>
            <div className="bento">
              <Link href="/shop?c=perfume" className="bento-tile b-wide">
                <Image src="/products/midnight-serenade/4.webp" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
                <span>
                  <strong>Signature perfumes</strong>
                  <small>Statement bottles, 100 ml</small>
                </span>
              </Link>
              <Link href="/shop?c=oud" className="bento-tile">
                <Image src="/products/mabkhara-burner/1.webp" alt="" fill sizes="(max-width: 900px) 50vw, 25vw" />
                <span>
                  <strong>The soul of bakhoor</strong>
                  <small>Incense &amp; burners</small>
                </span>
              </Link>
              <Link href="/shop?c=oils" className="bento-tile">
                <Image src="/products/zahr-al-sultan/2.webp" alt="" fill sizes="(max-width: 900px) 50vw, 25vw" />
                <span>
                  <strong>Attars</strong>
                  <small>Alcohol-free oils</small>
                </span>
              </Link>
              <Link href="/shop?c=gifts" className="bento-tile">
                <Image src="/products/supreme-oud-gift-set/2.webp" alt="" fill sizes="(max-width: 900px) 50vw, 25vw" />
                <span>
                  <strong>Gift sets</strong>
                  <small>Boxed and ready</small>
                </span>
              </Link>
              <Link href="/shop?c=acqua" className="bento-tile b-xwide">
                <Image src="/products/zaima/2.webp" alt="" fill sizes="(max-width: 900px) 100vw, 50vw" />
                <span>
                  <strong>Acqua de Parfum</strong>
                  <small>Light sprays for every day</small>
                </span>
              </Link>
            </div>
          </div>
        </section>

        <section className="usp-band reveal">
          <div className="container usp-grid">
            <p>
              <strong>Long-lasting</strong> blends that stay with you all day
            </p>
            <p>
              <strong>Non-alcoholic</strong> attars &amp; Acqua de Parfum
            </p>
            <p>
              <strong>Affordable</strong> luxury, every day
            </p>
            <p>
              <strong>Delivered across Africa</strong> confirmed with you on WhatsApp
            </p>
          </div>
        </section>
      </div>

      {/* =================== BLOOM =================== */}
      <div className="t-bloom">
        <section className="bh">
          <Petal className="petal p1" size={90} />
          <Petal className="petal p2" size={44} />
          <Petal className="petal p3" size={64} />
          <div className="container bh-grid">
            <div className="bh-copy">
              <span className="eyebrow">New · Velvet Bloom</span>
              <h1>
                Scent that <em>blooms</em> on skin.
              </h1>
              <p>Rose, jasmine and Madagascar vanilla, opening with Sicilian orange. Soft at first touch, warmer by evening.</p>
              <div className="row-gap">
                <Link href="/product/velvet-bloom" className="btn btn-primary">
                  Discover Velvet Bloom
                </Link>
                <Link href="/finder" className="btn btn-outline">
                  Take the Scent Finder
                </Link>
              </div>
              <ul className="bh-notes" aria-label="Velvet Bloom notes">
                <li>Sicilian orange</li>
                <li>Rose</li>
                <li>Jasmine</li>
                <li>Vanilla</li>
              </ul>
            </div>
            <div className="bh-visual">
              <div className="bh-blob">
                <Image src="/products/velvet-bloom/1.webp" alt="Velvet Bloom with rose and citrus" fill sizes="(max-width: 900px) 90vw, 45vw" />
              </div>
              <div className="bh-blob small">
                <Image src="/products/zahr-al-sultan/2.webp" alt="Zahr Al-Sultan perfume oil" fill sizes="200px" />
              </div>
            </div>
          </div>
        </section>

        <section className="section reveal">
          <div className="container">
            <div className="section-head">
              <span className="eyebrow">Shop by mood</span>
              <h2>
                What do you want to <em>feel</em>?
              </h2>
            </div>
            <div className="moods">
              {families.map((f) => (
                <Link key={f.id} href={`/shop?f=${f.id}`} className={`mood mood-${f.id}`}>
                  <Petal size={34} />
                  <strong>{f.name}</strong>
                  <small>{f.hint}</small>
                </Link>
              ))}
            </div>
          </div>
        </section>

        <section className="section reveal">
          <div className="container">
            <div className="section-head split">
              <div>
                <span className="eyebrow">In bloom</span>
                <h2>Florals, fruits &amp; soft musks</h2>
              </div>
              <Link href="/shop?f=floral" className="btn-text">
                All florals <ArrowIcon size={16} />
              </Link>
            </div>
            <div className="grid">
              {blooming.map((p) => (
                <ProductCard key={p.slug} p={p} />
              ))}
            </div>
          </div>
        </section>

        <section className="section b-ritual reveal">
          <div className="container b-ritual-grid">
            <div className="b-ritual-media">
              <Image src="/products/rawa-al-nada/3.webp" alt="Rawa Al-Nada perfume oil held in hand" fill sizes="(max-width: 900px) 100vw, 45vw" />
            </div>
            <div>
              <span className="eyebrow">The layering ritual</span>
              <h2>
                Oil first, <em>then</em> spray.
              </h2>
              <ol className="steps">
                <li>
                  <strong>Prepare</strong> Start after a shower, on moisturised skin. Scent clings longer to skin that isn&rsquo;t dry.
                </li>
                <li>
                  <strong>Anchor</strong> Touch an alcohol-free oil such as Musk Tahara to the wrists and behind the ears.
                </li>
                <li>
                  <strong>Lift</strong> Mist your eau de parfum over it. The oil holds the spray close and helps it last.
                </li>
              </ol>
              <Link href="/shop?c=oils" className="btn btn-primary">
                Shop perfume oils
              </Link>
            </div>
          </div>
        </section>
      </div>

      {/* =================== SHARED =================== */}
      <section className="finder-band reveal">
        <div className="container finder-band-inner">
          <div>
            <span className="eyebrow">Scent Finder · 4 questions</span>
            <h2>Not sure where to start?</h2>
            <p>Answer four quick questions and we&rsquo;ll suggest three scents to suit you, with the reasons why.</p>
          </div>
          <Link href="/finder" className="btn btn-primary btn-lg">
            Find my scent <ArrowIcon />
          </Link>
        </div>
      </section>

      <section className="concierge reveal">
        <div className="container concierge-inner">
          <div>
            <span className="eyebrow">Fragrance concierge</span>
            <h2>Prefer to talk before you buy?</h2>
            <p>Message us on WhatsApp for recommendations, gift wrapping, delivery questions or to order directly. A real person from our team will reply.</p>
          </div>
          <a href={askHelp} target="_blank" rel="noopener noreferrer" className="btn btn-wa btn-lg">
            <WhatsAppIcon size={22} /> Chat on WhatsApp
          </a>
        </div>
      </section>
    </>
  );
}
