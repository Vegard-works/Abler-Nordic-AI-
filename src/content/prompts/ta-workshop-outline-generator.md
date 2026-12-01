---
id: prompt-023
slug: ta-workshop-outline-generator
title: "Technical assistance workshop outline generator"
summary: "Builds a time-boxed TA workshop outline tailored to the specific participant profile, with adaptation notes for language and low-connectivity delivery settings."
status: published
authoringAgent: agent-09-prompt-engineering
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-10"
lastUpdated: "2026-11-10"
lastVerified: "2026-11-10"
version: "1.0"
tags: ["technical-assistance", "workshop", "template"]
relatedContent: ["board-meeting-agenda-structure"]
sources: []
category: template
department: ["technical-assistance", "portfolio-management"]
lifecycleStage: portfolio-management
difficulty: beginner
compatibleTools: ["Claude", "ChatGPT"]
variables: ["WORKSHOP_TOPIC", "PARTICIPANT_PROFILE", "WORKSHOP_DURATION", "LEARNING_GOALS"]
promptText: |
  Design a technical assistance workshop outline on [WORKSHOP_TOPIC] for [PARTICIPANT_PROFILE]
  (e.g., portfolio company finance staff, branch managers), lasting [WORKSHOP_DURATION].

  Learning goals: [LEARNING_GOALS]

  Produce:
  1. A session-by-session outline with time allocations that sum to the stated duration, each
     session tagged as lecture/discussion/hands-on exercise.
  2. For each session, 2-3 sentences on the core content and one practical exercise or discussion
     prompt tailored to the participant profile (avoid generic examples that would not resonate
     with this specific audience's day-to-day work).
  3. Materials/pre-work needed from participants or facilitators.
  4. A simple way to check whether the learning goals were met by the end (e.g., a short practical
     exercise or discussion, not necessarily a formal test) appropriate to an adult, practitioner
     audience.
  5. Notes on what would need to be adapted if delivered in a different language or
     lower-connectivity setting, since Abler Nordic's technical assistance work spans varied
     operating environments.
whyItWorks: >
  Tailoring exercises explicitly to the stated participant profile (rather than generic
  business-training examples) is what makes a TA workshop outline usable as-is rather than requiring
  a full rewrite. Asking for adaptation notes for language and connectivity constraints reflects the
  operating reality of technical assistance delivery in the emerging markets Abler Nordic works in.
exampleInput: "WORKSHOP_TOPIC=basic cash flow forecasting, PARTICIPANT_PROFILE=branch-level finance officers at a microfinance institution, WORKSHOP_DURATION=half day, LEARNING_GOALS=build a 13-week cash flow forecast independently"
exampleOutput: "A four-session half-day outline with a hands-on 13-week forecast exercise, plus notes on running it as a printed worksheet exercise in low-connectivity branches."
---
