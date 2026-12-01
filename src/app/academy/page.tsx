import { AutoSubmitSelect } from "@/components/ui/AutoSubmitSelect";
import { Badge } from "@/components/ui/Badge";
import { LinkCard } from "@/components/ui/Card";
import { getLessons, getLearningPaths } from "@/content/loader";

export const metadata = { title: "AI Academy" };

const TRACKS = [
  { label: "Beginner", value: "beginner" },
  { label: "Intermediate", value: "intermediate" },
  { label: "Advanced", value: "advanced" },
];

export default function AcademyPage({ searchParams }: { searchParams: { track?: string } }) {
  const lessons = getLessons().sort((a, b) => a.moduleNumber - b.moduleNumber || a.lessonNumber - b.lessonNumber);
  const paths = getLearningPaths();
  const filtered = searchParams.track ? lessons.filter((l) => l.track === searchParams.track) : lessons;

  return (
    <div className="space-y-10">
      <div>
        <h1 className="text-2xl font-semibold text-ink-900">AI Academy</h1>
        <p className="mt-1 max-w-2xl text-sm text-ink-600">
          Progressive, practical lessons — from what a large language model actually is to building
          your own automations. No AI subscription required to complete the beginner track.
        </p>
      </div>

      {paths.length > 0 && (
        <section>
          <h2 className="mb-3 text-base font-semibold text-ink-900">Role-specific learning paths</h2>
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {paths.map((p) => (
              <LinkCard key={p.slug} href={`/academy/paths/${p.slug}`}>
                <Badge tone="forest" className="mb-2">
                  {p.role.replace(/-/g, " ")}
                </Badge>
                <p className="text-sm font-semibold text-ink-900">{p.title}</p>
                <p className="mt-1 text-xs text-ink-500">
                  {p.lessonSlugs.length} lessons · ~{p.estimatedWeeks} weeks
                </p>
              </LinkCard>
            ))}
          </div>
        </section>
      )}

      <section>
        <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
          <h2 className="text-base font-semibold text-ink-900">All lessons ({filtered.length})</h2>
          <form className="flex gap-3">
            <AutoSubmitSelect name="track" label="Track" defaultValue={searchParams.track} options={TRACKS} />
          </form>
        </div>

        {filtered.length === 0 ? (
          <p className="rounded-xl border border-dashed border-ink-200 px-4 py-8 text-center text-sm text-ink-400">
            No lessons match this filter yet.
          </p>
        ) : (
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((l) => (
              <LinkCard key={l.slug} href={`/academy/${l.slug}`}>
                <div className="mb-2 flex items-center gap-2">
                  <Badge tone="sage">{l.track}</Badge>
                  <span className="text-xs text-ink-400">{l.estimatedMinutes} min</span>
                </div>
                <p className="text-sm font-semibold text-ink-900">{l.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-ink-500">{l.summary}</p>
              </LinkCard>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
