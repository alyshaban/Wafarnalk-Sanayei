import type { Metadata } from "next";
import nextDynamic from "next/dynamic";
import { requireAdmin } from "@/features/admin/auth";
import { Alert } from "@/components/ui/Alert";
import type { DailyPoint } from "@/components/admin/AnalyticsChart";

export const metadata: Metadata = {
  title: {
    absolute: "لوحة التحكم",
  },
};

export const dynamic = "force-dynamic";

const AnalyticsChart = nextDynamic(
  () =>
    import("@/components/admin/AnalyticsChart").then((m) => m.AnalyticsChart),
  {
    loading: () => (
      <div className="h-72 animate-pulse rounded-2xl border border-border bg-surface p-4" />
    ),
  }
);

interface AnalyticsSummary {
  uniqueVisitors: number;
  returningVisitors: number;
  totalVisits: number;
  totalWhatsappClicks: number;
  visitsToday: number;
  clicksToday: number;
  daily: DailyPoint[];
}

const cairoDateFormatter = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Africa/Cairo",
  year: "numeric",
  month: "2-digit",
  day: "2-digit",
});

function toCairoDateKey(date: Date): string {
  return cairoDateFormatter.format(date);
}

function isValidSummary(value: unknown): value is AnalyticsSummary {
  if (!value || typeof value !== "object") return false;
  const obj = value as Partial<AnalyticsSummary>;
  return (
    typeof obj.uniqueVisitors === "number" &&
    typeof obj.returningVisitors === "number" &&
    typeof obj.totalVisits === "number" &&
    typeof obj.totalWhatsappClicks === "number" &&
    typeof obj.visitsToday === "number" &&
    typeof obj.clicksToday === "number" &&
    Array.isArray(obj.daily)
  );
}

export default async function AdminDashboardPage() {
  const { supabase } = await requireAdmin();

  let summary: AnalyticsSummary | null = null;

  // Prefer server-side aggregated RPC (Africa/Cairo timezone, no 1000-row cap)
  const { data: rpcData, error: rpcError } = await supabase.rpc(
    "get_admin_analytics_summary"
  );

  if (!rpcError && isValidSummary(rpcData)) {
    summary = rpcData;
  } else {
    // Fallback if migration 0011 has not been applied to the database yet
    const now = new Date();
    const thirtyDaysAgo = new Date(
      now.getTime() - 31 * 24 * 60 * 60 * 1000
    ).toISOString();
    const todayKey = toCairoDateKey(now);

    const [
      { data: events },
      { count: uniqueCount },
      { count: returningCount },
      { count: totalVisitsCount },
      { count: totalClicksCount },
    ] = await Promise.all([
      supabase
        .from("analytics_events")
        .select("event_type, created_at")
        .gte("created_at", thirtyDaysAgo),
      supabase
        .from("analytics_visitors")
        .select("id", { count: "exact", head: true }),
      supabase
        .from("analytics_visitors")
        .select("id", { count: "exact", head: true })
        .gt("visit_count", 1),
      supabase
        .from("analytics_events")
        .select("id", { count: "exact", head: true })
        .eq("event_type", "visit"),
      supabase
        .from("analytics_events")
        .select("id", { count: "exact", head: true })
        .eq("event_type", "whatsapp_click"),
    ]);

    const dailyMap = new Map<string, DailyPoint>();
    for (let i = 29; i >= 0; i--) {
      const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
      const key = toCairoDateKey(d);
      dailyMap.set(key, { date: key, visits: 0, whatsappClicks: 0 });
    }

    let visitsToday = 0;
    let clicksToday = 0;

    for (const ev of events ?? []) {
      const dayKey = toCairoDateKey(new Date(ev.created_at));
      if (dayKey === todayKey) {
        if (ev.event_type === "visit") visitsToday += 1;
        else if (ev.event_type === "whatsapp_click") clicksToday += 1;
      }

      const entry = dailyMap.get(dayKey);
      if (!entry) continue;
      if (ev.event_type === "visit") entry.visits += 1;
      else if (ev.event_type === "whatsapp_click") entry.whatsappClicks += 1;
    }

    summary = {
      uniqueVisitors: uniqueCount ?? 0,
      returningVisitors: returningCount ?? 0,
      totalVisits: totalVisitsCount ?? 0,
      totalWhatsappClicks: totalClicksCount ?? 0,
      visitsToday,
      clicksToday,
      daily: Array.from(dailyMap.values()),
    };
  }

  const coreStats = [
    { label: "زيارات اليوم", value: summary.visitsToday, color: "text-secondary" },
    { label: "ضغطات WhatsApp اليوم", value: summary.clicksToday, color: "text-accent" },
    { label: "الزوار الفريدون", value: summary.uniqueVisitors, color: "text-text" },
    { label: "الزوار المتكررون", value: summary.returningVisitors, color: "text-text" },
    { label: "إجمالي الزيارات", value: summary.totalVisits, color: "text-secondary" },
    { label: "إجمالي ضغطات WhatsApp", value: summary.totalWhatsappClicks, color: "text-accent" },
  ];

  const isAnalyticsConfigured = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-text sm:text-2xl">
          لوحة التحكم
        </h1>
        <p className="mt-1 text-xs text-muted sm:text-sm">
          إحصائيات مجهولة المصدر (بتوقيت القاهرة) دون تخزين أي بيانات شخصية أو طلبات للعملاء.
        </p>
      </div>

      {!isAnalyticsConfigured ? (
        <Alert variant="warning" title="تنبيه التهيئة:">
          متغير البيئة <code dir="ltr">SUPABASE_SERVICE_ROLE_KEY</code> غير مضاف في{" "}
          <code dir="ltr">.env.local</code>، لذلك لن تُسجل الزيارات وضغطات WhatsApp الجديدة حتى إضافته وإعادة تشغيل السيرفر.
        </Alert>
      ) : null}

      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
        {coreStats.map((stat) => (
          <div
            key={stat.label}
            className="rounded-xl border border-border bg-surface p-3 sm:p-4"
          >
            <p className="truncate text-[11px] font-medium text-muted sm:text-xs">
              {stat.label}
            </p>
            <p className={`mt-1 text-xl font-bold sm:text-2xl ${stat.color}`}>
              {stat.value}
            </p>
          </div>
        ))}
      </div>

      <AnalyticsChart data={summary.daily} />
    </div>
  );
}
