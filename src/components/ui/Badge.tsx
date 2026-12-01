import { clsx } from "clsx";

const TONES = {
  neutral: "bg-ink-100 text-ink-700",
  forest: "bg-forest-100 text-forest-800",
  sage: "bg-sage-100 text-sage-800",
  sand: "bg-sand-200 text-ink-700",
  warning: "bg-amber-100 text-amber-800",
  danger: "bg-red-100 text-red-700",
};

export function Badge({
  children,
  tone = "neutral",
  className,
}: {
  children: React.ReactNode;
  tone?: keyof typeof TONES;
  className?: string;
}) {
  return (
    <span
      className={clsx(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        TONES[tone],
        className,
      )}
    >
      {children}
    </span>
  );
}
