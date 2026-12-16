# Width and heading checks

Run these on the production build (`npm run build`, then `npx wrangler dev`),
not the dev server. Scroll the whole page first so the scroll animations
fire. Run them in the browser with Playwright's `page.evaluate`.

## 1. Layout pass, at 320, 390, 480, 600, 768, 1024, 1200 and 1440

It must report nothing but `u-sr-only` labels. `HSCROLL` is sideways
scroll, `TOUCH` is two cards with no gap, `CLIP` is text cut off by its
box, `TALLPHOTO` is a photo far taller than the text beside it.

```js
  // In the browser (Playwright evaluate), after scrolling the page:
  // sideways scroll, cards that touch, and text clipped by its box.
  () => {
    const out = [],
      doc = document.documentElement;
    if (doc.scrollWidth > doc.clientWidth + 1) out.push("HSCROLL");
    const cards = [
      ...document.querySelectorAll('main [class*="_card"], main article'),
    ]
      .filter((e) => e.offsetParent && e.getBoundingClientRect().height > 40)
      .map((e) => ({ e, r: e.getBoundingClientRect() }));
    for (const a of cards)
      for (const b of cards) {
        if (a === b || a.e.contains(b.e) || b.e.contains(a.e)) continue;
        const across =
          Math.min(a.r.right, b.r.right) - Math.max(a.r.left, b.r.left) > 20;
        const gap = b.r.top - a.r.bottom;
        if (across && gap > -2 && gap < 3)
          out.push("TOUCH " + a.e.className.split(" ")[0]);
      }
    for (const e of document.querySelectorAll(
      "main h1, main h2, main h3, main p, main a, main span, main button, main li",
    ))
      if (
        e.offsetParent &&
        !e.children.length &&
        e.scrollWidth > e.clientWidth + 2 &&
        getComputedStyle(e).overflow !== "visible"
      )
        out.push("CLIP " + e.textContent.trim().slice(0, 25));
    // A photo towering over the text beside it (a thin section): an
    // image 1.6x taller than the text block that shares its row.
    for (const img of document.querySelectorAll("main img")) {
      const r = img.getBoundingClientRect();
      if (!img.offsetParent || r.height < 360) continue;
      const sec = img.closest("section");
      if (!sec) continue;
      const text = [...sec.querySelectorAll("h1, h2, h3, p, li")].filter(
        (t) => {
          const b = t.getBoundingClientRect();
          const beside = b.right < r.left || b.left > r.right;
          return (
            t.offsetParent && beside && b.bottom > r.top && b.top < r.bottom
          );
        },
      );
      if (!text.length) continue;
      const top = Math.min(...text.map((t) => t.getBoundingClientRect().top));
      const bottom = Math.max(
        ...text.map((t) => t.getBoundingClientRect().bottom),
      );
      if (r.height > (bottom - top) * 1.6)
        out.push("TALLPHOTO " + (img.alt || "").slice(0, 25));
    }
    return [...new Set(out)];
  };
  ```

## 2. Heading lines, at 1440

No page heading runs to three lines or more on desktop (Casey, Supreme
Painting, Dec 2026: he caught 3 and 4 line headings on five pages). Widen
the heading's `maxWidth` first. Step the size down only when widening
can't fix it, and then for the look, not one page.

```js
() =>
  [...document.querySelectorAll("main h1, main h2")]
    .filter((h) => h.offsetParent)
    .map((h) => {
      const lh = parseFloat(getComputedStyle(h).lineHeight);
      return { text: h.textContent.trim().slice(0, 40), lines: Math.round(h.getBoundingClientRect().height / lh) };
    })
    .filter((h) => h.lines >= 3);
```

## 3. Contrast of accents on dark bands

Eyebrows, numbers, rules and labels on a dark band are where a brand red
or blue goes unreadable (Supreme Painting: red step labels and rules on
navy). Every text colour must reach 4.5:1 against its band (3:1 for text
24px and up, and for rules and icons). When an accent fails, it goes
white or the band's text colour on that band, everywhere the band is used.

```js
() => {
  const rgb = (c) => (c.match(/[\d.]+/g) || []).slice(0, 3).map(Number);
  const lum = ([r, g, b]) => {
    const f = (v) => ((v /= 255) <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4);
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  const bgOf = (el) => {
    for (let n = el; n; n = n.parentElement) {
      const c = getComputedStyle(n).backgroundColor;
      if (!/rgba\(.*, 0\)|transparent/.test(c)) return c;
    }
    return "rgb(255,255,255)";
  };
  const out = [];
  for (const el of document.querySelectorAll("main *")) {
    if (!el.offsetParent || ![...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim())) continue;
    const cs = getComputedStyle(el);
    const a = lum(rgb(cs.color)), b = lum(rgb(bgOf(el)));
    const ratio = (Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05);
    const need = parseFloat(cs.fontSize) >= 24 ? 3 : 4.5;
    if (ratio < need) out.push(`${ratio.toFixed(1)}:1 ${el.textContent.trim().slice(0, 30)}`);
  }
  return [...new Set(out)];
};
```

Photos behind text (heroes with an overlay) aren't measured here: check
those by eye on the screenshots.
