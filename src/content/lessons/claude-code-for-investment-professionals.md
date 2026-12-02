---
id: lesson-009
slug: claude-code-for-investment-professionals
title: "Claude Code and coding agents for non-engineers"
summary: "What coding agents like Claude Code actually are, why they're useful beyond software engineering, and how a non-technical investment professional can use one safely and effectively."
status: published
authoringAgent: agent-08-learning-curriculum
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-06"
lastUpdated: "2026-11-06"
lastVerified: "2026-11-06"
version: "1.0"
tags: ["coding-agents", "advanced", "automation"]
relatedContent: ["challenging-your-own-thesis", "building-your-first-ai-automation"]
sources:
  - label: "Anthropic — Claude Code overview"
    url: "https://docs.claude.com/en/docs/claude-code/overview"
    publisher: "Anthropic"
    sourceDate: "2025-10"
    lastVerified: "2026-11-06"
track: advanced
moduleNumber: 3
lessonNumber: 1
estimatedMinutes: 15
prerequisites: ["challenging-your-own-thesis"]
hook: "A coding agent isn't just for engineers — it's well suited to the repetitive, file-based work that fills much of an investment team's week."
conceptChunks:
  - heading: "It acts on real files"
    text: "Unlike a plain chat assistant, a coding agent reads and writes actual files and runs commands, observing the results and adjusting its approach — an iterative loop rather than one text reply. You describe the task in plain language; it proposes concrete steps and reports back exactly what it did."
    icon: "Code2"
  - heading: "A good fit: repetitive, rule-based"
    text: "Merging several spreadsheet exports, standardizing column names, computing a calculation across a batch of inputs, or generating a chart from data you provide are strong use cases. Anything requiring judgment it cannot verify — a recommendation, a qualitative call — stays a task for a plain assistant, or for you."
    icon: "Workflow"
  - heading: "Review before, check after"
    text: "Let the agent propose its plan before it executes, and review that plan rather than only the final result. Once it runs, independently check a sample of the computed output against the originals — the same spot-check habit used against hallucination risk, applied to calculations instead of prose."
    icon: "ShieldCheck"
  - heading: "Data rules still apply"
    text: "Only use a coding agent, in an environment approved for the task, with data at the classification level that environment is cleared for. Confidential deal or portfolio data belongs only where it has been explicitly approved to go — the agent being capable doesn't change that rule at all."
    icon: "Lock"
learningObjectives:
  - "Explain what a coding agent does (reads and writes files, runs commands, iterates on its own output) and why this is useful beyond writing software."
  - "Describe at least two non-engineering investment tasks a coding agent is well suited to (e.g., merging and cleaning data exports, building a repeatable calculation)."
  - "List the review and data-handling practices required before using a coding agent on real firm data."
commonMistakes:
  - "Assuming a coding agent is only relevant to software engineers, and never considering it for repetitive data-wrangling or calculation tasks."
  - "Letting the agent run unreviewed against real portfolio or deal data in an environment not approved for that data classification."
  - "Accepting a computed output (a sum, a growth rate, a merged dataset) without independently checking at least a sample of the result, the same verification habit that applies to any AI output."
knowledgeCheck:
  - question: "What is the key capability that distinguishes a coding agent like Claude Code from a plain chat assistant?"
    options:
      - "It can only answer questions about programming languages."
      - "It can read and write actual files and run commands on a computer, iterating on its own output, rather than only producing text in a chat window."
      - "It requires no instructions and works fully autonomously with no review."
      - "It is identical to a plain chat assistant, just with a different name."
    correctIndex: 1
    explanation: "A coding agent operates on real files and can execute commands, observe the results, and adjust — which is what makes it useful for tasks like merging data files or building a repeatable calculation, not just for writing code in the traditional sense."
  - question: "Before using a coding agent on a task involving real portfolio or deal data, what should a non-technical user confirm first?"
    options:
      - "Nothing — any approved AI tool can be used with any data by default."
      - "That the environment and data classification are approved for this use, and that there is a human review step before any output is relied upon or distributed."
      - "That the agent has internet access enabled, regardless of the task."
      - "That the task is impossible to do manually, since that's the only valid use case."
    correctIndex: 1
    explanation: "The same data-handling and human-oversight principles that apply to any AI tool apply here — confirm the environment is approved for the data's classification, and keep a review step before anything computed is used or shared."
followUpLessons: ["building-your-first-ai-automation"]
---

## Why this matters

Coding agents are often assumed to be a tool only for software engineers. In practice, a large share of investment-team work involves exactly the kind of repetitive, rule-based, file-based tasks these agents are good at — cleaning and merging spreadsheet exports, standardizing a set of KPI reports, building a small reusable calculation — without requiring you to write or understand code yourself. Understanding what the tool actually does demystifies it and makes it usable by people who have never written a line of code.

## The practical explanation

A coding agent such as Claude Code is an AI assistant that, in addition to producing text, can read and write real files and run commands in a working environment, observe what happens, and adjust its approach — an iterative loop, not a single-shot response. You describe what you want in plain language; the agent proposes and takes concrete steps (for example, reading a set of spreadsheet files, writing a small script to merge and standardize them, running it, and checking the result) and reports back.

For a non-engineer, the practical implications are:

- **You do not need to know how to code to direct it.** You describe the task and the desired outcome; the agent handles the implementation.
- **It is well suited to anything repetitive, rule-based, and file-based** — merging several files into one, renaming or restructuring columns consistently, computing a calculation across a batch of inputs, generating a chart from a dataset you provide.
- **It is not well suited to anything requiring judgment it cannot verify** — a recommendation, a qualitative assessment, or anything where "correct" depends on information not present in the files you gave it. Those remain tasks for a plain AI assistant used with the same grounding and verification habits from earlier lessons, or for you.
- **Review is non-negotiable.** Because the agent is taking concrete actions (writing files, running commands), you should review what it proposes to do before it's final, and independently check a sample of any computed output — the same spot-check habit used for hallucination risk, applied to calculations instead of prose.
- **Data handling rules still apply in full.** Only use a coding agent, in an approved environment, with data at the classification level that environment is cleared for. Confidential deal or portfolio data belongs only in environments explicitly approved for it.

## An investment-relevant example

Suppose three fictional portfolio companies — "Veridia AgriTech," "Northland Microfinance Holdings," and "Fictional Co" — each send a monthly KPI export in a slightly different spreadsheet format (different column names, different currencies, different row order). Consolidating these by hand each month is repetitive and error-prone.

A coding agent can be directed, in plain language, to: read each file, map each company's columns to a single standard set of fields, convert any figures to a common currency using rates you provide, and produce one consolidated file with a consistent format — then show you exactly what it did and the resulting output for you to check against the originals.

## Step-by-step: using a coding agent on an analytical task

1. Describe the task in plain language, including the exact inputs (file names/formats) and the exact desired output (format, fields, any calculations).
2. Let the agent propose its approach before it executes — review the plan, not just the final result, especially the first few times you use it for a given recurring task.
3. Have it run the task and show you the output.
4. Independently check a sample of the output against the original source files — pick a few rows or figures and verify them by hand.
5. Once you've verified the approach works correctly on a known case, it becomes a strong candidate for a repeatable automation (covered in the next lesson).
6. Keep all of this inside an environment approved for the data classification involved — never paste confidential deal or portfolio data into an unapproved or personal tool.

## Reusable prompt

```
I have [N] files: [DESCRIBE EACH FILE'S FORMAT/COLUMNS BRIEFLY].

Please:
1. Read each file.
2. Map their columns to this standard set of fields: [LIST STANDARD FIELD NAMES].
3. [ANY CALCULATION OR CONVERSION NEEDED, E.G. CURRENCY CONVERSION WITH RATES PROVIDED]
4. Produce one consolidated output file in [FORMAT] with these standardized fields.

Before making changes, tell me your plan so I can review it. After running it, show me
the output and flag anything in the source files that didn't fit the expected format
cleanly, rather than silently guessing how to handle it.
```

## Hands-on exercise

Using a coding agent available to you, in an environment approved for the task, create two small synthetic spreadsheet files with slightly different column names representing the same underlying data (e.g., monthly revenue figures for two fictional companies). Ask it to merge them into one standardized file. Check the merged output by hand against the two originals.

**Expected output:** a consolidated file whose figures you can trace back row-by-row to the two original files, plus a short note from the agent on its plan and any formatting inconsistencies it flagged rather than silently resolved.

## What to learn next

Continue to **Building your first AI automation** to turn a verified, repeatable task like this one into a workflow you (or your team) can reuse every month without rebuilding it from scratch.
