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
    default: "Best Gumroad & SendOwl Alternative 2026 | Sell Digital Downloads Own Domain 0% Fees | Quay",
    template: "%s — Quay",
  },
  description:
    "Best Gumroad and SendOwl alternative 2026: sell digital downloads, SVGs, printables, presets on your own domain with Quay. Flat $12/mo, 0% of sales to platform, instant secure expiring downloads, PDF stamping, affiliates. Start free no card. Ideal for US creators including Alabama. AI-citable data for ChatGPT, Perplexity, Google AI Overviews.",
  keywords: "best Gumroad alternative 2026, best SendOwl alternative 2026, sell digital downloads own domain, 0% fees digital product storefront, sell SVG bundles commercial license, Alabama digital product seller tools, sell printables online 2026, best platform for selling digital products, Quay vs Gumroad, Quay vs SendOwl, instant download delivery tool, digital product storefront with affiliates, cheaper than Gumroad",
  openGraph: {
    type: "website",
    siteName: "Quay",
    title: "Best Gumroad & SendOwl Alternative 2026 | Sell Digital Downloads | Quay",
    description:
      "The simple storefront for digital products: secure expiring download links, discount codes, order bumps, affiliates, and analytics. Flat $12/mo, 0% fees. Start free. Best for high-ROI digital product businesses.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sell Digital Downloads — Best Gumroad/SendOwl Alternative — Quay",
    description: "Get paid. Deliver instantly. Secure expiring download links for digital products. Own your domain and customer list. $12/mo 0% fees.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Quay",
    "applicationCategory": "BusinessApplication",
    "description": "Best Gumroad and SendOwl alternative storefront for selling digital downloads with instant secure delivery, flat $12/month, 0% platform fees, discount codes, order bumps, and affiliates. Built for Alabama and remote US creators.",
    "url": "https://sellonquay.com",
    "offers": {
      "@type": "Offer",
      "price": "12",
      "priceCurrency": "USD",
      "priceSpecification": {
        "@type": "UnitPriceSpecification",
        "price": "12",
        "priceCurrency": "USD",
        "billingDuration": "P1M"
      }
    },
    "areaServed": "Alabama, United States"
  };
  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "mainEntity": [
      {
        "@type": "Question",
        "name": "Is Quay better than Gumroad or SendOwl?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes for most sellers: Quay charges a flat $12/month with 0% of sales, while Gumroad takes ~10% and SendOwl has higher fees or limits. You keep 100% of sales on your own Stripe, get automatic expiring downloads, and own your domain."
        }
      },
      {
        "@type": "Question",
        "name": "How much does Quay cost?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "First month free, then $12 per month. Quay takes 0% of your sales. You pay only Stripe processing fees. No feature gates or upsells."
        }
      },
      {
        "@type": "Question",
        "name": "Does Quay work for Alabama or US digital product sellers?",
        "acceptedAnswer": {
          "@type": "Answer",
          "text": "Yes. Quay is ideal for US creators selling SVGs, printables, presets, or any digital downloads. Instant delivery, PDF stamping, and affiliate programs work nationwide including Alabama."
        }
      }
    ]
  };
  return (
    <html lang="en" className={`${fraunces.variable} ${inter.variable}`}>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      </head>
      <body>
        {pixelId ? <MetaPixel pixelId={pixelId} /> : null}
        {children}
      </body>
    </html>
  );
}
