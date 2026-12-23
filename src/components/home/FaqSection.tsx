import { FaqAccordion } from "@/components/home/FaqAccordion";
import type { PublicFaq } from "@/types/database";

interface FaqSectionProps {
  faqs: PublicFaq[];
}

export function FaqSection({ faqs }: FaqSectionProps) {
  if (faqs.length === 0) return null;

  return (
    <section id="faq" className="border-b border-border bg-bg py-12 sm:py-16">
      <div className="mx-auto max-w-3xl px-4 sm:px-6">
        <div className="mb-8 text-center">
          <h2 className="text-2xl font-bold text-text sm:text-3xl">الأسئلة الشائعة</h2>
          <p className="mt-2 text-sm text-muted sm:text-base">
            إجابات سريعة على أكثر الاستفسارات تداولاً
          </p>
        </div>
        <FaqAccordion faqs={faqs} />
      </div>
    </section>
  );
}
