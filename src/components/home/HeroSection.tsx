import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, ShieldCheck } from "lucide-react";
import { LOGO_ASSET_SRC } from "@/components/layout/Logo";

interface HeroSectionProps {
  projectName: string;
}

export function HeroSection({ projectName }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-bg py-10 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-4 flex justify-center">
            <Image
              src={LOGO_ASSET_SRC}
              alt={`شعار ${projectName}`}
              width={128}
              height={128}
              sizes="(min-width: 640px) 128px, 104px"
              priority
              className="h-[104px] w-[104px] object-contain sm:h-32 sm:w-32"
            />
          </div>

          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>خدمات الصيانة والإصلاح في محافظة السويس</span>
          </div>

          <h1 className="text-3xl font-bold leading-tight text-text sm:text-5xl sm:leading-tight">
            صنايعي شاطر لبيتك في السويس، بخطوات واضحة ومباشرة
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            في {projectName} تقدر تتصفح خدمات الكهرباء والسباكة والتكييف والنجارة، وتجهز طلبك كامل في دقائق وتبعته مباشرة على WhatsApp بدون تسجيل حساب.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link
              href="/request"
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-base font-semibold text-[#17231E] transition-colors hover:bg-accent-light sm:w-auto"
            >
              <span>اطلب خدمة الآن</span>
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              href="#categories"
              className="inline-flex w-full items-center justify-center rounded-xl border border-border bg-surface px-6 py-3.5 text-base font-semibold text-text transition-colors hover:border-secondary sm:w-auto"
            >
              تصفح التصنيفات
            </Link>
          </div>

          <div className="mt-6 flex items-center justify-center gap-2 text-xs text-muted">
            <ShieldCheck className="h-4 w-4 text-secondary" aria-hidden="true" />
            <span>بدون تسجيل دخول • بدون تعقيد • حفظ محلي لآخر طلباتك على جهازك</span>
          </div>
        </div>
      </div>
    </section>
  );
}
