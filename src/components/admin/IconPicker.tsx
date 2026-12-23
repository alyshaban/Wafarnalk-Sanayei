"use client";

import { memo } from "react";
import { ServiceIcon, TRADE_ICONS } from "@/components/ui/ServiceIcon";

interface IconPickerProps {
  value: string;
  onChange: (iconKey: string) => void;
  name?: string;
}

export const IconPicker = memo(function IconPicker({
  value,
  onChange,
  name = "icon",
}: IconPickerProps) {
  return (
    <div>
      <input type="hidden" name={name} value={value} />
      <label className="mb-2 block text-xs font-semibold text-text">
        اختر الأيقونة المناسبة
      </label>
      <div className="grid max-h-48 grid-cols-4 gap-2 overflow-y-auto rounded-xl border border-border bg-bg p-2.5 sm:grid-cols-5">
        {TRADE_ICONS.map((item) => {
          const isSelected = value === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => onChange(item.key)}
              title={item.label}
              className={`flex flex-col items-center justify-center gap-1 rounded-xl border p-2 text-center transition-colors ${
                isSelected
                  ? "border-accent bg-primary/25 text-accent"
                  : "border-border bg-surface text-muted hover:border-secondary hover:text-text"
              }`}
            >
              <ServiceIcon name={item.key} className="h-4 w-4 shrink-0" />
              <span className="w-full truncate text-[10px] font-medium">
                {item.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
});
