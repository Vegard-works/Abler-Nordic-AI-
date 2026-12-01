# Known Limitations

This is a deliberately plain, honest list of what Abler AI Hub does not yet do, as of the 0.1.0 MVP
release. Nothing here is a secret or an oversight being downplayed — it reflects explicit scope
decisions for this release, documented so nobody mistakes a stub for a finished feature.

- **No real authentication or SSO.** The platform ships with a stubbed/dev-mode access model.
  There is no connection to Microsoft Entra ID, Google Workspace, or any other identity provider,
  and no real server-side enforcement of the Employee/Contributor/Reviewer/Administrator roles.
  See `ARCHITECTURE.md` and `RESPONSIBLE_AI_SECURITY.md` for the intended future design.
- **Content volume is the MVP baseline, not the full target.** This release targets 10 AI Academy
  lessons, 4 learning paths, 15 investment + 5 productivity workflows, 25 prompts, 6 tool profiles,
  2 tool comparisons, 10 Responsible AI draft-guidance articles, 10 checklists/templates, 10
  opportunity backlog items, 5 AI radar updates, and 1 working interactive app — not the larger
  Phase 2+ target volumes (25 lessons, 40 workflows, 60 prompts, etc.) described in the master
  spec. See `ROADMAP.md`.
- **No operational intelligence agents are running.** System B (daily research scan, twice-weekly
  use-case development, weekly QA review, weekly intelligence brief, monthly strategic review) is
  designed but not scheduled, not credentialed, and not budgeted. See `AUTOMATION_SETUP.md`.
- **No live AI API integration.** The AI Playground uses pre-generated/static or
  locally-deterministic content only. A "live API mode" toggle exists in the UI but is
  disabled/stubbed pending explicit budget and credential authorization.
- **Search is keyword/fuzzy, not semantic.** Search uses Fuse.js over structured content fields.
  It will not understand conceptual/semantic queries the way an embedding-based search might — it
  matches on text similarity, not meaning.
- **No database, no persistent multi-user state.** Content lives in git-tracked Markdown files.
  There is no per-user progress tracking, no bookmarks, and no database-backed state of any kind in
  this release.
- **Limited automated test coverage.** Vitest covers schema validation, financial calculation
  correctness, and basic search relevance. It does not cover full end-to-end user journeys,
  authentication/authorization (since none is real yet), or most UI interaction paths. See
  `TESTING_GUIDE.md`.
- **No accessibility audit has been performed.** No automated (e.g. axe-core) or manual (e.g.
  screen-reader, keyboard-only navigation) accessibility testing has been done on any page or
  component. This should be treated as outstanding work for an internal tool meant to serve all
  employees.
- **No real deployment has been performed.** There is no public URL, no production credentials, and
  no spend has been authorized for hosting. Deployment options are documented
  (`DEPLOYMENT.md`) but not executed.
- **No load/performance or security testing has been performed.** No load testing, no dependency
  vulnerability scanning automation, and no penetration testing has been done.
- **The data classification framework is draft guidance, not approved policy.** It is a reasonable
  starting point authored for the platform, explicitly marked pending legal/compliance sign-off.
  See `RESPONSIBLE_AI_SECURITY.md`.
- **No AI tool has a decision-backed approval status yet.** The `ToolSchema.approvalStatus` field
  defaults to `not_assessed`; any tool shown as approved in the future must reflect an actual
  review, not a default or an assumption.
