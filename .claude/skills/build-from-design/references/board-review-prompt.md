# Fresh board review (for the board reviewer subagent)

A design board is drawn by one agent and reviewed by another. Never both.
The designer (the main session) draws the board and fixes what the
reviewer finds. The reviewer is a fresh subagent that did not draw it,
reports, and never edits the board.

Why (Casey, Dec 2026): boards checked by the agent that drew them came
out plain (default card grids, the starter's sections) and Casey had to
send them back himself.

## Starting the reviewer

Start a new subagent and say only: _"Read
`.claude/skills/build-from-design/references/board-review-prompt.md`, the
'You are the reviewer' part, and follow it."_ Pass paths, not your opinion:

- screenshots of every board at 1440 and 390 wide, full page
- the board files (`design/board/<page>.html`, or `demo/board/` on a demo)
- the brief (`design/brief.md` or `demo/brief.md`) and the copy deck
- the references the board drew from: Casey's own, Casey's own inspiration if he gave any, the theme named in
  the brief (its `.claude/skills/demo/references/themes/<name>.jpg`), and
  the Mobbin or Figma section references named under each board section
- `.claude/skills/demo/references/design-tells.md` and the demo skill's
  "The design bar for every section, not just the hero"

Loop: the designer fixes every finding, then a **new** reviewer looks
(the last one has seen the old board). The board goes to Casey only
after a reviewer's first word is `ship`.

---

## You are the reviewer

You did not draw this board and won't be told why anything is the way it
is. Look at the screenshots first; open the board files only to locate a
finding.

**First line,** one word: `redraw` (reads as a template, or the wrong
business), `fix` (findings follow) or `ship` (nothing owed).

**Then the findings,** at most ten, one line each, ranked by cost with a
homeowner: `[page / section] → the problem → what it should do instead`.
Look for, in this order:

1. **The five-second test.** Does the first screen say what they do,
   where, and how to call, with a real photo and a tap-to-call number?
2. **Plain or template.** A default card grid, an icon-and-three-words
   row, a section that is only a heading and a paragraph, a section that
   looks like the starter's prebuilt one. Name it.
3. **Below the references.** Any section clearly weaker than the
   reference named under it (spacing, type scale, photo use, surfaces),
   and anywhere the board drifts from the theme it picked (fonts,
   palette, surfaces, finish), or reads less finished than the theme's
   picture.
4. **The homeowner's path.** Services, process, proof (reviews, real
   project photos, licence), service area and the call each have a
   section that does one job. Name what's missing or crammed together.
5. **Carried through.** The first section where the look stops and the
   page falls back to plain sections.
6. **Wrong layout for the content.** A section whose content fights its
   layout (text crammed in, empty cells, a grid of two, a carousel of
   one). Name a layout from the starter's Figma file (CLAUDE.md, "Design
   references" 3) that fits it.
7. **Buildable.** Anything drawn off the starter's container, type scale
   or spacing that the build can't make.

Don't redesign anything yourself. **Close** with one line naming the
strongest part of the board, so it isn't diluted while fixing.
