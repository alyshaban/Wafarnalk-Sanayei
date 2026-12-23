const VISITOR_KEY = "ws_visitor_token_v1";
const LAST_VISIT_KEY = "ws_last_visit_ts_v1";
export const SESSION_TIMEOUT_MS = 30 * 60 * 1000; // 30 minutes

export function shouldCountNewVisit(lastVisitTs: number | null, now: number): boolean {
  if (!lastVisitTs || Number.isNaN(lastVisitTs)) return true;
  return now - lastVisitTs >= SESSION_TIMEOUT_MS;
}

function generateUuidV4(): string {
  if (typeof crypto !== "undefined" && typeof crypto.randomUUID === "function") {
    return crypto.randomUUID();
  }
  if (typeof crypto !== "undefined" && typeof crypto.getRandomValues === "function") {
    const bytes = new Uint8Array(16);
    crypto.getRandomValues(bytes);
    bytes[6] = (bytes[6]! & 0x0f) | 0x40;
    bytes[8] = (bytes[8]! & 0x3f) | 0x80;
    const hex = Array.from(bytes, (b) => b.toString(16).padStart(2, "0")).join("");
    return `${hex.slice(0, 8)}-${hex.slice(8, 12)}-${hex.slice(12, 16)}-${hex.slice(16, 20)}-${hex.slice(20)}`;
  }
  return "xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx".replace(/[xy]/g, (c) => {
    const r = Math.floor(Math.random() * 16);
    const v = c === "x" ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}

export function getOrCreateVisitorToken(): string | null {
  if (typeof window === "undefined") return null;
  try {
    const existing = window.localStorage.getItem(VISITOR_KEY);
    if (existing && /^[0-9a-f-]{36}$/i.test(existing)) {
      return existing;
    }
    const token = generateUuidV4();
    window.localStorage.setItem(VISITOR_KEY, token);
    return token;
  } catch {
    return generateUuidV4();
  }
}

export async function trackAnalyticsEvent(
  eventType: "visit" | "whatsapp_click"
): Promise<void> {
  if (typeof window === "undefined") return;
  const visitorToken = getOrCreateVisitorToken();
  if (!visitorToken) return;

  const now = Date.now();
  if (eventType === "visit") {
    try {
      const raw = window.localStorage.getItem(LAST_VISIT_KEY);
      const lastTs = raw ? Number(raw) : null;
      if (!shouldCountNewVisit(lastTs, now)) {
        return;
      }
    } catch {
      // Proceed if storage read fails
    }
  }

  try {
    const res = await fetch("/api/analytics/track", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        event_type: eventType,
        visitor_token: visitorToken,
      }),
      keepalive: true,
    });

    if (res.ok && eventType === "visit") {
      const payload = (await res.json().catch(() => null)) as { skipped?: boolean } | null;
      if (!payload?.skipped) {
        try {
          window.localStorage.setItem(LAST_VISIT_KEY, String(now));
        } catch {
          // Ignore storage write errors
        }
      }
    }
  } catch {
    // Non-blocking analytics
  }
}
