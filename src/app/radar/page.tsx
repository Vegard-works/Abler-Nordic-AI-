import { Badge } from "@/components/ui/Badge";
import { getRadarUpdates } from "@/content/loader";

export const metadata = { title: "AI Radar" };

const CONFIDENCE_TONE = {
  verified: "forest",
  likely: "sage",
  unverified: "warning",
  vendor_claim: "sand",
} as const;

export default function RadarPage() {
  const updates = getRadarUpdates().sort((a, b) => (a.publicationDate < b.publicationDate ? 1 : -1));
  const featured = updates.slice(0, 5);

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">AI Radar</h1>
        <p className="mt-1 max-w-2xl text-sm text-ink-600">
          Curated, source-dated AI developments that are actually relevant to Abler Nordic&apos;s
          work — not a general technology news feed.
        </p>
      </div>

      <section className="rounded-xl border border-forest-100 bg-forest-50 p-5">
        <p className="mb-3 text-xs font-semibold uppercase tracking-wide text-forest-700">
          AI Intelligence Brief — What matters this week
        </p>
        <ol className="space-y-1.5 text-sm text-ink-800">
          {featured.map((u) => (
            <li key={u.slug}>
              <a href={`#${u.slug}`} className="underline underline-offset-2 hover:text-forest-900">
                {u.title}
              </a>
            </li>
          ))}
        </ol>
      </section>

      <div className="space-y-4">
        {updates.map((u) => (
          <div key={u.slug} id={u.slug} className="scroll-mt-20 rounded-xl border border-ink-100 bg-white p-5 shadow-card">
            <div className="mb-2 flex flex-wrap items-center gap-2">
              <Badge tone="forest">{u.category.replace(/_/g, " ")}</Badge>
              <Badge tone={CONFIDENCE_TONE[u.confidence]}>{u.confidence.replace(/_/g, " ")}</Badge>
              <span className="text-xs text-ink-400">Published {u.publicationDate} · Source dated {u.sourceDate}</span>
            </div>
            <p className="text-sm font-semibold text-ink-900">{u.title}</p>
            <p className="mt-1 text-sm text-ink-600">{u.summary}</p>
            <div className="mt-3 grid gap-3 sm:grid-cols-2">
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-500">Relevance to Abler Nordic</p>
                <p className="text-sm text-ink-700">{u.relevanceToAbler}</p>
              </div>
              <div>
                <p className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-500">Recommended action</p>
                <p className="text-sm text-ink-700">{u.recommendedAction}</p>
              </div>
            </div>
            {u.sources.length > 0 && (
              <div className="mt-3 flex flex-wrap gap-2 text-xs text-ink-500">
                {u.sources.map((s) =>
                  s.url ? (
                    <a key={s.label} href={s.url} target="_blank" rel="noreferrer" className="text-forest-700 underline underline-offset-2">
                      {s.label}
                    </a>
                  ) : (
                    <span key={s.label}>{s.label}</span>
                  ),
                )}
              </div>
            )}
          </div>
        ))}
        {updates.length === 0 && (
          <p className="rounded-xl border border-dashed border-ink-200 px-4 py-8 text-center text-sm text-ink-400">
            No AI Radar updates published yet.
          </p>
        )}
      </div>
    </div>
  );
}
