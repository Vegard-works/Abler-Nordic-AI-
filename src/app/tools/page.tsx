import { Badge } from "@/components/ui/Badge";
import { LinkCard } from "@/components/ui/Card";
import { ToolRecommender } from "@/components/content/ToolRecommender";
import { getTools, getToolComparisons } from "@/content/loader";

export const metadata = { title: "AI Tool Explorer" };

const APPROVAL_TONE = {
  not_assessed: "sand",
  under_review: "warning",
  approved_for_specified_uses: "forest",
  restricted: "warning",
  not_approved: "danger",
} as const;

export default function ToolsPage() {
  const tools = getTools();
  const comparisons = getToolComparisons();

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">AI Tool Explorer</h1>
        <p className="mt-1 max-w-2xl text-sm text-ink-600">
          Researched profiles of AI tools relevant to Abler Nordic&apos;s work. Internal approval
          status defaults to <span className="font-medium">Not assessed</span> unless Abler Nordic
          has explicitly reviewed a tool — check status before using anything beyond public
          information.
        </p>
      </div>

      <ToolRecommender tools={tools} />

      <section>
        <h2 className="mb-3 text-base font-semibold text-ink-900">All tools ({tools.length})</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map((t) => (
            <LinkCard key={t.slug} href={`/tools/${t.slug}`}>
              <div className="mb-2 flex flex-wrap gap-1.5">
                <Badge tone={APPROVAL_TONE[t.approvalStatus]}>{t.approvalStatus.replace(/_/g, " ")}</Badge>
              </div>
              <p className="text-sm font-semibold text-ink-900">{t.title}</p>
              <p className="mt-1 line-clamp-2 text-xs text-ink-500">{t.summary}</p>
            </LinkCard>
          ))}
        </div>
      </section>

      {comparisons.length > 0 && (
        <section>
          <h2 className="mb-3 text-base font-semibold text-ink-900">Tool comparisons</h2>
          <div className="space-y-4">
            {comparisons.map((c) => (
              <div key={c.slug} className="rounded-xl border border-ink-100 bg-white p-5 shadow-card">
                <p className="text-sm font-semibold text-ink-900">{c.title}</p>
                <p className="mt-1 text-xs text-ink-500">{c.summary}</p>
                <div className="mt-3 overflow-x-auto">
                  <table className="w-full min-w-[640px] text-xs">
                    <thead>
                      <tr>
                        <th className="border-b border-ink-100 px-2 py-1.5 text-left font-semibold">Criterion</th>
                        {c.toolSlugs.map((s) => (
                          <th key={s} className="border-b border-ink-100 px-2 py-1.5 text-left font-semibold">
                            {s}
                          </th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {c.comparisonTable.map((row) => (
                        <tr key={row.criterion}>
                          <td className="border-b border-ink-50 px-2 py-1.5 font-medium">{row.criterion}</td>
                          {c.toolSlugs.map((s) => (
                            <td key={s} className="border-b border-ink-50 px-2 py-1.5 text-ink-600">
                              {row.values[s] ?? "—"}
                            </td>
                          ))}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <p className="mt-3 text-xs italic text-ink-500">{c.verdict}</p>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}
