# Design tells: what makes a page read as machine-made

The checklist for the check-and-fix loop and the fresh reviewer. Each line
is a **tell** (what gives a generated page away) and its **fix**. Adapted
from the gates in [Hallmark](https://github.com/nutlope/hallmark) (MIT,
`themes/LICENSE-hallmark`), trimmed to what applies to a local-service
demo built on this starter.

**What wins when this list disagrees:**

1. Casey's design bar and design rules in SKILL.md (they come from real
   demos he approved or rejected).
2. CLAUDE.md for code: tokens, `minmax(0, 1fr)`, contrast pairings, alt
   text, focus states and reduced motion are enforced there, so they are
   left out here.
3. This list.

## Where Casey's bar overrides Hallmark

Hallmark bans these outright. Here they are allowed, with a limit, because
Casey chose them:

- **Eyebrows.** The design bar uses small eyebrows with a short rule. The
  tell is an eyebrow over _every_ heading, the reflex. Give one only when
  it carries something the heading lacks (the town, the trade, a real
  date or count); otherwise open the section another way
  (`layout-playbook.md`, "Opening a section"). A page where every section
  has one fails.
- **One italic or accent phrase in a heading.** Allowed (the `trusted`
  look is built on it). The tell is doing it in every heading. Hero and at
  most one or two section heads.
- **Huge condensed capitals.** Hallmark allows them; Casey rejected them
  for headlines. Calm, sentence-case headlines unless the business's own
  brand is set in caps.

## Colour and surface

- **The named AI look:** cream paper, a high-contrast serif display and a
  terracotta or clay accent, together. The `trusted` look with an orange
  brand colour is exactly this. Fix: move one axis, the accent first (a
  deeper or cooler brand shade, or a second colour from their truck or
  logo), the paper second, the display face last. Leave it only when it
  is the business's real brand.
- **Gradients:** purple-to-blue, purple-to-pink or cyan-on-dark anywhere,
  gradient text, or a gradient block where a photo belongs. Fix: one
  hue, solid ink, a real photo.
- **Glow and wash:** blurred orbs, mesh or aurora blobs behind text,
  radial halos, coloured glow shadows on dark. Fix: a solid or grained
  surface; shadows with offset and blur.
- **Accent everywhere:** the brand colour past about 5% of any screen
  outside a deliberate brand band. Fix: buttons, one figure, the focus
  ring; colour bands as whole sections, not sprinkled.
- **Stock palette:** a framework default (indigo-500, slate-900) where
  the client's colour belongs.

## Type

- **A system face as the display** (Inter, Roboto, Open Sans, Poppins,
  Lato, Montserrat by default). Fix: a display face picked for this
  business (the brief's job).
- **More than three families** on a page.
- **Mono as costume:** monospace on labels, captions or meta when the
  content is not a code, a measurement or a figure. (The `studio` look's
  mono labels are its material; leave them there.)
- **Tracked capitals on everything:** every label, chip, tag and nav link
  in letter-spaced caps. One label voice, used sparingly.
- **Prose too wide or too narrow:** paragraphs outside about 45 to 75
  characters a line.
- **Cramped heads:** a heading closer to the content above it than to
  what it heads. Twice the space above as below.
- **Section heads too small:** the typical `h2` under about 40px at 1440.

## Structure and layout

- **The AI template:** hero, three features, a call to action, footer.
  Fix: build from the business's job and material
  (`layout-playbook.md`).
- **A near-copy of a recent demo** that Casey didn't ask for: the same
  look, the same hero and the same section order, all three. Sharing
  components or one of those three is fine, and when Casey says "like the
  X demo", matching it is the job (SKILL.md, "Past demos").
- **Card tells:** three equal columns of icon-above-heading tiles; an
  icon in a rounded tile over every heading; a thick coloured stripe on
  the side of a card. Fix: vary widths and heights, photos instead of
  icons, inline icons, hairlines.
- **A card inside a card.** One containment layer.
- **Same separator everywhere:** every section parted by the same gap on
  the same paper. Fix: vary bands, rules and gaps down the page.
- **Same skeleton three times:** heading-then-block, heading-then-block,
  heading-then-block. Never more than two neighbours alike.
- **The thin section:** below the hero, a heading and a paragraph with
  the right half empty, or a section with no mass (no photo 300px tall,
  no set of three, no list or table of three rows, no statement). Fix:
  widen it, add a real photo, set a statement, or merge it into a
  neighbour.
- **Everything centred.** Never more centred heading groups than
  left-aligned ones.
- **Steps and stat rows by default.** Steps only for a process the
  customer really goes through; a figures row only for numbers the
  business states (the non-negotiables already ban invented ones).

## Hero

- **Not on one screen:** the headline, one sentence, the primary action
  and the photo's subject not all visible at 1280 x 800 without scrolling.
- **Too much text:** more than the headline, one sentence and one or two
  actions before the fold (a trust row under it is fine).
- **Dead band:** more than about 160px of nothing between the hero's
  lowest content and the fold. Fix: grow the photo or the headline,
  never add copy.
- **Everything on one centred axis:** title, line, button and photo all
  stacked down the middle. Break one alignment.
- **Centred white type over a busy photo.** Put text on the photo's
  calmest part over a scrim from the text's side.

## Imagery

- **Drawn illustrations:** an SVG or CSS drawing of a house, van, person,
  tool, plant or scene past icon size. Fix: their photo. (The real street
  map is fine; a drawn map is not, per SKILL.md.)
- **The empty picture:** a coloured or gradient box where a photo should
  be.
- **Photo wall:** photos covering more than about a third of the page
  below the hero, or two photo-led sections in a row. Follow a photo with
  a section carried by type, rules, colour or a list.
- **Small photos:** a photo at thumbnail size reads as clip art. Big (six
  of twelve columns, 440px tall or more) or not at all; sets of four or
  more may run smaller, each with its fact.
- **Weak photo test:** delete the photo in your head; if the screen says
  the same thing, it is too weak or too small.
- **Illustration packs, 3D blobs, isometric scenes, stock faces as
  proof.**

## Chrome and copy

(The voice rules in the copywriter skill's `references/human-voice.md`
cover copy in full; these are the ones a design review catches.)

- **Buzzwords:** seamless, robust, empower, elevate, effortless, unlock,
  world-class, best-in-class, industry-leading, next-level.
- **Category-label headings:** "Our Services", "Why Choose Us", "About
  Us", "Features". A heading says what the visitor will see or get, in
  the business's nouns.
- **The swap test:** a heading that would pass unchanged on a
  competitor's site. Rewrite with a noun only this business has: the
  town, the material, the job, the result.
- **Template punctuation:** meta joined with middle dots (`A · B · C`),
  arrows glued to link text (`Learn more →`), decorative status dots.
- **Decoration text:** scroll cues, rotated side text, `01 / 04` counters
  on tiles, a strip of tiny caps under the hero.
- **Chrome by reflex:** the default nav and the four-column footer with a
  social row, chosen without thought. Fine when it is the right call;
  decide it.
- **The stock close:** an email sign-up as the last section. A demo ends
  on the job: the quote form, the call, the booking, the service area.
- **The echo:** one fact (a phone number aside) repeated in four or more
  sections, or a section whose last line restates its heading.
- **A fake send:** a form that shows "Thanks!" with nothing behind it.

## Motion and interaction

- **The same hover lift or scale on every card,** or an image that zooms
  on hover. One signal per element, on the container.
- **Bounce or overshoot easing** on UI state. Ease-out.
- **Auto-rotating content** with no pause on hover and focus.
- **Content hidden until a script runs** (blank page if JS fails). The
  starter's `data-fade-*` attributes already handle this; don't hand-roll
  `opacity: 0` reveals.
- **More than one reveal style on a page.** Pick one.
