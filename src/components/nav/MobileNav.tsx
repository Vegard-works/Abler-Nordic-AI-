"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X, Leaf } from "lucide-react";
import { NAV_GROUPS } from "./nav-items";

export function MobileNav() {
  const [open, setOpen] = useState(false);

  return (
    <div className="flex items-center justify-between border-b border-ink-100 bg-white px-4 py-3 md:hidden">
      <Link href="/" className="flex items-center gap-2">
        <span className="flex h-7 w-7 items-center justify-center rounded-md bg-forest-700 text-white">
          <Leaf size={15} />
        </span>
        <span className="text-sm font-semibold text-ink-900">Abler AI Hub</span>
      </Link>
      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        onClick={() => setOpen((o) => !o)}
        className="focus-ring rounded-md p-2 text-ink-700"
      >
        {open ? <X size={20} /> : <Menu size={20} />}
      </button>

      {open && (
        <div className="absolute left-0 right-0 top-[53px] z-40 max-h-[calc(100vh-53px)] overflow-y-auto border-b border-ink-100 bg-white px-4 py-3 shadow-md">
          {NAV_GROUPS.map((group) => (
            <div key={group.label} className="mb-3 last:mb-0">
              <p className="mb-1 px-3 text-[11px] font-semibold uppercase tracking-wide text-ink-400">
                {group.label}
              </p>
              <nav className="grid grid-cols-2 gap-1">
                {group.items.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpen(false)}
                    className="focus-ring rounded-lg px-3 py-2 text-sm font-medium text-ink-700 hover:bg-ink-50"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
