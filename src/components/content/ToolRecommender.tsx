"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Badge } from "@/components/ui/Badge";
import type { Tool } from "@/content/schemas";

const OBJECTIVES = [
  { value: "document", label: "Analyze a long document" },
  { value: "research", label: "Research a market or company" },
  { value: "modeling", label: "Build or check a financial model" },
  { value: "coding", label: "Build an internal application" },
  { value: "writing", label: "Draft or improve written material" },
];

const SKILL_LEVELS = ["beginner", "intermediate", "advanced"] as const;

export function ToolRecommender({ tools }: { tools: Tool[] }) {
  const [objective, setObjective] = useState<string>("");
  const [skill, setSkill] = useState<string>("");

  const recommended = useMemo(() => {
    if (!objective && !skill) return [];
    return tools
      .filter((t) => (skill ? t.learningDifficulty === skill || t.learningDifficulty === "beginner" : true))
      .filter((t) => {
        if (!objective) return true;
        const haystack = `${t.bestUseCases.join(" ")} ${t.summary} ${t.tags.join(" ")}`.toLowerCase();
        const keywords: Record<string, string[]> = {
          document: ["document", "pdf", "report", "annual"],
          research: ["research", "market", "search"],
          modeling: ["model", "spreadsheet", "excel", "financial"],
          coding: ["code", "application", "build", "dashboard"],
          writing: ["draft", "writing", "presentation", "email"],
        };
        return (keywords[objective] ?? []).some((k) => haystack.includes(k));
      })
      .slice(0, 4);
  }, [tools, objective, skill]);

  return (
    <div className="rounded-xl border border-ink-100 bg-white p-5 shadow-card">
      <h3 className="mb-1 text-sm font-semibold text-ink-900">What are you trying to achieve?</h3>
      <p className="mb-4 text-xs text-ink-500">
        A simple heuristic match against published tool profiles — not an objective ranking. Always
        check current approval status before using a tool with anything beyond public information.
      </p>
      <div className="mb-4 grid gap-3 sm:grid-cols-2">
        <label className="flex flex-col gap-1 text-xs font-medium text-ink-500">
          Task
          <select
            value={objective}
            onChange={(e) => setObjective(e.target.value)}
            className="focus-ring rounded-lg border border-ink-200 px-2.5 py-1.5 text-sm text-ink-800"
          >
            <option value="">Select a task</option>
            {OBJECTIVES.map((o) => (
              <option key={o.value} value={o.value}>
                {o.label}
              </option>
            ))}
          </select>
        </label>
        <label className="flex flex-col gap-1 text-xs font-medium text-ink-500">
          Your technical skill level
          <select
            value={skill}
            onChange={(e) => setSkill(e.target.value)}
            className="focus-ring rounded-lg border border-ink-200 px-2.5 py-1.5 text-sm text-ink-800"
          >
            <option value="">Any</option>
            {SKILL_LEVELS.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
      </div>

      {recommended.length > 0 && (
        <div className="space-y-2">
          {recommended.map((t) => (
            <Link
              key={t.slug}
              href={`/tools/${t.slug}`}
              className="focus-ring flex items-center justify-between rounded-lg border border-ink-100 p-3 hover:border-forest-300"
            >
              <span>
                <span className="block text-sm font-medium text-ink-900">{t.title}</span>
                <span className="block text-xs text-ink-500">{t.bestUseCases[0]}</span>
              </span>
              <Badge tone={t.approvalStatus === "approved_for_specified_uses" ? "forest" : "sand"}>
                {t.approvalStatus.replace(/_/g, " ")}
              </Badge>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
