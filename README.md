# وفرنالك صنايعي — Wafarnalk Sanayei

منصة ويب عربية (RTL) لطلب خدمات الصيانة والإصلاح المنزلي داخل **محافظة السويس – مصر** بسهولة وسرعة عبر **WhatsApp**، بدون تسجيل حسابات للعملاء، وبدون أسعار أو سلة مشتريات أو دفع إلكتروني.

🔗 **الرابط المباشر (Live Demo):** [https://wafarnalk-sanayei.vercel.app/](https://wafarnalk-sanayei.vercel.app/)

---<img width="1200" height="630" alt="og-image" src="https://github.com/user-attachments/assets/1b931b6d-9653-4b8b-847b-daf706186ee6" />


## ✨ المميزات الرئيسية

### جانب العميل
- تصفح التصنيفات النشطة واختيار خدمة واحدة أو خيار **«خدمة أخرى»** مع حقل نصي مخصص.
- نموذج طلب متكامل (React Hook Form + Zod) مع رسائل تحقق عربية واضحة وحقول شرطية للمناطق والخدمات المخصصة.
- معاينة فورية للطلب أسفل النموذج (**«عرض الطلب»**) مطابقة تماماً لنص رسالة WhatsApp، مع رابط بديل مباشر عند حجب النوافذ المنبثقة.
- حفظ محلي لآخر الطلبات في `localStorage` لمدة **30 يوماً** مع تنظيف تلقائي وإمكانية الحذف وإعادة الاستخدام (بدون تخزين طلبات العملاء على السيرفر).
- واجهة عربية بالكامل (`dir="rtl"`) بخط `Cairo`، تدعم **Dark Mode افتراضياً** و**Light Mode** بدون وميض.
- دعم التثبيت كتطبيق (PWA Manifest).

### لوحة تحكم المسؤول (`/admin`)
- محمية بالكامل بـ **Supabase Auth** + تحقق على السيرفر + سياسات **RLS**.
- إدارة التصنيفات، الخدمات (مع تمييز وترتيب)، المناطق، الأسئلة الشائعة، وإعدادات المشروع (الاسم، رقم WhatsApp، وروابط التواصل الاجتماعي).
- إحصائيات داخلية مجهولة المصدر (بدون GA4 وبدون بيانات شخصية) محسوبة بتوقيت **القاهرة (`Africa/Cairo`)** عبر SQL RPC.

---

## 🛠️ التقنيات المستخدمة

| التقنية | الاستخدام |
|---|---|
| **Next.js 16** (App Router, Turbopack) | إطار العمل (SSG / ISR + On-Demand Revalidation) |
| **TypeScript** (`strict: true`) | لغة البرمجة |
| **Tailwind CSS v4** | التصميم المتجاوب (Mobile-First + RTL) |
| **Supabase** (PostgreSQL + Auth) | قاعدة البيانات، RLS، ومصادقة المسؤول |
| **React Hook Form + Zod** | إدارة النماذج والتحقق من البيانات |
| **Vitest** | اختبارات الوحدات |
| **Vercel** | الاستضافة والنشر |

---

## 📁 هيكل المشروع

```text
src/
├── app/
│   ├── (public)/         # واجهة العميل (الرئيسية، التصنيفات، طلب خدمة، طلباتي)
│   ├── admin/            # لوحة تحكم المسؤول المحمية
│   └── api/analytics/    # نقطة تسجيل الإحصائيات المجهولة (Rate-limited)
├── components/           # مكونات الواجهة (ui, layout, home, services, request, admin)
├── features/             # منطق الأعمال واستعلامات Supabase وإجراءات الإدارة
├── lib/                  # إعدادات الموقع، Supabase clients، Zod schemas، ومنشئ رسائل WhatsApp
├── styles/               # globals.css (نظام الألوان والثيم)
└── types/                # أنواع قاعدة البيانات
supabase/migrations/      # ملفات Migration (0001 → 0011)
tests/                    # اختبارات Vitest
```

---

## 🚀 التشغيل محلياً

1. **تثبيت الحزم:**
   ```bash
   npm install
   ```

2. **إعداد متغيرات البيئة:**
   انسخ `.env.example` إلى `.env.local` وأضف القيم:
   ```env
   NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
   NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=sb_publishable_your_key_here
   SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_server_only
   NEXT_PUBLIC_SITE_URL=https://wafarnalk-sanayei.vercel.app
   ```

3. **تطبيق قاعدة البيانات:**
   شغّل ملفات الـ migrations بالترتيب من `supabase/migrations/0001_*.sql` حتى `0011_admin_security_and_analytics.sql` على مشروع Supabase.

4. **تشغيل خادم التطوير:**
   ```bash
   npm run dev
   ```

---

## ✅ أوامر التحقق

```bash
npm run typecheck   # فحص TypeScript
npm run lint        # فحص ESLint
npm test            # تشغيل اختبارات Vitest
npm run build       # بناء نسخة الإنتاج
```

---

## 🔒 مبادئ الخصوصية والأمان

- لا حسابات للعملاء، لا أسعار، لا سلة مشتريات، ولا دفع إلكتروني.
- طلبات العملاء تُحفظ محلياً على جهاز العميل فقط لمدة 30 يوماً ولا تُرسل إلى قاعدة البيانات.
- نظام الإحصائيات داخلي ومجهول المصدر (لا يخزن أسماء أو أرقام هواتف أو عناوين أو تفاصيل طلبات).
- لا يتم كشف `SUPABASE_SERVICE_ROLE_KEY` في المتصفح أبداً.
