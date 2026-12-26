export const LOCAL_REQUESTS_STORAGE_KEY = "ws_requests_v1";
export const REQUEST_TTL_MS = 30 * 24 * 60 * 60 * 1000; // 30 days

export interface LocalRequestRecord {
  id: string;
  createdAt: number;
  expiresAt: number;
  customerName: string;
  mobileNumber: string;
  categoryId: string;
  categoryNameSnapshot: string;
  serviceId: string;
  customServiceName: string;
  serviceNameSnapshot: string;
  problemDescription: string;
  areaId: string;
  customAreaName: string;
  areaNameSnapshot: string;
  detailedAddress: string;
  preferredVisitPeriod: "" | "morning" | "midday" | "afternoon" | "evening" | "flexible";
}

interface StoredRequestsEnvelope {
  version: 1;
  items: LocalRequestRecord[];
}

export function filterExpiredRequests(
  items: LocalRequestRecord[],
  now: number = Date.now()
): LocalRequestRecord[] {
  return items.filter((item) => item.expiresAt > now);
}

export function parseStoredRequests(
  raw: string | null,
  now: number = Date.now()
): LocalRequestRecord[] {
  if (!raw) return [];
  try {
    const parsed = JSON.parse(raw) as Partial<StoredRequestsEnvelope>;
    if (parsed.version !== 1 || !Array.isArray(parsed.items)) {
      return [];
    }
    return filterExpiredRequests(parsed.items, now);
  } catch {
    return [];
  }
}

export function serializeRequests(items: LocalRequestRecord[]): string {
  const envelope: StoredRequestsEnvelope = {
    version: 1,
    items,
  };
  return JSON.stringify(envelope);
}

export function loadLocalRequests(now: number = Date.now()): LocalRequestRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(LOCAL_REQUESTS_STORAGE_KEY);
    const valid = parseStoredRequests(raw, now);
    if (raw) {
      window.localStorage.setItem(
        LOCAL_REQUESTS_STORAGE_KEY,
        serializeRequests(valid)
      );
    }
    return valid;
  } catch {
    return [];
  }
}

export function saveLocalRequest(
  record: Omit<LocalRequestRecord, "id" | "createdAt" | "expiresAt">,
  now: number = Date.now()
): LocalRequestRecord[] {
  const newItem: LocalRequestRecord = {
    ...record,
    id:
      typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
        ? crypto.randomUUID()
        : `${now}-${Math.random().toString(36).slice(2, 10)}`,
    createdAt: now,
    expiresAt: now + REQUEST_TTL_MS,
  };

  const existing = loadLocalRequests(now);
  const updated = [newItem, ...existing].slice(0, 30);

  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(
        LOCAL_REQUESTS_STORAGE_KEY,
        serializeRequests(updated)
      );
    } catch {
      // Ignore storage quota errors
    }
  }
  return updated;
}

export function deleteLocalRequest(
  id: string,
  now: number = Date.now()
): LocalRequestRecord[] {
  const existing = loadLocalRequests(now);
  const updated = existing.filter((item) => item.id !== id);
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(
        LOCAL_REQUESTS_STORAGE_KEY,
        serializeRequests(updated)
      );
    } catch {
      // Ignore
    }
  }
  return updated;
}
