---
id: prompt-020
slug: lp-communication-approved-info-template
title: "Draft LP/fundraising communication using only approved information"
summary: "A template for fundraising or LP communications that strictly limits content to pre-approved talking points, with mandatory placeholders for anything else and legal disclaimer routed to Legal."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-09"
lastUpdated: "2026-11-09"
lastVerified: "2026-11-09"
version: "1.0"
tags: ["investor-relations", "fundraising", "compliance"]
relatedContent: ["investor-update-email-draft"]
sources: []
category: template
department: ["investor-relations"]
lifecycleStage: not-applicable
difficulty: beginner
compatibleTools: ["Claude", "ChatGPT"]
variables: ["COMMUNICATION_PURPOSE", "APPROVED_TALKING_POINTS", "AUDIENCE"]
promptText: |
  Draft an LP/fundraising communication for the following purpose: [COMMUNICATION_PURPOSE],
  intended for [AUDIENCE].

  You must use ONLY the approved talking points below. Do not add any performance figure,
  forward-looking statement, or claim about the fund or portfolio that is not explicitly included
  in this list: [APPROVED_TALKING_POINTS]

  Requirements:
  1. If the communication type conventionally includes a section you were not given approved
     content for (e.g., performance metrics, specific portfolio company examples), leave a clearly
     marked placeholder like "[INSERT APPROVED PERFORMANCE DATA]" rather than inventing plausible
     content for it.
  2. Keep language factual and measured — no superlatives ("best-in-class," "exceptional") unless
     they appear verbatim in the approved talking points.
  3. Include a standard placeholder for any required legal/regulatory disclaimer, marked for
     legal/compliance review rather than drafted by you, since the exact required disclaimer
     language depends on jurisdiction and should come from Legal.
  4. Produce the draft, then separately list every placeholder you left, so the IR team can see at
     a glance what still needs to be supplied before this can be sent.
whyItWorks: >
  The explicit "approved talking points only" constraint plus mandatory placeholders for anything
  outside that list is the core safeguard for investor-facing communications, where a hallucinated
  figure or unapproved forward-looking statement carries real regulatory and reputational risk.
  Routing the legal disclaimer to a placeholder (rather than having the model draft compliance
  language) correctly keeps that judgment with Legal rather than the model.
exampleInput: "COMMUNICATION_PURPOSE=fundraising teaser for Fund IV, AUDIENCE=prospective institutional LPs, APPROVED_TALKING_POINTS=[fund strategy summary; team background; no performance figures approved yet]"
exampleOutput: "A draft teaser with '[INSERT APPROVED PERFORMANCE DATA]' and '[INSERT LEGAL DISCLAIMER]' placeholders, plus a two-item placeholder checklist for IR."
---
