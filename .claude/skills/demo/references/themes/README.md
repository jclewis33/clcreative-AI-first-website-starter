# Direction references: Hallmark's 50 themes

Fifty finished art directions, each a short file and a picture of a page
built in it, from [Hallmark](https://github.com/nutlope/hallmark) (MIT,
`LICENSE-hallmark`, copied at commit `04977e1`). They are also online at
[usehallmark.com](https://www.usehallmark.com).

**All 50 are fair game for any client.** The index is split only to make
shortlisting faster: the first group was made for trades, outdoor work,
interiors, health and food; the second was made for other fields
(publishing, music, events, software) but many fit a local business with
that feel. A bar, record shop or venue might take Overprint or Pasteup;
a bookstore or law office Newsprint or Specimen; a salon or boutique
Studio or Bloom; a gym Sport or Brutal; a tutoring centre Hum or
Werkstatt. Not every local business should look like a contractor: pick
by the business's feel, not by which group a theme sits in.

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

### Made for trades, outdoor, interiors, health and food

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

### Made for other fields (use them just as freely)

| Theme                         | Made for                                                 | Material                                                                                                                                                                                                                                                                         |
| ----------------------------- | -------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| [almanac](almanac.md)         | almanac, yearbook, field guide, reference                | cool slate stock with a pale printed sheet, blue-black ink, Hanken Grotesk heads over Newsreader prose with mono figures, two rule weights and square corners, one chart magenta                                                                                                 |
| [arcade](arcade.md)           | game, indie, game studio, launch party                   | aubergine CRT ground, lilac-white ink, Bungee capitals split in RGB over Chivo, Silkscreen figures, hard offset shadows, ember and acid signals                                                                                                                                  |
| [bloom](bloom.md)             | generative, ai creative, music, song                     | warm off-white paper with grain and a generated working grid, two quiet terracotta blooms, warm umber ink, Ranade with one roman Gambarino figure, rubber and cased parts lit from above, part tones on rounded clips                                                            |
| [brutal](brutal.md)           | brutalist, raw, bold, high-contrast                      | near-white poster stock, near-black ink as 3px rules, boxed cells and solid fills, uppercase Libre Franklin 900 over its 400, zero radius, one acid-yellow fill                                                                                                                  |
| [carnival](carnival.md)       | record label, podcast, comedy, indie                     | tinted paper, deep warm ink, Big Shoulders Display 800 capitals set poster-large over Golos Text, 2px rules, a hard 4px ink shadow, two accents that compete as whole fields                                                                                                     |
| [cobalt](cobalt.md)           | api, sdk, cli, dev tool                                  | cool near-white paper, blue-grey ink and hairlines, Familjen Grotesk over IBM Plex Sans, a generated ASCII field on an 8 by 16 cell, keycaps and cut-corner panels, JetBrains Mono on graphite, one electric cobalt signal                                                       |
| [console](console.md)         | lab, laboratory, protocol, experiment                    | graphite ground in three lightness steps, pale ink, hairline panels cut from one surface, Host Grotesk 500 for reading, Atkinson Hyperlegible Mono for what was measured, amber for a person and cool blue for an instrument                                                     |
| [coral](coral.md)             | saas, platform, billing, payments                        | warm grey paper and a felt desk, cotton stationery lit from the left, General Sans throughout with Geist Mono figures, letterpress card controls, coral pressed into the stock for the one settled state                                                                         |
| [dusk](dusk.md)               | treasury, banking, fintech, payments                     | a real landscape at the turn of the light behind the hero, slate below it, the product in smoked glass with a lit top edge, Wix Madefor Display at a quiet weight over Wix Madefor Text, bone wells for light surfaces, one periwinkle signal and one apricot                    |
| [editorial](editorial.md)     | magazine, editorial, feature, culture                    | warm white uncoated stock, printed black ink with a cool tilt, Bricolage Grotesque condensed at 800 over Source Serif 4, square corners, a heavy ink rule over 1px hairlines, one printer's green                                                                                |
| [furrow](furrow.md)           | farm, agriculture, land, field                           | warm manila paper, near-black ink in rules, a generated survey map in sienna contours and slate water, Red Hat Display 600 over Red Hat Text with Red Hat Mono figures, moulded 6px keys, a waterproof notebook card, one tangerine signal and a grass green for what is in date |
| [grid](grid.md)               | identity, brand system, wayfinding, signage              | white poster stock, blue-black ink, Radio Canada Big 700 in sentence case over Radio Canada, flat fields of ultramarine and one Swiss red mark, no strokes                                                                                                                       |
| [hum](hum.md)                 | daily, habit, streak, practice                           | grained cream paper pulled toward pear-yellow, torn paper edges with a pale fibre core, card-stock controls that press down, blue-black ink, Chillax throughout, three accents that never blend and a mint for growth                                                            |
| [kiln](kiln.md)               | kiln, ceramics, pottery, firing                          | near-black ground, cream ink, Boska over Geist, smoked wells, photographs lit by the work, a heat ramp that marks temperature, one ember signal                                                                                                                                  |
| [lumen](lumen.md)             | inference, model, llm, ai tool                           | violet-black ground, near-white ink, lowercase Instrument Serif heads a step large over Geist and Geist Mono, hairline wells, a faint blueprint grid, one molten brass signal and one rose verb                                                                                  |
| [manifesto](manifesto.md)     | manifesto, statement, declaration, principles            | warm near-black ground, warm off-white ink, Anton capitals at poster size leaded tight over a quiet Public Sans body, hairlines, a heavy ink bar and square edges, one fighting red                                                                                              |
| [midnight](midnight.md)       | render, 3d, animation, vfx                               | midnight-blue ground to every edge, cool white ink, Mona Sans expanded at 300 over its normal width, square-cut surfaces in lightness steps, photographs as moonlight, one azure signal                                                                                          |
| [newsprint](newsprint.md)     | newspaper, broadsheet, journalism, publication           | pale newsprint stock, warm black ink, Zilla Slab heads over a Spectral body with Libre Franklin agate for listed figures, justified columns under hairline column rules, a double rule, one dried-brick signal                                                                   |
| [overprint](overprint.md)     | venue, gigs, live music, festival                        | grey newsprint stock, near-black ink, wide heavy Anybody capitals over Archivo, flat square fills, a teal pass and an orange pass that print moss where they cross, photographs pulled through one pass                                                                          |
| [pasteup](pasteup.md)         | zine, fair, market, festival                             | kraft board, a fibre wash, near-black toner, League Gothic capitals over a Newsreader galley, white copy paper on paper lifts, hard ink offsets, one sheet of fluorescent yellow                                                                                                 |
| [ribbon](ribbon.md)           | sleep, sound, soundscape, audio                          | warm off-white or blue-black night, Instrument Sans at a quiet weight over Figtree, machined parts lit from above, the hour drawn as light on a generated canvas, one signal                                                                                                     |
| [rim](rim.md)                 | space, satellite, earth observation, orbit               | warm black paper, warm off-white ink, Switzer 500 with Geist Mono for every measurement, square hairline surfaces, the earth photographed straight down, an orange signal and a sky-blue second                                                                                  |
| [riso](riso.md)               | risograph, riso, print studio, print fair                | bright uncoated stock and no black, a medium blue drum for every word, a fluorescent pink drum for the fills, purple where they cross, Cabinet Grotesk 800 over Literata, grain, one word a hair out of register                                                                 |
| [specimen](specimen.md)       | typography, type specimen, foundry, letterform           | warm oat paper, warm near-black ink, razor-hairline Bodoni Moda over Geist, square 1px rules, one ink-blue signal that also draws the metric guides                                                                                                                              |
| [sticker](sticker.md)         | stickers, print, merch, shop                             | warm off-white paper, warm black ink, Bowlby One SC over Sofia Sans, white die-cut borders on hard offset shadows, hot pink, lime and ink fills set with type                                                                                                                    |
| [studio](studio.md)           | design studio, creative studio, branding, brand identity | cool studio-white proof paper with an ink dot grid and grain, blue-black ink, Hedvig Letters Serif heads over Geist, crop marks on every printed piece, orange construction guides, the work photographed in true colour, one cadmium-orange signal                              |
| [terminal](terminal.md)       | cli, terminal, shell, command-line                       | a near-black ground with a green cast in three lightness steps, pale phosphor ink and one bright phosphor signal with a dim wash of itself, every glyph Martian Mono with heads wide and text narrow, and pictures printed in the page's own glyphs                              |
| [ultraviolet](ultraviolet.md) | music, audio, stems, remix                               | lavender paper or a violet-black night, Outfit set lowercase over Onest, hairline pills, one saturated violet in two strengths, photographs pulled into the violet                                                                                                               |
| [vantage](vantage.md)         | lidar, scan, survey, mapping                             | blue-black ground, a live point cloud of the real thing as the hero's light, a sweep that lights it, pale steel ink, Geologica with sharpened corners at a light weight, hairline frames with corner ticks, one lime signal for what was found                                   |
| [wayfind](wayfind.md)         | transit, metro, rail, station                            | cool grey paper, blue-black ink, Chivo Mono throughout, square 2px ink borders, ink plates, cobalt for what is live, amber for figures on ink                                                                                                                                    |

No theme here fits? Write the direction from the business itself (their
truck, their logo, their town, their materials) with the same parts a theme
has: paper, ink, faces, surfaces, photo treatment, range, controls, motion,
voice. That is the brief's job either way.
