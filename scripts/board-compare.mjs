#!/usr/bin/env node
/**
 * board:compare — the approved design board beside the built page, section
 * by section, so drift from the design is seen before anyone else sees it.
 *
 *   npm run board:compare -- design/board/home.html http://localhost:4321/   (a demo: demo/board/)
 *   npm run board:compare -- demo/board/home.html http://localhost:4321/ --width 1440
 *
 * Both are rendered at the same width (default 1440) and cut into their
 * top-level sections in order (the board: every `section` that isn't
 * inside another; the build: every `main > section`). For each pair it
 * writes a side-by-side image (board left, build right) to
 * .board-compare/<n>.png and an overview sheet, and prints a table of the
 * pairs with each one's first heading and height.
 *
 * Then it checks the text: every piece of text on the board, found by its
 * words in the matching build section, with each difference in position,
 * size, weight, font, colour or tracking (.board-compare/text.txt). The
 * pictures catch a wrong layout; the text check catches the numbers a
 * glance misses.
 *
 * It is a gate, not a score: the build-from-design skill's check has the
 * fresh reviewer read the sheets and mark each section "matches" or list
 * its differences. Exit code 1 when the section counts differ (a section
 * was added, dropped or merged); 2 when it can't run.
 */
import { chromium } from "playwright";
import sharp from "sharp";
import fs from "node:fs";
import path from "node:path";
import { pathToFileURL } from "node:url";

const args = process.argv.slice(2);
const widthAt = args.indexOf("--width");
const width = widthAt >= 0 ? Number(args[widthAt + 1]) : 1440;
const [boardArg, buildUrl] = args.filter(
  (a, i) => !a.startsWith("--") && args[i - 1] !== "--width",
);
if (!boardArg || !buildUrl) {
  console.error(
    "usage: npm run board:compare -- <board.html> <built page url> [--width 1440]",
  );
  process.exit(2);
}
const boardUrl = /^https?:/.test(boardArg)
  ? boardArg
  : pathToFileURL(path.resolve(boardArg)).href;
const OUT = path.resolve(".board-compare");
fs.rmSync(OUT, { recursive: true, force: true });
fs.mkdirSync(OUT, { recursive: true });

/** Full-page shot plus each top-level section's box and first heading. */
async function capture(browser, url, selector) {
  const page = await browser.newPage({ viewport: { width, height: 900 } });
  await page.goto(url, { waitUntil: "networkidle" });
  const height = await page.evaluate(() => document.body.scrollHeight);
  for (let y = 0; y < height; y += 500) {
    await page.evaluate((top) => window.scrollTo(0, top), y);
    await page.waitForTimeout(60);
  }
  await page.evaluate(() => window.scrollTo(0, 0));
  await page.waitForTimeout(400);
  const shot = await page.screenshot({ fullPage: true });
  const boxes = await page.evaluate((sel) => {
    const nodes = [...document.querySelectorAll(sel)].filter(
      (el) => !el.parentElement?.closest("section"),
    );
    return nodes
      .map((el) => {
        const r = el.getBoundingClientRect();
        const h = el.querySelector(
          "h1:not(.u-text-style-eyebrow), h2:not(.u-text-style-eyebrow), h3:not(.u-text-style-eyebrow)",
        );
        // Every piece of text in the section, with where it sits (from the
        // section's top left) and how it is set, for the text check below.
        const text = [];
        for (const node of el.querySelectorAll("*")) {
          const own = [...node.childNodes]
            .filter((n) => n.nodeType === 3)
            .map((n) => n.textContent)
            .join("")
            .replace(/\s+/g, " ")
            .trim();
          if (!own || node.closest("[aria-hidden=true], svg")) continue;
          // The words' own box, not the element's: a button's padding, a
          // paragraph's max-width or an icon beside the words would
          // otherwise read as a difference.
          const boxes = [...node.childNodes]
            .filter((n) => n.nodeType === 3 && n.textContent.trim())
            .map((n) => {
              const range = document.createRange();
              range.selectNodeContents(n);
              return range.getBoundingClientRect();
            })
            .filter((b) => b.width && b.height);
          if (!boxes.length) continue;
          const t = {
            left: Math.min(...boxes.map((b) => b.left)),
            top: Math.min(...boxes.map((b) => b.top)),
            width:
              Math.max(...boxes.map((b) => b.right)) -
              Math.min(...boxes.map((b) => b.left)),
            height: 1,
          };
          if (!t.width || !t.height) continue;
          const cs = getComputedStyle(node);
          text.push({
            text: own.slice(0, 40),
            x: Math.round(t.left - r.left),
            y: Math.round(t.top - r.top),
            w: Math.round(t.width),
            size: parseFloat(cs.fontSize),
            weight: cs.fontWeight,
            family: cs.fontFamily.split(",")[0].replace(/["']/g, "").trim(),
            color: cs.color,
            tracking: cs.letterSpacing,
          });
        }
        return {
          top: Math.round(r.top + window.scrollY),
          height: Math.round(r.height),
          heading: (h?.textContent ?? "")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 48),
          text,
        };
      })
      .filter((b) => b.height > 40);
  }, selector);
  await page.close();
  return { shot, boxes };
}

let browser;
try {
  browser = await chromium.launch();
} catch (error) {
  console.error(
    `board:compare: no browser (${error.message}). Run \`npx playwright install chromium\`.`,
  );
  process.exit(2);
}
const board = await capture(browser, boardUrl, "section");
const build = await capture(browser, buildUrl, "main > section");
await browser.close();

const crop = async (cap, box) => {
  const meta = await sharp(cap.shot).metadata();
  const top = Math.max(0, box.top);
  const height = Math.max(1, Math.min(box.height, meta.height - top));
  return sharp(cap.shot)
    .extract({ left: 0, top, width: meta.width, height })
    .resize({ width: 720 })
    .png()
    .toBuffer();
};

const pairs = Math.max(board.boxes.length, build.boxes.length);
const sheets = [];
console.log(`\nboard:compare at ${width}px — board left, build right\n`);
console.log(
  "  #  board section                                     build section                                     heights",
);
for (let i = 0; i < pairs; i++) {
  const a = board.boxes[i];
  const b = build.boxes[i];
  const left = a ? await crop(board, a) : null;
  const right = b ? await crop(build, b) : null;
  const lh = left ? (await sharp(left).metadata()).height : 60;
  const rh = right ? (await sharp(right).metadata()).height : 60;
  const h = Math.max(lh, rh);
  const tile = await sharp({
    create: { width: 1460, height: h, channels: 3, background: "#ff00ff" },
  })
    .composite([
      ...(left ? [{ input: left, left: 0, top: 0 }] : []),
      ...(right ? [{ input: right, left: 740, top: 0 }] : []),
    ])
    .png()
    .toBuffer();
  const file = path.join(OUT, `${String(i + 1).padStart(2, "0")}.png`);
  await sharp(tile).toFile(file);
  sheets.push({ input: tile, height: h });
  const col = (box) =>
    box ? (box.heading || "(no heading)").padEnd(48) : "— missing —".padEnd(48);
  console.log(
    `  ${String(i + 1).padStart(2)} ${col(a)}  ${col(b)}  ${a?.height ?? "—"} / ${b?.height ?? "—"}`,
  );
}

/* The text check: every piece of text on the board, found by its words in
   the matching build section, and every difference in where it sits and
   how it is set. The sheets show what a section looks like; this lists the
   numbers a glance misses (a 48px heading where the board has 56, body
   copy a size up, an eyebrow in the wrong ink). */
const rgb = (c) => {
  const m = c.match(/color\(srgb ([\d.]+) ([\d.]+) ([\d.]+)/);
  if (m) return m.slice(1, 4).map((v) => Math.round(Number(v) * 255));
  return (c.match(/[\d.]+/g) ?? []).slice(0, 3).map(Number);
};
const sameColor = (a, b) => {
  const [p, q] = [rgb(a), rgb(b)];
  return (
    p.length === 3 &&
    q.length === 3 &&
    p.every((v, i) => Math.abs(v - q[i]) <= 16)
  );
};
const family = (f) => f.toLowerCase().replace(/-[0-9a-f]+$/, "");
const tracking = (t) => (t === "normal" ? 0 : parseFloat(t));
const key = (t) =>
  t
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "")
    .slice(0, 16);
const report = [];
let differences = 0;
for (let i = 0; i < Math.min(board.boxes.length, build.boxes.length); i++) {
  const pool = new Map();
  for (const row of build.boxes[i].text) {
    const k = key(row.text);
    if (!pool.has(k)) pool.set(k, []);
    pool.get(k).push(row);
  }
  const lines = [];
  for (const a of board.boxes[i].text) {
    const b = pool.get(key(a.text))?.shift();
    if (!b) {
      lines.push(`not in the build: "${a.text}"`);
      continue;
    }
    const d = [];
    for (const k of ["x", "y", "w"])
      if (Math.abs(a[k] - b[k]) > 6) d.push(`${k} ${a[k]}→${b[k]}`);
    if (Math.abs(a.size - b.size) > 0.5) d.push(`size ${a.size}→${b.size}px`);
    if (a.weight !== b.weight) d.push(`weight ${a.weight}→${b.weight}`);
    if (family(a.family) !== family(b.family))
      d.push(`font ${a.family}→${b.family}`);
    if (!sameColor(a.color, b.color)) d.push(`colour ${a.color}→${b.color}`);
    if (Math.abs(tracking(a.tracking) - tracking(b.tracking)) > 0.2)
      d.push(`tracking ${a.tracking}→${b.tracking}`);
    if (d.length) lines.push(`"${a.text}": ${d.join(" · ")}`);
  }
  for (const rows of pool.values())
    for (const b of rows) lines.push(`only in the build: "${b.text}"`);
  differences += lines.length;
  report.push(
    `#${i + 1} ${board.boxes[i].heading || "(no heading)"}: ${lines.length ? `${lines.length} differences` : "matches"}`,
    ...lines.map((l) => `    ${l}`),
  );
}
fs.writeFileSync(path.join(OUT, "text.txt"), report.join("\n") + "\n");
console.log(
  `\nText check: ${differences} differences in position (over 6px), size, weight, font, colour or tracking.`,
);
for (const line of report.filter((l) => l.startsWith("#")))
  console.log(`  ${line}`);
console.log(
  `  Every one is listed in ${path.relative(process.cwd(), OUT)}/text.txt: fix it, or say why it stays (a real review in place of placeholder words, copy Casey changed).`,
);

const total = sheets.reduce((sum, s) => sum + s.height + 20, 0);
let y = 0;
await sharp({
  create: {
    width: 1460,
    height: Math.max(total, 1),
    channels: 3,
    background: "#ffffff",
  },
})
  .composite(
    sheets.map((s) => {
      const placed = { input: s.input, left: 0, top: y };
      y += s.height + 20;
      return placed;
    }),
  )
  .png()
  .toFile(path.join(OUT, "sheet.png"));

console.log(
  `\nSide-by-side sheets: ${path.relative(process.cwd(), OUT)}/ (sheet.png is all of them)`,
);
if (board.boxes.length !== build.boxes.length) {
  console.log(
    `\n✗ The board has ${board.boxes.length} sections and the build ${build.boxes.length}: a section was added, dropped or merged.`,
  );
  process.exit(1);
}
console.log(
  "\nSame number of sections. Now read the sheets: every section must match the board.",
);
