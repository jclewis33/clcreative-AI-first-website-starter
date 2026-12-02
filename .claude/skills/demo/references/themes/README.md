# Direction references: 20 themes from Hallmark

Twenty finished art directions, each a short file and a picture of a page
built in it. They come from [Hallmark](https://github.com/nutlope/hallmark)
(MIT, `LICENSE-hallmark`, copied at commit `04977e1`), picked from its 50
for the businesses CL Creative demos: trades, outdoor work, interiors,
health, food and local shops. The full catalog is at
[usehallmark.com](https://www.usehallmark.com).

**Use them at art direction (SKILL.md, "1. Art direction"), as a source
for the look, never as a layout.** A theme is a material: paper, ink,
faces, surfaces, photo treatment, how controls feel. It says nothing about
which sections a page has or in what order; that comes from the business
and `../layout-playbook.md`.

## How to use one

1. **Shortlist two or three** from the index below by the business's
   trade and feel, then **open their `.jpg` pictures** and look. The
   picture is the quality bar: is our demo as finished as that page?
2. **Pick one and say why** in `demo/brief.md` ("Terrazzo: the tile and
   stone they install, photographed flat, with one rust signal"). Or use
   none and design from the business; the themes are a head start, not a
   requirement.
3. **Translate it into a look, never paste its CSS.** The starter's system
   wins on every mechanism:
   - **Paper and ink** become the look's neutral swatches in
     `src/styles/variables/looks.css` (the theme gives OKLCH values; keep
     them as OKLCH or convert).
   - **The accent stays the client's brand colour** (`--color-brand-500`).
     Take the theme's accent only when the client has no usable brand
     colour, and say so in `notes.confirmOrCut`. Check every text pairing
     against the contrast rules in CLAUDE.md.
   - **Faces** go in through the Astro Fonts API (local woff2 in
     `src/assets/fonts/`, an entry in `astro.config.mjs`, the variable in
     the look's `fonts`), like the existing looks. Add the face in the
     starter so the next demo has it.
   - **Radius, rules, shadow and button shape** map to the look's token
     overrides (`--radius-*`, border widths, the button tokens).
   - **The `photo:` line** (`natural`, `muted`, `mono`, `duotone`, with
     `sat=`/`con=`/`exp=` adjustments) is a CSS filter on the demo's
     photos. Apply it only when the business's own photos survive it: a
     black-and-white treatment flatters concrete and steel, never food or
     a lawn.
   - **Range** (what the material makes without a photo) is the most
     useful part for section design: it names the type-led and rule-led
     sections that keep the page from being a photo gallery. Build them
     from our section components and variants.
4. **Ignore the Hallmark machinery:** gate numbers in brackets like
   `(55a)`, `texture.md`, the stamp, `theme.mjs`, `--text-display-s` and
   the other scale names (use our `--text-*` and `--space-*` tokens), and
   the Build hint's class names. Read the build hint for what makes the
   material recognisable, then write it in our classes.

**Casey's calls beat a theme.** Headlines in huge condensed capitals were
rejected on the remediation demo ("the text is so bold"): the
condensed-caps themes below (Formwork, Broadside, Sport, Piste, Darkroom)
are worth taking for their paper, rules, photo treatment and controls,
with a calmer display face, unless the business's own brand is already
set that way. The design bar in SKILL.md wins over any theme file.

## Index

| Theme                     | Suits                                                     | Material                                                                                                                                              |
| ------------------------- | --------------------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------- |
| [formwork](formwork.md)   | concrete, construction, fabrication, civil                | warm grey concrete paper, near-black ink, Oswald capitals over Archivo, square cast edges and hard shadows, black-and-white photos, one safety orange |
| [blueprint](blueprint.md) | architects, builders, engineering, interiors, surveying   | prussian-blue sheet, white line ink, Chakra Petch over IBM Plex Sans, keylines and dimension strings, cyanotype photos                                |
| [broadside](broadside.md) | auctions, equipment, rugged trades, markets, town notices | grained buff stock, near-black ink, wood-type capitals over Archivo Narrow, heavy and fine ink rules, one vermilion                                   |
| [terrazzo](terrazzo.md)   | tile, stone, countertops, flooring, timber, interiors     | off-white paper, white cards ruled in ink on a hard offset, wide Syne over Onest, surfaces photographed flat in true colour, one rust                 |
| [atelier](atelier.md)     | high-end remodeling, furniture, design-build, galleries   | limewash paper, deep umber ink, light Sentient serif over Hanken Grotesk, hairlines, matted prints in warm daylight, one slate                        |
| [garden](garden.md)       | landscaping, nurseries, garden centres, orchards          | warm oat paper, deep green ink, Vollkorn over Hanken Grotesk, hairlines and moss or clay tints, daylight photos, one leaf green                       |
| [hedgerow](hedgerow.md)   | premium landscaping, outdoor living, breweries, nature    | deep leaf-green paper, cream ink, Prata serif over Manrope, low-key true-colour photos, square surfaces with pill controls, one chartreuse            |
| [solstice](solstice.md)   | farms, wineries, seasonal businesses, markets             | cream paper, warm brown ink, Yeseva One over Archivo, gold hairlines and hard paper shadows, low warm light, one vermilion                            |
| [refract](refract.md)     | pool service, spas, med spas, optometry, skincare         | sunlit white plaster, deep pool-blue ink, light Funnel Display, clear surfaces with tinted shadows, one water blue                                    |
| [dose](dose.md)           | clinics, dental, chiropractic, physio, pharmacy, care     | warm morning paper with grain, green-black ink, Schibsted Grotesk over Instrument Sans, moulded controls, one pharmacy green                          |
| [ink](ink.md)             | churches, non-profits, civic, community groups            | white paper, hue-less black, Epilogue bold over regular, hairline rules and state pills, one teal                                                     |
| [sport](sport.md)         | gyms, trainers, leagues, sports clubs                     | cool concrete paper, blue-black ink, uppercase Saira Condensed over Albert Sans, two-weight rules, one volt fill                                      |
| [piste](piste.md)         | outdoor services, seasonal work, rentals, resorts         | snow-white paper, cold black ink, Barlow Condensed caps over Barlow, square edges on 2px rules, one cobalt                                            |
| [halftone](halftone.md)   | restaurants, food trucks, drinks, print shops             | butter-cream stock, brown-black ink, Ultra slab over Chivo, thick rules and square wells, one vermilion solid and halftone                            |
| [vellum](vellum.md)       | bakeries, coffee, heritage and artisan shops              | parchment paper, umber ink, blackletter heads over Hanken Grotesk, hairline and double rules, one ultramarine                                         |
| [spore](spore.md)         | restaurants, wine bars, specialty food                    | coffee-black ground with grain, parchment ink, Young Serif over Instrument Sans, soft pills, lamp-lit photos, one oyster pink                         |
| [squeeze](squeeze.md)     | grocers, produce, delivery, cheerful food brands          | forest-green paper, warm white ink, Gabarito over Manrope, soft rounded tiles, bright close photos, peach controls                                    |
| [werkstatt](werkstatt.md) | trade schools, classes, workshops, academies              | warm putty ground, near-black ink, Jost capitals over Karla, boxed ink rules, flat ultramarine, vermilion and yellow                                  |
| [loom](loom.md)           | upholstery, tailoring, textiles, handmade goods           | ecru paper, warm near-black ink, Libre Caslon Display over Hanken Grotesk, thin rules, cloth photographed close, one indigo                           |
| [darkroom](darkroom.md)   | photographers, videographers, print studios               | warm print-black ground with grain, fibre-white ink, condensed hairline capitals over Barlow, deep black-and-white prints, one amber                  |

No theme here fits? Write the direction from the business itself (their
truck, their logo, their town, their materials) with the same parts a theme
has: paper, ink, faces, surfaces, photo treatment, range, controls, motion,
voice. That is the brief's job either way.
