import { Suspense } from "react";
import type { Metadata } from "next";
import {
  getProjectSettings,
  getPublicAreas,
  getPublicCategories,
  getPublicServices,
} from "@/features/public/queries";
import { ServiceRequestForm } from "@/components/request/ServiceRequestForm";

export const revalidate = 3600;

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

function FormFallback() {
  return (
    <div
      role="status"
      aria-label="جاري تجهيز نموذج الطلب"
      className="h-96 animate-pulse rounded-2xl border border-border bg-surface"
    />
  );
}

export default async function RequestPage() {
  const [categories, services, areas, settings] = await Promise.all([
    getPublicCategories(),
    getPublicServices(),
    getPublicAreas(),
    getProjectSettings(),
  ]);

  // Send only the minimal fields required by the form (payload normalization)
  const minimalCategories = categories.map(({ id, name }) => ({ id, name }));
  const minimalServices = services.map(({ id, category_id, name }) => ({
    id,
    category_id,
    name,
  }));
  const minimalAreas = areas.map(({ id, name }) => ({ id, name }));
  const minimalSettings = {
    project_name: settings.project_name,
    whatsapp_number: settings.whatsapp_number,
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <div className="mb-6">
        <h1 className="text-2xl font-bold text-text sm:text-3xl">تقديم طلب خدمة</h1>
        <p className="mt-2 text-sm text-muted sm:text-base">
          املأ البيانات التالية بدقة، ثم اضغط «عرض الطلب» للمراجعة قبل الإرسال عبر WhatsApp.
        </p>
      </div>

      <Suspense fallback={<FormFallback />}>
        <ServiceRequestForm
          categories={minimalCategories}
          services={minimalServices}
          areas={minimalAreas}
          settings={minimalSettings}
        />
      </Suspense>
    </div>
  );
}
