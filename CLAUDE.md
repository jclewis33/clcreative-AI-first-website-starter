# Astro Starter — Conventions

This project uses a structured class-naming and component system. This file
holds the rules that must always be in context; the deep reference material
lives in **skills** — load them, don't guess.

> **What the components are for: ease, never the design.** They exist so
> the details are done once:
>
> - margins, gaps, heading and paragraph sizes change in one place and
>   match everywhere
> - interactive pieces (tabs, sliders, pop-ups, accordions, forms) are
>   built once with accessibility done right, so they never need rechecking
>
> They are not a catalog of designs to assemble a page from. A page's
> design comes from its design (a board, a mockup, the brief), and the
> components are restyled to match it: change a section's layout,
> surfaces, spacing and order freely, keep the building blocks (Heading,
> Text, Button, Visual, Section, Layout, Grid, tokens) underneath. When a
> component's default look and the design differ, the design wins and the
> component is restyled or the section is built from the building blocks.
> Using sections as they come is how sites end up looking the same, and
> plain.

| Load this skill       | Before                                                                                                                                                                                                                                                                 |
| --------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `component-api`       | Using any component's props (Section, Layout, Heading, Button, Card, Tab, Accordion, forms, …). A lookup for the building blocks and the existing sections, NOT where a page's design starts: a page's sections come from its design board (`build-from-design` skill) |
| `design-site`         | Starting the design of any new site or page from this starter, client site or demo: research, the copy deck and its reviewer, art direction, the board from the design references and its reviewer, up to his approval                                                 |
| `build-from-design`   | Building any page from an approved design (canvas, boards, mockup) on a client site or a demo, reporting a build as ready, and before acting on ANY change request to a built page (move, restyle, add a card, arrow or animation)                                     |
| `content-files`       | Adding or editing any content under `src/content/` (blog posts, case studies, projects, gallery, testimonials, authors, CTAs), a content build error, or wiring a content type into the Files source                                                                   |
| `styling-reference`   | Styling beyond applying existing utilities: tokens/variables, theming and `data-theme-invert`, the responsive flag system, the full utility list, text rhythm/margin-trim mechanisms, image/SVG rules                                                                  |
| `sanity-and-preview`  | Only with the Sanity add-on installed (`npm run addon:sanity`; the skill ships with it — in the starter repo read `addons/sanity/files/.claude/skills/sanity-and-preview/SKILL.md`): queries, TypeGen, Studio, draft preview, rebuild webhook                          |
| `seo-discoverability` | JSON-LD / structured data, per-page SEO, llms.txt — and ALWAYS when adding a new static page (manual `PAGES` registry step)                                                                                                                                            |
| `setup`               | Setting up a fork as a new project                                                                                                                                                                                                                                     |
| `demo`                | Building, updating or cleaning up a prospect demo (`npm run demo`, presets/, the private demos repo) — one-time setup in [docs/demo-mode.md](docs/demo-mode.md)                                                                                                        |

Other docs: [docs/new-project-checklist.md](docs/new-project-checklist.md)
(per-fork dashboard setup), [docs/handing-off.md](docs/handing-off.md)
(handing a finished site to a client), [docs/brand-color-guide.md](docs/brand-color-guide.md),
[docs/responsive-columns.md](docs/responsive-columns.md),
[docs/editing-content.md](docs/editing-content.md) (the client-facing
content-editing guide; keep it in step with the `content-files` skill),
[docs/pr-review.md](docs/pr-review.md) (the automated PR checks and how to
review a PR).

> **Forking this repo for a new project?** Start with the checklist above —
> most of a rebrand is config (`src/config/site.ts`, `site.shared.mjs`,
> `src/data/site-structure.ts`, brand color, logo), not find-and-replace.

---

## One agent makes, a different agent checks

Copy and design are each made by one agent and checked by another, never
both (Casey, Dec 2026: self-review graded itself kindly, so AI-sounding
copy and plain layouts reached him and he sent them back by hand).

- **Copy:** the main session writes with `cl-creative-storybrand-copywriter`.
  A fresh subagent reviews with
  `.claude/skills/cl-creative-storybrand-copywriter/references/copy-review-prompt.md`.
- **Design board:** the main session draws it. A fresh subagent reviews
  it with `.claude/skills/build-from-design/references/board-review-prompt.md`
  before Casey sees it.
- **Build:** the main session builds. A fresh subagent compares it to the
  board (`build-from-design`, "Before reporting") and reviews it with
  `.claude/skills/demo/references/review-prompt.md`.
- The checker gets paths and rules, never the maker's opinion or reasons,
  and never edits. The maker fixes every finding, then a **new** checker
  runs. Done means a checker's first word is `ship`.

**Design references, before the first board.** Five sources, each with
its own job, in this order:

1. **Casey's own inspiration** (sites, screenshots, a past site he names,
   or a Mobbin collection he asks to have made for the project) comes
   first and wins on the look: when he gives it, it sets the fonts,
   palette, surfaces and feel, over any theme.
2. **The 50 themes** (`.claude/skills/demo/references/themes/`): where the
   look starts when he gives none, or fills what his doesn't cover.
   Shortlist two or three by the business's trade and feel, open their
   pictures, pick one and say why in the brief. The accent stays the
   client's brand colour. Never a layout.
3. **Layouts: the starter's Figma file, the master layout reference**
   (https://www.figma.com/design/YrFM4ft1SPWzDo3DEdfNZQ/CL-Creative-AI-First-Website-Starter):
   its "Marketing components" pages (Hero Headers, Features, Gallery,
   Testimonials, Timelines, Stats, Comparisons, Portfolio, CTA, FAQ,
   Contact…) and "Page templates" (Home, About, Contact…). Use it to pick
   each section's layout, and to check it: when a section's content
   doesn't work in the layout drawn (too long, too few items, no
   photos), find the layout in this file that fits instead of forcing
   it. Grey wireframes: structure only, never the look.
4. **Finished layouts: Casey's Figma "Landing Page Section Inspo File"**
   (https://www.figma.com/design/TFVLjXMy5nzPM5CN4KGLkn/Landing-Page-Section-Inspo-File):
   what those layouts look like built out with real content, about 700
   sections in one page per type (Hero, Trust Bar / Logos /
   Testimonial, CTA, Problem, Solution / How it Works, Features &
   Benefits, Testimonial & Reviews, Content, FAQ, Pricing, Comparison,
   Contact). The bar for finish. Open only the page for the section being
   drawn (Figma `get_metadata` on that page, then `get_screenshot` of a
   few frames).
5. **Extra inspiration, last: the Mobbin collection "Trade Site
   References"** (`mcp__Mobbin__get_collection_contents`), a small,
   specific set. Look there only when 1 to 4 turn up nothing for a
   section.

Take section patterns, never a whole site. Under each board section,
name the theme and the section reference it drew from.

## Changing a built page (the rules that bite)

Casey's change requests are exact; most corrections on the Supreme Painting
build were side effects of a change he asked for. Full rules: the
`build-from-design` skill.

- **Do what was asked and nothing more.** If it seems to need a second
  change, make the asked one and mention the other in one line.
- **A move is only a move:** a section keeps its background, theme,
  padding, animation and props when its position changes.
- **Reuse the site's own pattern** (arrow, card, steps, before/after) from
  `design/patterns.md` and the pages that have one. Never add a second
  style of something the site already has.
- **Animations** use the GSAP keyword attributes, sparingly, chosen per
  section, and never on a hero's text or image.
- **Copy states only facts from the client's intake or site:** no
  offering, guarantee, booking method or membership they didn't state.

---

## Class naming system

Three kinds of classes, applied in this order on any element: **custom class
first**, then utilities, then combo classes.

**1. Custom classes** — identify an element's role within a component.

- Underscores between words: `hero_wrap`, `card_title`; compound-word
  prefixes keep hyphens: `case-study_card_title`. Max 3 underscores; deeper
  nesting starts a new subcomponent.
- Format `type_variation_element`; broadest type first:
  `card_testimonial_title`.
- `_wrap` marks the outermost element of a component. Interactive roots
  (`<a>`, `<button>`) and any element containing children with component
  classes also end in `_wrap`.
- Every element gets a custom class (rare exceptions for
  `u-display-contents` slots) — no bare tags with only utilities.
- Name children for **role, not mechanism**: `_layout`/`_list`, never
  `_grid`/`_flex`. Preferred suffixes: `_title` not `_heading`, `_text` not
  `_paragraph`, `_img` not `_image`.

**2. Utility classes** — single-purpose, `u-` prefixed, dashes between words
(`u-text-style-large`, `u-gap-1rem`). Stacked on top of a custom class, never
alone. **Max 4 per element** — more styling belongs in the custom class.
Full utility list: `styling-reference` skill.

**3. Combo classes** — `is-` prefixed modifiers (`is-active`, `is-featured`),
dashes between words, applied on top of a custom class and **always scoped**:
`.card_wrap.is-featured { }`, never bare `.is-featured { }`.

```html
<section class="cta_wrap u-padding-block-large is-dark">
  <div class="cta_layout u-container u-gap-gutter">
    <h2 class="cta_title u-text-style-h2">Heading</h2>
  </div>
</section>
```

## Units & tokens

- **No `px` in authored CSS.** `rem` for lengths, `ch` for text max-widths,
  `em` for anything that should track font size (icon sizes, control
  padding).
- Never hardcode colors, font sizes, radii, or border widths — use the
  variables (`--space-*`, `--radius-*`, `--border-width-main`, theme aliases
  like `--background`/`--text`/`--border`). Components read **semantic theme
  aliases** from `themes.css`, never raw swatches from `colors.css`.
- Fluid tokens are tuned via their `-min`/`-max` companion numbers in
  `variables/foundation.css` — never edit a `clamp()` formula.
- `--_` prefix marks **component-internal** custom properties (set and read
  in one file, free to rename). Never reach for another component's `--_`
  variables — promote to a token if two components need the value.

## File structure (short map)

```
src/
├── assets/           # Images (.avif/.webp preferred), icons/*.svg for <Icon>
├── content/          # Site content as files (one per entry) — see the content-files skill
├── components/       # ui/ · sections/ · form/ · global/ · templates/ · case-study/ · blog/ (+ blog/mdx/)
├── config/           # site.ts (SITE, incl. demo, rating, serviceRadius, quote), site.shared.mjs, logo-paths.ts — import, never hardcode
├── data/             # site-structure.ts (PAGES/NAV_MENU/FOOTER_GROUPS/BANNER); service-area-geo*.json and service-radius.json are generated by `npm run map` — never hand-edit
├── layouts/          # BaseLayout.astro
├── lib/              # content/ (THE content interface — all content comes from @/lib/content; files/ is the default backend), slots.ts, uid.ts, jsonld.ts, toc.ts, …
├── pages/            # Routes; api/** and tools/** are the only SSR routes (the Sanity add-on adds preview/**)
├── scripts/          # animation.js, animate-observer.js, scroll-refresh.js, social-share.js
└── styles/           # A DIRECTORY'S NAME IS ITS CASCADE LAYER
    ├── global.css    # The index — declares the cascade, imports every global sheet
    ├── reset.css · vendor.css · overrides.css
    ├── variables/    # foundation, colors, themes, typography, spacing, layout, nav
    ├── base/         # Element/attribute defaults only
    ├── utilities/    # Every u- class (import order is load-bearing)
    ├── components/   # ONLY component CSS with no single owner (forms.css)
    └── pages/        # Page CSS; imported by the page, opens with @layer pages { }
```

`presets/` (outside `src/`, excluded from tsconfig) holds the prospect-demo
presets `npm run demo` installs: a `demo.json` schema plus composed starter
pages (`presets/local-service/*.astro`) that the script copies into
`src/pages/` on a demo's first run only and never overwrites after. A
demo's pages are designed in `src/pages/`, with copy written in the page.
`SITE.demo` in `src/config/site.ts` is `null` on every real site. Content
lives in three places: business facts in `SITE`, repeated content in
collections (services, regions, reviews, faqs, projects; the site-wide
process steps in `settings.json`), one-off copy in the page files.

`addons/sanity/` (outside `src/`, not built) is the Sanity add-on: an
overlay plus a manifest that `npm run addon:sanity` installs. The CMS seams
it replaces: `src/lib/content/source.ts`, `src/config/cms.mjs`,
`src/config/cms.shared.mjs`, `src/components/global/CmsEditing.astro`,
`src/components/blog/BlogBody.astro`. It also overwrites
`public/_headers`, `scripts/compare-dist.mjs` and
`.github/workflows/ci.yml` (full list: `addons/sanity/README.md`).

## Cascade layers (the two hard rules)

Layer order in `global.css`: `reset, vendor, variables, base, utilities,
components, pages, overrides` — later beats earlier regardless of
specificity. Utilities sit BELOW components **on purpose**.

1. **Never write unlayered CSS.** Component classes go co-located in the
   component's own file as `<style is:global>` wrapped in
   `@layer components { … }` — both attributes load-bearing (`is:global` also
   keeps classes reachable inside `set:html` slot content). Page CSS opens
   with `@layer pages { … }` in-file. Third-party CSS only via `vendor.css`.
   A bare scoped `<style>` block is unlayered and silently outranks the
   whole design system.
2. **A rule that must beat page/component styling goes in `overrides.css`** —
   keep that file small; read its header first.

Full decision table (base vs utilities, shared component CSS, etc.):
`styling-reference` skill.

## Slots: render once

When a component needs to inspect or gate on slot content, capture it ONCE
with `slotContent()` from `@/lib/slots` and emit the string with
`<Fragment set:html={…}>`:

```astro
---
import { slotContent } from "@/lib/slots";
const content = await slotContent(Astro.slots);
---

{
  content && (
    <div class="x_wrap">
      <Fragment set:html={content} />
    </div>
  )
}
```

- **Never render `<slot />` after calling `Astro.slots.render()`** — the
  second render silently drops the hoisted `<script>` of every component
  inside the slot, page-wide (measured: one Slider in a Card footer killed
  both sliders on the page).
- Frontmatter capture is verified safe on the current setup against both
  known failure modes (the script drop above, and an image-service
  `validateOptions` crash on cold start) — checked on dev cold start,
  production build, and (with the Sanity add-on) SSR `/preview` cold
  start. If a `validateOptions` error ever appears on a cold start,
  re-measure before changing anything.
- `Astro.slots.has()` stays fine for cheap "was it passed" checks.
- Section, Card, Carousel, Dropdown, Accordion(Item) already work this way —
  their empty slots emit nothing. `render={false}` still expresses "skip"
  from data at the call site.

## Layout & spacing (the rules that bite)

- **`<Layout>` is the only layout component** — its default slot IS column 1;
  `slot="column2"` for the second. No wrapper divs around loose column
  children (a plain div becomes the grid child and kills alignment/gap).
- **`<body>` is the page shell** — BaseLayout renders SkipLink, Navbar,
  `<main>`, Footer as direct children; never add a wrapper div.
- **Containers space their children.** Section's container is a flex column
  with `gap` (default `--space-8`); Layout columns have `rowGap`. Never add
  `marginBottom` between their direct children — retune the container's gap.
  (`<Layout variant="stack">` is the exception: a plain block using text
  margins.)
- **Section padding:** the default is `main` — write no padding prop at all
  for almost every section. Don't reach for `large` by habit. `page-top` is
  fixed-nav only; this project's nav is **sticky**, so heroes use the normal
  default.
- Grid columns: never bare `1fr` — always `minmax(0, 1fr)`.
- Never put layout (`display: grid` etc.) directly on `u-container` (it's the
  container-query context) — use a child `_layout` element.
- Any element with responsive `display: var(--flex-*, grid)` also needs
  `flex-direction: column` for its collapsed form.
- `grid-column-end: span N`, not absolute end values.
- Prefer the responsive flag variables (`--flex-medium`, `--none-small`,
  `--column-small`, `--center-medium`, `--responsive-*`, …) over `@container`
  for keyword switches — full table in `styling-reference`.
- Text: bottom-margin-only rhythm; don't wrap text elements (`.u-text` IS the
  element); direct parents of text must not be flex; don't repeat the
  layout's alignment on children; `maxWidth` has built-in defaults — don't
  add it reflexively. New centred layout contexts must set
  `--_text-inline-margin: auto` **and** `--_buttons-justify` (mechanisms in
  `styling-reference`).
- Images: every image needs real alt text (never `alt=""`); `height: auto` is
  the base and filling a box is opt-in per pattern; a ratio'd `<Visual>`
  sharing a column with other content needs `<Layout variant="stack">`
  around them.
- Interactions are plain CSS — `:hover`, `:focus-visible`, scoped
  `.is-active`, `[open]` on details, `:has(:checked)`. **Hover styles go
  behind `@media (hover: hover)`.**

## Props & TypeScript

- Props interfaces extend `HTMLAttributes<"tag">` for the rendered element —
  extra DOM attributes are type-checked, spread via `...rest`. **Never add an
  index signature** (`[key: string]: any` re-legalizes every typo).
- **Give prop types a NAME.** Inline unions
  (`variant?: "default" | "background"`) silently lose their editor tooltips
  in intersection-typed components; a named alias (`variant?: VisualVariant`)
  keeps them.
- **Never export a type whose first token is a leading `|` pipe** — it breaks
  `npm run build` (`Unexpected "export"`) while `astro check` stays green.
  Export only what another file imports (`Props`, `PaddingSize`); keep helper
  types unexported.
- **No stray `<` or `>` in frontmatter comments** — one stray angle bracket
  detaches the file's whole Props type at call sites (tooltips gone, invalid
  props stop erroring, no diagnostic). Write comparisons in words. Balanced
  pairs in `@example` blocks are safe.
- Every component has a `docs` prop (destructured, unused) holding its manual
  as JSDoc — hover it in an editor. **`npm run check:hover`** drives the real
  language server and fails if any documented prop loses its tooltip — run it
  after touching any Props interface. Neither hazard is worth reasoning about
  at the keyboard: measure, don't predict.
- Variant-dependent props use a **discriminated union** (Button's link/button
  split, Card's href-only props, Video's custom-ratio) with a widened
  `AllProps` alias for the internal destructure.
- **Prop order** (interface and destructure alike): `docs`, `render`,
  per-instance content, `variant`, variant-only props, occasional settings,
  then `class` and `...rest` last.
- Validate with **DEV `console.warn`, never a throw** — invalid values drop
  to defaults; prefix messages `[ComponentName]`.
- Components that skip themselves: `render` prop (default `true`) plus
  nothing-when-required-prop-missing plus nothing-when-slots-render-empty.

## Working practices

- **Imports:** `@/` alias for anything leaving the current directory;
  same-directory `./` is fine.
- **Formatting:** Prettier owns it — `npm run format` before committing;
  `format:check` gates CI. `Head.astro` and `BaseLayout.astro` are
  `.prettierignore`d (format by hand). So is `src/content/`: clients edit
  content outside a formatting editor, and formatting must never block a
  content deploy.
- **Whitespace:** `compressHTML: true` is pinned in `astro.config.mjs` —
  don't switch to Astro 7's `"jsx"` default. Under JSX rules a Prettier line
  break between an inline element and its neighbour renders as no space
  (measured on the 7.3.2 upgrade: footer copyright, required-field `*`).
- **Merging classes:** always `class:list` (base class first, conditional
  modifiers, caller's `className` last). Merging inline **styles** is
  separate: `mergeStyle(computed, userStyle)` from `@/lib/style` (handles
  string and object styles). A component that sets its own inline `style`
  pulls `style` out of `rest` first — `style={…}` beside `{...rest}` lets
  the caller's style wipe the component's custom properties.
- **Animation/slider dependencies are per-component imports** — no window
  globals, no site-wide library script. GSAP today: `animation.js`
  (dynamically imported behind data-attribute checks), ScrollReveal,
  HowItWorks, StackingPanels, Services (and the dev-only `/style-guide`
  demo). Swiper: Slider, TestimonialShowcase.
  Tab, Accordion, Modal, Marquee, Carousel, Dropdown are pure CSS + small
  hoisted scripts. Layout-changing components dispatch
  `scrolltrigger:refresh` (see `src/scripts/scroll-refresh.js`) instead of
  importing GSAP. Swiper's CSS ships via `vendor.css` only.
- **GSAP data attributes** (`data-fade-in`, `data-fade-up`,
  `data-splittext`, `data-prevent-flicker`, `data-duration`,
  `data-distance`, `data-stagger`) drive scroll-triggered animations —
  attributes, not classes.
- Form inputs never below `1rem` font-size (iOS auto-zoom).
- **Renaming anything? Grep the old name before you finish**
  (`grep -rn "<old-name>" src CLAUDE.md .claude docs`) and sort hits into
  real consumers (update), deliberate historical notes (keep), and stale
  instructions (rewrite — the dangerous ones). Cross-file pairs — a custom
  property set in one file and read in another — have no compiler tying the
  ends together; change both in one commit.
- **Reviews, FAQs and `settings.process`** are read by `src/lib/reviews.ts`
  and `src/lib/faqs.ts` straight from their collections, not through the
  view models in `src/lib/content/types.ts`, and the Sanity add-on does not
  carry them. A new field on one of them is a schema change in
  `src/content.config.ts` plus the reader and the `content-files` skill.
- **A new field on a content view model** (`ProjectCardData`,
  `ProjectDetail`… in `src/lib/content/types.ts`) needs the Sanity add-on
  to carry it too: the map (`addons/sanity/files/src/sanity/lib/map/`),
  the GROQ projection in `queries.ts`, the hand-built fixture shapes in
  `lib/fixtures/index.ts`, and `sanity.types.ts` (the result type AND the
  query-string key). `npm run check:addon` (minutes, needs the network)
  catches a miss; run it before the PR, because CI's add-on job will.
- **Every phone number on the site is a tap-to-call `tel:` link** — nav,
  utility bar, CTAs, footer, FAQ answers, copy. Numbers typed into plain
  text go through `linkPhones()` (`@/lib/phone-links`); a new component
  that shows text with numbers in it must do the same.
- **Site-wide values** (email, phone, URL, brand name, socials) come from
  `SITE` in `src/config/site.ts` — never hardcode. The site
  URL lives in `site.shared.mjs` (the config-context leaf). A content
  add-on keeps its ids in its own `src/config/<name>.shared.mjs`, whose
  `WRANGLER_VARS` export `wrangler.jsonc` mirrors; `npm run check:config`
  (prebuild) validates that and `public/_headers` against
  `src/config/headers.shared.mjs`. Brand color:
  `--color-brand-500` in `colors.css` is canonical; `SITE.brand.color` is its
  literal mirror for email/`<meta theme-color>` — keep in sync.

## Browser support

Baseline widely-available features are the floor. Animation niceties may be
Chromium-first with graceful degradation — `interpolate-size` +
`::details-content` (Accordion, Dropdown) and `field-sizing: content`
(FormTextarea) degrade to instant open / fixed-height with identical
behavior. `details name`, `@starting-style`, `:has()`, container queries are
Baseline and used freely. Verify cross-engine when touching those components.

## New-style checklist

Before writing any new CSS:

- [ ] Does an existing variant or utility already produce this look? New CSS
      is the last resort.
- [ ] Utilities override **one instance**. The moment several utilities have
      to hold together to make a look, that look is a variant (or a custom
      class), not a stack of classes.
- [ ] Repeating the same utility on every instance means the default is
      wrong — fix it at the source (token, prop default, or new prop).
- [ ] Custom classes follow the naming system; the root ends `_wrap`;
      children carry the family prefix; combos are scoped `is-*`.
- [ ] Co-located `<style is:global>` + `@layer components`; no `px`; tokens
      not hardcoded values; hover behind `@media (hover: hover)`.
- [ ] Responsive via the flag variables where they can express it; container
      queries only for what they can't.

## New-component checklist

- [ ] It earns its existence — a new card is a `Card` variant, not a second
      card component.
- [ ] `docs` prop + JSDoc on every prop; named type aliases; prop order
      convention; `render` prop; DEV `console.warn` validation.
- [ ] Slots handled render-once (`slotContent` + `set:html`) when inspected;
      empty slots emit nothing.
- [ ] Class family follows the naming system; CSS co-located and layered.
- [ ] Reduced motion handled; keyboard access checked; `aria-hidden` on
      decorative SVGs.
- [ ] Demo added to `src/pages/components.astro`; `npm run check:hover`
      passes; documented in the `component-api` skill.
- [ ] Portable: copy the component into another page and it works with
      nothing else moved.

## Verification commands

`npm run check` (astro check) · `npm run check:hover` (prop tooltips) ·
`npm run check:config` (wrangler vars and `_headers` ↔ src/config; runs
prebuild) · `npm run check:boundary` (content files read only through
`@/lib/content`; an add-on's rules in `scripts/boundary/`, which the
add-on ships) · `npm run check:content` (content text-helper unit checks,
then bad content must fail `astro sync` naming file and field, and an
emptied folder must leave no deleted entry behind) ·
`npm run check:content-build` (after a build: coming-soon studies, OG/JSON-LD
image URLs, resized local images, TOC anchors) ·
`npm run check:schema -- --dist dist/client` (JSON-LD on the built site) ·
`npm run check:addon-installer` · `npm run check:setup` ·
`npm run check:demo` (the fixture prospect demo, built and checked noindex) ·
`npm run check:addon` (installs the Sanity add-on in a scratch copy and
builds it; needs the network, takes minutes) · `npm run build` · `npm run format:check` ·
`npm run check:links` (after a build: broken internal links/anchors, bad
redirects; known issues in `scripts/check-links.allow.json`) ·
`npm run check:budget` (after a build: page weight vs `scripts/budget.json`) ·
`npm run visual:diff -- --base <dist> --head dist/client` (screenshots two
builds, reports what looks different; needs `npx playwright install chromium`).
A new page that adds weight or a link the checks reject: fix the page, don't
raise the budget or allow-list it without saying why in the PR.

## Anti-patterns

- **Patterns the Stacki visual editor has failed on** (plain Astro is fine
  with both): a multi-line object literal as an attribute (`project={{ … }}`
  across lines — Stacki can't edit the page; hoist it to a frontmatter
  `const`), and the `cond ? ( …markup… ) : ( …markup… )` ternary Reviews.astro
  used (Stacki's rewrite broke the file; prefer separate `cond && (…)` /
  `!cond && (…)` blocks).

- **What Stacki can edit on the canvas** (it reads source, never runs it;
  config lives in `.stacki/` — commit it, only `.stacki/preview/` is
  ignored). Editable: text written in the page (slot text, string props,
  a frontmatter `const`), and images that are an `<img>`/`<Visual>`/
  `<Image>` whose `src` is an asset **imported in the page**. Not
  editable on the canvas: a data member passed down (`image={hero.image}`,
  `heading={home.hero.heading}`), text with HTML in the data (`<strong>`),
  text run through a call (`linkPhones(x)`), arrays rendered with `.map()`
  inside a section component, components nested more than 3 deep, and CSS
  `background-image`/`url()` in a `style`. Collection content is edited in
  Stacki's CMS panel instead. A page meant for a client to edit in Stacki
  composes its sections in the page file with imported images and literal
  props.

- **A slotted element inside a condition** (`{cond && (<div
slot="background">…)}`) — Stacki wraps the condition's contents in a
  `<Fragment>` to mark them, the slot attribute ends up one level down, and
  the slot renders nothing in the editor (backgrounds vanish). Pass the slot
  unconditionally with the condition inside:
  `<Fragment slot="background">{cond && (…)}</Fragment>`. Receiving
  components capture named slots with `slotContent()`, so an empty one
  still renders nothing. `.map()` inside a slotted Fragment is fine.

- Importing a CMS package or `src/sanity` outside the add-on's allow list
  (`scripts/boundary/*.json`, shipped by the add-on) — content, types and
  image helpers come from `@/lib/content`.
- Wiring a CMS by editing `astro.config.mjs`, `BaseLayout.astro` or
  `middleware.ts` — they read the CMS seams (`src/config/cms.mjs`,
  `cms.shared.mjs`, `CmsEditing.astro`); a CMS add-on replaces the seams.
- Reading `src/content` with `getCollection()` in a page or component — content comes from `@/lib/content`; the Files backend in `src/lib/content/files/` is the only reader (`check:boundary` enforces it).
- Unlayered CSS anywhere; third-party CSS imported from a script.
- `display: grid` on `u-container`; bare `1fr` grid columns.
- Rendering `<slot />` after `Astro.slots.render()` — dead client JS.
- A CSS-variable trigger/state indirection for hover/active — style the real
  state.
- Unscoped combo classes; hyphens between component-name words; bare
  elements with only utilities; hardcoded colors/sizes/borders; `px` units.
- `order` in responsive layouts when DOM order + `grid-column-start` works.
- `alt=""` on any image; icon+text flex rows without `u-text-shrink`;
  icons without `flex-shrink: 0`; square icons via width+height instead of
  width+aspect-ratio; `display: flex` directly on parents of text.
- Margins between Section/Layout children (the container's gap owns it);
  redundant `marginBottom={0}` on the last child of trimmed wrappers;
  reflexive `maxWidth` on Heading/Text; `padding="large"` or
  `paddingTop="page-top"` by default.
- Hard-coded per-theme card colors (`[data-theme="dark"] .card …`) — use
  `theme="invert"` / `data-theme-invert`; putting a contrasting card's
  `color` only on a child layer (put the marker and `color: var(--text)` on
  the card's own wrapping class).
- An `<a>` whose only accessible name is `aria-label` — put the label in a
  visually-hidden child (`u-sr-only`); `<button>` is exempt.
- Making CMS content routes SSR "so preview works" — a CMS add-on's preview
  lives on its own SSR twins (the Sanity add-on's `/preview/*`); public
  content routes are prerendered (SSR content routes caused real
  production `exceededCpu` 503s).
- Fetching a whole collection to render a few related cards; sequential
  awaits on independent queries — filter in the content query, `Promise.all`.
- A `sitemap({ customPages })` list — prerendered routes enumerate
  automatically.
- `limits: { cpu_ms }` in `wrangler.jsonc` — Workers Paid only; on Free the
  deploy silently fails.
