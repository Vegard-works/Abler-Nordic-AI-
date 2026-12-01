# Changelog

All notable changes to Abler AI Hub are recorded here. This file is maintained going forward
alongside the codebase; this entry documents the initial MVP build.

## 0.1.0 — Initial MVP release — 2026-12-01

Initial build of Abler AI Hub, an internal AI-enablement platform for Abler Nordic.

### Added

- Next.js 14 (App Router) + TypeScript + Tailwind CSS application shell, React 18.
- Content pipeline: Markdown + YAML frontmatter content authored under `src/content/`, parsed with
  `gray-matter`, validated against zod schemas in `src/content/schemas.ts` via
  `src/content/loader.ts`. Build fails loudly on invalid content.
- Eleven content types: lessons, learning paths, investment/productivity workflows, prompts, tool
  profiles, tool comparisons, AI radar updates, Responsible AI articles, templates/checklists,
  opportunity backlog items, and Application Lab entries.
- Product surface area: homepage with a "what do you want to achieve today" entry point, AI
  Academy, Investment Workflow Library, Productivity Library, Prompt Library, AI Tool Explorer, AI
  Radar, AI Playground, Application Lab, Employee Toolkit, Responsible AI Center, Community, and a
  stubbed Admin area.
- Client/server keyword + fuzzy search via Fuse.js over parsed content collections, with no
  external search service.
- IRR/MOIC calculator (`src/components/apps/IRRMoicCalculator.tsx` + `src/lib/finance.ts`),
  fully client-side, using a bisection root-solver; no data leaves the browser.
- Vitest unit test coverage for content schema validation, financial calculation correctness
  (against hand-computed reference cases), and search relevance.
- A stubbed/dev-mode access model documenting an intended future real-SSO path (Microsoft Entra ID
  or Google Workspace via NextAuth.js or equivalent), with four planned roles: Employee,
  Contributor, Reviewer, Administrator.
- A draft, four-tier data classification framework
  (`src/content/responsible-ai/data-classification-framework.md`), explicitly marked as pending
  formal legal/compliance approval.
- MVP baseline content authored and reviewed via pull request across every content type (target
  volumes: 10 AI Academy lessons, 4 learning paths, 15 investment + 5 productivity workflows, 25
  prompts, 6 tool profiles, 2 tool comparisons, 10 Responsible AI draft-guidance articles, 10
  checklists/templates, 10 opportunity backlog items, 5 AI radar updates, 1 working interactive
  app, with 2 further lightweight playground demos as stretch).
- Documentation set under `docs/` covering product requirements, architecture, content authoring,
  responsible AI/security, deployment, admin operations, employee onboarding, testing, automation
  setup for the (not-yet-running) operational intelligence system, operating cost model, roadmap,
  known limitations, and the internal launch package.
- `.env.example` documenting every environment variable the application may use now or in a
  documented future phase, with no real values.

### Explicitly not included in this release

- Real authentication/SSO (dev-mode stub only).
- Live AI API calls from the public-facing site (AI Playground uses static/pre-generated or
  locally-deterministic content only; "live API mode" toggle is present but disabled).
- Any production deployment (no public URL, no production credentials, no spend authorized).
- A database (content lives in git-tracked Markdown files for this release).
- Any automatically running operational intelligence agent jobs (System B is designed, not
  scheduled or credentialed).
- Full Phase 2+ target content volumes (this release ships the MVP baseline only).
