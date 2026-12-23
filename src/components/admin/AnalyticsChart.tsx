"use client";

import { useMemo, useState } from "react";

export interface DailyPoint {
  date: string;
  visits: number;
  whatsappClicks: number;
}

type RangeDays = 7 | 14 | 30;

const RANGE_OPTIONS: { value: RangeDays; label: string }[] = [
  { value: 7, label: "آخر 7 أيام" },
  { value: 14, label: "آخر 14 يوماً" },
  { value: 30, label: "آخر 30 يوماً" },
];

interface AnalyticsChartProps {
  data: DailyPoint[];
}

export function AnalyticsChart({ data }: AnalyticsChartProps) {
  const [range, setRange] = useState<RangeDays>(7);

  const filtered = useMemo(() => data.slice(-range), [data, range]);

  const { totalVisits, totalClicks, maxVal, hasAnyActivity, conversionRate } =
    useMemo(() => {
      let visitsSum = 0;
      let clicksSum = 0;
      let peak = 1;

      for (const point of filtered) {
        visitsSum += point.visits;
        clicksSum += point.whatsappClicks;
        if (point.visits > peak) peak = point.visits;
        if (point.whatsappClicks > peak) peak = point.whatsappClicks;
      }

      const rate =
        visitsSum > 0 ? Math.round((clicksSum / visitsSum) * 100) : 0;

      return {
        totalVisits: visitsSum,
        totalClicks: clicksSum,
        maxVal: peak,
        hasAnyActivity: visitsSum > 0 || clicksSum > 0,
        conversionRate: rate,
      };
    }, [filtered]);

  const activeRangeLabel =
    RANGE_OPTIONS.find((opt) => opt.value === range)?.label ?? "آخر 7 أيام";

  const showLabelEvery = range === 30 ? 5 : range === 14 ? 2 : 1;

  return (
    <section className="space-y-3 rounded-2xl border border-border bg-surface p-4 sm:p-5">
      {/* Header + Filter Buttons */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-base font-bold text-text">إحصائيات الفترة</h2>
          <p className="text-[11px] text-muted sm:text-xs">
            ملخص الزيارات وضغطات WhatsApp خلال {activeRangeLabel}
          </p>
        </div>

        <div
          role="tablist"
          aria-label="تحديد الفترة الزمنية"
          className="no-scrollbar flex max-w-full flex-nowrap items-center gap-1 overflow-x-auto rounded-xl border border-border bg-bg p-1"
        >
          {RANGE_OPTIONS.map((option) => {
            const isActive = option.value === range;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setRange(option.value)}
                className={`shrink-0 whitespace-nowrap rounded-lg px-2.5 py-1.5 text-[11px] font-semibold transition-colors sm:px-3 sm:text-xs ${
                  isActive
                    ? "bg-primary text-accent"
                    : "text-muted hover:text-text"
                }`}
              >
                {option.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Period Summary Cards (2 side-by-side on mobile) */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
        <div className="rounded-xl border border-border bg-bg p-3 sm:p-3.5">
          <p className="text-[11px] font-medium text-muted sm:text-xs">
            الزيارات ({activeRangeLabel})
          </p>
          <p className="mt-1 text-xl font-bold text-secondary sm:text-2xl">
            {totalVisits}
          </p>
        </div>

        <div className="rounded-xl border border-border bg-bg p-3 sm:p-3.5">
          <div className="flex flex-wrap items-center justify-between gap-1">
            <p className="text-[11px] font-medium text-muted sm:text-xs">
              ضغطات WhatsApp
            </p>
            <span className="rounded-md bg-accent/15 px-1.5 py-0.5 text-[10px] font-semibold text-accent">
              تحويل {conversionRate}%
            </span>
          </div>
          <p className="mt-1 text-xl font-bold text-accent sm:text-2xl">
            {totalClicks}
          </p>
        </div>
      </div>

      {/* Legend */}
      <div className="flex items-center justify-end gap-4 pt-1 text-[11px] text-muted sm:text-xs">
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-secondary" />
          الزيارات
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="h-2.5 w-2.5 rounded-sm bg-accent" />
          ضغطات WhatsApp
        </span>
      </div>

      {/* Chart */}
      {!hasAnyActivity ? (
        <div className="flex h-40 items-center justify-center rounded-xl border border-dashed border-border bg-bg/50 p-4 text-center text-xs text-muted">
          لا توجد زيارات أو ضغطات مسجلة خلال {activeRangeLabel} حتى الآن.
        </div>
      ) : (
        <div className="w-full overflow-x-auto pb-2">
          <div
            className={`flex h-44 items-end gap-1 pt-2 sm:h-48 sm:w-full sm:gap-1.5 ${
              range === 7
                ? "w-full"
                : range === 14
                  ? "w-[200%] sm:w-full"
                  : "w-[420%] sm:w-full"
            }`}
          >
            {filtered.map((point, index) => {
              const visitH = Math.round((point.visits / maxVal) * 100);
              const clickH = Math.round((point.whatsappClicks / maxVal) * 100);
              const showLabel =
                index % showLabelEvery === 0 || index === filtered.length - 1;

              return (
                <div
                  key={point.date}
                  className="flex min-w-0 flex-1 flex-col items-center gap-1.5"
                >
                  <div className="flex h-32 w-full items-end justify-center gap-0.5 sm:h-36 sm:gap-1">
                    <div
                      title={`${point.date} — زيارات: ${point.visits}`}
                      style={{
                        height: `${point.visits > 0 ? Math.max(visitH, 8) : 2}%`,
                      }}
                      className={`rounded-t bg-secondary transition-all ${
                        range === 30 ? "w-2 sm:w-2" : "w-2.5 sm:w-3"
                      }`}
                    />
                    <div
                      title={`${point.date} — WhatsApp: ${point.whatsappClicks}`}
                      style={{
                        height: `${
                          point.whatsappClicks > 0 ? Math.max(clickH, 8) : 2
                        }%`,
                      }}
                      className={`rounded-t bg-accent transition-all ${
                        range === 30 ? "w-2 sm:w-2" : "w-2.5 sm:w-3"
                      }`}
                    />
                  </div>
                  <span className="h-3.5 whitespace-nowrap text-[9px] text-muted sm:text-[10px]">
                    {showLabel ? point.date.slice(5) : ""}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </section>
  );
}
