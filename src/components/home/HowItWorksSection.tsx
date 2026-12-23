const STEPS = [
  { number: 1, title: "اختر التصنيف", desc: "حدد مجال الصيانة المطلوب." },
  { number: 2, title: "اختر الخدمة", desc: "اختر الخدمة أو «خدمة أخرى»." },
  { number: 3, title: "املأ النموذج", desc: "أدخل بياناتك ومنطقتك بالسويس." },
  { number: 4, title: "راجع البيانات", desc: "اضغط «عرض الطلب» للمراجعة." },
  { number: 5, title: "أرسل عبر WhatsApp", desc: "افتح الرسالة واضغط إرسال." },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="border-b border-border bg-bg py-8 sm:py-12">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="mb-6 text-center">
          <h2 className="text-xl font-bold text-text sm:text-2xl">كيف تعمل المنصة؟</h2>
          <p className="mt-1 text-xs text-muted sm:text-sm">
            خمس خطوات بسيطة لوصول طلبك بوضوح
          </p>
        </div>

        <ol className="grid gap-2.5 sm:grid-cols-2 sm:gap-3 lg:grid-cols-5">
          {STEPS.map((step) => (
            <li
              key={step.number}
              className="rounded-xl border border-border bg-surface p-3 sm:p-3.5"
            >
              <div className="flex items-center gap-2">
                <span className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md bg-primary text-xs font-bold text-accent">
                  {step.number}
                </span>
                <h3 className="text-sm font-bold text-text">{step.title}</h3>
              </div>
              <p className="mt-1.5 text-xs leading-snug text-muted">{step.desc}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
