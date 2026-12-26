import { describe, expect, it } from "vitest";
import {
  parseStoredRequests,
  REQUEST_TTL_MS,
  serializeRequests,
  type LocalRequestRecord,
} from "@/features/requests/local-history";

describe("local request history (30-day TTL)", () => {
  it("filters out expired records older than 30 days", () => {
    const now = 1_700_000_000_000;
    const active: LocalRequestRecord = {
      id: "1",
      createdAt: now - 1000,
      expiresAt: now + REQUEST_TTL_MS - 1000,
      customerName: "أحمد",
      mobileNumber: "",
      categoryId: "c1",
      categoryNameSnapshot: "كهرباء",
      serviceId: "s1",
      customServiceName: "",
      serviceNameSnapshot: "إصلاح أعطال",
      problemDescription: "انقطاع كهرباء",
      areaId: "a1",
      customAreaName: "",
      areaNameSnapshot: "حي السويس",
      detailedAddress: "شارع النيل",
      preferredVisitPeriod: "",
    };

    const expired: LocalRequestRecord = {
      ...active,
      id: "2",
      expiresAt: now - 1,
    };

    const raw = serializeRequests([active, expired]);
    const parsed = parseStoredRequests(raw, now);

    expect(parsed).toHaveLength(1);
    expect(parsed[0]?.id).toBe("1");
    expect(parsed[0]?.areaNameSnapshot).toBe("حي السويس");
  });
});
