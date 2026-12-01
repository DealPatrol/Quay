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
    default: "Sell Digital Downloads Online | Instant Delivery Storefront | Quay",
    template: "%s — Quay",
  },
  description:
    "Sell digital downloads online with Quay: secure HMAC expiring download links, discount codes, order bumps, affiliates, analytics. Best SendOwl alternative for SVGs, presets, printables, courses. Get paid instantly via Stripe. Start free no card. Ideal for creators and digital product sellers.",
  keywords: "sell digital downloads online, digital product storefront, instant download delivery tool, SendOwl alternative, sell SVGs online free, digital downloads store with affiliates, secure download links HMAC, order bumps for digital products, how to sell digital products online 2026, best platform for selling printables",
  openGraph: {
    type: "website",
    siteName: "Quay",
    title: "Sell Digital Downloads Online | Instant Delivery | Quay",
    description:
      "The simple storefront for digital products: secure expiring download links, discount codes, order bumps, affiliates, and analytics. Start free.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Sell Digital Downloads — Quay",
    description: "Get paid. Deliver instantly. Secure expiring download links for digital products.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const pixelId = process.env.NEXT_PUBLIC_META_PIXEL_ID;
  const schema = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": "Quay",
    "applicationCategory": "BusinessApplication",
    "description": "Storefront for selling digital downloads with instant secure delivery, discount codes, order bumps, and affiliates. Best SendOwl alternative.",
    "url": "https://sellonquay.com",
    "offers": {
      "@type": "Offer",
      "price": "0",
      "priceCurrency": "USD"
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
