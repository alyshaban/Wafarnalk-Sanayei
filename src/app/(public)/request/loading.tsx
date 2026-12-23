export default function RequestLoading() {
  return (
    <div
      className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14"
      role="status"
      aria-live="polite"
      aria-label="جاري تحميل نموذج الطلب"
    >
      <span className="sr-only">جاري تحميل نموذج الطلب...</span>

      <div className="mb-6 space-y-2">
        <div className="h-8 w-48 animate-pulse rounded-xl bg-surface-elevated" />
        <div className="h-4 w-80 max-w-full animate-pulse rounded-lg bg-surface-elevated" />
      </div>

      <div className="rounded-2xl border border-border bg-surface p-5 sm:p-8">
        <div className="grid gap-5 sm:grid-cols-2">
          {Array.from({ length: 4 }).map((_, idx) => (
            <div key={idx} className="space-y-2">
              <div className="h-4 w-24 animate-pulse rounded-md bg-surface-elevated" />
              <div className="h-11 w-full animate-pulse rounded-xl bg-surface-elevated" />
            </div>
          ))}
          <div className="space-y-2 sm:col-span-2">
            <div className="h-4 w-28 animate-pulse rounded-md bg-surface-elevated" />
            <div className="h-24 w-full animate-pulse rounded-xl bg-surface-elevated" />
          </div>
          <div className="space-y-2">
            <div className="h-4 w-20 animate-pulse rounded-md bg-surface-elevated" />
            <div className="h-11 w-full animate-pulse rounded-xl bg-surface-elevated" />
          </div>
          <div className="space-y-2 sm:col-span-2">
            <div className="h-4 w-32 animate-pulse rounded-md bg-surface-elevated" />
            <div className="h-11 w-full animate-pulse rounded-xl bg-surface-elevated" />
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-between">
          <div className="h-11 w-full animate-pulse rounded-xl bg-surface-elevated sm:w-36" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-surface-elevated sm:w-56" />
        </div>
      </div>
    </div>
  );
}
