# Abler AI Hub — Product Requirements Document

Status: MVP build in progress. This document describes the product as targeted for the initial
release ("Phase 1"), not a finished, deployed product. See `ROADMAP.md` for what comes later and
`KNOWN_LIMITATIONS.md` for an honest list of gaps.

## 1. Mission

Abler AI Hub is an internal AI-enablement platform for Abler Nordic, an impact-oriented investment
manager working in private equity, private credit, financial inclusion and digital financial
services across emerging and frontier markets. The platform's purpose is to help every employee —
from someone who has never used an AI tool to an advanced internal builder — find, learn, and
safely apply AI in their day-to-day work, with content and guidance specific to Abler Nordic's
investment and operating context.

The platform is **not** a trading system, a deal-execution tool, or a system of record. It is an
enablement, education and knowledge-management layer that sits alongside existing tools.

## 2. Personas

- **Beginner employee** — has used consumer AI chat tools casually, is unsure what is safe to enter
  into them, wants a plain-language starting point (AI Academy, Responsible AI Center).
- **Investment/portfolio team member** — wants concrete, lifecycle-stage-specific workflows and
  prompts (e.g. deal origination, due diligence, financial modeling) that reflect Abler Nordic's
  sectors and geographies.
- **Operations/support function staff** (finance, legal/compliance, IR, HR/admin, marketing) —
  wants productivity workflows and prompts relevant to their own function, not just investment use
  cases.
- **Advanced internal builder / power user** — wants to understand how the platform itself works,
  explore the Application Lab, and potentially propose or help build new internal tools.
- **Reviewer / content approver** — a subject-matter expert or compliance-adjacent reviewer who
  approves content changes via pull request review (see `CONTENT_GUIDE.md`).
- **Administrator** — manages roles (in the stubbed MVP auth model), oversees content moderation
  workflow, and holds the (currently unconfigured) controls for any future operational agent jobs.

## 3. Product surface area

- **Homepage** — an entry point organized around "what do you want to achieve today," routing
  users into the relevant library or tool rather than a generic content list.
- **AI Academy** — structured lessons and learning paths for building AI literacy.
- **Investment Workflow Library** — step-by-step workflows mapped to the investment lifecycle
  (deal origination through exit/realization).
- **Productivity Library** — workflows for non-investment, cross-functional productivity tasks.
- **Prompt Library** — reusable, tested prompt templates with guidance on why they work.
- **AI Tool Explorer** — profiles of AI tools with an explicit approval-status field (not yet
  assessed / under review / approved for specified uses / restricted / not approved), plus
  tool-to-tool comparisons for specific tasks.
- **AI Radar** — curated updates on AI developments relevant to Abler Nordic's work.
- **AI Playground** — interactive demos, including the IRR/MOIC calculator, using static or
  locally-deterministic content; a "live API mode" toggle is visible but disabled by default (see
  Non-Goals below).
- **Application Lab** — a catalog of small internal applications (starting with the IRR/MOIC
  calculator), documenting what was built, how, and why, as a model for future internal tools.
- **Employee Toolkit** — checklists, templates, canvases and cheat sheets for applying AI
  responsibly in everyday tasks.
- **Responsible AI Center** — draft guidance on data classification, confidentiality,
  hallucination/verification, vendor evaluation, human oversight, incident reporting, bias/fairness
  and security, clearly marked as draft pending formal sign-off where applicable.
- **Community** — space for feedback and (in later phases) user-submitted content proposals.
- **Admin** — a stubbed administrative area for content moderation status and (not-yet-configured)
  operational agent oversight; see `ADMIN_GUIDE.md`.

## 4. Success criteria (for this release)

- All content that ships validates cleanly against the zod schemas in `src/content/schemas.ts`;
  the build fails loudly on any invalid record rather than publishing bad data.
- The MVP baseline content volume (see `ROADMAP.md` / master spec) is authored, reviewed via pull
  request, and published for at least one representative set across every content type.
- Core user journeys work end-to-end in the running dev server: find a workflow, copy a prompt,
  use the IRR/MOIC calculator, read a Responsible AI article, search across content.
- Automated tests (Vitest) pass for schema validation, financial calculations and search behavior.
- No confidential company data, real non-public portfolio materials, or personal employee data
  exists anywhere in the repository; all examples are synthetic/fictional.
- The platform functions correctly with zero operational agent jobs running (System B is designed,
  not deployed — see `ARCHITECTURE.md` and `AUTOMATION_SETUP.md`).

## 5. Explicit non-goals for this release

- **No real single sign-on.** Authentication in the MVP is a stubbed/dev-mode access model. Real
  SSO via an organization-approved identity provider is a documented future path, not implemented.
- **No live AI API calls from the public-facing site.** AI Playground demos use pre-generated or
  locally-deterministic content, clearly labeled. The "live API mode" toggle exists in the UI as a
  placeholder and is disabled/stubbed pending explicit budget and credential authorization.
- **No production deployment.** Deployment options are documented (`DEPLOYMENT.md`) but nothing has
  been deployed publicly; no production credentials or spend have been authorized.
- **No database / persistent multi-user state.** Content lives in git-tracked Markdown files for
  this release; a PostgreSQL + auth upgrade path is documented as a future phase only.
- **No automatically running operational intelligence agents.** The System B agents described in
  the master spec are designed but require explicit scheduler configuration, credentials and a
  budget cap before any job executes (`AUTOMATION_SETUP.md`).
- **No full target content volumes.** This release targets the MVP baseline volumes, not the larger
  Phase 2+ target volumes (see `ROADMAP.md`).
