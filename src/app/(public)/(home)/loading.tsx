export default function PublicLoading() {
  return (
    <div
      className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14"
      role="status"
      aria-live="polite"
      aria-label="جاري تحميل الصفحة"
    >
      <span className="sr-only">جاري تحميل المحتوى...</span>

      <div className="mx-auto flex max-w-2xl flex-col items-center gap-4 text-center">
        <div className="h-24 w-24 animate-pulse rounded-full bg-surface-elevated" />
        <div className="h-6 w-52 animate-pulse rounded-full bg-surface-elevated" />
        <div className="h-10 w-full max-w-lg animate-pulse rounded-xl bg-surface-elevated" />
        <div className="h-5 w-full max-w-md animate-pulse rounded-lg bg-surface-elevated" />
        <div className="mt-2 flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row">
          <div className="h-12 w-full animate-pulse rounded-xl bg-surface-elevated sm:w-40" />
          <div className="h-12 w-full animate-pulse rounded-xl bg-surface-elevated sm:w-40" />
        </div>
      </div>

      <div className="mt-12 grid grid-cols-2 gap-3 sm:grid-cols-3 sm:gap-4">
        {Array.from({ length: 6 }).map((_, idx) => (
          <div
            key={idx}
            className="h-24 animate-pulse rounded-2xl border border-border bg-surface p-4"
          />
        ))}
      </div>
    </div>
  );
}
