# Internal Launch Package — Abler AI Hub

This package collects the materials needed to introduce Abler AI Hub internally once a launch
decision is made. Several items here (the announcement email, the workshop and challenge outlines)
are drafts for someone else to own, finalize and send/run — they are not sent or scheduled by
anything in this repository.

## 1. Executive summary

Abler AI Hub is an internal platform that gives Abler Nordic employees a single place to learn AI
fundamentals, find investment and productivity workflows and prompts tailored to our work in
private equity, private credit, financial inclusion and digital financial services, and understand
what's safe to do with AI tools today. It ships as an MVP: a working content library, search, and
one interactive tool (an IRR/MOIC calculator), built without a database, without live AI API calls,
and without real single sign-on — each of those is a deliberate, documented next step rather than a
gap nobody noticed. The intent is to get a genuinely useful, low-risk starting point in front of
employees, then expand deliberately (see `ROADMAP.md`) as approvals and infrastructure catch up.

## 2. Expected organizational benefits (expected, not measured)

*(These are anticipated benefits, not measured outcomes — no usage or impact data exists yet for a
platform that has not launched.)*

- Faster, more consistent onboarding to safe and effective AI tool use across functions.
- A shared, investment-lifecycle-specific library of workflows and prompts, reducing duplicated
  effort figuring out "how do I use AI for this" independently across teams.
- Clearer, centrally maintained guidance on data classification and tool approval status, reducing
  ad hoc/inconsistent judgment calls about what's safe to share with which tool.
- A visible, low-risk example (the IRR/MOIC calculator) of what a small, well-scoped internal AI/
  software tool looks like, as a reference point for future internal builds.
- A structured backlog (the Opportunity list) for surfacing and prioritizing future AI use cases,
  rather than losing good ideas in ad hoc conversations.

## 3. Five-minute platform demo script

1. Open the homepage and point out the **"What do you want to achieve today?"** section.
2. Click one of its actions to land in a relevant library (e.g. an investment workflow).
3. Open a specific **workflow** and walk through its structure: business problem, when to use it,
   required inputs, steps, a synthetic example, and its QA checklist/human-judgment notes.
4. Open the **Prompt Library**, pick a related prompt, and **copy** it.
5. Open the **IRR/MOIC calculator** in the AI Playground / Application Lab, enter a couple of
   sample cash flows, and show the result — note out loud that this runs entirely in the browser
   and sends no data anywhere.
6. Open the **Responsible AI Center** and show the data-classification guidance, noting it is
   clearly marked as draft pending formal approval.

## 4. Draft internal announcement email

> **DRAFT — NOT SENT.** Placeholder for an executive sponsor to review, edit, and send under their
> own name once a launch decision is made.

---

**Subject:** Introducing Abler AI Hub — our new internal AI resource

Hi all,

I'm glad to share that we've launched the first version of **Abler AI Hub**, a new internal
platform to help all of us use AI more effectively and responsibly in our work.

Abler AI Hub brings together: an AI Academy with beginner-to-advanced lessons; a library of
investment and productivity workflows built around how we actually work, across our focus areas in
private equity, private credit, financial inclusion and digital financial services; a prompt
library; a guide to which AI tools are evaluated (and their current approval status) for which
uses; and a Responsible AI Center with practical, if still-draft, guidance on what's safe to share
with AI tools and what isn't.

This is a first version. A few things are intentionally not yet in place: there's no single
sign-on yet (so [describe current access arrangement]), the data-classification guidance is a draft
pending formal review by legal/compliance, and a few interactive demos are illustrative rather than
live. We'd rather launch something genuinely useful now and keep building deliberately than wait
for everything to be perfect.

Please take 10 minutes this week to look around, starting from the homepage's "What do you want to
achieve today?" section. I'd welcome your feedback through the Community section — this is meant to
grow based on what's actually useful to you.

Thanks,
[Executive sponsor name]

---

## 5. 30-minute employee introduction workshop outline

1. (5 min) Why this platform exists — the problem it addresses, what it is and isn't.
2. (5 min) Live walkthrough of the homepage and the "what do you want to achieve today" flow.
3. (5 min) Tour one workflow and one prompt relevant to the audience in the room.
4. (5 min) Responsible AI Center: data classification basics and tool approval status — emphasize
   this is draft guidance pending formal sign-off, and what that means practically today.
5. (5 min) Live demo of the IRR/MOIC calculator as an example of a safe, client-side tool.
6. (5 min) Q&A and how to give feedback (Community section).

## 6. Suggested first-week learning plan

See `ONBOARDING_GUIDE.md` for the full one-page version; outline:

- Day 1: Homepage + AI Academy beginner track + Responsible AI Center data-classification article.
- Day 2: Role-relevant library (Investment Workflow Library or Productivity Library).
- Day 3: Prompt Library — adapt one prompt to a real (but non-confidential) task.
- Day 4: AI Tool Explorer — check approval status of tools already in use.
- Day 5: IRR/MOIC calculator + AI Radar skim.

## 7. 30-day AI adoption challenge outline

*(Outline only — participation mechanics, incentives and tracking would need to be decided by
whoever runs this; no tracking infrastructure for this exists in the platform today.)*

- **Week 1 — Foundations:** Complete the beginner AI Academy track; read the full Responsible AI
  Center.
- **Week 2 — Apply one workflow:** Pick one workflow relevant to your role and actually use it on
  a real (non-confidential, or appropriately classified) task.
- **Week 3 — Prompt practice:** Adapt and reuse at least two prompts from the Prompt Library in
  real work; note what worked and what didn't.
- **Week 4 — Share back:** Submit one piece of feedback, a suggested prompt improvement, or a new
  Opportunity backlog idea through the Community section.

## 8. Management presentation outline (slide titles only)

1. Abler AI Hub — Executive Summary
2. The Problem This Solves
3. What's Included (Product Surface Area)
4. Live Demo (follow the 5-minute script in Section 3)
5. What's Deliberately Not Included Yet (and Why)
6. Content Approach — How Quality and Safety Are Maintained
7. Responsible AI and Data Classification — Current Draft Status
8. Roadmap — Phases 2–4
9. Decisions Needed From Leadership (see Section 10)
10. Next Steps and Timeline

## 9. Pilot feedback questionnaire (8–10 questions)

1. How would you rate your overall first impression of Abler AI Hub? (1–5)
2. Were you able to find something relevant to your role within the first few minutes? (Yes/No —
   if no, what were you looking for?)
3. Did you try a workflow or prompt from the library? If so, how useful was it for your actual
   work? (1–5 + free text)
4. Did you try the IRR/MOIC calculator or another AI Playground demo? How clear was it that no
   data leaves your browser?
5. Was the Responsible AI Center's guidance (especially data classification) clear and practical?
   (1–5 + free text)
6. Did you understand which AI tools are currently approved for which uses after visiting the AI
   Tool Explorer? (Yes/No/Unsure)
7. What content or workflow is missing that you'd want to see next?
8. Did you encounter anything confusing, broken, or incorrect? Please describe.
9. How likely are you to return to Abler AI Hub as part of your normal work? (1–5)
10. Any other feedback?

## 10. Security/policy decisions requiring internal approval before wider rollout

These must be explicitly decided by authorized personnel before rollout beyond a small pilot group:

- **Tool approval status** — a real, decision-backed `approvalStatus` for each AI tool profiled,
  rather than the current `not_assessed` default.
- **Data classification sign-off** — formal legal/compliance review and adoption (or amendment) of
  the draft four-tier data-classification framework (`RESPONSIBLE_AI_SECURITY.md`).
- **SSO provider choice** — Microsoft Entra ID vs. Google Workspace (whichever the organization
  already uses), plus the real role-to-permission mapping for Employee/Contributor/Reviewer/
  Administrator.
- **Deployment hosting choice** — Vercel vs. the organization's existing cloud infrastructure vs.
  internal/private hosting (see `DEPLOYMENT.md`), including whatever security/vendor review that
  choice requires.
- **Any budget for operational agents** — whether and how much to authorize for System B (see
  `AUTOMATION_SETUP.md` and `OPERATING_COST_MODEL.md`), including the specific monthly/per-job/
  token/concurrency caps and model choices.

Until these are resolved, any rollout beyond a small, informed pilot group should be treated as
premature.
