---
id: prompt-009
slug: board-meeting-agenda-structure
title: "Structure a board meeting agenda"
summary: "Builds a time-boxed board meeting agenda that sequences decision items ahead of information items and flags when requested topics will not fit the available time."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["governance", "board", "template"]
relatedContent: ["exit-readiness-assessment"]
sources: []
category: template
department: ["senior-management"]
lifecycleStage: not-applicable
difficulty: beginner
compatibleTools: ["Claude", "ChatGPT"]
variables: ["MEETING_DATE", "KEY_TOPICS", "DECISIONS_NEEDED", "MEETING_LENGTH"]
promptText: |
  Structure a board meeting agenda for a meeting on [MEETING_DATE], lasting [MEETING_LENGTH].

  Topics that need to be covered: [KEY_TOPICS]
  Decisions the board needs to make at this meeting: [DECISIONS_NEEDED]

  Produce an agenda that:
  1. Opens with standard governance items (approval of previous minutes, declarations of interest,
     CEO/management update) sized appropriately given the meeting length.
  2. Allocates time per topic in proportion to its importance and whether a decision (vs. just
     information) is needed — decision items should get more time than pure updates.
  3. Sequences decision items before lower-priority information items, so time pressure late in the
     meeting does not crowd out decisions.
  4. For each agenda item, lists: topic, objective (decision / discussion / information), owner, and
     allotted minutes.
  5. Includes an AOB (any other business) slot and a close.
  6. Flags if the requested topics do not plausibly fit in the stated meeting length, and suggests
     what to cut or move to a future meeting rather than silently compressing everything.
whyItWorks: >
  Asking the model to flag when content does not fit the time allotted (rather than silently
  cramming it in) prevents a common failure mode of agenda drafts that look complete but are
  unrealistic in practice. Sequencing decisions before informational items follows standard
  governance best practice and is an easy structural check for a human reviewer to verify.
exampleInput: "MEETING_DATE=2026-12-10, MEETING_LENGTH=2 hours, KEY_TOPICS=[Q3 financials, new market entry decision, portfolio company update, AI policy update], DECISIONS_NEEDED=approve new market entry budget"
exampleOutput: "A nine-item, minute-by-minute agenda with the market-entry decision placed early, and a note that the AI policy update should move to the next meeting given the time budget."
---
