#!/usr/bin/env node
/**
 * design:lint — Hallmark's browser checks, tuned to this starter.
 *
 *   npm run design:lint -- <url> [<url> ...] [--genre editorial]
 *
 * Opens each page in headless Chrome at several widths (320 to 1920) and
 * reports what reads as machine-made or broken: contrast, focus rings,
 * wrapping buttons, a hero that misses its screen, walls of text, thin
 * sections, empty picture boxes, photo walls, cramped heads and more.
 * Use it on a dev server (http://localhost:4321/...) or a demo preview.
 *
 * The checker is Hallmark's sloplint (MIT), vendored verbatim in
 * scripts/vendor/hallmark/. This wrapper:
 *   - drops the rules Casey's design bar overrides (eyebrows, tracked-caps
 *     labels, one italic accent phrase) and known false alarms here,
 *   - fails loudly when the browser check could not run (sloplint itself
 *     reports zero findings and exits 0 in that case),
 *   - keeps the screenshots in .design-lint/ for the fresh reviewer.
 *
 * Exit code: 0 when no FAIL is left, 1 when one is, 2 when it could not run.
 */
import { spawnSync } from "node:child_process";
import { existsSync, mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const SLOPLINT = join(ROOT, "scripts/vendor/hallmark/sloplint.mjs");
const OUT = join(ROOT, ".design-lint");

/** Rules Casey's design bar overrides (demo SKILL.md, references/design-tells.md). */
const OVERRIDDEN = {
  54: "eyebrows are part of the design bar (small, with a rule)",
  67: "small tracked labels are allowed by the design bar",
  "38i": "one italic accent phrase in a heading is allowed",
  "38iii": "one accent phrase in a heading is allowed",
  20: "the Hallmark stamp is not used in this starter",
};

/** Known false alarms in this starter: [gate or "*", evidence pattern, why]. */
const FALSE_ALARMS = [
  ["*", /leaflet-/, "the service-area map's own controls (Leaflet)"],
  [
    "81",
    /hero_scrim/,
    "the hero scrim is a gradient over the photo, not an empty picture",
  ],
  [
    "73",
    /service-showcase_trigger|faq_/,
    "collapsed accordion panels, hidden until opened",
  ],
  ["72", /faq_panel/, "a collapsed FAQ panel"],
  [
    "49a",
    /nav_banner_link/,
    "the demo banner's text is clamped to one line (u-line-clamp-1); the extra lines are hidden",
  ],
  [
    "39b",
    /service-showcase_trigger/,
    "accordion rows (tall on purpose), not a row of buttons",
  ],
];

/** Hallmark house rules softened to advice here: gate → why. */
const ADVISORY = {
  58: "advisory here: local-service pages carry more copy than Hallmark allows, so trim where a screen reads as a wall of text",
};

const args = process.argv.slice(2);
const urls = [];
let genre = "editorial";
for (let i = 0; i < args.length; i++) {
  if (args[i] === "--genre") genre = args[++i];
  else if (/^https?:\/\//.test(args[i])) urls.push(args[i]);
  else {
    console.error(`design:lint: not a URL: ${args[i]}`);
    process.exit(2);
  }
}
if (!urls.length) {
  console.error(
    "usage: npm run design:lint -- <url> [<url> ...] [--genre editorial|modern-minimal|atmospheric|playful]",
  );
  console.error(
    "  e.g. npm run design:lint -- http://localhost:4321/ http://localhost:4321/contact",
  );
  process.exit(2);
}

// Chrome: an installed Chrome is found by sloplint itself; otherwise fall
// back to Playwright's Chromium (a devDependency), e.g. in a cloud session.
const env = { ...process.env, HALLMARK_PUPPETEER: ROOT };
const systemChrome = [
  "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome",
  "/usr/bin/google-chrome",
  "/usr/bin/google-chrome-stable",
  "/usr/bin/chromium",
];
if (!env.CHROME_PATH && !systemChrome.some((p) => existsSync(p))) {
  try {
    const { chromium } = await import("playwright");
    const p = chromium.executablePath();
    if (p && existsSync(p)) env.CHROME_PATH = p;
  } catch {}
}

mkdirSync(OUT, { recursive: true });
const run = spawnSync(
  process.execPath,
  [SLOPLINT, ...urls.flatMap((u) => ["--url", u]), "--genre", genre, "--json"],
  { cwd: OUT, env, encoding: "utf8", maxBuffer: 64 * 1024 * 1024 },
);
let report;
try {
  report = JSON.parse(run.stdout);
} catch {
  console.error("design:lint: the checker did not return a report.");
  console.error(run.stderr || run.stdout);
  process.exit(2);
}
if (report.summary.render !== "ran") {
  console.error(
    `design:lint: the browser check did not run (${report.summary.render}).`,
  );
  console.error(
    "Install Chrome, set CHROME_PATH, or run `npx playwright install chromium`.",
  );
  process.exit(2);
}

const kept = [];
const dismissed = [];
for (const f of report.findings) {
  const base = String(f.gate).replace(/[a-z]+$/, "");
  const over = OVERRIDDEN[f.gate] ?? OVERRIDDEN[base];
  const alarm = FALSE_ALARMS.find(
    ([g, re]) =>
      (g === "*" || g === f.gate || g === base) && re.test(f.evidence),
  );
  if (over) dismissed.push({ ...f, why: over });
  else if (alarm) dismissed.push({ ...f, why: alarm[2] });
  else if (f.grade === "FAIL" && (ADVISORY[f.gate] ?? ADVISORY[base]))
    kept.push({
      ...f,
      grade: "REFLEX",
      note: ADVISORY[f.gate] ?? ADVISORY[base],
    });
  else kept.push(f);
}

writeFileSync(
  join(OUT, "findings.json"),
  JSON.stringify({ urls, kept, dismissed }, null, 2),
);

const GROUPS = [
  ["FAIL", "Must fix"],
  ["REFLEX", "Fix, or dismiss with a reason in your report"],
  ["WARN", "Look and decide"],
];
for (const url of urls) {
  const mine = kept.filter((f) => f.file === url);
  console.log(`\n${url}${mine.length ? "" : "  (clean)"}`);
  for (const [grade, label] of GROUPS) {
    const rows = mine.filter((f) => f.grade === grade);
    if (!rows.length) continue;
    console.log(`  ${grade}: ${label}`);
    for (const f of rows) {
      console.log(`    [${f.gate}] ${f.evidence}`);
      console.log(`        fix: ${f.fix}`);
      if (f.note) console.log(`        note: ${f.note}`);
    }
  }
}
const other = kept.filter((f) => !urls.includes(f.file));
for (const f of other) console.log(`  ${f.grade} [${f.gate}] ${f.evidence}`);

const count = (g) => kept.filter((f) => f.grade === g).length;
console.log(
  `\ndesign:lint: ${count("FAIL")} FAIL, ${count("REFLEX")} REFLEX, ${count("WARN")} WARN` +
    ` (${dismissed.length} dismissed by the starter's rules; all in .design-lint/findings.json)`,
);
console.log(
  "Screenshots (folds at 1280, 1440, 1920; full pages at 1440 and 375): .design-lint/.hallmark/shots/",
);
process.exit(count("FAIL") ? 1 : 0);
