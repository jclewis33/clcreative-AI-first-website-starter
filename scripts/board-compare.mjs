#!/usr/bin/env node
/**
 * board:compare — the approved design board beside the built page, section
 * by section, so drift from the design is seen before anyone else sees it.
 *
 *   npm run board:compare -- demo/board/home.html http://localhost:4321/
 *   npm run board:compare -- demo/board/home.html http://localhost:4321/ --width 1440
 *
 * Both are rendered at the same width (default 1440) and cut into their
 * top-level sections in order (the board: every `section` that isn't
 * inside another; the build: every `main > section`). For each pair it
 * writes a side-by-side image (board left, build right) to
 * .board-compare/<n>.png and an overview sheet, and prints a table of the
 * pairs with each one's first heading and height.
 *
 * It is a gate, not a score: the demo skill's check-and-fix loop has the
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
        return {
          top: Math.round(r.top + window.scrollY),
          height: Math.round(r.height),
          heading: (h?.textContent ?? "")
            .replace(/\s+/g, " ")
            .trim()
            .slice(0, 48),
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
