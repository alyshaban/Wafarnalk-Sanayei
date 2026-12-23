import { NextResponse } from "next/server";
import { createClient as createSupabaseClient } from "@supabase/supabase-js";
import { z } from "zod";

// Strict schema rejects any extra fields or PII
export const analyticsPayloadSchema = z
  .object({
    event_type: z.enum(["visit", "whatsapp_click"]),
    visitor_token: z.string().uuid(),
  })
  .strict();

const RATE_LIMIT_WINDOW_MS = 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 25;
const RATE_LIMIT_MAX_KEYS = 2000;
const rateLimitMap = new Map<string, { count: number; resetAt: number }>();

function pruneExpiredEntries(now: number) {
  for (const [key, entry] of rateLimitMap) {
    if (now > entry.resetAt) {
      rateLimitMap.delete(key);
    }
  }
  if (rateLimitMap.size >= RATE_LIMIT_MAX_KEYS) {
    const oldestKey = rateLimitMap.keys().next().value;
    if (oldestKey !== undefined) {
      rateLimitMap.delete(oldestKey);
    }
  }
}

export function isRateLimited(key: string, now: number = Date.now()): boolean {
  const entry = rateLimitMap.get(key);
  if (!entry || now > entry.resetAt) {
    if (rateLimitMap.size >= RATE_LIMIT_MAX_KEYS) {
      pruneExpiredEntries(now);
    }
    rateLimitMap.set(key, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return false;
  }
  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return true;
  }
  entry.count += 1;
  return false;
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const parsed = analyticsPayloadSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Payload rejected" }, { status: 400 });
  }

  const forwardedFor = request.headers.get("x-forwarded-for") ?? "unknown";
  const ip = forwardedFor.split(",")[0]?.trim() || "unknown";
  const rateKey = `${ip}:${parsed.data.visitor_token}`;

  if (isRateLimited(rateKey)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!url || !serviceRoleKey) {
    return NextResponse.json({ ok: true, skipped: true }, { status: 202 });
  }

  const supabase = createSupabaseClient(url, serviceRoleKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  const { error } = await supabase.rpc("record_analytics_event", {
    p_visitor_token: parsed.data.visitor_token,
    p_event_type: parsed.data.event_type,
  });

  if (error) {
    return NextResponse.json({ error: "Failed to record event" }, { status: 500 });
  }

  return NextResponse.json({ ok: true }, { status: 202 });
}
