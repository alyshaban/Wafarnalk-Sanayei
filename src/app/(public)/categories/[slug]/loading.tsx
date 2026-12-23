export default function CategoryDetailLoading() {
  return (
    <div
      className="mx-auto max-w-4xl px-4 py-8 sm:px-6 sm:py-12"
      role="status"
      aria-live="polite"
      aria-label="جاري تحميل تفاصيل التصنيف"
    >
      <span className="sr-only">جاري تحميل تفاصيل التصنيف...</span>

      <div className="mb-5 h-4 w-36 animate-pulse rounded-md bg-surface-elevated" />

      <div className="rounded-2xl border border-border bg-surface p-5 sm:p-7">
        <div className="flex items-center gap-3.5 border-b border-border pb-5">
          <div className="h-12 w-12 shrink-0 animate-pulse rounded-xl bg-surface-elevated" />
          <div className="flex-1 space-y-2">
            <div className="h-6 w-44 animate-pulse rounded-lg bg-surface-elevated" />
            <div className="h-4 w-72 max-w-full animate-pulse rounded-md bg-surface-elevated" />
          </div>
        </div>

        <div className="mt-6 space-y-3">
          <div className="h-4 w-52 animate-pulse rounded-md bg-surface-elevated" />
          <div className="grid gap-3 sm:grid-cols-2">
            {Array.from({ length: 4 }).map((_, idx) => (
              <div
                key={idx}
                className="h-24 animate-pulse rounded-2xl border border-border bg-bg p-4"
              />
            ))}
          </div>
          <div className="mt-6 flex justify-end border-t border-border pt-5">
            <div className="h-12 w-full animate-pulse rounded-xl bg-surface-elevated sm:w-40" />
          </div>
        </div>
      </div>
    </div>
  );
}
