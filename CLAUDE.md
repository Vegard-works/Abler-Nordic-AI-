# CLAUDE.md — Abler AI Hub

This file orients any future Claude Code session (or human contributor) picking up this
repository. Read it before making changes. It is the persistent memory for this project.

## Product mission

Abler AI Hub is Abler Nordic's internal AI-enablement platform: practical workflows, learning
content, prompts and tools that help every employee — not just the investment team — understand,
adopt and build with AI responsibly. See `docs/PRD.md` for the full product requirements and
`docs/ROADMAP.md` for what is built vs. planned.

Abler Nordic is an impact-oriented investment manager working in private equity, private credit,
financial inclusion and digital financial services across emerging and frontier markets. Every
example on this platform uses **synthetic or clearly fictional data** (a fictional country,
"Northland," and fictional companies) — never real, non-public Abler Nordic information. Keep it
that way. Do not add real portfolio company data, real deal terms, or real employee personal data
to this repository under any circumstance.

## Architecture (short version — full detail in `docs/ARCHITECTURE.md`)

- Next.js 14 (App Router) + TypeScript + Tailwind CSS. React 18.
- Content lives as Markdown files with YAML frontmatter under `src/content/<type>/*.md`, loaded by
  `src/content/loader.ts` and validated against the zod schemas in `src/content/schemas.ts`.
  **Invalid content must fail the build loudly** — never weaken a schema just to make bad content
  pass; fix the content instead.
- No database. No real authentication wired up yet (see `docs/ARCHITECTURE.md` and
  `docs/DEPLOYMENT.md` for the intended production auth path). The `/admin` route is a
  development-mode preview only and is NOT safe to deploy publicly as-is.
- Search is `Fuse.js` over content loaded at request time (`src/lib/search.ts`,
  `src/app/api/search/route.ts`) — no external search service, no query logging.
- The one interactive analytical tool (`src/components/apps/IRRMoicCalculator.tsx` +
  `src/lib/finance.ts`) is client-side only, deterministic (bisection IRR solver, not a black-box
  library), and unit-tested against hand-computed reference cases in `tests/finance.test.ts`. Any
  new calculator must follow the same pattern: auditable math, no network calls, tests against
  known values.
- No paid AI API is called at runtime. The AI Playground uses pre-generated/static content or
  local deterministic simulations, clearly labeled as such. Do not wire up a live model call
  without the user's explicit authorization (budget, credentials, and a visible mode toggle).

## Two agent systems — do not conflate them

- **System A** (`.claude/agents/*.md`): development-time Claude Code subagents used while building
  and maintaining this codebase. 16 roles, one file each, documented in `.claude/agents/README.md`.
- **System B** (`docs/AGENTS.md`-equivalent content in `docs/AUTOMATION_SETUP.md`): the
  *operational* intelligence agents (daily research scan, weekly intelligence brief, etc.)
  described in the product spec. **These are designed, not running.** Do not build a background
  scheduler, cron job, or auto-publishing pipeline for them without the user explicitly
  authorizing a scheduler, credentials and a budget cap. The site must work with zero System B
  jobs running — never make a page depend on one.

## Content standards

- Every content file must validate against its schema in `src/content/schemas.ts`. Run
  `npm run test` (covers this via `tests/content.test.ts`) after adding or editing content.
- Never fabricate a source URL, a statistic, a benchmark result, a pricing figure, or a vendor
  claim. If you cannot verify it, write a generic statement and/or leave `sources: []` — do not
  invent a citation to fill the field.
- `isDraftPendingApproval: true` must stay `true` on every Responsible AI article until an
  authorized human explicitly approves it as policy. Never flip it yourself.
- Tool profiles default to `approvalStatus: not_assessed`. Only change this if the user tells you
  Abler Nordic has actually reviewed and approved a tool.
- Workflows touching due diligence, IC, portfolio data, or anything deal-specific must be
  `dataClassification: confidential` or stricter — never `public`.
- See `docs/CONTENT_GUIDE.md` for the field-by-field authoring guide and the content lifecycle
  (DISCOVERED → ... → ARCHIVED) mapped to the 16 System A agent roles.

## Coding standards

- No comments explaining *what* code does — only the non-obvious *why* (see repo-wide style; this
  codebase follows it strictly).
- Prefer editing existing files and existing patterns (e.g. `LinkCard`, `Badge`, `AutoSubmitSelect`)
  over introducing new one-off UI primitives.
- Keep content rendering (`src/content/`) and AI generation/automation (future, not yet built)
  architecturally separate — a content schema change should never require touching an agent
  definition, and vice versa.
- Design tokens live in `tailwind.config.ts` (`forest`/`sage`/`sand`/`ink` palettes). These are
  provisional, not official Abler Nordic brand colors — swap them centrally if real brand assets
  arrive, rather than hard-coding colors in components.

## Development commands

```bash
npm install        # install dependencies
npm run dev         # local dev server (http://localhost:3000)
npm run build        # production build (also runs typecheck via Next.js)
npm run start         # run the production build
npm run test          # vitest — schema validation, finance calc correctness, search
npm run typecheck     # tsc --noEmit
```

After any schema or content change, run `npm run test` and `npm run build` before considering the
change done — both are fast and catch the most common mistakes (invalid frontmatter, broken
cross-references, TypeScript narrowing issues from zod inference).

## Testing requirements

- `tests/content.test.ts` must keep passing — it is the proof that every published content file
  matches its schema and that cross-references (lesson prerequisites, learning path lesson slugs)
  resolve to real slugs.
- `tests/finance.test.ts` must keep passing — any change to `src/lib/finance.ts` needs a
  corresponding hand-computed reference case, not just a "looks right" check.
- No end-to-end or accessibility test suite exists yet (see `docs/KNOWN_LIMITATIONS.md`). Before
  shipping a UI change, at minimum run the dev server and look at the affected page — don't rely on
  the build succeeding as proof the feature works.

## Deployment

Not yet deployed anywhere public. See `docs/DEPLOYMENT.md` before doing so — it requires explicit
user authorization, a real auth provider decision, and hosting choice. Never deploy this
application publicly or spend money on infrastructure without asking first.

## Current priorities

See `docs/ROADMAP.md`. In short: Phase 1 (this build) is a functional MVP with baseline content
volume. Phase 2 adds progress tracking, more interactive demos, and content volume toward the full
target (25 lessons, 40 workflows, 60 prompts, etc.). Phase 3 wires up System B. Phase 4 is real
SSO and org-wide integration. Do not start Phase 3 or 4 work without the user asking for it.
