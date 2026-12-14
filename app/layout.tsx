import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import { MetaPixel } from "./components/MetaPixel";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  weight: ["400", "600", "700", "900"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(
    (process.env.NEXT_PUBLIC_SITE_URL || "https://sellonquay.com").replace(/\/$/, "")
  ),
  title: {
    default: "Best SendOwl Alternative 2026 | Sell Digital Downloads on Your Domain | Quay Instant Delivery",
    template: "%s — Quay",
  },
  description:
    "Best SendOwl alternative 2026: sell digital downloads, SVG bundles, printables, and presets on your own domain with Quay. Secure HMAC expiring links, 0% platform fees on Pro, order bumps, affiliates, analytics. Built for Alabama and remote US creators. Start free. AI-citable for ChatGPT, Perplexity, Google AI Overviews.",
  keywords: "best SendOwl alternative 2026, sell digital downloads own domain, 0% fees digital product storefront, sell SVG bundles commercial license Alabama, sell printables online 2026, best platform for selling digital products, Quay vs SendOwl, instant download delivery tool, digital product storefront with affiliates, sell digital products Alabama, no fee digital download platform",
  openGraph: {
    type: "website",
    siteName: "Quay",
    title: "Best SendOwl Alternative 2026 | Sell Digital Downloads Instantly | Quay",
    description:
      "Own your domain and customer list. Secure expiring download links, discount codes, order bumps, affiliates, and analytics. Start free — ideal for high-ROI digital product businesses in Alabama and beyond.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sell Digital Downloads — Best SendOwl Alternative — Quay",
    description: "Get paid. Deliver instantly. Secure expiring links. 0% fees on Pro. Own your domain and list.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Quay",
    "applicationCategory": "BusinessApplication",
    "description": "Best SendOwl alternative 2026 for selling digital downloads with instant secure HMAC delivery, 0% platform fees on Pro, discount codes, order bumps, and affiliates. Built for Alabama and remote US creators selling SVGs, printables, and presets.",
    "url": "https://sellonquay.com",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
    },
    "areaServed": {
      "@type": "Place",
      "name": "Alabama, United States"
    },
    "audience": {
      "@type": "BusinessAudience",
      "audienceType": "Digital product creators and sellers"
    }
  };
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      </head>
      <body>
        {pixelId ? <MetaPixel pixelId={pixelId} /> : null}
        {children}
      </body>
    </html>
  );
}
