---
name: demo
description: Build a branded prospect demo site for one local-service business, designed for that business (its own look, not a filled-in template), checked and fixed until it passes, ready to send. Use when Casey says "make a demo for [business or URL]", "build a demo site for [prospect]", "send [prospect] a demo", "update the [prospect] demo", or "clean up old demos". Researches the prospect's current site, writes demo.json, runs `npm run demo`, builds, checks and pushes a `demo/[slug]` branch of the PRIVATE demos repo, and reports the preview URL plus what to confirm before sending.
---

# Prospect demo — research → demo.json → `npm run demo` → push

A demo is the prospect's own business, shown as the site CL Creative would
build them. It must look real, be accurate, and promise nothing that isn't
true. The deterministic work (every file write) is `scripts/demo.mjs`. Your
job is the parts a script can't do: research, copy, photos, and judgement.

Read first, once per session:

- `presets/local-service/README.md` — the `demo.json` shape
- `presets/local-service/fixture/demo.json` — a complete worked example
- `docs/demo-mode.md` — only if the one-time setup isn't done yet

## Non-negotiables

- **The private demos repo only.** `git remote get-url origin` must be the
  private `clcreative-demos` repo. The starter is a public template, and
  prospect data never goes in it (the script refuses).
- **No invented proof.**
  - Only quote reviews that are real, attributed and public (theirs, on
    their site or their Google profile). If there are none, leave
    `reviews` as `[]` in demo.json (no reviews page is installed) and
    leave the review sections out of the pages.
  - No made-up numbers: a stat like "1,200 jobs" or "4.9 rating" must come
    from them. Otherwise use non-numeric highlights, such as "Licensed",
    "Upfront pricing", "Same-week".
  - No invented certifications, awards or warranties.
- **Street address: use the one their site or Google profile publishes**
  (`contact.street` + `contact.postalCode`; it shows in the footer, the
  contact page and the JSON-LD). Leave both out when they publish none,
  as a home-based business usually doesn't. Never guess one from a map.
- **Everything you inferred goes in `notes.confirmOrCut`:** service areas
  guessed from a city name, hours read from a Google listing, a brand colour
  pulled from the logo, a service you grouped or renamed, any AI-generated
  photo. Casey reads this list before sending.

## The quality bar: a designed site, not a filled-in template

Every demo has to look like a site a business owner would pay thousands
for, made for them: not a template, and nothing that reads as AI-made.
Pre-built pages give every demo the same sections in the same shapes, which is the plain white-card look
Casey rejects. The reference (Nov 2026) is the Hey Segment sites in Clay
Lawrence's video: a 30A landscaper, a 30A plumber, a tree service. Each
had its own type, colours and one signature motif, and its copy named the
place. Their FAQ and "three steps" were plain cards like ours, and that
was fine: the hero and two or three signature sections carried the site.
Claude ran on each one for one to four hours, building, screenshotting
and fixing.

**What "use our design system" means: the building blocks, not the
prebuilt sections** (Casey, Dec 2026).

- **Always use the building blocks:**
  - Heading, Text, Button and ButtonWrapper, Visual, Icon
  - Section, Layout and Grid
  - the tokens (spacing, type scale, radii, theme aliases)
  - the forms (GHL), SEO and JSON-LD, the service-area map and tap-to-call
- They keep every heading, paragraph, button and gap consistent and easy
  to change. A heading in a new size is the Heading component with a
  different variant, never a new heading style. A button is the Button
  component, never a hand-styled link.
- **The prebuilt sections are not the default:** Hero, ReviewCards,
  ConcernTabs, StorySplit, QuoteBand and the rest are starting points at
  most.
  - Each demo's sections are designed for that business, on the board,
    and built from the building blocks in that demo's repo, where they can
    change freely.
  - Use a prebuilt section only when it renders the board's section as
    drawn.
  - Never bend a design to fit one. Never fit a demo into the previous
    demo's structure: every demo gets its own look and its own sections.

### 1. Art direction (after research, before building)

Read first, once per demo:

- [`references/layout-playbook.md`](references/layout-playbook.md): the
  page built from the visitor's job, hero postures, the compositions and
  which starter components make them, ways to open a section, rhythm.
- [`references/themes/README.md`](references/themes/README.md): 50
  finished art directions (each a short file and a picture of a page built
  in it) to draw the look from. All 50 are usable for any client; a
  non-contractor business shouldn't come out looking like a contractor
  site. Shortlist two or three for the trade and
  feel, open their pictures, pick one or none, and translate it into a
  look; never copy its CSS or its layout.

Write `demo/brief.md` (kept on the demo branch):

- **Who buys and the feel**, in three words ("coastal, unhurried,
  premium"; "fast, honest, no-nonsense").
- **Direction source:** the theme it draws on and what you take from it
  ("Terrazzo: the paper, the ruled white cards, the rust signal; their
  own blue in place of the rust"), or "from the business" and what (their
  truck, their logo, their town).
- **Display font**, picked for this business. The five looks' fonts are
  only a start. Add a new one to `astro.config.mjs` (local woff2 in
  `src/assets/fonts/`, like the others), and do it in the starter so the
  next demo has it. A demo can get its own entry in `src/config/looks.ts`.
- **Palette:** their brand colour plus one or two supporting colours,
  taken from their logo, truck or photos.
- **One signature motif** from their trade or town: arch-framed photos,
  a treeline or wave edge between sections, a line drawing of a local
  landmark, a stamped badge, rope or blueprint lines. Use one or two, not
  six.
- **The local hook:** the headline only this business can say ("30A
  landscaping, built for salt air"; "Real 30A. No stock photos.").
- **The signature interactive:** a price estimator from rates _they
  publish_, a before-and-after slider from their photos, the qualifying
  quote flow, the service-area map. Never an invented price.
- **Peak and layered hero, only when Casey said yes to them at the
  start:** the `## Peak` block and the layer plan from
  [`references/peak-and-layered-hero.md`](references/peak-and-layered-hero.md),
  or one line on why their material doesn't support it.

- **Picks**, one line each, so later demos can find and compare them:

  ```markdown
  ## Picks

  - Look: natural (from Garden), display Vollkorn, paper oat, brand #2F6B3A
  - Hero: Poster, their crew on a finished patio, quote button + phone
  - Signature: before-and-after of their own patio jobs
  - Sections: Hero → Services (Grid) → Before-after (Switcher) → Story (Split) → Reviews (Rail) → Area (map) → Call (Band)
  - Matching: none (or "the Smith Plumbing demo, at Casey's ask")
  ```

Show Casey two or three hero directions (screenshots or an Artifact)
before building the rest, unless he has said to just go.

### Past demos: a reference, not a quota

Earlier demos' briefs are on their branches
(`git for-each-ref --sort=-committerdate --count=6 --format='%(refname:short)' refs/remotes/origin/demo/`,
then `git show origin/demo/<slug>:demo/brief.md`; older briefs have no
Picks block, so read the page instead).

- **When Casey says "like the X demo" (or names any site), match it:**
  read its brief and page, take its look, hero and section mix, and put
  the business's own photos, copy and brand colour in. That is the job,
  not a shortcut.
- **Otherwise, reuse freely.** Starter components, variants and section
  designs are there to be used on every demo; sharing them is the point,
  not a problem. Don't change something only to make it different.
- **The one check:** without an ask from Casey, the page shouldn't come
  out as a near-copy of a recent demo, the same look _and_ the same hero
  _and_ the same section order. Sharing one or two of those is fine. If
  all three match, change the one that suits this business least and say
  which in the brief.

### 2. Build it as theirs

- Run `npm run demo` first for everything it does: identity, services,
  regions, reviews, FAQs, projects, the nav, SEO, the map, forms. It also
  installs the preset's pages into `src/pages/` once: About, contact,
  reviews (when there are reviews), and a **home page that is only the
  hero**. There is no pre-built home layout to fill in: you compose the
  home page from the brief (see "Composing the home page").
- **Then design every page for this business, in `src/pages/`.** The
  page there is the demo's own: build its sections to the board from the
  building blocks (a prebuilt section only where it renders the board's
  section as drawn), write the copy as props and tag text in the page,
  import its photos in the page, and pull the repeated content from the
  collections. Re-running `npm run demo` never overwrites a page that
  exists. To start a page over, delete it and re-run. The home page is composed from
  scratch around the hero ("Composing the home page"); on the other
  installed pages the neutral copy and placeholder photos are where you
  start, never what ships.
- **New sections live in the demo:**
  - Build each one from the building blocks, with props and no business
    facts in the component, in `src/components/sections/` or the page on
    the demo branch.
  - They are this demo's design, free to change, and don't go to the
    starter by default.
  - The starter gets the generic fixes: bugs, building-block and token
    improvements, a new look's tokens and fonts, linter and script fixes.
  - A section is promoted to the starter only when Casey asks, or when a
    later demo really reuses it.
- **Overused prebuilt sections: don't reach for them by default.** Casey
  has seen them on demo after demo (Dec 2026):
  - the ProcessSteps timeline ("What happens when you call")
  - ServiceArea's chip list of towns beside the map
  - CallBand's photo-card close (a white card on a darkened photo)
  - pill tabs and rows of pill chips
  - the starter service template's stacked sections (stats band, scope
    split, included list, map, timeline, reviews, FAQ, related, call band)

  Each one is the same design on every site. Use one only when the board
  draws it; otherwise build the section the board shows.

- **A photo never towers over the text beside it.** A tall portrait
  photo next to a heading and two lines is a thin section. Make the photo
  as tall as the text (stretch it with a floor), give the text real mass,
  or stack them. The automated pass checks it (`TALLPHOTO` below).
- **Avoid, unless it is clearly the best choice:**
  - rows of identical white cards (icon, title, one line)
  - centre-aligned everything
  - the same section shape twice in a row
  - a generic gradient where a photo belongs

  Vary the rhythm down the page: a full-bleed photo, a colour band, a
  split, big type, a dense list.

- **Copy names the place and the work.** If a sentence could sit on any
  competitor's site, rewrite it.
- **Say it in as few words as possible** (Casey, Dec 2026, a welder demo).
  A hard word limit felt limiting; without one the copy ran long. Lines got
  reused across sections, sections were repeated, and things were added
  where nothing needed to go. After drafting, cut each section to its
  fewest words. Drop the second paragraph when the first carries it, and
  never repeat a fact or a line elsewhere on the page. (On the welder
  demo, the phone and "free estimate" sat in every service page's scope
  paragraph as well as its steps and closing band; the scope paragraphs
  lost them.)

### 3. The check-and-fix loop (no time limit)

After the build, and after every round of fixes:

1. **Run the design linter** on the dev server (or the preview): the
   home page, contact, reviews and one service page.

   ```sh
   npm run design:lint -- http://localhost:4321/ http://localhost:4321/contact http://localhost:4321/reviews http://localhost:4321/services/<slug>
   ```

   It opens each page in headless Chrome from 320 to 1920 wide and
   reports contrast, focus rings, wrapping buttons, a hero that misses
   its screen, walls of text, thin sections, empty picture boxes, photo
   walls and cramped heads. Fix every `FAIL`. Fix each `REFLEX` or
   dismiss it in your report with a reason (a `[71]` cramped head right
   under an eyebrow is the eyebrow pattern: dismiss it). Read each
   `WARN`. Rules Casey's bar overrides are already filtered out
   (`scripts/design-lint.mjs`). Exit code 2 means it couldn't run: fix
   that (Chrome, or `npx playwright install chromium`), never skip it.

2. Screenshot every page at 1440 and 390 wide (scroll first so the
   animations fire), and look section by section. The linter's own
   screenshots are in `.design-lint/.hallmark/shots/`. With a layered
   hero, also take its mid-scroll and reduced-motion shots
   ([`references/peak-and-layered-hero.md`](references/peak-and-layered-hero.md),
   "Check it").
3. Grade against the rubric below and walk
   [`references/design-tells.md`](references/design-tells.md) (what makes
   a page read as machine-made, and where Casey's bar overrides it). Then
   start a **fresh reviewer subagent** with
   [`references/review-prompt.md`](references/review-prompt.md) and the
   inputs it lists, but not your own opinion, so its read isn't anchored
   on yours. Act on its first word (`recapture`, `rebuild`, `fix`,
   `ship`).
4. Fix every material finding, then go back to 1.

Stop only when a round comes back clean at both widths. Running for an
hour or two is expected. Report what the last round checked.

**Rubric:**

- Would a stranger guess it's a template or AI-made? What gives it away?
- Is there a default card grid where a designed section belongs?
- Does the hero say what, where and for whom within five seconds, on a
  real photo?
- **Photos:**
  - objects warped or out of proportion
  - an AI sheen or glow
  - a crop through a head
  - the same photo twice on a page
  - too low resolution for its slot
- **Copy:** any sentence that could be on any competitor's site; any
  claim not traceable to their site; the four questions answered on
  every page.
- **Phone:** every number a `tel:` link. **Mobile:** no overflow; tap
  targets big enough; nothing wrapping badly.
- **Local SEO:** title and description with service and city, one h1,
  JSON-LD, name/address/phone identical everywhere.

## Hands-off: Casey gives the business, you deliver the site

Casey's goal (Nov 2026, after a remediation demo needed a day of
line-by-line fixes): he names a business, and the demo comes back
finished, written and designed to the bar below, with one review point.
Work in this order and don't show him anything half-done.

**One question first:** whether he wants the two optional extras, a wow
moment and a layered hero (the wording is in
[`references/peak-and-layered-hero.md`](references/peak-and-layered-hero.md),
"Asking"). Ask it in one message unless he already said, then carry on
without stopping. A yes means try it if their material supports it; a no
means skip that file.

1. **Research** (step 2 of the workflow). It includes the Google Business
   Profile: categories, services, review topic chips.
2. **Copy deck first** (`demo/copy.md`, with the `cl-creative-storybrand-copywriter`
   skill and its `references/human-voice.md`). The design is built around
   the words, not the other way round.
   - **Services follow Google's own names and the profile's evidence.**
     Lead with the service the reviews mention most (on the remediation
     demo: mold, mentioned most, over asbestos). Use Google's category wording
     ("Mold remediation", "Water damage restoration", "Fire damage
     restoration"). When the profile is thin (one category, no services),
     write a short "Google Business Profile: suggested updates" list in
     the deck: categories, services, matching phone and description.
     The profile is a starting point, not the final word.
   - **Write for the questions people and AI assistants ask.** The four
     questions go on every page. The home FAQ answers, in plain
     sentences, "What does [business] do?", "Are you licensed?", "How much
     does [service] cost?" (how they quote, never a made-up price), "What
     happens after I call?", "Do you work with insurance?", "What areas do
     you serve?"
   - **Each service page gets its own "includes" list.** Never one shared
     list: "containment" makes no sense on a rebuild page.
   - **Claims never stretch the source.** If they offer a "free quote",
     don't write "free inspection". Don't use one license for another trade
     (an abatement license is not lead certification). Don't call
     subcontractors "one crew". Leave out materials or equipment their
     material doesn't name.
3. **A fresh reviewer subagent checks the deck** against the research and
   the voice rules (given the rules and the facts, not your opinion). Fix
   every finding.
4. **Design the whole home page** on an Artifact design canvas, every
   section to the quality bar, not just the hero (below). Then put the
   design and the deck in front of Casey together: one approval.
   - **Draw the board to the starter.** Use its container
     (`min(90rem, 100% − 2 × site margin)`), the look's fonts, the
     h1/h2/display sizes, section padding and gaps, and `--radius-main`.
     Compose each section from a starter section (Hero split,
     ConcernTabs, StorySplit collage, ReviewCards google, FAQ split,
     QuoteBand…) or from a variant you will really add, and name it under
     the section.
   - A board drawn free-hand promises a layout the build can't make. On
     the welder demo, a 1240px container and a hand-padded hero left the
     hero text out of line with the nav and every section below.
5. **Build to the design**, then run the check-and-fix loop.
   - **The design decides; the code follows.** The board is the page. The
     build reproduces it: its layout, its surfaces (frames, shadows,
     bands, seams), its motifs, its order and its parts.
   - **Building blocks are the only given.** Use Heading, Text, Button,
     Visual, Section, Layout, Grid and the tokens, so type, spacing and
     buttons stay consistent. Everything else on the page is built to the
     board in this demo.
   - **Prebuilt sections and starter templates don't decide anything.**
     A starter section, a variant or the service-page template is used
     only when it already renders the board's section as drawn.
   - **Pages the board didn't draw** (service, contact, reviews, About)
     are designed in the same language as the board. Use its sections,
     surfaces and motifs, not the starter's defaults. Each section gets
     one job: a form, a call, the steps. Never pack three jobs into one
     section.
   - **This happened three times on one demo** (a welder, Dec 2026). Each
     time the build drifted from the board to the nearest existing
     section, and Casey had to point at it:
     - pill tabs
     - a timeline used on every site
     - a grey chip map
     - plain related cards
     - a reused stats band
     - a form, a call card and steps crammed into one row
     - the hero's weld-bead seam dropped

### The voice, in short

The full rules and before/after examples are in the copywriter skill's
`references/human-voice.md`. Casey flagged each of these on the remediation demo:

- No slogan virtues ("honest answer", "straight answer", "tell you
  straight"). Show the virtue with a fact or a customer's quote.
- No "You get the photos and paperwork…" wrap-ups, and no tidy benefit
  tails ("so you're not stuck in the middle", "not guesswork", "start to
  finish").
- No three-part list cadence, even when the message is right. One plain
  sentence, or the customer's own words.
- No abstract or mood headlines ("Calm, careful work when something
  worrying turns up"). Name the thing, the place, the fact.
- No phrases nobody says: "Call or send the form" becomes "Give us a call
  or fill out the form". "We manage the trades and put the space back"
  becomes "We rebuild what had to come out, and hire and manage the
  subcontractors for you".
- No forced counts ("Six services…"). Say who it's for and where.

### The design bar for every section, not just the hero

On the remediation demo, the hero and the second section matched the approved design, then
the page fell back to plain template sections. Casey called it "the bland
looking site we are trying to avoid". The reference is the Hey Segment
sites in Clay Lawrence's video (frames in the session notes; Salty Air, J
Smith Plumbing, GBZ Tree):

- **Type:** calm, sentence-case 56–64px headlines (a serif with one italic
  accent phrase, or a clean semibold sans). Never huge condensed capitals:
  Casey rejected them ("the text is so bold").
- **Rhythm:** sections alternate cream paper and the dark brand colour.
  Small tracked eyebrows with a short rule. Generous space.
- **Never a plain white card with an outline and a photo.** Instead:
  - **Services:** horizontal cards, photo beside text, an icon chip,
    tag chips for what each covers, "Learn more" and "Get a quote" links,
    a soft shadow and rounded corners.
  - **Situations:** quote-style tiles on the dark band, in the customer's
    voice ("The tile came up and work stopped."), with a big accent
    quote mark and a tag linking the service.
  - **Steps:** one panel, icon circles with number badges, a dashed line
    connecting them, the CTA and phone under them.
  - **Reviews:** Google-style cards (initial avatar, name, real "a year
    ago" date, the G logo, gold stars) on the dark band. Add keyword chips
    with real counts ("recommend" in 8 reviews) and the rating pill.
  - **Service area:** a drawn map of their towns or counties, the list
    beside it.
  - **FAQ:** a rounded panel beside a "Still have a question?" card with
    the phone.
  - **Closing CTA:** a photo panel.
- Anything the starter's sections don't render as drawn is built from the
  building blocks in the demo (see "New sections live in the demo").

## Scope first: a demo is not a site build

Ask Casey (or read from his message) what this demo needs before you
research. A demo has one job: make the prospect say "I want that". The
first real demo (a pest control company, Oct 2026) grew into a full
site over a day of back-and-forth. That was useful because every fix
went into the starter, but it is not the target.

- **Quick demo (default):** the home page, their 3–4
  services as service pages, the contact page. On the home page, only
  the sections their real material supports: hero, services, a story or
  promises section, the service-area map, the form, the call band. Leave
  out `about`, `areas`, `team`, `plans`, `expect`, `why` and any section
  you would have to pad.
- **Full demo (only when Casey asks):** add the About page, the
  service-area regions (`areas`), and the optional home sections whose
  material is real.
- **Don't start from a previous demo's design unless Casey asks for it**
  ("make it like the X demo": then match it; see "Past demos" above).
  Otherwise each demo's design is made for that business: its type,
  colours, layout, section mix and order. Copying the last demo by
  default is how the early demos came out looking alike (Casey, Nov 2026). The starter is a toolkit, not a template:
  - **Its building blocks** (headings, text, buttons, visuals, layout,
    tokens) build everything.
  - **Its prebuilt sections** are used only where one renders the design
    as drawn.
    Earlier demos' `demo.json` files
    (`git show origin/demo/<slug>:demo/demo.json`) are still useful as a
    reference for data shapes and service fields.
- **Design rules from the remediation demo, for any design:**
  - **Every page in the nav carries the design, not only the home page.**
    Casey caught the reviews page falling back to the classic review
    cards and a plain contact page after the home and service pages were
    designed. Use the Google-style `ReviewCards` variant on every page
    that shows reviews when the home page uses it (the reviews and About
    pages too), and design `src/pages/contact.astro` in the same language
    (hero with the form, `ContactMethods`, connected steps, a few reviews
    about getting started, the map card, the FAQ). Contact is in the nav.
  - **One action per card.** A row of cards gets one "Learn more" each.
    The quote button belongs to the hero, the CTA strip, the steps and
    the closing panel.
  - **No rows of tag pills on feature cards.** They look AI-made. Pills
    are for filters and for a small link like the situation tiles'
    service tag.
  - **One orange for every button and tag,** and one accent shade on
    dark backgrounds.
  - **No dark mustard or yellow fills.** A featured card goes cream with
    an accent edge.
  - **A service-area map is the real street map** (ServiceArea `card`
    or the default), never a drawn diagram.
  - **Sliders only when there are many items,** not by default.
- **Every generic fix goes into the starter**, never only into the demo
  branch:
  - What counts: a bug, a building-block or token improvement, a new look,
    a script or linter fix.
  - How: branch the starter, PR, CI, merge, then `git merge upstream/main`
    on the demo branch.
  - The demo's own sections stay on the demo branch (see "New sections
    live in the demo").

## Composing the home page

There is no default order. Pre-built orders are how demos came out looking
alike and AI-made: the old 13-section contractor scaffold (Nov 2026)
produced the plumbing demo Casey later judged bland, so it was removed in
Dec 2026. Each home page is composed for its business from the brief, the
visitor's job (`references/layout-playbook.md` § 1) and the material the
business really has. When Casey says "like the X demo", match that demo
instead (see "Past demos").

**Every home page has** (in whatever order and form the design wants):

- a hero with the action (the estimate form, a booking button or the
  phone) and real proof when they have it (the rating)
- what they do, set so the main service leads (not a row of equal cards)
- real proof in the category's own form: reviews, their jobs, licences
- who they are: the owner, the crew, the truck, the shop
- where they work
- one close, on the job's action

**Add a section only when it earns its place:**

- **Emergency band:** only when emergencies are the main service; otherwise
  "24/7" is a line in the hero or the top bar.
- **Stats row:** only numbers the business states, and only when they are
  the point; a stat that isn't a number ("Master") doesn't belong.
  - Years in business or experience, the star rating and "24/7" (when
    they're open round the clock) are proof.
  - A service radius ("50–60 mi"), payment methods or "Mobile / We come to
    you" are not: they clutter the row (Casey, welder demo).
  - Three strong figures beat four with a filler. StatsStrip and a
    service's `highlights` take three or four.
- **Steps / how it works:** only when the process is a selling point or
  unusual; otherwise fold it into the close as "what happens next".
- **Comparison table (us vs. them):** only with real, specific differences
  the business can stand behind; the generic version reads as AI.
- **"Sound familiar?" problems:** when the trade is bought on a symptom
  (leaks, no heat, pests); write them from their reviews where you can.
- **A second form:** only when the hero has none.
- **FAQ:** when there are real questions customers ask; it also answers
  the four questions.

Aim for six to nine sections, hero and footer included. Fewer, bigger
sections beat many small ones. Service pages get the reviews
automatically.

**Reviews page (`/reviews`, in the nav):** it exists to show off how many
good reviews they have, so pull **every 4- and 5-star written review they
have, as many as there are — 20 or 200** — from every platform: Google,
Facebook recommendations, Yelp, Angi/HomeAdvisor, Nextdoor, Thumbtack, BBB.
All go in demo.json's `reviews` (one file each in `src/content/reviews`),
each with `full` (the whole review, word for word), `rating`, and `meta`
naming the platform ("Google review"). Never a
review under 4 stars (the schema refuses them). Getting them all:

- **Google: use the search panel, not Maps.** Logged out, Google Maps shows
  only a handful (on the plumbing demo: 5 of 14). Open their Google Business Profile
  link (or search their name) in Playwright, click "View all Google
  reviews" in the panel, keep scrolling that dialog until the count stops
  growing, click every "More". It listed all 14. Check your count against
  the profile's total before moving on.
- Yelp blocks automated browsers (403); Facebook hides most reviews
  without a login. Ask Casey to paste those, or note them in
  `confirmOrCut`.
- Star-only ratings (no text) can't be quoted; they still count in
  `rating.count`.

**Reviews:** quote each reviewer's strongest line, not the whole review —
cut with "…", otherwise their exact words — and say so in `confirmOrCut`.
The `Reviews` section's `layout="marquee"` scrolls them (swipeable, pauses on hover);
5+ reviews fill it.

## Working with Casey on a demo

- **An approved design is the source of truth.** When Casey approves a
  design (an Artifact design canvas, a mockup), build THAT: the same
  sections in the same order, the same nav, buttons, banner and utility
  bar, the same copy. Use a prebuilt section only where it already
  produces the design; otherwise build the section from the building
  blocks (Heading, Text, Button, Visual, Section, Layout, tokens) in the
  demo. Never bend the design to fit the sections we have. Before reporting, compare the build to the design
  section by section, side by side, and fix every difference. One
  exception: the footer. Design boards often show a short one; the site
  uses one consistent full footer (the home page design's) on every page.
  (Casey,
  Nov 2026, coatings demo: the first build swapped his approved design's
  nav, banner order, buttons and sections for existing ones.)
- **Port the board, don't re-create it** (Casey, Dec 2026, after a welder
  demo drifted from its approved board three times). This is the build
  procedure for every page with a board, and it is not optional.

  **Why builds drifted:** the build rebuilt each section from a read of
  the board on top of the nearest existing starter section. That section
  then made every small call (its icons, its cards, its spacing, its
  order), and no check compared the result with the board.

  **The two tiers:**
  - **Building blocks are shared and always used:** Heading, Text,
    Button, Visual, Section, Layout, Grid, the tokens, the forms, the map,
    SEO.
  - **Sections are copy-and-own:** a demo's sections come from its
    board. A starter section that is close is copied into the demo as its
    own file and restyled to the board. One is never used as-is because
    it exists.

  **The procedure:**
  1. **Draw the board with the starter's tokens and container** (step 4
     above), so its CSS maps onto tokens one for one.
  2. **Port the board's scale into the look first**, before any section.
     Read the board's numbers and set them as the look's tokens in
     `src/styles/variables/looks.css`:
     - section spacing (`--section-space-main`)
     - the heading sizes and line height (`--h2-min`/`-max`,
       `--h2-line-height`, `--h3-*`)
     - body and intro sizes (`--text-regular-*`, `--text-large-*`)
     - the eyebrow: `--eyebrow-color`, `--eyebrow-tracking`, and the mark's
       `--eyebrow-rule-width`/`-height`/`--eyebrow-mark-gap`
     - the buttons: `--button-border-width`, `--button-primary-shadow`, the
       secondary's border colour

     On the second welder pass every section was "ported" but still read
     off. The cause was the scale: 48px headings where the board had 56,
     body text 18–20px where it had 16–17, eyebrows in full ink where it
     had muted grey, and tighter section spacing.

  3. **Port each section.**
     - Open the board's markup (the `.dc.html`) and copy that section's
       structure and CSS into a demo section file
       (`src/components/sections/<Name>.astro`).
     - Replace raw tags with the building blocks: headings with Heading,
       paragraphs with Text, buttons with Button, photos with Visual.
     - Replace hard-coded values with tokens.
     - Change nothing else. Keep every motif as drawn: seams, stamps,
       ring marks, frames, shadows, +/− marks, notes.
     - Override the building blocks' own defaults where the board differs.
       Each of these drifted on the welder demo:
       - Tab fades and thins the rows that aren't picked.
       - Heading balances its lines and caps them at 30ch (pass
         `balance={false}` and `maxWidth`).
       - Text has an inline 60ch max-width (pass `maxWidth`).
       - `muted` is 75% opacity, not the board's grey (set the colour).
  4. **Check the board against the build before Casey sees anything.**
     - Keep the board in the repo as a static page: `demo/board/<page>.html`
       (the approved canvas's markup, with its images pointing at
       `demo/assets/`).
     - Run `npm run board:compare -- demo/board/home.html http://localhost:4321/`.
       It renders both at 1440, cuts them into their sections in order and
       writes side-by-side sheets (board left, build right) to
       `.board-compare/`. It fails when a section was added, dropped or
       merged.
     - It then checks the text: every piece of text on the board, found by
       its words in the matching build section, with each difference in
       position, size, weight, font, colour or tracking
       (`.board-compare/text.txt`). Fix every line, or say why it stays: a
       real review in place of the board's placeholder words, or copy Casey
       changed after approving the board. The pictures catch a wrong
       layout. The text check catches the numbers a glance misses.
     - The fresh reviewer gets both and marks every section "matches" or
       lists the differences.
     - A difference is a bug, never a judgement call.
  5. **Pages the board didn't draw** (service, contact, reviews, About)
     reuse the board's ported sections, never the starter's templates or
     their stacked default sections.

- **Design first, components second: never force a component** (Casey,
  Dec 2026, a welder demo, after it happened a second time).
  - **What went wrong:** the build reached for the nearest existing
    section for each board section. Each one carried its own design:
    - pill tabs in place of the board's vertical list
    - a soft stat card and a striped quote card in place of a framed
      photo, a big quote and a ruled facts row
    - the map flipped to the other side
    - a darkened full-bleed close in place of the board's photo panel
    - on service pages, a short paragraph beside a tall photo
  - **The result:** the page stopped looking like the board, and quality
    dropped. The starter's primitives (Section, Layout, Heading, Text,
    Button, Visual, the container, tokens and type scale) are always the
    building blocks. Section components are a convenience, not the design.
  - **Before building, write the board-to-build map** in `demo/brief.md`:
    one row per board section, saying how it will be built.
    - Name an existing section only when it renders that section as
      drawn: the same layout, the same parts, the same order, the same
      surfaces.
    - Anything else is built to the board from the primitives as a new
      section (props, no business facts, co-located CSS), and the page
      uses it.
    - "Close enough" is a different design, so it isn't a match.
  - **After building, compare each section** against the board side by
    side, at the same width, before anything is reported. Any difference
    in layout, surface, order or parts is a bug to fix, not a judgement
    call. The fresh reviewer gets the board's screenshot too.
  - **Pages with no board** (service, contact, reviews, About) carry the
    home page's built sections and surfaces, not the starter template's
    defaults. When the template's layout fights the design (a tall photo
    beside a short paragraph), compose the page in the demo instead.
- **Show, then build.** For a visual call (hero treatment, a background,
  mascot vs. photo) send 2–3 quick mockups or screenshots first; build the
  one he picks.
- **Test every page at every width before reporting, not just desktop
  and one phone.** On the remediation demo (Nov 2026) the review cards touched at
  480–928px. Desktop and 390 had both looked fine, and Casey found it.
  For each page (home, every service page, reviews, about, contact):
  1. **Run the automated pass** below at 320, 390, 480, 600, 768, 1024,
     1200 and 1440. It must report nothing but `u-sr-only` labels
     (`TALLPHOTO` included: a photo far taller than its text).
  2. **Look at full-page screenshots** at 1440, 768, 480 and 390 for:
     crops, phone numbers wrapping, text over faces, uneven or missing
     gaps, cramped tiles, and labels colliding on the map.

  Scroll the whole page first so the scroll animations fire. Serve the
  production build (`npm run build`, then `npx wrangler dev`) rather
  than the dev server, which reloads itself after a restart.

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

- **Every claim traceable.** When he asks "where did this come from?",
  answer with the line from their site.
- **Fact-check pass before reporting.** Extract the built pages' text
  (main, nav, footer, meta descriptions, JSON-LD) and check each claim
  against their site, Google profile and reviews, line by line. Traps found
  on a remediation demo (Nov 2026), all from tightening their words:
  - Merging two facts into a new one: "established 1996" + "licensed"
    became "licensed since 1996". Keep each fact as they state it.
  - Adding a verb or channel they never gave: "hire and manage the
    subcontractors" (they say manage), "call or text us" (they never say
    they take texts).
  - Headings that promise more than the content: "What customers say
    about our fire work" over reviews that never mention fire. Name the
    service only when every review shown is about it.
  - Starter placeholders presented as theirs: `priceRange` `$$$` in the
    JSON-LD (set `prospect.priceRange` only from their listing).
  - The previous demo's URL in the JSON-LD: a `SITE_URL` left in your
    local `.env` overrides `src/config/site.shared.mjs` (welder demo, Dec
    2026: every `@id` pointed at the last demo). Keep it unset locally.
  - A `founder` Person with no named owner, or website testimonials shown
    as Google reviews: give `prospect.owner` only from their material, and
    a `meta` of "Review on our website" (platform `website`) for reviews
    from their own site.
  - A detail with no source (a "smell" symptom when the reviews say
    spots in the grout).
    General safety facts (lead is most dangerous to children) are fine;
    list them in the report so Casey knows they are not from their site.
- **Generic fixes and building-block options go into the starter** (one PR
  branch per demo session), merged into the demo branch as you go. The
  demo's own sections stay in the demo.

## Building from an approved design (learned on a coatings demo, Nov 2026)

The coatings demo was built from an approved Artifact design canvas (one board
per page). What made it match, and what cost rounds of fixes:

- **Read the board's markup, not your memory of it.** Before building a
  page, pull the board's section list and copy out of its HTML (the
  `*.dc.html` files: headings, buttons, labels, `alt` texts, icons). Casey
  caught every small thing the build dropped: a download arrow on the
  "Capabilities statement (PDF)" button, the spec rows on case study cards
  (Scope / Size / Contractor), the town names as copper links, a heading
  with no accent word. Diff each section against the markup, including
  icons, labels and button order, before reporting.
- **One board, one screenshot pass.** Screenshot the built page at 1440
  and 390, slice it, and look at it next to the board section by section.
  Check computed styles in the browser when something looks off
  (`getComputedStyle`), before guessing at the CSS.
- **Restart the dev server after every `npm run demo`, and after editing a
  component's `<style is:global>`.** Vite kept serving old copies of edited
  component stylesheets, and after a regenerate the renamed content images
  showed as broken (ImageNotFound). Stop it, `rm -rf node_modules/.vite`,
  start it again. Twice a "bug" was only a stale stylesheet.
- **Match the board's photos by their alt text.** Make a contact sheet of
  the candidate files (sharp, 4×4 tiles) and pick by what the board's alt
  describes. Then check what you picked: the first pass labelled an epoxy
  hallway as polished concrete, used a lobby where the board had an
  arcade, and showed the same room twice on one page from two different
  files.
- **Placeholders in the design** (`[SQ FT]`, `[GC NAME]`, `[CITY]`): keep
  them where the design shows them, and list each one in `confirmOrCut`.
  Where a placeholder sits inside a sentence, write the sentence without
  it, in words that are true from their site ("old flooring", not
  "[EXISTING FLOORING]"). Never invent the number.
- **Keep the demo's builder in the demos repo.** The coatings demo's demo.json was
  written by a script (`demo/build_demo.py`: their services, projects and
  reviews, then a "design overrides" block per page). Keep it, and its
  inputs, on the demo branch: a scratchpad script disappears with the
  session, and every later fix is "edit the builder, re-run".
- **Two buyers, two kinds of page.** A trade that sells to homeowners and
  to contractors gets: the audience page (`audiencePage` in demo.json; spec bar, scopes, equipment,
  case study cards, prequal paperwork, a bid invitation form with
  `fields="bid"`), a "For Contractors" nav button (`audiencePage.navButton`),
  a utility-bar link to the bid form, Residential / Commercial service
  menus (`group`), and commercial service pages with
  `buyer: "contractor"` (bid buttons, specs, benefits, equipment, work,
  upkeep; no reviews or FAQ). Homeowner pages keep the quote pop-up, and
  Casey prefers the pop-up to a separate quote page.
- **Reviews on a service page:** three Google-style cards
  (`ReviewCards`), the reviews that mention that service first. One review
  alone sits narrow, never full width. Say the count ("78 five-star
  reviews on Google"), not a rating word.
- **Hero:** on a desktop screen the cards pulled up under the hero
  (`PathPanels`) must show without scrolling, with no shadow under them.
- **Merging the starter into a demo branch:** conflicts in generated files
  (`src/config/site.ts`, `src/data/preset-pages.ts`) take the demo's
  version, then re-run `npm run demo`; the demo branch has no
  `addons/`, so keep those deleted; conflicts that are only Prettier
  formatting take the starter's side. Run `npx prettier --write
demo/demo.json src/data/service-area-geo.json` before committing.

## Copy rules learned on real demos

- **Contact lines say "we" and "us"**: "Call us", "we'll get back
  to you", "Tell us what you're seeing". Say "text" only when their site
  or profile says the number takes texts, and then set `contact.texts:
true` so the nav reads "Call or text". The owner may not answer the
  phone. Use the owner's name only where it's about them: the story, the
  About page, their license, a "dad who…" line.
- **Service copy is the company, not the owner.** Never say or imply the
  owner does every job ("the owner on every visit", "he does the work
  himself", "when he says he'll be there"): businesses grow and the site
  has to still be true. Write "we": "We tell you what your home needs",
  "When we say we'll be there, we're there". The owner's own story (why
  they started, their family, their values) stays first person on the
  story and About sections; credentials read as the company's ("Acme
  Pest is licensed…").
- **No filler to fill a slot.** No distances from home base, no "we make
  the drive", no restating the town list as a sentence. If a section has
  nothing real to say, leave it out.
- **Hero subtext is a benefit to the customer**, not a list of towns or
  logistics: "Get your home back from ants, mosquitoes and mice, with
  straight answers, a fair price and no hard sell."
- **Region and section names anyone would recognise**, not insider
  nicknames.
- **No time promises** ("same day", "this week") unless their site makes
  them.

## The four questions every page answers

AI assistants (ChatGPT, Claude, Perplexity) and people both need these
stated in plain sentences. Answer them **throughout the site**, on every
page that can be an entry point, not on one dedicated page (Casey's call,
Nov 2026, coatings demo):

1. **What it does** — the service, in plain words.
2. **Where it works** — the city or region, as a sentence, not only a
   town list or a map.
3. **Who it helps** — homeowners, builders, property managers, business
   owners: whoever they really serve.
4. **What happens when you call them** — the next steps after someone
   calls or sends the form.

How to cover them:

- **One plain summary sentence per page**, in the intro paragraph (not the
  headline): "Acme Coatings polishes existing concrete floors for
  homeowners, builders and businesses across Dallas–Fort Worth, from
  Flower Mound."
- **A "what happens when you reach out" strip beside every main call to
  action** — about three steps, only from what their site or the owner
  says (reply time, call, site visit, written quote). Unknown steps get
  [brackets] and go in `confirmOrCut`; the no-time-promises rule still
  applies.
- The home page, every service page, every area page and the contact page
  each answer all four on their own.
- Before reporting, check each page against the four and name any gap.

## Workflow (rough times for the mechanical steps; the design and the check-and-fix loop take as long as they take)

### 1. Branch (1 min)

```sh
git switch main && git pull
git switch -c demo/<slug>
```

- `<slug>`: their business name in kebab-case, up to 30 characters (e.g.
  `acme-electric`).
- Updating an existing demo: `git switch demo/<slug>` and skip to step 5.

### 2. Research their current site (6–8 min)

- **Tools:**
  - WebFetch the homepage, the services page(s), and the about and contact pages.
  - If the site is JS-heavy or WebFetch comes back thin, use the Playwright MCP.
  - Check the Google Business Profile if they link one.
- **What to collect:**
  - legal name
  - phone
  - email (only if published)
  - city/region
  - service areas
  - hours
  - founded year
  - socials
  - their services: 3–4 core ones, merging tiny ones
  - real reviews, with names as shown — **every written review**, not just
    the first few: on Google Maps open the Reviews tab in Playwright, scroll
    the panel and click each "More" (Google only shows text for some; the
    rest are star-only and can't be quoted)
  - what makes them different, in their own words — including any "us vs.
    other companies" section (it feeds `comparison` almost verbatim)
- **Save their site's text** (each page's HTML into the scratch folder).
  Every claim on the demo gets checked against it later ("where did this
  come from?" should take one grep, not a re-crawl).
- **Brand:**
  - **Logo:** download their logo file, the largest PNG/SVG you can find.
    Set `plate: true` if it's dark-on-white.
  - **Colour:** the dominant brand colour from their CSS or logo, as `#rrggbb`.
- **Photos:** pick real job/team photos large enough for a hero (1600px
  wide or more is ideal). Save them all into a scratch `assets/` folder next
  to demo.json. Go through their **Facebook photos** too — trucks, job
  sites, crew, mascots live there, not on the website. The photo viewer
  (`facebook.com/photo/?fbid=…`) serves full size without a login. Ask
  Casey early whether the prospect has more (a wrapped truck, job photos, a
  current logo file): real photos beat every generated one.

### 3. Write the copy (6–8 min)

- Use the `cl-creative-storybrand-copywriter` skill for the home page (hero,
  story, call band; written in the page itself) and each service (hero,
  scope, included, FAQs, CTA; written in its service file).
- Each service's `scope` gets an `intro` line, 2 real `paragraphs` about
  that work (what goes wrong, how they do it, what the customer gets), and
  a **required** `scope.image` + `imageAlt`.
- **No photo twice on one page.** A service page shows its hero, its scope
  photo and its two `included.images`: make all four different (the schema
  can't see duplicates; check the list). Across services, reuse is fine.
- Keep their real facts and their tone. A demo is their business on a better
  site, not a different business.
- **Lengths:**
  - `seo.description` and each `seoDescription`: at most 160 characters.
  - `highlights`: 3 or 4, real proof only (years, the rating, hours they keep); never a filler fourth.
  - `included.images`: exactly 2.
  - Service `faqs`: at least 2.

### 3a. Art direction

Write `demo/brief.md` and show Casey the hero directions: see "The quality
bar" above. The direction and look below are the starting point the brief
builds on.

### 3b. Pick the design direction, the look and the home-service pieces (1 min)

- **The home page** is composed for this business (see "Composing the
  home page"): no preset order. Two leanings to think in, not templates:
  - **Call-driven** (electrical, plumbing, HVAC, pest): the action in the
    hero, the problems people call about, proof close behind.
  - **Bought by looking** (hardscape, decks, remodeling, landscaping):
    their work photos carry the page, a calmer headline, the owner's story.
    Only with strong real photos.

- **`look`**: the existing looks below are a head start by trade, not an
  assignment. A look made from a theme in `references/themes/` (or from
  the business itself) is just as valid; add it to `looks.ts` so the next
  demo can use it (see `src/config/looks.ts`):
  - `fresh`: lawn, pest, cleaning, pool
  - `warm`: HVAC, insulation, remodeling
  - `rugged`: electrical, roofing, plumbing, commercial
  - `natural`: hardscape, landscaping, decks, outdoor living
  - `trusted`: remediation (asbestos, mold, lead), inspection, restoration:
    work bought on trust. Cream paper, a fixed deep-navy ink, calm Fraunces
    headings with the `<strong>` accent in brand-colour italic, pill
    buttons. Give it a warm brand colour (orange, gold, terracotta) for the
    buttons and accents; the navy comes from the look. A mid-tone orange
    gets white button text by default, which is hard to read: set
    `brand.text: "dark"`. Leave the hero's "Since {founded}" badge out when
    the design doesn't have one.
  - `forge`: welding, fabrication, metalwork (a welder demo, from the
    Formwork theme without its condensed capitals).
    - Steel-grey paper and a fixed near-black ink, with calm Bitter slab
      headings. The `<strong>` accent is italic in the heading's own
      colour.
    - Square corners and hard offset ink shadows (no blur).
    - A "stack of dimes" weld bead before every eyebrow, in the brand
      colour.
    - Service pages show the Google-style review cards.
    - Give it one hot accent (an arc orange) with `brand.text: "dark"`.
      A black-and-white logo can take `brand.logo.invert` and
      `size: "large"`.
  - `estate`: high-end decorative work sold to homeowners and contractors
    (a coatings demo). Its home page leads with a full-photo
    hero, path panels, a before-and-after switcher, the commercial side in
    the spotlight, project highlights, a quote band. The look also brings
    its own service pages (before-and-after, options, gallery, stacked
    FAQ, town links) and /projects pages: fill the services' and
    projects' optional fields (`beforeAfter`, `options`, `gallery`,
    `cities`, `cta.steps`; project `summary`, `specs`, `story`) and
    `projectsPage` in demo.json.

  If their current brand clearly fights the default for their trade, pick
  the closer look and say why in your report.

- **Hero options** (pick the posture from `references/layout-playbook.md`
  § 2; these are the mechanics, not a recipe):
  - `variant: "background"` + `overlay: "side"`: the photo on the right
    two-thirds, melting into the dark background behind the text, with the
    form card on top of it. **With the form, the photo is texture, not a
    subject**: a close-up of the trade (a wrench on a P-trap, copper and
    valves, an AC coil, a breaker panel), no posed person — anyone in it
    ends up half behind the card or behind the headline. Generate it
    16:9; it can be moodier than the other photos.
  - Without the form (`ctaStyle: "panel"`), the photo can carry people:
    tech and homeowners on its right half, in the bright style below.
  - `ctaStyle: "form"` (the default): the two-step estimate form on a card
    beside the headline — step 1 is one tap on a service tile (headed
    by the form's question), step 2 just Name, Phone and an optional note. Casey picked two-step
    over a long form: one easy question first, and a lighter-looking hero. `"panel"` is the lighter
    alternative.
  - `proofPosition: "above"` (the default) with `proof: { rating, text:
"5.0 on Google · 14 reviews" }`: the rating as a pill over the headline
    — proof before the pitch. Only with a real rating; no rating, no `proof`.
  - Forms ask for a phone number (`smsOptIn` is on by default for demos).
  - `variant: "split"` when you have a strong portrait job photo instead;
    `imageFit: "cutout"` + `imageBackdrop` for a transparent mascot.
  - Put a **real** offer from their site in `<mark>` in the heading
    ("Call today for <mark>$100 off</mark>"). No offer on their site means no
    `<mark>`.
  - `trust`: only credentials they actually show (licensed & insured, BBB,
    manufacturer dealer), with the seal file as `image` when you have it.
- **Two audiences (homeowners and contractors):** when a prospect sells
  to both, put a PathCards section (two panels under the hero, each linking to its
  side) on the home page and set `audiencePage` in demo.json at the URL
  they already use for that side
  (`"path": "commercial-concrete-coatings"`): scopes, equipment, their
  commercial projects, the prequal paperwork, next steps and a bid form.
  Equipment counts, crew size, square footage and GC names go in
  [brackets] and `confirmOrCut` until they confirm them. Worked example:
  the coatings demo.
- **Qualifying form (screening tire kickers):** `quote.questions` in demo.json
  turns the estimate pop-up into one-tap steps before the contact fields —
  who's asking (homeowner / contractor / property manager / business
  owner), the project, size, timing, and "What have you set aside for this
  project?" with ranges. The ranges are the visitor's answer, not the
  business's prices: pick sensible buckets for the trade, never a "starts
  at" price they didn't publish, and list the buckets in `confirmOrCut` so
  the owner can set them.
- **A place people visit (clinics, offices, showrooms)** — the kit taken
  from a well-built chiropractic site (Nov 2026):
  - `contact.openingHours` — their hours day by day (only what their site or
    Google profile shows; 24-hour times, days not listed are closed) and
    `businessType` — the most specific schema.org type ("Chiropractor",
    "Dentist", "Plumber"; the list is in `src/config/site.ts`). With a
    street address or hours, the contact page shows the office card
    (address, hours table, directions) automatically.
  - An OfficeVisit section — a photo of the place beside that card, before
    the map (home and About).
  - A ProfileSplit section — meet the doctor or owner: portrait, `badge` ("Cum
    laude"), `credentials` tiles (school, license, techniques, languages),
    and `person` for the schema.org Person. Real, public facts only; a
    license number goes in `confirmOrCut` unless their site shows it. After
    the story (home and About).
  - A SpotFinder section — "Where does it hurt?": 3–9 `items`, each an `area`
    on the body figure (head, neck, shoulders, upper-back, lower-back,
    elbows-wrists, hips, knees, ankles-feet), a line, up to two `lists`
    ("Common causes", "How we help") and `links` to their service pages —
    from their own conditions/services pages, never invented. After the
    symptoms, or after the services when there are none.
  - Questions with `multiple: true` ("Where are you hurting?", pick all
    that apply) and `customerStatus` ("New or existing patient?");
    the hero card can ask those questions too.
  - Hero: an old price in `<s>` ("Just <mark>$99</mark> <s>$199</s>", only
    their real offer), `proof.source: "google"` for a Google rating, and
    `edge: "wave"`.
- **Projects:** `projects` (their own jobs, with before/after `photos`)
  builds `/projects` and a page per job, in the nav; a BeforeAfterGallery
  section puts the best pairs on the home page as sliders.
- **Gallery:** when their site has a gallery page, `gallery` in demo.json
  (`{ categories, items }`, shape in the preset README) fills `/gallery`
  with their photos and puts it in the nav. Use their services as the
  categories. Crop off text banners baked into their photos (they often
  carry a second phone number), and leave out a photo whose job you can't
  caption from the photo or their own words. Design the page from the
  board like any other: the starter's `/gallery` page and GalleryBrowser
  are a starting point, not the look. Captions read from a photo go in
  `notes.confirmOrCut`.
- **About page (`/about`):** installed with the other starter pages on the
  first run and added to the nav and footer (`aboutNavLabel` renames the
  nav link; `aboutDescription` writes its llms.txt line, and
  `audiencePage.desc` the audience page's, in place of the generic ones). Design it in `src/pages/about.astro`: an eyebrow, an h1, an
  intro, and longer story paragraphs in the owner's own words (their About
  section, verbatim where you can), then the team, guarantee, process,
  reviews, map and call band as the material supports. Give it a photo of
  its own, not the one the home page's photo band uses, which would show
  twice across the site.
- **The call band:** `CallBand variant="photo-card"` with a wide texture-like job photo
  (a lawn, a roofline, a finished patio). Otherwise leave out `variant` for
  the dark band.
- **Optional home sections:** include each one only when the material is
  real. Leave a section out of the page rather than filling it with
  something made up.
  - `symptoms`: 3 or 4 problems their customers describe ("AC blowing warm
    air", "Water under the sink"), from their FAQ, service pages or reviews.
  - `offer`: an offer **from their site**, with its terms in `note`.
  - `recentWork`: their own job photos, captioned with the town.
  - `guarantee`: their written guarantee or warranty, given a short name.
  - `comparison`: honest rows on how they work versus common industry
    practice. Never name a competitor.
  - `emergency`: only if they really offer 24/7 or after-hours service.
    Their own words go in `text`.
  - `plans`: their maintenance or membership plans, at their real prices.
  - `team`: their real people, with their own photos.
  - `promises`: 3 or 4 promises they really make ("No hard sell", "No
    hidden fees", their license), as tinted cards. Overlaps `comparison`
    (same claims); use one or the other.
  - `expect`: "what to expect" steps, each with its when (`label`: "Today",
    "First visit", "Every season") beside the CTA. Only timings they
    promise: no "same day" or "this week" unless their site says so.
    `proof` is one real figure (`{ value: "100%", label: "Recommend us on
Facebook" }`). It takes the home page's process slot;
    The site-wide process steps (demo.json `process`) still feed the About and
    service pages.
  - `why`: 3–5 reasons as icon rows (`icon` from
    src/data/service-icons.json) beside one big photo not used elsewhere on
    the home page. Sits after the story.
- **Service areas (`areas`):** group every town in `serviceAreas` into 3–4
  regions with names anyone would recognise (a county, "Southwest DFW"; not
  insider nicknames like "Best Southwest"),
  never a page per town. Each town in exactly one region; keep every town
  they really serve. Each region needs 2+ local paragraphs. Add `facts`,
  `reviews` or `jobs` only when they're real (from their site or Casey);
  never filler like distances or "we drive there". Note missing proof in
  `confirmOrCut`. Pests, soil, lakes: only what's true and general;
  list anything inferred in `confirmOrCut`. A region page may only list
  towns that are in `serviceAreas` (a build error names the file
  otherwise). Skip `areas` and there's no hub or region page at all.
- `quote.question` (demo.json) heads step 1 of the estimate form, above the
  service tiles. The default is "What do you need help with?". Phrase it for
  their trade ("What's going on with your AC?").
- **The home page's services section:** ServiceCards (a photo grid) or
  ServiceShowcase (an auto-advancing accordion with the photo swapping
  beside it; it uses each service's `hero.text`, so write that as a full
  sentence).
- **`serviceRadius`:** when they describe their area as a distance ("within
  60 miles of Palmer"), set `{ "center": "Palmer", "miles": 60 }`: the map
  draws that circle and frames itself on it. Then pick `serviceAreas` from
  the towns across the whole circle (their own map, Facebook areas), not just
  the home county.
- **`smsOptIn`:** on by default for demos (forms ask for a phone, with the
  SMS consent box); `false` for email-only.
- **PhotoBand `position`:** `{ x: 50, y: 25 }` (percent) when the
  people in the photo sit high in the frame; check heads aren't cropped.
- **Service-area map:** automatic. `npm run demo` runs the same code as
  `npm run map`: it looks each service area up on OpenStreetMap and draws
  a street map with the towns outlined, writing the generated files in
  `src/data/` (`service-area-geo.json`, `service-radius.json` and the
  lookup cache `service-area-geo.cache.json`). Never hand-edit them;
  commit them with the demo. After changing `serviceAreas` or
  `serviceRadius` in `SITE`, run `npm run map`. A business that lists counties, not towns, can
  list them as such (`"Denton County"`): a name ending in "County" is
  looked up as a county and outlined whole. A miss is cached too: delete the
  cache file after fixing a name. A town it can't find is skipped with a warning;
  check the spelling, or use the town's official name.
- **`license`:** their license number, if their site or the state lookup
  shows it.

### 4. Photos (3–5 min)

Use the first source that works:

1. **Theirs** (always first — their website, then their Facebook): truck, job sites, crew, finished work. Upscale small
   ones with Magnific `images_upscale` (`mode: "ultra-photo"`, 2x) and check
   any lettering survived unchanged. Brighten dark phone shots a little,
   don't restyle them.
2. **Generated** (below), only for the slots their own photos can't fill.
3. **The starter's placeholders** (`src/assets/placeholder-images/`) — a last
   resort, and list it in `confirmOrCut`.

**The generated style Casey approved** (Nano Banana 2.1:
`mode: "imagen-nano-banana-2-1"`, `resolution: "2k"`, 3:2 for cards and
pages, 21:9 for wide bands). Start every prompt with "Bright, modern
commercial photograph shot on a Canon R5 with a 35mm lens, straight
horizon." and end it with "Crisp, clean, high-key lighting, true-to-life
neutral colors, sharp focus, upbeat and natural, like a modern
home-services brand campaign. No vintage grading, no film grain, no haze,
no warm color cast. No text, no logos."

- **Vary the people and the angles.** Not the same tech in the same kind of
  room in every shot: that sameness is what reads as AI. Different techs,
  different ages, different camera angles (eye level, low, over the
  shoulder, top-down), different settings — kitchen, garage, yard,
  restaurant back lot, shop.
- **Mix the framing:** wide scenes with the tech and homeowners, _and_
  close-ups — hands on a fitting, the faucet going in, tools, the finished
  work. Not every photo needs a person posing in the room.
- **Repair shots must look like real jobs.** Neat, staged scenes read as AI
  (a perfectly square hole, tools laid out in rows). Prompt those as a
  "candid documentary photo taken on a phone by a plumber on the job" —
  rough edges, dust, gloves, no faces.
- **Never Magnific One** (`magnific-one`) or any filmic grade: its
  vintage/AI wash is the first thing Casey rejects. Realistic beats
  stylized.
- **Avoid:** cheesy stock poses (clipboard, thumbs up), older-looking leads in the
  hero, tilted or murky shots.
- **Never** a street photo of their house, even when it's their listed
  address.
- **Contact page photo** (the hero image on `src/pages/contact.astro`): sits behind the heading
  under a dark overlay — a trade texture (copper and valves, tools), not a
  person.
- **Their mascot or cartoon** goes on the About page hero (`imageFit=
"cutout"`, transparent PNG via `images_remove_background`), not the home
  hero.
- **Generate a few per slot (`count: 2–3`), make a contact sheet, pick.**
- **Check every photo for correctness at full size, not just the
  thumbnail:** objects built right and in proportion (a trailer's bed square
  on its frame, wheels and axles where they belong — the first plumbing demo's dump
  trailer had its bed twisted sideways and shipped unnoticed), hands, tools,
  pipes that connect, lettering, and heads not cropped at the sizes the site
  uses (tall on desktop, square on phones). Reject and regenerate rather
  than ship one that's "close".

- **One great real photo beats three generated ones.** A slot with no good
  photo gets a design that doesn't need one (big type, a colour band, a
  map), never a weak AI image.

List every generated image in `confirmOrCut`. Every image needs real alt
text.

### 5. Write demo.json and run the script (2 min)

```sh
npm run demo -- --config <path>/demo.json
```

- Keep `demo.json` and its `assets/` folder in the repo at `demo/` (committed
  with the branch), so the demo can be regenerated or promoted later.
- demo.json holds facts and repeated content only: the business, services,
  regions, reviews, FAQs, process steps, rating, quote form, projects. Page
  copy is never in it (an old file with `home` or `audience` keys is
  refused). Schema and a worked example: `presets/local-service/README.md`.
- The script validates first: a bad field is reported as
  `demo.json › services.1.highlights: …`. Fix it and re-run.
- **Step 0 installs the preset's pages into `src/pages/`, only where no
  page exists, and never overwrites one after.** (The first run on a fresh
  starter is the one exception: the preset's home and contact pages replace
  the starter's own.) The installed pages are a scaffold that claims
  nothing about the business, with `[bracketed]` prompts for its facts;
  every run warns "still the scaffold copy" for each page not yet
  rewritten. Everything else it writes
  (`SITE` in `src/config/site.ts`, `src/content/{services,service-areas,
reviews,faqs,projects}/*`, `settings.json` `process`, the nav, the map
  data) is regenerated whole on every run: re-running after an edit to
  demo.json is the normal way to change a fact or a service, and never
  hand-edit those generated files. Pages are the opposite: edit them
  directly in `src/pages/`.

### 6. Build, then the check-and-fix loop

Build, then run the loop from "The quality bar" §3 until it passes. The
checks below are part of every round.

```sh
npm run build && npm run check:content-build && npm run check:links && npm run check:budget
npx wrangler dev   # serves the build locally
```

**Every phone number must be clickable** (a `tel:` link) — the utility
bar's numbers, the CTAs, FAQ answers, footer. Check it: on each page, at
1440 and 390, no visible text matching a phone number outside an
`a[href^="tel:"]`.

Screenshot at 1440 and 390 wide with the Playwright MCP:

- home
- one service page
- contact
- the estimate modal

Scroll the page first so the scroll animations fire. Fix anything off by
editing the page, or demo.json and re-running for facts and content,
especially:

- a logo that's too small or that vanishes (try `plate`)
- an unreadable brand colour
- a hero photo that crops badly

### 7. Commit and push (1 min)

```sh
git add -A && git commit -m "Demo: <Business name>"
git push -u origin demo/<slug>
```

### 8. Verify the live preview (5–9 min)

1. Wait for the Workers Builds preview build to finish.
2. Open the preview URL, from the Worker's Previews section or the script's output.
3. If the real URL differs from the one the script printed, follow
   docs/demo-mode.md §2.
4. Then check:
   - `curl -sI <url> | grep -i x-robots` shows `noindex`.
   - The banner links to the see-how-it-works-demo page (no quiz; the video and calendar show straight away).
   - **Send one test lead** from the form and confirm it arrived in the GHL
     demo sub-account. The form always shows success, so this is the only
     way to know.

### 9. Report to Casey

Give Casey:

- **The preview URL.**
- **Screenshots** (desktop and mobile).
- **The `confirmOrCut` list,** as a short checklist to clear before sending.
- **The chat widget** shows on every demo when `ghlChatWidgetId` is in
  `demo.defaults.json` (chats land in the demo GHL inbox).
- **The extras:** the footer's "Also included" column links the review
  request page (`/leave-a-review`), the follow-up discount page
  (`/get-your-discount`) and the client tools (`/tools`, behind
  the shared demo password from docs/demo-mode.md). Set `reviewsUrl` in
  demo.json to their real review page (Google, else Facebook), or 5 stars
  opens the feedback form instead of sending them there.
- **A one-line message he can send the prospect** (e.g. "I put together a
  quick look at what your site could be — <url>").

## Cleaning up old demos

To list them: `git branch -r --list 'origin/demo/*'`.

For each demo Casey says is dead:

```sh
npx wrangler preview delete --name demo-<slug>
git push origin --delete demo/<slug>
```

## When a prospect signs

The demo branch becomes the client's site; follow docs/demo-mode.md,
"When a prospect signs":

1. Push `demo/<slug>` as `main` of the client's new repo (it shares the
   starter's history, so starter updates still merge).
2. Set `SITE.demo` to `null` in `src/config/site.ts`.
3. Run `/setup` for the real-site settings.
4. Work through `confirmOrCut` with the client and clear it.

Their demo.json and assets stay in the repo as the record of the facts.
