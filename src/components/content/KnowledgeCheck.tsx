"use client";

import { useState } from "react";
import { clsx } from "clsx";
import { CheckCircle2, XCircle } from "lucide-react";

type Question = {
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
};

export function KnowledgeCheck({ questions }: { questions: Question[] }) {
  const [answers, setAnswers] = useState<Record<number, number>>({});

  if (questions.length === 0) return null;

  return (
    <div className="space-y-5 rounded-xl border border-ink-100 bg-ink-50/60 p-5">
      <h3 className="text-sm font-semibold text-ink-900">Knowledge check</h3>
      {questions.map((q, qi) => {
        const selected = answers[qi];
        const answered = selected !== undefined;
        return (
          <div key={qi}>
            <p className="mb-2 text-sm font-medium text-ink-800">{q.question}</p>
            <div className="space-y-1.5">
              {q.options.map((opt, oi) => {
                const isCorrect = oi === q.correctIndex;
                const isSelected = selected === oi;
                return (
                  <button
                    key={oi}
                    type="button"
                    disabled={answered}
                    onClick={() => setAnswers((a) => ({ ...a, [qi]: oi }))}
                    className={clsx(
                      "focus-ring flex w-full items-center justify-between rounded-lg border px-3 py-2 text-left text-sm transition",
                      !answered && "border-ink-200 bg-white hover:border-forest-300",
                      answered && isCorrect && "border-forest-300 bg-forest-50 text-forest-900",
                      answered && isSelected && !isCorrect && "border-red-200 bg-red-50 text-red-800",
                      answered && !isSelected && !isCorrect && "border-ink-100 bg-white text-ink-400",
                    )}
                  >
                    {opt}
                    {answered && isCorrect && <CheckCircle2 size={15} />}
                    {answered && isSelected && !isCorrect && <XCircle size={15} />}
                  </button>
                );
              })}
            </div>
            {answered && <p className="mt-2 text-xs text-ink-600">{q.explanation}</p>}
          </div>
        );
      })}
    </div>
  );
}
