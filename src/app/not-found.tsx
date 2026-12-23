import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Home, LayoutGrid, Wrench } from "lucide-react";
import { LOGO_ASSET_SRC } from "@/components/layout/Logo";

export default function NotFound() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-bg px-4 py-16 text-center text-text">
      <div className="w-full max-w-lg rounded-3xl border border-border bg-surface p-8 sm:p-10">
        <div className="mb-5 flex justify-center">
          <Image
            src={LOGO_ASSET_SRC}
            alt="وفرنالك صنايعي"
            width={96}
            height={96}
            sizes="96px"
            className="h-24 w-24 object-contain"
          />
        </div>

        <p className="text-5xl font-bold tracking-tight text-accent sm:text-6xl">
          404
        </p>

        <h1 className="mt-3 text-2xl font-bold text-text sm:text-3xl">
          الصفحة غير موجودة
        </h1>

        <p className="mx-auto mt-2.5 max-w-sm text-sm leading-relaxed text-muted sm:text-base">
          الرابط الذي حاولت فتحه غير موجود أو تم نقله. يمكنك العودة إلى الصفحة الرئيسية أو اختيار الخدمة التي تحتاجها.
        </p>

        <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-5 py-3 text-sm font-bold text-[#17231E] transition-colors hover:bg-accent-light"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>العودة للرئيسية</span>
          </Link>
          <Link
            href="/request"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-[#F5F7F5] transition-colors hover:bg-secondary"
          >
            <Wrench className="h-4 w-4" aria-hidden="true" />
            <span>اطلب خدمة</span>
          </Link>
        </div>

        <div className="mt-5 border-t border-border pt-4">
          <Link
            href="/categories"
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            <LayoutGrid className="h-4 w-4" aria-hidden="true" />
            <span>تصفح جميع التصنيفات</span>
            <ArrowRight className="h-3.5 w-3.5 rotate-180" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
