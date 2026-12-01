# Content Guide

This guide explains how to author each content type, the content lifecycle, and which
development-time subagent role is responsible for each lifecycle stage. All field-level detail is
derived directly from `/home/user/src/content/schemas.ts`, which remains the single source of
truth — if this guide and the schema ever disagree, the schema wins.

## 1. General rules for every content type

- Every content file is Markdown with YAML frontmatter, parsed by `gray-matter` and validated by
  `src/content/loader.ts` against the matching zod schema.
- Every content type shares a base set of frontmatter fields (`BaseContentFields` in
  `schemas.ts`): `id`, `slug`, `title`, `summary`, `status`, `authoringAgent`, optional `reviewer`,
  `createdDate`, `lastUpdated`, optional `lastVerified`, `version` (defaults to `"1.0"`), `tags`,
  `relatedContent`, and `sources` (an array of `{ label, url?, publisher?, sourceDate?,
  lastVerified? }`).
- `status` is one of `draft | in_review | approved | published | archived | rejected` (defaults to
  `published` when omitted — so in practice, every new file should explicitly set `status: draft`
  until it has actually been reviewed and approved; relying on the default to keep something
  unpublished is a mistake).
- All examples must be synthetic/fictional (e.g. the fictional country "Northland", fictional
  companies). No real non-public portfolio data, counterparty data, or personal employee data may
  appear in any content file.
- A file that fails `schema.safeParse(...)` fails the build. Run `npm run build` (or the relevant
  Vitest schema tests — see `TESTING_GUIDE.md`) locally before opening a PR.

## 2. Content types and their fields

### Lessons (`src/content/lessons/`) — `LessonSchema`
Fields beyond the base set: `track` (`beginner|intermediate|advanced`), `moduleNumber`,
`lessonNumber`, `estimatedMinutes`, `prerequisites` (slugs), `learningObjectives`,
`commonMistakes`, `knowledgeCheck` (array of `{ question, options, correctIndex, explanation }` —
these are the inline knowledge checks; see `ROADMAP.md` for planned standalone quizzes beyond
this), `followUpLessons` (slugs), and `body` (the Markdown lesson content).

### Learning paths (`src/content/learning-paths/`) — `LearningPathSchema`
`role` (a `Department` enum value — the function this path targets), `lessonSlugs` (ordered list of
lesson slugs), `estimatedWeeks`.

### Workflows (`src/content/workflows/`) — `WorkflowSchema`
Covers both investment workflows and productivity workflows via `category`
(`investment|productivity`). Fields: `lifecycleStage` (investment lifecycle stage, or
`not-applicable` for productivity workflows), `relevantRoles` (`Department[]`), `difficulty`,
`dataClassification` (`public|internal|confidential|highly_restricted` — must be set honestly per
`RESPONSIBLE_AI_SECURITY.md`), `businessProblem`, `whenToUse`, `requiredInputs`,
`recommendedTools`, `steps` (array of `{ title, detail }`), `prompts` (slugs of prompts used),
`syntheticExample`, `exampleOutput`, `qaChecklist`, `humanJudgmentRequirements`, `commonMistakes`,
`timeSavings` (`{ estimateLabel, basis: "estimated"|"validated", note? }` — be explicit about
whether a time-savings claim is validated or merely estimated), and `implementationDifficulty`.

### Prompts (`src/content/prompts/`) — `PromptSchema`
`category` (one of `quick, structured_analytical, deep_research, multi_step_workflow, template,
document_analysis, financial_modeling, coding, agent_instructions, quality_assurance`),
`department` (`Department[]`), `lifecycleStage`, `difficulty`, `compatibleTools`, `variables`
(placeholder names used in the prompt text), `promptText`, `whyItWorks`, optional `exampleInput`/
`exampleOutput`.

### Tools (`src/content/tools/`) — `ToolSchema`
`provider`, `website` (URL), `bestUseCases`, `relevantFunctions` (`Department[]`), `pricing`
(`{ summary, verifiedDate? }`), `integrations`, `strengths`, `limitations`, `learningDifficulty`,
`dataHandling`, `enterpriseSecurity`, `approvalStatus` (`not_assessed | under_review |
approved_for_specified_uses | restricted | not_approved` — defaults to `not_assessed`; never mark a
tool approved without a real, documented decision behind it), `alternatives`, `practicalExamples`,
and `testedBy` (`hands_on_tested | documentation_based | untested_recommendation` — be honest about
how a tool profile's claims were actually verified).

### Tool comparisons (`src/content/tool-comparisons/`) — `ToolComparisonSchema`
`task` (what's being compared for), `toolSlugs`, `verdict`, `comparisonTable` (array of
`{ criterion, values: Record<toolSlug, string> }`).

### Radar updates (`src/content/radar/`) — `RadarUpdateSchema`
`category` (`model_release, new_tool, product_feature, investment_use_case,
research_development, security_update, workflow_improvement, learning_opportunity`),
`publicationDate`, `sourceDate`, `relevanceToAbler`, `recommendedAction`, `relevantDepartments`,
`confidence` (`verified | likely | unverified | vendor_claim` — never mark something `verified`
without an actual source check), `relatedTutorials`.

### Responsible AI articles (`src/content/responsible-ai/`) — `ResponsibleAIArticleSchema`
`category` (`data_classification, confidentiality, hallucination_verification,
vendor_evaluation, human_oversight, incident_reporting, bias_and_fairness, security`),
`isDraftPendingApproval` (boolean, defaults to `true` — leave this `true` until legal/compliance has
formally signed off; see `RESPONSIBLE_AI_SECURITY.md`), `body`.

### Templates/checklists (`src/content/templates/`) — `TemplateSchema`
`type` (`checklist | template | canvas | cheat_sheet | glossary`), `items` (the list content).

### Opportunities (`src/content/opportunities/`) — `OpportunitySchema`
`description`, `scoring` (eight 1–5 scores: `strategicValue, timeSavingsPotential,
qualityImprovement, usersAffected, frequencyOfUse, implementationComplexity, securityRisk,
confidenceInBenefits`), `requiredInvestment`, `backlogStatus` (`proposed | prioritized | approved |
in_progress | rejected | done`), `assumptions`. Note: unlike other collections, `getOpportunities()`
in `loader.ts` does **not** filter by publication status — the backlog intentionally shows items at
every stage, since it is a working view rather than finished public content.

### Apps (`src/content/apps/`) — `AppEntrySchema`
`businessObjective`, optional `route`, `architectureOverview`, `buildInstructions`,
`masterPrompt`, `estimatedComplexity`, `maintenanceRequirements`, `securityConsiderations`. This is
where the IRR/MOIC calculator (and any future Application Lab entry) is documented as content, in
addition to its actual implementation in `src/components/apps/` and `src/lib/`.

## 3. Content lifecycle and subagent responsibility

The content lifecycle used across the platform is:

```
DISCOVERED → PRIORITIZED → DRAFT → TESTED → QA REVIEW → SECURITY REVIEW →
HUMAN APPROVAL → PUBLISHED → MONITORING → ARCHIVED
```

This lifecycle applies conceptually to all content types, though not every stage produces a
visible artifact for every type (a simple glossary template, for instance, may not need a
dedicated "TESTED" stage in the sense a financial calculator does).

Sixteen development-time subagents exist under `/home/user/.claude/agents/` (System A — see
`ARCHITECTURE.md` Section 6). They are referenced here by the role names used in the master spec;
the exact agent filenames may differ slightly and should be checked directly in that directory.
Responsibility by lifecycle stage:

| Stage | Primary responsible role(s) |
|---|---|
| DISCOVERED | AI Technology Intelligence (general AI developments); AI Tool Evaluation & Benchmarking (new/updated tools); Investment Intelligence and Impact/ESG & Financial Inclusion (domain-specific opportunities and radar items) |
| PRIORITIZED | Chief AI Officer/Orchestrator (backlog prioritization and scoring per `OpportunitySchema.scoring`); AI Use Case Innovation (use-case framing and feasibility) |
| DRAFT | Learning & Curriculum Design (lessons, learning paths); Prompt Engineering & Workflow (prompts, workflows); Financial Modeling & Analytics (financial-modeling content and the IRR/MOIC calculator's logic); Investment Intelligence / Impact/ESG & Financial Inclusion (domain content for investment workflows); AI Application Engineering (Application Lab entries); UX/Product/Design (surface-level product and interaction decisions) |
| TESTED | AI Application Engineering (Vitest unit tests for app logic); Financial Modeling & Analytics (hand-computed reference cases for financial calculations) |
| QA REVIEW | QA & Critical Review (accuracy, internal consistency, broken links/slugs, schema compliance beyond the automated check) |
| SECURITY REVIEW | Responsible AI/Security/Compliance (data classification correctness, no confidential/real data, no unsafe tool/data guidance) |
| HUMAN APPROVAL | A human reviewer, via pull request review — **this stage is deliberately not an agent**. Agents prepare, test and review content, but publication approval in this MVP is a human decision exercised through git. The `reviewer` frontmatter field should name that person. |
| PUBLISHED | Editorial & Knowledge Management (merges the PR, which — per the content pipeline in `ARCHITECTURE.md` — *is* publishing; also manages cross-linking via `relatedContent`) |
| MONITORING | Platform Maintenance & Reliability (build health, broken links, stale `lastVerified` dates); AI Adoption & Change Management (usage feedback, Community input in later phases) |
| ARCHIVED | Editorial & Knowledge Management (sets `status: archived`); Chief AI Officer/Orchestrator (decides when content is superseded or out of date) |

The remaining roles not pinned to a single stage — Chief AI Officer/Orchestrator — also act across
the whole lifecycle in a coordinating capacity, and UX/Product/Design and AI Adoption & Change
Management inform multiple stages (DRAFT for product surfaces, MONITORING for adoption signals).

Note on System B: the operational/scheduled jobs described in the master spec (daily research
scan, twice-weekly use-case development, weekly QA review, weekly intelligence brief, monthly
strategic review) are designed to *feed* the DISCOVERED and PRIORITIZED stages above and to
automate parts of QA REVIEW and MONITORING once authorized — but as documented in
`AUTOMATION_SETUP.md`, none of those jobs run automatically today. All content in this release was
produced through the manual/development-time (System A) process described above.

## 4. Practical authoring steps

1. Pick the right directory under `src/content/` for the content type.
2. Create a new `.md` file with a unique `slug` and `id`.
3. Fill in every required frontmatter field per the schema table above (optional fields may be
   omitted; array fields default to `[]` where the schema says `.default([])`).
4. Write the Markdown body (for types that have one: lessons, responsible AI articles).
5. Set `status: draft` while work is in progress.
6. Run `npm run typecheck` and the relevant Vitest schema tests locally.
7. Open a pull request. Request review from the appropriate human reviewer.
8. Once QA, security, and human approval are satisfied, set `status: published` and merge.
