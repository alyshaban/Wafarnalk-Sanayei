# AGENTS.md — مشروع «وفرنالك صنايعي»

هذا الملف هو المرجع الإلزامي لوكلاء البرمجة (AI Coding Agents) عند العمل على مستودع **وفرنالك صنايعي** (منصة طلب خدمات الصيانة والإصلاح في محافظة السويس – مصر). يجب قراءة [PRD.MD](./PRD.MD) بالكامل قبل البدء في أي مرحلة تنفيذية.

---

## 1. القواعد غير القابلة للتفاوض (Hard Constraints)

يُمنع منعاً باتاً مخالفة أي من البنود التالية:

1. **لا حسابات للعملاء:** لا يوجد تسجيل دخول أو إنشاء حسابات للعملاء (Customer Auth). المصادقة مخصصة للمسؤول (Admin) فقط عبر Supabase Auth.
2. **لا أسعار نهائياً:** لا تنشئ أي حقول أسعار (`price`, `cost`, `fee`) في قاعدة البيانات أو النماذج أو الواجهات.
3. **لا سلة مشتريات ولا دفع إلكتروني:** العميل يختار تصنيفاً واحداً وخدمة واحدة فقط في كل طلب.
4. **لا تخزين لطلبات العملاء على السيرفر:** يُمنع إنشاء جدول للطلبات في Supabase أو إرسال بيانات الطلبات إلى السيرفر أو عرضها في لوحة الإدارة. تُحفظ الطلبات محلياً في `localStorage` فقط لمدة **15 يوماً**.
5. **لا Google Analytics / GA4:** يُمنع استخدام أي منصة تحليلات خارجية؛ يعتمد المشروع على نظام إحصائيات داخلي في Supabase فقط.
6. **لا بيانات شخصية في الإحصائيات (Analytics):** يُمنع تخزين الاسم أو رقم الهاتف أو العنوان أو وصف المشكلة في جداول الإحصائيات، أو تسجيلها في `console.log`.
7. **عدم ادعاء إرسال رسالة WhatsApp:** فتح رابط WhatsApp لا يعني إرسال الرسالة فعلياً؛ العميل هو من يضغط إرسال داخل WhatsApp، ويجب ألا تدعي الواجهة نجاح الإرسال.
8. **عدم تجاوز الصلاحيات أو كشف الأسرار:** يُمنع كشف `SUPABASE_SERVICE_ROLE_KEY` في المتصفح أو إيقاف RLS.

---

## 2. المكدس التقني ومعايير الكود (Tech Stack & Engineering Standards)

- **Framework:** Next.js (أحدث إصدار مستقر، **App Router**).
  - استخدم **React Server Components** افتراضياً، و`'use client'` عند الحاجة الفعلية فقط (التفاعل، النماذج، `localStorage`).
  - **Proxy vs Middleware:** في Next.js 16+ استخدم `proxy.ts` بدلاً من `middleware.ts` فقط عند وجود حاجة فعلية، ولا تستخدمه بديلاً عن التحقق من المصادقة والصلاحيات (Authentication/Authorization).
- **Language:** TypeScript صارم (`strict: true`) مع تجنب `any` إلا للضرورة القصوى.
- **Database & Backend:** Supabase (PostgreSQL + Auth + Storage).
  - أنشئ Migrations منظمة في `supabase/migrations/`.
  - فعّل **RLS (Row Level Security)** قبل إتاحة أي تعامل مع الجداول.
  - افصل منطق التعامل مع قاعدة البيانات ومنطق الأعمال عن مكونات الواجهة (`src/features/*`, `src/lib/*`).
- **Styling:** Tailwind CSS (Mobile-First، دعم كامل للـ RTL).
- **Forms & Validation:** React Hook Form + Zod.
  - مصدر واحد للحقيقة (Single Source of Truth) لـ Zod Schemas، مع رسائل خطأ واضحة باللغة العربية تظهر بجانب كل حقل.
  - لا تكرر منطق Validation أو تنسيق رسالة WhatsApp في أكثر من مكان.
- **Deployment:** Vercel.

---

## 3. الهوية البصرية ونظام التصميم (Design System & UI/UX)

- **الاتجاه واللغة:** واجهة عربية بالكامل (`lang="ar"`, `dir="rtl"`).
- **الخط الأساسي:** `Cairo` عبر `next/font/google` بالأوزان المستخدمة فقط: `Regular (400)`, `Medium (500)`, `SemiBold (600)`, `Bold (700)`.
- **الأوضاع (Theme):**
  - **Dark Mode افتراضياً** مع إتاحة التبديل إلى Light Mode، وحفظ التفضيل في `localStorage` دون وميض (FOUC) عند التحميل.
  - **Dark Palette:** Background `#071B16` | Surface `#102820` | Primary `#064C38` | Secondary `#08785A` | Accent `#E8A838` | Text `#F5F7F5` | Muted `#A9B9B1` | Border `#254238`.
  - **Light Palette:** Background `#F7F8F5` | Surface `#FFFFFF` | Primary `#064C38` | Secondary `#08785A` | Accent `#E8A838` | Light Gold `#F8C858` | Text `#17231E` | Muted `#68766F` | Border `#E1E8E3`.
- **الشعار (Logo):** نسخة بخلفية شفافة، استخدام `object-fit: contain`، الحفاظ على النسب دون تمديد أو تشويه، وتوفير Favicon مناسب.
- **التجربة على الجوال:** تقليل التمرير، أزرار واضحة، وإذا استُخدم Sticky Bottom Action Bar فيجب ألا يغطي الحقول أو منطقة المعاينة.

---

## 4. قواعد الميزات الأساسية (Domain Rules)

### 4.1 الصفحة الرئيسية (8 أقسام بالترتيب)
1. **Hero Section** (محتوى ثابت في v1)
2. **Categories & Services** (التصنيفات والخدمات النشطة فقط)
3. **Featured Services** (مرتبة حسب `sort_order` من لوحة الإدارة)
4. **How It Works** (5 خطوات: اختر التصنيف ← اختر الخدمة ← املأ النموذج ← راجع البيانات ← أرسل عبر WhatsApp)
5. **Why Choose Us** (محتوى ثابت في v1)
6. **FAQ** (ديناميكي من لوحة الإدارة)
7. **CTA Section** (محتوى ثابت في v1)
8. **Footer** (الشعار، اسم المشروع، بيانات التواصل، روابط التنقل، حقوق النشر)

### 4.2 التصنيفات والخدمات والمناطق
- عرض العناصر **النشطة فقط (`is_active = true`)** للعميل.
- الصور اختيارية (تُرفع إلى Supabase Storage مع التحقق من النوع والحجم) مع توفير أيقونة/صورة بديلة عند الغياب.
- **خدمة أخرى:** خيار ثابت داخل قائمة الخدمات لكل تصنيف؛ عند اختياره يظهر حقل نصي إلزامي لاسم الخدمة بحد أقصى للطول، ويُدرج في رسالة WhatsApp.
- **منطقة أخرى:** خيار ثابت في قائمة المناطق؛ عند اختياره يظهر حقل نصي إلزامي لاسم المنطقة.
- **العنوان:** حقل واحد فقط إلزامي باسم **«العنوان بالتفصيل»** (لا يُقسّم إلى شارع/عقار/دور/شقة).

### 4.3 نموذج الطلب والمعاينة وWhatsApp
- **الحقول:** الاسم (إجباري)، التصنيف (إجباري)، الخدمة (إجباري)، اسم الخدمة المخصص (شرطي)، وصف المشكلة (إجباري)، رقم الهاتف (اختياري مع التحقق من صحته عند الإدخال)، المنطقة (إجباري)، اسم المنطقة المخصص (شرطي)، العنوان بالتفصيل (إجباري).
- **المعاينة (Preview):** زر واحد باسم **«عرض الطلب»**، المعاينة مخفية افتراضياً وتظهر **أسفل النموذج مباشرة** (لا Modal ولا صفحة جديدة) مع العنوان: **«راجع المعلومات بدقة قبل الإرسال»**، وتتحدث تلقائياً وتطابق نص رسالة WhatsApp.
- **WhatsApp:** جلب الإعدادات (`project_name`, `whatsapp_number`, `welcome_message`, `request_intro_message`) ديناميكياً من `project_settings`. استخدام `encodeURIComponent`، وعدم إدراج سطر رقم الهاتف إذا كان فارغاً.

### 4.4 الطلبات السابقة محلياً (Local Storage)
- حفظ الطلب محلياً لمدة **15 يوماً** مع تنظيف تلقائي للطلبات المنتهية عند فتح الموقع أو صفحة السجل.
- حفظ لقطة (Snapshot) من اسم المنطقة المختارة وقت الطلب حتى لا يتأثر الطلب القديم بتعديل اسم المنطقة لاحقاً.
- إتاحة استعراض الطلبات، حذفها، وإعادة استخدام بياناتها في طلب جديد، مع توضيح أن الحفظ محلي على الجهاز فقط.

### 4.5 نظام الإحصائيات الداخلي (Built-in Analytics)
- الأحداث فقط: زيارات الموقع (`Website Visits`)، الزوار الفريدون التقريبيون (`Unique Visitors`)، الزيارات المتكررة (`Returning Visitors`)، وضغطات زر WhatsApp.
- معرف زائر عشوائي في `localStorage` فقط؛ احتساب الزيارة الجديدة بعد **30 دقيقة** من عدم النشاط.
- تطبيق **Rate Limiting** على نقطة تسجيل الأحداث لمنع التلاعب، ورفض أي حمولة تحتوي على بيانات شخصية.

### 4.6 لوحة تحكم المسؤول (Admin Dashboard)
- محمية بالكامل بـ Supabase Auth + تحقق على السيرفر + RLS.
- الأقسام: نظرة عامة وإحصائيات (اليوم، آخر 7 أيام، آخر 30 يوماً، رسوم بيانية)، التصنيفات، الخدمات، المناطق، الخدمات المميزة، الأسئلة الشائعة، وإعدادات المشروع.

---

## 5. تصميم قاعدة البيانات (Database Guidelines)

الجداول الأساسية:
- `categories`
- `services` (مرتبط بـ `categories` عبر Foreign Key)
- `areas`
- `faqs`
- `project_settings`
- `analytics_events`
- `analytics_visitors`

**قواعد إلزامية:**
- استخدام `UUID` كمفاتيح أساسية (`gen_random_uuid()`).
- إضافة `created_at` و`updated_at` لجميع الجداول الرئيسية.
- استخدام `Indexes` للأعمدة المستخدمة في البحث والفلترة والترتيب (`is_active`, `is_featured`, `sort_order`, `category_id`, `slug`, `created_at`).
- استخدام Soft Delete (`deleted_at` أو تعطيل `is_active`) عند الحاجة لحفظ سلامة العلاقات.
- سياسات RLS: قراءة عامة للعناصر النشطة فقط في الجداول العامة، وتقييد `INSERT/UPDATE/DELETE` على المسؤول المصادق عليه.

---

## 6. الهيكل المقترح للمشروع (Project Structure)

```text
src/
├── app/
│   ├── (public)/
│   ├── admin/
│   └── api/
├── components/
│   ├── ui/
│   ├── layout/
│   ├── home/
│   ├── services/
│   ├── request/
│   └── admin/
├── features/
│   ├── categories/
│   ├── services/
│   ├── areas/
│   ├── requests/
│   └── analytics/
├── lib/
│   ├── supabase/
│   ├── validations/
│   ├── whatsapp/
│   └── utils/
├── hooks/
├── types/
└── styles/
```

---

## 7. خطة التنفيذ المرحلية (Phased Execution)

التزم بالترتيب التالي ولا تنشئ كل الصفحات دفعة واحدة دون خطة:
1. **Phase 1:** Project Setup & Architecture (Next.js, TypeScript, Tailwind, Cairo font, Theme, Structure).
2. **Phase 2:** Database Schema & Security (Supabase migrations, RLS policies, Storage buckets, Types).
3. **Phase 3:** Design System & Homepage (UI primitives, Header/Footer, Static & Dynamic Homepage sections).
4. **Phase 4:** Categories & Services (Public browsing, active filtering, fallbacks).
5. **Phase 5:** Service Request Flow (RHF + Zod form, conditional fields, inline preview).
6. **Phase 6:** WhatsApp Integration & Local Request History (Message builder, URL trigger, 15-day `localStorage`).
7. **Phase 7:** Admin Dashboard (Supabase Auth, CRUD for Categories/Services/Areas/Featured/FAQ/Settings).
8. **Phase 8:** Built-in Analytics (30-min session tracking, rate-limited API, Admin charts & filters).
9. **Phase 9:** Testing, SEO & Performance (Metadata, OG, Sitemap, Robots, Core Web Vitals, RTL/Mobile/Desktop QA).
10. **Phase 10:** Deployment (Vercel + Production Supabase checks).

---

## 8. قائمة التحقق قبل إنهاء أي مهمة (Verification Checklist)

- [ ] عدم وجود أي أخطاء TypeScript (`tsc --noEmit`) أو Lint أو Build.
- [ ] التحقق من عمل RTL، Dark Mode (افتراضي)، وLight Mode على Mobile وDesktop.
- [ ] التأكد من عدم وجود أسعار، عدم حفظ طلبات العميل على السيرفر، وعدم تسريب بيانات شخصية في `console` أو `analytics`.
- [ ] التحقق من سياسات RLS وصلاحيات Admin على السيرفر.

<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
