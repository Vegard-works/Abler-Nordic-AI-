"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { clsx } from "clsx";
import { Leaf, Settings } from "lucide-react";
import { NAV_GROUPS } from "./nav-items";

export function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col overflow-y-auto border-r border-ink-100 bg-white px-4 py-5 md:flex">
      <Link href="/" className="focus-ring mb-6 flex items-center gap-2 rounded-lg px-2 py-1">
        <span className="flex h-8 w-8 items-center justify-center rounded-lg bg-forest-700 text-white">
          <Leaf size={18} />
        </span>
        <span>
          <span className="block text-sm font-semibold leading-tight text-ink-900">Abler AI Hub</span>
          <span className="block text-[11px] leading-tight text-ink-500">Abler Nordic</span>
        </span>
      </Link>

      <nav className="flex-1 space-y-4 overflow-y-auto">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            <p className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-wide text-ink-400">
              {group.label}
            </p>
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const active = item.href === "/" ? pathname === "/" : pathname?.startsWith(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={clsx(
                      "focus-ring flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium transition",
                      active ? "bg-forest-50 text-forest-800" : "text-ink-600 hover:bg-ink-50 hover:text-ink-900",
                    )}
                  >
                    <Icon size={16} />
                    {item.label}
                  </Link>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <Link
        href="/admin"
        className="focus-ring mt-4 flex items-center gap-2.5 rounded-lg px-3 py-2 text-sm font-medium text-ink-500 hover:bg-ink-50 hover:text-ink-800"
      >
        <Settings size={16} />
        Admin
      </Link>
    </aside>
  );
}
