import { notFound } from "next/navigation";
import Link from "next/link";
import { Clock, ArrowLeft } from "lucide-react";
import { Badge } from "@/components/ui/Badge";
import { Markdown } from "@/components/content/Markdown";
import { KnowledgeCheck } from "@/components/content/KnowledgeCheck";
import { getLessons, getLessonBySlug } from "@/content/loader";

export function generateStaticParams() {
  return getLessons().map((l) => ({ slug: l.slug }));
}

export function generateMetadata({ params }: { params: { slug: string } }) {
  const lesson = getLessonBySlug(params.slug);
  return { title: lesson?.title ?? "Lesson" };
}

export default function LessonPage({ params }: { params: { slug: string } }) {
  const lesson = getLessonBySlug(params.slug);
  if (!lesson) notFound();

  const lessons = getLessons();
  const followUps = lesson.followUpLessons.map((s) => lessons.find((l) => l.slug === s)).filter(Boolean);

  return (
    <article className="mx-auto max-w-3xl">
      <Link href="/academy" className="focus-ring mb-4 flex items-center gap-1 text-sm text-ink-500 hover:text-ink-800">
        <ArrowLeft size={14} /> Back to AI Academy
      </Link>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        <Badge tone="sage">{lesson.track}</Badge>
        <span className="flex items-center gap-1 text-xs text-ink-400">
          <Clock size={13} /> {lesson.estimatedMinutes} min
        </span>
        <span className="text-xs text-ink-400">Module {lesson.moduleNumber} · Lesson {lesson.lessonNumber}</span>
      </div>

      <h1 className="font-serif text-3xl font-semibold text-ink-900">{lesson.title}</h1>
      <p className="mt-2 text-ink-600">{lesson.summary}</p>

      {lesson.learningObjectives.length > 0 && (
        <div className="mt-6 rounded-xl border border-forest-100 bg-forest-50 p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-forest-700">
            Learning objectives
          </p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-ink-700">
            {lesson.learningObjectives.map((o) => (
              <li key={o}>{o}</li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-8">
        <Markdown>{lesson.body}</Markdown>
      </div>

      {lesson.commonMistakes.length > 0 && (
        <div className="mt-6 rounded-xl border border-amber-100 bg-amber-50 p-4">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-amber-800">Common mistakes</p>
          <ul className="list-disc space-y-1 pl-5 text-sm text-ink-700">
            {lesson.commonMistakes.map((m) => (
              <li key={m}>{m}</li>
            ))}
          </ul>
        </div>
      )}

      {lesson.knowledgeCheck.length > 0 && (
        <div className="mt-8">
          <KnowledgeCheck questions={lesson.knowledgeCheck} />
        </div>
      )}

      {followUps.length > 0 && (
        <div className="mt-8 border-t border-ink-100 pt-6">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wide text-ink-500">Continue learning</p>
          <div className="flex flex-wrap gap-2">
            {followUps.map(
              (f) =>
                f && (
                  <Link
                    key={f.slug}
                    href={`/academy/${f.slug}`}
                    className="focus-ring rounded-lg border border-ink-200 px-3 py-2 text-sm font-medium text-ink-700 hover:border-forest-300 hover:text-forest-800"
                  >
                    {f.title} →
                  </Link>
                ),
            )}
          </div>
        </div>
      )}

      <div className="mt-8 border-t border-ink-100 pt-4 text-xs text-ink-400">
        Last verified {lesson.lastVerified ?? lesson.lastUpdated} · v{lesson.version}
      </div>
    </article>
  );
}
