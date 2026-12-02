# Layout playbook: how a designed page is put together

Read at art direction, before composing the home page. Adapted from
[Hallmark](https://github.com/nutlope/hallmark)'s anatomy, layout and craft
references (MIT, `themes/LICENSE-hallmark`) and mapped onto this
starter's section components (`component-api` skill,
`references/local-service.md`).

**Where this sits:** there is no default page order. SKILL.md's
"Composing the home page" lists what every home page needs and when an
optional section earns its place; this file is how to shape and treat
those sections, for any business (a contractor, a clinic, a restaurant,
a shop, a gym). When Casey
names a demo or site to match, match it; nothing here overrides that.

## 1. The job decides the page

Name what the visitor comes to do. It sets where the action lives, which
sections are the category's own, and how the page ends. The nav carries
the job's own action word, the hero shows the thing itself, and proof
comes in the category's own form (reviews, real jobs, licences), never a
generic band of numbers.

- **Call or get a quote** (trades, cleaning, pest, roofing, remediation):
  the phone and the quote button in the nav and the hero, repeated beside
  the services and at the close. Sections: the services, the problems in
  the homeowner's words, real jobs, reviews, where they work, what happens
  after you call. **Ends:** the quote form or the call band, with the
  phone.
- **Hire for a project** (remodeling, hardscape, custom builds, design):
  the work _is_ the page. A consultation button in the nav and once more
  after the work. Sections: projects with pictures (one opened as a case,
  before and after where they have it), what they build as a short list,
  how a project runs, who does it. **Ends:** the consultation ask, the
  service area.
- **Book** (clinic, salon, med spa, trainer, class): the booking button or
  the next free times in the nav and the hero, repeated beside the
  services or the schedule. Sections: the room or the person (a real
  photo, little or no heading), the services with prices if they publish
  them, the provider's profile and credentials, how to find it, hours and
  address as a section of their own. **Ends:** hours, address and the
  booking again.
- **Visit** (shop, restaurant, showroom, venue): today's hours and the
  address in the nav or hero. Sections: what is on now (the menu, the
  shelves, the showroom) as the lead picture, the menu or range as rows
  with prices, getting there. **Ends:** visit information and the map.
- **Join** (gym, club, church, membership): join or "your first visit" in
  the hero. Sections: what a session is like, shown; when and where as a
  schedule; membership options with prices; first-visit guidance.
  **Ends:** the first visit or the options.

Practical facts the job needs and the business doesn't publish (hours, a
price) are never invented: leave the slot out and list it in
`notes.confirmOrCut`.

## 2. The hero: pick a posture

Text beside a photo is the most common generated hero. Take it when the
photo is the strongest thing the business has, and pick it on purpose.

| Posture      | What it is                                                                                                         | Good for                                                                              |
| ------------ | ------------------------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------------------------- |
| **Split**    | text on about five columns, a big photo on seven, 60–75% of the screen tall                                        | one great photo of the work or the person (Hero `split`)                              |
| **Poster**   | a full-bleed photo, the text low-left or on its calmest side over a scrim                                          | strong real photos, outdoor and project work (Hero `background`, `overlay: "side"`)   |
| **Ledge**    | a tall photo field, the headline resting at its base                                                               | landscapes, pools, big finished jobs                                                  |
| **Counter**  | the action is the visual: the quote form, the booking times or the offer set large beside a shorter headline       | call-driven trades, clinics (the contractor hero with its form is this)               |
| **Layered**  | the photo cut into background, subject and sometimes foreground, moving at slightly different speeds as you scroll | only when Casey opted in and a photo has a clean subject (`peak-and-layered-hero.md`) |
| **Corridor** | one centred column, the headline larger than usual, no photo or a quiet one                                        | thin photo material; trust-led businesses                                             |
| **Banner**   | 50–60% of the screen, the first section showing above the fold                                                     | service pages, inner pages                                                            |

On every posture: the headline (about seven words), one sentence and one
or two actions; all visible at 1280 x 800. The hero fills its screen and
only its screen; spare height goes into a bigger photo or headline, never
more copy.

## 3. Compositions, and the components that make them

A page uses four to six different compositions and never the same one
twice in a row. Decide the section's content first, then the composition
that shows it best.

| Composition   | What it is                                                                                           | Starter components                                                                             |
| ------------- | ---------------------------------------------------------------------------------------------------- | ---------------------------------------------------------------------------------------------- |
| **Split**     | text beside a photo 440px+ tall; change the ratio between two splits, swap sides once a page at most | SplitSection, StorySplit, ProfileSplit, WorkScope, IncludedList, FeatureSpotlight, OfficeVisit |
| **Showcase**  | one photo across the full width (16:9 to 21:9), at most two smaller ones under it at uneven sizes    | PhotoBand, FactPhoto, BeforeAfterGallery (one pair)                                            |
| **Grid**      | three or four items across, each with its photo or a title big enough to carry the cell              | ServiceCards, TeamGrid, MaintenancePlans, CaseStudyCards                                       |
| **Bento**     | four to six tiles in mixed spans, one clearly the lead                                               | FeatureTiles                                                                                   |
| **Rows**      | full-width rows parted by hairlines, a title on the left, its line on the right                      | RuledList, FAQ, CheckList `ruled`                                                              |
| **Table**     | four or five rows, numbers aligned                                                                   | ComparisonTable, Pricing                                                                       |
| **Figures**   | three or four real numbers set large, parted by hairlines                                            | StatsStrip (`ruled`, `spec`)                                                                   |
| **Steps**     | three or four stages of a process the customer really goes through                                   | ProcessSteps, HowItWorks, ExpectTimeline, StepList                                             |
| **Statement** | one sentence across eight to ten columns at section size, once a page                                | SingleTestimonial, a heading-only band                                                         |
| **Band**      | a change of paper edge to edge holding the job's action                                              | CallBand, QuoteBand, EmergencyBand, OfferBand                                                  |
| **Form**      | the fields beside a heading and two to four facts                                                    | LeadFormSection                                                                                |
| **Rail**      | a run past the container edge, swipeable                                                             | SwipeRow, Reviews `marquee`, RecentWork                                                        |
| **Switcher**  | one area with two to five states behind tabs                                                         | ConcernTabs, SwatchPicker, SpotFinder                                                          |
| **Index**     | a dense list of the business's own items with their facts                                            | TownFinder, ProjectBrowser                                                                     |
| **Offer**     | the thing for sale with what a buyer needs to decide                                                 | OfferBand, MaintenancePlans, Guarantee                                                         |

A composition the starter lacks becomes a reusable section by PR (SKILL.md,
"New sections").

**A section has mass.** Below the hero every section has a body that fills
about ten of twelve columns and carries weight: a photo 360px+ tall, a set
of three or four, a list or table of three rows, a working control, or a
statement. A heading and a paragraph are a heading block, not a section;
pair it with a photo, split it, or merge it.

## 4. Opening a section

The reflex is a small label above every heading. Ask _what does the reader
not know yet?_ If nothing, open with nothing. Ways in, besides an eyebrow:

1. **Nothing:** space above, the heading flush. Often the best.
2. **A heading that names its subject** in the first two words.
3. **A lead-in** in heavier weight inside the first paragraph.
4. **A rule that works:** a hairline, a heavy ink bar, a colour edge;
   one divider language, varied in weight and placement.
5. **A numeral at graphic scale,** once a page, only when the number is
   real and is the point (years in business, a price that is the offer).
6. **A real numbered list** when the sequence is genuine.
7. **A caption under** the content instead of a label above it.
8. **A change of paper:** the band's edge is the break.
9. **A sticky heading** that stays while its content scrolls.

An eyebrow is legal when it carries a fact the heading lacks (the town,
the trade, the date). Use one opening, or two alternating; three is noise.

## 5. Rhythm down the page

- **Never more than two neighbours with the same skeleton.** A page of
  heading-then-block, heading-then-block reads as a template however good
  each block is.
- **Pace:** a dense section (a grid, a table, a bento) is followed by a
  quiet one (a statement, a showcase, a photo band).
- **Photos take a quarter to a third of the page below the hero,** never
  two photo-led sections in a row. The sections between are carried by
  type, rules, colour, a list, a table: the look's "range" (see the theme
  files' Range section for ideas).
- **Gaps vary:** bands and paper changes in some places, rules in others,
  bigger gaps around heavy sections. Space is earned by mass: a big gap
  under a small section is a hole.
- **Centred heading groups never outnumber left-aligned ones.**
- **Steps and stats are a choice,** not a default: steps for a process the
  customer goes through, a stats row only for numbers the business states.

## 6. How pages end

In the order real local sites use them: the hero's action again in a
band (the quote, the call, the booking); practical details (hours,
address, the map, the towns); more of the work; a short trust tail (the
guarantee, licences, a review). Never an email sign-up as the close unless
the business really sends something people want.

## 7. Copy that a design review catches

- **Section headings say what the visitor will see or get** ("Roofs we
  replaced in Plano this spring"), never a category label ("Our Work",
  "Why Choose Us").
- **Three tests a line:** can the reader picture it, could it be proven
  false, could only this business say it.
- **Buttons are the verb of the action:** "Get a roof quote", "Book a
  cleaning", not "Learn more" beside every primary.
