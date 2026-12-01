import { clsx } from "clsx";

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: "primary" | "secondary" | "ghost";
};

const VARIANTS = {
  primary: "bg-forest-700 text-white hover:bg-forest-800",
  secondary: "bg-white text-ink-800 border border-ink-200 hover:border-forest-400 hover:text-forest-800",
  ghost: "bg-transparent text-ink-700 hover:bg-ink-50",
};

export function Button({ variant = "primary", className, ...props }: ButtonProps) {
  return (
    <button
      className={clsx(
        "focus-ring inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition",
        VARIANTS[variant],
        className,
      )}
      {...props}
    />
  );
}
