import { clsx } from "clsx";
import Link from "next/link";

export function Card({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <div className={clsx("rounded-xl border border-ink-100 bg-white p-5 shadow-card", className)}>
      {children}
    </div>
  );
}

export function LinkCard({
  href,
  children,
  className,
}: {
  href: string;
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={clsx(
        "focus-ring block rounded-xl border border-ink-100 bg-white p-5 shadow-card transition hover:-translate-y-0.5 hover:border-forest-300 hover:shadow-md",
        className,
      )}
    >
      {children}
    </Link>
  );
}
