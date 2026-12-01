# Roadmap

This roadmap distinguishes clearly between what is **fully functional today**, what is a **stub**
(visible or partially built but not doing its real job yet), and what is **not yet built at all**.
Nothing below should be read as a commitment to a date — phases are ordered by dependency and
logical sequencing, not by a schedule.

## Phase 1 — MVP (this build)

**Fully functional:**
- Content pipeline: author Markdown → gray-matter parse → zod validation
  (`src/content/schemas.ts` / `src/content/loader.ts`) → git PR review → merge-as-publish.
- Fuse.js-based keyword/fuzzy search over parsed content collections.
- The IRR/MOIC calculator (`src/components/apps/IRRMoicCalculator.tsx` + `src/lib/finance.ts`),
  fully client-side, bisection root-solver, unit-tested against hand-computed reference cases.
- Vitest unit tests for schema validation, financial calculation correctness, and search
  relevance.
- The full product surface area described in `PRD.md` (homepage, AI Academy, Investment Workflow
  Library, Productivity Library, Prompt Library, AI Tool Explorer, AI Radar, AI Playground,
  Application Lab, Employee Toolkit, Responsible AI Center, Community, Admin) as pages/UI, built
  against the content pipeline above.

**Stubbed (visible but not doing their real job yet):**
- Authentication: dev-mode/stubbed access, no real SSO, no real server-side role enforcement.
- "Live API mode" toggle in the AI Playground: present in the UI, disabled/non-functional.
- Admin area's agent operations dashboard concept: present as a concept, shows "not configured"
  since System B isn't running.

**Not yet built:**
- System B (operational/scheduled intelligence agents) wired to any real scheduler.
- A database of any kind.
- Full target content volumes (this release targets the MVP baseline — 10 AI Academy lessons, 4
  learning paths, 15 investment workflows + 5 productivity workflows, 25 prompts, 6 tool profiles,
  2 tool comparisons, 10 responsible AI draft-guidance articles, 10 checklists/templates, 10
  opportunity backlog items, 5 AI radar updates, 1 working interactive app (the IRR/MOIC
  calculator), with 2 more lightweight playground demos as stretch — not the larger Phase 2+ target
  volumes of 25 lessons / 40 workflows / 60 prompts / etc. described in the master spec).
- Any real deployment (see `DEPLOYMENT.md`).

## Phase 2 — Enhanced learning and adoption

Planned, not built:

- **Progress tracking** — per-employee tracking of lessons/paths completed. Requires real auth and
  persistent per-user state, so depends on at least a minimal version of the database/auth work
  that is otherwise framed as Phase 4 — may need to be pulled forward in part if progress tracking
  is prioritized before full SSO.
- **Quizzes beyond the inline knowledge checks** — `LessonSchema.knowledgeCheck` already supports
  simple inline multiple-choice checks per lesson today; standalone, more substantial quizzes
  (e.g. a module-level or path-level assessment) are a planned extension, not built.
- **Bookmarks** — per-employee saved content, same dependency on real auth/persistent state as
  progress tracking.
- **Maturity self-assessment** — a planned tool for an employee or team to gauge their own AI
  adoption maturity; not designed in detail yet.
- **Community submissions** — letting employees propose content (a workflow, a prompt, a radar
  item) through the Community section rather than only via a developer-authored PR; would still
  need to flow through the same QA/security/human-approval lifecycle described in
  `CONTENT_GUIDE.md`.
- **Reaching full target content volumes** — completing the larger Phase 2+ target volumes from the
  master spec (25 lessons, 40 workflows, 60 prompts, etc.) beyond the MVP baseline shipped in
  Phase 1.
- **A chatbot / AI assistant the user can ask questions to.** Not built — the AI Playground's
  "Live API mode" toggle already exists in the UI for exactly this, disabled by design. Before this
  can be turned on, three decisions are needed from the business owner: (1) an Anthropic API key,
  kept server-side only, never in client code or `.env.example`; (2) an explicit monthly/per-call
  budget cap (see `OPERATING_COST_MODEL.md`); (3) a scope decision — a general-purpose assistant,
  or one grounded only in this platform's own content (which would additionally need a retrieval
  layer over `src/content/`, not just a raw model call). Until all three are decided, this stays a
  disabled toggle, not a half-built feature.

## Phase 3 — Operational intelligence system wired to a real scheduler

Planned, not built. Depends entirely on explicit authorization per `AUTOMATION_SETUP.md`:

- Configure a real scheduler (GitHub Actions cron, or the Claude Agent SDK with a hosted worker).
- Provision budgeted credentials and enforce the cost-control caps from `AUTOMATION_SETUP.md`
  Section 3 (monthly cap, per-job cap, max tokens, max concurrency, model selection by complexity).
- Start from the single manually-triggered, human-reviewed-output workflow recommended in
  `AUTOMATION_SETUP.md` Section 4, and only expand toward scheduled, multi-job operation after that
  pattern is proven out.
- Build the real agent operations dashboard in the Admin area (run history, findings, cost vs.
  budget), rather than the current "not configured" placeholder.

## Phase 4 — Org-wide integration

Planned, not built:

- **Real SSO** — organization-approved identity provider (Microsoft Entra ID or Google Workspace)
  wired via NextAuth.js or equivalent, enforced server-side, fail-closed, with real role mapping
  for Employee/Contributor/Reviewer/Administrator.
- **Approved data integrations** — any connection to other internal systems, pending explicit
  review of what data would flow where and under what classification (see
  `RESPONSIBLE_AI_SECURITY.md`).
- **Analytics** — usage analytics across the platform (what's viewed, what's searched for, what's
  abandoned), designed with the same "no confidential data, no personal data beyond what's
  necessary and approved" discipline as the rest of the platform.
- Likely also where the documented PostgreSQL database upgrade actually lands, since progress
  tracking, bookmarks, Community submissions and analytics all want persistent, per-user state.
