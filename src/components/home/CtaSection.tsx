import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export function CtaSection() {
  return (
    <section className="py-12 sm:py-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        <div className="rounded-3xl border border-border bg-primary p-8 text-center text-[#F5F7F5] sm:p-12">
          <h2 className="text-2xl font-bold sm:text-3xl">هل لديك عطل أو صيانة عاجلة؟</h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-[#A9B9B1] sm:text-base">
            ابدأ الآن باختيار الخدمة المطلوبة واملأ بياناتك في أقل من دقيقة، ثم راجع الطلب وأرسله عبر WhatsApp.
          </p>
          <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/request"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-base font-semibold text-[#17231E] transition-colors hover:bg-accent-light sm:w-auto"
            >
              <span>ابدأ طلب الخدمة</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="/categories"
              className="inline-flex w-full items-center justify-center rounded-xl border border-[#254238] bg-[#102820] px-6 py-3 text-base font-medium text-[#F5F7F5] transition-colors hover:border-accent/60 sm:w-auto"
            >
              استعراض كل الخدمات
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
