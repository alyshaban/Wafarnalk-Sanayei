import { describe, expect, it } from "vitest";
import {
  buildWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp/message-builder";
import {
  OTHER_AREA_VALUE,
  OTHER_SERVICE_VALUE,
} from "@/lib/validations/request";

const settings = {
  project_name: "وفرنالك صنايعي",
};

describe("WhatsApp message builder", () => {
  it("omits mobile number line when mobileNumber is empty", () => {
    const msg = buildWhatsAppMessage(
      {
        customerName: "محمود علي",
        categoryId: "c1",
        serviceId: "s1",
        customServiceName: "",
        problemDescription: "عطل في التكييف",
        mobileNumber: "",
        areaId: "a1",
        customAreaName: "",
        detailedAddress: "حي فيصل عمارة 5",
        preferredVisitPeriod: "",
      },
      { categoryName: "تكييف", serviceName: "صيانة تكييف", areaName: "حي فيصل" },
      settings
    );

    expect(msg).not.toContain("رقم الهاتف:");
    expect(msg).not.toContain("الفترة المناسبة للزيارة:");
    expect(msg).toContain("الحرفة: تكييف");
    expect(msg).toContain("الاسم: محمود علي");
    expect(msg).toContain("الخدمة: صيانة تكييف");
  });

  it("uses custom service, custom area names, and preferred visit period when selected", () => {
    const msg = buildWhatsAppMessage(
      {
        customerName: "سارة حسن",
        categoryId: "c1",
        serviceId: OTHER_SERVICE_VALUE,
        customServiceName: "تركيب سخان غاز",
        problemDescription: "تركيب جديد",
        mobileNumber: "01122334455",
        areaId: OTHER_AREA_VALUE,
        customAreaName: "حي الكويت",
        detailedAddress: "شارع 23 يوليو",
        preferredVisitPeriod: "morning",
      },
      { categoryName: "سباكة", serviceName: "غير محدد", areaName: "غير محدد" },
      settings
    );

    expect(msg).toContain("رقم الهاتف: 01122334455");
    expect(msg).toContain("الخدمة: تركيب سخان غاز");
    expect(msg).toContain("المنطقة: حي الكويت");
    expect(msg).toContain("الفترة المناسبة للزيارة: صباحًا (٩ ص – ١٢ ظهرًا)");
  });

  it("encodes message properly in wa.me URL", () => {
    const url = buildWhatsAppUrl("+20 100 123 4567", "مرحباً بك");
    expect(url).toBe(
      `https://wa.me/201001234567?text=${encodeURIComponent("مرحباً بك")}`
    );
  });
});
