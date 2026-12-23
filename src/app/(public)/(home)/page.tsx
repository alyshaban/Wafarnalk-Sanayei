import {
  getProjectSettings,
  getPublicCategories,
  getPublicFaqs,
  getPublicServices,
} from "@/features/public/queries";
import { HeroSection } from "@/components/home/HeroSection";
import { CategoriesSection } from "@/components/home/CategoriesSection";
import { FeaturedServicesSection } from "@/components/home/FeaturedServicesSection";
import { HowItWorksSection } from "@/components/home/HowItWorksSection";
import { WhyChooseUsSection } from "@/components/home/WhyChooseUsSection";
import { AboutSection } from "@/components/home/AboutSection";
import { FaqSection } from "@/components/home/FaqSection";
import { CtaSection } from "@/components/home/CtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_DESCRIPTION, SITE_URL } from "@/lib/config/site";

export const revalidate = 3600;

export default async function HomePage() {
  const [settings, categories, services, faqs] = await Promise.all([
    getProjectSettings(),
    getPublicCategories(),
    getPublicServices(),
    getPublicFaqs(),
  ]);

  const sameAs = Object.values(settings.social_links ?? {}).filter(
    (link) => typeof link === "string" && (link.startsWith("http://") || link.startsWith("https://"))
  );

  const localBusinessSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: settings.project_name,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "محافظة السويس، مصر",
    },
    ...(settings.whatsapp_number ? { telephone: `+${settings.whatsapp_number.replace(/[^\d]/g, "")}` } : {}),
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };

  const faqSchema: Record<string, unknown> | null =
    faqs.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "FAQPage",
          mainEntity: faqs.map((faq) => ({
            "@type": "Question",
            name: faq.question,
            acceptedAnswer: {
              "@type": "Answer",
              text: faq.answer,
            },
          })),
        }
      : null;

  return (
    <>
      <JsonLd data={localBusinessSchema} />
      {faqSchema ? <JsonLd data={faqSchema} /> : null}
      <HeroSection projectName={settings.project_name} />
      <CategoriesSection categories={categories} />
      <FeaturedServicesSection services={services} categories={categories} />
      <HowItWorksSection />
      <WhyChooseUsSection />
      <AboutSection />
      <FaqSection faqs={faqs} />
      <CtaSection />
    </>
  );
}
