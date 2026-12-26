import {
  OTHER_AREA_VALUE,
  OTHER_SERVICE_VALUE,
  PREFERRED_VISIT_PERIODS,
  type ServiceRequestInput,
} from "@/lib/validations/request";
import type { ProjectSettings } from "@/types/database";

export interface MessageContext {
  categoryName: string;
  serviceName: string;
  areaName: string;
}

export function resolveDisplayNames(
  input: Pick<
    ServiceRequestInput,
    "serviceId" | "customServiceName" | "areaId" | "customAreaName"
  >,
  context: MessageContext
): MessageContext {
  const resolvedService =
    input.serviceId === OTHER_SERVICE_VALUE
      ? input.customServiceName.trim() || "خدمة أخرى"
      : context.serviceName;

  const resolvedArea =
    input.areaId === OTHER_AREA_VALUE
      ? input.customAreaName.trim() || "منطقة أخرى"
      : context.areaName;

  return {
    categoryName: context.categoryName,
    serviceName: resolvedService,
    areaName: resolvedArea,
  };
}

export function buildWhatsAppMessage(
  input: ServiceRequestInput,
  context: MessageContext,
  settings: Pick<ProjectSettings, "project_name">
): string {
  const resolved = resolveDisplayNames(input, context);
  const lines: string[] = [];

  lines.push(`طلب خدمة جديد – ${settings.project_name}`);

  lines.push("");
  lines.push("*بيانات العميل*");
  lines.push(`الاسم: ${input.customerName.trim()}`);
  if (input.mobileNumber.trim()) {
    lines.push(`رقم الهاتف: ${input.mobileNumber.trim()}`);
  }

  lines.push("");
  lines.push("*تفاصيل الخدمة*");
  lines.push(`الحرفة: ${resolved.categoryName}`);
  lines.push(`الخدمة: ${resolved.serviceName}`);
  lines.push(`وصف المشكلة: ${input.problemDescription.trim()}`);
  if (input.preferredVisitPeriod) {
    lines.push(
      `الفترة المناسبة للزيارة: ${PREFERRED_VISIT_PERIODS[input.preferredVisitPeriod]}`
    );
  }

  lines.push("");
  lines.push("*موقع العميل*");
  lines.push(`المنطقة: ${resolved.areaName}`);
  lines.push(`العنوان بالتفصيل: ${input.detailedAddress.trim()}`);

  return lines.join("\n");
}

export function sanitizeWhatsAppNumber(raw: string): string {
  return raw.replace(/[^\d]/g, "");
}

export function buildWhatsAppUrl(whatsappNumber: string, message: string): string {
  const digits = sanitizeWhatsAppNumber(whatsappNumber);
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}
