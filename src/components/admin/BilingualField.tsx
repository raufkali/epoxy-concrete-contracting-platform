"use client";

import type { LocalizedText } from "@/lib/data/types";

interface BilingualFieldProps {
  label: string;
  value: LocalizedText;
  onChange: (next: LocalizedText) => void;
  multiline?: boolean;
  rows?: number;
}

export function BilingualField({
  label,
  value,
  onChange,
  multiline = false,
  rows = 3,
}: BilingualFieldProps) {
  const inputClass =
    "w-full rounded-lg border border-slate-200 bg-white px-3 py-2 text-sm text-slate-900 focus:border-amber-600 focus:outline-none";

  return (
    <div className="space-y-2">
      <label className="block text-xs font-semibold uppercase tracking-wider text-slate-600">
        {label}
      </label>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
        <div>
          <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-1">
            English (LTR)
          </span>
          {multiline ? (
            <textarea
              rows={rows}
              value={value?.en || ""}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
              className={inputClass}
            />
          ) : (
            <input
              type="text"
              value={value?.en || ""}
              onChange={(e) => onChange({ ...value, en: e.target.value })}
              className={inputClass}
            />
          )}
        </div>

        <div>
          <span className="text-[10px] uppercase tracking-wider text-slate-400 block mb-1">
            Arabic (RTL)
          </span>
          {multiline ? (
            <textarea
              rows={rows}
              dir="rtl"
              value={value?.ar || ""}
              onChange={(e) => onChange({ ...value, ar: e.target.value })}
              className={inputClass}
            />
          ) : (
            <input
              type="text"
              dir="rtl"
              value={value?.ar || ""}
              onChange={(e) => onChange({ ...value, ar: e.target.value })}
              className={inputClass}
            />
          )}
        </div>
      </div>
    </div>
  );
}
