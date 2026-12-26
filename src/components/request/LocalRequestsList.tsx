"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { RotateCcw, Trash2, Info } from "lucide-react";
import {
  deleteLocalRequest,
  loadLocalRequests,
  type LocalRequestRecord,
} from "@/features/requests/local-history";
import { PREFERRED_VISIT_PERIODS } from "@/lib/validations/request";

export function LocalRequestsList() {
  const [requests, setRequests] = useState<LocalRequestRecord[] | null>(null);

  useEffect(() => {
    const loaded = loadLocalRequests();
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setRequests(loaded);
  }, []);

  const handleDelete = (id: string) => {
    setRequests(deleteLocalRequest(id));
  };

  if (requests === null) {
    return (
      <div
        role="status"
        className="rounded-2xl border border-border bg-surface p-8 text-center text-sm text-muted"
      >
        جاري تحميل الطلبات المحفوظة...
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-start gap-2.5 rounded-2xl border border-border bg-surface p-4 text-xs leading-relaxed text-muted">
        <Info className="mt-0.5 h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
        <p>
          تُحفظ هذه الطلبات محلياً على جهازك فقط لمدة 30 يوماً. عند مسح بيانات المتصفح أو استخدام جهاز آخر فلن تظهر الطلبات السابقة.
        </p>
      </div>

      {requests.length === 0 ? (
        <div className="rounded-2xl border border-border bg-surface p-8 text-center">
          <p className="text-base font-semibold text-text">لا توجد طلبات محفوظة حالياً</p>
          <p className="mt-1.5 text-sm text-muted">
            عند تقديم أي طلب عبر المنصة ستجد نسخة منه هنا لمدة 30 يوماً.
          </p>
          <Link
            href="/request"
            className="mt-5 inline-flex rounded-xl bg-accent px-5 py-2.5 text-sm font-semibold text-[#17231E] hover:bg-accent-light"
          >
            تقديم طلب جديد
          </Link>
        </div>
      ) : (
        <div className="space-y-3">
          {requests.map((item) => {
            const formattedDate = new Date(item.createdAt).toLocaleDateString("ar-EG", {
              year: "numeric",
              month: "short",
              day: "numeric",
            });

            return (
              <article
                key={item.id}
                className="rounded-2xl border border-border bg-surface p-5"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <span className="inline-block rounded-lg bg-bg px-2.5 py-1 text-xs font-medium text-accent">
                      {item.categoryNameSnapshot}
                    </span>
                    <h2 className="mt-2 text-lg font-bold text-text">
                      {item.serviceNameSnapshot}
                    </h2>
                    <p className="mt-1 text-xs text-muted">
                      بتاريخ: {formattedDate} • المنطقة: {item.areaNameSnapshot}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <Link
                      href={`/request?reuse=${item.id}`}
                      className="inline-flex items-center gap-1.5 rounded-xl bg-primary px-3.5 py-2 text-xs font-semibold text-[#F5F7F5] hover:bg-secondary"
                    >
                      <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>إعادة الاستخدام</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => handleDelete(item.id)}
                      aria-label="حذف الطلب"
                      className="inline-flex items-center justify-center rounded-xl border border-border bg-bg p-2 text-muted transition-colors hover:border-red-500/60 hover:text-red-400"
                    >
                      <Trash2 className="h-4 w-4" aria-hidden="true" />
                    </button>
                  </div>
                </div>

                <p className="mt-3 text-sm text-text/90">{item.problemDescription}</p>
                <p className="mt-2 text-xs text-muted">
                  العنوان: {item.detailedAddress}
                </p>
                {item.preferredVisitPeriod ? (
                  <p className="mt-2 text-xs text-muted">
                    الفترة المفضلة: {PREFERRED_VISIT_PERIODS[item.preferredVisitPeriod]}
                  </p>
                ) : null}
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
