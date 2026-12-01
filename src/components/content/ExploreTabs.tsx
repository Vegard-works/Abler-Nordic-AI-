"use client";

import { useState, type ReactNode } from "react";
import { clsx } from "clsx";

type Panel = {
  key: string;
  label: string;
  href: string;
  items: ReactNode[];
  emptyText: string;
};

/**
 * Shows one content category at a time instead of stacking every "recent"
 * list on the homepage at once — the same information, a fraction of the
 * vertical weight on first load.
 */
export function ExploreTabs({ panels }: { panels: Panel[] }) {
  const [active, setActive] = useState(panels[0]?.key);
  const panel = panels.find((p) => p.key === active) ?? panels[0];

  return (
    <div>
      <div className="mb-4 flex flex-wrap gap-1.5 border-b border-ink-100 pb-3">
        {panels.map((p) => (
          <button
            key={p.key}
            onClick={() => setActive(p.key)}
            className={clsx(
              "focus-ring rounded-lg px-3 py-1.5 text-sm font-medium transition",
              p.key === panel.key ? "bg-forest-700 text-white" : "text-ink-600 hover:bg-ink-50",
            )}
          >
            {p.label}
          </button>
        ))}
        <a
          href={panel.href}
          className="focus-ring ml-auto flex items-center gap-1 self-center text-xs font-medium text-forest-700 hover:text-forest-900"
        >
          View all →
        </a>
      </div>

      {panel.items.length === 0 ? (
        <div className="rounded-xl border border-dashed border-ink-200 px-4 py-6 text-center text-sm text-ink-400">
          {panel.emptyText}
        </div>
      ) : (
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">{panel.items}</div>
      )}
    </div>
  );
}
