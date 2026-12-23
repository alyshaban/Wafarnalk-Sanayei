import Link from "next/link";
import { ArrowRight, LayoutGrid, Wrench } from "lucide-react";

export default function CategoryNotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-16 text-center sm:px-6">
      <div className="rounded-3xl border border-border bg-surface p-8 sm:p-10">
        <div className="mx-auto mb-4 inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-primary text-accent">
          <LayoutGrid className="h-6 w-6" aria-hidden="true" />
        </div>
        <h1 className="text-2xl font-bold text-text">هذا التصنيف غير متاح حالياً</h1>
        <p className="mt-2.5 text-sm leading-relaxed text-muted">
          ربما تم تعطيل هذا التصنيف أو تغيّر رابطه. يمكنك تصفح باقي التصنيفات النشطة أو تقديم طلب خدمة مباشرة.
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/categories"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-[#17231E] hover:bg-accent-light"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
            <span>كل التصنيفات</span>
          </Link>
          <Link
            href="/request"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-bg px-5 py-2.5 text-sm font-semibold text-text hover:border-secondary"
          >
            <Wrench className="h-4 w-4" aria-hidden="true" />
            <span>تقديم طلب</span>
          </Link>
        </div>
      </div>
    </div>
  );
}
