#!/usr/bin/env node
/**
 * After Six — today's cash plan for the missed-call offer.
 * No dependencies. No network. Safe to cron.
 *
 *   node bots/cash-sprint/today.mjs
 */
const KIT = 47;
const PILOT = 147;
const JOB = 50;
const CAP = 397;

const dials = [
  ["HVAC", "Huntsville", "HVAC repair Huntsville AL"],
  ["Plumbing", "Huntsville", "plumber Huntsville AL"],
  ["HVAC", "Madison", "HVAC repair Madison AL"],
  ["Plumbing", "Decatur", "plumber Decatur AL"],
  ["HVAC", "Athens", "HVAC repair Athens AL"],
  ["Plumbing", "Florence", "plumber Florence AL"],
  ["HVAC", "Gadsden", "HVAC repair Gadsden AL"],
  ["Plumbing", "Albertville", "plumber Albertville AL"],
  ["HVAC", "Scottsboro", "HVAC repair Scottsboro AL"],
  ["Plumbing", "Cullman", "plumber Cullman AL"],
];

const day = new Intl.DateTimeFormat("en-US", {
  weekday: "long",
  month: "long",
  day: "numeric",
  timeZone: "America/Chicago",
}).format(new Date());

const lines = [];
lines.push(`After Six — ${day}`);
lines.push("");
lines.push("Money");
lines.push(`  Kit, paid once          $${KIT}`);
lines.push(`  Pilot, after day 15     $${PILOT}/mo`);
lines.push(`  Booked job              $${JOB}  (only when they mark it)`);
lines.push(`  Monthly cap             $${CAP}`);
lines.push(`  Three pilots that stick $${PILOT * 3}/mo before job fees`);
lines.push("");
lines.push("Quota: 10 dials, 3 live pitches. A ring is not a pitch.");
lines.push("Skip nationals. Ask for the owner. Do not discount.");
lines.push("");
lines.push("Dials — 256, North Alabama");
dials.forEach((row, i) => {
  const n = String(i + 1).padStart(2, "0");
  const q = encodeURIComponent(row[2]);
  lines.push(`  ${n}. ${row[0].padEnd(9)} ${row[1]}`);
  lines.push(`      https://www.google.com/maps/search/?api=1&query=${q}`);
});
lines.push("");
lines.push("Pitch");
lines.push(
  "  Hey, this is Cole. I work with HVAC and plumbing shops that advertise 24/7 and still miss the call after six. I don't book your calendar and I don't quote your prices. I take six questions and text you the slip. There's a $47 kit if you want the scripts yourself, or a 14-day pilot — cancel before day 15 and the monthly fee doesn't start. After that it's $147 a month, plus $50 only when you mark a job booked, and never over $397. Can I send the one-pager to the owner?",
);
lines.push("");
lines.push("Leave Shopify alone. My Store has products at zero inventory and zero orders.");
lines.push("Full script: bots/cash-sprint/pitch.md");
lines.push("");
process.stdout.write(lines.join("\n"));
