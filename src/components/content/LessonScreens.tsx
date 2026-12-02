import * as LucideIcons from "lucide-react";
import { Lightbulb, AlertTriangle, Sparkles } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import type { ConceptChunk } from "@/content/schemas";

function resolveIcon(name: string): LucideIcon {
  const icons = LucideIcons as unknown as Record<string, LucideIcon>;
  return icons[name] ?? Lightbulb;
}

export function LessonHook({ hook }: { hook: string }) {
  return (
    <div className="mb-6 flex items-start gap-3 rounded-xl border border-forest-200 bg-forest-50 p-5">
      <Sparkles size={20} className="mt-0.5 shrink-0 text-forest-700" />
      <p className="text-base font-medium leading-snug text-forest-900">{hook}</p>
    </div>
  );
}

export function ConceptChunks({ chunks }: { chunks: ConceptChunk[] }) {
  return (
    <div className="mb-6 grid gap-3 sm:grid-cols-2">
      {chunks.map((chunk) => {
        const Icon = resolveIcon(chunk.icon);
        return (
          <div key={chunk.heading} className="rounded-xl border border-ink-100 bg-white p-4 shadow-card">
            <div className="mb-2 flex items-center gap-2">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-forest-50 text-forest-700">
                <Icon size={16} />
              </span>
              <p className="text-sm font-semibold text-ink-900">{chunk.heading}</p>
            </div>
            <p className="text-sm leading-relaxed text-ink-600">{chunk.text}</p>
          </div>
        );
      })}
    </div>
  );
}

export function MistakeCallout({ mistakes }: { mistakes: string[] }) {
  if (mistakes.length === 0) return null;
  return (
    <div className="mb-6 rounded-xl border border-amber-200 bg-amber-50 p-4">
      <div className="mb-2 flex items-center gap-2">
        <AlertTriangle size={15} className="text-amber-700" />
        <p className="text-xs font-semibold uppercase tracking-wide text-amber-800">Don&apos;t do this</p>
      </div>
      <ul className="space-y-1.5 text-sm text-ink-700">
        {mistakes.map((m) => (
          <li key={m}>{m}</li>
        ))}
      </ul>
    </div>
  );
}
