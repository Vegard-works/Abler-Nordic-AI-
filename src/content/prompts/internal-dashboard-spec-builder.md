---
id: prompt-021
slug: internal-dashboard-spec-builder
title: "Build a simple internal dashboard spec"
summary: "Produces a buildable dashboard specification (views, metric logic, refresh cadence, access considerations) rather than unverified code, flagging ambiguous metric definitions up front."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-09"
lastUpdated: "2026-11-09"
lastVerified: "2026-11-09"
version: "1.0"
tags: ["coding", "dashboard", "spec"]
relatedContent: ["claude-code-research-agent-instructions"]
sources: []
category: coding
department: ["operations-it", "portfolio-management"]
lifecycleStage: portfolio-management
difficulty: intermediate
compatibleTools: ["Claude", "ChatGPT"]
variables: ["DASHBOARD_PURPOSE", "DATA_SOURCES", "KEY_METRICS", "INTENDED_USERS"]
promptText: |
  Write a build specification for a simple internal dashboard. Do not write production code yet —
  this is the spec a developer (or a subsequent Claude Code session) would build from.

  Purpose: [DASHBOARD_PURPOSE]
  Intended users: [INTENDED_USERS]
  Available data sources: [DATA_SOURCES]
  Key metrics/views needed: [KEY_METRICS]

  Produce:
  1. A list of the specific views/pages the dashboard needs, each with: what question it answers,
     what chart/table type fits best, and which data source(s) it pulls from.
  2. For each metric, the exact calculation logic in plain language (e.g., "MOIC = total value to
     date / total invested capital, computed per portfolio company and aggregated"), flagging any
     metric where the calculation logic is ambiguous given the data sources described and needs
     confirmation before building.
  3. Data refresh requirements (real-time vs. daily vs. manual upload) and what that implies for the
     technical approach.
  4. Access/permissions considerations given the intended users (e.g., does this contain data that
     should not be visible to all of them).
  5. A short "out of scope for v1" list to keep the first build focused.
whyItWorks: >
  Separating specification from implementation prevents the model from generating plausible-looking
  but unverified code against data sources it cannot actually inspect, while still producing a
  concrete, buildable artifact. Flagging ambiguous metric definitions up front catches a common
  source of dashboard rework — building the wrong calculation because the spec was underspecified.
exampleInput: "DASHBOARD_PURPOSE=portfolio KPI tracker, INTENDED_USERS=investment team and senior management, DATA_SOURCES=[quarterly portfolio reporting spreadsheet], KEY_METRICS=MOIC, IRR, headline impact metric per company"
exampleOutput: "A three-view spec (portfolio overview, company drill-down, impact summary) with MOIC/IRR calculation logic spelled out and a flag that the impact metric's definition needs confirming across companies."
---
