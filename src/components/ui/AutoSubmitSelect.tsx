"use client";

export function AutoSubmitSelect({
  name,
  defaultValue,
  options,
  label,
}: {
  name: string;
  defaultValue?: string;
  options: { label: string; value: string }[];
  label: string;
}) {
  return (
    <label className="flex flex-col gap-1 text-xs font-medium text-ink-500">
      {label}
      <select
        name={name}
        defaultValue={defaultValue ?? ""}
        onChange={(e) => e.currentTarget.form?.requestSubmit()}
        className="focus-ring rounded-lg border border-ink-200 bg-white px-2.5 py-1.5 text-sm text-ink-800"
      >
        <option value="">All</option>
        {options.map((o) => (
          <option key={o.value} value={o.value}>
            {o.label}
          </option>
        ))}
      </select>
    </label>
  );
}
