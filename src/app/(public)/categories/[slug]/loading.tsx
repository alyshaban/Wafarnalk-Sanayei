export default function CategoryDetailLoading() {
  return (
    <div
      className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12"
      role="status"
      aria-live="polite"
      aria-label="جاري تحميل تفاصيل التصنيف"
    >
      <span className="sr-only">جاري تحميل تفاصيل التصنيف...</span>

      {/* Back link skeleton */}
      <div className="mb-5 flex items-center gap-1.5">
        <div className="h-4 w-4 animate-pulse rounded bg-surface-elevated" />
        <div className="h-4 w-32 animate-pulse rounded-md bg-surface-elevated" />
      </div>

      {/* Main category card */}
      <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
        {/* Category header */}
        <div className="flex items-center gap-3.5 border-b border-border pb-5">
          <div className="h-12 w-12 shrink-0 animate-pulse rounded-xl bg-surface-elevated" />
          <div className="min-w-0 flex-1 space-y-2">
            <div className="h-6 w-40 max-w-full animate-pulse rounded-lg bg-surface-elevated sm:h-7 sm:w-48" />
            <div className="h-3.5 w-64 max-w-full animate-pulse rounded-md bg-surface-elevated" />
          </div>
        </div>

        {/* Services selector skeleton */}
        <div className="mt-6">
          <div className="mb-3 h-4 w-48 max-w-full animate-pulse rounded-md bg-surface-elevated" />

          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="flex flex-col justify-between rounded-2xl border border-border bg-bg p-4"
              >
                <div className="flex items-start gap-3">
                  <div className="mt-1 h-4 w-4 shrink-0 animate-pulse rounded-full bg-surface-elevated" />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      <div className="h-7 w-7 shrink-0 animate-pulse rounded-lg bg-surface-elevated" />
                      <div className="h-4 w-2/3 animate-pulse rounded-md bg-surface-elevated" />
                    </div>
                    <div className="mt-2 space-y-1.5">
                      <div className="h-3 w-full animate-pulse rounded bg-surface-elevated" />
                      <div className="h-3 w-4/5 animate-pulse rounded bg-surface-elevated" />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* CTA button row */}
          <div className="mt-6 flex justify-end border-t border-border pt-5">
            <div className="h-12 w-full animate-pulse rounded-xl bg-surface-elevated sm:w-36" />
          </div>
        </div>
      </div>
    </div>
  );
}
