import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, MapPin, ShieldCheck } from "lucide-react";
import { LOGO_ASSET_SRC } from "@/components/layout/Logo";

interface HeroSectionProps {
  projectName: string;
}

export function HeroSection({ projectName }: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b border-border bg-bg pt-6 pb-10 sm:pt-10 sm:pb-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mx-auto max-w-3xl text-center">
          <div className="mb-1 inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted sm:mb-2">
            <MapPin className="h-3.5 w-3.5 text-accent" aria-hidden="true" />
            <span>خدمات الصيانة والإصلاح في محافظة السويس</span>
          </div>

          <div className="mb-2 flex justify-center sm:mb-3">
            <Image
              src={LOGO_ASSET_SRC}
              alt={`شعار ${projectName}`}
              width={240}
              height={240}
              sizes="(min-width: 1024px) 240px, (min-width: 640px) 208px, 168px"
              priority
              className="h-42 w-42 object-contain sm:h-52 sm:w-52 lg:h-60 lg:w-60"
            />
          </div>

          <h1 className="text-3xl font-bold leading-tight text-text sm:text-5xl sm:leading-tight">
            صنايعي شاطر لبيتك في السويس، بخطوات واضحة ومباشرة
          </h1>

          <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {projectName} هي منصة متكاملة لخدمات المنازل والتشطيبات والصيانة، بنجمع لك نخبة من الفنيين والصنايعية المتخصصين في مختلف المجالات </p>

          <div className="mt-7 flex flex-col items-center justify-center gap-3 sm:mt-8 sm:flex-row">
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
