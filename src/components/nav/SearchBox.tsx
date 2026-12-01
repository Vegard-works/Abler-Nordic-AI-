"use client";

import { useEffect, useRef, useState } from "react";
import { Search, X } from "lucide-react";
import Link from "next/link";
import type { SearchResult } from "@/lib/search";

export function SearchBox({ placeholder = "Search lessons, workflows, prompts, tools..." }: { placeholder?: string }) {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState<SearchResult[]>([]);
  const [open, setOpen] = useState(false);
  const boxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function onClickOutside(e: MouseEvent) {
      if (boxRef.current && !boxRef.current.contains(e.target as Node)) setOpen(false);
    }
    document.addEventListener("mousedown", onClickOutside);
    return () => document.removeEventListener("mousedown", onClickOutside);
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const t = setTimeout(() => {
      fetch(`/api/search?q=${encodeURIComponent(query)}`, { signal: controller.signal })
        .then((r) => r.json())
        .then((data) => setResults(data.results ?? []))
        .catch(() => {});
    }, 150);
    return () => {
      clearTimeout(t);
      controller.abort();
    };
  }, [query]);

  return (
    <div ref={boxRef} className="relative w-full max-w-xl">
      <div className="flex items-center gap-2 rounded-lg border border-ink-200 bg-white px-3 py-2">
        <Search size={16} className="text-ink-400" />
        <input
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setOpen(true);
          }}
          onFocus={() => setOpen(true)}
          placeholder={placeholder}
          className="focus-ring w-full border-none bg-transparent text-sm text-ink-800 outline-none placeholder:text-ink-400"
          aria-label="Search the platform"
        />
        {query && (
          <button
            type="button"
            aria-label="Clear search"
            onClick={() => {
              setQuery("");
              setResults([]);
            }}
          >
            <X size={14} className="text-ink-400" />
          </button>
        )}
      </div>

      {open && query.trim() && (
        <div className="absolute z-50 mt-1 max-h-96 w-full overflow-y-auto rounded-lg border border-ink-100 bg-white shadow-md">
          {results.length === 0 ? (
            <p className="px-4 py-3 text-sm text-ink-500">No results for &ldquo;{query}&rdquo;.</p>
          ) : (
            <ul className="divide-y divide-ink-50">
              {results.map((r) => (
                <li key={`${r.kind}-${r.slug}`}>
                  <Link
                    href={r.href}
                    onClick={() => setOpen(false)}
                    className="focus-ring block px-4 py-2.5 hover:bg-ink-50"
                  >
                    <span className="mb-0.5 block text-[11px] font-medium uppercase tracking-wide text-forest-700">
                      {r.kind}
                    </span>
                    <span className="block text-sm font-medium text-ink-900">{r.title}</span>
                    <span className="block truncate text-xs text-ink-500">{r.summary}</span>
                  </Link>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
