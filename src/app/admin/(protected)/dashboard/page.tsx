import type { Metadata } from "next";
import nextDynamic from "next/dynamic";
import { requireAdmin } from "@/features/admin/auth";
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

export default async function AdminDashboardPage() {
  const { supabase } = await requireAdmin();

  const now = new Date();
  const thirtyDaysAgo = new Date(
    now.getTime() - 30 * 24 * 60 * 60 * 1000
  ).toISOString();
  const todayKey = now.toISOString().slice(0, 10);

  const [{ data: events }, { data: visitors }] = await Promise.all([
    supabase
      .from("analytics_events")
      .select("event_type, created_at")
      .gte("created_at", thirtyDaysAgo),
    supabase.from("analytics_visitors").select("id, visit_count"),
  ]);

  const allEvents = events ?? [];
  const allVisitors = visitors ?? [];

  let visitsToday = 0;
  let clicksToday = 0;

  // Build last 30 days series
  const dailyMap = new Map<string, DailyPoint>();
  for (let i = 29; i >= 0; i--) {
    const d = new Date(now.getTime() - i * 24 * 60 * 60 * 1000);
    const key = d.toISOString().slice(0, 10);
    dailyMap.set(key, { date: key, visits: 0, whatsappClicks: 0 });
  }

  for (const ev of allEvents) {
    const dayKey = ev.created_at.slice(0, 10);
    if (dayKey === todayKey) {
      if (ev.event_type === "visit") visitsToday += 1;
      else if (ev.event_type === "whatsapp_click") clicksToday += 1;
    }

    const entry = dailyMap.get(dayKey);
    if (!entry) continue;
    if (ev.event_type === "visit") entry.visits += 1;
    else if (ev.event_type === "whatsapp_click") entry.whatsappClicks += 1;
  }

  const uniqueVisitors = allVisitors.length;
  const returningVisitors = allVisitors.filter((v) => v.visit_count > 1).length;
  const chartData = Array.from(dailyMap.values());

  const coreStats = [
    { label: "زيارات اليوم", value: visitsToday, color: "text-secondary" },
    { label: "ضغطات WhatsApp اليوم", value: clicksToday, color: "text-accent" },
    { label: "الزوار الفريدون", value: uniqueVisitors, color: "text-text" },
    { label: "الزوار المتكررون", value: returningVisitors, color: "text-text" },
  ];

  const isAnalyticsConfigured = Boolean(process.env.SUPABASE_SERVICE_ROLE_KEY);

  return (
    <div className="space-y-5">
      <div>
        <h1 className="text-xl font-bold text-text sm:text-2xl">
          لوحة التحكم
        </h1>
        <p className="mt-1 text-xs text-muted sm:text-sm">
          إحصائيات مجهولة المصدر دون تخزين أي بيانات شخصية أو طلبات للعملاء.
        </p>
      </div>

      {!isAnalyticsConfigured ? (
        <div className="rounded-2xl border border-accent/60 bg-accent/10 p-3.5 text-xs leading-relaxed text-text">
          <strong className="font-bold text-accent">تنبيه التهيئة:</strong>{" "}
          متغير البيئة <code dir="ltr">SUPABASE_SERVICE_ROLE_KEY</code> غير مضاف في{" "}
          <code dir="ltr">.env.local</code>، لذلك لن تُسجل الزيارات وضغطات WhatsApp الجديدة حتى إضافته وإعادة تشغيل السيرفر.
        </div>
      ) : null}

      {/* Core 4 compact cards: 2x2 on mobile, 4x1 on desktop */}
      <div className="grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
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

      {/* Period summary + interactive range filter + chart */}
      <AnalyticsChart data={chartData} />
    </div>
  );
}
