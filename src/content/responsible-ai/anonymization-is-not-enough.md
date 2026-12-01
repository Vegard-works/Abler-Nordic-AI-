---
id: rai-004
slug: anonymization-is-not-enough
title: "Why anonymization alone is not enough"
summary: "Removing a company's name does not anonymize it. Draft guidance on how combinations of financial and operational detail can re-identify a counterparty, and what to do instead."
status: published
authoringAgent: agent-12-responsible-ai-security
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["confidentiality", "anonymization", "re-identification", "draft-policy"]
relatedContent: ["data-classification-framework", "what-never-to-enter-into-unapproved-tools", "working-with-synthetic-data"]
sources: []
category: confidentiality
isDraftPendingApproval: true
---

> **Status: draft educational guidance, not an approved Abler Nordic policy.** This explains a
> general information-security concept (re-identification risk) and proposes practical implications
> for Abler Nordic's work. It is not a verified legal standard and has not been reviewed by
> legal/compliance.

## The core problem

A common but mistaken assumption is that removing a company's or person's name from a document makes
it "anonymous" and therefore safe to put anywhere, including into an unapproved AI tool. This is
rarely true in practice. Re-identification does not require a name — it requires enough distinctive
detail for someone (or some system) to narrow the possibilities down to one plausible match.

This is a well-documented phenomenon in data privacy research generally: a small number of
seemingly innocuous attributes, combined, can uniquely identify an individual or organization even
in a large population. Investment data is often worse in this respect than consumer data, because
the population of "possible matches" is small to begin with.

## Why this is especially acute for Abler Nordic's work

Consider a due diligence note that has had the company name redacted but still states: "a
microfinance institution in [country], founded in 2014, with approximately 45,000 active borrowers
and a loan portfolio of USD 18 million, currently raising a USD 6 million growth round led by an
impact investor." In many of Abler Nordic's target geographies, the universe of microfinance
institutions matching that profile is extremely small — frequently just one or two organizations.
Anyone with modest sector knowledge, or even a general-purpose AI tool with web search, could
plausibly identify the company from this description alone, with the name still fully redacted.

The same logic applies to:
- **Deal size + sector + geography + stage**, which together often narrow a target to a handful of
  known companies or exactly one.
- **Specific KPIs or financial ratios** that are unusual enough to be a fingerprint (an exact
  portfolio-at-risk percentage, an exact headcount, an exact founding year).
- **Timing details**, such as "currently in exclusivity" or "closed its previous round 14 months
  ago," which can be cross-referenced against public deal trackers or news.
- **Narrative specifics** — a distinctive founder background, an unusual product description, or a
  specific regulatory event — that are memorable precisely because they are rare.

## What this means in practice

- Treat "I removed the name" as a necessary step, never a sufficient one. Re-read the full text and
  ask: *if I were an outsider with sector knowledge, could I guess who this is?*
  If the honest answer is yes, the document still belongs in the confidential or highly restricted
  tier of the data classification framework, regardless of whether a name appears in it.
- When building a synthetic or illustrative example for testing an AI tool, change multiple
  dimensions at once (sector, geography, size, timing, specific metrics) rather than only the name —
  see the companion article on synthetic data for a fuller approach.
- Be especially cautious with small or concentrated markets, where the "crowd" a detail needs to
  blend into may simply not be large enough for near-anonymity to work at all.
- When a document must be shared for legitimate analytical purposes but re-identification risk is
  real, treat it the same as fully identified confidential information for tool-approval purposes —
  do not treat redaction as a downgrade to a lower classification tier without a documented,
  specific reason the combination of remaining details is genuinely not identifying.

## When in doubt

Escalate to your manager or compliance contact rather than deciding alone that a redacted document
is safe. The cost of over-caution here is minor friction; the cost of under-caution is a potential
confidentiality breach involving a real counterparty, employee, or investor.
