"use client";

import { memo, useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { useForm, useWatch, type Control } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ExternalLink, Eye, EyeOff, MessageCircle } from "lucide-react";
import {
  MAX_CUSTOM_AREA_LENGTH,
  MAX_CUSTOM_SERVICE_LENGTH,
  MAX_DETAILED_ADDRESS_LENGTH,
  MAX_PROBLEM_DESCRIPTION_LENGTH,
  OTHER_AREA_VALUE,
  OTHER_SERVICE_VALUE,
  PREFERRED_VISIT_PERIODS,
  serviceRequestSchema,
  type ServiceRequestInput,
} from "@/lib/validations/request";
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
  resolveDisplayNames,
} from "@/lib/whatsapp/message-builder";
import {
  loadLocalRequests,
  saveLocalRequest,
} from "@/features/requests/local-history";
import { trackAnalyticsEvent } from "@/features/analytics/client-tracker";
import { RequestPreview } from "@/components/request/RequestPreview";

export interface RequestCategoryOption {
  id: string;
  name: string;
}

export interface RequestServiceOption {
  id: string;
  category_id: string;
  name: string;
}

export interface RequestAreaOption {
  id: string;
  name: string;
}

export interface RequestSettingsOption {
  project_name: string;
  whatsapp_number: string;
}

interface ServiceRequestFormProps {
  categories: RequestCategoryOption[];
  services: RequestServiceOption[];
  areas: RequestAreaOption[];
  settings: RequestSettingsOption;
}

const FieldCharCounter = memo(function FieldCharCounter({
  control,
  name,
  max,
}: {
  control: Control<ServiceRequestInput>;
  name: "problemDescription" | "detailedAddress";
  max: number;
}) {
  const value = useWatch({ control, name });
  const length = (value ?? "").length;
  return (
    <span className="text-[11px] text-muted" dir="ltr">
      {length}/{max}
    </span>
  );
});

const LiveRequestPreview = memo(function LiveRequestPreview({
  control,
  categoryMap,
  serviceMap,
  areaMap,
  settings,
}: {
  control: Control<ServiceRequestInput>;
  categoryMap: Map<string, string>;
  serviceMap: Map<string, string>;
  areaMap: Map<string, string>;
  settings: RequestSettingsOption;
}) {
  const watched = useWatch({ control });

  const message = useMemo(() => {
    const safeInput: ServiceRequestInput = {
      customerName: watched.customerName ?? "",
      categoryId: watched.categoryId ?? "",
      serviceId: watched.serviceId ?? "",
      customServiceName: watched.customServiceName ?? "",
      problemDescription: watched.problemDescription ?? "",
      mobileNumber: watched.mobileNumber ?? "",
      areaId: watched.areaId ?? "",
      customAreaName: watched.customAreaName ?? "",
      detailedAddress: watched.detailedAddress ?? "",
      preferredVisitPeriod: watched.preferredVisitPeriod ?? "",
    };

    return buildWhatsAppMessage(
      safeInput,
      {
        categoryName: categoryMap.get(safeInput.categoryId) ?? "غير محدد",
        serviceName: serviceMap.get(safeInput.serviceId) ?? "غير محدد",
        areaName: areaMap.get(safeInput.areaId) ?? "غير محدد",
      },
      settings,
    );
  }, [watched, categoryMap, serviceMap, areaMap, settings]);

  return <RequestPreview message={message} />;
});

export function ServiceRequestForm({
  categories,
  services,
  areas,
  settings,
}: ServiceRequestFormProps) {
  const searchParams = useSearchParams();
  const initialCategoryId = searchParams.get("category") ?? "";
  const initialServiceId = searchParams.get("service") ?? "";
  const reuseRequestId = searchParams.get("reuse") ?? "";

  const [showPreview, setShowPreview] = useState(false);
  const [lastWhatsAppUrl, setLastWhatsAppUrl] = useState<string | null>(null);
  const [popupBlocked, setPopupBlocked] = useState(false);
  const previewContainerRef = useRef<HTMLDivElement | null>(null);

  const safeInitialCategory = useMemo(
    () =>
      initialCategoryId && categories.some((c) => c.id === initialCategoryId)
        ? initialCategoryId
        : "",
    [categories, initialCategoryId],
  );

  const safeInitialService = useMemo(() => {
    if (!safeInitialCategory || !initialServiceId) return "";
    if (initialServiceId === OTHER_SERVICE_VALUE) return OTHER_SERVICE_VALUE;
    return services.some(
      (s) => s.id === initialServiceId && s.category_id === safeInitialCategory,
    )
      ? initialServiceId
      : "";
  }, [services, safeInitialCategory, initialServiceId]);

  const {
    register,
    handleSubmit,
    trigger,
    control,
    setValue,
    reset,
    formState: { errors, isValid },
  } = useForm<ServiceRequestInput>({
    resolver: zodResolver(serviceRequestSchema),
    defaultValues: {
      customerName: "",
      categoryId: safeInitialCategory,
      serviceId: safeInitialService,
      customServiceName: "",
      problemDescription: "",
      mobileNumber: "",
      areaId: "",
      customAreaName: "",
      detailedAddress: "",
      preferredVisitPeriod: "",
    },
    mode: "onChange",
  });

  useEffect(() => {
    if (!reuseRequestId) return;
    const saved = loadLocalRequests().find((r) => r.id === reuseRequestId);
    if (!saved) return;

    const validCategory = categories.some((c) => c.id === saved.categoryId)
      ? saved.categoryId
      : "";
    const validService =
      saved.serviceId === OTHER_SERVICE_VALUE ||
      services.some(
        (s) => s.id === saved.serviceId && s.category_id === validCategory,
      )
        ? saved.serviceId
        : "";
    const validArea =
      saved.areaId === OTHER_AREA_VALUE ||
      areas.some((a) => a.id === saved.areaId)
        ? saved.areaId
        : "";

    reset({
      customerName: saved.customerName,
      categoryId: validCategory,
      serviceId: validService,
      customServiceName: saved.customServiceName,
      problemDescription: saved.problemDescription,
      mobileNumber: saved.mobileNumber,
      areaId: validArea,
      customAreaName: saved.customAreaName,
      detailedAddress: saved.detailedAddress,
      preferredVisitPeriod: saved.preferredVisitPeriod ?? "",
    });
  }, [reuseRequestId, categories, services, areas, reset]);

  // Subscribe only to the 3 fields that control conditional UI / cascading options
  const selectedCategoryId = useWatch({ control, name: "categoryId" }) ?? "";
  const selectedServiceId = useWatch({ control, name: "serviceId" }) ?? "";
  const selectedAreaId = useWatch({ control, name: "areaId" }) ?? "";

  const filteredServices = useMemo(
    () => services.filter((s) => s.category_id === selectedCategoryId),
    [services, selectedCategoryId],
  );

  const categoryMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const c of categories) map.set(c.id, c.name);
    return map;
  }, [categories]);

  const serviceMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const s of services) map.set(s.id, s.name);
    return map;
  }, [services]);

  const areaMap = useMemo(() => {
    const map = new Map<string, string>();
    for (const a of areas) map.set(a.id, a.name);
    return map;
  }, [areas]);

  useEffect(() => {
    if (!showPreview) return;
    const rafId = window.requestAnimationFrame(() => {
      previewContainerRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "nearest",
      });
    });
    return () => window.cancelAnimationFrame(rafId);
  }, [showPreview]);

  const scrollToInvalidField = () => {
    requestAnimationFrame(() => {
      document
        .querySelector<HTMLElement>('[aria-invalid="true"]')
        ?.scrollIntoView({ behavior: "smooth", block: "center" });
    });
  };

  const handleTogglePreview = useCallback(async () => {
    if (showPreview) {
      setShowPreview(false);
      return;
    }

    const valid = await trigger(undefined, { shouldFocus: true });
    if (!valid) {
      scrollToInvalidField();
      return;
    }

    setShowPreview(true);
  }, [showPreview, trigger]);

  const onSubmit = (data: ServiceRequestInput) => {
    const rawContext = {
      categoryName: categoryMap.get(data.categoryId) ?? "غير محدد",
      serviceName: serviceMap.get(data.serviceId) ?? "غير محدد",
      areaName: areaMap.get(data.areaId) ?? "غير محدد",
    };

    const resolved = resolveDisplayNames(data, rawContext);
    const finalMessage = buildWhatsAppMessage(data, rawContext, settings);
    const whatsappUrl = buildWhatsAppUrl(
      settings.whatsapp_number,
      finalMessage,
    );

    saveLocalRequest({
      customerName: data.customerName,
      mobileNumber: data.mobileNumber,
      categoryId: data.categoryId,
      categoryNameSnapshot: resolved.categoryName,
      serviceId: data.serviceId,
      customServiceName: data.customServiceName,
      serviceNameSnapshot: resolved.serviceName,
      problemDescription: data.problemDescription,
      areaId: data.areaId,
      customAreaName: data.customAreaName,
      areaNameSnapshot: resolved.areaName,
      detailedAddress: data.detailedAddress,
      preferredVisitPeriod: data.preferredVisitPeriod,
    });

    void trackAnalyticsEvent("whatsapp_click");
    setLastWhatsAppUrl(whatsappUrl);
    setShowPreview(true);

    const openedWindow = window.open(
      whatsappUrl,
      "_blank",
      "noopener,noreferrer",
    );
    setPopupBlocked(openedWindow === null);
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="rounded-2xl border border-border bg-surface p-5 sm:p-8"
    >
      <div className="grid gap-5 sm:grid-cols-2">
        {/* Customer Name */}
        <div className="sm:col-span-1">
          <label
            htmlFor="customerName"
            className="mb-1.5 block text-sm font-semibold text-text"
          >
            الاسم <span className="text-accent">*</span>
          </label>
          <input
            id="customerName"
            type="text"
            placeholder="مثال: أحمد محمد"
            aria-invalid={Boolean(errors.customerName)}
            aria-describedby={
              errors.customerName ? "customerName-error" : undefined
            }
            {...register("customerName")}
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text placeholder:text-muted/70 focus:border-accent focus:outline-none"
          />
          {errors.customerName ? (
            <p
              id="customerName-error"
              role="alert"
              className="mt-1 text-xs text-red-400"
            >
              {errors.customerName.message}
            </p>
          ) : null}
        </div>

        {/* Mobile Number (Optional) */}
        <div className="sm:col-span-1">
          <label
            htmlFor="mobileNumber"
            className="mb-1.5 block text-sm font-semibold text-text"
          >
            رقم الهاتف{" "}
            <span className="text-xs font-normal text-muted">(اختياري)</span>
          </label>
          <input
            id="mobileNumber"
            type="tel"
            dir="ltr"
            placeholder="010XXXXXXXX"
            aria-invalid={Boolean(errors.mobileNumber)}
            aria-describedby={
              errors.mobileNumber ? "mobileNumber-error" : undefined
            }
            {...register("mobileNumber")}
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-right text-sm text-text placeholder:text-muted/70 focus:border-accent focus:outline-none"
          />
          {errors.mobileNumber ? (
            <p
              id="mobileNumber-error"
              role="alert"
              className="mt-1 text-xs text-red-400"
            >
              {errors.mobileNumber.message}
            </p>
          ) : null}
        </div>

        {/* Category */}
        <div className="sm:col-span-1">
          <label
            htmlFor="categoryId"
            className="mb-1.5 block text-sm font-semibold text-text"
          >
            الحرفة <span className="text-accent">*</span>
          </label>
          <select
            id="categoryId"
            aria-invalid={Boolean(errors.categoryId)}
            aria-describedby={
              errors.categoryId ? "categoryId-error" : undefined
            }
            {...register("categoryId", {
              onChange: () => {
                setValue("serviceId", "");
                setValue("customServiceName", "");
              },
            })}
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text focus:border-accent focus:outline-none"
          >
            <option value="">اختر الحرفة</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.id}>
                {cat.name}
              </option>
            ))}
          </select>
          {errors.categoryId ? (
            <p
              id="categoryId-error"
              role="alert"
              className="mt-1 text-xs text-red-400"
            >
              {errors.categoryId.message}
            </p>
          ) : null}
        </div>

        {/* Service */}
        <div className="sm:col-span-1">
          <label
            htmlFor="serviceId"
            className="mb-1.5 block text-sm font-semibold text-text"
          >
            الخدمة <span className="text-accent">*</span>
          </label>
          <select
            id="serviceId"
            disabled={!selectedCategoryId}
            aria-invalid={Boolean(errors.serviceId)}
            aria-describedby={errors.serviceId ? "serviceId-error" : undefined}
            {...register("serviceId")}
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text disabled:opacity-50 focus:border-accent focus:outline-none"
          >
            <option value="">
              {selectedCategoryId ? "اختر الخدمة" : "اختر الحرفة أولاً"}
            </option>
            {filteredServices.map((srv) => (
              <option key={srv.id} value={srv.id}>
                {srv.name}
              </option>
            ))}
            {selectedCategoryId ? (
              <option value={OTHER_SERVICE_VALUE}>خدمة أخرى</option>
            ) : null}
          </select>
          {errors.serviceId ? (
            <p
              id="serviceId-error"
              role="alert"
              className="mt-1 text-xs text-red-400"
            >
              {errors.serviceId.message}
            </p>
          ) : null}
        </div>

        {/* Conditional Custom Service */}
        {selectedServiceId === OTHER_SERVICE_VALUE ? (
          <div className="sm:col-span-2">
            <label
              htmlFor="customServiceName"
              className="mb-1.5 block text-sm font-semibold text-text"
            >
              اكتب اسم الخدمة المطلوبة <span className="text-accent">*</span>
            </label>
            <input
              id="customServiceName"
              type="text"
              maxLength={MAX_CUSTOM_SERVICE_LENGTH}
              placeholder="مثال: تركيب موتور مياه"
              aria-invalid={Boolean(errors.customServiceName)}
              aria-describedby={
                errors.customServiceName ? "customServiceName-error" : undefined
              }
              {...register("customServiceName")}
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text placeholder:text-muted/70 focus:border-accent focus:outline-none"
            />
            {errors.customServiceName ? (
              <p
                id="customServiceName-error"
                role="alert"
                className="mt-1 text-xs text-red-400"
              >
                {errors.customServiceName.message}
              </p>
            ) : null}
          </div>
        ) : null}

        {/* Problem Description */}
        <div className="sm:col-span-2">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="problemDescription"
              className="block text-sm font-semibold text-text"
            >
              وصف المشكلة <span className="text-accent">*</span>
            </label>
            <FieldCharCounter
              control={control}
              name="problemDescription"
              max={MAX_PROBLEM_DESCRIPTION_LENGTH}
            />
          </div>
          <textarea
            id="problemDescription"
            rows={3}
            maxLength={MAX_PROBLEM_DESCRIPTION_LENGTH}
            placeholder="اشرح العطل أو الخدمة المطلوبة باختصار ووضوح..."
            aria-invalid={Boolean(errors.problemDescription)}
            aria-describedby={
              errors.problemDescription ? "problemDescription-error" : undefined
            }
            {...register("problemDescription")}
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text placeholder:text-muted/70 focus:border-accent focus:outline-none"
          />
          {errors.problemDescription ? (
            <p
              id="problemDescription-error"
              role="alert"
              className="mt-1 text-xs text-red-400"
            >
              {errors.problemDescription.message}
            </p>
          ) : null}
        </div>

        {/* Preferred Visit Period (Optional) */}
        <div className="sm:col-span-1">
          <label
            htmlFor="preferredVisitPeriod"
            className="mb-1.5 block text-sm font-semibold text-text"
          >
            الفترة المناسبة للزيارة <span className="text-xs font-normal text-muted">(اختياري)</span>
          </label>
          <select
            id="preferredVisitPeriod"
            {...register("preferredVisitPeriod")}
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text focus:border-accent focus:outline-none"
          >
            <option value="">بدون تفضيل</option>
            {Object.entries(PREFERRED_VISIT_PERIODS).map(([value, label]) => (
              <option key={value} value={value}>
                {label}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs leading-relaxed text-muted">
            دي فترة مفضلة للتنسيق فقط، والميعاد النهائي بيتأكد معاك عبر WhatsApp.
          </p>
        </div>

        {/* Area */}
        <div className="sm:col-span-1">
          <label
            htmlFor="areaId"
            className="mb-1.5 block text-sm font-semibold text-text"
          >
            المنطقة <span className="text-accent">*</span>
          </label>
          <select
            id="areaId"
            aria-invalid={Boolean(errors.areaId)}
            aria-describedby={errors.areaId ? "areaId-error" : undefined}
            {...register("areaId")}
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text focus:border-accent focus:outline-none"
          >
            <option value="">اختر المنطقة</option>
            {areas.map((area) => (
              <option key={area.id} value={area.id}>
                {area.name}
              </option>
            ))}
            <option value={OTHER_AREA_VALUE}>منطقة أخرى</option>
          </select>
          {errors.areaId ? (
            <p
              id="areaId-error"
              role="alert"
              className="mt-1 text-xs text-red-400"
            >
              {errors.areaId.message}
            </p>
          ) : null}
        </div>

        {/* Conditional Custom Area */}
        {selectedAreaId === OTHER_AREA_VALUE ? (
          <div className="sm:col-span-1">
            <label
              htmlFor="customAreaName"
              className="mb-1.5 block text-sm font-semibold text-text"
            >
              اكتب اسم المنطقة <span className="text-accent">*</span>
            </label>
            <input
              id="customAreaName"
              type="text"
              maxLength={MAX_CUSTOM_AREA_LENGTH}
              placeholder="مثال: مدينة النور"
              aria-invalid={Boolean(errors.customAreaName)}
              aria-describedby={
                errors.customAreaName ? "customAreaName-error" : undefined
              }
              {...register("customAreaName")}
              className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text placeholder:text-muted/70 focus:border-accent focus:outline-none"
            />
            {errors.customAreaName ? (
              <p
                id="customAreaName-error"
                role="alert"
                className="mt-1 text-xs text-red-400"
              >
                {errors.customAreaName.message}
              </p>
            ) : null}
          </div>
        ) : null}

        {/* Detailed Address (Single Field) */}
        <div className="sm:col-span-2">
          <div className="mb-1.5 flex items-center justify-between gap-2">
            <label
              htmlFor="detailedAddress"
              className="block text-sm font-semibold text-text"
            >
              العنوان بالتفصيل <span className="text-accent">*</span>
            </label>
            <FieldCharCounter
              control={control}
              name="detailedAddress"
              max={MAX_DETAILED_ADDRESS_LENGTH}
            />
          </div>
          <input
            id="detailedAddress"
            type="text"
            maxLength={MAX_DETAILED_ADDRESS_LENGTH}
            placeholder="مثال: شارع الجيش بجوار مسجد ... عمارة ... الدور ..."
            aria-invalid={Boolean(errors.detailedAddress)}
            aria-describedby={
              errors.detailedAddress ? "detailedAddress-error" : undefined
            }
            {...register("detailedAddress")}
            className="w-full rounded-xl border border-border bg-bg px-3.5 py-2.5 text-sm text-text placeholder:text-muted/70 focus:border-accent focus:outline-none"
          />
          {errors.detailedAddress ? (
            <p
              id="detailedAddress-error"
              role="alert"
              className="mt-1 text-xs text-red-400"
            >
              {errors.detailedAddress.message}
            </p>
          ) : null}
        </div>
      </div>

      {/* Actions */}
      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <button
          type="button"
          onClick={handleTogglePreview}
          aria-expanded={showPreview}
          aria-controls="request-preview"
          className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-bg px-5 py-3 text-sm font-semibold text-text transition-colors hover:border-accent/60"
        >
          {showPreview ? (
            <EyeOff className="h-4 w-4 text-accent" aria-hidden="true" />
          ) : (
            <Eye className="h-4 w-4 text-accent" aria-hidden="true" />
          )}
          <span>{showPreview ? "إخفاء عرض الطلب" : "عرض الطلب"}</span>
        </button>

        <button
          disabled={!isValid}
          type="submit"
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-base font-bold text-[#17231E] transition-colors hover:bg-accent-light disabled:cursor-not-allowed disabled:opacity-50"
        >
          <MessageCircle className="h-5 w-5" aria-hidden="true" />
          <span>فتح WhatsApp لإرسال الطلب</span>
        </button>
      </div>

      {lastWhatsAppUrl ? (
        <div
          role="status"
          className="mt-3 flex flex-col gap-2.5 rounded-xl border border-secondary/50 bg-primary/20 px-4 py-3 text-xs leading-relaxed text-text sm:flex-row sm:items-center sm:justify-between"
        >
          <p>
            {popupBlocked
              ? "حجب المتصفح فتح النافذة تلقائياً. تم حفظ نسخة من الطلب محلياً على جهازك — اضغط على الرابط لفتح WhatsApp ثم اضغط «إرسال» داخله."
              : "تم تجهيز رابط WhatsApp وحفظ نسخة من الطلب محلياً على جهازك. يرجى الضغط على «إرسال» داخل تطبيق WhatsApp لتصل رسالتك."}
          </p>
          <a
            href={lastWhatsAppUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex shrink-0 items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-3.5 py-2 text-xs font-bold text-[#071B16] transition-opacity hover:opacity-90"
          >
            <span>فتح WhatsApp</span>
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
          </a>
        </div>
      ) : null}

      <div ref={previewContainerRef}>
        {showPreview ? (
          <LiveRequestPreview
            control={control}
            categoryMap={categoryMap}
            serviceMap={serviceMap}
            areaMap={areaMap}
            settings={settings}
          />
        ) : null}
      </div>
    </form>
  );
}
