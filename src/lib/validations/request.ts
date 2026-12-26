import { z } from "zod";

export const OTHER_SERVICE_VALUE = "__other_service__";
export const OTHER_AREA_VALUE = "__other_area__";

export const MAX_CUSTOM_SERVICE_LENGTH = 100;
export const MAX_CUSTOM_AREA_LENGTH = 80;
export const MAX_PROBLEM_DESCRIPTION_LENGTH = 1000;
export const MAX_DETAILED_ADDRESS_LENGTH = 300;

export const PREFERRED_VISIT_PERIODS = {
  morning: "صباحًا (٩ ص – ١٢ ظهرًا)",
  midday: "ظهرًا (١٢ – ٣ عصرًا)",
  afternoon: "عصرًا (٣ – ٦ مساءً)",
  evening: "مساءً (٦ – ٩ مساءً)",
  flexible: "مرن حسب المتاح",
} as const;

const EGYPT_MOBILE_REGEX = /^01[0125]\d{8}$/;

export const serviceRequestSchema = z
  .object({
    customerName: z
      .string()
      .trim()
      .min(2, "يرجى إدخال الاسم بالكامل (حرفان على الأقل)")
      .max(100, "الاسم طويل جداً"),
    categoryId: z.string().trim().min(1, "يرجى اختيار الحرفة"),
    serviceId: z.string().trim().min(1, "يرجى اختيار الخدمة"),
    customServiceName: z
      .string()
      .trim()
      .max(
        MAX_CUSTOM_SERVICE_LENGTH,
        `اسم الخدمة يجب ألا يتجاوز ${MAX_CUSTOM_SERVICE_LENGTH} حرف`
      ),
    problemDescription: z
      .string()
      .trim()
      .min(5, "يرجى كتابة وصف واضح للمشكلة (5 أحرف على الأقل)")
      .max(
        MAX_PROBLEM_DESCRIPTION_LENGTH,
        `وصف المشكلة يجب ألا يتجاوز ${MAX_PROBLEM_DESCRIPTION_LENGTH} حرف`
      ),
    mobileNumber: z
      .string()
      .trim()
      .refine(
        (val) => val === "" || EGYPT_MOBILE_REGEX.test(val),
        "رقم الهاتف غير صحيح (يجب أن يبدأ بـ 010 أو 011 أو 012 أو 015 ويتكون من 11 رقماً)"
      ),
    areaId: z.string().trim().min(1, "يرجى اختيار المنطقة"),
    customAreaName: z
      .string()
      .trim()
      .max(
        MAX_CUSTOM_AREA_LENGTH,
        `اسم المنطقة يجب ألا يتجاوز ${MAX_CUSTOM_AREA_LENGTH} حرفاً`
      ),
    detailedAddress: z
      .string()
      .trim()
      .min(5, "يرجى إدخال العنوان بالتفصيل (5 أحرف على الأقل)")
      .max(
        MAX_DETAILED_ADDRESS_LENGTH,
        `العنوان يجب ألا يتجاوز ${MAX_DETAILED_ADDRESS_LENGTH} حرف`
      ),
    preferredVisitPeriod: z.enum([
      "",
      ...Object.keys(PREFERRED_VISIT_PERIODS) as Array<keyof typeof PREFERRED_VISIT_PERIODS>,
    ]),
  })
  .superRefine((data, ctx) => {
    if (data.serviceId === OTHER_SERVICE_VALUE && !data.customServiceName.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["customServiceName"],
        message: "يرجى كتابة اسم الخدمة المطلوبة",
      });
    }

    if (data.areaId === OTHER_AREA_VALUE && !data.customAreaName.trim()) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["customAreaName"],
        message: "يرجى كتابة اسم المنطقة",
      });
    }
  });

export type ServiceRequestInput = z.infer<typeof serviceRequestSchema>;
