---
id: prompt-015
slug: pre-mortem-investment-decision
title: "Draft a pre-mortem for an investment decision"
summary: "Runs a pre-mortem exercise that assumes the investment has already failed, producing specific failure narratives with early warning signs rather than generic risk language."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-08"
lastUpdated: "2026-11-08"
lastVerified: "2026-11-08"
version: "1.0"
tags: ["investment-committee", "risk-analysis", "pre-mortem"]
relatedContent: ["red-team-investment-thesis", "exit-readiness-assessment"]
sources: []
category: structured_analytical
department: ["investment-team", "portfolio-management"]
lifecycleStage: investment-committee
difficulty: advanced
compatibleTools: ["Claude", "ChatGPT"]
variables: ["DEAL_NAME", "DEAL_SUMMARY", "HOLD_PERIOD"]
promptText: |
  We are conducting a pre-mortem for [DEAL_NAME]. Assume it is [HOLD_PERIOD] in the future, the
  investment has failed, and the fund has lost most or all of its capital in this position.

  Deal summary (for context): [DEAL_SUMMARY]

  Working backward from that failure:
  1. Generate 6-8 distinct, specific failure narratives (not generic ones like "the market
     changed") — each should name a concrete mechanism (e.g., "key customer concentration meant
     losing one contract removed 40% of revenue and breached a covenant").
  2. For each narrative, identify the earliest warning sign that would have been visible during the
     hold period, and whether it is something that could realistically be monitored (a KPI, a
     covenant, a qualitative signal) versus something that would only be visible in hindsight.
  3. Group the narratives by root cause category (e.g., market/competitive, execution/management,
     financial structure, regulatory, key-person, impact-thesis failure).
  4. For the 2-3 most plausible narratives, propose a specific monitoring KPI or covenant that the
     deal team could put in place now to catch the warning sign early.
  5. Do not soften these into generic risk-register language — keep them as specific, falsifiable
     scenarios.
whyItWorks: >
  Framing the exercise as having already failed (the classic pre-mortem technique) bypasses the
  model's tendency toward balanced, hedged risk lists and produces more concrete, specific failure
  mechanisms than a direct "what are the risks" prompt would. Requiring an early warning sign for
  each narrative converts the exercise from a list of worries into an actionable monitoring plan.
exampleInput: "DEAL_NAME=Project Northland, HOLD_PERIOD=4 years, DEAL_SUMMARY=[growth equity in a digital lender]"
exampleOutput: "Eight failure narratives grouped into four root-cause categories, with two proposed covenants (e.g., a loan-book concentration cap) for the most plausible scenarios."
---
