export default function ServiceDetailLoading() {
  return (
    <div
      className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14"
      role="status"
      aria-live="polite"
      aria-label="جاري تحميل تفاصيل الخدمة"
    >
      <span className="sr-only">جاري تحميل تفاصيل الخدمة...</span>

      <div className="mb-6 h-4 w-36 animate-pulse rounded-md bg-surface-elevated" />

      <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <div className="flex items-start gap-4">
          <div className="h-16 w-16 shrink-0 animate-pulse rounded-2xl bg-surface-elevated" />
          <div className="flex-1 space-y-2.5">
            <div className="h-5 w-24 animate-pulse rounded-lg bg-surface-elevated" />
            <div className="h-8 w-64 max-w-full animate-pulse rounded-xl bg-surface-elevated" />
          </div>
        </div>

        <div className="mt-5 space-y-2">
          <div className="h-4 w-full animate-pulse rounded-md bg-surface-elevated" />
          <div className="h-4 w-5/6 animate-pulse rounded-md bg-surface-elevated" />
        </div>

        <div className="mt-8 border-t border-border pt-6">
          <div className="h-12 w-full animate-pulse rounded-xl bg-surface-elevated sm:w-48" />
        </div>
      </div>
    </div>
  );
}
