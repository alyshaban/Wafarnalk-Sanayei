import { Clock, MapPin, MessageCircle, Smartphone } from "lucide-react";

const REASONS = [
  {
    icon: MapPin,
    title: "مخصصة لأهالي السويس",
    desc: "أحياء ومناطق السويس جاهزة مع إمكانية إضافة أي منطقة أخرى.",
  },
  {
    icon: Smartphone,
    title: "بدون تسجيل أو تعقيد",
    desc: "افتح النموذج واطلب خدمتك مباشرة دون إنشاء حساب.",
  },
  {
    icon: MessageCircle,
    title: "رسالة واضحة ومرتبة",
    desc: "نجهز لك رسالة WhatsApp منظمة تشمل كل التفاصيل والعنوان.",
  },
  {
    icon: Clock,
    title: "سجل محلي لطلباتك",
    desc: "ارجع لآخر طلباتك المحفوظة على جهازك لمدة 30 يوماً بسهولة.",
  },
];

export function WhyChooseUsSection() {
  return (
    <section className="border-b border-border bg-surface/40 py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 text-center">
          <h2 className="text-xl font-bold text-text sm:text-2xl">
            لماذا تختار وفرنالك صنايعي؟
          </h2>
          <p className="mt-1 text-xs text-muted sm:text-sm">
            تجربة عملية ومصممة لراحتك من الجوال أو الكمبيوتر
          </p>
        </div>

        <div className="grid gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-4">
          {REASONS.map((item) => {
            const Icon = item.icon;
            return (
              <div
                key={item.title}
                className="rounded-xl border border-border bg-surface p-3 sm:p-3.5"
              >
                <div className="flex items-center gap-2">
                  <div className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-primary/85 text-accent">
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                  </div>
                  <h3 className="text-sm font-bold text-text">{item.title}</h3>
                </div>
                <p className="mt-1.5 text-xs leading-snug text-muted">{item.desc}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
