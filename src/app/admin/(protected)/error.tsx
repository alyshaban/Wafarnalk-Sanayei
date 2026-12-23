"use client";

import Link from "next/link";
import { AlertTriangle, RotateCcw } from "lucide-react";

interface AdminErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function AdminError({ reset }: AdminErrorProps) {
  return (
    <div className="mx-auto max-w-lg rounded-2xl border border-border bg-surface p-6 text-center sm:p-8">
      <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-red-500/15 text-red-400">
        <AlertTriangle className="h-6 w-6" aria-hidden="true" />
      </div>
      <h1 className="text-xl font-bold text-text">تعذّر تحميل هذه الصفحة</h1>
      <p className="mt-2 text-sm leading-relaxed text-muted">
        حدث خطأ أثناء تحميل بيانات لوحة التحكم. يرجى إعادة المحاولة.
      </p>
      <div className="mt-6 flex flex-col justify-center gap-2.5 sm:flex-row">
        <button
          type="button"
          onClick={() => reset()}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-2.5 text-sm font-bold text-[#17231E] hover:bg-accent-light"
        >
          <RotateCcw className="h-4 w-4" aria-hidden="true" />
          <span>إعادة المحاولة</span>
        </button>
        <Link
          href="/admin/dashboard"
          className="inline-flex items-center justify-center rounded-xl border border-border bg-bg px-5 py-2.5 text-sm font-semibold text-text hover:border-secondary"
        >
          العودة للوحة التحكم
        </Link>
      </div>
    </div>
  );
}
