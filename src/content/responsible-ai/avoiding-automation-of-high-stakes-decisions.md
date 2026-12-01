---
id: rai-010
slug: avoiding-automation-of-high-stakes-decisions
title: "Avoiding full automation of high-stakes decisions"
summary: "Draft guidance distinguishing AI-assisted decision support from AI-automated decisions, and why certain categories of decision at an investment firm should never be fully automated."
status: published
authoringAgent: agent-12-responsible-ai-security
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["human-oversight", "automation", "draft-policy"]
relatedContent: ["when-human-approval-is-required", "verifying-ai-outputs", "automation-opportunity-assessment"]
sources: []
category: human_oversight
isDraftPendingApproval: true
---

> **Status: draft educational guidance, not an approved Abler Nordic policy.** This proposes a
> distinction and illustrative examples, not a binding list of prohibited automations. It has not
> been reviewed by legal/compliance or senior management.

## Decision support versus decision automation

There is an important difference between an AI tool that **helps a human reach a decision faster or
better informed** (decision support) and a system that **takes the decision and acts on it with no
substantive human judgment in between** (decision automation). Nearly everything productive about
AI tools in Abler Nordic's work sits in the first category: drafting, summarizing, flagging
anomalies, generating options, accelerating research. The second category — full automation — is
where this platform's draft guidance urges particular caution, especially for decisions with
material financial, legal, reputational, or human impact.

The risk with automation is not only that the AI might be wrong in an individual instance (covered
in the articles on verification and hallucinations). It is that removing a substantive human
checkpoint removes the moment where context, judgment, accountability, and the ability to catch a
systemic error are applied — and it tends to happen quietly, one convenience decision at a time,
rather than as a single deliberate choice.

## Categories particularly unsuited to full automation

- **Investment decisions and capital allocation.** Scoring, ranking, or screening deals with AI
  assistance is reasonable; letting a system automatically advance or reject deals without a human
  reviewing the reasoning is not.
- **Decisions affecting individuals' livelihoods.** This includes decisions about portfolio company
  employees, loan or credit decisions affecting end-borrowers in financial inclusion investments,
  and Abler Nordic's own people decisions. Automated scoring can quietly encode or amplify bias in
  ways that are hard to detect after the fact — see also the platform's guidance on bias and
  fairness.
- **Risk and compliance determinations**, including AML/KYC conclusions, sanctions screening
  outcomes, and covenant compliance assessments — these require a qualified human sign-off given
  the regulatory consequences of getting them wrong.
- **External communications and commitments**, such as automatically sending investor
  communications, portfolio company correspondence, or anything that commits Abler Nordic to a
  position, without a human reviewing it first.
- **Irreversible actions**, such as fund transfers, filings, or contract execution.

## A useful test

Before automating a workflow end to end, ask: if this system produced a wrong or biased output
undetected for a month, how would we find out, and what would the damage be? If the honest answer
is "we might not find out, and the damage could be significant," that decision needs a retained
human checkpoint, not full automation — regardless of how reliable the system has seemed so far.

## This does not mean avoiding automation generally

Much of the time savings potential described in this platform's opportunity backlog comes from
automating the mechanical, repetitive parts of a workflow (data gathering, formatting, first-draft
generation) while keeping the judgment-bearing step human. That is the proposed target: automate the
assembly, not the decision. When assessing a new automation opportunity, use this distinction
explicitly as part of the implementation complexity and security risk scoring, and flag any proposal
that would remove a human checkpoint from one of the categories above for explicit senior management
review before proceeding.
