import Link from "next/link";
import { ArrowLeft, CheckCircle2, AlertTriangle, Clock } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import type { Workflow } from "@/content/schemas";

const CLASSIFICATION_TONE = {
  public: "forest",
  internal: "sage",
  confidential: "warning",
  highly_restricted: "danger",
} as const;

export function WorkflowDetail({ workflow, backHref }: { workflow: Workflow; backHref: string }) {
  return (
    <article className="mx-auto max-w-3xl">
      <Link href={backHref} className="focus-ring mb-4 flex items-center gap-1 text-sm text-ink-500 hover:text-ink-800">
        <ArrowLeft size={14} /> Back to library
      </Link>

      <div className="mb-4 flex flex-wrap gap-2">
        <Badge tone="forest">{workflow.lifecycleStage.replace(/-/g, " ")}</Badge>
        <Badge tone="sage">{workflow.difficulty}</Badge>
        <Badge tone={CLASSIFICATION_TONE[workflow.dataClassification]}>
          data: {workflow.dataClassification.replace(/_/g, " ")}
        </Badge>
      </div>

      <h1 className="font-serif text-3xl font-semibold text-ink-900">{workflow.title}</h1>
      <p className="mt-2 text-ink-600">{workflow.summary}</p>

      <Section title="Business problem">{workflow.businessProblem}</Section>
      <Section title="When to use this workflow">{workflow.whenToUse}</Section>

      <div className="grid gap-6 sm:grid-cols-2">
        <Section title="Relevant roles">
          <div className="flex flex-wrap gap-1.5">
            {workflow.relevantRoles.map((r) => (
              <Badge key={r}>{r.replace(/-/g, " ")}</Badge>
            ))}
          </div>
        </Section>
        <Section title="Recommended tools">
          <ul className="list-disc space-y-1 pl-5 text-sm text-ink-700">
            {workflow.recommendedTools.map((t) => (
              <li key={t}>{t}</li>
            ))}
          </ul>
        </Section>
      </div>

      <Section title="Required inputs">
        <ul className="list-disc space-y-1 pl-5 text-sm text-ink-700">
          {workflow.requiredInputs.map((i) => (
            <li key={i}>{i}</li>
          ))}
        </ul>
      </Section>

      <Section title="Step-by-step">
        <ol className="space-y-3">
          {workflow.steps.map((s, i) => (
            <li key={s.title} className="flex gap-3 rounded-xl border border-ink-100 bg-white p-4">
              <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-forest-50 text-xs font-semibold text-forest-700">
                {i + 1}
              </span>
              <span>
                <span className="block text-sm font-semibold text-ink-900">{s.title}</span>
                <span className="block text-sm text-ink-600">{s.detail}</span>
              </span>
            </li>
          ))}
        </ol>
      </Section>

      <Section title="Synthetic example">
        <p className="rounded-xl border border-ink-100 bg-ink-50/60 p-4 text-sm italic text-ink-700">
          {workflow.syntheticExample}
        </p>
      </Section>

      <Section title="Example output">
        <p className="rounded-xl border border-ink-100 bg-ink-50/60 p-4 text-sm text-ink-700">{workflow.exampleOutput}</p>
      </Section>

      <Section title="Quality assurance checklist">
        <ul className="space-y-1.5">
          {workflow.qaChecklist.map((c) => (
            <li key={c} className="flex items-start gap-2 text-sm text-ink-700">
              <CheckCircle2 size={15} className="mt-0.5 shrink-0 text-forest-600" /> {c}
            </li>
          ))}
        </ul>
      </Section>

      <Section title="Human judgment requirements">{workflow.humanJudgmentRequirements}</Section>

      <Section title="Common mistakes">
        <ul className="space-y-1.5">
          {workflow.commonMistakes.map((m) => (
            <li key={m} className="flex items-start gap-2 text-sm text-ink-700">
              <AlertTriangle size={15} className="mt-0.5 shrink-0 text-amber-600" /> {m}
            </li>
          ))}
        </ul>
      </Section>

      <div className="mt-8 flex flex-wrap items-center gap-4 rounded-xl border border-forest-100 bg-forest-50 p-4">
        <Clock size={18} className="text-forest-700" />
        <div>
          <p className="text-sm font-semibold text-ink-900">{workflow.timeSavings.estimateLabel}</p>
          <p className="text-xs text-ink-500">
            Basis: {workflow.timeSavings.basis}
            {workflow.timeSavings.note ? ` — ${workflow.timeSavings.note}` : ""}
          </p>
        </div>
      </div>

      {workflow.sources.length > 0 && (
        <Section title="Sources">
          <ul className="space-y-1 text-sm text-ink-600">
            {workflow.sources.map((s) => (
              <li key={s.label}>
                {s.url ? (
                  <a href={s.url} target="_blank" rel="noreferrer" className="text-forest-700 underline underline-offset-2">
                    {s.label}
                  </a>
                ) : (
                  s.label
                )}
                {s.sourceDate ? ` (${s.sourceDate})` : ""}
              </li>
            ))}
          </ul>
        </Section>
      )}

      <div className="mt-8 border-t border-ink-100 pt-4 text-xs text-ink-400">
        Last verified {workflow.lastVerified ?? workflow.lastUpdated} · v{workflow.version} · Authored by{" "}
        {workflow.authoringAgent}
      </div>
    </article>
  );
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div className="mb-7">
      <h2 className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-500">{title}</h2>
      <div className="text-sm text-ink-700">{children}</div>
    </div>
  );
}
