import Link from "next/link";
import Image from "next/image";
import { ArrowLeft, Flame } from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import type { PublicCategory, PublicService } from "@/types/database";

interface FeaturedServicesSectionProps {
  services: PublicService[];
  categories: PublicCategory[];
}

export function FeaturedServicesSection({
  services,
  categories,
}: FeaturedServicesSectionProps) {
  const categoryNameMap = new Map<string, string>();
  for (const cat of categories) {
    categoryNameMap.set(cat.id, cat.name);
  }

  const featured = services
    .filter((s) => s.is_featured)
    .sort((a, b) => a.sort_order - b.sort_order);

  const hasFeatured = featured.length > 0;
  const visibleServices = (hasFeatured ? featured : services).slice(0, 4);

  if (visibleServices.length === 0) return null;

  return (
    <section className="border-b border-border bg-surface/40 py-10 sm:py-14">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-3">
          <div>
            {hasFeatured ? (
              <div className="mb-1.5 inline-flex items-center gap-1.5 text-xs font-semibold text-accent">
                <Flame className="h-3.5 w-3.5 fill-accent" aria-hidden="true" />
                <span>الأكثر طلباً</span>
              </div>
            ) : null}
            <h2 className="text-xl font-bold text-text sm:text-2xl">
              خدمات سريعة للأعطال الشائعة
            </h2>
            <p className="mt-1 text-xs text-muted sm:text-sm">
              اضغط على الخدمة لعرض التفاصيل أو انتقل مباشرة إلى نموذج الطلب
            </p>
          </div>
        </div>

        <div className="flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:grid sm:grid-cols-2 sm:gap-4 sm:overflow-visible sm:pb-0 lg:grid-cols-4">
          {visibleServices.map((service) => {
            const categoryName = categoryNameMap.get(service.category_id) ?? "";

            return (
              <div
                key={service.id}
                className="flex w-[68%] min-w-[215px] shrink-0 snap-start flex-col justify-between rounded-2xl border border-border bg-surface p-3.5 transition-colors hover:border-secondary sm:w-auto sm:min-w-0 sm:p-4"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={`/services/${service.slug}`}
                      aria-label={`تفاصيل ${service.name}`}
                      className="shrink-0 rounded-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                    >
                      {service.image_url ? (
                        <div className="relative h-9 w-9 overflow-hidden rounded-xl border border-border bg-surface-elevated sm:h-10 sm:w-10">
                          <Image
                            src={service.image_url}
                            alt={service.name}
                            fill
                            sizes="40px"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-primary text-accent sm:h-10 sm:w-10">
                          <ServiceIcon name={service.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
                        </div>
                      )}
                    </Link>

                    {categoryName ? (
                      <span className="rounded-lg border border-border bg-bg px-2 py-0.5 text-[11px] font-medium text-muted">
                        {categoryName}
                      </span>
                    ) : null}
                  </div>

                  <h3 className="mt-3 truncate text-sm font-bold text-text sm:text-base">
                    <Link
                      href={`/services/${service.slug}`}
                      className="transition-colors hover:text-accent"
                    >
                      {service.name}
                    </Link>
                  </h3>

                  {service.description ? (
                    <p className="mt-1 truncate text-xs text-muted">
                      {service.description}
                    </p>
                  ) : null}
                </div>

                <div className="mt-3.5 border-t border-border pt-3">
                  <Link
                    href={`/request?category=${service.category_id}&service=${service.id}`}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-xl bg-primary px-3 py-2 text-xs font-semibold text-[#F5F7F5] transition-colors hover:bg-secondary sm:text-sm"
                  >
                    <span>اطلب الآن</span>
                    <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
