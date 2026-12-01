import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, CheckCircle2 } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { getLearningPaths, getLessons } from "@/content/loader";

export function generateStaticParams() {
  return getLearningPaths().map((p) => ({ slug: p.slug }));
}

export default function LearningPathPage({ params }: { params: { slug: string } }) {
  const path = getLearningPaths().find((p) => p.slug === params.slug);
  if (!path) notFound();

  const lessons = getLessons();
  const pathLessons = path.lessonSlugs.map((s) => lessons.find((l) => l.slug === s)).filter(Boolean);

  return (
    <div className="mx-auto max-w-2xl">
      <Link href="/academy" className="focus-ring mb-4 flex items-center gap-1 text-sm text-ink-500 hover:text-ink-800">
        <ArrowLeft size={14} /> Back to AI Academy
      </Link>
      <Badge tone="forest" className="mb-3">
        {path.role.replace(/-/g, " ")}
      </Badge>
      <h1 className="font-serif text-3xl font-semibold text-ink-900">{path.title}</h1>
      <p className="mt-2 text-ink-600">{path.summary}</p>
      <p className="mt-1 text-xs text-ink-400">
        {pathLessons.length} lessons · estimated {path.estimatedWeeks} weeks
      </p>

      <ol className="mt-6 space-y-3">
        {pathLessons.map(
          (l, i) =>
            l && (
              <li key={l.slug}>
                <Link
                  href={`/academy/${l.slug}`}
                  className="focus-ring flex items-center gap-3 rounded-xl border border-ink-100 bg-white p-4 hover:border-forest-300"
                >
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-forest-50 text-xs font-semibold text-forest-700">
                    {i + 1}
                  </span>
                  <span className="flex-1">
                    <span className="block text-sm font-semibold text-ink-900">{l.title}</span>
                    <span className="block text-xs text-ink-500">{l.estimatedMinutes} min · {l.track}</span>
                  </span>
                  <CheckCircle2 size={16} className="text-ink-200" />
                </Link>
              </li>
            ),
        )}
      </ol>
    </div>
  );
}
