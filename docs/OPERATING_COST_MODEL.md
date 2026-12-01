# Operating Cost Model

This is an honest, deliberately non-specific cost model. It gives ranges and categories to reason
about, not invented dollar figures — any real budget decision should be based on current, verified
vendor pricing at the time of the decision, not on numbers written into this document today.

## 1. Current MVP cost: effectively hosting-only

In this release:

- There are **no paid AI API calls at runtime** from the public-facing site (see
  `ARCHITECTURE.md`). The AI Playground uses static/pre-generated or locally-deterministic content.
- There is **no database**, so there is no database hosting/licensing cost.
- The application is a fairly standard Next.js app (server-rendered pages plus some client-side
  interactivity); it does not have unusual compute requirements for an internal tool with a modest,
  known user base (Abler Nordic employees).

So the current, real recurring cost — once (and if) this is actually deployed — is essentially:
**a small hosting plan** of whichever type is chosen in `DEPLOYMENT.md` (a Vercel-style PaaS plan,
a small slice of the organization's existing cloud infrastructure, or an internal server's
amortized cost). This document intentionally does not state a specific dollar figure for that plan,
because:

- Vendor pricing changes over time and by tier/usage, and a number written here today could be
  stale or simply wrong by the time anyone reads it.
- The organization's existing cloud infrastructure (Option B in `DEPLOYMENT.md`) may have
  internal chargeback/allocation rules that don't map cleanly to a public price list at all.

**Action for whoever budgets this:** verify current vendor pricing (Vercel's published plans, or
the relevant internal cloud cost-allocation figures) at the time a deployment decision is actually
made, rather than budgeting off any number in this document.

## 2. What future operational-agent (System B) API usage would add

If and when System B (see `AUTOMATION_SETUP.md`) is authorized and configured, it would add a new,
separate cost category: **paid model API usage**, driven by:

- How many of the five job types are enabled (daily research scan, twice-weekly use-case
  development, weekly QA review, weekly intelligence brief, monthly strategic review) — running
  only the daily scan costs materially less than running all five on their suggested cadences.
- How much content/context each job processes per run (longer research inputs and longer output
  briefs cost more per run than short, narrow checks).
- Which model is used for which job — per `AUTOMATION_SETUP.md`'s "model selection by task
  complexity" control, simpler jobs (e.g. link-checking) should use a cheaper/faster model, while
  only genuinely complex synthesis tasks (e.g. the weekly intelligence brief) should use a more
  capable, more expensive model.

Again, this document does not invent a specific dollar-per-token or dollar-per-month figure for
System B, because actual cost depends on the model provider's current published pricing at
whatever time System B is actually enabled, and on the specific caps chosen (see below). Whoever
authorizes System B should price it out against current vendor rate cards for the specific model(s)
selected, multiplied by the caps below, before approving a budget.

## 3. The control mechanism: configurable caps

The caps defined in `AUTOMATION_SETUP.md` Section 3 are the actual cost-control mechanism, and
should be set as explicit, reviewed numbers *before* any System B job is enabled — not left
implicit:

- Monthly spend cap (hard ceiling, triggers stop-and-alert if approached/exceeded)
- Per-job spend cap (bounds a single run's worst case)
- Max tokens per run (bounds a single run's size directly, independent of price fluctuation)
- Max concurrent jobs (bounds parallel spend and output volume)
- Model selection by task complexity (keeps average cost per run down by not over-using the most
  expensive model for simple tasks)

A reasonable way to think about budgeting once pricing is verified: **(expected runs per month) ×
(expected average tokens per run) × (current price per token for the selected model) ≤ monthly
spend cap**, computed separately per job type and summed, then compared against whatever monthly
figure is actually authorized. This is a formula to apply with real numbers at authorization time,
not a filled-in calculation here.

## 4. Summary

- Today: hosting-only cost, no paid AI API usage, no database cost. Get a current quote before
  budgeting a hosting plan.
- Future (if authorized): add paid model API usage for System B, bounded by explicit, reviewed
  caps (monthly, per-job, token, concurrency) and a model-selection-by-complexity policy. Price it
  with current vendor rates at authorization time, not with figures from this document.
