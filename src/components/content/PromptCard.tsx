"use client";

import { useMemo, useState } from "react";
import { ChevronDown, ChevronUp, Info } from "lucide-react";
import { clsx } from "clsx";
import { Badge } from "@/components/ui/Badge";
import { CopyButton } from "@/components/ui/CopyButton";
import type { Prompt } from "@/content/schemas";

export function PromptCard({ prompt }: { prompt: Prompt }) {
  const [open, setOpen] = useState(false);
  const [values, setValues] = useState<Record<string, string>>(() =>
    Object.fromEntries(prompt.variables.map((v) => [v, ""])),
  );

  const customized = useMemo(() => {
    let text = prompt.promptText;
    for (const [key, value] of Object.entries(values)) {
      if (!value) continue;
      text = text.split(`[${key}]`).join(value);
    }
    return text;
  }, [prompt.promptText, values]);

  return (
    <div id={prompt.slug} className="scroll-mt-20 rounded-xl border border-ink-100 bg-white shadow-card">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        className="focus-ring flex w-full items-start justify-between gap-3 p-5 text-left"
      >
        <div>
          <div className="mb-1.5 flex flex-wrap gap-1.5">
            <Badge tone="forest">{prompt.category.replace(/_/g, " ")}</Badge>
            <Badge tone="sage">{prompt.difficulty}</Badge>
          </div>
          <p className="text-sm font-semibold text-ink-900">{prompt.title}</p>
          <p className="mt-1 text-xs text-ink-500">{prompt.summary}</p>
        </div>
        {open ? <ChevronUp size={18} className="shrink-0 text-ink-400" /> : <ChevronDown size={18} className="shrink-0 text-ink-400" />}
      </button>

      {open && (
        <div className="space-y-4 border-t border-ink-100 p-5">
          {prompt.variables.length > 0 && (
            <div>
              <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-500">
                Customize (stays in your browser — nothing is sent anywhere)
              </p>
              <div className="grid gap-2 sm:grid-cols-2">
                {prompt.variables.map((v) => (
                  <label key={v} className="flex flex-col gap-1 text-xs text-ink-500">
                    {v.replace(/_/g, " ")}
                    <input
                      value={values[v]}
                      onChange={(e) => setValues((prev) => ({ ...prev, [v]: e.target.value }))}
                      placeholder={`[${v}]`}
                      className="focus-ring rounded-lg border border-ink-200 px-2.5 py-1.5 text-sm text-ink-800"
                    />
                  </label>
                ))}
              </div>
            </div>
          )}

          <div>
            <div className="mb-1.5 flex items-center justify-between">
              <p className="text-xs font-semibold uppercase tracking-wide text-ink-500">Prompt</p>
              <CopyButton text={customized} label="Copy prompt" />
            </div>
            <pre
              className={clsx(
                "overflow-x-auto whitespace-pre-wrap rounded-lg bg-ink-900 p-4 text-xs leading-relaxed text-sand-50",
              )}
            >
              {customized}
            </pre>
          </div>

          <div className="flex gap-2 rounded-lg bg-forest-50 p-3 text-xs text-forest-900">
            <Info size={14} className="mt-0.5 shrink-0" />
            <p>
              <span className="font-semibold">Why it works: </span>
              {prompt.whyItWorks}
            </p>
          </div>

          {(prompt.exampleInput || prompt.exampleOutput) && (
            <div className="grid gap-3 sm:grid-cols-2">
              {prompt.exampleInput && (
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-500">Example input</p>
                  <p className="rounded-lg border border-ink-100 bg-ink-50/60 p-3 text-xs text-ink-700">{prompt.exampleInput}</p>
                </div>
              )}
              {prompt.exampleOutput && (
                <div>
                  <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-500">Example output</p>
                  <p className="rounded-lg border border-ink-100 bg-ink-50/60 p-3 text-xs text-ink-700">{prompt.exampleOutput}</p>
                </div>
              )}
            </div>
          )}

          <div className="flex flex-wrap gap-1.5 text-xs text-ink-400">
            Compatible with: {prompt.compatibleTools.join(", ")}
          </div>
        </div>
      )}
    </div>
  );
}
