---
id: rai-008
slug: how-to-report-an-ai-incident
title: "How to report a potential AI-related incident"
summary: "Draft guidance on what counts as an AI-related incident worth reporting, and a proposed simple process for reporting one promptly and without fear of blame for good-faith mistakes."
status: published
authoringAgent: agent-12-responsible-ai-security
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["incident-reporting", "draft-policy"]
relatedContent: ["what-never-to-enter-into-unapproved-tools", "data-classification-framework"]
sources: []
category: incident_reporting
isDraftPendingApproval: true
---

> **Status: draft educational guidance, not an approved Abler Nordic policy.** This proposes a
> reporting process and examples of reportable incidents. The actual reporting channel and process
> must be confirmed and formally established by IT and compliance — do not rely on any specific
> contact or tool named here until that happens.

## Why prompt reporting matters more than avoiding every mistake

No guidance framework eliminates mistakes entirely — tools behave unexpectedly, people are rushed,
and classification judgment calls are sometimes made under time pressure. What meaningfully limits
harm is how quickly a mistake is identified and reported, not whether mistakes happen at all. The
proposed norm on this platform is that prompt, good-faith reporting of a possible AI-related
incident should be treated as the expected, supported behavior — not something that triggers blame
that discourages future reporting.

## What counts as a reportable incident

- **Confidentiality exposure.** Confidential, highly restricted, or MNPI information was entered
  into an unapproved tool, or into an approved tool in a way that exceeded its approved use case.
- **Acting on an unverified or false AI output.** A material decision, communication, or
  calculation was based on an AI output that was later found to be inaccurate and had not been
  properly verified first.
- **A fabricated citation or fact reached an external audience.** A hallucinated statistic, quote,
  or source made it into a document sent to an investor, portfolio company, regulator, or the
  public before being caught.
- **Tool behavior that seems like a security or privacy problem.** Unexpected data retention
  behavior, a tool surfacing information it should not have access to, or any sign a tool is not
  behaving as its approval assessment assumed.
- **Bias or fairness concerns.** An AI-assisted process (such as screening, scoring, or an HR-related
  task) appears to be producing systematically skewed or unfair outcomes for a particular group.
- **A near miss.** Something that could have caused one of the above but was caught before causing
  harm — these are valuable to report because they reveal a gap before it causes real damage.

## Proposed reporting steps

1. **Stop and do not compound the issue.** Do not attempt to delete or quietly correct the situation
   in a way that could remove evidence needed to assess impact (for example, do not assume a paste
   into a consumer AI tool can simply be "taken back").
2. **Report promptly**, ideally the same day, to your manager and to the designated compliance/IT
   contact for AI-related issues once that contact is formally established. Until a dedicated
   channel exists, use your normal compliance or IT escalation path and flag it explicitly as
   AI-related.
3. **Describe what happened factually**: what tool was used, what information was involved, roughly
   when it occurred, and what you have already done in response. Avoid guessing at severity — let
   the reviewing team assess that.
4. **Preserve relevant detail** (e.g., a screenshot, the prompt used, the tool and account involved)
   rather than relying on memory, if it can be done without further exposing confidential
   information.
5. **Cooperate with any follow-up review** without treating it as adversarial — the purpose is to
   contain impact and improve the guidance on this platform, not to assign individual blame for a
   good-faith mistake.

## What this is not

This process is for genuine good-faith mistakes and near misses. It does not cover deliberate,
knowing misuse of confidential information, which is a separate, more serious matter to be handled
through existing disciplinary and legal channels.
