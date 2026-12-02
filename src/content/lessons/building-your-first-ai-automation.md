---
id: lesson-010
slug: building-your-first-ai-automation
title: "Building your first AI automation"
summary: "How to turn a verified, repeatable AI-assisted task into a documented, reusable workflow with a human review checkpoint, instead of re-prompting from scratch every time."
status: published
authoringAgent: agent-08-learning-curriculum
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["automation", "advanced", "workflow"]
relatedContent: ["claude-code-for-investment-professionals", "challenging-your-own-thesis"]
sources: []
track: advanced
moduleNumber: 3
lessonNumber: 2
estimatedMinutes: 15
prerequisites: ["claude-code-for-investment-professionals"]
hook: "A great prompt helps once; a documented, reusable workflow built around it helps every month the task recurs."
conceptChunks:
  - heading: "Three traits of a good fit"
    text: "A task is worth automating when it's repetitive (it recurs on a predictable cadence), rule-based (the steps from input to output can be described clearly, without fresh case-by-case judgment each time), and has well-defined inputs and outputs — a consistent input format and a specific, stable deliverable shape."
    icon: "ClipboardList"
  - heading: "Four parts of an automation"
    text: "A simple automation has a trigger or input, a fixed sequence of steps applied the same way every time, a consistent output format, and a human review checkpoint before anything is used in a decision or sent to anyone outside the immediate process that produced it."
    icon: "Workflow"
  - heading: "Start simple, prove it first"
    text: "Begin with the simplest version — a saved, reusable prompt template applied by hand — and test it against several past, real examples before trusting it on a new case. Only add further automation, such as a coding agent handling the file steps, once the simple version has proven reliable."
    icon: "CheckCircle2"
  - heading: "Review stays, permanently"
    text: "The human checkpoint is not training wheels to remove once you trust the workflow — it's a permanent part of the design for anything consequential, because even a well-tested automation will eventually meet an input it wasn't built to handle, and review is exactly what catches that in time."
    icon: "Users"
learningObjectives:
  - "Identify whether a given recurring task is a good candidate for automation (repetitive, rule-based, well-defined inputs and outputs)."
  - "Describe the basic anatomy of a simple automation: defined inputs, a fixed set of steps, a defined output, and a human review checkpoint."
  - "Build and document a simple reusable prompt-based workflow for a recurring task, including a review gate before distribution."
commonMistakes:
  - "Automating a task that actually requires case-by-case judgment, producing a fast but unreliable result instead of a slow but correct one."
  - "Removing the human review checkpoint too early, before the workflow has been proven correct across enough real cases."
  - "Building an elaborate automation for a one-off task instead of starting with the simplest version (a saved, reusable prompt template) and only adding complexity once the simple version is proven useful."
knowledgeCheck:
  - question: "Which of these recurring tasks is the BEST candidate for a simple AI automation?"
    options:
      - "Deciding whether to approve a new investment, case by case."
      - "Producing a standardized one-page summary from monthly KPI submissions that already arrive in a consistent format."
      - "Writing a unique, bespoke argument for each individual investment committee presentation."
      - "Answering ad hoc one-off questions from colleagues on unrelated topics."
    correctIndex: 1
    explanation: "Good automation candidates are repetitive, rule-based, and have well-defined inputs and outputs. Investment decisions and bespoke arguments require case-by-case judgment and are poor fits; a standardized recurring summary from consistently formatted inputs is a strong fit."
  - question: "Why should a human review checkpoint stay in place even after a workflow has been automated, particularly for anything used in a decision or sent externally?"
    options:
      - "It shouldn't — full automation with no review is always the goal."
      - "Because even a well-tested automation can encounter an input it was not designed for, and a review step catches this before a flawed output is used or distributed."
      - "Because automations never produce correct output."
      - "Only because of a legal requirement that has nothing to do with quality."
    correctIndex: 1
    explanation: "Automations are only as good as the range of cases they were tested against. A human review checkpoint, especially before anything feeds a decision or goes to an external audience, catches the edge cases the workflow wasn't built to handle."
followUpLessons: []
---

## Why this matters

A single well-crafted prompt is useful once. A documented, reusable workflow built around that prompt is useful every month, for as long as the underlying task recurs — with far less effort each time and a consistent quality bar. The jump from "a good prompt" to "a small automation" is where AI assistance starts compounding instead of resetting to zero on every use.

## The practical explanation

Not every task is worth automating. Good candidates share three traits:

- **Repetitive** — it recurs on a predictable cadence or at meaningful volume, not a one-off.
- **Rule-based** — the steps to go from input to output can be described clearly and consistently, without requiring fresh case-by-case judgment each time.
- **Well-defined inputs and outputs** — the input format is consistent (or can be made consistent), and the desired output format is specific and stable.

A simple automation has four parts:

1. **Trigger/input** — what starts the task, and what the input looks like each time (e.g., "the monthly KPI submissions arrive as a set of emails or files in a known format").
2. **Fixed steps** — the same defined sequence every time: extract these fields, apply this calculation, produce this format. This is exactly the structured, grounded prompting covered in earlier lessons, saved as a reusable template rather than rebuilt from scratch.
3. **Output** — a consistent, specific deliverable format.
4. **Human review checkpoint** — before the output is used in a decision or sent to anyone outside the immediate process, a person checks it. This is not a temporary training-wheels step to be removed once you trust the automation — it is a permanent part of the design for anything consequential, because even a well-tested workflow will eventually meet an input it wasn't built to handle, and the review step is what catches that.

The practical path to building one:

- Start with the simplest version: a saved, reusable prompt template with placeholders, applied by hand each time the task recurs.
- Test it against several past, real examples of the task before trusting it on a new one — this tells you where the template breaks down (unusual inputs, edge cases) before it matters.
- Only add further automation (e.g., having a coding agent handle the file-reading and formatting steps, as in the previous lesson) once the simple, manual version has proven reliable.
- Document the workflow: what it expects as input, exactly what steps it performs, what the review checkpoint should look for, and who owns it.

## An investment-relevant example

A fictional recurring task: each month, three fictional portfolio companies ("Veridia AgriTech," "Northland Microfinance Holdings," and "Fictional Co") submit a KPI report in a now-standardized format (building on the consolidation workflow from the previous lesson). The task is to turn each submission into a consistent one-page summary for the portfolio review deck.

- **Input**: each company's monthly KPI submission, in the standard fields agreed with them.
- **Fixed steps**: extract the defined KPI fields, calculate month-over-month and year-over-year change for each, flag any metric that moved by more than an agreed threshold, and populate a fixed one-page template with these figures and flags.
- **Output**: one standardized one-page summary per company, in a consistent format every month.
- **Review checkpoint**: the portfolio analyst reviews each summary against the original submission before it goes into the portfolio review deck — checking in particular that flagged items are genuinely meaningful and that no field was misread.

## Step-by-step: building a simple automation

1. Confirm the task is a genuine fit: repetitive, rule-based, consistent inputs and outputs. If it requires fresh judgment each time, it is not a good candidate.
2. Write the fixed steps explicitly, the same way you'd document a process for a new team member.
3. Build a reusable prompt template (or, for file-based tasks, a coding-agent workflow as in the previous lesson) implementing those steps.
4. Test it against several past, real instances of the task and compare the output to what you know is correct.
5. Define the human review checkpoint explicitly: what should the reviewer check, and what should trigger escalation rather than simple sign-off?
6. Document the workflow (inputs, steps, output format, review checkpoint, owner) so it survives beyond the person who built it.

## Reusable prompt

```
This is a recurring workflow. Each time, the input will be: [DESCRIBE THE CONSISTENT
INPUT FORMAT].

Apply these fixed steps every time:
1. Extract: [LIST THE SPECIFIC FIELDS/DATA POINTS]
2. Calculate: [ANY RECURRING CALCULATIONS, E.G. PERIOD-OVER-PERIOD CHANGE]
3. Flag: [THE SPECIFIC CONDITION THAT SHOULD BE FLAGGED FOR REVIEWER ATTENTION, E.G.
   "any metric that moved more than X% versus the prior period"]
4. Produce output in this exact format: [DESCRIBE THE FIXED OUTPUT TEMPLATE]

If this month's input is missing a required field or doesn't match the expected format,
flag that explicitly rather than guessing or silently omitting it.

[PASTE THIS PERIOD'S INPUT]
```

## Hands-on exercise

Pick a real recurring task you (or your team) currently do by hand each month or quarter. Write out its four parts explicitly (input, fixed steps, output, review checkpoint), build a reusable prompt template for it, and test it against two or three past real instances of the task.

**Expected output:** a documented one-page description of the workflow (input format, fixed steps, output format, review checkpoint and owner) plus a reusable prompt template that produced a correct or near-correct result on your past test cases.

## What to learn next

This completes the core AI Academy curriculum. From here, explore the Workflow and Prompt libraries on this platform for ready-made, role-specific workflows you can adapt directly, and revisit the **Avoiding hallucinations** and **Challenging your own thesis** lessons periodically as a refresher — verification habits are easy to let slip once a tool starts feeling routine.
