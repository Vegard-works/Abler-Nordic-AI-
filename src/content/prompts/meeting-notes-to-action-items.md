---
id: prompt-016
slug: meeting-notes-to-action-items
title: "Summarize meeting notes into action items"
summary: "Converts raw meeting notes into a clean action-items table, keeping decisions, action items, and open questions in clearly separate lists."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-08"
lastUpdated: "2026-11-08"
lastVerified: "2026-11-08"
version: "1.0"
tags: ["quick", "meeting-notes", "productivity"]
relatedContent: ["board-meeting-agenda-structure"]
sources: []
category: quick
department: ["all-functions"]
lifecycleStage: not-applicable
difficulty: beginner
compatibleTools: ["Claude", "ChatGPT", "Gemini"]
variables: ["RAW_MEETING_NOTES", "ATTENDEES"]
promptText: |
  Convert the raw meeting notes below into a clean action items list. Attendees were: [ATTENDEES].

  Raw notes:
  [RAW_MEETING_NOTES]

  Output:
  1. A 2-3 sentence summary of what the meeting was about.
  2. An action items table: Action | Owner | Due date (if mentioned, otherwise "not specified") |
     Status context (e.g., new / follow-up from before).
  3. A separate "decisions made" list, distinct from action items.
  4. A separate "open questions / unresolved" list for anything discussed but not settled.

  Only include an owner's name if it is explicitly stated or strongly implied in the notes — write
  "unassigned" rather than guessing who is responsible based on role assumptions.
whyItWorks: >
  Separating decisions, action items, and open questions into distinct lists prevents the common
  failure of meeting-notes summaries that blur "we discussed X" with "we decided X," which causes
  real confusion about what was actually agreed. Instructing the model not to guess an owner based
  on role assumptions avoids silently assigning responsibility to the wrong person.
exampleInput: "ATTENDEES=Maria, Jonas, Priya, RAW_MEETING_NOTES=[rough bullet notes from a portfolio review call]"
exampleOutput: "A three-sentence summary, a four-row action items table with one 'unassigned' owner, and separate decisions/open-questions lists."
---
