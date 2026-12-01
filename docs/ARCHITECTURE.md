# Architecture

## 1. Stack

- **Framework:** Next.js 14 (App Router), TypeScript, React 18.
- **Styling:** Tailwind CSS.
- **Content:** Markdown files with YAML frontmatter, parsed with `gray-matter` and validated
  against `zod` schemas.
- **Search:** `Fuse.js` (client/server keyword + fuzzy search), no external search service.
- **Testing:** Vitest for unit tests; manual/Playwright-driven smoke checks for visual UI.
- **Charts (where used):** `recharts`.
- **No database** in this release. No ORM, no Postgres connection, no server-side session store.

See `package.json` at the repo root for exact dependency versions.

## 2. Repository layout (relevant parts)

```
/home/user
├── src/
│   ├── app/                    # Next.js App Router routes and pages
│   ├── components/             # Shared UI components, incl. apps/IRRMoicCalculator.tsx
│   ├── content/                # All authored content + content pipeline code
│   │   ├── schemas.ts          # zod schemas — the single source of truth for content shape
│   │   ├── loader.ts           # reads + parses + validates each content collection
│   │   ├── lessons/
│   │   ├── learning-paths/
│   │   ├── workflows/
│   │   ├── prompts/
│   │   ├── tools/
│   │   ├── tool-comparisons/
│   │   ├── radar/
│   │   ├── responsible-ai/
│   │   ├── templates/
│   │   ├── opportunities/
│   │   └── apps/
│   └── lib/                    # Shared logic, incl. finance.ts (IRR/MOIC math)
├── .claude/agents/             # System A: development-time Claude Code subagents (16 roles)
└── docs/                       # This documentation set
```

## 3. Content pipeline

Content is authored as Markdown files with YAML frontmatter under
`src/content/{lessons,learning-paths,workflows,prompts,tools,tool-comparisons,radar,
responsible-ai,templates,opportunities,apps}/`.

Pipeline, step by step:

1. **Author** — a person (or, under System A, a development-time subagent proposing a change)
   writes or edits a `.md` file in the appropriate content directory.
2. **Parse** — `src/content/loader.ts` reads every `.md` file in a collection's directory with
   `fs.readdirSync`/`fs.readFileSync`, splits frontmatter from body using `gray-matter`, and merges
   the Markdown body into the record as a `body` field where the schema expects one.
3. **Validate** — each parsed record is checked with `schema.safeParse(...)` against the matching
   zod schema in `src/content/schemas.ts` (one schema per content type — see `CONTENT_GUIDE.md` for
   field-by-field detail). On failure, `loadCollection` throws, naming the file and every failing
   field and the zod error message. This happens at build/dev-server-start time, so **invalid
   content fails the build loudly rather than silently publishing bad data.**
4. **Publication filtering** — `loadCollection` results are passed through a `published()` filter
   that keeps only records with `status: "published"` (or no status, which defaults to
   `"published"` per the schema) for every public-facing collection except the opportunity backlog,
   which intentionally surfaces all statuses (`proposed`, `prioritized`, `approved`, `in_progress`,
   `rejected`, `done`) since it is a working backlog view, not finished content.
5. **Git review** — because content lives in git-tracked files and there is no database, "human
   approval" in this release means **pull request review**: a change is proposed as a PR, a
   reviewer reads the diff (including the rendered Markdown and frontmatter), and approves or
   requests changes.
6. **Merge = publish** — once a PR is merged to the main branch and the app is rebuilt/redeployed,
   the content is live. There is no separate "publish" action, database write, or admin toggle in
   this release; merging the PR *is* publishing.

This gives the MVP free version history (via git log/blame), a natural audit trail (via PR review
comments and approvals), and a rollback mechanism (`git revert`, see `DEPLOYMENT.md`) — without
needing a database or a custom CMS for the first release.

**Documented future phase (not built):** a PostgreSQL-backed content store with a real
authentication layer, allowing in-app drafting, review and publishing without a git PR cycle. This
is recorded in `ROADMAP.md` as Phase 2+/3 work, not implemented in this release.

## 4. How search works

Search is implemented client/server-side with `Fuse.js` over the already-parsed content
collections produced by `src/content/loader.ts` (and, per `package.json`'s `index:search` script,
a build step that can precompute a search index via `scripts/build-search-index.ts`). This is a
keyword + fuzzy match over structured fields (title, summary, tags, body, etc.) — **not** a
semantic/embedding-based search, and **not** a call to any external search service. No query text
or content ever leaves the running Next.js process/browser to a third party as part of search.

## 5. How auth will plug in (future)

This release ships a **stubbed/dev-mode access model**: there is no real SSO wired up, and no
external identity provider is called at runtime. The documented (not-yet-built) production path
is:

- Authenticate against whichever identity provider Abler Nordic already uses as its
  organization-approved IdP (Microsoft Entra ID or Google Workspace), via NextAuth.js or an
  equivalent library.
- Enforce authorization **server-side** (in Next.js route handlers / middleware / server
  components), not only in client-side UI, so that hiding a button is never the only thing standing
  between a user and a restricted page or action.
- **Fail closed**: if the auth provider is misconfigured, unreachable, or credentials are missing,
  the system should deny access rather than silently falling back to an open/dev mode in a
  production-like environment.
- Support four roles: **Employee**, **Contributor**, **Reviewer**, **Administrator**, mapped to
  what each can view and, in later phases, what each can propose/approve/administer.

None of this is implemented yet; see `KNOWN_LIMITATIONS.md` and `ROADMAP.md`.

## 6. Two distinct agent systems — do not conflate them

- **System A — development-time Claude Code subagents** (`/home/user/.claude/agents/`): these run
  during the *building and maintaining of the codebase itself* (e.g. inside a Claude Code session
  working on this repo). They are development tooling, not part of the deployed product. See
  `CONTENT_GUIDE.md` for the list of 16 agent roles and what each is responsible for in the content
  lifecycle.
- **System B — operational/scheduled intelligence agents**: a *designed but not automatically
  running* set of jobs described in the master spec — a daily research scan, a twice-weekly
  use-case development pass, a weekly content/QA review, a weekly intelligence brief, and a monthly
  strategic review. These require a real scheduler (e.g. a GitHub Actions cron workflow, or the
  Claude Agent SDK with a hosted worker) to be explicitly configured and authorized, with a budget
  cap, before any job executes. **The site must work fully with zero operational agent jobs
  running**, and it does: nothing in the request flow below depends on System B. See
  `AUTOMATION_SETUP.md`.

## 7. Request flow (in words)

1. A browser requests a page (e.g. the Investment Workflow Library, or a single workflow page).
2. The Next.js server (App Router) handles the route. For a server component/page, it calls into
   `src/content/loader.ts` to load and validate the relevant content collection(s) directly from
   the filesystem (`src/content/**/*.md`) at request/build time — there is no network call to a
   database or external API in this path.
3. The loader parses frontmatter + body, validates against the zod schema, filters to published
   items, and returns typed records to the page/component.
4. The page renders the content (Markdown body rendered via `react-markdown` + `remark-gfm` where
   applicable) inside Tailwind-styled layout and UI components.
5. For search, the client (or a server action) queries a `Fuse.js` index built from the same parsed
   collections — no round trip to an external service.
6. For the IRR/MOIC calculator (and any other AI Playground demo), all computation happens
   client-side in the browser: user inputs are passed to `src/lib/finance.ts`'s bisection
   root-solver, and no data leaves the browser. Playground demos that are not the live calculator
   use pre-generated/static content, clearly labeled as such.
7. Authentication/authorization, in a future phase, would sit in front of step 2 as a server-side
   check (see Section 5); in this release that check is a stub and does not call out to a real
   identity provider.
8. Nothing in this flow invokes a paid AI API at runtime. If "live API mode" is ever enabled for
   the Playground in a future phase, it would call a provider API from a server-side route only
   (never directly from the browser), gated by an explicit, authorized credential (see
   `DEPLOYMENT.md`'s environment variable notes).
