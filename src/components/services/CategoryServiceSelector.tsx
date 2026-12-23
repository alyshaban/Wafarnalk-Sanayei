"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { ServiceIcon } from "@/components/ui/ServiceIcon";
import { OTHER_SERVICE_VALUE } from "@/lib/validations/request";
import type { PublicService } from "@/types/database";

interface CategoryServiceSelectorProps {
  categoryId: string;
  categoryName: string;
  services: PublicService[];
}

export function CategoryServiceSelector({
  categoryId,
  categoryName,
  services,
}: CategoryServiceSelectorProps) {
  const [selectedServiceId, setSelectedServiceId] = useState<string>(
    services[0]?.id ?? OTHER_SERVICE_VALUE
  );

  const requestHref = `/request?category=${categoryId}&service=${selectedServiceId}`;

  return (
    <div className="mt-6">
      <fieldset>
        <legend className="mb-3 text-sm font-semibold text-muted">
          اختر الخدمة المطلوبة في {categoryName}:
        </legend>

        <div className="grid gap-3 sm:grid-cols-2">
          {services.map((srv) => {
            const isSelected = selectedServiceId === srv.id;
            return (
              <div
                key={srv.id}
                className={`flex flex-col justify-between rounded-2xl border p-4 transition-colors ${
                  isSelected
                    ? "border-accent bg-primary/15"
                    : "border-border bg-bg hover:border-secondary"
                }`}
              >
                <label className="flex cursor-pointer items-start gap-3">
                  <input
                    type="radio"
                    name="category-service"
                    value={srv.id}
                    checked={isSelected}
                    onChange={() => setSelectedServiceId(srv.id)}
                    className="mt-1 h-4 w-4 shrink-0 accent-[#E8A838]"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-center gap-2">
                      {srv.image_url ? (
                        <div className="relative h-8 w-8 shrink-0 overflow-hidden rounded-lg border border-border bg-surface-elevated">
                          <Image
                            src={srv.image_url}
                            alt={srv.name}
                            fill
                            sizes="32px"
                            className="object-cover"
                          />
                        </div>
                      ) : (
                        <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/80 text-accent">
                          <ServiceIcon name={srv.icon} className="h-3.5 w-3.5" />
                        </span>
                      )}
                      <span className="text-sm font-bold text-text">{srv.name}</span>
                    </div>
                    {srv.description ? (
                      <p className="mt-1.5 text-xs leading-relaxed text-muted">
                        {srv.description}
                      </p>
                    ) : null}
                  </div>
                </label>

                <div className="mt-2.5 flex justify-end">
                  <Link
                    href={`/services/${srv.slug}`}
                    className="text-xs font-medium text-muted underline-offset-4 transition-colors hover:text-accent hover:underline"
                  >
                    عرض التفاصيل
                  </Link>
                </div>
              </div>
            );
          })}

          <label
            className={`flex cursor-pointer items-start gap-3 rounded-2xl border p-4 transition-colors ${
              selectedServiceId === OTHER_SERVICE_VALUE
                ? "border-accent bg-primary/15"
                : "border-border bg-bg hover:border-secondary"
            }`}
          >
            <input
              type="radio"
              name="category-service"
              value={OTHER_SERVICE_VALUE}
              checked={selectedServiceId === OTHER_SERVICE_VALUE}
              onChange={() => setSelectedServiceId(OTHER_SERVICE_VALUE)}
              className="mt-1 h-4 w-4 shrink-0 accent-[#E8A838]"
            />
            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/80 text-accent">
                  <ServiceIcon name="wrench" className="h-3.5 w-3.5" />
                </span>
                <span className="text-sm font-bold text-text">خدمة أخرى</span>
              </div>
              <p className="mt-1.5 text-xs leading-relaxed text-muted">
                لم تجد خدمتك؟ اختر هذا الخيار واكتب الخدمة المطلوبة في النموذج.
              </p>
            </div>
          </label>
        </div>
      </fieldset>

      <div className="mt-6 flex justify-end border-t border-border pt-5">
        <Link
          href={requestHref}
          className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-base font-bold text-[#17231E] transition-colors hover:bg-accent-light sm:w-auto"
        >
          <span>اطلب الخدمة</span>
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
        </Link>
      </div>
    </div>
  );
}
