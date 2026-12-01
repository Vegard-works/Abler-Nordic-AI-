# Testing Guide

## 1. Running the tests

```bash
npm run test          # vitest run — runs the full test suite once
npm run test:watch    # vitest in watch mode, for local development
npm run typecheck     # tsc --noEmit — type correctness, no emitted output
npm run build         # next build — also exercises the full content-validation pipeline;
                       # any content file failing its zod schema fails this command loudly
```

Run all three (`test`, `typecheck`, `build`) before opening a pull request. `npm run build` is
effectively also a content-integrity test: because `src/content/loader.ts` validates every content
file against its zod schema at build time, a schema regression or a malformed content file will
fail the build, not just a dedicated test.

## 2. What is covered

- **Schema validation** — Vitest tests exercise the zod schemas in `src/content/schemas.ts`
  (valid records parse; records missing required fields or using invalid enum values are
  rejected), and the `loadCollection`/`published` logic in `src/content/loader.ts` (e.g. that an
  invalid file throws with a useful error, and that unpublished content is filtered out of
  public-facing collections while opportunities are not filtered).
- **Financial calculation correctness** — the IRR/MOIC calculator's bisection root-solver in
  `src/lib/finance.ts` is unit-tested against hand-computed reference cases (known cash flow
  series with a manually verified IRR/MOIC), so the core financial math has an objective, checked
  baseline rather than relying only on visual inspection.
- **Search relevance** — the `Fuse.js`-based search is tested for basic relevance behavior (e.g.
  that an exact or near-exact match on a title/tag ranks ahead of a weak fuzzy match, and that
  searching returns expected results for representative queries against the parsed content
  collections).

## 3. What is NOT yet covered (be honest about these gaps)

- **Full end-to-end (e2e) testing.** There is no automated Playwright (or similar) test suite that
  exercises full user journeys (e.g. "navigate from homepage → workflow → copy prompt →
  calculator") end to end in CI. Playwright is pre-installed in dev/CI sandboxes and used for
  **manual, developer-driven smoke checks** of the running dev server during development — this is
  not the same as an automated, repeatable e2e regression suite, and none exists yet.
- **Accessibility audit.** No formal accessibility audit (automated or manual, e.g. axe-core,
  screen-reader testing, keyboard-navigation verification) has been performed on any page or
  component. This is a real gap for an internal tool meant to serve all employees and should be
  treated as outstanding work, not assumed to be fine by default.
- **Load/performance testing.** No load testing has been performed. The site is expected to be
  low-traffic (internal tool, no database, no external API calls at runtime), which makes this a
  lower-priority gap than the others, but it has genuinely not been tested, not just "probably
  fine."
- **Cross-browser/cross-device testing.** No systematic cross-browser or mobile-device testing has
  been performed beyond whatever the developer's own smoke checks happened to cover.
- **Security testing.** No penetration test, dependency vulnerability scan automation, or formal
  security review has been performed on the codebase as part of this release (see
  `RESPONSIBLE_AI_SECURITY.md` for what security principles are implemented by design, which is a
  different thing from having been independently tested).
- **Auth testing.** Since real authentication is not implemented yet (see `ARCHITECTURE.md`), there
  are no tests of authorization/role-enforcement behavior — there is nothing real to test yet.

## 4. Recommendation for next steps (not yet done)

When real auth, a real deployment target, and broader content volumes exist, prioritize (in rough
order): a small automated e2e smoke suite for the critical path (homepage → one piece of content
per library → the IRR calculator), an automated accessibility check integrated into CI, and a
basic dependency vulnerability scan. See `ROADMAP.md` for how this maps to phases.
