export default function CategoriesLoading() {
  return (
    <div
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14"
      role="status"
      aria-live="polite"
      aria-label="جاري تحميل التصنيفات"
    >
      <span className="sr-only">جاري تحميل التصنيفات...</span>

      <div className="mb-6 space-y-2">
        <div className="h-8 w-44 animate-pulse rounded-xl bg-surface-elevated" />
        <div className="h-4 w-72 max-w-full animate-pulse rounded-lg bg-surface-elevated" />
      </div>

      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4 lg:grid-cols-4">
        {Array.from({ length: 8 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-border bg-surface p-4"
          >
            <div className="flex items-center gap-2.5">
              <div className="h-10 w-10 shrink-0 animate-pulse rounded-xl bg-surface-elevated" />
              <div className="h-4 flex-1 animate-pulse rounded-md bg-surface-elevated" />
            </div>
            <div className="mt-3 h-3 w-4/5 animate-pulse rounded-md bg-surface-elevated" />
          </div>
        ))}
      </div>
    </div>
  );
}
