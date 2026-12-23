import type { Metadata } from "next";
import {
  getProjectSettings,
  getPublicAreas,
  getPublicCategories,
  getPublicServices,
} from "@/features/public/queries";
import { OTHER_SERVICE_VALUE } from "@/lib/validations/request";
import { ServiceRequestForm } from "@/components/request/ServiceRequestForm";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "طلب خدمة",
  description: "املأ بيانات طلب الصيانة وراجعه قبل فتح WhatsApp في محافظة السويس.",
  alternates: {
    canonical: "/request",
  },
  openGraph: {
    url: "/request",
    title: "طلب خدمة | وفرنالك صنايعي",
    description: "املأ بيانات طلب الصيانة وراجعه قبل فتح WhatsApp في محافظة السويس.",
  },
};

interface RequestPageProps {
  searchParams: Promise<{
    category?: string;
    service?: string;
    reuse?: string;
  }>;
}

export default async function RequestPage({ searchParams }: RequestPageProps) {
  const [{ category, service, reuse }, categories, services, areas, settings] =
    await Promise.all([
      searchParams,
      getPublicCategories(),
      getPublicServices(),
      getPublicAreas(),
      getProjectSettings(),
    ]);

  const validCategoryId =
    category && categories.some((c) => c.id === category) ? category : "";

  const validServiceId =
    validCategoryId &&
    service &&
    (service === OTHER_SERVICE_VALUE ||
      services.some(
        (s) => s.id === service && s.category_id === validCategoryId
      ))
      ? service
      : "";

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text sm:text-3xl">تقديم طلب خدمة</h1>
        <p className="mt-2 text-sm text-muted sm:text-base">
          املأ البيانات التالية بدقة، ثم اضغط «عرض الطلب» للمراجعة قبل الإرسال عبر WhatsApp.
        </p>
      </div>

      <ServiceRequestForm
        categories={categories}
        services={services}
        areas={areas}
        settings={settings}
        initialCategoryId={validCategoryId}
        initialServiceId={validServiceId}
        reuseRequestId={reuse ?? ""}
      />
    </div>
  );
}
