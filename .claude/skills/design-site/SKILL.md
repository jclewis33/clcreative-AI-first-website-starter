---
name: design-site
description: Design a client site (or a demo) from nothing to an approved design, before any build. Use when Casey starts a new site or page from this starter, says "design the site", "design the home page", "let's do the design for [client]", "make the board", or asks for copy plus design for a site, on a client site as much as a demo. Runs research, the copy deck with a fresh copy reviewer, art direction, the board drawn from his references or the Mobbin "Trade Site References" collection, a fresh board reviewer, then one approval. Hands off to `build-from-design` for the build.
---

# Design the site: research → copy → art direction → board → approval

This is the front half of every site built from this starter. The back
half (building the approved board, the checks, Casey's changes) is the
`build-from-design` skill. A demo runs this too, inside the `demo` skill.

**Why it exists** (Casey, Dec 2026): the design know-how (the quality bar,
art direction, the layout playbook, the themes, the AI-look tells) lived
only in the `demo` skill, so a client site like Moore Flow Plumbing
started its design from nothing and took many rounds of back-and-forth.

The design material stays where it is, in `.claude/skills/demo/`, and is
read from there. Read these once per site:

- `demo` SKILL.md: "The quality bar: a designed site, not a filled-in
  template", "The design bar for every section, not just the hero",
  "Composing the home page", "The voice, in short", "Copy rules learned
  on real demos" and "The four questions every page answers". The rules
  are the same on a client site; skip only what is about demo.json, the
  demos repo and the prospect.
- `.claude/skills/demo/references/layout-playbook.md`
- `.claude/skills/demo/references/design-tells.md`
- `.claude/skills/demo/references/themes/README.md` (shortlist two or
  three, open their pictures)

Files on a client site live in `design/` (`design/brief.md`,
`design/copy.md`, `design/board/<page>.html`); on a demo, in `demo/`.

## One agent makes, a different agent checks

You write the copy and draw the board. You never review either. A fresh
subagent reviews each, with paths and rules and never your opinion; you
fix every finding and a **new** reviewer looks again, until one says
`ship`. Nothing goes to Casey before that.

## The steps

1. **Research** the business: their site (save its text), Google Business
   Profile (categories, services, review topics), every written review,
   their photos (site, Facebook, Google), logo and brand colour, and the
   client's intake if there is one. On a client site, ask Casey once, as
   one list, for anything missing (photos, licence number, service area),
   and carry on meanwhile.
2. **Copy deck** in `design/copy.md`, with the
   `cl-creative-storybrand-copywriter` skill, page by page: home, each
   service, about, contact, reviews, area pages. The design is built
   around the words. Every line traceable to the research; the four
   questions on every page.
3. **Copy review:** a fresh subagent with
   `.claude/skills/cl-creative-storybrand-copywriter/references/copy-review-prompt.md`.
   Fix, re-review with a new subagent, until `ship`.
4. **References,** the five sources in CLAUDE.md's "Design references":
   Casey's own first; a theme for the look (shortlist two or three, open
   their pictures); section layouts from the Mobbin collection "Trade
   Site References" (`mcp__Mobbin__list_collections`, then
   `mcp__Mobbin__get_collection_contents`; look at the images) and from
   his Figma "Landing Page Section Inspo File" (open only the pages for
   the sections being drawn), and, for more ways to arrange a section
   when those don't fit, the wireframe pages of the starter's Figma file
   (structure only, never the look). Take section patterns, never a whole site.
   If Mobbin or Figma isn't connected, say so and use the rest.
5. **Art direction** in `design/brief.md`: who buys and the feel in three
   words, the direction source (a theme, his reference, or the business
   itself), display font, palette from their logo or truck, one signature
   motif, the local hook, the signature interactive (only from real
   material), and the `## Picks` block (format in the demo skill's "1. Art
   direction"). For a visual call, show Casey two or three hero
   directions first unless he said to just go.
6. **Board:** draw the whole home page on an Artifact design canvas, every
   section to the design bar, not just the hero, with the real copy from
   the deck and their real photos. Draw it to the starter: its container,
   type scale, section padding, gaps and `--radius-main`. Under each
   section, name the reference it drew from and the building blocks or
   section it will be built from. Then the service page and any other
   template page that differs.
7. **Board review:** a fresh subagent with
   `.claude/skills/build-from-design/references/board-review-prompt.md`.
   Fix, re-review with a new subagent, until `ship`.
8. **One approval:** the board and the copy deck to Casey together, with
   anything still unknown as a short list of questions. His changes are
   made with the change rules in `build-from-design` (do only what was
   asked).
9. **Hand off:** save the approved boards in `design/board/` and load
   `build-from-design` to build.

## What Casey keeps flagging (check before showing him anything)

- Tag chips, pills, icons in boxes, plain white outlined cards: AI-ish.
- Invented sections (customer "situations", stats, scenarios) and helper
  notes on the page.
- Copy about the owner instead of the business; claims that stretch the
  source; lines any competitor could use.
- A design that carries in the hero and falls back to plain starter
  sections below it.
