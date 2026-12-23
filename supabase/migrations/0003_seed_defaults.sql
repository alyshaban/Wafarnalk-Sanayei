-- 0003_seed_defaults.sql
-- Default project settings and initial Suez data

INSERT INTO public.project_settings (
  id,
  project_name,
  whatsapp_number,
  welcome_message,
  request_intro_message
)
VALUES (
  1,
  'وفرنالك صنايعي',
  '201000000000',
  'أهلاً بك في وفرنالك صنايعي – خدمات الصيانة والإصلاح في السويس',
  'تفاصيل طلب الخدمة الجديد:'
)
ON CONFLICT (id) DO NOTHING;

INSERT INTO public.areas (name, sort_order, is_active) VALUES
  ('حي السويس', 1, true),
  ('حي الأربعين', 2, true),
  ('حي فيصل', 3, true),
  ('حي عتاقة', 4, true),
  ('حي الجناين', 5, true),
  ('مدينة الصباح', 6, true),
  ('بورتوفيق', 7, true)
ON CONFLICT DO NOTHING;

INSERT INTO public.categories (name, slug, description, icon, sort_order, is_active) VALUES
  ('كهرباء', 'electricity', 'صيانة الأعطال الكهربائية والتأسيس وتغيير المفاتيح واللوحات.', 'zap', 1, true),
  ('سباكة', 'plumbing', 'إصلاح تسريبات المياه، تركيب الأدوات الصحية، وتسليك الصرف.', 'droplets', 2, true),
  ('تكييف وتبريد', 'ac-cooling', 'صيانة وتنظيف وشحن أجهزة التكييف والثلاجات.', 'wind', 3, true),
  ('نجارة', 'carpentry', 'إصلاح الأبواب والشبابيك والمطابخ والأثاث المنزلي.', 'hammer', 4, true),
  ('دهانات ومحارة', 'painting', 'أعمال النقاشة والدهانات ومعالجة الرطوبة والشروخ.', 'paintbrush', 5, true)
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.services (category_id, name, slug, description, icon, is_featured, sort_order, is_active)
SELECT c.id, s.name, s.slug, s.description, s.icon, s.is_featured, s.sort_order, true
FROM public.categories c
JOIN (
  VALUES
    ('electricity', 'إصلاح أعطال الكهرباء', 'fix-electrical-faults', 'فحص وإصلاح انقطاع الكهرباء والماس الكهربائي بالمنزل.', 'zap', true, 1),
    ('electricity', 'تركيب وتغيير مفاتيح وبرايز', 'switches-and-sockets', 'استبدال المفاتيح التالفة وتركيب نقاط كهرباء جديدة.', 'plug', false, 2),
    ('plumbing', 'كشف وإصلاح تسريبات المياه', 'water-leak-repair', 'معالجة تسريبات المواسير والخلاطات والحنفيات.', 'droplets', true, 1),
    ('plumbing', 'تركيب خلاطات وأدوات صحية', 'sanitary-installation', 'تركيب الأحواض والخلاطات والسخانات.', 'wrench', false, 2),
    ('ac-cooling', 'تنظيف وصيانة التكييف', 'ac-cleaning-maintenance', 'غسيل وتنظيف التكييفات وفحص كفاءة التبريد.', 'wind', true, 1),
    ('carpentry', 'إصلاح أبواب وكوالين', 'doors-and-locks-repair', 'ضبط مفصلات الأبواب وتغيير الكوالين.', 'hammer', true, 1),
    ('painting', 'معالجة رطوبة ودهان غرف', 'dampness-and-painting', 'معالجة تقشير الحوائط وإعادة الدهان.', 'paintbrush', false, 1)
) AS s(cat_slug, name, slug, description, icon, is_featured, sort_order)
ON c.slug = s.cat_slug
ON CONFLICT (slug) DO NOTHING;

INSERT INTO public.faqs (question, answer, sort_order, is_active) VALUES
  ('كيف أطلب صنايعي عبر المنصة؟', 'اختر التصنيف والخدمة المطلوبة، ثم املأ بياناتك ومنطقتك في السويس، راجع الطلب واضغط لإرسال الرسالة عبر WhatsApp.', 1, true),
  ('هل أحتاج إلى إنشاء حساب لتقديم طلب؟', 'لا، المنصة لا تتطلب تسجيل دخول أو إنشاء حساب للعملاء. كما يتم حفظ آخر طلباتك محلياً على جهازك فقط لمدة 15 يوماً.', 2, true),
  ('ماذا أفعل إذا لم أجد الخدمة أو المنطقة في القائمة؟', 'يمكنك اختيار «خدمة أخرى» أو «منطقة أخرى» وكتابة الاسم المطلوب مباشرة في النموذج.', 3, true)
ON CONFLICT DO NOTHING;
