---
id: lesson-007
slug: working-with-annual-reports
title: "Working with annual reports and long public filings"
summary: "A practical, section-by-section workflow for using AI to analyze long annual reports and filings without missing key disclosures or fabricating figures."
status: published
authoringAgent: agent-08-learning-curriculum
reviewer: agent-13-qa-critical-review
createdDate: "2026-11-05"
lastUpdated: "2026-11-05"
lastVerified: "2026-11-05"
version: "1.0"
tags: ["due-diligence", "financial-analysis", "intermediate"]
relatedContent: ["deep-research-fundamentals", "ai-fundamentals-avoiding-hallucinations", "challenging-your-own-thesis"]
sources:
  - label: "U.S. Securities and Exchange Commission — EDGAR full-text search"
    url: "https://www.sec.gov/edgar/search/"
    publisher: "U.S. Securities and Exchange Commission"
    sourceDate: "2025"
    lastVerified: "2026-11-05"
track: intermediate
moduleNumber: 2
lessonNumber: 3
estimatedMinutes: 15
prerequisites: ["deep-research-fundamentals"]
hook: "A buried disclosure or a figure pulled from the wrong section of a 200-page filing can quietly end up in a committee memo."
conceptChunks:
  - heading: "Work section by section"
    text: "Long filings reward a standard, targeted pass rather than one open-ended question. Ask separately about risk factors, segment results, related-party transactions, going-concern language and subsequent events — one broad request tends to miss disclosures buried in footnotes or dense risk-factor language that a single pass glosses over."
    icon: "FileSearch"
  - heading: "Cite every figure"
    text: "Require the model to quote the exact sentence or identify the exact section behind any fact it reports as true. If the filing doesn't address something, it should say so explicitly, rather than inferring a plausible answer from its general knowledge of similar companies."
    icon: "ShieldCheck"
  - heading: "Statements over narrative"
    text: "Management's discussion and analysis (MD&A) is framing, not the authoritative source — it can present numbers selectively or favorably. Any figure you intend to rely on should be traced to the actual financial statements and footnotes themselves, not just to the narrative section that discusses it."
    icon: "Calculator"
  - heading: "Compare year over year"
    text: "Ask explicitly what changed versus the prior year's filing — in risk-factor wording, segment results and accounting estimates — since what changed is often more informative than the figures themselves, and a shift in language can flag a risk the raw numbers alone never show."
    icon: "LineChart"
learningObjectives:
  - "Apply a standard set of section-by-section extraction questions to a long annual report or filing."
  - "Use citation-required prompting to extract disclosures from a long filing without introducing fabricated figures."
  - "Cross-check AI-extracted figures against the filing's actual financial statements section before using them."
commonMistakes:
  - "Pasting an entire long filing and asking one broad question ('what does this say'), which tends to miss specific disclosures buried in footnotes or risk factors."
  - "Accepting a figure the assistant reports from the narrative sections (MD&A) without cross-checking it against the actual financial statements and footnotes, where the authoritative numbers live."
  - "Skipping the 'going concern,' related-party, and subsequent-events sections because they're less prominent, when these often carry the most decision-relevant disclosures."
knowledgeCheck:
  - question: "Why is it important to cross-check a figure an AI assistant reports from a filing's narrative discussion (MD&A) against the actual financial statements?"
    options:
      - "It isn't necessary — MD&A figures are always identical to the statements."
      - "MD&A is management's narrative framing and can selectively emphasize or round figures; the audited financial statements and footnotes are the authoritative numbers."
      - "The financial statements section is always shorter and therefore faster to read."
      - "AI assistants cannot read financial statements at all."
    correctIndex: 1
    explanation: "Management's discussion and analysis can present numbers selectively or with favorable framing. The financial statements and their footnotes are the authoritative source, so any important figure should be traced there, not just to the narrative section."
  - question: "What is the best way to extract specific disclosures (e.g., related-party transactions) from a 200-page filing using an AI assistant?"
    options:
      - "Ask one broad question covering the whole document at once."
      - "Ask a targeted, section-specific question with a citation requirement, repeated for each disclosure area you need, rather than one catch-all request."
      - "Only read the executive summary, since the rest is not worth reviewing."
      - "Ask the assistant to guess based on similar companies it has seen before."
    correctIndex: 1
    explanation: "A long filing has many distinct disclosure areas. Targeted, section-specific requests with a citation requirement are far more likely to surface the specific disclosure you need than one broad, catch-all question."
followUpLessons: ["challenging-your-own-thesis"]
---

## Why this matters

Annual reports and long regulatory filings are exactly the kind of document AI assistants are well suited to help with — large volumes of text, much of it answerable by careful reading rather than specialized recall — but they are also exactly where sloppy prompting causes real harm: a buried disclosure missed, or a figure taken from the wrong section and used in a memo. This lesson gives you a repeatable, checkable workflow.

## The practical explanation

Long filings reward a standard, section-by-section pass rather than one open-ended question. A reliable approach:

1. **Obtain the primary document.** For real public companies, filings are available directly from the regulator — for example, the U.S. Securities and Exchange Commission's EDGAR system is a public, authoritative source for U.S.-listed filings. Always work from the primary filing, not a secondary summary of it.
2. **Run a standard set of targeted extraction questions**, one at a time or as clearly labeled sections of one prompt, covering the areas that most often carry decision-relevant information:
   - Risk factors (verbatim, not paraphrased, for the ones that matter most)
   - Segment or business-line results, as distinct from consolidated figures
   - Related-party transactions
   - Going-concern language or any auditor qualification
   - Subsequent events (anything disclosed after the fiscal year-end but before filing)
   - Any changes in accounting policy or estimates versus the prior year
3. **Require citation for every figure.** As covered in the hallucinations lesson, ask the model to quote the exact sentence or identify the exact section/page for anything it reports as fact.
4. **Treat the financial statements and footnotes as authoritative**, and the MD&A/narrative sections as management's framing of those numbers — useful for context, but not the place to source a figure you'll rely on without checking the statements themselves.
5. **Compare year-over-year**, not just within one filing — ask explicitly what changed in language or figures versus the prior year's filing, since changes in risk-factor wording or accounting estimates are often more informative than the figures themselves.

## An investment-relevant example

Reviewing the (fictional, for illustration) annual report of "Northland Microfinance Holdings plc," a fictional listed microfinance group:

> Using only the attached filing text, answer each of the following, quoting the exact supporting sentence for every factual claim:
> 1. What are the three risk factors the filing itself ranks or discusses as most significant? Quote them close to verbatim.
> 2. What does the financial statements section (not the MD&A) show for net interest margin and loan-loss provisioning, for the current and prior year?
> 3. Are there any related-party transactions disclosed? If none are disclosed, state that explicitly.
> 4. Is there any going-concern qualification or similar auditor language? Quote it if present.
> 5. What subsequent events, if any, are disclosed after the fiscal year-end?
> If any of these is not addressed in the filing, say so rather than inferring an answer.

## Step-by-step: analyzing a long filing

1. Source the primary filing directly (regulator database for public filers, or the company's own investor-relations page).
2. Split the extraction into the standard sections above rather than one broad question.
3. Require a citation (quote or section reference) for every factual claim in the response.
4. Independently check any figure that will be used in a memo, model, or committee document against the actual financial statements and footnotes.
5. Ask explicitly what changed versus the prior year's filing in risk language, segment results, and accounting estimates.
6. Keep a short log of what you checked and confirmed — useful both for your own diligence trail and for a reviewer.

## Reusable prompt

```
Using ONLY the filing text below — not outside knowledge of this company or industry —
answer each question, quoting the exact supporting sentence or identifying the exact
section for every factual claim:

1. What are the most significant risk factors the filing itself identifies? Quote them
   close to verbatim.
2. According to the financial statements (not the MD&A narrative), what are [THE
   SPECIFIC FIGURES YOU NEED] for the current and prior period?
3. Are there any related-party transactions disclosed? If none, say so explicitly.
4. Is there any going-concern qualification or other auditor emphasis language? Quote it
   if present.
5. What subsequent events, if any, are disclosed?

If the filing does not address any of the above, state that explicitly rather than
inferring an answer from general knowledge of similar companies.

[PASTE FILING TEXT OR RELEVANT SECTIONS]
```

## Hands-on exercise

Pick any real, public company's most recent annual report or 10-K (available via the company's investor relations page or, for U.S. filers, SEC EDGAR). Run the standard extraction prompt above. Then manually locate the actual financial statements section and confirm the key figures the assistant reported match what the statements show.

**Expected output:** a five-part extraction with a quoted or cited source for every claim, plus your own confirmation note on whether the reported figures matched the financial statements when you checked them directly.

## What to learn next

Continue to **Challenging your own thesis** to use the same AI tools deliberately against your own conclusions, as a structured check on confirmation bias before a deal reaches committee.
