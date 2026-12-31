---
name: content-files
description: How the site's content works as local files, and how to edit it. Load BEFORE adding or editing a blog post, case study, project, gallery photo, testimonial, author, blog CTA, CTA section or the site CTA defaults — anything under src/content/ (except service pages, which have their own guide) — or when a build fails with a content error ("Content check failed", "does not match collection schema", "must be named in lowercase-kebab-case"), or when wiring a new content type into the Files source (src/lib/content/files/, src/content.config.ts).
---

# Content as files

Every piece of site content lives in `src/content/`, one file per entry, and
is checked when Astro syncs content (`npm run dev`, `check` and `build` all
sync). Pages never read these files directly: they call `@/lib/content`,
whose default backend (`src/lib/content/files/`) maps the entries to view
models. Service pages and service-area regions are content collections too,
read through `@/lib/services` and `@/lib/service-areas`. Their guides are
`component-api` → `references/service-pages.md` and
`references/local-service.md` ("Service areas").

The plain, step-by-step guide for a client or editor (setup, recipes,
reading errors, publishing) is
[`docs/editing-content.md`](../../../docs/editing-content.md). This skill is
the field reference; keep the two in step.

## Preview and publish

- **Preview:** `npm run dev`, then <http://localhost:4321>. Content edits
  re-sync on save; a bad file prints its error in the terminal (schema
  errors, and the `checked()` checks: missing photos, dangling references,
  body alt text and `<VideoEmbed>` links), and `Content check passed` once
  fixed.
- **Check:** `npm run check` and `npm run build` (both sync content and
  fail on any content error, naming the file and the field).
  `npm run check:content` is not a content check: it is the test harness
  that proves those errors still fire (see "When the build fails").
- **Formatting:** `src/content/` is in `.prettierignore`, so formatting
  never fails CI and never blocks a content deploy. Editors need not run
  `npm run format`.
- **Publish:** commit and push to `main`. Cloudflare Workers Builds
  rebuilds from `main`; a failed build leaves the live site as it was. A
  push goes live by itself when the Workers Builds deploy command is
  `npx wrangler deploy` (the default for new Workers); an older Worker
  still on `wrangler versions upload` only stages a version to promote in
  the dashboard (`docs/new-project-checklist.md` §4a). To let a client
  review content before it ships, push a branch instead: it gets its own
  Preview URL (§4b). CI (`.github/workflows/ci.yml`)
  builds and checks the site on pull requests, not on pushes to `main`.

## Where everything lives

| Content        | File(s)                                 | Becomes                                                                                       |
| -------------- | --------------------------------------- | --------------------------------------------------------------------------------------------- |
| Blog post      | `src/content/blog/<slug>.mdx`           | `/blog/<slug>`, cards, category pages, llms files                                             |
| Author         | `src/content/authors/<id>.json`         | The byline and photo on posts                                                                 |
| Blog CTA       | `src/content/ctas/blog/<id>.json`       | The end-of-post CTA, and `<BlogCta id>` inside a post                                         |
| CTA section    | `src/content/ctas/section/<id>.json`    | The bottom CTA band on blog, case-study and project pages                                     |
| Site defaults  | `src/content/settings.json`             | Which blog CTA and CTA section a page gets when it names none                                 |
| Case study     | `src/content/case-studies/<slug>.json`  | `/case-studies/<slug>` (unless coming soon), cards, featured strip                            |
| Project        | `src/content/projects/<slug>.json`      | `/projects/<slug>`, project cards                                                             |
| Gallery photos | `src/content/gallery.json` (one array)  | `/gallery`, the /projects strip                                                               |
| Testimonial    | `src/content/testimonials/<id>.json`    | Testimonial sliders, grids, `<SingleTestimonial name>`                                        |
| Service area   | `src/content/service-areas/<slug>.json` | `/service-areas/<slug>` (a region of towns), the hub, town links                              |
| Review         | `src/content/reviews/<id>.json`         | Review sections; `getReviews({ service, limit })`, `getServiceReviews(id)` in `@/lib/reviews` |
| FAQ            | `src/content/faqs/<id>.json`            | The site-wide FAQ section (`getFaqs()`)                                                       |

Photos go in an `images/` folder beside the entries, referenced as
`"./images/<file>"`: `src/content/blog/images/`,
`src/content/authors/images/`, `src/content/case-studies/images/`,
`src/content/projects/images/`, `src/content/testimonials/images/`,
`src/content/ctas/blog/images/`, `src/content/ctas/section/images/` (and
`src/content/services/images/`, `src/content/service-areas/images/`). Gallery photos go in
`src/content/gallery/images/`, referenced as `"./gallery/images/<file>"`
from `gallery.json`. The schemas are in `src/content.config.ts`. Enums
(categories, industries, photo labels) come from `src/config/blog.ts`,
`src/config/case-studies.ts` and `src/config/projects.ts`; change them
there.

## The rules every file follows

- **The filename is the id and the URL**, in lowercase-kebab-case:
  `smith-kitchen.json`, never `Smith Kitchen.json` (the sync fails, naming
  the file). Other files refer to an entry by this id: `"author":
"priya-shah"`. `gallery.json` items carry an `"id"` instead.
- **Images**: a relative path from the file
  (`"./images/smith-kitchen.webp"`; `"images/…"` without `./` works too,
  but write `./`). WebP or AVIF, about 2000px wide. Astro resizes them. A
  missing file fails the sync, naming the file and the field.
- **Crops are centred.** Wherever a photo is cut to a fixed shape (social
  share images at 1200×630, card and slider ratios, round avatars), the
  middle of the photo is kept; files have no focal point. Keep the subject
  centred.
- **Headshots are square.** Author and testimonial avatars are cropped to a
  small square (64–256px) from the centre, so supply a square photo with
  the face in the middle, at least 512px on each side.
- **Alt text is required and never empty.** Every image field has a
  partner (`imageAlt`, `alt`, `avatarAlt`). Describe what the photo shows.
- **Dates** are `"YYYY-MM-DD"` and must exist (`"2026-02-30"` fails the
  sync: `is not a real date`). In MDX frontmatter they must be quoted
  (`date: "2026-03-01"`). Unquoted, YAML reads a date object and the sync
  fails, asking you to quote it.
- **Rich text in data fields is Markdown** (case-study block `body`,
  project `description`, a blog post's FAQ `answer`): `**bold**`,
  `*italic*`, `[links](/path)`, `- lists`, `### headings`. JSON needs `\n`
  for line breaks:
  `"body": "### The challenge\n\nFirst paragraph.\n\n- a point"`. In MDX
  frontmatter, a multi-line answer uses a YAML block (`answer: |`).
- **No images inside rich-text fields.** `![alt](./images/x.webp)` works
  in a blog post's body only. Inside a JSON rich-text field (or a FAQ
  answer) the path is not checked or processed and the image would break,
  so use the image fields and blocks instead (`richTextWithImage`,
  `fullWidthImage`, `imageGrid`, project `photos`).
- **Write real typographic punctuation** (’ “ ” —) in prose. Markdown
  converts straight quotes anyway, and the sample content keeps both
  content sources identical this way.

## Blog posts (MDX)

```mdx
---
title: "How to Plan a Kitchen Remodel"
description: "Card excerpt and meta description, 300 characters at most."
date: "2026-04-02"
updated: "2026-04-09" # optional: last real edit (JSON-LD)
categories: ["Guides"] # one or more of BLOG_CATEGORIES
primaryCategory: "Guides" # optional: the /blog section it sits in
image: "./images/kitchen-plan.webp"
imageAlt: "A kitchen floor plan sketched on graph paper"
author: "priya-shah" # src/content/authors/priya-shah.json
featured: false # optional: the /blog hero slider
video: "https://www.youtube.com/watch?v=…" # optional: replaces the hero image
relatedPosts: ["another-post"] # optional, up to 3
cta: "free-site-review" # optional: else settings.json's default
ctaSection: "start-a-project" # optional: else settings.json's default
faqs: # optional: shown under the post + FAQPage JSON-LD
  - question: "How long does it take?"
    answer: "Most kitchens take **four to six weeks**."
seo: # optional overrides, every field optional
  metaTitle: "…"
  metaDescription: "…"
  ogTitle: "…"
  ogDescription: "…"
  ogImage: "./images/kitchen-plan-og.webp"
---

Opening paragraph.

## A section heading

Body text in Markdown.
```

- **`categories`** are any of `BLOG_CATEGORIES` (News, Guides, Insights,
  Tutorials, Resources); each category in use gets an archive at
  `/blog/category/<slug>`. **`primaryCategory`** must be one of
  `BLOG_SECTION_CATEGORIES` (News, Guides, Insights, Tutorials; Resources
  has no `/blog` section) and picks the one `/blog` section the post sits
  in (default: its first category). It must also be listed in
  `categories` (the archive pages are built from `categories` only); the
  sync fails otherwise, naming the post and `primaryCategory`.
- **`featured: true`** puts the post in the `/blog` hero slider (up to
  six; with none featured, the four newest).
- **`##` headings build the table of contents.** Their ids are the
  heading text in lowercase-kebab form. Keep them plain words and unique
  within the post, and use `###` for sub-steps.
- **The hero `video`** must be a YouTube `watch?v=` or `youtu.be` link.
  Shorts and Vimeo links do not embed there; put those in the body with
  `<VideoEmbed>`.
- **Code**: a fenced block with a language (` ```html `), highlighted
  at build time. There is no filename caption.
- **Images**: `![Alt text](./images/file.webp)` on its own line (a
  Markdown title, `![Alt](./images/file.webp "Title")`, is allowed). There
  is no caption. A missing file, or empty alt text (`![](…)`), fails the
  sync, naming the post and `body`.
- **Components, with no import needed** (BlogBody passes them in). Put
  each tag on its own line (a long self-closing tag may wrap its
  attributes over several lines). A `<Callout>` needs its opening tag, its
  text and its closing tag on separate lines; the one-line form
  (`<Callout>Text</Callout>`) is not supported:

  ```mdx
  <Callout type="tip">
    Text of the callout. type is "tip", "warning" or "info".
  </Callout>

  <VideoEmbed url="https://www.youtube.com/watch?v=…" caption="What it shows" />

  <BlogCta id="free-site-review" />
  ```

  - **`<VideoEmbed url>`** takes a YouTube link (`youtube.com/watch?v=…`,
    `youtu.be/…`, `youtube.com/shorts/…`) or a Vimeo link
    (`vimeo.com/<number>`, `player.vimeo.com/video/<number>`), the rule in
    `src/lib/video.ts`. A literal `url="…"` that is anything else fails
    the sync, naming the post; a `url={…}` expression is not checked and
    renders nothing (with a dev warning) if unsupported. `caption` is
    optional and also titles the player.
  - **`<BlogCta id>`** names a file in `src/content/ctas/blog/`. Write the
    id as a literal in double quotes, `id="free-site-review"`: that is the
    form the sync checks, and an unknown id then fails it, naming the post.
    Any other form (`id='…'`, `id={…}`) skips the check and fails the
    build later, at render, without naming the post. A tag inside code
    (fenced blocks and inline spans) is only a code sample and is not
    checked or rendered.

## Case studies

Required: `title`, `description` (300 characters at most), `client`,
`image` + `imageAlt`, `date`, `categories` and `industries` (from
`src/config/case-studies.ts`). Optional: `updated`, `featured`,
`comingSoon` (needs `liveUrl`; the card links to the live site and no page
is built), `timeline`, `liveUrl`, `galleryImages` (`[{ "src", "alt" }]`,
the hero slider), `ctaSection`, `seo` (the same fields as a post's), and
`content`, the body: an array of blocks, each with a `type`:

| `type`              | Fields                                                                                                              |
| ------------------- | ------------------------------------------------------------------------------------------------------------------- |
| `richText`          | `body` (Markdown), `maxWidth`?                                                                                      |
| `richTextLeft`      | `body`, `maxWidth`?                                                                                                 |
| `richTextColumns`   | `body`                                                                                                              |
| `richTextWithImage` | `body`, `image`, `imageAlt`, `transparent`?, `objectFit`? (`cover`/`contain`), `aspectRatio`?, `customAspectRatio`? |
| `fullWidthImage`    | `image`, `imageAlt`, `transparent`?, `aspectRatio`?, `customAspectRatio`?                                           |
| `imageGrid`         | `images` (two or more `{ "image", "alt", "transparent"? }`), `aspectRatio`?, `customAspectRatio`?                   |
| `stats`             | `items` (`[{ "value", "label" }]`)                                                                                  |

Every block also takes `sectionSpacing`, `sectionSpacingTop` and
`sectionSpacingBottom` (`none`, `xsmall`, `small`, `main`, `large`).
`maxWidth` is one of `20ch`, `30ch`, `40ch`, `48ch`, `60ch`, `48rem`,
`60rem`, `100%`. `aspectRatio` is `auto` (uncropped), `wide`,
`widescreen`, `landscape`, `square`, `portrait` or `tall`.
`customAspectRatio` is `"4 / 3"`.

**Which studies are "featured".** The homepage strip (`<CaseStudyFeatured>`)
shows the three slugs in `FEATURED_CASE_STUDIES_SLUGS`
(`src/components/sections/CaseStudyFeatured.astro`), whatever their
`featured` flag. A slug that names no case study is dropped (with fewer
than three left, the strip is hidden); the build does not fail, but
`npm run dev` logs a `[CaseStudyFeatured]` warning naming the slug. The flag is read only by `<CaseStudyGrid featured>` (which
then shows only flagged studies; no public page uses that today, only the
`/components` demo) and is stamped as `data-featured` on the card; it
changes nothing visible on its own. Case-study grids show only studies
that have an `image` (every Files study does: it is required).

## Projects, gallery, testimonials, authors and CTAs

- **Project**: `title`, `category` (`PROJECT_CATEGORIES` values:
  `residential`, `commercial`, `remodel`, `repair`), `heroImage` +
  `imageAlt` (required). Optional: `location`, `service`, `description`
  (Markdown), `quote` (`{ "text", "name"? }`), `photos`
  (`[{ "src", "alt", "label"? }]`, label `Before`/`During`/`After`),
  `completed`, `featured` (read only by `getFeaturedProjects()`, which
  returns up to three; no page calls it yet), and
  `seoDescription`. Set `seoDescription` when the write-up has several
  paragraphs.
- **Gallery item** (in `gallery.json`): `id`, `image`, `alt`, `caption`
  (60 characters at most), `category`, `added`. Optional: `location`, and
  `project` (a project id, whose title joins the caption).
- **Testimonial**: `name`, `quote`. Optional: `role`, `company`, `avatar`
  (a square headshot; needs `avatarAlt`, usually the name), `website`,
  `stars` (1–5), `featured` (featured sections), `order` (lowest first;
  default 100).
- **Review**: `name`, `rating` (4 or 5 only), `text`, `platform` (`google`,
  `facebook`, `yelp`, `angi`, `nextdoor`, `thumbtack`, `bbb`, `website` — left
  on the business's own site). Optional:
  `full` (the whole review, word for word), `date` (as the platform words
  it), `meta` (the line under the name, "Panel upgrade · Round Rock";
  default "<Platform> review"), `role` (who they are, when it matters:
  "General contractor"), `avatar` (a reviewer photo; needs `avatarAlt`,
  usually the name), `services` (service ids; a service page shows its
  tagged reviews, or all reviews when it has none), `featured` (first), `order`
  (lowest first; default 100). Real, attributed reviews only; the schema
  can't prove it.
- **FAQ** (site-wide; a service's own FAQs stay in its service file):
  `question`, `answer` (inline HTML allowed). Optional: `order` (lowest
  first; default 100). The filename is only an id.
- **Author**: `name`. Optional: `avatar` (a square headshot), `avatarAlt`
  (default: the name).
- **Blog CTA**: `heading`, `body` (280 characters at most), `image` +
  `imageAlt`, `aspectRatio` (`portrait` default, `square`, `landscape`),
  `linkUrl` (a site path like `/contact` or a full URL), `linkLabel`.
- **CTA section**: `heading`, `text` (280 characters at most),
  `primaryButtonLabel` + `primaryButtonHref`, `backgroundImage` +
  `imageAlt`. Optional: both `secondaryButtonLabel` and
  `secondaryButtonHref` (set both or neither), and `overlayStrength`
  (0–100, default 80).
- **settings.json**: `{ "site": { "defaultBlogCta": "<id>",
"defaultCtaSection": "<id>" } }`. The `"site"` key is required: without it
  the sync fails (`src/content/settings.json → site: missing`). It also
  holds `process`, the site-wide "how it works" steps every service page
  shows without its own: `{ "heading", "text"?, "steps": [{ "title",
"text" }] }`, at least 2 steps (`getProcess()` in `@/lib/faqs`).

## How to…

- **Add a blog post:** copy a file in `src/content/blog/`, rename it to
  the new slug, put its photo in `src/content/blog/images/`, and edit the
  frontmatter and body. It appears on `/blog`, its category pages, the
  sitemap and the llms files on the next build.
- **Add a project with photos:** copy a file in `src/content/projects/`
  and rename it to the new slug. Put the photos in
  `src/content/projects/images/`, then set `heroImage` + `imageAlt` and
  list the others in `photos`, each with its own `alt` (and a `label` for
  before/after shots). The page is `/projects/<slug>`.
- **Add a testimonial with a headshot:** put a square photo in
  `src/content/testimonials/images/`, copy a file in
  `src/content/testimonials/`, rename it, and set `avatar`
  (`"./images/<file>"`) and `avatarAlt` (the person's name). Set
  `featured` to add it to the homepage testimonial showcase, or point
  `<SingleTestimonial name>` in `src/pages/index.astro` at its `name`
  (a name that matches no testimonial hides that section; `npm run dev`
  logs a `[SingleTestimonial]` warning).
- **Add a case study:** copy a sibling JSON file, rename it, swap the
  photos into `src/content/case-studies/images/`, and edit it.
- **Add a gallery photo:** put the photo in `src/content/gallery/images/`
  and add an object to `gallery.json` with a new `id`.
- **Add an author:** optionally put a square headshot in
  `src/content/authors/images/`, then create
  `src/content/authors/<id>.json` with `name` (and `avatar`). Posts name
  it as `author: "<id>"`.
- **Add a blog CTA:** copy a file in `src/content/ctas/blog/`, rename it,
  put its photo in `ctas/blog/images/`, and edit it. Posts use it with
  `cta: "<id>"` (end of post) or `<BlogCta id="<id>" />` (inline).
- **Add a CTA section:** copy a file in `src/content/ctas/section/`,
  rename it, put its background photo in `ctas/section/images/`, and edit
  it. Blog posts and case studies pick it with `ctaSection: "<id>"`;
  projects always get the default.
- **Change the default CTAs:** point `settings.json` at another file in
  `ctas/blog/` or `ctas/section/`.
- **Remove an entry:** delete its file and its photos. If another file
  referenced it, the sync names that file and field; fix or remove the
  reference.
- **Drop a whole content type** (a site with no testimonials or projects):
  delete every file in its folder — an empty folder is fine. Its pages
  simply build empty (listings show no cards, no detail pages are
  built). Astro's own glob loader would keep the old entries when a folder
  has no files; `checked()` prunes any entry whose file is gone, so no
  cache needs clearing. Fix references to the removed entries as above
  (e.g. `project` links in `gallery.json`). In `npm run dev`, a folder
  that was completely empty at startup isn't watched (Astro's glob loader
  returns before adding its watcher), so a file added to it later isn't
  picked up until `npm run dev` restarts. Builds are unaffected.

## When the build fails

The error names the file, then lists each problem as `field: message`.

| Message contains                                               | Fix                                                     |
| -------------------------------------------------------------- | ------------------------------------------------------- |
| `→ heroImage: image file not found: "./images/x.webp"`         | Check the filename and that the photo is in that folder |
| `→ author: no entry "x" (expected src/content/authors/x.json)` | The referenced file is missing or misspelled            |
| `→ body: <BlogCta id="x"> names no entry`                      | Fix the id, or add `src/content/ctas/blog/x.json`       |
| `imageAlt: Alt text can't be empty`                            | Describe the photo                                      |
| `→ body: image "./images/x.webp" has no alt text`              | Write the alt text inside `![…]`                        |
| `→ body: <VideoEmbed url="…"> is not a supported YouTube …`    | Use a YouTube or Vimeo link                             |
| `date: "2026-02-30" is not a real date`                        | Fix the month or day                                    |
| `primaryCategory: Also list "X" in categories`                 | Add it to `categories`, or drop `primaryCategory`       |
| `settings.json → site: missing`                                | Restore the top-level `"site"` key                      |
| `title: Required` (any field name)                             | Add the missing required field                          |
| `date: Write the date as quoted text`                          | Quote it in the MDX frontmatter                         |
| `categories.0: Invalid option: expected one of …`              | Use a listed value, or add it in `src/config/*.ts`      |
| `liveUrl: Add liveUrl — a coming-soon case study …`            | Add `liveUrl`, or set `comingSoon` to false             |
| `avatarAlt: Add avatarAlt …`                                   | Add the alt text (usually the person's name)            |
| `must be named in lowercase-kebab-case`                        | Rename the file                                         |

`npm run check:content` is the test harness for these checks, not a way to
check content: it proves each of these still fails (it writes and removes
temporary `zz-check-*` entries), that an emptied folder leaves no deleted
entry in the sync or the build, and unit-tests the Markdown and MDX text
helpers. After a build, `npm run check:content-build` checks the
built pages: coming-soon studies stay unpublished, OG and JSON-LD images
are absolute, local images are served resized, and table-of-contents links
resolve. CI runs both.

## Editor autocomplete for JSON

`.vscode/settings.json` maps each JSON collection to the JSON Schema Astro
generates (`.astro/collections/<name>.schema.json`). VS Code then
suggests fields and flags wrong ones while you type. The schemas appear
after the first `npm run dev`, `npm run check` or `npx astro sync`, and
refresh on every sync. The editor checks the shape only: missing photos
and broken references are caught at sync. MDX frontmatter is YAML, so it
is checked at sync only.

## For developers

Everything below is for whoever changes the code, not the content.

### Under the hood

- `src/content.config.ts`: the collections. `richText` renders each
  Markdown field to `{ markdown, html, text }` once, at sync
  (`src/lib/content/markdown.ts`, node-only). `checked()`
  (`src/lib/content/checks.ts`) fails the sync on missing images, body
  images without alt text, dangling references, unknown inline
  `<BlogCta id>` targets, unsupported `<VideoEmbed url>` links and a
  missing `settings.json` `"site"` key, which Astro itself only logs,
  defers or ignores. In `npm run dev` Astro re-syncs a saved entry without
  calling the loader's `load()`, so `checked()` also wraps the loader's
  file watcher: the checks re-run after each change under `src/content/`
  and log through the content logger instead of throwing.
- `src/lib/content/files/`: the backend (`satisfies ContentSource`). Each
  module maps one content type. `npm run check:boundary` keeps it behind
  `@/lib/content` (only the MDX body components in
  `src/components/blog/mdx/` read it directly), and keeps
  `markdown.ts`/`checks.ts` out of site code.
- **Blog body styles.** The Callout, code block and table-of-contents
  styles (`callout_*`, `code_block_*`, `toc_*`) live in
  `src/styles/pages/blog-post.css`, imported by `BlogPostTemplate`. A page
  that uses those components outside the post template must import that
  stylesheet too (as `src/pages/components.astro` does). Moving them into
  their components is deliberately deferred.

### Adding a content type

Define the collection (with `filesIn()` and
`checked()`), add view models and functions to `ContentSource`
(`src/lib/content/types.ts`), implement them in a new
`src/lib/content/files/<type>.ts` wired into `files/index.ts` and
`src/lib/content/index.ts`, map the JSON Schema in
`.vscode/settings.json`, and add a case to
`scripts/check-content-validation.mjs`. The Sanity add-on's source must implement them too
(`src/lib/content/types.ts` is the contract): `npm run check:addon`
fails until it does (`sanity-and-preview` → "Data fetching pattern",
in the add-on).

### The Sanity add-on

- **The Sanity source** lives in the add-on (`addons/sanity/`); installed,
  it is `src/sanity/lib/source.ts` and `src/lib/content/source.ts` points
  at it. `npm run check:addon` installs it into a scratch copy and proves
  that the same sample content renders equivalently from both sources
  (`compare-dist --equivalent`, the add-on's copy).
