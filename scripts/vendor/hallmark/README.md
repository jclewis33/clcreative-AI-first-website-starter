# Hallmark sloplint (vendored)

`sloplint.mjs` and `sloplint-render.mjs` are copied verbatim from
[nutlope/hallmark](https://github.com/nutlope/hallmark)
(`skills/hallmark/scripts/`, commit `04977e1`, Hallmark v2.0.0), MIT
licensed (`LICENSE`). Don't edit them here: tune behaviour in
`scripts/design-lint.mjs` (which rules are dismissed, which are advisory,
known false alarms), so an update is a plain re-copy.

Run it through the wrapper: `npm run design:lint -- <url> [<url> ...]`.
The browser checks need `puppeteer-core` (a devDependency) and Chrome, or
Playwright's Chromium (`npx playwright install chromium`).

To update: copy the two files from a newer Hallmark checkout, change the
commit above, and run the wrapper on a demo to see what changed.
