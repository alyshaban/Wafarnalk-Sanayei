export default function AdminLoading() {
  return (
    <div
      className="space-y-5"
      role="status"
      aria-live="polite"
      aria-label="جاري تحميل لوحة التحكم"
    >
      <span className="sr-only">جاري تحميل المحتوى...</span>
      <div className="space-y-2">
        <div className="h-7 w-44 animate-pulse rounded-xl bg-surface-elevated" />
        <div className="h-4 w-72 max-w-full animate-pulse rounded-lg bg-surface-elevated" />
      </div>

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-20 animate-pulse rounded-xl border border-border bg-surface p-3"
          />
        ))}
      </div>

      <div className="h-72 animate-pulse rounded-2xl border border-border bg-surface" />
    </div>
  );
}
