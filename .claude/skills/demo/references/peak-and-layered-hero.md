# Optional extras: the peak and the layered hero

Two extras Casey can switch on per demo. Neither is part of the standard
build, and neither is forced: a yes means "try it if their material
supports it", and a demo without them is a finished demo.

Adapted from [scroll-craft](https://github.com/nateherkai/scroll-craft)'s
`feel.md` and `hero-depth.md` (MIT, `LICENSE-scroll-craft`), trimmed to
local-service demos on this starter. Not taken: its scroll engine, its
page grammars, scroll-driven video and long pinned pages. Those are for
brand "experience" sites, and a demo's first screen has to say what,
where and for whom in five seconds.

## Asking

At the start, when Casey names the business, ask both in one message,
then carry on hands-off. Skip the question when he already said.

> Two optional extras for this one. Want either? (yes/no each)
>
> - **Wow moment:** one planned standout section, like a before-and-after
>   of a real job, given the most room on the page.
> - **Layered hero:** the hero photo cut into layers that move at
>   slightly different speeds as you scroll.

- **No:** skip this file.
- **Yes:** decide after research whether their material supports it. When
  it doesn't, build the normal way and say why in one line of the report
  ("Layered hero: skipped, no photo with a clean subject"). That is a
  fine outcome, not a failure.

**On the board.** Both extras are drawn on the home page board (Hands-off
step 4), so Casey approves them with everything else in the one review:
the peak section at its full size, and the layered hero at rest (zero
scroll), with a one-line note on the board saying how it moves. They are
then ported like every other section (the `build-from-design` skill's
procedure), and `board:compare` checks the hero at rest against the board.

**Adding one to a demo already under way** (Casey asks for it mid-build):
draw it onto the existing board first, get his OK on that section, then
port it. Never add it straight into the build.

## The peak (wow moment)

People remember the best moment of something and how it ended; the
middle blurs. So pick the one moment on purpose and build the page
around it.

### Pick it from their material

| Peak                                                    | Needs                                           |
| ------------------------------------------------------- | ----------------------------------------------- |
| Before-and-after slider                                 | real before and after photos of the same job    |
| A real project opened up large                          | one strong finished job, several photos         |
| The service area lighting up town by town               | their real towns                                |
| One review shown big, alone on the screen               | a real, attributed review with a specific story |
| The owner or crew, in a held photo with their own words | a real photo and a real quote                   |

Never invented: no stock or AI "before" photo, no made-up numbers. When
nothing in their material stands out, skip the peak and say so.

### Write it in `demo/brief.md`

```markdown
## Peak

- Sentence: "You drag across the photo and their bare backyard turns into the finished patio."
- Section: Before-after, after Services
- Photo: their Elm St patio, before and after
- Quiet before it: Services as a plain list on paper
```

The sentence is what a visitor would tell a friend: a moment with a
before and an after. "The hero looks great" is not a peak.

### What it gets

- **The best photo**, not the third-best.
- **A calm section just before it.** Two showy sections back to back
  flatten each other.
- **The most room.** The biggest section on the home page.
- **Nothing competing.** One peak per page. If another section competes,
  make it smaller or plainer.

The hero still does its five-second job, so the peak usually sits
mid-page. When the layered hero is on too, the hero is the opening, not
the peak: keep its motion small so the peak still reads as the biggest
moment.

### The ending lands

The close is the other thing people remember. Use the photo-panel closing
CTA from the design bar: one line, the phone, the quote button, holding
as the last full screen before the footer. Never a thin band, never a
page that drifts into the footer.

### Check it

The fresh reviewer names what they remember before reading the brief
(`review-prompt.md`, "Remembered"). If they name the peak, it works. If
they name something else or nothing, fix it: more room, a quieter section
before it, a better photo, or tone down the competitor.

## The layered hero

The hero photo split into a background, the subject and sometimes a
foreground, each moving at a slightly different speed as you scroll. The
headline can sit between the background and the subject. Done well it
reads as depth; done badly it reads as a cut-and-paste job, which is
worse than a plain photo.

### When it fits

- **A photo with a clear subject** that can be cut away from what's
  behind it: the crew in front of a finished house, the truck, a person
  on a finished patio, the finished pool. Sharp, and large enough for a
  full-width hero (about 2000px wide or more).
- **Businesses sold by how the work looks:** landscaping, outdoor living,
  pools, remodeling, coatings, roofing on a good-looking house.
- **Not:** busy or low-resolution phone photos, a subject cut off by the
  frame edge, or a call-driven trade where the hero needs the quote form
  beside it (the Counter posture wins there).

If it doesn't fit, use another posture from `layout-playbook.md` and say
why in the report.

### Making the layers

1. **Background plate:** the photo with the subject removed and the gap
   filled in (Magnific or Nano Banana edit). Look for a ghost of the
   subject or a smeared fill. The fill must not add anything (no new
   deck, no extra trees): it is still their job photo. List it in
   `notes.confirmOrCut` as an edited photo.
2. **Subject cutout:** a real transparent image (Magnific remove
   background). View it on a dark and a light background and look for a
   halo, jagged edges, or missing parts (tool handles, hair, ladder
   rails).
3. **Foreground (optional):** something already in front in the scene (a
   fence post, a plant edge). Skip it when nothing natural is there.
4. **Line them up:** stacked at zero scroll, the layers must look exactly
   like the original photo.
5. **Keep contact points planted:** the person stays on the ground, the
   truck on the driveway. The layers move at different speeds, but
   nothing may float.

Transparent layers are served from `/public` as a plain `<img>`, not
through the Astro image service, which adds a 1px dark edge to
transparent images at some sizes.

### Motion

- **Small.** Background slowest, subject a little faster, foreground
  fastest. The subject may overlap the headline's bottom edge on desktop,
  never cover a word.
- **GSAP ScrollTrigger with `scrub`**, imported in the component (the
  CLAUDE.md rule), `transform` only. No pinning: the hero fills its
  screen and only its screen.
- **Reduced motion:** the layers stay put. The still composition keeps
  its depth and nothing is hidden.
- **Phones get their own composition:** their own crop and subject
  position, less travel, the headline above the subject when the overlap
  would hide words. Never the desktop version shrunk.
- **Load together:** every layer loads eagerly (it's the hero, `priority`
  on the background), so the background never shows without its subject.

### Where it lives in code

Like every board section, it is the demo's own: a section file in the
demo (`src/components/sections/<Name>.astro`) built from the building
blocks (Section, Heading, Text, Button, Visual, tokens), not the starter's
`Hero` bent to fit. Send a reusable version to the starter only after
one has shipped on a demo Casey liked.

### Check it

The standard screenshots are taken after scrolling, so they miss the
hero's motion. Also take, at 1440 and 390: the hero at zero scroll,
halfway through its scroll and as it leaves, plus one with reduced motion
on. Check:

- the layers visibly move at different speeds
- no ghost, hole, halo or floating subject at any of them
- the headline is readable in every frame
- the phone composition is complete
