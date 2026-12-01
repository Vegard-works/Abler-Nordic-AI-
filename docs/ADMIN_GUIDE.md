# Admin Guide

## 1. What the (stubbed) admin area is for

The Admin section of Abler AI Hub is intended, in a future fully-authenticated release, to give an
Administrator role:

- Visibility into content moderation status across all content types (what's in draft, in review,
  published, archived, or rejected — based on the `status` field defined in
  `src/content/schemas.ts`'s `PublicationStatus` enum).
- Visibility into tool approval status (`ToolSchema.approvalStatus`) across the AI Tool Explorer.
- A view into the opportunity backlog (`OpportunitySchema.backlogStatus`) for prioritization
  discussions.
- A concept for an "agent operations dashboard" for System B (see Section 3 below).

**Current state:** in this release, the admin area is a stub. There is no real authentication
behind it, so there is no meaningful access control distinguishing an Administrator from any other
visitor yet. Treat anything labeled "Admin" in the running app today as a preview of intended
functionality, not an access-controlled surface. See `KNOWN_LIMITATIONS.md`.

## 2. Content moderation workflow

Because there is no database and no in-app publish button in this release, "moderation" happens
through the git/PR pipeline described in `ARCHITECTURE.md` and `CONTENT_GUIDE.md`:

1. A content change is proposed as a pull request (a new `.md` file, or an edit to an existing
   one, under `src/content/<type>/`).
2. The PR diff shows the full frontmatter and body change, so a reviewer can read exactly what
   will be published.
3. Automated checks should pass: `npm run typecheck`, the content-validation path exercised by
   `npm run build` (which runs every file through its zod schema), and relevant Vitest tests.
4. A human reviewer (per `CONTENT_GUIDE.md`'s lifecycle table, this is the HUMAN APPROVAL stage —
   deliberately not an agent) reviews the PR and approves or requests changes.
5. Merging the PR **is** publishing — there is no separate step. See `ARCHITECTURE.md` Section 3.

In a future phase with real auth and a database (see `ROADMAP.md`), this workflow could move partly
in-app (e.g. a Reviewer role approving a draft without needing git access), but that is not built
in this release.

## 3. How to add new content (admin-facing summary)

See `CONTENT_GUIDE.md` for full field-by-field detail. In short:

1. Create or edit a `.md` file in the correct `src/content/<type>/` directory.
2. Fill in frontmatter fields per the matching zod schema in `src/content/schemas.ts`.
3. Set `status: draft` until the content is ready for review.
4. Open a pull request; the schema validates automatically on build.
5. Get the content reviewed (QA, security/Responsible AI where relevant, and human approval).
6. Set `status: published` and merge.

## 4. The agent operations dashboard concept — current "not configured" state

The master spec envisions an admin-facing dashboard showing the health and output of the System B
operational/scheduled intelligence agents (daily research scan, twice-weekly use-case development,
weekly content/QA review, weekly intelligence brief, monthly strategic review) — e.g. last run
time, findings produced, cost incurred against budget caps.

**Current state: not configured.** As documented in `AUTOMATION_SETUP.md`, none of these jobs are
wired to a real scheduler, no credentials are provisioned, and no budget has been authorized. There
is accordingly nothing for a dashboard to show yet. In this release, the admin area should
represent this plainly — e.g. a "System B: not configured" state — rather than implying agents are
running when they are not. Building out a real dashboard (with real run history, cost tracking
against the caps described in `AUTOMATION_SETUP.md`, and the ability to review findings before they
become content) is future work, tracked in `ROADMAP.md`.
