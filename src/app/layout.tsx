import type { Metadata, Viewport } from "next";
import "./globals.css";
import { site } from "@/config/site";
import { StoreProvider } from "@/components/StoreProvider";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { CartDrawer } from "@/components/CartDrawer";
import { WhatsAppFloat } from "@/components/WhatsAppFloat";
import { SearchOverlay } from "@/components/SearchOverlay";
import { Toast } from "@/components/Toast";
import { Reveal } from "@/components/Reveal";
import { ThemeSwitcher } from "@/components/ThemeSwitcher";

const base = process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : "http://localhost:3000";

export const metadata: Metadata = {
  metadataBase: new URL(base),
  title: { default: `${site.name} | Luxury Perfumes & Attars`, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  manifest: "/manifest.webmanifest",
  openGraph: { type: "website", siteName: site.name, title: `${site.name} | ${site.tagline}`, description: site.description, locale: "en" },
  twitter: { card: "summary_large_image", title: site.name, description: site.description },
  appleWebApp: { title: site.name, statusBarStyle: "black-translucent" },
  formatDetection: { telephone: false },
};

export const viewport: Viewport = { themeColor: "#2a0809", width: "device-width", initialScale: 1 };

// Runs before paint: picks the theme from ?theme=, then the saved choice, so there is no flash.
const themeScript = `(function(){try{var d=document.documentElement;d.classList.add('js');var q=new URLSearchParams(location.search).get('theme');var ok={royal:1,fresh:1,bloom:1};var t=ok[q]?q:localStorage.getItem('saf.theme');if(!ok[t])t='royal';d.dataset.theme=t;if(ok[q])localStorage.setItem('saf.theme',q);var c={royal:'#2a0809',fresh:'#ffffff',bloom:'#fbf3f1'}[t];var m=document.querySelector('meta[name="theme-color"]');if(m)m.setAttribute('content',c);}catch(e){}})();`;

const orgLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: site.name,
  alternateName: site.nameAr,
  url: base,
  logo: `${base}/icon-512.png`,
  email: site.email,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="royal" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;1,400;1,500&family=Jost:wght@300;400;500&family=Amiri:wght@400;700&family=Outfit:wght@300;400;500;600&family=Fraunces:ital,opsz,wght@0,9..144,300;0,9..144,400;0,9..144,500;1,9..144,300;1,9..144,400&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500&display=swap"
          rel="stylesheet"
        />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(orgLd) }} />
      </head>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <StoreProvider>
          <Header />
          <main id="main">{children}</main>
          <Footer />
          <CartDrawer />
          <SearchOverlay />
          <Toast />
          <WhatsAppFloat />
          <ThemeSwitcher />
          <Reveal />
        </StoreProvider>
      </body>
    </html>
  );
}
