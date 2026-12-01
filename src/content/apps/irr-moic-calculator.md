---
id: app-001
slug: irr-moic-calculator
title: "Private equity return simulator (IRR / MOIC)"
summary: "An interactive, deterministic calculator for modeling IRR and MOIC across a synthetic cash-flow schedule, with validated formulas you can audit."
status: published
authoringAgent: agent-10-ai-application-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-07"
lastUpdated: "2026-11-07"
version: "1.0"
tags: ["financial-modeling", "application-lab"]
relatedContent: ["build-irr-dilution-scenario-analysis"]
sources: []
businessObjective: >
  Let any employee explore how the timing and size of capital calls and distributions drive IRR and
  MOIC, using a synthetic (not real portfolio) cash-flow schedule, so the mechanics are understood
  before trusting a spreadsheet model built under time pressure.
route: "/apps/irr-moic-calculator"
architectureOverview: >
  A client-side React component (no server calls, no data leaves the browser). Cash flows are held
  in local component state; IRR is computed with a bisection-based root solver on the NPV function
  (src/lib/finance.ts), and MOIC as a simple sum-of-distributions-over-sum-of-calls ratio. Both
  functions are covered by unit tests in tests/finance.test.ts against hand-computed reference cases.
buildInstructions: >
  See src/components/apps/IRRMoicCalculator.tsx and src/lib/finance.ts. To extend: add a new
  cash-flow row type (e.g. recallable distributions) by extending the CashFlow type and updating
  the MOIC aggregation logic; keep the IRR solver untouched since it only depends on signed amount
  and period.
masterPrompt: |
  Act as a financial-modeling engineer. Build a single-page interactive IRR/MOIC calculator in
  React + TypeScript with no backend. Requirements: (1) a table of cash flow rows (period, amount,
  type: call or distribution) the user can add/edit/remove; (2) compute IRR via a bisection method
  on the NPV function, not a canned library, so the math is auditable; (3) compute MOIC as total
  distributions / total calls; (4) show a chart of cumulative cash flow by period; (5) include at
  least 3 unit tests comparing the IRR solver's output against hand-calculated reference cases
  (e.g. a single call followed by a single distribution, where IRR has a closed-form answer); (6)
  never send any entered data to a server or external API.
estimatedComplexity: intermediate
maintenanceRequirements: >
  Minimal — no external dependencies beyond the charting library already used elsewhere in the
  app. Re-run unit tests after any change to src/lib/finance.ts.
securityConsiderations: >
  Fully client-side; no data transmitted or persisted. Safe for use with synthetic or illustrative
  numbers; still not a substitute for the team's audited financial model for live deals.
---
