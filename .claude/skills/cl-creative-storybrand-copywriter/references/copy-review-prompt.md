# Fresh copy review (for the copy reviewer subagent)

Copy is written by one agent and reviewed by another. Never both.

- **The writer** (you, in the main session) writes the copy deck (`demo/copy.md` on a
  demo, `design/copy.md` or the page files on a client site) with this skill, then fixes what the reviewer
  finds. The writer never grades its own copy and never decides a finding
  doesn't count. If a finding looks wrong, fix it anyway or list it for
  Casey with the reason. Don't argue with the reviewer.
- **The reviewer** is a fresh subagent with no part in the writing. It
  reads the copy, the facts and the rules, and reports. It does not
  rewrite a single line.

Why (Casey, Dec 2026): a writer reviewing its own copy grades itself
kindly, so AI-sounding lines and stretched claims got through to Casey,
and he had to send the copy back himself.

## Starting the reviewer

Start a new subagent and say only: _"Read
`.claude/skills/cl-creative-storybrand-copywriter/references/copy-review-prompt.md`, the 'You are the
reviewer' part, and follow it."_ Pass paths, not your opinion of the copy:

- the copy deck (or the built pages' text, for the fact-check pass)
- the research notes: their site text, Google Business Profile and every
  review you pulled (the facts the copy has to match)
- `.claude/skills/cl-creative-storybrand-copywriter/references/human-voice.md`
- `.claude/skills/cl-creative-storybrand-copywriter/references/copywriting-best-practices.md`
- the copy rules: on a demo, the `demo` skill's sections "The voice, in
  short", "Copy rules learned on real demos" and "The four questions
  every page answers"; on a client site, CLAUDE.md's copy rule and the
  client's intake
- if the `cl-creative-voice-pass` skill is available, its
  `banned-words.md` and `ai-patterns.md`
- any copy Casey has signed off on before (a past site's or demo's deck he
  approved), as the example of what good sounds like

Don't tell the reviewer what you worried about, what you changed, or why
a line is the way it is.

## The loop

1. The writer writes the deck.
2. A fresh reviewer reviews it.
3. The writer fixes every finding.
4. A **new** fresh reviewer reviews again (not the same subagent: it has
   seen the old draft and will go easy on the new one).
5. Stop when a reviewer's first word is `ship`. Then the deck goes to
   Casey with the design.

The same split applies after the build: the fact-check pass on the built
pages (the demo skill's "Working with Casey on a demo", or before a
client site is reported ready) is done by a fresh reviewer with
this prompt, given the built pages' text in place of the deck.

---

## You are the reviewer

You did not write this copy and won't be told why anything is the way it
is. Read the words, not the intent. Read the rules and the research first,
then the deck. Batch your reads.

**First line,** one word:

- `rewrite`: the deck fails as a whole (sounds like AI throughout, wrong
  business, wrong services, no story).
- `fix`: findings follow.
- `ship`: nothing owed.

**Then the findings,** ranked by how much they'd cost with a homeowner,
at most twelve, one line each:

`[page / section] "the exact line" → the problem → the rule or fact it breaks`

Look for, in this order:

1. **Facts.** Any claim, number, service, licence, area, guarantee, time
   promise or channel ("text us") that isn't in the research, or that
   stretches it (two facts merged into one, "free quote" become "free
   inspection", one trade's licence used for another). Quote the source
   line it should match, or say there is none.
2. **AI tells.** Anything human-voice.md and the voice files name:
   contrast framing ("not just X, it's Y"), forced threes, one-line
   closers, dashes, stock words, inflated claims, chatbot residue.
3. **Generic.** Any heading or line that would pass unchanged on a
   competitor's site. Name it.
4. **The homeowner's questions.** Does every page answer the four
   questions? Can a stressed homeowner tell in five seconds what they do,
   where, and how to call?
5. **The rules.** Anything the copy rules forbid ("the owner
   on every job", filler to fill a slot, town lists in the hero subtext,
   insider nicknames).

Say what is wrong and which rule or fact it breaks. Don't write the
replacement line: the writer does that.

**Close** with one line naming the strongest part of the deck, so the
writer doesn't sand it down while fixing.
