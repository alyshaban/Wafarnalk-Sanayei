import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight } from "lucide-react";
import {
  getProjectSettings,
  getPublicCategories,
  getPublicServices,
} from "@/features/public/queries";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { JsonLd } from "@/components/seo/JsonLd";
import { SITE_URL } from "@/lib/config/site";

export const revalidate = 60;

interface ServiceDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ServiceDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const services = await getPublicServices();
  const service = services.find((s) => s.slug === slug);

  if (!service) {
    return {
      title: "الخدمة غير موجودة",
      robots: { index: false, follow: false },
    };
  }

  const description =
    service.description ?? `اطلب خدمة ${service.name} في محافظة السويس.`;
  const canonicalPath = `/services/${service.slug}`;

  return {
    title: service.name,
    description,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      url: canonicalPath,
      title: `${service.name} | وفرنالك صنايعي`,
      description,
    },
  };
}

export default async function ServiceDetailPage({
  params,
}: ServiceDetailPageProps) {
  const { slug } = await params;
  const [services, categories, settings] = await Promise.all([
    getPublicServices(),
    getPublicCategories(),
    getProjectSettings(),
  ]);

  const service = services.find((s) => s.slug === slug);
  if (!service) {
    notFound();
  }

  const category = categories.find((c) => c.id === service.category_id);

  const serviceSchema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.name,
    description:
      service.description ??
      `خدمة ${service.name} داخل محافظة السويس عبر ${settings.project_name}.`,
    url: `${SITE_URL}/services/${service.slug}`,
    areaServed: {
      "@type": "AdministrativeArea",
      name: "محافظة السويس، مصر",
    },
    provider: {
      "@type": "LocalBusiness",
      name: settings.project_name,
      url: SITE_URL,
    },
    ...(category ? { serviceType: category.name } : {}),
  };

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6 sm:py-14">
      <JsonLd data={serviceSchema} />
      <Link
        href={category ? `/categories/${category.slug}` : "/categories"}
        className="mb-6 inline-flex items-center gap-1.5 text-sm font-medium text-muted hover:text-text"
      >
        <ArrowRight className="h-4 w-4" aria-hidden="true" />
        <span>{category ? `العودة إلى ${category.name}` : "العودة إلى التصنيفات"}</span>
      </Link>

      <div className="rounded-2xl border border-border bg-surface p-6 sm:p-8">
        <div className="flex items-start gap-4">
          {service.image_url ? (
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-2xl border border-border">
              <Image
                src={service.image_url}
                alt={service.name}
                fill
                sizes="64px"
                className="object-cover"
              />
            </div>
          ) : (
            <div className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-primary text-accent">
              <ServiceIcon name={service.icon} className="h-8 w-8" />
            </div>
          )}

          <div>
            {category ? (
              <span className="inline-block rounded-lg bg-bg px-2.5 py-1 text-xs font-medium text-muted">
                {category.name}
              </span>
            ) : null}
            <h1 className="mt-2 text-2xl font-bold text-text sm:text-3xl">
              {service.name}
            </h1>
          </div>
        </div>

        <p className="mt-5 text-base leading-relaxed text-muted">
          {service.description ??
            "خدمة صيانة متاحة داخل محافظة السويس. يمكنك تعبئة بياناتك وإرسال الطلب مباشرة عبر WhatsApp."}
        </p>

        <div className="mt-8 border-t border-border pt-6">
          <Link
            href={`/request?category=${service.category_id}&service=${service.id}`}
            className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3.5 text-base font-semibold text-[#17231E] transition-colors hover:bg-accent-light sm:w-auto"
          >
            <span>اطلب هذه الخدمة الآن</span>
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}
