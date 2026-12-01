---
id: rai-002
slug: what-never-to-enter-into-unapproved-tools
title: "What should never go into an unapproved AI tool"
summary: "A draft, conservative list of information categories that should never be entered into any AI tool that has not received an approved status in the AI Tool Explorer."
status: published
authoringAgent: agent-12-responsible-ai-security
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["confidentiality", "unapproved-tools", "draft-policy"]
relatedContent: ["data-classification-framework", "anonymization-is-not-enough", "evaluating-ai-vendors"]
sources: []
category: confidentiality
isDraftPendingApproval: true
---

> **Status: draft educational guidance, not an approved Abler Nordic policy.** This list is a
> proposed starting point from the platform's Responsible AI agent. It is deliberately conservative
> and has not been formally reviewed by legal/compliance or IT. Treat it as a floor, not a ceiling,
> until an authorized policy supersedes it.

## Why this matters more at an investment firm

Abler Nordic handles material non-public information (MNPI), counterparty financials, limited
partner data, and information about people and businesses in markets where confidentiality breaches
can have outsized consequences — for a portfolio company, for the people it employs, and for Abler
Nordic's standing with investors and regulators. A single paste into the wrong tool can be
effectively permanent: many consumer-grade AI products retain inputs, may use them to improve
future models, and offer no realistic way to "unsend" what was typed.

"Unapproved" here means any tool that does not carry an **Approved for specified uses** status in
the AI Tool Explorer — including free consumer AI chat products, browser extensions, and personal
accounts on tools that may be approved only in their enterprise configuration.

## Proposed categories that should never be entered

- **Deal-identifying information**: target company name, specific financials, cap table details,
  negotiation terms, or any combination of details (sector, geography, size, timing) specific enough
  to identify a counterparty, even if the name itself is withheld.
- **Material non-public information (MNPI)** of any kind, about Abler Nordic, a portfolio company,
  or a listed counterparty.
- **Personal data of identifiable individuals** beyond what is already public: employee records,
  counterparty personal details, beneficiary or end-client data from financial inclusion
  investments, passport or ID numbers, compensation details.
- **Legal and compliance material**: draft NDAs, litigation details, regulatory correspondence,
  AML/KYC findings, anything under legal privilege.
- **Investor-relations material not yet released**: draft LP communications, fund performance
  figures ahead of formal reporting, fundraising terms under negotiation.
- **Credentials of any kind**: passwords, API keys, access tokens — these should never be typed
  into any AI chat interface, approved or not, since they are not analysis inputs at all.
- **Anything under an NDA or confidentiality agreement** with a third party, regardless of
  sensitivity, unless that agreement has been reviewed and explicitly permits AI-assisted
  processing.

## What is usually fine

Publicly available information (published filings, public news, already-released reports),
fully fictional or clearly synthetic examples built for training purposes, and your own general
questions about concepts, tools, or how to phrase an email are typically low risk — see the
companion article on synthetic data for how to build safe practice examples.

## If you are not sure

Default to not entering the information. Check the AI Tool Explorer for the tool's current
approval status before using it for anything beyond the "public" classification tier. If a task
genuinely requires confidential information to be processed by an AI tool, raise it with your
manager or compliance contact to find an approved path — do not route around the restriction with
a personal account or an unapproved browser extension.

## Reporting a mistake

If you realize confidential information was entered into an unapproved tool, do not try to quietly
fix it yourself. Report it promptly using the process in "How to report a potential AI-related
incident" — early reporting meaningfully reduces downstream risk, and the draft guidance on this
platform treats prompt, good-faith reporting as the expected norm, not something to be penalized.
