"use client";

import Image from "next/image";
import Link from "next/link";
import { AlertTriangle, Home, RotateCcw } from "lucide-react";
import { LOGO_ASSET_SRC } from "@/components/layout/Logo";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <main className="flex min-h-[70vh] flex-col items-center justify-center bg-bg px-4 py-16 text-center text-text">
      <div className="w-full max-w-lg rounded-3xl border border-border bg-surface p-8 sm:p-10">
        <div className="mb-4 flex justify-center">
          <Image
            src={LOGO_ASSET_SRC}
            alt="وفرنالك صنايعي"
            width={80}
            height={80}
            sizes="80px"
            className="h-20 w-20 object-contain"
          />
        </div>

        <div className="mx-auto mb-3 inline-flex h-11 w-11 items-center justify-center rounded-2xl bg-red-500/15 text-red-400">
          <AlertTriangle className="h-6 w-6" aria-hidden="true" />
        </div>

        <h1 className="text-2xl font-bold text-text sm:text-3xl">
          حدث خطأ غير متوقع
        </h1>

        <p className="mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-muted sm:text-base">
          تعذّر تحميل هذه الصفحة حالياً. يمكنك إعادة المحاولة الآن أو العودة إلى الصفحة الرئيسية.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <button
            type="button"
            onClick={() => reset()}
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-[#17231E] transition-colors hover:bg-accent-light"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>إعادة المحاولة</span>
          </button>
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-bg px-5 py-3 text-sm font-semibold text-text transition-colors hover:border-secondary"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>العودة للرئيسية</span>
          </Link>
        </div>
      </div>
    </main>
  );
}
