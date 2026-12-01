# Automation Setup — System B (Operational Intelligence Agents)

**Current state: nothing in this document is running.** System B — the operational/scheduled
intelligence agents described in the master spec — is designed, not deployed. This document
explains how it *would* be configured if and when it is explicitly authorized, what controls must
exist first, and a concrete, low-risk recommended first step. The platform (Abler AI Hub itself)
works fully today with zero operational agent jobs running, and that must remain true regardless of
whether System B is ever turned on.

## 1. What System B is

Five designed job types, each mapped to a cadence:

| Job | Suggested cadence | Purpose |
|---|---|---|
| Research scan | Daily | Scan for new AI developments relevant to Abler Nordic (new models, tools, techniques) and draft candidate AI Radar entries |
| Use-case development | Twice weekly | Develop and score new AI use-case opportunities for the backlog (feeding `OpportunitySchema`) |
| Content/QA review | Weekly | Re-check existing published content for staleness, broken links, or outdated claims |
| Intelligence brief | Weekly | Summarize the week's research scan and QA findings into a digestible brief for human readers |
| Strategic review | Monthly | A higher-level pass reviewing backlog priorities, content coverage gaps, and overall platform health |

These correspond to System A's development-time subagent roles (see `CONTENT_GUIDE.md`) acting on
a schedule rather than being invoked ad hoc during development — e.g. the Research scan job would
run the AI Technology Intelligence role's prompt/logic on a timer, instead of a person invoking it
manually.

## 2. Why nothing runs automatically today

Three things are all simultaneously required before any System B job executes, and none of them
exist yet:

1. **A real scheduler.** Nothing in this repository currently triggers any job on a timer. A real
   scheduler — e.g. a GitHub Actions `schedule:` cron workflow, or the Claude Agent SDK running
   against a hosted worker — must be explicitly added and configured.
2. **Credentials.** Any job that calls a model API needs a provisioned, budgeted API credential.
   None is provisioned in this release (`ANTHROPIC_API_KEY` in `.env.example` is unset by default
   and documented as future/optional).
3. **Budget authorization.** Recurring scheduled AI API usage has an ongoing cost. Nothing should
   run before someone with budget authority has explicitly approved a spending cap (see Section 3
   and `OPERATING_COST_MODEL.md`).

Until all three are in place and explicitly authorized, System B stays in "designed, not running"
state by design — this is a safeguard, not an oversight.

## 3. Budget and cost controls needed before enabling any job

Before any System B job is turned on, the following controls should be configured and enforced in
code (e.g. checked before every job run, not just documented):

- **Monthly spend cap** — a hard ceiling on total System B spend per calendar month, below which
  jobs run normally and above which they stop and alert rather than silently overspending.
- **Per-job spend cap** — a ceiling on what any single job run may spend, to bound the blast radius
  of one misbehaving run (e.g. an unexpectedly long research scan).
- **Max tokens per run** — an explicit input/output token ceiling per job invocation.
- **Max concurrent jobs** — a limit on how many System B jobs may run at once, to prevent runaway
  parallel spend and to keep output manageable for human review.
- **Model selection by task complexity** — not every job needs the most capable (and most
  expensive) model; cheaper/faster models should be used for simpler, well-defined tasks (e.g.
  basic link-checking in the QA review job) and reserved for genuinely complex reasoning tasks
  (e.g. synthesizing the weekly intelligence brief).

These caps are the actual control mechanism referenced from `OPERATING_COST_MODEL.md` — that
document explains the cost implications; this document is where the caps themselves should be
specified once chosen.

## 4. Recommended first step (concrete, low-risk)

Rather than enabling the full five-job System B at once, the recommended first step is a single,
**manually-triggered** (not scheduled) GitHub Actions workflow:

1. The workflow is triggered manually (`workflow_dispatch`), not on a cron schedule, for its first
   iteration — this keeps a human in the loop on *when* it runs, in addition to reviewing *what* it
   produces.
2. It reads the AI Technology Intelligence agent's prompt/instructions (the same role used in
   System A, per `CONTENT_GUIDE.md`).
3. It calls a model API using a provisioned, budgeted credential, with an explicit per-run token
   cap.
4. It writes its findings to a plain file — e.g. a `research-inbox/` file or dated entry — **for
   human review**. It does **not** write directly into `src/content/radar/` or any other published
   content directory, and it does **not** open a pull request or merge anything automatically.
5. A person reviews the research-inbox output and, if it's worth publishing, manually turns it into
   a proper Radar update (or other content) following the normal `CONTENT_GUIDE.md` pipeline — PR,
   review, merge.

Only after this manual, single-job, human-reviewed-output pattern has run successfully a few times
should cron-based scheduling, additional job types, or direct-to-content-directory writes even be
considered — and each of those would be a separate, explicit decision, not an automatic escalation.
