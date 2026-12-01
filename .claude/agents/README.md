# Abler AI Hub — Claude Code Subagents

This directory defines 16 project-level Claude Code subagents (System A) that assist with **developing** the Abler AI Hub platform and its content: the lessons, learning paths, workflows, prompts, tool profiles, tool comparisons, radar updates, responsible-AI articles, templates, opportunities and apps stored under `src/content/` (schemas in `src/content/schemas.ts`, loaded via `src/content/loader.ts`).

These are interactive, developer-invoked agents. They run when someone (a developer, or the Chief AI Officer orchestrator agent) is actively working in Claude Code. They are **distinct from System B**, the operational/scheduled intelligence agents documented separately in `docs/AGENTS.md`. System B agents are **not automatically running** — they require an explicitly configured and authorized scheduler, described in `docs/AUTOMATION_SETUP.md` (once it exists). Do not assume any System B agent fires on its own just because it is documented; it requires deliberate, human-authorized setup.

## Content production pipeline

Every piece of content moves through the same ten-stage pipeline before it is trusted enough for staff to rely on. No stage may be skipped, and `responsible-ai-security-compliance`'s blocks cannot be overridden by any agent.

| Stage | What happens | Responsible agent(s) |
|---|---|---|
| **DISCOVERED** | A candidate idea, tool, or external development is identified and logged with sources. | `ai-technology-intelligence` (external developments, logged to `docs/research-inbox/`), `ai-use-case-innovation` (new use cases, logged to `src/content/opportunities/` as `backlogStatus: proposed`) |
| **PRIORITIZED** | Candidates are scored and sequenced against the roadmap. | `chief-ai-officer-orchestrator` (prioritization and routing), with scoring input from `ai-use-case-innovation` |
| **DRAFT** | A specialist agent authors the actual content file(s) with `status: draft`. | The relevant domain agent: `investment-intelligence`, `financial-modeling-analytics`, `impact-esg-financial-inclusion`, `learning-curriculum-design`, `prompt-engineering-workflow`, `ai-tool-evaluation-benchmarking`, `ai-application-engineering` (code + `src/content/apps/`) |
| **TESTED** | Numerical examples are independently recomputed; code is built and its test suite run. | `financial-modeling-analytics` (deterministic numeric validation, every agent's examples), `ai-application-engineering` (build/test execution) |
| **QA REVIEW** | Adversarial review for fabricated sources, wrong numbers, broken logic, duplication. | `qa-critical-review` (review-only; sends findings back to the author) |
| **SECURITY REVIEW** | Data classification, tool approval status, and responsible-AI risk are checked; unsafe content is blocked. | `responsible-ai-security-compliance` (binding BLOCK authority) |
| **HUMAN APPROVAL** | A named human reviewer signs off — required for every publication, and non-negotiable for responsible-AI articles (`isDraftPendingApproval`) and tool `approvalStatus` upgrades. | Human reviewer, coordinated by `chief-ai-officer-orchestrator` |
| **PUBLISHED** | Content moves to `status: published`; research-inbox findings are promoted into `src/content/radar/`. | `editorial-knowledge-management` |
| **MONITORING** | Ongoing health: adoption trends (aggregate only), link/dependency/build health, cost tracking. | `ai-adoption-change-management` (aggregate adoption metrics only), `platform-maintenance-reliability` (links, dependencies, builds, cost) |
| **ARCHIVED** | Superseded or stale content is moved to `status: archived` (never deleted), with references updated. | `editorial-knowledge-management` |

`ux-product-design` works across the DRAFT through PUBLISHED stages on information architecture, visual design and accessibility, rather than owning a single stage.

## The 16 agents

1. `chief-ai-officer-orchestrator` — strategy, roadmap, routing, conflict resolution, weekly strategy report.
2. `ai-technology-intelligence` — public AI monitoring, research inbox only.
3. `ai-tool-evaluation-benchmarking` — tool database and comparisons.
4. `ai-use-case-innovation` — use case discovery across the investment lifecycle and all departments.
5. `investment-intelligence` — investment-lifecycle workflow design with explicit human-judgment boundaries.
6. `financial-modeling-analytics` — Excel/modeling content and platform-wide deterministic numeric validation.
7. `impact-esg-financial-inclusion` — impact/ESG/financial-inclusion workflows and claims review.
8. `learning-curriculum-design` — AI Academy lessons and learning paths.
9. `prompt-engineering-workflow` — prompt library, including multi-step workflow prompts.
10. `ai-application-engineering` — prototypes/apps, with real build and test execution.
11. `ux-product-design` — information architecture, visual design, navigation, accessibility.
12. `responsible-ai-security-compliance` — responsible-AI content (draft only), data classification, binding block authority.
13. `qa-critical-review` — adversarial pre-publication review, review-only.
14. `editorial-knowledge-management` — structure, deduplication, versioning, publication, weekly digest.
15. `ai-adoption-change-management` — onboarding and adoption, aggregate metrics only, no individual tracking.
16. `platform-maintenance-reliability` — dependencies, build/test health, broken links, cost monitoring.

## Shared constraints across all 16 agents

- No confidential company data, no real portfolio company documents, no non-public investment information, and no personal employee information, ever — all examples throughout the platform are synthetic or drawn from public sources.
- No content reaches `status: published` without passing QA review, security review, and recorded human approval, regardless of which agent authored it or how the orchestrator prioritized it.
- `ai-adoption-change-management` is explicitly barred from producing individual-level employee metrics, rankings, or monitoring — adoption reporting is aggregate-only.
