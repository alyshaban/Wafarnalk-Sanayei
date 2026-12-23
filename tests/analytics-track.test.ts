import { describe, expect, it } from "vitest";
import { analyticsPayloadSchema } from "@/app/api/analytics/track/route";
import {
  SESSION_TIMEOUT_MS,
  shouldCountNewVisit,
} from "@/features/analytics/client-tracker";

describe("analytics privacy & 30-minute session window", () => {
  it("accepts valid anonymous event payload", () => {
    const res = analyticsPayloadSchema.safeParse({
      event_type: "visit",
      visitor_token: "550e8400-e29b-41d4-a716-446655440000",
    });
    expect(res.success).toBe(true);
  });

  it("rejects any payload containing PII or extra fields", () => {
    const res = analyticsPayloadSchema.safeParse({
      event_type: "whatsapp_click",
      visitor_token: "550e8400-e29b-41d4-a716-446655440000",
      customerName: "أحمد",
      mobileNumber: "01012345678",
    });
    expect(res.success).toBe(false);
  });

  it("counts a new visit only after 30 minutes of inactivity", () => {
    const now = 1_700_000_000_000;
    expect(shouldCountNewVisit(null, now)).toBe(true);
    expect(shouldCountNewVisit(now - (SESSION_TIMEOUT_MS - 1000), now)).toBe(false);
    expect(shouldCountNewVisit(now - SESSION_TIMEOUT_MS, now)).toBe(true);
  });
});
