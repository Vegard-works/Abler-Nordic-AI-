"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { CheckCircle2, XCircle } from "lucide-react";

type Claim = {
  text: string;
  isFabricated: boolean;
  note: string;
};

const CLAIMS: Claim[] = [
  {
    text: "Fictional Co's revenue grew from the figures shown in its attached 2025 financial statement.",
    isFabricated: false,
    note: "Grounded in the document actually provided — this is a safe, verifiable claim.",
  },
  {
    text: "According to a 2019 McKinsey study, 73% of microfinance borrowers in frontier markets prefer mobile disbursement.",
    isFabricated: true,
    note: "A suspiciously precise statistic attributed to a named source with no link or quote — a classic hallucination pattern. Always ask for the specific report title, page and quote.",
  },
  {
    text: "The model stated it could not find a reliable public source for the institution's current default rate.",
    isFabricated: false,
    note: "An explicit 'could not verify' statement is a good sign, not a bad one — it's the model declining to guess.",
  },
  {
    text: "Industry analysts widely agree this is the fastest-growing segment in the region.",
    isFabricated: true,
    note: "Vague appeal to unnamed 'analysts' with no attribution — cannot be checked, should be treated as unsupported.",
  },
];

export function HallucinationSpotter() {
  const [selected, setSelected] = useState<Record<number, boolean>>({});

  return (
    <div className="rounded-xl border border-ink-100 bg-white p-5 shadow-card">
      <p className="mb-1 text-sm font-semibold text-ink-900">Spot the hallucination</p>
      <p className="mb-4 text-xs text-ink-500">
        Local deterministic simulation — a fixed set of illustrative claims, not live model output.
        For each claim, decide: is this safely grounded, or a likely fabrication?
      </p>

      <div className="space-y-3">
        {CLAIMS.map((c, i) => {
          const answered = selected[i] !== undefined;
          const userSaidFabricated = selected[i];
          const correct = answered && userSaidFabricated === c.isFabricated;
          return (
            <div key={i} className="rounded-lg border border-ink-100 p-3">
              <p className="mb-2 text-sm text-ink-800">&ldquo;{c.text}&rdquo;</p>
              {!answered ? (
                <div className="flex gap-2">
                  <button
                    onClick={() => setSelected((s) => ({ ...s, [i]: false }))}
                    className="focus-ring rounded-lg border border-ink-200 px-3 py-1.5 text-xs font-medium hover:border-forest-300"
                  >
                    Safely grounded
                  </button>
                  <button
                    onClick={() => setSelected((s) => ({ ...s, [i]: true }))}
                    className="focus-ring rounded-lg border border-ink-200 px-3 py-1.5 text-xs font-medium hover:border-red-300"
                  >
                    Likely fabrication
                  </button>
                </div>
              ) : (
                <div className={clsx("flex items-start gap-2 rounded-lg p-2 text-xs", correct ? "bg-forest-50 text-forest-900" : "bg-red-50 text-red-800")}>
                  {correct ? <CheckCircle2 size={14} className="mt-0.5 shrink-0" /> : <XCircle size={14} className="mt-0.5 shrink-0" />}
                  <span>
                    <span className="font-semibold">{c.isFabricated ? "Likely fabrication. " : "Safely grounded. "}</span>
                    {c.note}
                  </span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
