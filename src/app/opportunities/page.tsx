import { Badge } from "@/components/ui/Badge";
import { getOpportunities } from "@/content/loader";
import type { Opportunity } from "@/content/schemas";

export const metadata = { title: "AI Opportunity Backlog" };

const STATUS_TONE = {
  proposed: "sand",
  prioritized: "sage",
  approved: "forest",
  in_progress: "forest",
  rejected: "danger",
  done: "forest",
} as const;

function overallScore(o: Opportunity) {
  const s = o.scoring;
  const benefit =
    s.strategicValue + s.timeSavingsPotential + s.qualityImprovement + s.usersAffected + s.frequencyOfUse;
  const cost = s.implementationComplexity + s.securityRisk;
  return (benefit / 5 - cost / 2 + s.confidenceInBenefits / 5).toFixed(1);
}

export default function OpportunitiesPage() {
  const opportunities = [...getOpportunities()].sort((a, b) => Number(overallScore(b)) - Number(overallScore(a)));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">AI Opportunity Backlog</h1>
        <p className="mt-1 max-w-2xl text-sm text-ink-600">
          Structured, scored proposals for organizational AI initiatives. All scoring assumptions are
          explicit — this is a prioritization aid, not a committed roadmap.
        </p>
      </div>

      <div className="space-y-4">
        {opportunities.map((o) => (
          <div key={o.slug} className="rounded-xl border border-ink-100 bg-white p-5 shadow-card">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Badge tone={STATUS_TONE[o.backlogStatus]}>{o.backlogStatus.replace(/_/g, " ")}</Badge>
                <span className="text-xs text-ink-400">Composite score: {overallScore(o)}</span>
              </div>
            </div>
            <h2 className="text-sm font-semibold text-ink-900">{o.title}</h2>
            <p className="mt-1 text-sm text-ink-600">{o.description}</p>

            <div className="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4">
              {Object.entries(o.scoring).map(([key, value]) => (
                <div key={key} className="rounded-lg bg-ink-50 px-2.5 py-1.5">
                  <p className="text-[10px] uppercase tracking-wide text-ink-400">
                    {key.replace(/([A-Z])/g, " $1")}
                  </p>
                  <p className="text-sm font-semibold text-ink-800">{value}/5</p>
                </div>
              ))}
            </div>

            <p className="mt-3 text-xs text-ink-500">
              <span className="font-medium">Required investment: </span>
              {o.requiredInvestment}
            </p>
            {o.assumptions.length > 0 && (
              <details className="mt-2 text-xs text-ink-500">
                <summary className="cursor-pointer font-medium text-ink-600">Assumptions</summary>
                <ul className="mt-1.5 list-disc space-y-1 pl-5">
                  {o.assumptions.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
              </details>
            )}
          </div>
        ))}
        {opportunities.length === 0 && (
          <p className="rounded-xl border border-dashed border-ink-200 px-4 py-8 text-center text-sm text-ink-400">
            No opportunities logged yet.
          </p>
        )}
      </div>
    </div>
  );
}
