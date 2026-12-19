---
name: build-from-design
description: How to build pages from an approved design (an Artifact design canvas, boards, a mockup) so the build matches it the first time, and how to make Casey's later changes without side effects. Load BEFORE building any page of a client site or a demo from a design, before reporting a build as ready, and before acting on any change request to a built page (move, restyle, add a card, add an animation). Covers saving the board in the repo, porting the scale and sections, `npm run board:compare`, the width, heading and contrast checks, the site's pattern list, and the change rules.
---

# Build from the design, then change only what's asked

The approved design is the source of truth. The starter's building blocks
(Heading, Text, Button, Visual, Section, Layout, Grid, tokens, forms, the
map, SEO) are always used underneath it; the starter's sections are not the
design. This skill is the procedure for every site that has a design, a
client site as much as a demo. The `demo` skill adds the demo-only steps on
top (demo.json, the demos repo).

**Why it exists.** Supreme Painting (Dec 2026, a client site) was built
from an approved canvas in under an hour and handed over without ever being
compared to it. The board was never saved in the repo and
`npm run board:compare` never ran, because these steps lived only in the
demo skill. Casey then spent two days on corrections: heading sizes, a
serif rendering in fake bold, spacing under headings, the CTA's size and
copy, a review slider that changed height, 3 and 4 line headings, step
titles smaller than their text, red labels unreadable on navy. Then the
revisions added their own: moving a section also changed its background,
and a new arrow style replaced the one the site already used. Every one of
those is a check below or a change rule below.

## Before building: what to have in hand

Ask Casey for anything missing, once, as one list. Build with what you
have meanwhile; anything unknown becomes a question, never a guess in the
copy.

- **The approved design**, every board, and which pages have none.
- **The client's facts** from the intake: services, warranties, financing,
  hours, how a customer books (on the Supreme build the copy promised
  online booking the business doesn't offer), job timing, memberships and
  awards. No offering, guarantee or membership goes on the site unless the
  intake or the client's own site states it.
- **Photos as full-size originals** in one folder, with AI-made and stock
  files labelled. Never build from screenshots or the `-WxH` WordPress
  thumbnails: Supreme's first build used 812px copies and every photo
  looked blurry. If only a small copy exists, say so and offer a faithful
  upscale (Magnific, most faithful setting, no face changes).
- **Video picks**, if any, and whether they have sound (sound means click
  to play).

## The procedure

1. **Save the board in the repo** as static pages: `design/board/<page>.html`
   (a demo uses `demo/board/`), the canvas's markup with its images pointing
   at local copies. It stays in the repo for every later revision.
2. **Draw the board with the starter's tokens and container** when you are
   the one drawing it, so its CSS maps onto tokens one for one.
3. **Port the board's scale into the look first**, before any section. Read
   the board's numbers and set them as the look's tokens in
   `src/styles/variables/looks.css`:
   - section spacing (`--section-space-main`)
   - the heading sizes, weights and line height (`--h2-min`/`-max`,
     `--h2-line-height`, `--h3-*`). Check the weight against the font files
     actually loaded: a weight that isn't loaded renders as fake bold.
   - body and intro sizes (`--text-regular-*`, `--text-large-*`)
   - the eyebrow: `--eyebrow-color`, `--eyebrow-tracking`, and the mark's
     `--eyebrow-rule-width`/`-height`/`--eyebrow-mark-gap`
   - the buttons: `--button-border-width`, `--button-primary-shadow`, the
     secondary's border colour

   On a welder demo every section was "ported" and still read off. The
   cause was the scale: 48px headings where the board had 56, body text
   18 to 20px where it had 16 to 17, eyebrows in full ink where it had
   muted grey, and tighter section spacing.

4. **Write the board-to-build map** in `design/brief.md` (`demo/brief.md`
   on a demo): one row per board section, saying how it will be built.
   - Name an existing section only when it renders that section as drawn:
     the same layout, the same parts, the same order, the same surfaces.
     "Close enough" is a different design, so it isn't a match.
   - Anything else is built to the board from the building blocks as the
     site's own section (props, no business facts, co-located CSS).
   - Starter sections are copy-and-own: a close one is copied into the site
     as its own file and restyled to the board, never used as-is because it
     exists.
5. **Port each section.**
   - Open the board's markup and copy that section's structure and CSS into
     a section file (`src/components/sections/<Name>.astro`).
   - Replace raw tags with the building blocks: headings with Heading,
     paragraphs with Text, buttons with Button, photos with Visual.
   - Replace hard-coded values with tokens.
   - Change nothing else. Keep every motif as drawn: seams, stamps, ring
     marks, frames, shadows, arrows, +/− marks, notes, rules.
   - Copy the text from the markup, not from memory: headings, buttons,
     labels, icons, `alt` texts and button order. The coatings demo dropped
     a download arrow, spec rows and link styling that the markup had.
   - Override the building blocks' own defaults where the board differs.
     Each of these drifted on a demo:
     - Tab fades and thins the rows that aren't picked.
     - Heading balances its lines and caps them at 30ch (pass
       `balance={false}` and `maxWidth`).
     - Text has an inline 60ch max-width (pass `maxWidth`).
     - `muted` is 75% opacity, not the board's grey (set the colour).
   - Interactive parts keep one size while they change: a review rotator,
     tabs or a slider must not change the section's height between items
     (Supreme's review slider jumped with each quote).
6. **One pattern, one build.** When the same pattern appears on several
   boards (a steps band, before/after pairs, a card with an arrow), build it
   once and use it everywhere. Supreme's homepage steps used one font and
   the service pages' steps another, and Casey caught it.
7. **Pages the board didn't draw** (service, contact, reviews, About) reuse
   the board's ported sections and surfaces, never the starter's templates
   or their stacked default sections. When a template's layout fights the
   design (a tall photo beside a short paragraph), compose the page instead.
8. **Write the site's pattern list** in `design/patterns.md`: one line per
   recurring piece and how it looks on this site, for example "link arrow:
   plain stroke ↗, turns → on hover, no filled circle", "linked photo
   cards: photo zooms to 1.06 on hover", "steps: serif title with the
   number on the same line", "before/after: drag slider". Every later
   change reads it first (see the change rules).

## The check, before Casey sees anything

A difference from the board is a bug, never a judgement call.

1. **Compare each page with its board:**
   `npm run board:compare -- design/board/home.html http://localhost:4321/`.
   It renders both at 1440, cuts them into their sections in order and
   writes side-by-side sheets (board left, build right) to
   `.board-compare/`. It fails when a section was added, dropped or merged.
   It then checks the text: every piece of text on the board, found by its
   words in the matching build section, with each difference in position,
   size, weight, font, colour or tracking (`.board-compare/text.txt`). Fix
   every line, or say why it stays: a real review in place of the board's
   placeholder words, or copy Casey changed after approving the board.
2. **Run the design linter** on the home page and one page of each
   template (`npm run design:lint -- <url> <url> …`). It checks 320 to 1920
   wide for contrast, focus rings, wrapping buttons, thin sections and
   cramped heads. Fix every `FAIL`; fix or dismiss each `REFLEX` with a
   reason.
3. **Run the width, heading-line and contrast checks** in
   [references/width-check.md](references/width-check.md) on every page:
   the layout pass at eight widths, no heading on three lines at 1440, and
   every accent readable on its band, including small eyebrows and rules
   the linter can miss.
4. **Look at full-page screenshots** at 1440, 768, 480 and 390 for crops,
   phone numbers wrapping, text over faces, uneven or missing gaps, cramped
   tiles, labels colliding on a map, and photos that look soft.
5. **A fresh reviewer** (a subagent that did not build the page) gets the
   sheets, the board screenshots and the build screenshots, and marks
   every section "matches" or lists the differences. It never edits. Fix
   every difference, run the checks again, and start a **new** reviewer:
   the last one has seen the old build. Then run the design review in
   `.claude/skills/demo/references/review-prompt.md` the same way, on a
   client site as on a demo.
6. **Clickable things look clickable:** every linked card or photo has a
   hover cue (the site's pattern from `design/patterns.md`), behind
   `@media (hover: hover)`.

Only then report, with the preview link and what still differs and why.

## Changing a built page: the change rules

Casey's change requests are exact. Most of the corrections on Supreme were
side effects of a change he asked for.

- **Do what was asked and nothing more.** If the change seems to need a
  second change (a moved section now sits next to one of the same colour),
  make the asked change and mention the side issue in one line; don't fix
  it unasked. On Supreme, moving the video section also put it on navy "so
  it stands apart", and Casey had to ask for the original background back.
- **A move is only a move.** A section keeps its background, theme,
  padding, animation and props when its position changes.
- **Reuse the site's own pattern.** Before adding a card, arrow, button,
  badge, steps or before/after, read `design/patterns.md` and the pages
  that already have one, and use the same class. Never introduce a second
  style of something the site already has. On Supreme, the gallery already
  had the plain ↗ arrow, and the new homepage cards got a filled-circle
  arrow instead; Casey had to ask twice.
- **When Casey sets a look rule, record it** in `design/patterns.md` (and
  project memory) in the same turn, so it holds on the next change.
- **Brand framing is Casey's.** Don't add a new label, overlay or button to
  an existing photo or section (Supreme got a "Meet Dalton" button on the
  family photo; Casey wanted the company, not the owner, and the photo left
  alone). Propose it in one line instead.
- **After a change, re-run board:compare and the checks on the pages it
  touched**, and compare against the previous build too: nothing outside
  the request may have moved.

## Casey's standing rules for every site

Most of a site's look comes from its design, so this list stays short on
purpose. Don't add a default here because one site wanted it.

- **Visible breadcrumbs only on nested pages:** service pages under a
  services hub, blog posts and categories, project pages, town pages under
  the areas hub. Never on top-level pages (reviews, FAQ, About, contact, a
  guide): they take up room for nothing (Casey, Supreme Painting). The
  BreadcrumbList schema stays on every page either way.
- **Maps in colour.** The service map's streets show their own colours,
  toned down a little (`ServiceMap`'s default `--map-tile-filter`), never
  greyscale unless the design draws it that way.
- **A pill nav opens its mobile menu as a separate tray** below the bar,
  and the bar keeps its exact shape. The tray tokens are in
  `src/styles/variables/nav.css` ("MOBILE MENU"). Check the open menu at
  phone and iPad widths, portrait and landscape.

## Animation

- Use the starter's GSAP keyword attributes (`data-fade-in`,
  `data-fade-up`, `data-stagger`, `data-duration`, `data-distance`), never
  a new site-wide reveal script.
- Sparingly, chosen per section: some sections fade in, some fade up, many
  get none. Animating everything looks cheap (Casey, Supreme).
- Never animate a hero's text or image on load: it looks broken and it
  costs LCP. A slow background drift on the home hero is the one exception,
  and only when Casey asks for it.
- Reduced motion turns it all off.

## Show, then build

Before any board goes to Casey for approval, a fresh subagent reviews it
with [references/board-review-prompt.md](references/board-review-prompt.md)
and you fix what it finds, until a reviewer says `ship`. You drew it, so
you never review it.

For a visual call (hero treatment, a background, a map style, mascot or
photo), send two or three quick mockups or screenshots first and build the
one Casey picks.
