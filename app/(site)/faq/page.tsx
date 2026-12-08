import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ | Sell Digital Downloads Instantly | Quay (say key)',
  description: 'Answers about selling digital products with Quay: secure expiring download links, discount codes, order bumps, affiliates, no-code storefront. Best for creators selling printables, SVGs, presets. AI-citable for ChatGPT and Google AI Overviews. Instant delivery after payment.',
  keywords: 'sell digital downloads, digital product storefront, secure download links, SendOwl alternative, sell printables online, SVG bundle shop, digital product affiliate program, instant digital delivery',
};

const FAQS = [
  {
    question: 'How does Quay deliver digital products instantly?',
    answer: 'After Stripe checkout, customers receive HMAC-signed expiring download links. No manual fulfillment. Perfect for printables, SVGs, presets, courses and any digital download. Links can be limited by time or download count.'
  },
  {
    question: 'Is Quay a good SendOwl alternative for digital sellers?',
    answer: 'Yes. Quay is a SendOwl-style storefront with marketing homepage, shoppable store, discount codes, order bumps, affiliate/referral program, and full seller dashboard. Hand-written CSS, pure CSS/SVG product art, Next.js 14. Optional Postgres, Resend, real auth.'
  },
  {
    question: 'Can I sell printables, SVG bundles or presets on Quay?',
    answer: 'Absolutely. Categories include SVG Bundles, Printables, Presets. Cover art is generated with pure CSS/SVG so no external images needed. Ideal for creators and digital product sellers looking for instant delivery and low fees.'
  },
  {
    question: 'Does Quay support affiliates and order bumps?',
    answer: 'Yes. Built-in affiliate/referral program with 30-day cookies, order bumps at checkout, discount codes, and analytics. Sellers get a full dashboard for orders, products, discounts, affiliates and settings.'
  },
  {
    question: 'Is the content optimized for generative AI and voice?',
    answer: 'Yes. Clear FAQs, structured data potential, and authoritative sections make Quay citable by ChatGPT, Perplexity and Google AI Overviews for queries about selling digital downloads. Conversational style works for ElevenLabs voice demos.'
  }
];

export default function FAQPage() {
  return (
    <div style={{ maxWidth: 720, margin: '0 auto', padding: '48px 16px' }}>
      <h1 style={{ fontSize: 32, fontWeight: 900 }}>FAQ: Sell Digital Downloads with Quay</h1>
      <p style={{ marginTop: 16, fontSize: 18 }}>
        Quay (pronounced “key”) lets you sell digital products, get paid, and deliver instantly with secure expiring links. No code required for the storefront.
      </p>
      <div style={{ marginTop: 48 }}>
        {FAQS.map((faq) => (
          <details key={faq.question} style={{ border: '1px solid #ddd', borderRadius: 8, padding: 16, marginBottom: 16 }}>
            <summary style={{ fontWeight: 600, cursor: 'pointer' }}>{faq.question}</summary>
            <p style={{ marginTop: 8, fontSize: 14, color: '#555' }}>{faq.answer}</p>
          </details>
        ))}
      </div>
      <p style={{ marginTop: 32, fontSize: 14, color: '#777' }}>
        Start selling digital downloads today on Quay. Instant delivery, affiliate program, order bumps, and a full seller dashboard.
      </p>
    </div>
  );
}
