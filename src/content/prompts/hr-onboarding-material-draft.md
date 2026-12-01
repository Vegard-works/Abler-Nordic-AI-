---
id: prompt-024
slug: hr-onboarding-material-draft
title: "Draft HR onboarding material for a new hire"
summary: "Drafts new-hire onboarding material strictly from supplied information, with clearly marked placeholders instead of invented tool names, policies, or team members."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-10"
lastUpdated: "2026-11-10"
lastVerified: "2026-11-10"
version: "1.0"
tags: ["hr-admin", "onboarding", "quick"]
relatedContent: []
sources: []
category: quick
department: ["hr-admin"]
lifecycleStage: not-applicable
difficulty: beginner
compatibleTools: ["Claude", "ChatGPT"]
variables: ["ROLE_TITLE", "TEAM_NAME", "KEY_ONBOARDING_INFO", "FIRST_WEEK_PRIORITIES"]
promptText: |
  Draft onboarding material for a new hire joining as [ROLE_TITLE] on the [TEAM_NAME] team.

  Use only the information provided below — do not invent specific tool names, internal process
  details, or policy specifics not given here: [KEY_ONBOARDING_INFO]

  First week priorities: [FIRST_WEEK_PRIORITIES]

  Produce:
  1. A friendly welcome section.
  2. A first-day checklist (practical items: where to go, who to meet, what to set up) based only
     on the information given, with "[TO BE CONFIRMED BY HR/MANAGER]" placeholders for anything a
     typical onboarding document would cover but that was not included in the input.
  3. A first-week priority list matching what was provided.
  4. A "who's who" section listing only the names/roles given, not invented team members.
  5. A short FAQ addressing 3-5 common new-hire questions, written to be answered generically (e.g.,
     "ask your manager or HR") where the specific answer was not provided.
whyItWorks: >
  Explicitly constraining the draft to provided information with marked placeholders for
  standard-but-unprovided content prevents the common issue of onboarding drafts that confidently
  reference specific tools, systems, or policies the company does not actually use. This keeps the
  draft genuinely ready to send after a quick fill-in rather than requiring a full fact-check first.
exampleInput: "ROLE_TITLE=Investment Analyst, TEAM_NAME=Investment Team, KEY_ONBOARDING_INFO=[manager name, start date, office location], FIRST_WEEK_PRIORITIES=meet the team, review the investment memo template"
exampleOutput: "A welcome note, a first-day checklist with two '[TO BE CONFIRMED BY HR/MANAGER]' placeholders (laptop setup, badge access), and a five-question FAQ."
---
