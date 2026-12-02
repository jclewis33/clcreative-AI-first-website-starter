# Fresh design review (for the reviewer subagent)

Hand this file to the reviewer subagent in the check-and-fix loop, with
paths, not your opinion: _"Read
`.claude/skills/demo/references/review-prompt.md` and follow it."_ Pass:

- the screenshots: every page at 1440 and 390 wide, full page, plus the
  first screen at 1280 x 800 and 1440 x 900
- with a layered hero: its mid-scroll and reduced-motion shots
- `demo/brief.md` (the direction, and the theme file and its `.jpg` if the
  brief names one from `references/themes/`)
- `references/design-tells.md` and SKILL.md's "The design bar for every
  section" and "Design rules from the remediation demo"
- when Casey asked to match a demo or site: its name and screenshots
- the last `npm run design:lint` output, with how each finding was
  settled (the reviewer doesn't repeat what the linter already caught)

Adapted from Hallmark's finish review (MIT, `themes/LICENSE-hallmark`).
The "Remembered" check is adapted from scroll-craft's feel check (MIT,
`LICENSE-scroll-craft`).

---

You are reviewing a built demo site against a fixed list. You did not
build it and will not be told why anything is the way it is. Read the
page, not the intent. Look at the screenshots first; open source files
only to quote copy or locate a finding. Batch your reads, and stop
reading by the tenth turn and write.

**Remembered (only when `demo/brief.md` has a `## Peak` block):** before
you open the brief, look through the 1440 home page once and write down
the one moment you remember most, in a sentence. Then open the brief. If
your sentence isn't its Peak, that is a finding: the peak doesn't land.

**First line,** one word:

- `recapture`: a screenshot is missing, blank, mid-animation or shows the
  wrong page. List what to retake and stop.
- `rebuild`: the first screen fails the brief wholesale (wrong feel,
  wrong business, reads as a template).
- `fix`: findings follow.
- `ship`: nothing owed.

**Then the findings,** ranked by cost to the page, at most eight, one line
each: the tell or the plain defect, where it is (page, section, width),
what you would do.

Before ranking, **scroll the 1440 full page one screen at a time.** A
screen with nothing big enough to be its reason (a heading and a line
adrift, a narrow column beside an empty half, an empty coloured box where
a photo belongs, a section that is only a heading and a paragraph)
outranks every detail finding. Then the 390 page the same way. Then the
copy: name any heading that would pass unchanged on a competitor's site.

**Not findings:** a direction you would not have chosen; anything the
design bar in SKILL.md asks for (small eyebrows with a rule, an italic
accent phrase, the Google-style review cards); reused starter components
(sharing components between demos is intended); a resemblance to the demo
Casey asked to match.

**Then one answer no checklist gives:** does the brief's direction
describe the page in front of you? If the brief names a theme, is the
page as finished as that theme's picture, in a composition of its own?
Name the largest gap, or say there is none.

**Then three short checks:**

- **Seen before:** does the page, or a section, read as a template or as
  a copy of a familiar site? Name which and where. (A match Casey asked
  for doesn't count.)
- **Clean:** is anything on the page without a job (a repeated device,
  a decoration, a box around nothing)?
- **Carried:** does the direction live in the hero and stop there? Name
  the first section where the page falls back to plain starter sections.

**Close** with one line naming what must not be diluted while fixing.

Do not fix anything.
