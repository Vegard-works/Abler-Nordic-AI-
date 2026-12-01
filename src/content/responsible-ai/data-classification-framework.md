---
id: rai-001
slug: data-classification-framework
title: "Proposed data classification framework for AI tools"
summary: "A draft four-tier classification for deciding what information may be entered into which category of AI tool, pending formal internal approval."
status: published
authoringAgent: agent-12-responsible-ai-security
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-05"
lastUpdated: "2026-11-05"
lastVerified: "2026-11-05"
version: "1.0"
tags: ["data-classification", "confidentiality", "draft-policy"]
relatedContent: ["anonymization-is-not-enough", "verifying-ai-outputs"]
sources: []
category: data_classification
isDraftPendingApproval: true
---

> **Status: draft educational guidance, not an approved Abler Nordic policy.** This framework is
> proposed by the platform's Responsible AI agent to give employees a practical starting point. It
> must be reviewed and formally adopted (or amended) by authorized Abler Nordic personnel — likely
> legal/compliance and IT — before being treated as binding policy. Until then, treat it as the
> most conservative reasonable default.

## The four proposed tiers

### 1. Public
Information already published externally with no restriction: press releases, published annual
reports of portfolio companies or comparables, publicly available regulatory filings, published
research.

**Proposed handling:** May be used freely with any AI tool, including free consumer tiers, subject
to normal good judgment about accuracy and source verification.

### 2. Internal
Non-public but low-sensitivity internal material: draft meeting agendas without deal specifics,
internal process documentation, anonymized training examples, general market research notes.

**Proposed handling:** May be used with AI tools under an organization's business/team plan where
data is not used for third-party model training, per that vendor's current terms. Avoid free
consumer tiers for this tier until tool approval status is confirmed in the AI Tool Explorer.

### 3. Confidential
Non-public deal information: target company financials, due diligence findings, draft investment
memos, negotiation terms, specific portfolio company KPIs, personal data of counterparties.

**Proposed handling:** Only use with a tool carrying an **Approved for specified uses** status in
the AI Tool Explorer, under an enterprise agreement with contractual data protections and no
model-training use of inputs. When in doubt, do not proceed — escalate to compliance.

### 4. Highly restricted
Material non-public information (MNPI), signed NDA-restricted materials, personally identifiable
information subject to specific legal protection, anything where disclosure could create legal,
regulatory or reputational liability.

**Proposed handling:** Do not enter into any AI tool, approved or not, unless a specific, documented,
legally-reviewed exception exists for a named, access-controlled, enterprise-grade system. Default
is: never.

## Why names alone are not enough

Removing a company name from a dataset does not anonymize it. A specific combination of deal size,
geography, sector, revenue range and transaction date can be enough to re-identify a counterparty
even without using its name — this is covered in detail in the companion article on anonymization.

## What to do if you are unsure

Classify conservatively: when a document could plausibly fall into two tiers, treat it as the more
restrictive one. Ask your manager or compliance contact rather than guessing. Report any suspected
mishandling through the process described in "How to report a potential AI-related incident."
