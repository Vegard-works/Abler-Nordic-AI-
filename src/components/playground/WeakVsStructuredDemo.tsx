"use client";

import { useState } from "react";
import { clsx } from "clsx";

const WEAK_PROMPT = "Tell me about the microfinance market in Northland.";

const WEAK_OUTPUT = `Northland has a growing microfinance sector. Many institutions operate there and
the market is expanding due to mobile technology. There is strong potential for investment.`;

const STRUCTURED_PROMPT = `Research the microfinance sector in Northland (fictional). Requirements:
1. Report only facts you can attribute to a named, dated source.
2. Structure as: market size, number of licensed institutions, regulatory environment,
   distribution channels, and open questions you could not verify.
3. If a figure is not supported by a citable source, say so explicitly instead of estimating.`;

const STRUCTURED_OUTPUT = `Market size: could not verify a reliable aggregate figure from the sources
checked (flagged as an open question rather than estimated).
Licensed institutions: 6 non-bank microfinance institutions registered per the (fictional)
Northland Central Bank's 2025 register.
Regulatory environment: effective interest rate cap introduced 2024 (per fictional central bank
circular NCB-2024-07).
Distribution channels: predominantly agent-banking networks; mobile-money penetration figure not
verified from a primary source in this pass.
Open questions: no public data found on institution-level default rates.`;

export function WeakVsStructuredDemo() {
  const [tab, setTab] = useState<"weak" | "structured">("weak");

  return (
    <div className="rounded-xl border border-ink-100 bg-white p-5 shadow-card">
      <p className="mb-1 text-sm font-semibold text-ink-900">Weak prompt vs. structured prompt</p>
      <p className="mb-4 text-xs text-ink-500">
        Pre-generated demonstration mode — these are fixed illustrative outputs, not a live model
        call, chosen to show a realistic difference in failure mode.
      </p>

      <div className="mb-3 flex gap-2">
        <button
          onClick={() => setTab("weak")}
          className={clsx(
            "focus-ring rounded-lg px-3 py-1.5 text-xs font-medium",
            tab === "weak" ? "bg-ink-900 text-white" : "bg-ink-50 text-ink-600",
          )}
        >
          Weak prompt
        </button>
        <button
          onClick={() => setTab("structured")}
          className={clsx(
            "focus-ring rounded-lg px-3 py-1.5 text-xs font-medium",
            tab === "structured" ? "bg-forest-700 text-white" : "bg-ink-50 text-ink-600",
          )}
        >
          Structured prompt
        </button>
      </div>

      <div>
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-500">Prompt</p>
        <pre className="mb-3 whitespace-pre-wrap rounded-lg bg-ink-900 p-3 text-xs text-sand-50">
          {tab === "weak" ? WEAK_PROMPT : STRUCTURED_PROMPT}
        </pre>
        <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-500">Illustrative output</p>
        <p
          className={clsx(
            "whitespace-pre-wrap rounded-lg p-3 text-xs",
            tab === "weak" ? "border border-amber-200 bg-amber-50 text-amber-900" : "border border-forest-200 bg-forest-50 text-forest-900",
          )}
        >
          {tab === "weak" ? WEAK_OUTPUT : STRUCTURED_OUTPUT}
        </p>
        {tab === "weak" && (
          <p className="mt-2 text-xs text-ink-500">
            Notice: no citations, no numbers, no acknowledgment of what&apos;s unverified — fluent but
            not usable for a real decision.
          </p>
        )}
      </div>
    </div>
  );
}
