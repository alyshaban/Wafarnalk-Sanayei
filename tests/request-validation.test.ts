import { describe, expect, it } from "vitest";
import {
  OTHER_AREA_VALUE,
  OTHER_SERVICE_VALUE,
  serviceRequestSchema,
} from "@/lib/validations/request";

const validBase = {
  customerName: "أحمد محمد",
  categoryId: "cat-1",
  serviceId: "srv-1",
  customServiceName: "",
  problemDescription: "يوجد تسريب مياه في المطبخ",
  mobileNumber: "",
  areaId: "area-1",
  customAreaName: "",
  detailedAddress: "شارع الجيش بجوار مسجد النصر",
  preferredVisitPeriod: "",
};

describe("serviceRequestSchema", () => {
  it("accepts a valid request without optional mobile number", () => {
    const res = serviceRequestSchema.safeParse(validBase);
    expect(res.success).toBe(true);
  });

  it("rejects empty customer name", () => {
    const res = serviceRequestSchema.safeParse({ ...validBase, customerName: "  " });
    expect(res.success).toBe(false);
  });

  it("validates Egyptian mobile number when provided", () => {
    const valid = serviceRequestSchema.safeParse({
      ...validBase,
      mobileNumber: "01012345678",
    });
    expect(valid.success).toBe(true);

    const invalid = serviceRequestSchema.safeParse({
      ...validBase,
      mobileNumber: "12345",
    });
    expect(invalid.success).toBe(false);
  });

  it("requires customServiceName when OTHER_SERVICE_VALUE is selected", () => {
    const missing = serviceRequestSchema.safeParse({
      ...validBase,
      serviceId: OTHER_SERVICE_VALUE,
      customServiceName: "",
    });
    expect(missing.success).toBe(false);

    const ok = serviceRequestSchema.safeParse({
      ...validBase,
      serviceId: OTHER_SERVICE_VALUE,
      customServiceName: "تركيب موتور مياه",
    });
    expect(ok.success).toBe(true);
  });

  it("requires customAreaName when OTHER_AREA_VALUE is selected", () => {
    const missing = serviceRequestSchema.safeParse({
      ...validBase,
      areaId: OTHER_AREA_VALUE,
      customAreaName: "",
    });
    expect(missing.success).toBe(false);

    const ok = serviceRequestSchema.safeParse({
      ...validBase,
      areaId: OTHER_AREA_VALUE,
      customAreaName: "مدينة النور",
    });
    expect(ok.success).toBe(true);
  });
});
