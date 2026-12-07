/**
 * Upsert the one product Quay can actually deliver, and strip seeded
 * review/sales counts that were never real. Safe to run every seed:
 * counts change only when they still match the old fiction.
 */
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const DATA = path.join(ROOT, "data");
const SAMPLES = path.join(ROOT, "public", "samples");

const RESCUE_ID = "prod_missed_call_kit";

const FAKE_COUNTS = {
  prod_svg_bundle: [1284, 8312],
  prod_boho_wedding: [642, 4120],
  prod_coloring: [2103, 12480],
  prod_lightroom: [489, 2960],
  prod_branding: [318, 1874],
  prod_wallart: [956, 6730],
};

const DEMO_IDS = new Set([
  "prod_celestial_dreams",
  "prod_boho_line_art",
  ...Object.keys(FAKE_COUNTS),
]);

const DEMO_NOTE =
  "Demo listing. The file Quay ships for this item is a one-page preview, not the full pack in the description. Replace the file before you take a live card payment. ";

export const rescueProduct = {
  id: RESCUE_ID,
  slug: "missed-call-rescue-kit",
  name: "Missed-Call Rescue Kit for HVAC & Plumbing Shops",
  tagline: "The greeting, six questions, callback texts, and morning order for after-hours jobs.",
  description:
    "A complete script pack for an owner-operator who advertises 24/7 and still misses the call after six. Includes the 20-second greeting (with a 911 handoff), the six questions that turn a panic call into a job slip, three texts you send yourself to that one customer, the morning callback order, the 14-day Executive Receptionist pilot terms ($147/mo after day 15, $50 per booked job, $397 cap), and a blank slip. One shop. Not a license to resell the scripts. No invented reviews.",
  category: "Trade Tools",
  price: 47,
  rating: 0,
  reviewCount: 0,
  salesCount: 0,
  cover: {
    bg: "#1E3D32",
    fg: "#F3EFE6",
    accent: "#8A5A12",
    pattern: "grid",
    initials: "MC",
  },
  files: [{ name: "missed-call-rescue-kit.md — the full script pack", size: "8 KB" }],
  sampleFile: "missed-call-rescue-kit.md",
  requiresLicense: false,
  billing: "once",
  createdAt: "2026-12-07T15:00:00.000Z",
};

export const KIT_MD = `# Missed-Call Rescue Kit
For one HVAC or plumbing shop. $47. Not a license to resell these scripts.

If the caller reports a gas smell, a fire, or someone who cannot breathe, tell them to hang up and call 911. Do not take that as a job.

## 01 — The 20-second greeting

Thanks for calling [Shop name]. We're on a job, and I can write this down so the owner calls you back.

If this is a gas smell, a fire, or someone can't breathe, hang up and call 911.

Otherwise, tell me what's going on and the best number to reach you.

## 02 — Six questions, in this order

1. Name
2. Callback number — read it back
3. Street address, or the nearest cross street
4. What's failing: no cool, no heat, leak, no water, clog, or something else
5. Is water spreading right now, or is anyone without heat while it's freezing?
6. Best window for a callback in the next hour

Stop there. A long troubleshooting call is how the next emergency goes to voicemail.

## 03 — Texts you send yourself

One customer, one thread. Do not paste these into a blast.

- Got your message about [problem] at [address]. This is [your name] at [shop]. I can be there [window], or first thing in the morning. Which works?
- After-hours rate for a roll-out tonight is $[your number]. I can head over if you want me to. Reply YES and I'll leave now.
- I tried you back about the [problem]. Call or text this number and I'll pick up.

## 04 — Morning callback order

1. Water spreading, sewage, or an active leak
2. No heat if the overnight low was under 40
3. No cool if someone is home and it's over 90
4. Everything else, oldest slip first

## 05 — The 14-day answering pilot

Executive Receptionist answers when you can't. It asks the six questions and emails you the slip. It does not book your calendar, text your customer, or quote a price you have not given us.

- 14 days with a card on file
- Cancel before day 15 and the monthly fee does not start
- Then $147 a month
- Plus $50 for each job you mark as booked from a captured call
- Never more than $397 in a month
- Month to month

Call or text (256) 595-3354. Demo line: (256) 663-7007.

## 06 — The slip

Time
Name
Callback
Address
Problem
Urgency: spreading / no heat / no cool / can wait
Callback window
Who owns the follow-up

One slip per call. If a line is blank, the callback is a guess.
`;

export function applyRescueKit() {
  fs.mkdirSync(DATA, { recursive: true });
  fs.mkdirSync(SAMPLES, { recursive: true });

  const productsPath = path.join(DATA, "products.json");
  const list = fs.existsSync(productsPath)
    ? JSON.parse(fs.readFileSync(productsPath, "utf8"))
    : [];

  let changed = false;
  for (const product of list) {
    const fake = FAKE_COUNTS[product.id];
    if (fake && product.reviewCount === fake[0] && product.salesCount === fake[1]) {
      product.reviewCount = 0;
      product.salesCount = 0;
      product.rating = 0;
      changed = true;
    }
    if (DEMO_IDS.has(product.id) && !String(product.description).startsWith("Demo listing.")) {
      product.description = DEMO_NOTE + product.description;
      changed = true;
    }
  }

  if (!list.some((product) => product.id === RESCUE_ID)) {
    list.unshift(rescueProduct);
    changed = true;
    console.log("added missed-call rescue kit");
  }

  if (changed || !fs.existsSync(productsPath)) {
    fs.writeFileSync(productsPath, JSON.stringify(list, null, 2) + "\n");
    console.log("updated data/products.json");
  }

  const kitPath = path.join(SAMPLES, rescueProduct.sampleFile);
  if (!fs.existsSync(kitPath)) {
    fs.writeFileSync(kitPath, KIT_MD);
    console.log(`wrote public/samples/${rescueProduct.sampleFile}`);
  }
}

if (process.argv[1] && fileURLToPath(import.meta.url) === path.resolve(process.argv[1])) {
  applyRescueKit();
}
